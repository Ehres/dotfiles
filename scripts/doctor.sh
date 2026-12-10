#!/bin/bash
# Health check for this dotfiles repo.
#
# Every check here exists because the corresponding thing was actually found
# broken, most of them silently. Run it after changing config, and before
# trusting that a fresh machine would come up correctly.
#
#   ./scripts/doctor.sh            # all checks
#   ./scripts/doctor.sh --quick    # skip the slow ones (nvim, brew, shellcheck)
#
# Exit status: 0 if nothing failed, 1 if any check failed. Warnings do not fail.

set -uo pipefail

REPO="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$REPO" || exit 1

QUICK=false
[[ "${1:-}" == "--quick" ]] && QUICK=true

if [[ -t 1 ]]; then
  R=$'\e[31m' G=$'\e[32m' Y=$'\e[33m' B=$'\e[1m' N=$'\e[0m'
else
  R="" G="" Y="" B="" N=""
fi

fails=0
warns=0

section() { printf '\n%s%s%s\n' "$B" "$1" "$N"; }
ok() { printf '  %sok%s    %s\n' "$G" "$N" "$1"; }
warn() {
  printf '  %swarn%s  %s\n' "$Y" "$N" "$1"
  warns=$((warns + 1))
}
fail() {
  printf '  %sFAIL%s  %s\n' "$R" "$N" "$1"
  fails=$((fails + 1))
}

# --------------------------------------------------------------------------
section "Symlinks"
# `stow .` aborted with 3415 conflicts and installed nothing, because stow does
# not read .gitignore and tried to link dependency trees into $HOME.
if ! command -v stow >/dev/null; then
  fail "stow is not installed"
elif conflicts=$(stow -n -v --target="$HOME" . 2>&1 | grep -c 'cannot stow'); [[ "$conflicts" -gt 0 ]]; then
  fail "stow reports $conflicts conflict(s) -- \`stow .\` would install nothing. Run: stow -n -v ."
else
  ok "stow has no conflicts"
fi

# Dangling links left behind when a config is removed from the repo.
dangling=$(find "$HOME" -maxdepth 2 -type l ! -exec test -e {} \; -print 2>/dev/null |
  grep -v '/\.Trash/' | grep -c "$(basename "$REPO")" || true)
if [[ "${dangling:-0}" -gt 0 ]]; then
  warn "$dangling dangling symlink(s) into this repo -- a config was removed without unstowing"
else
  ok "no dangling symlinks into the repo"
fi

# --------------------------------------------------------------------------
section "Plaintext credentials"
# A plaintext token sat in a tracked file, on a public remote, for 5 months.
if leaked=$(git grep -nIE '"(client_?[Ss]ecret|[A-Z0-9_]*(TOKEN|API_KEY|PASSWORD|SECRET))"[[:space:]]*:[[:space:]]*"[A-Za-z0-9_\-]{16,}"' -- \
  ':!*.lock' ':!*lock.json' ':!*.yaml' 2>/dev/null); [[ -n "$leaked" ]]; then
  fail "possible plaintext credential in a tracked file:"
  printf '        %s\n' "$(echo "$leaked" | cut -d: -f1-2)"
else
  ok "no plaintext credentials in tracked files"
fi

# --------------------------------------------------------------------------
section "Binaries the config depends on"
# Each of these is referenced by a config file; a missing one fails silently.
#   binary:what breaks without it
deps=(
  "delta:git pager (.gitconfig core.pager)"
  "hunk:nothing -- left over, safe to uninstall"
  "tuicr:tmux prefix+R popup"
  "gh:tmux dash session (gh dash)"
  "lazygit:tmux prefix+g popup"
  "yazi:tmux prefix+y popup"
  "btop:tmux prefix+m popup"
  "stylua:the Lua formatting command in AGENTS.md"
  "shellcheck:the shell linting rules in AGENTS.md"
  "rtk:the opencode rtk plugin"
  "mise:node provisioning"
  "nvim:EDITOR"
)
for entry in "${deps[@]}"; do
  bin="${entry%%:*}"
  why="${entry#*:}"
  if command -v "$bin" >/dev/null; then
    ok "$bin"
  elif [[ "$bin" == "hunk" ]]; then
    ok "hunk absent (no longer used)"
  else
    fail "$bin missing -- breaks: $why"
  fi
