import { createLife as legacyBirth } from "../legacy/engine";
import { REGIONS, RACES } from "../world";
import { getProgression, MAGIC_SCHOOLS } from "../progression";
import type { ExpandedLife, LifeOptions, RegionId, RaceId } from "../types";
import type { WorkRecord, Occupation, Relative } from "./types";
import { WEALTH, SUPPORT, PURSE, FAMILY_FUNDS, OCCUPATIONS, SOCIAL_BIRTH, MIN_BIRTH_YEAR, MAX_BIRTH_YEAR } from "./balance";
import { draw, weighted } from "./random";

import { generateGenetics as initialGenetics } from "./genetics";
import { ensureEducationAccess } from "./education-access-state";
import { emptySwordState, syncSwordCompatibility } from './sword-state';
import { emptyCareerPaths } from './career-state';
import { createSocialState } from './social-state';
import { newSuccessionState } from "./succession-state";

const ASURA_HUMAN_NOBLE_CHANCE = 0.06;
const asuraNobleChances: Partial<Record<RaceId, number>> = {
  human: ASURA_HUMAN_NOBLE_CHANCE,
  elf: 0.02,
};
const asuraRaces = REGIONS.asura.races.filter(race => race !== "migurd");
const asuraHumanShare = asuraRaces.filter(race => race === "human").length / asuraRaces.length;
// Keep the original royal outcomes among rolled nobles. Fill the gap to the
// overall Asura target using human births whose noble roll did not succeed.
const royalCommonerChance =
  (SOCIAL_BIRTH.royalChance / asuraHumanShare -
    ASURA_HUMAN_NOBLE_CHANCE * SOCIAL_BIRTH.royalNobleChance) /
  (1 - ASURA_HUMAN_NOBLE_CHANCE);

const asuraNobleRollShare = asuraRaces.reduce(
  (sum, race) => sum + (asuraNobleChances[race] ?? 0),
  0,
) / asuraRaces.length;
// Some of the original noble rolls were royal. Add ordinary nobles only from
// the births left after the existing noble and royal rolls.
const existingOrdinaryNobleShare = asuraNobleRollShare -
  asuraHumanShare * ASURA_HUMAN_NOBLE_CHANCE * SOCIAL_BIRTH.royalNobleChance;
const additionalOrdinaryNobleChance =
  (SOCIAL_BIRTH.asuraOrdinaryNobleChance - existingOrdinaryNobleShare) /
  (1 - existingOrdinaryNobleShare - SOCIAL_BIRTH.royalChance);

