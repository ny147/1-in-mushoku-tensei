import { describe, expect, it } from "vitest";
import {allocateSwordStyle} from './sword-state';
import { createExpandedLife } from "./origins";
import { enrollTraining, quoteTraining } from "./training";
import { advance, choose, getDecision, finishLife, openActivity, setFocus } from "../engine";
import { isLife, loadGame } from "../storage";
import { appoint } from "./careers";
import { enrollUniversity, universityQuote } from "./education";
import type { ExpandedLife } from "../types";
const restore = (l: ExpandedLife) => {
  const result = loadGame({
    getItem: () => JSON.stringify({ version: 1, active: l, archive: [] }),
    setItem: () => {
      throw Error("no write");
    },
  });
  expect(result.error).toBe(null);
  return result.data.active as ExpandedLife;
};
describe("education full flows and endings", () => {
  it.each([false, true])("settles consecutive guild jobs once and preserves study funding (scholarship=%s)", (scholarship) => {
    let life = createExpandedLife({ seed: 1 });
    delete life.expansion.social;
    life.phase = "alive";
    life.age = 20;
    life.pending = null;
    life.stats.health = 100;
    life.stats.knowledge = 50;
    life.training.magicXp = 80;
    life.coins = 0;
    life.expansion.economy.familyFunds = 0;
    life.expansion.genetics.magicTalent = scholarship;
    life.expansion.genetics.academicTalent = false;
    life.expansion.education.assessed = scholarship;
    life.expansion.education.assessment = scholarship ? 60 : 0;
    expect(openActivity(life, "guild-jobs")).toBe(life);
    expect(enrollUniversity(life, { quote: universityQuote(life), borrow: !scholarship })).toBe(true);
    expect(life.focus).toBe("study");
    expect(setFocus(life, "work")).toBe(life);
    expect(appoint(life, "laborer")).toBe(false);
    life.expansion.education.probation = !scholarship;
    const review = restore(openActivity(life, "school-year") as ExpandedLife);
    expect(review.age).toBe(life.age);
    expect(review.rng).toBe(life.rng);
    expect(advance(review, "year")).toBe(review);
    const left = choose(review, "expanded.school-year.withdraw") as ExpandedLife;
    expect(left.age).toBe(life.age);
    expect(left.expansion.education.stage).toBe("withdrawn");
    expect(left.career).not.toBe("student");
    expect(left.pending).toBe("expanded.work");
    expect(isLife(left)).toBe(true);
    if (scholarship) {
      const offTrack = setFocus(life, "rest");
      const warned = advance(offTrack, "year") as ExpandedLife;
      expect(warned.pending).toBe("expanded.school-year");
      expect(warned.history.at(-1)?.text).toContain("probation");
      const continued = choose(restore(warned), "expanded.school-year.later") as ExpandedLife;
      expect(continued.age).toBe(warned.age);
      const expelled = advance(continued, "year") as ExpandedLife;
      expect(expelled.expansion.education.stage).toBe("withdrawn");
      expect(expelled.history.at(-1)?.text).toContain("ended your enrollment");
      expect(expelled.pending).toBe("expanded.work");
    }
    const finance = structuredClone(life.expansion.finance!.purposes.university);
    const budget = life.expansion.education.budget;
    for (let year = 1; year <= 2; year++) {
      const board = openActivity(life, "guild-jobs") as ExpandedLife;
      const offer = getDecision(restore(board));
      expect(offer?.choices[0].description).toMatch(/24 silver.*graduation by one year/);
      const booked = choose(board, "expanded.guild-jobs.accept") as ExpandedLife;
      expect(booked.age).toBe(life.age);
      expect(booked.coins).toBe(life.coins);
      expect(openActivity(booked, "guild-jobs")).toBe(booked);
      const invalid = structuredClone(booked);
      invalid.expansion.education.guildJobYear!++;
      expect(isLife(invalid)).toBe(false);
      const worked = advance(restore(booked), "year") as ExpandedLife;
      expect(worked.age).toBe(20 + year);
      expect(worked.coins).toBe(year * 6);
      expect(worked.expansion.economy.lastIncome).toBe(24);
      expect(worked.expansion.economy.lastExpenses).toBe(18);
      expect(worked.career).toBe("student");
      expect(worked.training.magicXp).toBe(80);
      expect(worked.expansion.education.successfulYears).toBe(0);
      expect(worked.expansion.education.probation).toBe(!scholarship);
      expect(worked.expansion.education.budget).toBe(budget);
      expect(worked.expansion.finance!.purposes.university).toEqual(finance);
      expect(worked.history.filter((entry) => entry.title === "Guild job completed")).toHaveLength(year);
      expect(worked.pending).toBeNull();
      expect(worked.history.at(-1)?.title).toBe("Guild job completed");
      life = worked;
    }
    const nextDecision = advance(restore(life), "decision");
    for (let year = 1; year <= 4; year++) {
      life = advance(life, "year") as ExpandedLife;
      expect(life.expansion.education.successfulYears).toBe(year);
      expect(life.expansion.economy.lastIncome).toBe(0);
      expect(life.coins).toBe(12);
      expect(life.history.at(-1)?.text).toContain(`${year}/4`);
      if (year < 4) expect(life.pending).toBeNull();
    }
    expect(life).toEqual(nextDecision);
    expect(life.age).toBe(26);
    expect(life.expansion.education.stage).toBe("graduated");
    const graduation = restore(life);
    expect(getDecision(graduation)?.localized?.title).toBeTruthy();
    const acknowledged = choose(graduation, "expanded.university-graduation.accept") as ExpandedLife;
    expect(acknowledged.pending).toBe("expanded.work");
    expect(isLife(acknowledged)).toBe(true);
  });
  it.each(["swordsman", "mage"] as const)(
    "moves poor and comfortable farmers into %s with identical restored futures",
    (role) => {
      for (const coins of [0, 400]) {
        let l = createExpandedLife({ seed: 1 });
        delete l.expansion.social; // Existing adult farmer; no unplayed household responsibility route.
        l.phase = "alive";
        l.age = 20;
        l.pending = null;
        l.coins = coins;
        l.expansion.economy.peak = Math.max(l.expansion.economy.peak, coins);
        l.stats.health = 100;
        l.focus = "bonds";
        l.training.swordXp = 0;
        allocateSwordStyle(l,'sword-god');
        l.training.magicXp = 0;
        l.progression!.magic.water.xp = 0;
        l.expansion.economy.familyFunds = 0;
        appoint(l, "farmer");
        expect(
          enrollTraining(l, quoteTraining(l, role, "full-time"), true),
        ).toBe(true);
        for (let i = 0; i < 3; i++) {
          while (l.pending)
            l = choose(
              l,
              getDecision(l)!.choices.find((c) => c.id.endsWith(".later"))
                ?.id ??
                getDecision(l)!.choices.find((c) => !c.disabled && !c.cost)!.id,
            ) as ExpandedLife;
          const before = restore(l);
          const a = advance(l, "year") as ExpandedLife,
            b = advance(before, "year") as ExpandedLife;
          expect(b).toEqual(a);
          l = a;
          expect(l.phase).toBe("alive");
        }
        while (l.pending && l.pending !== "expanded.training-placement")
          l = choose(
            l,
            getDecision(l)!.choices.find((c) => c.id.endsWith(".later"))?.id ??
              getDecision(l)!.choices.find((c) => !c.disabled && !c.cost)!.id,
          ) as ExpandedLife;
        expect(l.pending).toBe("expanded.training-placement");
        l = choose(
          restore(l),
          `expanded.training-placement.accept-${role}`,
        ) as ExpandedLife;
        expect(l.expansion.career.role).toBe(role);
        expect(l.expansion.career.records.farmer.years).toBe(0);
        expect(isLife(l)).toBe(true);
      }
    },
  );
  it("rejects an active course without funding instead of paying an endless stipend", () => {
    const l = createExpandedLife({ seed: 1 });
    l.phase = "alive";
    l.age = 20;
    l.coins = 0;
    l.expansion.economy.familyFunds = 0;
    enrollTraining(l, quoteTraining(l, "mage", "full-time"), true);
    delete l.expansion.finance;
    expect(isLife(l)).toBe(false);
  });
  it("stores actual completed training and closed loan totals in both languages once", () => {
    let l = createExpandedLife({ seed: 1 });
    delete l.expansion.social; // Adult education-only archive compatibility fixture.
    l.phase = "alive";
    l.age = 20;
    l.pending = null;
    l.stats.health = 100;
    l.coins = 0;
    l.expansion.economy.familyFunds = 0;
    enrollTraining(l, quoteTraining(l, "mage", "full-time"), true);
    l = advance(l, "year") as ExpandedLife;
    finishLife(l, "illness");
    const summary = l.expansion.summary!;
    expect(summary.sections.find((s) => s.key === "legacy")!.en).toContain(
      "borrowed 24",
    );
    expect(summary.sections.find((s) => s.key === "legacy")!.en).toContain(
      "unpaid 8",
    );
    expect(summary.sections.find((s) => s.key === "work")!.en).toContain(
      "Training",
    );
    expect(summary.sections.find((s) => s.key === "legacy")!.th).toContain(
      "24",
    );
    const snapshot = JSON.stringify(summary);
    finishLife(l, "aging");
    expect(JSON.stringify(restore(l).expansion.summary)).toBe(snapshot);
  });
});