done

# python3.12 is hardcoded by absolute path in .tmux.conf, so PATH will not save us.
py=$(grep -oE '/opt/homebrew/bin/python3\.[0-9]+' .tmux.conf 2>/dev/null | head -1)
if [[ -n "$py" ]]; then
  if [[ -x "$py" ]]; then
    ok "$py (hardcoded in .tmux.conf)"
  else
    fail "$py is hardcoded in .tmux.conf but does not exist -- prefix+C-f exits silently"
  fi
fi

# --------------------------------------------------------------------------
section "Hardcoded paths that break on upgrade"
# btop's theme was pinned to /opt/homebrew/Cellar/btop/<version>/, so the next
# `brew upgrade` would silently drop it back to the default theme.
if cellar=$(grep -rlE '/opt/homebrew/Cellar/[a-z0-9_-]+/[0-9]' \
  --exclude-dir=.git --exclude-dir=node_modules --exclude-dir=.tmux . 2>/dev/null); [[ -n "$cellar" ]]; then
  while read -r f; do
    [[ -z "$f" ]] && continue
    warn "$f pins a versioned Cellar path -- breaks on brew upgrade"
  done <<<"$cellar"
else
  ok "no versioned Cellar paths"
fi

# --------------------------------------------------------------------------
section "tmux"

# The popup fix depends on default-command staying empty.
if tmux info >/dev/null 2>&1; then
  dc=$(tmux show-options -g default-command 2>/dev/null | cut -d' ' -f2-)
  if [[ "$dc" == "''" || -z "$dc" ]]; then
    ok "default-command is empty (popups start their command directly)"
  else
    warn "default-command is set to $dc -- popups pay a full shell startup again"
  fi
fi

# --------------------------------------------------------------------------
section "Worktrees"
# The lazygit "W" command installs dependencies through this script. When it was
# an unversioned .git/hooks/post-checkout running `yarn install` in a pnpm repo,
# it failed on every worktree and nobody noticed for months.
if [[ -x scripts/worktree-bootstrap ]]; then
  ok "worktree-bootstrap is executable"
else
  fail "scripts/worktree-bootstrap is missing or not executable -- new worktrees get no dependencies"
fi

