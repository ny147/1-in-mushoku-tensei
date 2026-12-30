import { describe, expect, it } from "vitest";
import { entryText } from "../../i18n/story";
import { advance, choose, createLife, getDecision } from "../engine";
import { canAutoChoose } from "../simulation";
import { loadGame, saveGame } from "../storage";
import { applyHistoryYear, regionalConflict } from "./history";
import type { ExpandedLife } from "../types";

function adult() {
  const life = createLife({ seed: 80, birthYear: 427, region: "asura", magicPractice: "wind" });
  if (life.ruleset !== "expanded-1") throw new Error("Expected an expanded life");
  life.phase = "alive";
  life.age = 17;
  life.rng = 16;
  life.focus = "rest";
  life.coins = life.expansion.economy.peak = 500;
  life.stats.bonds = 30;
  return life;
}

function reload(life: ExpandedLife) {
  let value: string | null = null;
  const storage = {
    getItem: () => value,
    setItem: (_key: string, saved: string) => { value = saved; },
  };
  saveGame(storage, { version: 1, active: life, archive: [] });
  const result = loadGame(storage);
  expect(result.error).toBeNull();
  if (result.data.active?.ruleset !== "expanded-1") throw new Error("Expected a restored life");
  return result.data.active;
}

const road = "expanded.border-road";

describe("The Border Road Closes", () => {
  it("uses the continuing local conflict without displacing the seeded random event", () => {
    const life = adult();
    expect(regionalConflict(life.expansion.worldSeed, life.region, 444))
      .toMatchObject({ start: 444, end: 446 });
    expect(applyHistoryYear(life)).toEqual(["expanded.conflict"]);
    const control = structuredClone(life);
    control.seen[road] = 17;
    const baseline = advance(control, "year");
    const offered = advance(life, "year") as ExpandedLife;
    expect(offered.pending).toBe(road);
    expect(offered.rng).toBe(baseline.rng);
    expect(offered.expansion.queue).toEqual([baseline.pending]);
    expect(canAutoChoose(offered)).toBe(false);
    expect(advance(offered, "year")).toBe(offered);
    life.age = 20;
    expect(applyHistoryYear(life)).not.toContain(road);
  });

  it("preserves a saved generic conflict and its original rewards", () => {
    const life = adult();
    life.pending = "expanded.conflict";
    life.seen[life.pending] = life.age;
    const restored = reload(life);
    const aid = choose(restored, "expanded.conflict.aid") as ExpandedLife;
    expect(aid.expansion.standing.reputation).toBe(life.expansion.standing.reputation + 5);
    expect(aid.expansion.standing.trust).toBe(life.expansion.standing.trust + 5);
    expect(aid.pending).toBeNull();
    const neutral = choose(restored, "expanded.conflict.neutral") as ExpandedLife;
    expect(neutral.expansion.economy.protectionUntil).toBe(445);
  });

  it.each([
    ["donate", 2, 3, 0, "flour", "แป้ง"],
    ["shelter", 8, 8, 5, "drawing", "ภาพ"],
    ["organize", 0, 0, 4, "roster", "ตาราง"],
    ["abstain", 0, 0, 0, "wagons", "เกวียน"],
  ] as const)("settles %s once across reloads", (action, cost, rep, bonds, en, th) => {
    const life = reload(advance(adult(), "year") as ExpandedLife);
    const id = road + "." + action;
    expect(getDecision(life)?.choices).toHaveLength(4);
    if (cost) {
      life.coins = cost - 1;
      expect(choose(life, id)).toBe(life);
    }
    life.coins = cost;
    const result = reload(choose(life, id) as ExpandedLife);
    expect(result.coins).toBe(0);
    expect(result.stats.bonds).toBe(life.stats.bonds + bonds);
    expect(result.expansion.standing.reputation).toBe(life.expansion.standing.reputation + rep);
    expect(result.expansion.standing.trust).toBe(life.expansion.standing.trust);
    expect(choose(result, id)).toBe(result);
    expect(result.pending).toBe("expanded.flooded-crossing");
    const next = reload(advance(choose(result, "expanded.flooded-crossing.detour"), "year") as ExpandedLife);
    const news = next.history.filter(r => r.message?.key === "expanded.road-news." + action);
    expect(news).toHaveLength(1);
    expect(news[0].age).toBe(19);
    expect(entryText(news[0], "en").text).toContain(en);
    expect(entryText(news[0], "th").text).toContain(th);
    expect(next.pending).not.toBe(road);
    expect(next.expansion.queue).not.toContain(road);
  });
});
