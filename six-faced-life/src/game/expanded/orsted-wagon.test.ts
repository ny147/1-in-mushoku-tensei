import { describe, expect, it } from "vitest";
import { decisionText, entryText } from "../../i18n/story";
import { advance, choose, getDecision, openActivity } from "../engine";
import { canAutoChoose } from "../simulation";
import { isLife, loadGame, saveGame } from "../storage";
import type { ExpandedLife } from "../types";
import { activityOpening } from "./activities";
import { createExpandedLife } from "./origins";

const activity = "orsted-wagon";
const assignment = "expanded.orsted-wagon";

function member() {
  const life = createExpandedLife({ seed: 42, birthYear: 397, region: "asura" });
  life.phase = "alive";
  life.age = 28;
  life.expansion.politics.faction = "orsted";
  life.expansion.politics.trust = 20;
  return life;
}

function fileReport(action: "protect" | "full") {
  const investigated = choose(openActivity(member(), "orsted-ledger"), "expanded.orsted-ledger.investigate");
  return choose(openActivity(investigated, "orsted-ledger"), `expanded.orsted-ledger.${action}`) as ExpandedLife;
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
  if (result.data.active?.ruleset !== "expanded-1") throw new Error("Expected a restored expanded life");
  return result.data.active;
}

describe("Orsted’s missing wagon assignment", () => {
  it("requires a filed ledger report, active Orsted membership and at least 24 trust", () => {
    const incomplete = member();
    incomplete.expansion.politics.trust = 100;
    expect(openActivity(incomplete, activity)).toBe(incomplete);
    const investigating = choose(openActivity(incomplete, "orsted-ledger"), "expanded.orsted-ledger.investigate");
    expect(openActivity(investigating, activity)).toBe(investigating);

    const reported = fileReport("protect");
    expect(reported.expansion.politics.trust).toBe(24);
    reported.expansion.politics.trust = 23;
    expect(activityOpening(reported, activity)).toMatchObject({ kind: "orsted-wagon-trust", current: 23, required: 24 });
    expect(openActivity(reported, activity)).toBe(reported);
    reported.expansion.politics.trust = 24;
    expect(openActivity(reported, activity).pending).toBe(assignment);

    reported.expansion.politics.faction = "hitogami";
    expect(openActivity(reported, activity)).toBe(reported);
    reported.expansion.politics.faction = null;
    expect(openActivity(reported, activity)).toBe(reported);
  });

  it.each([
    ["protect", 24, "kept the clerk’s name out", "ปิดชื่อเสมียน"],
    ["full", 28, "included the clerk’s signature", "แนบลายเซ็นของเสมียน"],
  ] as const)("uses the %s report when opening and restoring the manual assignment", (report, trust, en, th) => {
    const life = restore(fileReport(report));
    expect(life.expansion.politics.trust).toBe(trust);
    const opened = restore(openActivity(life, activity) as ExpandedLife);
    expect(opened.pending).toBe(assignment);
    expect(canAutoChoose(opened)).toBe(false);
    expect(advance(opened, "year")).toBe(opened);
    const card = getDecision(opened)!;
    expect(card.text).toContain(en);
    expect(decisionText(card, opened, "th").text).toContain(th);
    const deferred = choose(opened, `${assignment}.later`) as ExpandedLife;
    expect(deferred.expansion.politics).toEqual(opened.expansion.politics);
    expect(openActivity(restore(deferred), activity).pending).toBe(assignment);
  });

  it.each([
    ["deliver", "delivered", "before nightfall", "ก่อนค่ำ"],
    ["tail", "tailed", "went without its delivery that night", "คืนนั้นสถานรักษายังไม่ได้รับยา"],
  ] as const)("records a distinct %s outcome and closes the assignment once", (action, state, en, th) => {
    const opened = openActivity(fileReport("full"), activity) as ExpandedLife;
    const choice = `${assignment}.${action}`;
    const done = restore(choose(opened, choice) as ExpandedLife);
    expect(done).toMatchObject({ pending: null, age: opened.age, rng: opened.rng, coins: opened.coins });
    expect(done.expansion.politics.orstedWagon).toBe(state);
    expect(done.expansion.politics.trust).toBe(opened.expansion.politics.trust);
    expect(entryText(done.history.at(-1)!, "en").text).toContain(en);
    expect(entryText(done.history.at(-1)!, "th").text).toContain(th);
    expect(openActivity(done, activity)).toBe(done);
    expect(choose(done, choice)).toBe(done);
  });

  it("rejects saves that queue the optional assignment or claim a completed trip without a report", () => {
    const life = fileReport("full");
    life.expansion.queue.push(assignment);
    expect(isLife(life)).toBe(false);
    life.expansion.queue.length = 0;
    delete life.expansion.politics.orstedLedger;
    life.expansion.politics.orstedWagon = "delivered";
    expect(isLife(life)).toBe(false);
  });
});