# A per-repo hook runs before the lazygit command and would silently pre-empt it.
# The *.sample files git installs by default (14 per repo) are not hooks.
stale=0
for repo in "$HOME"/projects/*/; do
  [[ -d "${repo}.git/hooks" ]] || continue
  while read -r hook; do
    warn "stale git hook $(basename "$hook") in ${repo}.git/hooks -- it runs before the lazygit command"
    stale=1
  done < <(find "${repo}.git/hooks" -maxdepth 1 -type f ! -name '*.sample')
done
[[ "$stale" -eq 0 ]] && ok "no per-repo git hooks shadowing worktree-bootstrap"

# --------------------------------------------------------------------------
section "yabai"
if [[ -x scripts/yabai-focus-app ]]; then
  ok "yabai-focus-app is executable"
else
  fail "yabai-focus-app is missing or not executable"
fi

if command -v jq >/dev/null; then
  if sh scripts/tests/yabai-focus-app.test.sh >/dev/null 2>&1; then
    ok "yabai-focus-app tests pass"
  else
    fail "yabai-focus-app tests fail -- run: sh scripts/tests/yabai-focus-app.test.sh"
  fi
else
  warn "jq not on PATH -- cannot run yabai-focus-app tests"
fi

# .yabairc loads the scripting addition through a NOPASSWD sudoers rule pinned
# to the binary's sha256. Every `brew upgrade yabai` changes the hash, sudo then
# asks for a password nobody sees, and `space --focus` exits 0 without moving.
sudoers=/private/etc/sudoers.d/yabai
if yabai_bin=$(command -v yabai); then
  if [[ ! -r "$sudoers" ]]; then
    warn "$sudoers is missing -- .yabairc cannot load the scripting addition"
  else
    expected_hash=$(shasum -a 256 "$yabai_bin" | cut -d' ' -f1)
    if grep -q "sha256:$expected_hash" "$sudoers"; then
      ok "sudoers hash matches the yabai binary"
    else
      fail "sudoers hash does not match $yabai_bin (upgraded?) -- the scripting addition cannot load. Run:
        echo \"\$(whoami) ALL=(root) NOPASSWD: sha256:$expected_hash $yabai_bin --load-sa\" | sudo tee $sudoers"
    fi
  fi
fi

# --------------------------------------------------------------------------
section "live-preview"
# tkmp is a cargo install pinned to the audited commit, so no Brewfile entry
# covers it. Without it the skill silently degrades to printing a path.
if command -v tkmp >/dev/null || [[ -x "$HOME/.cargo/bin/tkmp" ]]; then
  ok "tkmp installed"
else
  warn "tkmp missing -- the live-preview skill opens no pane. Run:
        cargo install --git https://github.com/tfcace/tkmp --rev 1c7cb99 --locked"
fi

if command -v jq >/dev/null; then
  if bash .agents/skills/live-preview/tests/open-preview.sh >/dev/null 2>&1; then
    ok "live-preview tests pass"
  else
    fail "live-preview tests fail -- run: bash .agents/skills/live-preview/tests/open-preview.sh"
  fi
else
  warn "jq not on PATH -- cannot run live-preview tests"
fi

# --------------------------------------------------------------------------
section "open-review"
# The skill's decisions live in TypeScript so a wrong target can be pinned by a
# test instead of being rediscovered. A silent regression here shows up only as
# a review of the wrong diff.
if [[ -d .agents/skills/open-review/src ]]; then
  if ! command -v node >/dev/null; then
    warn "node not on PATH -- cannot run the open-review tests"
  # A directory argument does not work: `node --test <dir>` tries to run the
  # directory as a module. Hence the subshell cd.
  elif (cd .agents/skills/open-review && node --test >/dev/null 2>&1); then
    ok "open-review tests pass"
  else
    fail "open-review tests fail -- run: (cd .agents/skills/open-review && node --test)"
  fi

  # The popup starts its command without a login shell, so mise's PATH is
  # absent and the shim has to fall back to the mise shim path. This is the
  # environment that broke, and it is invisible from an interactive shell.
  # The single quotes are load-bearing: they keep $HOME from expanding in this
  # outer shell so the inner, PATH-less bash resolves it instead (shellcheck
  # SC2016 is a false positive here).
  if env -i HOME="$HOME" /bin/bash -c \
    '"$HOME"/.agents/skills/open-review/open-review --help' >/dev/null 2>&1; then
    ok "the open-review shim finds node with no PATH"
  else
    fail "the open-review shim cannot find node in a bare environment -- check ~/.local/share/mise/shims/node"
  fi

  # Type stripping erases types without checking them. Two real defects -- a
  # crash in --since-last and a lost union narrowing -- were caught by tsc
  # while the whole test suite passed, which is why this check exists.
  if [[ -x .agents/skills/open-review/node_modules/.bin/tsc ]]; then
    if (cd .agents/skills/open-review && ./node_modules/.bin/tsc --noEmit >/dev/null 2>&1); then
      ok "open-review typechecks"
    else
      fail "open-review has type errors -- run: (cd .agents/skills/open-review && ./node_modules/.bin/tsc --noEmit)"
    fi
  else
    warn "open-review typecheck skipped -- run 'pnpm install' in .agents/skills/open-review"
  fi
fi

# --------------------------------------------------------------------------
section "opencode-tamago"
# The TUI plugin is raw .tsx that Bun compiles when OpenCode starts; nothing
# checks its types before then, so tsc is the only gate. Same shape as the
# open-review check: warn, not fail, when node_modules is missing so a fresh
# clone still passes.
if [[ -d .config/opencode/plugin/tamago/core ]]; then
  if ! command -v node >/dev/null; then
    warn "node not on PATH -- cannot run the opencode-tamago tests"
  elif (cd .config/opencode/plugin/tamago && node --test "core/**/__tests__/*.test.ts" "adapter/__tests__/*.test.ts" >/dev/null 2>&1); then
    ok "opencode-tamago tests pass"
  else
    fail "opencode-tamago tests fail -- run: (cd .config/opencode/plugin/tamago && node --test \"core/**/__tests__/*.test.ts\" \"adapter/__tests__/*.test.ts\")"
  fi

  # The views are Solid JSX that only Bun compiles; their frame snapshots are the
  # only check of what the plugin draws short of launching OpenCode.
  #
  # Seven of them fail on purpose: a 16-row Sprite overflows the DIALOG test
  # fixture's frozen 26 rows (four card tests and three roster ones -- see
  # AGENTS.md's Verify section for the list and for why the fixture stays
  # frozen). A bare count would stay quiet if one of these seven were fixed
  # and an eighth, unrelated test broke in the same run, so the exact names
  # are matched instead.
  if ! command -v bun >/dev/null; then
    warn "bun not on PATH -- cannot run the opencode-tamago view tests"
  else
    junit=$(mktemp)
    if (cd .config/opencode/plugin/tamago && bun test view shell --reporter=junit --reporter-outfile="$junit" >/dev/null 2>&1); then
      ok "opencode-tamago view tests pass"
    else
      # A failing <testcase> holds a <failure> and so is not self-closed; a
      # passing one ends its own tag with `/>`. `^[^"]*name="` stops at the
      # first quote in the line -- the tag's own name="..." -- so it is never
      # fooled by the later classname="" attribute, whose name also ends in
      # `name="`.
      failing=$(grep '<testcase ' "$junit" 2>/dev/null | grep -v '/>$' \
        | sed -E 's/^[^"]*name="([^"]*)".*/\1/' \
        | sed -e "s/&apos;/'/g" -e 's/&quot;/"/g' -e 's/&lt;/</g' -e 's/&gt;/>/g' -e 's/&amp;/\&/g' \
        | LC_ALL=C sort)
      expected=$(printf '%s\n' \
        "the roster highlights the first line, moves with the arrows, selects with return" \
        "the roster at two Careers, the selected one holding one Trait: both roster lines and every Sheet bar" \
        "the roster reads in French" \
        "the card of an adult: title row, species, age, character, four bars, xp bar" \
        "the card of an adult reads in French" \
        "the card lists the Traits held, with their marks" \
        "the card at four held Traits: every Trait's title, every Sheet bar and the xp bar" \
        | LC_ALL=C sort)
      if [[ "$failing" == "$expected" ]]; then
        warn "opencode-tamago view tests: the 7 known DIALOG-overflow failures, not a new one -- see AGENTS.md's Verify section"
      else
        fail "opencode-tamago view tests fail -- run: (cd .config/opencode/plugin/tamago && bun test view shell)"
      fi
    fi
    rm -f "$junit"
  fi

  if [[ -x .config/opencode/plugin/tamago/node_modules/.bin/tsc ]]; then
    if (cd .config/opencode/plugin/tamago && ./node_modules/.bin/tsc --noEmit >/dev/null 2>&1); then
      ok "opencode-tamago typechecks"
    else
      fail "opencode-tamago has type errors -- run: (cd .config/opencode/plugin/tamago && ./node_modules/.bin/tsc --noEmit)"
    fi
  else
    warn "opencode-tamago typecheck skipped -- run 'pnpm install --ignore-workspace' in .config/opencode/plugin/tamago"
  fi

  # The translator matches exact error texts and undocumented fields of the
  # OpenCode release its SDK types were pinned to. A newer OpenCode can change
  # them and the plugin just goes quiet: events stop matching, nothing is
  # logged. Compare the installed major.minor with the pinned SDK's.
  pinned=$(sed -n 's/.*"@opencode-ai\/plugin": *"\([0-9]*\.[0-9]*\)\..*/\1/p' .config/opencode/plugin/tamago/package.json)
  if ! command -v opencode >/dev/null; then
    warn "opencode not on PATH -- cannot compare its version with the pinned SDK ($pinned)"
  elif installed=$(opencode --version 2>/dev/null | sed -n 's/^\([0-9]*\.[0-9]*\)\..*/\1/p'); [[ -z "$installed" || -z "$pinned" ]]; then
    warn "could not read the opencode version or the pinned SDK version"
  elif [[ "$installed" != "$pinned" ]]; then
    warn "opencode $installed is installed but the tamago SDK types are pinned to $pinned -- retest the translator (aborts, permission refusals, palette commands) and bump package.json"
  else
    ok "opencode $installed matches the tamago SDK types"
  fi
