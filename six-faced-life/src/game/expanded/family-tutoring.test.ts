import { describe, expect, it } from "vitest";
import { choose, createLife, getDecision, openActivity } from "../engine";
import { canAutoChoose, setSpecialization } from "../simulation";
import { isLife, loadGame, saveGame } from "../storage";
import type { Life } from "../types";
import { expandedEntryText } from "../../i18n/expanded";
import { createExpandedLife } from "./origins";

const activity = "family-tutoring";
const decisionId = "expanded.family-tutoring";
const reading = decisionId + ".reading";
const magic = decisionId + ".magic";
const later = decisionId + ".later";

function child(age = 8, familyFunds = 24) {
  const life = createExpandedLife({ seed: 2 });
  life.phase = "alive";
  life.age = age;
  life.focus = "study";
  life.expansion.economy.familyFunds = familyFunds;
  return life;
}

function reload(life: Life) {
  let saved: string | null = null;
  const storage = {
    getItem: () => saved,
    setItem: (_key: string, value: string) => { saved = value; },
  };
  saveGame(storage, { version: 1, active: life, archive: [] });
  return loadGame(storage).data.active as ReturnType<typeof child>;
}

describe("family tutoring", () => {
  it.each([[7, false], [8, true], [14, true], [15, false]] as const)(
    "checks eligibility at age %i",
    (age, eligible) => {
      const life = child(age);
      const opened = openActivity(life, activity);
      if (eligible) expect(opened.pending).toBe(decisionId);
      else expect(opened).toBe(life);
    },
  );

  it("keeps legacy lives outside the tutoring activity", () => {
    const life = createLife({ seed: 2, ruleset: "legacy-1" });
    life.phase = "alive";
    life.age = 8;
    expect(openActivity(life, activity)).toBe(life);
  });

  it.each([0, 23])("blocks purchases at %i family silver even with personal silver", (funds) => {
    const life = child(8, funds);
    life.coins = life.expansion.economy.peak = 100;
    const opened = openActivity(life, activity);
    const card = getDecision(opened);
    expect(card?.text).toContain(`${funds} silver`);
    expect(card?.text).toContain("24 silver");
    for (const id of [reading, magic]) {
      expect(card?.choices.find(choice => choice.id === id)?.disabled).toBe(true);
      expect(choose(opened, id)).toBe(opened);
    }
  });

  it("can defer a restored offer for free and open it again", () => {
    const life = child();
    const restored = reload(openActivity(life, activity));
    expect(restored.pending).toBe(decisionId);
    expect(canAutoChoose(restored)).toBe(false);
    const deferred = choose(restored, later) as typeof life;
    expect(deferred.pending).toBeNull();
    expect(deferred.expansion.economy).toEqual(life.expansion.economy);
    expect(deferred.stats).toEqual(life.stats);
    expect(deferred.training).toEqual(life.training);
    expect(openActivity(reload(deferred), activity).pending).toBe(decisionId);
  });

  it.each([[20, false, 4], [20, true, 5], [99, true, 1]] as const)(
    "records the actual reading gain from %i Knowledge (talented: %s)",
    (knowledge, talented, gain) => {
      const life = child(8, 48);
      life.coins = 0;
      life.stats.knowledge = knowledge;
      life.expansion.genetics.academicTalent = talented;
      const opened = reload(openActivity(life, activity));
      const next = choose(opened, reading) as typeof life;
      expect(next.expansion.economy.familyFunds).toBe(24);
      expect(next.coins).toBe(0);
      expect(next.stats.knowledge).toBe(knowledge + gain);
      expect(next.expansion.education.assessed).toBe(false);
      expect(next).toMatchObject({ age: life.age, progress: life.progress, focus: life.focus, rng: life.rng });
      expect(expandedEntryText(next.history.at(-1)!, "en")?.text).toContain(`Knowledge +${gain}`);
      expect(expandedEntryText(next.history.at(-1)!, "th")?.text).toContain(`ความรู้ +${gain}`);

      const restored = reload(next);
      expect(restored).toMatchObject({ pending: null, stats: next.stats });
      expect(restored.expansion.economy.familyFunds).toBe(24);
      expect(openActivity(restored, activity)).toBe(restored);
      expect(choose(restored, reading)).toBe(restored);
      expect(choose(restored, magic)).toBe(restored);
    },
  );

  it("credits only one lesson when an older expanded save lacks school tracks", () => {
    const life = child();
    delete life.progression;
    life.training.discipline = "Fire magic";
    life.expansion.study = "fire";
    life.training.magicXp = 30;
    life.expansion.genetics.magicTalent = false;
    const opened = reload(openActivity(reload(life), activity));
    const next = reload(choose(opened, magic));
    expect(next.training.magicXp).toBe(38);
    expect(next.progression?.magic.fire.xp).toBe(38);
    expect(next.expansion.economy.familyFunds).toBe(0);
    expect(choose(next, magic)).toBe(next);
  });

  it.each([[false, 0, 8], [true, 0, 10], [true, 1, 10]] as const)(
    "credits only the current magic school and obeys rank limits (talented: %s, cap: %i)",
    (talented, cap, gain) => {
      const life = setSpecialization(child(14), "fire") as ReturnType<typeof child>;
      life.expansion.genetics.magicTalent = talented;
      life.progression!.magic.fire.xp = 30;
      life.training.magicXp = 30;
      life.training.magicCap = cap;
      const next = choose(openActivity(life, activity), magic) as typeof life;
      expect(next.progression!.magic.fire.xp).toBe(30 + gain);
      expect(next.progression!.magic.fire.spells).toEqual(cap ? ["ember", "fire-ball"] : ["ember"]);
      expect(next.progression!.magic.water).toEqual(life.progression!.magic.water);
      expect(next.training.magicXp).toBe(30 + gain);
      expect(next.training.magicCap).toBe(cap);
      expect(next.expansion.economy.familyFunds).toBe(0);
      expect(expandedEntryText(next.history.at(-1)!, "en")?.text).toContain(`Magic XP +${gain}`);
      expect(isLife(next)).toBe(true);
    },
  );
});
