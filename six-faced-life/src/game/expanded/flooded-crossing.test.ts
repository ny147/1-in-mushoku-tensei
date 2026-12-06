import { describe, expect, it } from "vitest";
import { decisionText, entryText } from "../../i18n/story";
import { advance, choose, createLife, getDecision } from "../engine";
import { syncSpells } from "../progression";
import { canAutoChoose } from "../simulation";
import { loadGame, saveGame } from "../storage";
import type { ExpandedLife } from "../types";

const crossing = "expanded.flooded-crossing";
const stone = `${crossing}.stone-wall`;
const healing = `${crossing}.healing-touch`;
const detour = `${crossing}.detour`;

function adult() {
  const life = createLife({ seed: 42, birthYear: 427, region: "asura", magicPractice: "wind" });
  if (life.ruleset !== "expanded-1") throw new Error("Expected an expanded life");
  life.phase = "alive";
  life.age = 17;
  life.rng = 16;
  life.focus = "rest";
  life.coins = life.expansion.economy.peak = 500;
  life.stats.bonds = 30;
  return life;
}

function pendingCrossing() {
  const life = adult();
  life.pending = crossing;
  life.seen[crossing] = life.age;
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

describe("the flooded crossing", () => {
  it("can appear in an ordinary seeded year and leaves the choice to the player", () => {
    const offered = advance(adult(), "year");
    expect(offered.pending).toBe(crossing);
    expect(offered.age).toBe(18);
    expect(offered.seen[crossing]).toBe(18);
    expect(advance(offered, "year")).toBe(offered);
    expect(canAutoChoose(offered)).toBe(false);
  });

  it("keeps the crossing out of later random events once it has been seen", () => {
    const life = adult();
    life.seen[crossing] = 16;
    const next = advance(reload(life), "year");
    expect(next.ruleset === "expanded-1" && next.expansion.lastRandom).toBe(18);
    expect(next.pending).not.toBe(crossing);
    expect(next.seen[crossing]).toBe(16);
  });

  it("offers a free detour after reload when neither spell has been learned", () => {
    const life = pendingCrossing();
    // The XP threshold alone does not qualify without the learned spell.
    life.progression!.magic.earth.xp = 110;
    life.progression!.magic.healing.xp = 35;
    life.coins = 0;
    const restored = reload(life);
    const decision = getDecision(restored)!;
    expect(decision.choices.map(({ id, disabled }) => [id, Boolean(disabled)])).toEqual([
      [stone, true], [healing, true], [detour, false],
    ]);
    expect(decision.choices[0].description).toContain("Requires Stone Wall");
    expect(decision.choices[1].description).toContain("Requires Healing Touch");
    const thai = decisionText(decision, restored, "th");
    expect(thai.choices[0].description).toContain("กำแพงหิน");
    expect(thai.choices[1].description).toContain("สัมผัสเยียวยา");
    expect(choose(restored, stone)).toBe(restored);
    expect(choose(restored, healing)).toBe(restored);

    const result = choose(restored, detour) as ExpandedLife;
    expect(result).toMatchObject({ pending: null, coins: 0, age: restored.age, rng: restored.rng });
    expect(result.stats.bonds).toBe(32);
    expect(entryText(reload(result).history.at(-1)!, "en").text).toContain("upstream footbridge");
    expect(choose(result, detour)).toBe(result);
  });

  it.each([
    ["earth", 110, stone, healing, "crossing open", "เปิดทางข้าม"],
    ["healing", 35, healing, stone, "crossing stayed closed", "ทางข้ามยังปิด"],
  ] as const)("lets a character cast a learned %s spell while practicing wind", (school, xp, action, other, outcome, thai) => {
    const life = pendingCrossing();
    life.training.magicCap = 2;
    life.progression!.magic[school].xp = xp;
    syncSpells(life);
    const restored = reload(life);
    expect(restored.progression?.specialization).toBe("wind");
    const choices = getDecision(restored)?.choices;
    expect(choices?.find((choice) => choice.id === action)?.disabled).toBeFalsy();
    expect(choices?.find((choice) => choice.id === other)?.disabled).toBe(true);

    const result = reload(choose(restored, action) as ExpandedLife);
    expect(result.pending).toBeNull();
    expect(result.stats.bonds).toBe(34);
    const record = result.history.at(-1)!;
    expect(entryText(record, "en").text).toContain(outcome);
    expect(entryText(record, "th").text).toContain(thai);
  });
});
