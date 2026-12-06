import { describe, expect, it } from "vitest";
import { decisionText, entryText } from "../../i18n/story";
import { choose, getDecision, openActivity } from "../engine";
import { syncSpells } from "../progression";
import { canAutoChoose } from "../simulation";
import { loadGame, saveGame } from "../storage";
import type { ExpandedLife } from "../types";
import { enterCareerNode, promoteCareerNode } from "./career-paths";
import { createExpandedLife } from "./origins";

const clinic = "expanded.millis-clinic";
const clinicMenu = "expanded.career-work.clinic";
const volunteer = `${clinic}.volunteers`;

function healer(learned = false) {
  const life = createExpandedLife({ seed: 42, birthYear: 427, region: "millis", magicPractice: "wind" });
  life.phase = "alive";
  life.age = 25;
  life.coins = life.expansion.economy.peak = 100;
  life.training.magicCap = 1;
  life.training.magicXp = 35;
  life.progression!.magic.healing.xp = 35;
  if (learned) syncSpells(life);
  life.expansion.training!.records.healer = {
    units: 6, millisUnits: 6, school: "healing", completedYear: 450, placementAccepted: false,
  };
  expect(enterCareerNode(life, "healer")).toBe(true);
  return life;
}

function restore(life: ExpandedLife) {
  let saved: string | null = null;
  const storage = {
    getItem: () => saved,
    setItem: (_key: string, value: string) => { saved = value; },
  };
  expect(saveGame(storage, { version: 1, active: life, archive: [] })).toBe(true);
  const result = loadGame(storage);
  expect(result.error).toBeNull();
  if (result.data.active?.ruleset !== "expanded-1") throw new Error("Expected an expanded save");
  return result.data.active;
}

function openClinic(life: ExpandedLife) {
  return choose(openActivity(life, "career-work"), clinicMenu) as ExpandedLife;
}

describe("the Millis clinic case", () => {
  it("is offered alongside existing Career work only to an active Priest–Healer in Millis", () => {
    const life = healer();
    const menu = openActivity(life, "career-work");
    const ids = getDecision(menu)?.choices.map(({ id }) => id);
    expect(ids).toEqual(expect.arrayContaining(["expanded.career-work.safe", clinicMenu]));
    expect(getDecision(openActivity({ ...life, region: "ranoa" }, "career-work"))?.choices.map(({ id }) => id))
      .not.toContain(clinicMenu);
    expect(enterCareerNode(life, "laborer")).toBe(true);
    expect(getDecision(openActivity(life, "career-work"))?.choices.map(({ id }) => id)).not.toContain(clinicMenu);
  });

  it("blocks unpaid supplies and unlearned magic but lets a penniless healer volunteer", () => {
    const life = healer();
    life.coins = 0;
    const opened = restore(openClinic(life));
    expect(opened.pending).toBe(clinic);
    expect(canAutoChoose(opened)).toBe(false);
    const card = getDecision(opened)!;
    const spell = card.choices.find(({ id }) => id === `${clinic}.healing-touch`);
    const supplies = card.choices.find(({ id }) => id === `${clinic}.supplies`);
    expect(spell).toMatchObject({ disabled: true, description: expect.stringContaining("Requires Healing Touch") });
    expect(supplies).toMatchObject({ disabled: true, cost: 8 });
    expect(choose(opened, spell!.id)).toBe(opened);
    expect(choose(opened, supplies!.id)).toBe(opened);
    expect(decisionText(card, opened, "th").choices[0].description).toContain("สัมผัสเยียวยา");
    const done = choose(opened, volunteer) as ExpandedLife;
    expect(done.coins).toBe(0);
    expect(done.expansion.careerPaths?.work.healer.milestones).toBe(1);
  });

  it.each([
    ["healing-touch", 0, 3, "the most urgent patient", "ผู้ป่วยที่อาการหนักที่สุด"],
    ["supplies", 8, 4, "second treatment table", "โต๊ะรักษาอีกหนึ่งโต๊ะ"],
    ["volunteers", 0, 2, "volunteers", "อาสาสมัคร"],
  ] as const)("records the %s outcome and counts it exactly once as career work", (route, cost, units, en, th) => {
    const life = healer(true);
    const opened = restore(openClinic(life));
    const id = `${clinic}.${route}`;
    expect(opened.progression?.specialization).toBe("wind");
    expect(getDecision(opened)?.choices.find((choice) => choice.id === id)).toMatchObject({ disabled: false, cost });
    const resolved = restore(choose(opened, id) as ExpandedLife);
    expect(resolved).toMatchObject({ pending: null, age: opened.age, rng: opened.rng, coins: 100 - cost });
    expect(resolved.expansion.careerPaths?.work.healer).toEqual({ years: 0, units, milestones: 1 });
    expect(entryText(resolved.history.at(-1)!, "en").text).toContain(en);
    expect(entryText(resolved.history.at(-1)!, "en").text).toContain("Completed projects +1");
    expect(entryText(resolved.history.at(-1)!, "th").text).toContain(th);
    expect(openActivity(resolved, "career-work")).toBe(resolved);
    expect(choose(resolved, id)).toBe(resolved);
  });

  it("allows deferral and makes clinic credit satisfy the existing senior promotion gates", () => {
    const life = healer();
    Object.assign(life.expansion.careerPaths!.work.healer, { years: 2, units: 4 });
    const opened = openClinic(life);
    const deferred = choose(opened, `${clinic}.later`) as ExpandedLife;
    expect(deferred.expansion.careerPaths).toEqual(life.expansion.careerPaths);
    const reviewed = choose(openActivity(deferred, "career"), "expanded.career.path-healing");
    const promotion = "expanded.career-path.promote-senior-healer";
    expect(choose(reviewed, promotion)).toBe(reviewed);
    const worked = choose(openClinic(deferred), volunteer);
    const reviewedAfterWork = choose(openActivity(worked, "career"), "expanded.career.path-healing");
    const promoted = choose(reviewedAfterWork, promotion) as ExpandedLife;
    expect(promoted.expansion.careerPaths?.active).toBe("senior-healer");
  });

  it("counts toward Clinic Leader without bypassing the Healing XP requirement", () => {
    const life = healer();
    const work = life.expansion.careerPaths!.work.healer;
    Object.assign(work, { years: 5, units: 14, milestones: 1 });
    expect(promoteCareerNode(life, "senior-healer")).toBe(true);

    const worked = choose(openClinic(life), volunteer) as ExpandedLife;
    expect(worked.expansion.careerPaths?.work.healer).toEqual({ years: 5, units: 16, milestones: 2 });
    expect(promoteCareerNode(worked, "clinic-leader")).toBe(false);
    worked.progression!.magic.healing.xp = 150;
    expect(promoteCareerNode(worked, "clinic-leader")).toBe(true);
  });
});
