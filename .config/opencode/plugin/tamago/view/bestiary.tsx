/** @jsxImportSource @opentui/solid */
import type { KeyEvent } from "@opentui/core";
import { useKeyboard, type JSX } from "@opentui/solid";
import { Index, Show, createMemo, createSignal } from "solid-js";
import { SPRITE_WIDTH } from "../core/appearance/pixels.ts";
import { say } from "../core/language.ts";
import { TAMAGO_ROWS, browse, browseAction, discovered, move, scroll, type Browse, type Entry, type Tab } from "../core/roster/bestiary.ts";
import type { Tamago } from "../core/tamago.ts";
import { HINTS, TAB_TEXT, entryDetails, entryLine, stageMarks, standing, tamagoLine } from "../core/text/bestiary.ts";
import { BAR_WIDTH, age, progress, sheetLines, speciesLine, traitLines } from "../core/text/card.ts";
import { describe } from "../core/text/character.ts";
import { DialogFrame } from "./dialog.tsx";
import { useLanguage } from "./language.tsx";
import { Specimen, Sprite } from "./sprite.tsx";
import { useTheme } from "./theme.tsx";

/** The gutter of the highlighted line, and the blank one of the others, so the names stay aligned. */
const CURSOR = "▸ ";
const BLANK = "  ";
/** Marks the active Tamago in the list. */
const ACTIVE_MARK = " ●";
/** Wide enough for the longest Name (NAME_MAX), its gutter and its mark. */
const LIST_WIDTH = 22;
/** The longest line about a Tamago, in French; a narrow dialog shrinks it before the bars beside it. */
const FACTS_WIDTH = 32;
/** The height of the taller tab, a Tamago holding Traits, given to both: the dialog does not jump when the tab changes. */
const BODY_ROWS = 24;

/** A list on the left, what its highlighted line stands for on the right. */
function Split(props: { list: JSX.Element; children: JSX.Element }): JSX.Element {
  const theme = useTheme();
  return (
    <box flexDirection="row" flexShrink={0}>
      <box flexDirection="column" width={LIST_WIDTH} flexShrink={0}>
        {props.list}
      </box>
      <box
        flexDirection="column"
        width={SPRITE_WIDTH + 2}
        flexShrink={0}
        border={["left"]}
        borderColor={theme.current.textMuted}
        paddingLeft={1}
      >
        {props.children}
      </box>
    </box>
  );
}

/** Every Species of the catalog, and the highlighted one at real size: a silhouette until it is discovered. */
function SpeciesTab(props: { entries: readonly Entry[]; at: Browse; clock: number }): JSX.Element {
  const theme = useTheme();
  const language = useLanguage();
  const colour = (entry: Entry, index: number) => {
    if (index === props.at.entry) return theme.current.primary;
    return entry.reached === undefined ? theme.current.textMuted : theme.current.text;
  };
  return (
    <Split
      list={
        <Index each={props.entries}>
          {(entry, index) => (
            <text fg={colour(entry(), index)}>
              {index === props.at.entry ? CURSOR : BLANK}
              {entryLine(entry(), index, language())}
            </text>
          )}
        </Index>
      }
    >
      <Show when={props.entries[props.at.entry]}>
        {(entry) => (
          <box flexDirection="column">
            <Specimen
              species={entry().species.id}
              stage={props.at.stage}
              clock={props.clock}
              theme={theme.current}
              silhouette={entry().reached === undefined}
            />
            <Index each={entryDetails(entry(), props.at.stage, language())}>
              {(text, index) => <text fg={index === 0 ? theme.current.primary : theme.current.textMuted}>{text()}</text>}
            </Index>
            <text>
              <Index each={stageMarks(entry(), props.at.stage)}>
                {(one) => <span style={{ fg: one().seen ? theme.current.primary : theme.current.textMuted }}>{one().mark} </span>}
              </Index>
            </text>
          </box>
        )}
      </Show>
    </Split>
  );
}

