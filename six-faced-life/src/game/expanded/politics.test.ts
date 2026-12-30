import { fact } from "./facts";
import { isLife, loadGame } from "../storage";
import { describe,expect,it } from 'vitest';
import { allocateSwordStyle, syncSwordCompatibility } from './sword-state';
import { createExpandedLife } from './origins';
import { factionEligible, acceptFaction, refuseFaction, defect, titleEligible, contestTitle } from './politics';
describe('optional allegiances and exceptional titles',()=>{
  it('enforces historical dates, explicit acceptance, refusal cooldown and one allegiance',()=>{
    const l=createExpandedLife({seed:1});l.expansion.birthYear=397;l.age=20;l.training.magicXp=100;l.expansion.politics.contact=true;
    expect(factionEligible(l,'orsted')).toBe(false);expect(factionEligible(l,'hitogami')).toBe(true);
    refuseFaction(l,'hitogami');expect(l.expansion.politics.faction).toBeNull();expect(factionEligible(l,'hitogami')).toBe(false);
    l.age=28;expect(factionEligible(l,'hitogami')).toBe(true);expect(acceptFaction(l,'hitogami')).toBe(true);expect(factionEligible(l,'orsted')).toBe(false);
    defect(l);expect(l.expansion.politics.faction).toBeNull();expect(l.expansion.politics.pursuitUntil).toBe(428);
  });
  it.each([
    ['orsted', 'hitogami'],
    ['hitogami', 'orsted'],
  ] as const)('lets a former %s member return but bars joining %s', (original, rival) => {
    const life = createExpandedLife({ seed: 2 });
    life.age = 425 - life.expansion.birthYear;
    life.training.magicXp = 100;
    life.expansion.politics.contact = true;

    refuseFaction(life, rival);
    expect(acceptFaction(life, original)).toBe(true);
    defect(life);
    life.age += 3;
    expect(factionEligible(life, original)).toBe(false);
    life.age += 2;

    expect(factionEligible(life, rival)).toBe(false);
    expect(acceptFaction(life, rival)).toBe(false);
    expect(acceptFaction(life, original)).toBe(true);
  });
  it('uses the most recent allegiance for a save that already switched sides', () => {
    const life = createExpandedLife({ seed: 2 });
    life.age = 430 - life.expansion.birthYear;
    life.training.magicXp = 100;
    life.expansion.politics.contact = true;
    life.expansion.politics.records = [
      { year: 417, code: 'joined-hitogami' },
      { year: 420, code: 'defected' },
      { year: 425, code: 'joined-orsted' },
      { year: 425, code: 'defected' },
    ];
    life.expansion.politics.pursuitUntil = 428;

    expect(factionEligible(life, 'hitogami')).toBe(false);
    expect(factionEligible(life, 'orsted')).toBe(true);
  });
  it('excludes positions 1–4 even with maximum power and preserves title history',()=>{
    const l=createExpandedLife({seed:1});l.expansion.birthYear=400;l.age=31;l.training.swordXp=4000;l.training.swordCap=6;l.expansion.standing.reputation=100;l.expansion.standing.feats=['rescue','service','research'];
    allocateSwordStyle(l,'sword-god'); l.expansion.swords!.tracks['sword-god']={xp:4000,cap:6}; syncSwordCompatibility(l);
    expect(titleEligible(l,5)).toBe(true);for(const p of [1,2,3,4])expect(titleEligible(l,p)).toBe(false);
    contestTitle(l,5);expect(l.expansion.standing.titles).toHaveLength(1);
    l.age=30;expect(titleEligible(l,5)).toBe(false);
  });
});

describe("open-ended faction recruitment", () => {
  it("checks opening years and adulthood independently without contact", () => {
    const life = createExpandedLife({ seed: 2, birthYear: 397 });
    life.expansion.politics.contact = false;
    life.training.magicXp = 60;
    for (const [faction, start] of [["hitogami", 417], ["orsted", 425]] as const) {
      life.age = start - 398;
      expect(factionEligible(life, faction)).toBe(false);
      life.age++;
      expect(factionEligible(life, faction)).toBe(true);
      refuseFaction(life, faction);
      life.age += 4;
      expect(factionEligible(life, faction)).toBe(false);
      life.age++;
      expect(factionEligible(life, faction)).toBe(true);
    }
  });

  it.each(["magic", "sword", "reputation"])("admits late births exactly at the %s threshold", skill => {
    const life = createExpandedLife({ seed: 2, birthYear: 427 });
    life.age = 18;
    life.expansion.politics.contact = false;
    life.training.magicXp = 59;
    allocateSwordStyle(life, "water-god");
    const track = life.expansion.swords!.tracks["water-god"];
    track.xp = 59;
    syncSwordCompatibility(life);
    life.expansion.standing.reputation = 11;
    expect(factionEligible(life, "orsted")).toBe(false);
    if (skill === "magic") life.training.magicXp++;
    if (skill === "sword") track.xp++;
    if (skill === "reputation") life.expansion.standing.reputation++;
    syncSwordCompatibility(life);
    expect(factionEligible(life, "orsted")).toBe(true);
    expect(factionEligible(life, "hitogami")).toBe(true);
    life.age--;
    expect(factionEligible(life, "hitogami")).toBe(false);
  });

  it("retains a legacy join through ledger eviction, defection and reload", () => {
    const life = createExpandedLife({ seed: 2, birthYear: 427 });
    life.phase = "alive";
    life.age = 24;
    life.expansion.standing.reputation = 12;
    const p = life.expansion.politics;
    expect(acceptFaction(life, "orsted")).toBe(true);
    expect(factionEligible(life, "hitogami")).toBe(false);
    expect(isLife({ ...life, expansion: { ...life.expansion, politics: { ...p, allegiance: "hitogami" } } })).toBe(false);
    delete p.allegiance;
    defect(life);
    delete p.allegiance;
    for (let i = 0; i < 129; i++) refuseFaction(life, "orsted");
    expect(p.records.some(r => r.code === "joined-orsted")).toBe(false);
    life.expansion.facts = [];
    life.age += 5;
    const saved = JSON.stringify({ version: 1, active: life, archive: [] });
    const loaded = loadGame({ getItem: () => saved, setItem: () => {} }).data.active;
    if (loaded?.ruleset !== "expanded-1") throw Error("restore failed");
    expect(factionEligible(loaded, "orsted")).toBe(true);
    expect(factionEligible(loaded, "hitogami")).toBe(false);
    expect(acceptFaction(loaded, "orsted")).toBe(true);
    defect(loaded);
    loaded.age += 3;
    expect(factionEligible(loaded, "orsted")).toBe(false);
    loaded.age++;
    expect(factionEligible(loaded, "orsted")).toBe(true);
  });
});

it("migrates only unambiguous join evidence when the political ledger is empty", () => {
  const life = createExpandedLife({ seed: 2, birthYear: 427 });
  life.phase = "alive";
  life.age = 25;
  const restored = () => loadGame({
    getItem: () => JSON.stringify({ version: 1, active: life, archive: [] }),
    setItem: () => {},
  }).data.active;
  const allegiance = () => {
    const saved = restored();
    if (saved?.ruleset !== "expanded-1") throw Error("restore failed");
    return saved.expansion.politics.allegiance;
  };
  fact(life, "politics", "refused-orsted");
  expect(allegiance()).toBeUndefined();
  fact(life, "politics", "joined-hitogami");
  expect(allegiance()).toBe("hitogami");
  fact(life, "politics", "joined-orsted");
  expect(allegiance()).toBeUndefined();
  life.expansion.politics.faction = "orsted";
  expect(allegiance()).toBe("orsted");
});
