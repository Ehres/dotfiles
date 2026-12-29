/** @jsxImportSource @opentui/solid */
import { expect, test } from "bun:test";
import { idOf } from "../../core/roster/roster.ts";
import { tamago, type Tamago } from "../../core/tamago.ts";
import { BAR_WIDTH, progress, sheetLines } from "../../core/text/card.ts";
import { line } from "../../core/text/roster.ts";
import { LanguageProvider } from "../language.tsx";
import { RosterView } from "../roster.tsx";
import { ThemeProvider } from "../theme.tsx";
import { EGG, OWNER } from "./fixtures.ts";
import { mount, trim } from "./render.tsx";
import { TUI_THEME } from "./theme.ts";

test("the roster highlights the first line, moves with the arrows, selects with return", async () => {
  const shown = [tamago(OWNER), tamago(EGG)];
  const lines = ["Tamago · cat · adult · active", "Egg · egg"];
  let chosen: Tamago | undefined;
  const { frame, mockInput } = await mount(() => (
    <ThemeProvider theme={TUI_THEME}>
      <RosterView tamagos={shown} lines={lines} clock={0} now={0} onSelect={(one) => (chosen = one)} />
    </ThemeProvider>
  ));
  const first = trim(await frame());
  expect(first).toContain("> Tamago · cat · adult · active");
  expect(first).toContain("  Egg · egg");
  expect(first).toContain("cat · common");
  expect(first).toMatchSnapshot();

  await mockInput.pressKey("ARROW_DOWN");
  const second = trim(await frame());
  expect(second).toContain("> Egg · egg");
  expect(second).toContain("still an egg");
  expect(second).toMatchSnapshot();

  await mockInput.pressKey("RETURN");
  expect(chosen).toBe(shown[1]);
});

/**
 * The Roster is unbounded (adapter/store.ts reads every resting Career file), and an overflowing
 * dialog drops rows from its middle: so every Sheet bar is asserted, not only the tail.
 */
test("a roster longer than its list scrolls with the cursor, and the card stays whole", async () => {
  const careers = Array.from({ length: 7 }, (_, i) => ({ ...OWNER, hatchedAt: OWNER.hatchedAt + i }));
  const shown = careers.map((career) => tamago(career));
  const lines = careers.map((career, i) => line(career, `Tamago ${i + 1}`, idOf(OWNER), "en"));
  let chosen: Tamago | undefined;
  const { frame, mockInput } = await mount(() => (
    <ThemeProvider theme={TUI_THEME}>
      <RosterView tamagos={shown} lines={lines} clock={0} now={0} onSelect={(one) => (chosen = one)} />
    </ThemeProvider>
  ));
  const expectFrame = async (from: number, cursor: number) => {
    const text = trim(await frame());
    const listed = text.split("\n").flatMap((row) => /(> )?Tamago (\d) ·/.exec(row)?.slice(1, 3).map((part) => part ?? "").join("") ?? []);
    expect(listed).toEqual([0, 1, 2, 3].map((i) => `${from + i === cursor ? "> " : ""}${from + i}`));
    expect(text).toContain(`roster · ${cursor}/7`);
    for (const bar of sheetLines(shown[cursor - 1] ?? tamago(OWNER), "en")) expect(text).toContain(bar);
    expect(text).toContain("9,166 / 20,000 xp → elder");
    return text;
  };
  expect(await expectFrame(1, 1)).toMatchSnapshot();

  for (let i = 0; i < 4; i += 1) await mockInput.pressKey("ARROW_DOWN");
  await expectFrame(2, 5);
  for (let i = 0; i < 4; i += 1) await mockInput.pressKey("ARROW_DOWN");
  await expectFrame(4, 7);
  await mockInput.pressKey("ARROW_UP");
  await expectFrame(4, 6);

  await mockInput.pressKey("RETURN");
  expect(chosen).toBe(shown[5]);
});

/**
 * Two Careers, the selected one holding a Trait: the Trait block on its
 * CardBody costs two extra lines (view/card.tsx). At DIALOG's old 26 rows this
 * overflowed, and the corruption was not the tail: the list's own two lines
 * overlaid into one — "Tamago 1" disappeared — and the Sheet's first bar
 * ("energy") was silently dropped, while the last Sheet bar and the xp bar
 * beneath it stayed intact. So it asserts on both roster lines and on every
 * Sheet bar, not just the tail, which would have passed while missing both.
 */
test("the roster at two Careers, the selected one holding one Trait: both roster lines and every Sheet bar", async () => {
  const kept = { ...OWNER, picks: { "evolution:hatchling": { trait: "hardy", at: 1 } } };
  const careers = [kept, { ...OWNER, hatchedAt: OWNER.hatchedAt + 1 }];
  const activeId = idOf(OWNER);
  const shown = careers.map((career) => tamago(career));
  const lines = careers.map((career, i) => line(career, `Tamago ${i + 1}`, activeId, "en"));
  const selected = shown[0] ?? tamago(kept);
  const { frame } = await mount(() => (
    <ThemeProvider theme={TUI_THEME}>
      <RosterView tamagos={shown} lines={lines} clock={0} now={0} onSelect={() => {}} />
    </ThemeProvider>
  ));
  const shownFrame = trim(await frame());
  for (const text of lines) expect(shownFrame).toContain(text);
  for (const bar of sheetLines(selected, "en")) expect(shownFrame).toContain(bar);
  expect(shownFrame).toContain(progress(selected, BAR_WIDTH, "en"));
});

// Asserts on every Sheet bar and the xp bar, like its English neighbour: at DIALOG's old 26 rows a
// roster of one Career dropped "énergie", and a snapshot that asserted on nothing recorded it.
test("the roster reads in French", async () => {
  const one = tamago(OWNER);
  const shown = [one];
  const lines = [line(OWNER, "Tamago", OWNER.hatchedAt, "fr")];
  const { frame } = await mount(() => (
    <ThemeProvider theme={TUI_THEME}>
      <LanguageProvider language="fr">
        <RosterView tamagos={shown} lines={lines} clock={0} now={0} onSelect={() => {}} />
      </LanguageProvider>
    </ThemeProvider>
  ));
  const shownFrame = trim(await frame());
  expect(shownFrame).toContain("Tamago · chat · adulte · actif");
  expect(shownFrame).toContain("chat · commun");
  for (const bar of sheetLines(one, "fr")) expect(shownFrame).toContain(bar);
  expect(shownFrame).toContain(progress(one, BAR_WIDTH, "fr"));
  expect(shownFrame).toMatchSnapshot();
});
