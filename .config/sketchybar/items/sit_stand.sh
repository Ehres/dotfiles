#!/bin/bash
# shellcheck source=../properties.sh

SITTING_MINUTES=45
STANDING_MINUTES=15

desk_script="$PLUGIN_DIR/sit_stand.sh $SITTING_MINUTES $STANDING_MINUTES"

# shellcheck disable=SC2154
sketchybar --add item sit_stand_gap right \
	--set sit_stand_gap "${gap_item[@]}" \
	--add item sit_stand right \
	--set sit_stand script="$desk_script" update_freq=1 \
	icon.padding_left="$STANDALONE_ICON_PADDING" \
	label.padding_left="$DESK_LABEL_PADDING" \
	label.padding_right="$STANDALONE_ICON_PADDING" \
	popup.align=right popup.background.color="$DESK_MENU_BG" \
	popup.background.corner_radius="$ITEM_CORNER_RADIUS" \
	--subscribe sit_stand mouse.clicked system_will_sleep system_woke \
	--add bracket sit_stand_group sit_stand \
	--set sit_stand_group "${bracket_bg[@]}"

for entry in switch snooze toggle sitting standing; do
	sketchybar --add item "desk.$entry" popup.sit_stand \
		--set "desk.$entry" icon.drawing=off \
		label.padding_left="$DESK_MENU_PADDING" label.padding_right="$DESK_MENU_PADDING"
done

for entry in switch snooze toggle; do
	sketchybar --set "desk.$entry" script="$desk_script" \
		--subscribe "desk.$entry" mouse.clicked
done
