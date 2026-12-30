import { draw } from "./random";
import { enrollUniversity, universityQuote } from "./education";
import { describe, expect, it } from "vitest";
import { advance, beginLife, choose, createLife, getDecision } from "../engine";
import { createExpandedLife } from "./origins";
import { canAutoChoose } from "../simulation";
import { isLife, loadGame } from "../storage";
import { migrateSwordState } from "./sword-migration";
const ready = () =>
  choose(
    beginLife(createExpandedLife({ seed: 42 })),
    "expanded.memory.observe",
  );
describe("expanded annual transactions", () => {
  it("defaults to expanded creation and honors either explicit ruleset", () => {
    expect(createLife({ seed: 1 }).ruleset).toBe("expanded-1");
    expect(createLife({ seed: 1, ruleset: "expanded-1" }).ruleset).toBe(
      "expanded-1",
    );
    expect(createLife({ seed: 1, ruleset: "legacy-1" }).ruleset).toBeUndefined();
  });
  it("drains same-year decisions without repeating annual effects and survives reload exactly", () => {
    const life = ready();
    if (life.ruleset !== "expanded-1") throw Error("expanded");
    life.pending = "expanded.reading";
    life.expansion.queue = ["expanded.practice"];
    const next = choose(life, "expanded.reading.learn");
    expect(next.age).toBe(life.age);
    expect(next.pending).toBe("expanded.practice");
    expect(
      choose(JSON.parse(JSON.stringify(next)), "expanded.practice.magic"),
    ).toEqual(choose(next, "expanded.practice.magic"));
    expect(advance(next, "year")).toBe(next);
    expect(isLife(next)).toBe(true);
  });
  it("does not mutate original states or accept invalid ticks and choices", () => {
    const life = ready(),
      raw = JSON.stringify(life);
    expect(advance(life, "tick", NaN)).toBe(life);
    expect(choose(life, "foreign")).toBe(life);
    advance(life, "year");
    expect(JSON.stringify(life)).toBe(raw);
  });
  it("requires manual faction, marriage, military and title decisions", () => {
    const life = ready();
    for (const id of [
      "orsted",
      "hitogami",
      "marriage",
      "service",
      "challenge",
    ]) {
      life.pending = `expanded.${id}`;
      expect(canAutoChoose(life)).toBe(false);
    }
  });
  it.each([
    { label: "both factions", blocked: null, orsted: 0.3, hitogami: 0.3 },
    { label: "only Orsted", blocked: "hitogami", orsted: 0.3, hitogami: 0 },
    { label: "only Hitogami", blocked: "orsted", orsted: 0, hitogami: 0.3 },
  ] as const)("rolls the expected recruitment and ordinary event rates with $label eligible", ({ blocked, orsted, hitogami }) => {
    const life = ready();
    if (life.ruleset !== "expanded-1") throw Error("expanded");
    life.expansion.birthYear = 400;
    life.age = 25;
    life.coins = 500;
    life.training.magicXp = 60;
    life.expansion.politics.contact = false;
    if (blocked) life.expansion.politics.refused[blocked] = 425;

    const sampleSize = 2000;
    const offers = { orsted: 0, hitogami: 0 };
    let randomEvents = 0;
    for (let rng = 0; rng < sampleSize; rng++) {
      const next = advance({ ...life, rng }, "year");
      if (next.ruleset !== "expanded-1") throw Error("expanded");
      if (next.pending === "expanded.orsted") offers.orsted++;
      if (next.pending === "expanded.hitogami") offers.hitogami++;
      if (next.expansion.lastRandom === next.age) randomEvents++;
    }

    for (const [count, rate] of [[offers.orsted, orsted], [offers.hitogami, hitogami]]) {
      if (rate === 0) expect(count).toBe(0);
      else expect(Math.abs(count / sampleSize - rate)).toBeLessThan(0.025);
    }
    const totalOffers = offers.orsted + offers.hitogami;
    expect(Math.abs(totalOffers / sampleSize - (orsted + hitogami))).toBeLessThan(0.025);
    const ordinaryRate = (randomEvents - totalOffers) / sampleSize;
    expect(Math.abs(ordinaryRate - 0.25)).toBeLessThan(0.025);
  });
  it.each(["current", "pre-sword", "captured"])("allows a %s saved rival offer to be declined after reload", (saveVersion) => {
    let life = createExpandedLife({ seed: 2 });
    delete life.expansion.social;
    life.phase = "alive";
    life.age = 429 - life.expansion.birthYear;
    life.training.magicXp = 100;
    life.expansion.politics.contact = true;
    life.pending = "expanded.orsted";
    if (saveVersion !== "current") delete life.expansion.swords;
    if (saveVersion === "captured") life = migrateSwordState(life, getDecision(life));
    life.expansion.politics.records = [
      { year: 420, code: "joined-hitogami" },
      { year: 424, code: "defected" },
    ];
    life.expansion.politics.pursuitUntil = 427;

    const loaded = loadGame({
      getItem: () => JSON.stringify({ version: 1, active: life, archive: [] }),
      setItem: () => {},
    });
    expect(loaded.error).toBeNull();
    const restored = loaded.data.active;
    if (restored?.ruleset !== "expanded-1") throw Error("expanded");
    expect(getDecision(restored)?.choices).toEqual([
      expect.objectContaining({ id: "expanded.orsted.accept", disabled: true }),
      expect.objectContaining({ id: "expanded.orsted.refuse" }),
    ]);
    expect(choose(restored, "expanded.orsted.accept")).toBe(restored);
    const declined = choose(restored, "expanded.orsted.refuse");
    expect(declined.pending).toBeNull();
    expect(isLife(declined)).toBe(true);
  });
  it("handles birth-year history after the first memory before any annual tick", () => {
    const life = createExpandedLife({ seed: 1 });
    life.expansion.birthYear = 417;
    const next = choose(beginLife(life), "expanded.memory.observe");
    expect(next.age).toBe(0);
    expect(getDecision(next)?.id).toBe("expanded.calamity");
  });
  it("does not offer military service to a child or drain offers after fatal historical injury", () => {
    const child = createExpandedLife({ seed: 1 });
    child.phase = "alive";
    child.pending = "expanded.succession";
    expect(
      getDecision(child)?.choices.some((c) => c.id.endsWith(".service")),
    ).toBe(false);
    child.expansion.birthYear = 417;
    child.age = 0;
    child.region = "asura";
    child.expansion.origin.locality = "fittoa";
    child.stats.health = 5;
    child.pending = "expanded.memory";
    const next = choose(child, "expanded.memory.observe");
    expect(next.phase).toBe("ended");
    expect(next.pending).toBeNull();
  });
});

