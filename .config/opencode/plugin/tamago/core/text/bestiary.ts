import type { Grown } from "../appearance/bodies.ts";
import type { Language, Phrase } from "../language.ts";
import { say } from "../language.ts";
import { GROWN, type Entry, type Tab } from "../roster/bestiary.ts";
import type { Tamago } from "../tamago.ts";
import { stageName } from "./card.ts";
import { ACTIVE, RARITY_TEXT, STAGE_TEXT } from "./tables.ts";
import { word } from "./word.ts";

export const TAB_TEXT: Record<Tab, Phrase> = {
  species: { en: "Bestiary", fr: "Bestiaire" },
  tamagos: { en: "My Tamagos", fr: "Mes Tamagos" },
};

/** The keys of each tab, on the last line of the dialog. */
export const HINTS: Record<Tab, Phrase> = {
  species: { en: "tab my Tamagos · ↑↓ species · ←→ stage", fr: "tab mes Tamagos · ↑↓ espèce · ←→ stade" },
  tamagos: { en: "tab bestiary · ↑↓ Tamago · enter bring to front", fr: "tab bestiaire · ↑↓ Tamago · entrée mettre devant" },
};

/** What an undiscovered Species shows in place of its label. */
export const HIDDEN = "···";
export const UNDISCOVERED: Phrase = { en: "not discovered yet", fr: "pas encore découverte" };

/** One line of the index: the number of the Species in the catalog, and its label once discovered. */
export function entryLine(entry: Entry, index: number, language: Language): string {
  const label = entry.reached === undefined ? HIDDEN : say(entry.species.label, language);
  return `${String(index + 1).padStart(2, "0")}  ${label}`;
}

/** Under the Sprite: the label, the Stage it is seen at and the Rarity. An undiscovered Species gives none of them away. */
export function entryDetails(entry: Entry, seen: Grown, language: Language): string[] {
  if (entry.reached === undefined) return [HIDDEN, say(UNDISCOVERED, language)];
  const { label, gender, rarity } = entry.species;
  return [say(label, language), word(STAGE_TEXT[seen], language, gender), word(RARITY_TEXT[rarity], language, gender)];
}

/** One mark per Stage, full once reached, and whether it is the one seen, for the view to colour. None before the discovery. */
export function stageMarks(entry: Entry, seen: Grown): { mark: string; seen: boolean }[] {
  const { reached } = entry;
  if (reached === undefined) return [];
  return GROWN.map((one, index) => ({ mark: index <= GROWN.indexOf(reached) ? "◆" : "◇", seen: one === seen }));
}

/** A line of the Tamagos list: the Name it was given, else its Species, else that it is an egg. The default Name would repeat on every line. */
export function tamagoLine(tamago: Tamago, language: Language): string {
  const named = tamago.career.name?.value;
  if (named !== undefined) return named;
  return tamago.stage === "egg" ? stageName(tamago, language) : say(tamago.species.label, language);
}

/** The Stage of a listed Tamago, and whether it is the active one. */
export function standing(tamago: Tamago, active: boolean, language: Language): string {
  const stage = stageName(tamago, language);
  return active ? `${stage} · ${word(ACTIVE, language, tamago.species.gender)}` : stage;
}