export function createExpandedLife(options: LifeOptions = {}): ExpandedLife {
  const base = legacyBirth(options);
  const stream = { rng: (base.seed ^ 0xa71c09ef) >>> 0 };
  // Preserve the later origin rolls for this seed even when the year is chosen.
  const rolledYear = MIN_BIRTH_YEAR + Math.floor(draw(stream) * (MAX_BIRTH_YEAR - MIN_BIRTH_YEAR + 1));
  const chosenYear = options.birthYear;
  const birthYear = chosenYear !== undefined && Number.isInteger(chosenYear) &&
    chosenYear >= MIN_BIRTH_YEAR && chosenYear <= MAX_BIRTH_YEAR ? chosenYear : rolledYear;
  const region = base.birthRegion;
  const pool =
    region === "demon"
      ? ([
          ["migurd", 55],
          ["dwarf", 25],
          ["superd", 20],
        ] as const)
      : REGIONS[region].races
          .filter((r) => r !== "migurd")
          .map((r) => [r, 1] as const);
  const race: RaceId = weighted(stream, pool);
  const nobleChance: Partial<
    Record<RegionId, Partial<Record<RaceId, number>>>
  > = {
    asura: asuraNobleChances,
    ranoa: { human: 0.03, elf: 0.02, dwarf: 0.01 },
    millis: { human: 0.04, dwarf: 0.01 },
  };
  const nobleRoll = draw(stream) < (nobleChance[region]?.[race] ?? 0);
  const royalStream = { rng: (base.seed ^ SOCIAL_BIRTH.royalSeed) >>> 0 };
  const royal = region === "asura" && race === "human" &&
    draw(royalStream) < (nobleRoll ? SOCIAL_BIRTH.royalNobleChance : royalCommonerChance);
  const noble = nobleRoll || royal || (region === "asura" &&
    draw({ rng: (base.seed ^ SOCIAL_BIRTH.asuraOrdinaryNobleSeed) >>> 0 }) <
      additionalOrdinaryNobleChance);
  const wealth = weighted(stream, WEALTH[race]);
  const locality =
    region === "asura"
      ? weighted(stream, [
          ["fittoa", 20],
          ["capital", 15],
          ["countryside", 65],
        ])
      : "settlement";
  const worldSeed = Math.floor(draw(stream) * 4294967296);
  const familyRng = Math.floor(draw(stream) * 4294967296);
  const people: Relative[] = base.family.map((p, i) => ({
    id: p.id,
    name: p.name,
    role: "parent",
    parents: [],
    race,
    ancestry: [race],
    born: birthYear + p.bornAt,
    died: null,
    lifespan: RACES[race].lifespan,
    strength: 70,
    genetics: initialGenetics(stream),
    partner: i === 0 ? "father" : "mother",
    children: 1,
    generation: -1,
    home: region,
    educated: noble,
    occupation: "worker",
  }));
  const genetics = initialGenetics(
    stream,
    people.map((p) => p.genetics),
  );
  const records = Object.fromEntries(
    OCCUPATIONS.map((id) => [id, { xp: 0, years: 0, level: 0, reputation: 0 }]),
  ) as Record<Occupation, WorkRecord>;
  const life: ExpandedLife = {
    ...base,
    ruleset: "expanded-1",
    race,
    rng: stream.rng,
    coins: PURSE[wealth],
    deathAge: Math.min(
      RACES[race].maxAge,
      Math.floor(RACES[race].lifespan * (0.88 + draw(stream) * 0.3)),
    ),
    expansion: {
      swords: emptySwordState(),
      version: 1,
      birthYear,
      worldSeed,
      succession: newSuccessionState(worldSeed),
      familyRng,
      nextId: 1,
      origin: {
        wealth,
        status: noble ? "noble" : "commoner",
        locality,
        birthplace: locality,
        patron: noble,
        ancestry: [race],
      },
      economy: {
        support: SUPPORT[wealth],
        familyFunds: FAMILY_FUNDS[wealth],
        assets: 0,
        unmetFood: 0,
        unmetShelter: 0,
        unmetCare: 0,
        peak: PURSE[wealth],
        protectionUntil: birthYear - 1,
        aidUntil: birthYear - 1,
        travelUntil: birthYear - 1,
        unsafeWork: false,
        lastIncome: 0,
        lastExpenses: 0,
        deprivedYears: 0,
      },
      education: {
        stage: noble ? "basic" : "none",
        assessment: 0,
        assessed: false,
        scholarship: false,
        probation: false,
        successfulYears: 0,
        research: 0,
        previousKnowledge: 18,
        previousXp: 0,
        budget: 0,
      },
      career: { role: "child", records, timeline: [] },
      standing: {
        status: noble ? "noble" : "commoner",
        reputation: 0,
        trust: 0,
        service: 0,
        feats: [],
        title: null,
        titles: [],
      },
      politics: {
        faction: null,
        trust: 0,
        refused: {},
        pursuitUntil: birthYear - 1,
        obligations: 0,
        contact: noble,
        records: [],
      },
      genetics,
      family: {
        people,
        marriages: [],
        cohorts: [],
        directBorn: 0,
        distantBorn: 0,
        distantDead: 0,
        friends: [],
      },
      facts: [],
      queue: [],
      lastRandom: -3,
      processedYear: birthYear - 1,
      history: [],
      summary: null,
      study: "water",
    },
  };
  if (options.magicPractice && Object.hasOwn(MAGIC_SCHOOLS, options.magicPractice)) {
    const school = options.magicPractice;
    life.expansion.study = school;
    life.progression = { ...getProgression(life), specialization: school };
    life.training.discipline = MAGIC_SCHOOLS[school].name;
  }
  life.rng = stream.rng;
  life.family = people.map((p) => ({
    id: p.id,
    name: p.name,
    role: p.id === "mother" ? "Mother" : "Father",
    bornAt: p.born - birthYear,
    lifespan: p.lifespan,
  }));
  // Birth text is presented from structured origin facts in both languages.
  life.history = [
    {
      id: 1,
      age: 0,
      title: "A life in history",
      text: "A new life begins with memories of another world.",
      kind: "birth",
      message: { key: "expanded.birth" },
    },
  ];
  ensureEducationAccess(life);
  syncSwordCompatibility(life);
  life.expansion.careerPaths=emptyCareerPaths(life.expansion.birthYear);
  life.expansion.social = createSocialState(life, royal ? "asura" : null);
  return life;
}