/** Every Tamago of the machine, eggs included, and the highlighted one with what its card says. */
function TamagosTab(props: {
  tamagos: readonly Tamago[];
  active: number;
  cursor: number;
  clock: number;
  now: number;
}): JSX.Element {
  const theme = useTheme();
  const language = useLanguage();
  const first = createMemo((before: number) => scroll(before, props.cursor), 0);
  return (
    <Show when={props.tamagos[props.cursor]}>
      {(one) => (
        <box flexDirection="column" gap={1}>
          <Split
            list={
              <Index each={props.tamagos.slice(first(), first() + TAMAGO_ROWS)}>
                {(listed, index) => (
                  <text fg={first() + index === props.cursor ? theme.current.primary : theme.current.text}>
                    {first() + index === props.cursor ? CURSOR : BLANK}
                    {tamagoLine(listed(), language())}
                    {first() + index === props.active ? ACTIVE_MARK : ""}
                  </text>
                )}
              </Index>
            }
          >
            <Sprite
              tamago={one()}
              activity="idle"
              clock={props.clock}
              heart={false}
              theme={theme.current}
              badge={one().choices.length > 0}
            />
          </Split>

          <box flexDirection="column">
            <box flexDirection="row" gap={2}>
              <box flexDirection="column" flexGrow={1} maxWidth={FACTS_WIDTH}>
                <text fg={theme.current.text}>{speciesLine(one(), language())}</text>
                <text fg={theme.current.textMuted}>{standing(one(), props.cursor === props.active, language())}</text>
                <text fg={theme.current.textMuted}>{age(one().career.hatchedAt, props.now, language())}</text>
                <text fg={theme.current.textMuted}>{describe(one().character, language())}</text>
              </box>
              <box flexDirection="column" flexShrink={0}>
                <Index each={sheetLines(one(), language())}>{(line) => <text fg={theme.current.textMuted}>{line()}</text>}</Index>
              </box>
            </box>
            <Show when={one().traits.length > 0}>
              <text fg={theme.current.textMuted}>{traitLines(one(), language()).join(" · ")}</text>
            </Show>
          </box>

          <text fg={theme.current.textMuted}>{progress(one(), BAR_WIDTH, language())}</text>
        </box>
      )}
    </Show>
  );
}

/**
 * The bestiary dialog: the Species discovered on this machine in one tab, its
 * Tamagos in the other, where Enter brings one to the front. OpenCode's Dialog
 * wraps it and handles esc; every other key goes through BESTIARY_KEYS and the
 * pure moves of core/roster/bestiary.ts. Everything but the clock is frozen at
 * opening; `active` is an index of `tamagos`.
 */
export function BestiaryView(props: {
  entries: readonly Entry[];
  tamagos: readonly Tamago[];
  active: number;
  clock: number;
  now: number;
  onSelect: (tamago: Tamago) => void;
}): JSX.Element {
  const theme = useTheme();
  const language = useLanguage();
  const [at, setAt] = createSignal(browse(props.entries, props.tamagos[props.active]?.career.species));

  useKeyboard((key: KeyEvent) => {
    const action = browseAction(key.name);
    if (action === undefined) return;
    if (action === "select") {
      const chosen = props.tamagos[at().tamago];
      if (at().tab === "tamagos" && chosen !== undefined) props.onSelect(chosen);
      return;
    }
    setAt((before) => move(before, action, props.entries, props.tamagos.length));
  });

  /** How far the collection is; for the Tamagos their count, or the cursor's place once the list scrolls. */
  const count = (tab: Tab): string => {
    if (tab === "species") return `${discovered(props.entries)}/${props.entries.length}`;
    return props.tamagos.length > TAMAGO_ROWS ? `${at().tamago + 1}/${props.tamagos.length}` : `${props.tamagos.length}`;
  };
  const colour = (tab: Tab) => (at().tab === tab ? theme.current.primary : theme.current.textMuted);

  return (
    <DialogFrame
      title={
        <>
          <span style={{ fg: colour("species") }}>
            {say(TAB_TEXT.species, language())} {count("species")}
          </span>
          {"   "}
          <span style={{ fg: colour("tamagos") }}>
            {say(TAB_TEXT.tamagos, language())} {count("tamagos")}
          </span>
        </>
      }
    >
      <box minHeight={BODY_ROWS}>
        <Show
          when={at().tab === "species"}
          fallback={
            <TamagosTab
              tamagos={props.tamagos}
              active={props.active}
              cursor={at().tamago}
              clock={props.clock}
              now={props.now}
            />
          }
        >
          <SpeciesTab entries={props.entries} at={at()} clock={props.clock} />
        </Show>
      </box>
      <text fg={theme.current.textMuted}>{say(HINTS[at().tab], language())}</text>
    </DialogFrame>
  );
}
