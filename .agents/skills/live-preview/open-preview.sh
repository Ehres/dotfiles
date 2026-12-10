#!/bin/bash
# Opens a live preview of this agent's scratch file in a Rex column on its
# right, once per agent pane and mode. Prints the file path to write to.
#
#   open-preview.sh [board]  Markdown board rendered by tkmp
#   open-preview.sh code     TypeScript/React draft shown by Neovim
#
# The second preview opened stacks below the first, in the same column.
set -euo pipefail

mode=${1:-board}
case "$mode" in
  board) ext=md other=code ;;
  code) ext=tsx other=board ;;
  *)
    printf 'usage: open-preview.sh [board|code]\n' >&2
    exit 2
    ;;
esac

skill_dir=$(cd "$(dirname "$0")" && pwd)
root=${LIVE_PREVIEW_DIR:-/tmp/live-preview}
block=${REX_BLOCK:-}
key=${block#block:}
[ -n "$key" ] || key=default
path="$root/$key.$ext"

mkdir -p "$root"
chmod 700 "$root"
[ -e "$path" ] || : >"$path"
printf '%s\n' "$path"

if [ -z "$block" ] || ! command -v rex >/dev/null 2>&1; then
  printf 'Not in Rex: no preview pane opened.\n' >&2
  exit 0
fi

if [ "$mode" = board ]; then
  viewer=$(command -v tkmp || true)
  [ -n "$viewer" ] || viewer="$HOME/.cargo/bin/tkmp"
  command=("$viewer" "$path")
else
  viewer=$(command -v nvim || true)
  # --cmd runs before the user's config, so no language server ever starts:
  # a lone draft has no project, and servers only warn about it.
  command=("$viewer" --cmd 'lua vim.lsp.enable = function() end'
    -R -S "$skill_dir/follow.lua" -- "$path")
fi
if [ -z "$viewer" ] || [ ! -x "$viewer" ]; then
  printf '%s is not installed: no preview pane opened.\n' "$(basename "${viewer:-nvim}")" >&2
  exit 0
fi

blocks=$(rex block ls --json) || {
  printf 'Unable to list Rex panes: no preview pane opened.\n' >&2
  exit 1
}
block_labelled() {
  printf '%s' "$blocks" | jq -r --arg label "$1" 'first(.blocks[] | select(.label == $label) | .block_id) // empty'
}

if [ -n "$(block_labelled "live-preview:$mode:$key")" ]; then
  exit 0
fi

sibling=$(block_labelled "live-preview:$other:$key")
if [ -n "$sibling" ]; then
  placement=(-b "$sibling" --split=below)
else
  placement=(-b "$block" --split=right --ratio 40)
fi

rex split "${placement[@]}" --label "live-preview:$mode:$key" \
  --focus=false --shell=none -- "${command[@]}" >/dev/null
