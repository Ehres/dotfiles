/** @jsxImportSource @opentui/solid */
import type { KeyEvent } from "@opentui/core";
import { useKeyboard, type JSX } from "@opentui/solid";
import { Index, Show, createMemo, createSignal } from "solid-js";
import { say } from "../core/language.ts";
import { ROSTER_ROWS, rosterAction, scroll, step } from "../core/roster/roster.ts";
import { ROSTER_TITLE } from "../core/text/dialogs.ts";
import type { Tamago } from "../core/tamago.ts";
import { CardBody } from "./card.tsx";
import { DialogFrame } from "./dialog.tsx";
import { useLanguage } from "./language.tsx";
import { useTheme } from "./theme.tsx";

/** The gutter of the highlighted line, and the blank one of the others, so the Names stay aligned. */
const CURSOR = "> ";
const BLANK = "  ";

/**
 * The roster dialog: every Career of the machine as a line, `ROSTER_ROWS` at a
 * time, the highlighted one's CardBody underneath. A longer list scrolls with
 * the cursor, and the title then says where it stands. OpenCode's Dialog wraps it and handles esc; the
 * moves and the select come from useKeyboard through the ROSTER_KEYS table in
 * core/roster/roster.ts. `tamagos` and `lines` are frozen at opening, index for index.
 */
export function RosterView(props: {
  tamagos: readonly Tamago[];
  lines: readonly string[];
  clock: number;
  now: number;
  onSelect: (tamago: Tamago) => void;
}): JSX.Element {
  const theme = useTheme();
  const language = useLanguage();
  const [cursor, setCursor] = createSignal(0);
  const first = createMemo((before: number) => scroll(before, cursor()), 0);
  const title = (): string => {
    const text = say(ROSTER_TITLE, language());
    return props.lines.length > ROSTER_ROWS ? `${text} · ${cursor() + 1}/${props.lines.length}` : text;
  };
  const highlighted = (): Tamago | undefined => props.tamagos[cursor()];
  useKeyboard((key: KeyEvent) => {
    const action = rosterAction(key.name);
    if (action === undefined) return;
    if (action === "select") {
      const chosen = highlighted();
      if (chosen !== undefined) props.onSelect(chosen);
      return;
    }
    setCursor((at) => step(at, action, props.tamagos.length));
  });
  return (
    <DialogFrame title={title()}>
      <box flexDirection="column">
        <Index each={props.lines.slice(first(), first() + ROSTER_ROWS)}>
          {(text, index) => (
            <text fg={first() + index === cursor() ? theme.current.text : theme.current.textMuted}>
              {first() + index === cursor() ? CURSOR : BLANK}
              {text()}
            </text>
          )}
        </Index>
      </box>
      <Show when={highlighted()}>
        {(one) => <CardBody tamago={one()} clock={props.clock} heart={false} now={props.now} />}
      </Show>
    </DialogFrame>
  );
}
