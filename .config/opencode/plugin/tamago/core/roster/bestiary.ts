import type { Grown } from "../appearance/bodies.ts";
import { SPRITE_HEIGHT } from "../appearance/pixels.ts";
import type { Career } from "../career/career.ts";
import { stage, stageIndex } from "../career/stage.ts";
import { SPECIES } from "../creature/catalog.ts";
import type { Species, SpeciesId } from "../creature/species.ts";

/** The Stages the Bestiary shows, in order: every one but the egg, which reveals no Species. */
export const GROWN: readonly Grown[] = ["hatchling", "young", "adult", "elder"];

/** One Species of the catalog, and the furthest Stage a Career of the Roster took it to; undefined until it is discovered. */
export type Entry = { species: Species; reached: Grown | undefined };

/**
 * The Bestiary: every Species of the catalog, in its order, read from the whole
 * Roster. Computed and never stored: the Roster never shrinks, so a discovery is
 * never lost. An egg discovers nothing, and neither does a Species this build
 * does not know: it draws as the reference, which it is not.
 */
export function bestiary(careers: readonly Career[], table: readonly Species[] = SPECIES): Entry[] {
  const reached = new Map<SpeciesId, Grown>();
  for (const career of careers) {
    const at = stage(career);
    if (at === "egg") continue;
    const before = reached.get(career.species);
    if (before === undefined || stageIndex(at) > stageIndex(before)) reached.set(career.species, at);
  }
  return table.map((species) => ({ species, reached: reached.get(species.id) }));
}

/** How many Species are discovered. */
export function discovered(entries: readonly Entry[]): number {
  return entries.filter((entry) => entry.reached !== undefined).length;
}

export type Tab = "species" | "tamagos";

/** What the bestiary dialog shows: its tab, the highlighted line of each list, and the Stage the highlighted Species is seen at. */
export type Browse = { tab: Tab; entry: number; stage: Grown; tamago: number };

export type BrowseAction = "tab" | "up" | "down" | "left" | "right" | "select";

/** The keys of the bestiary dialog by opentui key name. Changing a key means changing this table, never the view. */
export const BESTIARY_KEYS: Readonly<Record<string, BrowseAction>> = {
  tab: "tab",
  up: "up",
  k: "up",
  down: "down",
  j: "down",
  left: "left",
  h: "left",
  right: "right",
  l: "right",
  return: "select",
};

export function browseAction(key: string): BrowseAction | undefined {
  return BESTIARY_KEYS[key];
}

/** The Stage a Species opens at: the furthest one reached. A Species never met is a silhouette of the adult. */
function opening(entry: Entry | undefined): Grown {
  return entry?.reached ?? "adult";
}

/** The dialog as it opens: on the Species of the active Tamago once it is discovered, else on the first line. */
export function browse(entries: readonly Entry[], active: SpeciesId | undefined): Browse {
  const found = entries.findIndex((entry) => entry.species.id === active && entry.reached !== undefined);
  const entry = Math.max(0, found);
  return { tab: "species", entry, stage: opening(entries[entry]), tamago: 0 };
}

/** The cursor after a move, kept inside [0, count − 1]; it never wraps. */
export function step(cursor: number, by: -1 | 1, count: number): number {
  return Math.min(Math.max(cursor + by, 0), Math.max(count - 1, 0));
}

/** The dialog after a key. A Stage not reached yet stays out of reach, and `select` moves nothing: the view hands it to the shell. */
export function move(at: Browse, action: BrowseAction, entries: readonly Entry[], tamagos: number): Browse {
  switch (action) {
    case "select":
      return at;
    case "tab":
      return { ...at, tab: at.tab === "species" ? "tamagos" : "species" };
    case "up":
    case "down": {
      const by = action === "up" ? -1 : 1;
      if (at.tab === "tamagos") return { ...at, tamago: step(at.tamago, by, tamagos) };
      const entry = step(at.entry, by, entries.length);
      return entry === at.entry ? at : { ...at, entry, stage: opening(entries[entry]) };
    }
    case "left":
    case "right": {
      const reached = entries[at.entry]?.reached;
      if (at.tab === "tamagos" || reached === undefined) return at;
      const seen = step(GROWN.indexOf(at.stage), action === "left" ? -1 : 1, GROWN.indexOf(reached) + 1);
      return { ...at, stage: GROWN[seen] ?? at.stage };
    }
  }
}

/** The Tamagos listed at once, as many as the Sprite beside them is tall: the Roster never shrinks, so a longer list scrolls. */
export const TAMAGO_ROWS = SPRITE_HEIGHT;

/** The first line shown after a move: the list scrolls just enough to keep the cursor among its `TAMAGO_ROWS` lines. */
export function scroll(first: number, cursor: number): number {
  return Math.min(Math.max(first, cursor - TAMAGO_ROWS + 1), cursor);
}
