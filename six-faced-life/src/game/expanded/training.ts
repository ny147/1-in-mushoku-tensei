import type { ExpandedLife } from "../types";
import { getProgression, MAGIC_SCHOOLS } from "../progression";
import {
  ordinaryEntry,
  isOrdinaryRole,
  canTrainInRegion,
  attendingCareerTraining,
  millisTraineeshipRequired,
  type OrdinaryRole,
  type TrainingMode,
} from "./career-access";
import { ensureEducationAccess, emptyTraining } from "./education-access-state";
import {
  quoteEducation,
  reserveEducation,
  consumeEducation,
  refundEducation,
  type EducationQuote,
} from "./education-finance";
import { sameHouseSponsorship, settleHouseSponsorship } from "./house-sponsorship";
import { appoint } from "./careers";
import { requirement, type Requirement } from "./education";
import { fact, worldYear } from "./facts";
import { talentMultiplier } from "./genetics";
import { creditSwordCourse } from "./sword-state";
import type { CourseDefinition } from './career-access';
import { magicCapFor } from "./magic-rank";
export function trainingDefinition(l:ExpandedLife,role:OrdinaryRole):Readonly<CourseDefinition> {
  const c=ordinaryEntry(role);
  if(role==='teacher' && l.expansion.careerPaths?.teacherCourse?.kind==='magic')return {...c,sword:undefined,magic:25};
  return c;
}
export interface TrainingQuote extends EducationQuote {
  mode: TrainingMode;
  remainingYears: number;
  income: number;
}
export function needsNewMillisCourse(life: ExpandedLife, role: OrdinaryRole): boolean {
  return role === "healer" && millisTraineeshipRequired(life, role) &&
    life.expansion.training?.records.healer.completedYear != null;
}
export function quoteTraining(
  l: ExpandedLife,
  role: OrdinaryRole,
  mode: TrainingMode,
  useSponsor = false,
): TrainingQuote {
  const t = l.expansion.training ?? emptyTraining(l.expansion.birthYear),
    c = trainingDefinition(l,role),
    r = t.records[role];
  const unused = t.active
    ? l.expansion.finance?.purposes[t.active]?.reserved
    : undefined;
  // A quote previews refunds without cloning the chronicle, relatives or RNG state.
  const preview: ExpandedLife = {
    ...l,
    coins: Math.min(1_000_000, l.coins + (unused?.personal ?? 0)),
    expansion: {
      ...l.expansion,
      economy: {
        ...l.expansion.economy,
        familyFunds: Math.min(
          1_000_000,
          l.expansion.economy.familyFunds + (unused?.family ?? 0),
        ),
      },
    },
  };
  const creditedUnits = role === "healer" && (r.completedYear === null || needsNewMillisCourse(l, role))
    ? (r.millisUnits ?? 0)
    : r.units;
  const remainingUnits = c.units - creditedUnits;
  const school =
    r.school ?? (role==='teacher'?l.expansion.careerPaths?.teacherCourse?.school:null) ??
    (role === "mage"
      ? l.expansion.study
      : ["healer", "cleric"].includes(role)
        ? "healing"
        : null);
  return {
    ...quoteEducation(preview, {
      purpose: role,
      admission: 0,
      travel: 0,
      tuition: c.tuition ? remainingUnits * 4 : 0,
      living: 0,
      starterFee: c.starterFee,
      remainingUnits,
      school,
    }, useSponsor),
    mode,
    remainingYears: Math.ceil(remainingUnits / (mode === "full-time" ? 2 : 1)),
    income: mode === "full-time" ? 24 : 0,
  };
}
export function canEnrollTraining(l: ExpandedLife, role: unknown): role is OrdinaryRole {
  if (
    l.phase !== "alive" ||
    l.age < 15 ||
    l.expansion.education.stage === "university" ||
    !isOrdinaryRole(role) ||
    !canTrainInRegion(l, role) ||
    (!!l.expansion.swords &&
      !!trainingDefinition(l, role).sword &&
      !l.expansion.swords.selected &&
      !l.expansion.swords.legacy)
  )
    return false;
  const t = l.expansion.training;
  return t?.active !== role && (t?.records[role].completedYear == null || needsNewMillisCourse(l, role));
}
export function enrollTraining(
  l: ExpandedLife,
  q: TrainingQuote,
  borrow: boolean,
): boolean {
  const role = q.purpose;
  if (!canEnrollTraining(l, role) || !["full-time", "part-time"].includes(q.mode)) return false;
  const canonical = quoteTraining(l, role, q.mode, !!q.sponsor);
  if (
    !sameHouseSponsorship(canonical.sponsor, q.sponsor) ||
    Object.keys(canonical).some(
      (k) => k !== "sponsor" &&
        canonical[k as keyof TrainingQuote] !== q[k as keyof TrainingQuote],
    )
  )
    return false;
  const next = structuredClone(l),
    state = ensureEducationAccess(next).training;
  if (state.active) withdrawTraining(next);
  if (!reserveEducation(next, q, borrow)) return false;
  state.active = role;
  state.mode = q.mode;
  state.paused = false;
  state.selection = null;
  const record = state.records[role];
  if (role === "healer") {
    record.units = record.millisUnits ?? 0;
    record.completedYear = null;
    record.placementAccepted = false;
  }
  record.school = role==='teacher'?null:q.school;
  l.coins = next.coins;
  l.expansion = next.expansion;
  fact(l, "education", "training-enrolled", role);
  return true;
}
export function pauseTraining(l: ExpandedLife, paused: boolean): boolean {
  const t = l.expansion.training;
  if (l.phase !== "alive" || !t?.active) return false;
  t.paused = paused;
  return true;
}
export function setTrainingMode(l: ExpandedLife, mode: TrainingMode): boolean {
  const t = l.expansion.training;
  if (
    l.phase !== "alive" ||
    !t?.active ||
    !["full-time", "part-time"].includes(mode)
  )
    return false;
  t.mode = mode;
  return true;
}
export function withdrawTraining(l: ExpandedLife): boolean {
  const t = l.expansion.training;
  if (l.phase !== "alive" || !t?.active) return false;
  refundEducation(l, t.active);
  fact(l, "education", "training-withdrawn", t.active);
  t.active = null;
  t.paused = false;
  return true;
}
export function applyTrainingYear(l: ExpandedLife): void {
  const t = l.expansion.training,
    y = worldYear(l);
  if (
    l.phase !== "alive" ||
    !t?.active ||
    !attendingCareerTraining(l) ||
    t.lastYear >= y ||
    l.expansion.education.stage === "university"
  )
    return;
  const role = t.active,
    c = trainingDefinition(l,role),
    r = t.records[role],
    units = Math.min(c.units - r.units, t.mode === "full-time" ? 2 : 1);
  const tuition = c.tuition ? units * 4 : 0;
  if (!consumeEducation(l, role, tuition, y, tuition)) return;
  t.lastYear = y;
  r.units += units;
  if (role === "healer") r.millisUnits = (r.millisUnits ?? 0) + units;
  const target = (value: number) => Math.ceil((value * r.units) / c.units);
  if (c.health && l.stats.health > 0)
    l.stats.health = Math.max(l.stats.health, target(c.health));
  if (c.knowledge)
    l.stats.knowledge = Math.min(
      100,
      Math.max(
        l.stats.knowledge,
        target(c.knowledge) * talentMultiplier(l, "academic"),
      ),
    );
  if (c.sword)
    creditSwordCourse(l, role, target(c.sword) * talentMultiplier(l, "sword"));
  if (c.trust)
    l.expansion.standing.trust = Math.max(
      l.expansion.standing.trust,
      target(c.trust),
    );
  if (c.reputation)
    l.expansion.standing.reputation = Math.max(
      l.expansion.standing.reputation,
      target(c.reputation),
    );
  if (
    c.cap &&
    r.units === c.units &&
    (c.cap !== "sword" || !l.expansion.swords)
  ) {
    const key = c.cap === "magic" ? "magicCap" : "swordCap";
    l.training[key] = Math.max(1, l.training[key]);
  }
  const courseSchool=r.school ?? (role==='teacher'?l.expansion.careerPaths?.teacherCourse?.school:null);
  if (c.magic && courseSchool) {
    l.progression = getProgression(l);
    const track = l.progression.magic[courseSchool],
      gain = Math.max(
        0,
        target(c.magic) * talentMultiplier(l, "magic") - track.xp,
      );
    track.xp += gain;
    l.training.magicXp += gain;
    for (const spell of MAGIC_SCHOOLS[courseSchool].spells)
      if (
        track.xp >= spell.xp &&
        magicCapFor(l, courseSchool) >= spell.rank &&
        !track.spells.includes(spell.id)
      )
        track.spells.push(spell.id);
  }
  if (r.units === c.units) {
    settleHouseSponsorship(l, role);
    r.completedYear = y;
    t.active = null;
    t.paused = false;
    fact(l, "education", "training-completed", role);
  }
}
export function placementRequirements(
  l: ExpandedLife,
  role: OrdinaryRole,
): Requirement[] {
  const r = l.expansion.training?.records[role],
    c = ordinaryEntry(role);
  return [
    requirement("age", l.age, 15),
    requirement(
      "qualification",
      r?.completedYear !== null && r?.completedYear !== undefined ? 1 : 0,
      1,
    ),
    ...((role === "healer" || role === "cleric")
      ? [requirement("millis-traineeship", millisTraineeshipRequired(l, role) ? 0 : 1, 1)]
      : []),
    ...(c.health ? [requirement("health", l.stats.health, c.health)] : []),
  ];
}
export function acceptTrainingPlacement(
  l: ExpandedLife,
  role: OrdinaryRole,
): boolean {
  const r = l.expansion.training?.records[role];
  if (
    // New teacher courses retain their quoted specialization; old courses stay unspecified.
    l.phase !== "alive" ||
    !r ||
    l.expansion.career.role === role ||
    l.expansion.education.stage === "university" ||
    placementRequirements(l, role).some((r) => !r.met)
  )
    return false;
  if(role==='teacher' && l.expansion.careerPaths)l.expansion.careerPaths.teaching=l.expansion.careerPaths.teacherCourse?.kind??null;
  if (
    !appoint(l, role, {
      school: r.school ?? undefined,
      funding: "reserved-training",
    })
  )
    return false;
  r.placementAccepted = true;
  return true;
}
