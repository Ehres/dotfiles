import { test } from "node:test";
import assert from "node:assert/strict";
import { GROWN, TAMAGO_ROWS, bestiary, browse, browseAction, discovered, move, scroll, step, type Browse } from "../bestiary.ts";
import { freshCareer, type Career } from "../../career/career.ts";
import { STAGES } from "../../career/stage.ts";
import { SPECIES } from "../../creature/catalog.ts";

const T0 = 1_700_000_000_000;
/** A session weighs 10 XP: 20 make a common hatchling, 600 an adult, 2,000 an elder. */
const career = (species: string, sessions: number, hatchedAt = T0): Career => ({ ...freshCareer(hatchedAt), species, sessions });
const reachedBy = (careers: Career[]) => Object.fromEntries(bestiary(careers).flatMap((one) => (one.reached ? [[one.species.id, one.reached]] : [])));

test("GROWN is every Stage but the egg, in order", () => {
  assert.deepEqual(["egg", ...GROWN], STAGES.map((one) => one.id));
});

test("the Bestiary lists the whole catalog in its order, and an empty Roster discovers nothing", () => {
  const entries = bestiary([]);
  assert.deepEqual(entries.map((one) => one.species.id), SPECIES.map((one) => one.id));
  assert.equal(discovered(entries), 0);
});

test("a Species is discovered at the hatch, never by its egg", () => {
  assert.deepEqual(reachedBy([career("cat", 0)]), {});
  assert.deepEqual(reachedBy([career("cat", 20)]), { cat: "hatchling" });
});

test("several Careers of one Species keep the furthest Stage, whatever their order", () => {
  const grown = career("fox", 1_000);
  const small = career("fox", 30, T0 + 1);
  assert.deepEqual(reachedBy([grown, small]), { fox: "adult" });
  assert.deepEqual(reachedBy([small, grown]), { fox: "adult" });
  assert.equal(discovered(bestiary([small, grown, career("owl", 20)])), 2);
});

test("a Species this build does not know discovers nothing, the reference included", () => {
  assert.deepEqual(reachedBy([career("nope", 2_000)]), {});
});

test("the keys: arrows and vim letters move, tab changes tab, return selects, anything else is nothing", () => {
  assert.deepEqual(["up", "k", "down", "j", "left", "h", "right", "l"].map(browseAction), ["up", "up", "down", "down", "left", "left", "right", "right"]);
  assert.equal(browseAction("tab"), "tab");
  assert.equal(browseAction("return"), "select");
  assert.equal(browseAction("escape"), undefined);
});

const entries = bestiary([career("cat", 600), career("frog", 2_000)]);

test("browse opens on the active Species once discovered, at the Stage it reached, else on the first line", () => {
  assert.deepEqual(browse(entries, "frog"), { tab: "species", entry: 2, stage: "elder", tamago: 0 });
  assert.equal(browse(entries, "owl").entry, 0, "an active egg does not give its Species away");
  assert.equal(browse(entries, undefined).entry, 0);
});

test("tab goes back and forth and keeps each tab's place", () => {
  const start = browse(entries, "frog");
  const other = move(start, "tab", entries, 3);
  assert.equal(other.tab, "tamagos");
  const moved = move(other, "down", entries, 3);
  assert.deepEqual(moved, { ...start, tab: "tamagos", tamago: 1 });
  assert.deepEqual(move(moved, "tab", entries, 3), { ...start, tamago: 1 });
});

test("left and right walk the Stages reached and no further", () => {
  const cat = browse(entries, "cat");
  assert.equal(cat.stage, "adult");
  assert.equal(move(cat, "right", entries, 1).stage, "adult", "the elder was never reached");
  const young = move(cat, "left", entries, 1);
  assert.equal(young.stage, "young");
  assert.equal(move(young, "right", entries, 1).stage, "adult");
  assert.equal(move({ ...cat, stage: "hatchling" }, "left", entries, 1).stage, "hatchling");
});

test("an undiscovered Species has no Stage to walk, and a new line opens at its own", () => {
  const young: Browse = { tab: "species", entry: 0, stage: "young", tamago: 0 };
  const owl = move(young, "down", entries, 1);
  assert.deepEqual(owl, { ...young, entry: 1, stage: "adult" });
  assert.equal(move(owl, "left", entries, 1), owl);
  assert.equal(move(owl, "down", entries, 1).stage, "elder");
  assert.equal(move(young, "up", entries, 1), young, "stopped at the top, the Stage seen stays");
});

test("in the Tamagos tab left and right do nothing, and select moves nothing anywhere", () => {
  const at: Browse = { tab: "tamagos", entry: 0, stage: "adult", tamago: 0 };
  assert.equal(move(at, "left", entries, 2), at);
  assert.equal(move(at, "select", entries, 2), at);
});

test("step moves the cursor by one and stops at both ends", () => {
  assert.equal(step(0, -1, 3), 0);
  assert.equal(step(1, -1, 3), 0);
  assert.equal(step(1, 1, 3), 2);
  assert.equal(step(2, 1, 3), 2);
  assert.equal(step(0, 1, 0), 0);
});

test("scroll moves the list only when the cursor leaves it, by as little as it takes", () => {
  assert.equal(scroll(0, TAMAGO_ROWS - 1), 0, "the last line shown does not scroll");
  assert.equal(scroll(0, TAMAGO_ROWS), 1);
  assert.equal(scroll(1, 1), 1, "going back up inside the list does not scroll");
  assert.equal(scroll(1, 0), 0);
});
