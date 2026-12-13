import type { ExpandedLife, RaceId } from "./types";
import { LEGACY_RACES, RACES } from "./world";

// Use exactly one existing birth roll. The four revised ranges span 61 ages.
export function naturalAge(race: RaceId, roll: number) {
  const { lifespan, maxAge } = RACES[race];
  return race === "human" || race === "superd"
    ? Math.min(maxAge, Math.floor(lifespan * (0.88 + roll * 0.3)))
    : lifespan - 30 + Math.floor(roll * 61);
}

// Old and new ranges are disjoint. Retain the relative position of an old
// roll without rerolling, changing completed lives or touching custom ages.
export function extendActiveLife(life: ExpandedLife) {
  const old = LEGACY_RACES[life.race].lifespan;
  if (old === RACES[life.race].lifespan || life.phase === "ended") return;
  const low = Math.floor(old * 0.88);
  const high = Math.ceil(old * 1.18) - 1;
  if (life.deathAge < low || life.deathAge > high) return;
  life.deathAge = naturalAge(life.race, (life.deathAge - low + 0.5) / (high - low + 1));
}

// Budget roughly 70 health over a nonhuman lifetime, including elder years.
// Injury, strenuous focus, hardship and recovery retain their own effects.
export function agingLoss(life: ExpandedLife) {
  const rate = life.race === "human" ? 1 : 60 / life.deathAge;
  return rate * (life.age > life.deathAge * 0.7 ? 2 : 0.8);
}
