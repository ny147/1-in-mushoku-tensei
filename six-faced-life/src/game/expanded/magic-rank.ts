import type { ExpandedLife, Life, MagicSchool } from "../types";
import { RANKS, rankFor } from "../world";

export const KING_MAGIC_RANK = 4;

function hasUniversityCredit(life: ExpandedLife): boolean {
  const education = life.expansion.education;
  return education.successfulYears > 0 || education.kingMagicCredit === true;
}

export function magicCapFor(life: Life, school?: MagicSchool): number {
  const cap = life.training.magicCap;
  if (life.ruleset !== "expanded-1" || cap < KING_MAGIC_RANK || hasUniversityCredit(life)) return cap;

  const pastRanks = life.expansion.grandfatheredMagicRanks;
  // Completed records from before the rule change retain their historical rank.
  if (life.phase === "ended" && pastRanks === undefined) return cap;
  const retained = school ? (pastRanks?.[school] ?? 0) : Math.max(0, ...Object.values(pastRanks ?? {}));
  return Math.min(cap, Math.max(KING_MAGIC_RANK - 1, retained));
}

export function magicNeedsUniversity(life: Life, rank: number, school?: MagicSchool): boolean {
  return life.ruleset === "expanded-1" && rank >= KING_MAGIC_RANK &&
    !hasUniversityCredit(life) && rank > magicCapFor(life, school);
}

export function migrateMagicProgression(life: ExpandedLife): ExpandedLife {
  if (life.phase === "ended" || hasUniversityCredit(life)) return life;
  const { education } = life.expansion;
  // Earlier versions reset the credit count on re-enrollment but kept the study entries.
  const creditedEarlier = (education.stage === "university" || education.stage === "withdrawn") &&
    life.history.some((entry) =>
      entry.title === "University study year" && entry.message?.key === "expanded.education-choice" &&
      /^You earned a year of study credit \([1-4]\/4\)\./.test(entry.text),
    );
  if (creditedEarlier) {
    return {
      ...life,
      expansion: { ...life.expansion, education: { ...education, kingMagicCredit: true } },
    };
  }

  const cap = life.training.magicCap;
  if (cap < KING_MAGIC_RANK || life.expansion.grandfatheredMagicRanks !== undefined) return life;

  const ranks: NonNullable<ExpandedLife["expansion"]["grandfatheredMagicRanks"]> = {};
  const tracks = life.progression?.magic ?? { [life.expansion.study]: { xp: life.training.magicXp } };
  for (const [school, track] of Object.entries(tracks)) {
    const rank = RANKS.indexOf(rankFor(track.xp, cap));
    if (rank >= KING_MAGIC_RANK) ranks[school as MagicSchool] = rank;
  }
  return { ...life, expansion: { ...life.expansion, grandfatheredMagicRanks: ranks } };
}
