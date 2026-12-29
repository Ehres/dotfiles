import { test } from "node:test";
import assert from "node:assert/strict";
import { entryDetails, entryLine, stageMarks, standing, tamagoLine } from "../bestiary.ts";
import { freshCareer } from "../../career/career.ts";
import { species } from "../../creature/species.ts";
import type { Entry } from "../../roster/bestiary.ts";
import { tamago } from "../../tamago.ts";

const T0 = 1_700_000_000_000;
const owl: Entry = { species: species("owl"), reached: "adult" };
const hidden: Entry = { species: species("owl"), reached: undefined };

test("a line numbers the Species and names it once discovered", () => {
  assert.equal(entryLine(owl, 1, "en"), "02  owl");
  assert.equal(entryLine(owl, 1, "fr"), "02  chouette");
  assert.equal(entryLine(hidden, 9, "en"), "10  ···");
});

test("the details give the Stage seen and the Rarity, agreeing in French", () => {
  assert.deepEqual(entryDetails(owl, "hatchling", "en"), ["owl", "hatchling", "common"]);
  assert.deepEqual(entryDetails(owl, "hatchling", "fr"), ["chouette", "nouveau-née", "commune"]);
});

test("an undiscovered Species gives away neither its label nor its Rarity", () => {
  assert.deepEqual(entryDetails(hidden, "adult", "en"), ["···", "not discovered yet"]);
  assert.deepEqual(entryDetails(hidden, "adult", "fr"), ["···", "pas encore découverte"]);
  assert.deepEqual(stageMarks(hidden, "adult"), []);
});

test("the marks are full up to the Stage reached, and point at the one seen", () => {
  const marks = stageMarks(owl, "young");
  assert.equal(marks.map((one) => one.mark).join(""), "◆◆◆◇");
  assert.deepEqual(marks.map((one) => one.seen), [false, true, false, false]);
});

test("standing says the Stage, and who is active", () => {
  const one = tamago({ ...freshCareer(T0), species: "owl", sessions: 2_000 });
  assert.equal(standing(one, false, "en"), "elder");
  assert.equal(standing(one, true, "en"), "elder · active");
  assert.equal(standing(one, true, "fr"), "ancienne · active");
  assert.equal(standing(tamago({ ...freshCareer(T0), species: "cat" }), true, "fr"), "œuf · actif");
});

test("a Tamago is listed by its Name, else its Species, and an unnamed egg gives nothing away", () => {
  const grown = { ...freshCareer(T0), species: "owl", sessions: 2_000 };
  assert.equal(tamagoLine(tamago({ ...grown, name: { value: "Momo", at: 1 } }), "fr"), "Momo");
  assert.equal(tamagoLine(tamago(grown), "fr"), "chouette");
  assert.equal(tamagoLine(tamago({ ...freshCareer(T0), species: "owl" }), "fr"), "œuf");
});
