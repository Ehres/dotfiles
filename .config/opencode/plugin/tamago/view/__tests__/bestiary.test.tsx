/** @jsxImportSource @opentui/solid */
import { expect, test } from "bun:test";
import type { Career } from "../../core/career/career.ts";
import type { Language } from "../../core/language.ts";
import { TAMAGO_ROWS, bestiary } from "../../core/roster/bestiary.ts";
import { tamago, type Tamago } from "../../core/tamago.ts";
import { BAR_WIDTH, progress, sheetLines } from "../../core/text/card.ts";
import { BestiaryView } from "../bestiary.tsx";
import { LanguageProvider } from "../language.tsx";
import { ThemeProvider } from "../theme.tsx";
import { EGG, OWNER } from "./fixtures.ts";
import { mount, trim } from "./render.tsx";
import { TUI_THEME } from "./theme.ts";

/** The dialog over these Careers, the first one active. */
async function open(careers: readonly Career[], language: Language = "en") {
  const tamagos = careers.map((career) => tamago(career));
  const chosen: Tamago[] = [];
  const { frame, mockInput } = await mount(() => (
    <ThemeProvider theme={TUI_THEME}>
      <LanguageProvider language={language}>
        <BestiaryView
          entries={bestiary(careers)}
          tamagos={tamagos}
          active={0}
          clock={0}
          now={0}
          onSelect={(one) => chosen.push(one)}
        />
      </LanguageProvider>
    </ThemeProvider>
  ));
  return { tamagos, chosen, press: mockInput.pressKey, text: async () => trim(await frame()) };
}

test("the bestiary opens on the active Species, hides the others, and walks the Stages reached", async () => {
  const { chosen, press, text } = await open([OWNER, EGG]);
  const first = await text();
  expect(first).toContain("Bestiary 1/20");
  expect(first).toContain("My Tamagos 2");
  expect(first).toContain("▸ 01  cat");
  expect(first).toContain("02  ···");
  expect(first).toContain("20  ···");
  expect(first).toContain("◆ ◆ ◆ ◇");
  expect(first).toMatchSnapshot();

  await press("ARROW_LEFT");
  expect(await text()).toContain("young");

  await press("ARROW_DOWN");
  const second = await text();
  expect(second).toContain("▸ 02  ···");
  expect(second).toContain("not discovered yet");
  expect(second).not.toContain("owl");
  expect(second).toMatchSnapshot();

  await press("RETURN");
  expect(chosen).toEqual([]);
});

test("the Tamagos tab lists eggs too, marks the active one, and selects with return", async () => {
  const { tamagos, chosen, press, text } = await open([OWNER, EGG]);
  await press("TAB");
  const first = await text();
  expect(first).toContain("▸ cat ●");
  expect(first).toContain("cat · common");
  expect(first).toMatchSnapshot();

  await press("ARROW_DOWN");
  const second = await text();
  expect(second).toContain("▸ egg");
  expect(second).toContain("still an egg");
  expect(second).toMatchSnapshot();

  await press("RETURN");
  expect(chosen).toEqual([tamagos[1] as Tamago]);
});

/** An overflowing dialog drops rows from its middle, so every Sheet bar and the last line are asserted, not only the tail. */
test("a longer list scrolls with the cursor, and the tallest Tamago still shows whole", async () => {
  const picks = Object.fromEntries(
    ["hardy", "proud", "watchful", "restless"].map((trait, i) => [`evolution:${["hatchling", "young", "adult", "elder"][i]}`, { trait, at: i }]),
  );
  const careers = Array.from({ length: TAMAGO_ROWS + 2 }, (_, i) => ({ ...OWNER, picks, name: { value: `Momo ${i + 1}`, at: 1 }, hatchedAt: OWNER.hatchedAt + i }));
  const { tamagos, press, text } = await open(careers);
  await press("TAB");
  const whole = async (cursor: number, from: number) => {
    const shown = await text();
    const listed = [...shown.matchAll(/Momo (\d+)(?= ●| *│)/g)].map((found) => Number(found[1]));
    expect(listed).toEqual(Array.from({ length: TAMAGO_ROWS }, (_, i) => from + i));
    expect(shown).toContain(`▸ Momo ${cursor}`);
    expect(shown).toContain(`My Tamagos ${cursor}/${careers.length}`);
    const one = tamagos[cursor - 1] as Tamago;
    for (const bar of sheetLines(one, "en")) expect(shown).toContain(bar);
    expect(shown).toContain(progress(one, BAR_WIDTH, "en"));
    expect(shown).toContain("enter bring to front");
    return shown;
  };
  expect(await whole(1, 1)).toMatchSnapshot();
  for (let i = 1; i < careers.length; i += 1) await press("ARROW_DOWN");
  await whole(careers.length, 3);
  await press("ARROW_UP");
  await whole(careers.length - 1, 3);
});

test("both tabs read in French", async () => {
  const { tamagos, press, text } = await open([OWNER], "fr");
  const species = await text();
  expect(species).toContain("Bestiaire 1/20");
  expect(species).toContain("▸ 01  chat");
  expect(species).toMatchSnapshot();

  await press("TAB");
  const mine = await text();
  expect(mine).toContain("Mes Tamagos 1");
  expect(mine).toContain("adulte · actif");
  for (const bar of sheetLines(tamagos[0] as Tamago, "fr")) expect(mine).toContain(bar);
  expect(mine).toMatchSnapshot();
});