describe("late recruitment uses the existing annual roll", () => {
  it.each([[1, "orsted"], [3, "hitogami"]] as const)("uses one roll for seed %i", (rng, faction) => {
    const life = createLife({ seed: 42, birthYear: 427, region: "asura", magicPractice: "wind" });
    if (life.ruleset !== "expanded-1") throw Error("expanded");
    life.phase = "alive";
    life.age = 17;
    life.focus = "rest";
    life.coins = life.expansion.economy.peak = 500;
    life.rng = rng;
    life.expansion.standing.reputation = 12;
    life.expansion.politics.contact = false;
    const offered = advance(life, "year");
    expect(offered.pending).toBe("expanded." + faction);
    expect(canAutoChoose(offered)).toBe(false);
    life.expansion.lastRandom = 16;
    const blocked = advance(life, "year");
    expect(blocked.pending).toBeNull();
    const stream = { rng: blocked.rng };
    draw(stream);
    expect(offered.rng).toBe(stream.rng);

    life.expansion.lastRandom = -3;
    life.stats.knowledge = 60;
    life.training.magicXp = 80;
    expect(enrollUniversity(life, { quote: universityQuote(life), borrow: false })).toBe(true);
    const student = advance(life, "year");
    if (student.ruleset !== "expanded-1") throw Error("expanded");
    expect(student.expansion.education.stage).toBe("university");
    expect(student.expansion.lastRandom).toBe(-3);
    life.expansion.lastRandom = 16;
    expect(advance(life, "year").rng).toBe(student.rng);
  });
});
