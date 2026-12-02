import { expect, it } from "vitest";
import { advance, choose, getDecision, openActivity } from "../engine";
import { syncSpells } from "../progression";
import { loadGame, saveGame } from "../storage";
import { applyEducationYear, enrollUniversity, recordStudyYear, withdrawUniversity } from "./education";
import { createExpandedLife } from "./origins";
import type { ExpandedLife } from "../types";

function mage() {
  const life = createExpandedLife({ seed: 32, region: "ranoa", magicPractice: "water" });
  delete life.expansion.social;
  life.phase = "alive";
  life.age = 21;
  life.coins = life.expansion.economy.peak = 600;
  life.stats.knowledge = 75;
  life.training.magicXp = life.progression!.magic.water.xp = 560;
  life.training.magicCap = 3;
  return life;
}

function restore(life: ExpandedLife): ExpandedLife {
  let saved = "";
  const storage = {
    getItem: () => saved,
    setItem: (_: string, value: string) => { saved = value; },
  };
  expect(saveGame(storage, { version: 1, active: life, archive: [] })).toBe(true);
  const result = loadGame(storage);
  expect(result.error).toBeNull();
  return result.data.active as ExpandedLife;
}

it("blocks King instruction before earning a Ranoa credit and permits it after one", () => {
  const life = mage();
  const instruction = (candidate: ExpandedLife) => openActivity(candidate, "instruction");
  const id = "expanded.instruction.magic";
  const before = instruction(life);
  expect(getDecision(before)?.choices.find((choice) => choice.id === id)).toMatchObject({ disabled: true });
  expect(choose(before, id)).toBe(before);
  expect(enrollUniversity(life)).toBe(true);
  expect(choose(instruction(life), id).training.magicCap).toBe(3);

  life.training.magicXp += 12;
  applyEducationYear(life, true);
  expect(life.expansion.education.successfulYears).toBe(0);
  life.training.magicXp += 12;
  applyEducationYear(life);
  expect(life.expansion.education.successfulYears).toBe(1);
  const qualified = restore(life);
  withdrawUniversity(qualified);
  expect(enrollUniversity(qualified)).toBe(true);
  expect(qualified.expansion.education.successfulYears).toBe(0);
  const promoted = choose(instruction(restore(qualified)), id);
  expect(promoted.training.magicCap).toBe(4);
  expect(promoted.progression!.magic.water.spells).toContain("river-ward");
});

it("retains previously earned King ranks and spells per school on reload", () => {
  const life = mage();
  life.training.magicCap = 5;
  life.progression!.magic.water.spells.push("river-ward");
  life.progression!.magic.fire.xp = 559;
  const restored = restore(life);
  expect(restored.expansion.grandfatheredMagicRanks).toEqual({ water: 4 });
  restored.progression!.magic.fire.xp = 1_000;
  restored.progression!.magic.water.xp = 1_000;
  syncSpells(restored);
  const again = restore(restored);
  expect(again.progression!.magic.water.spells).toContain("river-ward");
  expect(again.progression!.magic.water.spells).not.toContain("tidal-sanctuary");
  expect(again.expansion.grandfatheredMagicRanks).toEqual({ water: 4 });
  expect(again.progression!.magic.fire.spells).toHaveLength(4);
});

it("pauses a student's credit and tuition when they travel away from Ranoa", () => {
  const life = mage();
  expect(enrollUniversity(life)).toBe(true);
  const away = choose(openActivity(life, "travel"), "expanded.travel.move-millis") as ExpandedLife;
  expect(away.region).toBe("millis");
  const elapsed = advance(away, "year") as ExpandedLife;
  expect(elapsed.expansion.education).toMatchObject({
    stage: "university", successfulYears: 0, budget: away.expansion.education.budget,
  });
  expect(elapsed.history.at(-1)?.text).toContain("outside Ranoa");
  expect(choose(openActivity(elapsed, "instruction"), "expanded.instruction.magic").training.magicCap).toBe(3);
});

it("learns eligible spells in other schools when the first credit lifts an old cap", () => {
  const old = mage();
  old.training.magicCap = 5;
  old.progression!.magic.fire.xp = 559;
  const life = restore(old);
  life.progression!.magic.fire.xp = 560;
  syncSpells(life);
  const spells = () => life.progression!.magic.fire.spells;
  expect(spells()).not.toContain("hearth-ward");
  expect(enrollUniversity(life)).toBe(true);
  life.training.magicXp += 12;
  applyEducationYear(life);
  expect(spells()).toContain("hearth-ward");
});

it("recognizes credited study from before an old save re-enrolled", () => {
  const life = mage();
  expect(enrollUniversity(life)).toBe(true);
  life.training.magicXp += 12;
  applyEducationYear(life);
  recordStudyYear(life);
  withdrawUniversity(life);
  expect(enrollUniversity(life)).toBe(true);
  delete life.expansion.education.kingMagicCredit;
  expect(life.expansion.education.successfulYears).toBe(0);
  const restored = restore(life);
  expect(choose(openActivity(restored, "instruction"), "expanded.instruction.magic").training.magicCap).toBe(4);
});
