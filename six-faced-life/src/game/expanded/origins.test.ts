import { describe, expect, it } from 'vitest';
import { createExpandedLife } from './origins';
import { createLife } from '../engine';
import { isLife, loadGame, SAVE_KEY } from '../storage';

async function cohortDigest(values: unknown[]) {
  const data = new TextEncoder().encode(JSON.stringify(values));
  const digest = await crypto.subtle.digest('SHA-256', data);
  return Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, '0')).join('');
}

describe('expanded origins and validation', () => {
  it.each([397, 427])('starts a valid K%i birth without shifting the seed streams', (birthYear) => {
    const options = { seed: 42, region: 'asura' } as const;
    const randomBirth = createExpandedLife(options);
    const chosenBirth = createExpandedLife({ ...options, birthYear });

    expect(chosenBirth.expansion.birthYear).toBe(birthYear);
    expect(chosenBirth.expansion.processedYear).toBe(birthYear - 1);
    expect(chosenBirth.expansion.family.people.map(parent => parent.born - birthYear))
      .toEqual(randomBirth.family.map(parent => parent.bornAt));
    expect(chosenBirth.expansion.origin).toEqual(randomBirth.expansion.origin);
    expect(chosenBirth.expansion.worldSeed).toBe(randomBirth.expansion.worldSeed);
    expect(chosenBirth.expansion.familyRng).toBe(randomBirth.expansion.familyRng);
    expect(chosenBirth.rng).toBe(randomBirth.rng);
    expect(isLife(chosenBirth)).toBe(true);
  });

  it.each([396, 428, 417.5, NaN])('uses the seeded random year for an invalid choice of %s', (birthYear) => {
    expect(createExpandedLife({ seed: 42, birthYear })).toEqual(createExpandedLife({ seed: 42 }));
  });

  it('rolls Superd for about one in five Demon Continent births', () => {
    const births = 2_000;
    let superd = 0;
    for (let seed = 0; seed < births; seed++) {
      if (createExpandedLife({ seed, region: 'demon' }).race === 'superd') superd++;
    }
    expect(superd / births).toBeGreaterThan(0.17);
    expect(superd / births).toBeLessThan(0.23);
  });

  it('targets 20% ordinary nobles, 10% royal ancestry and 70% commoners across Asura births', async () => {
    const births = 10_000;
    const royalSeeds: number[] = [];
    let ordinaryNoble = 0;
    let commoner = 0;
    for (let seed = 0; seed < births; seed++) {
      const life = createExpandedLife({ seed, region: 'asura' });
      if (life.expansion.social?.royalHouse === 'asura') royalSeeds.push(seed);
      else if (life.expansion.origin.status === 'noble') ordinaryNoble++;
      else commoner++;
    }

    // This digest represents the exact royal seeds from the previous PR revision.
    expect(await cohortDigest(royalSeeds)).toBe('5ead07c3f825630fb02c1c84161e7038017eb64fdd79e0e495aad09590c765f6');
    expect(royalSeeds).toHaveLength(987);
    expect(ordinaryNoble / births).toBeGreaterThan(0.19);
    expect(ordinaryNoble / births).toBeLessThan(0.21);
    expect(commoner / births).toBeGreaterThan(0.69);
    expect(commoner / births).toBeLessThan(0.71);
  }, 30_000);

  it('preserves the birth region and race for each seed and standing outside Asura', async () => {
    const outcomes = Array.from({ length: 10_000 }, (_, seed) => {
      const life = createExpandedLife({ seed });
      return [
        life.birthRegion,
        life.race,
        life.birthRegion === 'asura' ? null : life.expansion.origin.status,
      ];
    });
    expect(await cohortDigest(outcomes)).toBe('14151645a40b7e7ebcce8a13d07dcacf8fba49013b0b07eae33a0b04f9f3daa3');
  }, 30_000);

  it('gives a newly eligible ordinary noble local house access', () => {
    const life = createExpandedLife({ seed: 5, region: 'asura' });
    expect(life.expansion).toMatchObject({
      origin: { status: 'noble', patron: true },
      standing: { status: 'noble', title: null },
      education: { stage: 'basic' },
      politics: { contact: true },
      social: { royalHouse: null, association: { id: 'asura-local', source: 'birth' } },
    });
    expect(life.expansion.family.people.every(parent => parent.educated)).toBe(true);
    expect(isLife(life)).toBe(true);
  });

  it('gives a newly eligible royal birth the existing noble standing and access', () => {
    const life = createExpandedLife({ seed: 10, region: 'asura' });
    expect(life.expansion).toMatchObject({
      origin: { status: 'noble', patron: true },
      standing: { status: 'noble', title: null },
      education: { stage: 'basic' },
      politics: { contact: true },
      social: { royalHouse: 'asura', association: { id: 'asura-royal', source: 'birth' } },
    });
    expect(life.expansion.family.people.every(parent => parent.educated)).toBe(true);
    expect(isLife(life)).toBe(true);
    expect(createExpandedLife({ seed: 10, region: 'ranoa' }).expansion.social?.royalHouse).toBeNull();
    expect(createLife({ seed: 10, region: 'asura', ruleset: 'legacy-1' }).ruleset).not.toBe('expanded-1');
  });

  it('loads recorded commoner and royal ancestry instead of applying new birth odds to a save', () => {
    const savedCommoner = createExpandedLife({ seed: 0, region: 'asura' });
    expect(savedCommoner.expansion.origin.status).toBe('commoner');
    // Seed 5 now produces an ordinary noble. A save owns its recorded birth facts.
    savedCommoner.seed = 5;
    const savedRoyal = createExpandedLife({ seed: 82, region: 'asura' });
    expect(savedRoyal.expansion.social?.royalHouse).toBe('asura');
    for (const life of [savedCommoner, savedRoyal]) {
      const restored = loadGame({
        getItem: () => JSON.stringify({ version: 1, active: life, archive: [] }),
        setItem: () => { throw Error('must not write'); },
      });
      expect(restored.error).toBeNull();
      expect(restored.data.active).toEqual(life);
    }
  });

  it('creates stable independent streams and coherent unequal births over 10,000 seeds', () => {
    const years = new Set<number>(); const counts: Record<string, number> = {};
    let superd = 0; let noble = 0;
    for (let seed = 0; seed < 10_000; seed++) {
      const life = createExpandedLife({seed});
      expect(isLife(life), `seed ${seed}`).toBe(true);
      years.add(life.expansion.birthYear);
      if (['migurd','superd'].includes(life.race)) expect(life.birthRegion).toBe('demon');
      if (life.race === 'superd') superd++;
      if (life.expansion.origin.status === 'noble') {
        noble++;
      }
      counts[life.race] = (counts[life.race] ?? 0) + 1;
    }
    expect([...years].sort()).toEqual(Array.from({length:31}, (_,i)=>397+i));
    expect(superd).toBeGreaterThan(15); expect(noble).toBeGreaterThan(50);
    expect(Object.keys(counts)).toHaveLength(6);
    expect(createExpandedLife({seed:42})).toEqual(createExpandedLife({seed:42}));
  }, 30_000);
  it('poor origins exist independently for commoner, noble and royal births', () => {
    const poorRanks = new Set<string>();
    let debtFreePoor = 0; let indebtedPoor = 0;
    for (let seed = 0; seed < 10_000; seed++) {
      const l = createExpandedLife({seed});
      const s = l.expansion.social;
      expect(s).toBeDefined();
      if (l.expansion.origin.wealth === 'poor') {
        poorRanks.add(s?.royalHouse ? 'royal' : l.expansion.origin.status);
        if (s?.debt) indebtedPoor++; else debtFreePoor++;
      } else expect(s?.debt).toBeNull();
    }
    expect([...poorRanks].sort()).toEqual(['commoner', 'noble', 'royal']);
    expect(debtFreePoor).toBeGreaterThan(0);
    expect(indebtedPoor).toBeGreaterThan(0);
  }, 30_000);
  it('unknown or inconsistent social state fails isLife', () => {
    const l = createExpandedLife({seed:1});
    Object.assign(l.expansion, {social:{version:99}});
    expect(isLife(l)).toBe(false);
  });
  it('preserves valid expanded records and rejects malformed nested facts without rewriting', () => {
    const life = createExpandedLife({seed:42});
    const load = (active:unknown) => loadGame({getItem:key=>key===SAVE_KEY?JSON.stringify({version:1, active, archive:[]}):null,setItem:()=>{throw Error('must not write');}});
    expect(load(life).data.active).toEqual(life);
    for (const mutate of [
      (l:typeof life)=>{l.expansion.version = 2 as 1;},
      (l:typeof life)=>{l.expansion.birthYear = NaN;},
      (l:typeof life)=>{l.expansion.familyRng = -1;},
      (l:typeof life)=>{l.expansion.queue = ['foreign'];},
      (l:typeof life)=>{l.expansion.family.people[0].parents = [l.expansion.family.people[0].id];},
      (l:typeof life)=>{l.expansion.family.people.push(l.expansion.family.people[0]);},
    ]) { const bad = structuredClone(life); mutate(bad); expect(load(bad).error).toBeTruthy(); }
  });
});
