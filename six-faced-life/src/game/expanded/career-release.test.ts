import { describe, expect, it } from "vitest";
import { createExpandedLife } from "./origins";
import { chooseExpanded, advanceExpanded, finishExpanded } from "./engine";
import { getExpandedDecision } from "./events";
import { openExpandedActivity } from "./activities";
import {
  enterCareerNode,
  promoteCareerNode,
  careerVacancy,
} from "./career-paths";
import { CAREER_NODES, type CareerNodeId } from "./career-catalogue";
import { careerNodeText } from "../../i18n/careers";
import { loadGame, saveGame, isLife } from "../storage";
import { getProgression } from "../progression";
import { allocateSwordStyle, syncSwordCompatibility } from "./sword-state";
import type { ExpandedLife } from "../types";
import { activateCareerPaths } from './career-migration';

function qualified() {
  const l = createExpandedLife({ seed: 1 });
  delete l.expansion.social; // Qualified adult compatibility fixture, without an unplayed childhood liability.
  l.phase = "alive";
  l.age = 25;
  l.pending = null;
  l.region = "ranoa";
  l.deathAge = 1000;
  l.stats.health = 100;
  l.stats.knowledge = 90;
  l.coins = 10000;
  l.expansion.economy.peak = 10000;
  l.focus = "work";
  l.training.magicXp = 500;
  l.training.magicCap = 2;
  l.progression!.magic.water.xp = 500;
  l.progression!.magic.healing.xp = 500;
  l.expansion.training!.records.healer = {
    units: 6, school: "healing", completedYear: l.expansion.birthYear + 24,
    placementAccepted: false, millisCompleted: true,
  };
  l.expansion.study = "water";
  allocateSwordStyle(l, "sword-god");
  l.expansion.swords!.tracks["sword-god"] = { xp: 500, cap: 2 };
  syncSwordCompatibility(l);
  l.expansion.standing.trust = 50;
  l.expansion.standing.reputation = 70;
  l.expansion.standing.service = 10;
  l.expansion.origin.patron = true;
  return l;
}
function reload(l: ExpandedLife) {
  let raw = "";
  const storage = {
    getItem: () => raw,
    setItem: (_: string, v: string) => {
      raw = v;
    },
  };
  expect(saveGame(storage, { version: 1, active: l, archive: [] })).toBe(true);
  const result = loadGame(storage);
  expect(result.error).toBeNull();
  return result.data.active as ExpandedLife;
}
function settle(l: ExpandedLife) {
  for (let guard = 0; l.pending && guard < 30; guard++) {
    const d = getExpandedDecision(l)!;
    const c =
      d.choices.find((c) => c.id.endsWith(".later")) ??
      d.choices.find((c) => !c.disabled && !c.cost)!;
    l = chooseExpanded(l, c.id);
  }
  expect(l.pending).toBeNull();
  return l;
}
describe("complete career journeys and save futures", () => {
  it("offers a single Priest–Healer track with its current and next ranks", () => {
    let l = qualified();
    expect(enterCareerNode(l, "cleric")).toBe(false);
    expect(enterCareerNode(l, "healer")).toBe(true);
    l = openExpandedActivity(l, "career");
    l = chooseExpanded(l, "expanded.career.path-healing");
    const decision = getExpandedDecision(l)!;
    expect(decision.choices.map((option) => option.id)).toEqual([
      "expanded.career-path.enter-healer",
      "expanded.career-path.promote-senior-healer",
      "expanded.career-path.enter-clinic-leader",
      "expanded.career-path.train-healer",
      "expanded.career-path.back",
      "expanded.career-path.later",
    ]);
    expect(decision.choices[0].label).toBe("Current: Priest–Healer");
    expect(decision.choices[1].requirements).toEqual(expect.arrayContaining([
      expect.objectContaining({ id: "career-years", required: 2 }),
      expect.objectContaining({ id: "work-units", required: 6 }),
      expect.objectContaining({ id: "milestones", required: 1 }),
    ]));
    expect(careerNodeText("healer", "th")).toBe("นักบวชผู้รักษา");
  });

  it("restores a former Cleric's earned rank, progress and pay exactly once", () => {
    const l = qualified();
    const paths = l.expansion.careerPaths!;
    const year = l.expansion.birthYear + l.age;
    l.career = "healer";
    l.progression = getProgression(l);
    l.expansion.career.role = "cleric";
    paths.active = "senior-cleric";
    paths.earned.cleric = { year: year - 5, source: "earned" };
    paths.earned["senior-cleric"] = { year, source: "earned" };
    paths.work.healer = { years: 1, units: 2, milestones: 1 };
    paths.work.cleric = { years: 5, units: 14, milestones: 3 };
    const restored = reload(l);
    expect(restored.expansion.career.role).toBe("healer");
    const migrated = restored.expansion.careerPaths!;
    expect(migrated.active).toBe("senior-healer");
    expect(migrated.earned["senior-healer"]).toEqual({ year, source: "earned" });
    expect(migrated.work.healer).toEqual({ years: 6, units: 16, milestones: 4 });
    expect(migrated.payFloor.healer).toBe(60);
    expect(isLife(restored)).toBe(true);
    expect(reload(restored)).toEqual(restored);
  });

  it.each(['professor','knight'] as const)('re-enters ordinary work after %s without restoring a different occupation or bypassing vacancies',prestige=>{
    for(const inherited of [false,true]) {
      let l=qualified();l.expansion.education.stage='graduated';l.expansion.education.successfulYears=4;l.expansion.education.research=2;l.expansion.career.records.teacher.years=5;
      const ordinary=prestige==='professor'?'magic-teacher':'sworn-service';
      expect(enterCareerNode(l,ordinary)).toBe(true);
      for(let seed=0;seed<1000;seed++){l.expansion.worldSeed=seed;if(careerVacancy(l,prestige))break;}
      expect(enterCareerNode(l,prestige)).toBe(true);
      if(inherited){delete l.expansion.careerPaths;l=activateCareerPaths(l);}
      expect(enterCareerNode(l,'laborer')).toBe(true);
      for(let seed=0;seed<1000;seed++){l.expansion.worldSeed=seed;if(!careerVacancy(l,prestige))break;}
      l=openExpandedActivity(l,'career');l=chooseExpanded(l,`expanded.career.path-${prestige==='professor'?'magic':'martial'}`);
      l=chooseExpanded(l,`expanded.career-path.enter-${ordinary}`);
      expect(l.expansion.career.role).toBe(prestige==='professor'?'teacher':'guard');
      expect(CAREER_NODES[l.expansion.careerPaths!.active!].occupation).toBe(l.expansion.career.role);
      expect(l.expansion.careerPaths!.active).not.toBe(prestige);
      expect(isLife(l)).toBe(true);expect(reload(l)).toEqual(l);
    }
  });
  it.each<[CareerNodeId, CareerNodeId, number]>([
    ["farmhand", "farmer", 2],
    ["trade-assistant", "merchant", 2],
    ["swordsman", "senior-swordsman", 5],
    ["guard", "guard-captain", 5],
    ["mage", "senior-mage", 2],
    ["healer", "senior-healer", 2],
  ])(
    "earns %s → %s through work and manual acceptance",
    (start, target, years) => {
      let l = qualified();
      expect(enterCareerNode(l, start)).toBe(true);
      for (let i = 0; i < years; i++) {
        const restored = reload(l),
          a = advanceExpanded(l, "year"),
          b = advanceExpanded(restored, "year");
        expect(b).toEqual(a);
        l = settle(a);
        expect(l.phase).toBe("alive");
        l = openExpandedActivity(l, "career-work");
        l = chooseExpanded(l, "expanded.career-work.safe");
        expect(isLife(l)).toBe(true);
      }
      expect(l.expansion.careerPaths!.active).toBe(start);
      l = openExpandedActivity(l, "career");
      l = chooseExpanded(
        l,
        `expanded.career.path-${CAREER_NODES[target].path}`,
      );
      l = chooseExpanded(reload(l), `expanded.career-path.promote-${target}`);
      expect(l.expansion.careerPaths!.active).toBe(target);
      enterCareerNode(l, "laborer");
      expect(enterCareerNode(l, start)).toBe(true);
      expect(l.expansion.careerPaths!.active).toBe(target);
      finishExpanded(l, "aging");
      expect(isLife(l)).toBe(true);
      expect(reload(l)).toEqual(l);
    },
  );
  it("advances F → D → B → S only when manually accepted, keeping reload futures identical", () => {
    let l = qualified();
    enterCareerNode(l, "adventure-f");
    for (const [target, requests] of [
      ["adventure-d", 12],
      ["adventure-b", 40],
      ["adventure-s", 100],
    ] as const) {
      while (l.expansion.careerPaths!.requests < requests) {
        l = settle(advanceExpanded(reload(l), "year"));
        expect(l.phase).toBe("alive");
      }
      const previous = l.expansion.careerPaths!.active;
      l = openExpandedActivity(l, "career");
      l = chooseExpanded(l, "expanded.career.path-adventure");
      expect(l.expansion.careerPaths!.active).toBe(previous);
      l = chooseExpanded(reload(l), `expanded.career-path.promote-${target}`);
      expect(l.expansion.careerPaths!.active).toBe(target);
    }
    expect(l.expansion.careerPaths!.requests).toBeGreaterThanOrEqual(100);
    expect(l.expansion.careerPaths!.earned["adventure-s"]?.source).toBe(
      "earned",
    );
    expect(isLife(reload(l))).toBe(true);
  });
  it("does not require a second equipment purchase for a Knight Commander promotion", () => {
    const l = qualified();
    for (let seed = 0; seed < 1000; seed++) {
      l.expansion.worldSeed = seed;
      if (careerVacancy(l, "knight")) break;
    }
    expect(enterCareerNode(l, "knight")).toBe(true);
    l.coins = 0;
    l.expansion.career.records.knight.years = 5;
    l.expansion.careerPaths!.work.knight = {
      years: 5,
      units: 16,
      milestones: 2,
    };
    expect(promoteCareerNode(l, "knight-commander")).toBe(true);
    expect(l.coins).toBe(0);
  });
  it("keeps a qualifying academic career accessible and prestige vacancies real", () => {
    const l = qualified();
    l.expansion.education.stage = "graduated";
    l.expansion.education.successfulYears = 4;
    l.expansion.education.research = 2;
    l.expansion.career.records.teacher.years = 5;
    for (let seed = 0; seed < 1000; seed++) {
      l.expansion.worldSeed = seed;
      if (!careerVacancy(l, "professor")) break;
    }
    const before = JSON.stringify(l);
    expect(enterCareerNode(l, "professor")).toBe(false);
    expect(JSON.stringify(l)).toBe(before);
    for (let seed = 0; seed < 1000; seed++) {
      l.expansion.worldSeed = seed;
      if (careerVacancy(l, "professor")) break;
    }
    expect(enterCareerNode(l, "professor")).toBe(true);
    expect(isLife(reload(l))).toBe(true);
  });
});
