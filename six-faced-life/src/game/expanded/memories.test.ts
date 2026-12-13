import { expect, it } from "vitest";
import { expandedDecisionText, expandedEntryText } from "../../i18n/expanded";
import { isLife, loadGame } from "../storage";
import { advanceExpanded, beginExpanded, chooseExpanded } from "./engine";
import { getExpandedDecision } from "./events";
import { memoryAges, previousLife } from "./memories";
import { createExpandedLife } from "./origins";

it("reconstructs six backgrounds and all bilingual choices from existing seeds", () => {
  const names = new Set<string>();
  const titles = new Set<string>();
  for (let seed = 1; seed <= 100 && names.size < 6; seed++) {
    const life = beginExpanded(createExpandedLife({ seed }));
    const rng = life.rng;
    const name = previousLife(life).name[0];
    if (names.has(name)) continue;
    names.add(name);
    for (const age of memoryAges) {
      life.age = age;
      life.pending = "expanded.recall-" + age;
      life.seen[life.pending] = age;
      const loaded = loadGame({
        getItem: () => JSON.stringify({ version: 1, active: life, archive: [] }),
        setItem: () => { throw Error("unexpected write"); },
      }).data.active;
      if (loaded?.ruleset !== "expanded-1") throw Error("lost save");
      expect(previousLife(loaded).name[0]).toBe(name);
      expect(advanceExpanded(loaded, "year")).toBe(loaded);
      const card = getExpandedDecision(loaded)!;
      titles.add(card.title);
      expect(card.choices).toHaveLength(2);
      const thai = expandedDecisionText(card, "th");
      expect(thai.title).toMatch(/[ก-๙]/);
      for (const choice of thai.choices) {
        expect(choice.label).toMatch(/[ก-๙]/);
        expect(choice.outcome).toMatch(/[ก-๙]/);
        const next = chooseExpanded(loaded, choice.id);
        expect(next.rng).toBe(rng);
        expect(expandedEntryText(next.history.at(-1)!, "th")?.text).toBe(choice.outcome);
        expect(isLife(next)).toBe(true);
        expect(chooseExpanded(next, choice.id)).toBe(next);
      }
    }
  }
  expect(names.size).toBe(6);
  expect(titles.size).toBe(18);
});

it.each(memoryAges)("queues a memory after other decisions at age %i", age => {
  let life = createExpandedLife({ seed: 1, birthYear: 380 });
  // Jumping directly to adulthood bypasses the earlier household decision.
  delete life.expansion.social;
  life.phase = "alive";
  life.age = age - 1;
  life.coins = 500;
  life.stats.health = 100;
  life = advanceExpanded(life, "year");
  for (let i = 0; i < 16 && life.pending && !life.pending.startsWith("expanded.recall-"); i++) {
    const choice = getExpandedDecision(life)!.choices.find(c => !c.disabled)!;
    life = chooseExpanded(life, choice.id);
  }
  expect(life.pending).toBe("expanded.recall-" + age);
  const card = getExpandedDecision(life)!;
  const next = chooseExpanded(life, card.choices[0].id);
  expect(next.pending).not.toBe(life.pending);
  expect([next.stats, next.coins, next.training]).not.toEqual([life.stats, life.coins, life.training]);
});
