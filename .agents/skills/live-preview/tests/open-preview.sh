#!/bin/bash
# Runs open-preview.sh against a fake rex, tkmp and nvim. Run from the repo root.
set -euo pipefail

script=.agents/skills/live-preview/open-preview.sh
tmpdir=$(mktemp -d)
trap 'rm -rf "$tmpdir"' EXIT
mkdir "$tmpdir/bin"

# The fake rex lists "label=block_id" pairs from $REX_TEST_BLOCKS and records
# each split.
cat >"$tmpdir/bin/rex" <<'EOF'
#!/bin/bash
case "$1 $2" in
  "block ls")
    jq -n --arg pairs "$REX_TEST_BLOCKS" \
      '{blocks: [$pairs | split(" ")[] | select(. != "") | split("=") | {label: .[0], block_id: .[1]}]}' ;;
  split*) printf '%s\n' "$*" >>"$REX_TEST_SPLITS" ;;
  *) exit 2 ;;
esac
EOF
printf '#!/bin/sh\n' >"$tmpdir/bin/tkmp"
printf '#!/bin/sh\n' >"$tmpdir/bin/nvim"
chmod +x "$tmpdir/bin/rex" "$tmpdir/bin/tkmp" "$tmpdir/bin/nvim"

export PATH="$tmpdir/bin:$PATH" LIVE_PREVIEW_DIR="$tmpdir/previews" \
  REX_BLOCK=block:abc REX_TEST_SPLITS="$tmpdir/splits" REX_TEST_BLOCKS="shell=block:abc"
fail() {
  printf 'FAIL: %s\n' "$1" >&2
  exit 1
}
splits() { [ -f "$tmpdir/splits" ] && wc -l <"$tmpdir/splits" | tr -d ' ' || echo 0; }
last_split_has() { grep -q -- "$1" <<<"$(tail -n 1 "$tmpdir/splits")"; }

# Board alone: a .md file, tkmp in a column right of the agent, no focus.
out=$(bash "$script")
[ "$out" = "$tmpdir/previews/abc.md" ] || fail "board path is $out"
[ -f "$out" ] || fail "board file not created"
[ "$(stat -f %Lp "$tmpdir/previews")" = 700 ] || fail "preview dir is not private"
last_split_has "-b block:abc --split=right --ratio 40" || fail "board not right of the agent"
last_split_has "--label live-preview:board:abc" || fail "board not labelled"
last_split_has "--focus=false" || fail "board steals focus"
last_split_has "tkmp $out" || fail "board not opened in tkmp"

# Board already open: no second split, content kept.
printf '# kept\n' >"$out"
REX_TEST_BLOCKS="shell=block:abc live-preview:board:abc=block:b1" bash "$script" board >/dev/null
[ "$(splits)" -eq 1 ] || fail "duplicate board split"
[ "$(cat "$out")" = "# kept" ] || fail "board file truncated"

# Code with the board open: a .tsx file in read-only nvim, below the board.
out=$(REX_TEST_BLOCKS="shell=block:abc live-preview:board:abc=block:b1" bash "$script" code)
[ "$out" = "$tmpdir/previews/abc.tsx" ] || fail "code path is $out"
last_split_has "-b block:b1 --split=below" || fail "code not stacked below the board"
last_split_has "--label live-preview:code:abc" || fail "code not labelled"
last_split_has "nvim --cmd lua vim.lsp.enable = function() end -R -S .*/live-preview/follow.lua -- $out" || fail "code not opened in nvim"

# Board after the code: stacked below the code pane.
REX_TEST_BLOCKS="shell=block:abc live-preview:code:abc=block:c1" bash "$script" board >/dev/null
last_split_has "-b block:c1 --split=below" || fail "board not stacked below the code"

# Unknown mode is refused.
if bash "$script" diagram >/dev/null 2>&1; then fail "unknown mode accepted"; fi

# Outside Rex: prints the path, opens nothing, succeeds.
before=$(splits)
out=$(REX_BLOCK='' bash "$script" code 2>/dev/null)
[ "$out" = "$tmpdir/previews/default.tsx" ] || fail "fallback path is $out"
[ "$(splits)" -eq "$before" ] || fail "split outside Rex"

printf 'ok\n'