fi

# --------------------------------------------------------------------------
section "Documentation matches reality"
# README referenced two scripts that never existed, and four READMEs likewise.
missing=0
while read -r path; do
  [[ -z "$path" ]] && continue
  [[ -e "$path" ]] || {
    warn "README.md links to missing $path"
    missing=$((missing + 1))
  }
done < <(grep -oE '\]\([^)h][^)]*\)' README.md 2>/dev/null | sed 's/](//;s/)//')
[[ "$missing" -eq 0 ]] && ok "every README link resolves"

for doc in README.md AGENTS.md; do
  while read -r s; do
    [[ -z "$s" ]] && continue
    [[ -e "$s" ]] || warn "$doc documents missing script $s"
  done < <(grep -oE '\./scripts/[A-Za-z0-9._-]+' "$doc" 2>/dev/null | sort -u)
done

# --------------------------------------------------------------------------
if ! $QUICK; then
  section "Brewfile"
  if command -v brew >/dev/null; then
    if out=$(brew bundle check --file=Brewfile --verbose 2>&1); then
      ok "everything declared is installed"
    else
      # Outdated casks are reported the same way as missing ones; only the
      # genuinely absent ones matter here.
      while read -r line; do
        [[ "$line" =~ needs\ to\ be\ installed ]] || continue
        name=$(echo "$line" | sed -E 's/.*(Cask|Formula) ([^ ]+).*/\2/')
        if brew list "$name" >/dev/null 2>&1 || brew list --cask "$name" >/dev/null 2>&1; then
          warn "$name is installed but outdated"
        else
          fail "$name is declared in the Brewfile but not installed"
        fi
      done <<<"$out"
    fi
  fi

  section "Formatting and linting"
  if command -v stylua >/dev/null; then
    if stylua --check .config/nvim/ >/dev/null 2>&1; then
      ok "stylua: .config/nvim is formatted"
    else
      warn "stylua reports unformatted Lua -- run: stylua .config/nvim/"
    fi
  fi
  if command -v shellcheck >/dev/null; then
    n=$(shellcheck -S warning .config/sketchybar/plugins/*.sh .config/sketchybar/items/*.sh \
      scripts/*.sh scripts/tmux-* scripts/worktree-bootstrap scripts/yabai-focus-app scripts/tests/*.sh \
      .agents/skills/open-review/open-review 2>/dev/null | grep -c '^In ' || true)
    if [[ "${n:-0}" -eq 0 ]]; then
      ok "shellcheck: no warnings"
    else
      warn "shellcheck reports $n warning(s) -- several are AGENTS.md rules"
    fi
  fi

  section "Neovim"
  if command -v nvim >/dev/null; then
    errs=$(nvim --headless "+checkhealth" +qa 2>&1 | grep -cE '^\s*- ERROR' || true)
    if [[ "${errs:-0}" -eq 0 ]]; then
      ok "checkhealth reports no errors"
    else
      warn "checkhealth reports $errs error(s) -- run :checkhealth"
    fi
  fi
fi

# --------------------------------------------------------------------------
printf '\n%s%s%s\n' "$B" "----" "$N"
if [[ "$fails" -gt 0 ]]; then
  printf '%s%d failed%s, %d warning(s)\n' "$R" "$fails" "$N" "$warns"
  exit 1
fi
printf '%sall checks passed%s, %d warning(s)\n' "$G" "$N" "$warns"
