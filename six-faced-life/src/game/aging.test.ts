import { expect, it } from "vitest";
import { naturalAge } from "./aging";
import { advance, beginLife, choose, getDecision } from "./engine";
import { createExpandedLife } from "./expanded/origins";
import { isLife, loadGame } from "./storage";
import type { Life } from "./types";
import { LEGACY_RACES, RACES, lifeStage } from "./world";

function restore(active: Life) {
  const result = loadGame({
    getItem: () => JSON.stringify({ version: 1, active, archive: [] }),
    setItem: () => { throw Error("unexpected write"); },
  });
  expect(result.error).toBeNull();
  return result.data.active!;
}

it.each([
  [5, "dwarf", 320, 380],
  [43, "beastfolk", 300, 360],
  [109, "migurd", 330, 390],
  [124, "elf", 340, 400],
] as const)("seed %i can live to natural old age as %s", (seed, race, min, max) => {
  expect(naturalAge(race, 0)).toBe(min);
  expect(naturalAge(race, 1 - Number.EPSILON)).toBe(max);
  expect(lifeStage(180, race)).toBe("Adulthood");
  expect(lifeStage(180, race, false)).toBe("Later years");
  const birth = createExpandedLife({ seed });
  expect(birth.race).toBe(race);
  expect(birth.expansion.family.people[0].lifespan).toBe(RACES[race].lifespan);
  let life = beginLife(birth);
  const old = { ...life, deathAge: LEGACY_RACES[race].lifespan };
  const migrated = restore(old);
  expect(migrated.deathAge).toBeGreaterThanOrEqual(min);
  expect(migrated.deathAge).toBeLessThanOrEqual(max);
  expect(migrated).toMatchObject({ pending: old.pending, rng: old.rng, history: old.history });
  expect(restore(migrated)).toEqual(migrated);

  for (let i = 0; i < 1000 && life.phase !== "ended"; i++) {
    const options = getDecision(life)?.choices.filter(c => !c.disabled);
    const choice = options?.find(c => ["expanded.work.farmer", "expanded.work.laborer"].includes(c.id))
      ?? options?.find(c => c.id.endsWith(".later"))
      ?? options?.find(c => !c.cost && !c.risk &&
        !["expanded.orsted.accept", "expanded.hitogami.accept", "expanded.career.training"].includes(c.id));
    life = choice ? choose(life, choice.id) : advance(life, "year");
    if (life.age === 300) life = restore(life);
  }
  expect(life.ending?.cause).toBe("aging");
  expect(life.age).toBe(birth.deathAge);
  expect(isLife(life)).toBe(true);
  const completed = { ...life, deathAge: old.deathAge };
  expect(restore(completed).deathAge).toBe(old.deathAge);
});

it("keeps the original Human and Superd birth rolls", () => {
  for (const race of ["human", "superd"] as const)
    for (const roll of [0, 0.5, 0.999])
      expect(naturalAge(race, roll)).toBe(Math.floor(RACES[race].lifespan * (0.88 + 0.3 * roll)));
});
