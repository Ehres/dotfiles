#!/bin/bash
# shellcheck source=../colors/components.sh
source "$CONFIG_DIR/colors/components.sh"

[[ $1 =~ ^[1-9][0-9]*$ && $2 =~ ^[1-9][0-9]*$ ]] || exit 1
sit=$((60 * $1))
stand=$((60 * $2))

# Popup items also receive the initial --update.
[[ $NAME == sit_stand || $SENDER == mouse.clicked ]] || exit 0

umask 077
state="${TMPDIR:-$HOME/Library/Caches}/sketchybar-sit-stand"

# Serialize a click and a tick arriving together.
exec 9>>"$state.lock"
lockf -t 2 9 || exit 1

read -r now today < <(date '+%s %Y%m%d')
phase=sitting
remaining=$sit
paused=0
sleeping=0
seated=0
upright=0
last=$now
day=$today
if [[ -s $state ]]; then
	read -r phase remaining paused sleeping seated upright last day < "$state"
fi

# Ignore long gaps if the bar was stopped or missed the sleep event.
elapsed=$((now - last))
if ((paused || sleeping || elapsed < 0 || elapsed > 10)); then
	elapsed=0
fi
if [[ $day != "$today" ]]; then
	seated=0
	upright=0
fi

notify=0
if [[ $phase == sitting ]]; then
	seated=$((seated + elapsed))
else
	upright=$((upright + elapsed))
fi
if ((remaining > 0)); then
	remaining=$((remaining - elapsed))
	if ((remaining <= 0)); then
		remaining=0
		notify=1
	fi
fi

popup=()
case $SENDER in
	system_will_sleep) sleeping=1 ;;
	system_woke|forced) sleeping=0 ;;
	mouse.clicked)
		action=$NAME
		if [[ $NAME == sit_stand ]]; then
			if [[ $BUTTON == right ]]; then
				action=menu
			elif ((remaining == 0 && !paused)); then
				action=desk.switch
			else
				action=desk.toggle
			fi
		fi

		popup=(popup.drawing=off)
		case $action in
			menu) popup=(popup.drawing=toggle) ;;
			desk.toggle) paused=$((1 - paused)) ;;
			desk.snooze)
				remaining=$((remaining + 300))
				notify=0
				;;
			desk.switch)
				if [[ $phase == sitting ]]; then
					phase=standing
					remaining=$stand
				else
					phase=sitting
					remaining=$sit
				fi
				paused=0
				notify=0
				;;
		esac
		;;
esac

echo "$phase $remaining $paused $sleeping $seated $upright $now $today" > "$state"

if [[ $phase == sitting ]]; then
	icon="󰽈"
	color=$DESK_SITTING
	duration=$sit
	next="Passer debout"
else
	icon="󰋦"
	color=$DESK_STANDING
	duration=$stand
	next="S’asseoir"
fi

toggle="Pause"
if ((paused)); then
	toggle="Reprendre"
	icon="󰏤"
fi
if ((paused && remaining == 0)); then
	label="Pause"
elif ((remaining == 0)); then
	color=$DESK_DUE
	label="$next ?"
else
	filled=$((5 * (duration - remaining) / duration))
	((filled < 0)) && filled=0
	export LC_ALL=en_US.UTF-8
	full="━━━━━"
	empty="┄┄┄┄┄"
	printf -v label '%s%s %02d:%02d' "${full:0:filled}" "${empty:filled}" "$((remaining / 60))" "$((remaining % 60))"
fi

printf -v sitting_total 'Assis    %dh%02d' "$((seated / 3600))" "$((seated / 60 % 60))"
printf -v standing_total 'Debout   %dh%02d' "$((upright / 3600))" "$((upright / 60 % 60))"

sketchybar --set sit_stand icon="$icon" icon.color="$color" label="$label" label.color="$color" "${popup[@]}" \
	--set desk.switch label="$next" \
	--set desk.toggle label="$toggle" \
	--set desk.snooze label="+5 min" \
	--set desk.sitting label="$sitting_total" label.color="$DESK_SITTING" \
	--set desk.standing label="$standing_total" label.color="$DESK_STANDING"

exec 9>&-
if ((notify)); then
	osascript -e "display notification \"$next ? Confirme dans SketchyBar.\" with title \"Bureau assis-debout\""
fi
