import { roadAftermath } from "../../i18n/expanded";
import { resolveRoadChoice, closeRoad, isDisplaced } from "./long-road-home";
import { creditMentorStudy, resolveMentorChoice } from "./beastfolk-mentor";
import { creditRikarisuWork, resolveRikarisuChoice } from "./rikarisu-passage";
import { resolveDreamChoice } from "./dream-warning";
import { resolveLedgerChoice } from "./orsted-ledger";
import { ORSTED_WAGON_ID, resolveWagonChoice } from "./orsted-wagon";
import { FAMILY_TUTORING_ID, settleFamilyTutoring } from "./family-tutoring";
import { confirmedFactorText } from "../../i18n/factor";
import { applyTrainingYear } from "./training";
import { fullTimeTraining } from "./career-access";
import { repayEducationYear, closeEducationDebt } from "./education-finance";
import type { ExpandedLife, Focus } from "../types";
import { FOCUSES } from "../world";
import { RACES } from "../world";
import { getProgression } from "../progression";
import { draw, clamp } from "./random";
import { getExpandedDecision, applyExpandedChoice } from "./events";
import { entry, worldYear } from "./facts";
import { applyEconomyYear, checkSurvival } from "./economy";
import { applyEducationYear, recordStudyYear } from "./education";
import { MAGIC_SCHOOLS } from "../progression";
import { applyCareerYear } from "./careers";
import { applyHistoryYear } from "./history";
import { applyFamilyYear } from "./family";
import { talentMultiplier, trainingMultiplier } from "./genetics";
import { applyPoliticalYear, factionEligible } from "./politics";
import { buildSummary } from "./summary";
import {
  grantSwordXp,
  maxSwordXp,
  allocateSwordStyle,
  isSwordStyle,
} from "./sword-state";
import { creditSwordMentorship } from "./sword-mentors";
import { queueReadySwordTrial } from "./sword-events";
import { activateCareerPaths } from './career-migration';
import { creditCareerWork } from './career-work';
import { careerChoiceOutcome } from '../../i18n/careers';
import { activateSocialState } from './social-migration';
import { activateSuccession } from "./succession-state";
import { activateHouseState } from "./house-state";
import { advanceHouseYear, nextHouseDecision } from "./house-service";
import { serviceAssignment } from "./service-priority";
import { closeRoyalMarriageAlliance } from "./royal-marriage";
import { houseSponsorshipChoiceOutcome } from "./training-events";
import { crisisChoiceOutcome, dueCrisisDecision } from "./succession-events";
import { inCustody, settleCustodyRelease } from "./succession-restrictions";
import { advanceCourtYear, nextCourtDecision } from "./crown-service";
import { isRuler, closeOffice, advanceGovernanceYear, nextGovernanceDecision } from "./governance";
import { debtServiceYear, creditDebtServiceYear, closeParentalDebt, parentalResponsibilityDue } from "./parental-debt";
import { repayDebtsYear } from "./debt-budget";
import { LIMITS, STUDENT_GUILD_PAY } from "./balance";
import { socialChoiceMessage, socialChoiceOutcome } from "../../i18n/social";
import { magicCapFor } from "./magic-rank";
import { memoryAges } from "./memories";
import { agingLoss } from "../aging";
function syncLearning(life: ExpandedLife, magicXp = 0) {
  life.progression = getProgression(life);
  const track = life.progression.magic[life.progression.specialization];
  track.xp += magicXp;
  for (const spell of MAGIC_SCHOOLS[life.progression.specialization].spells)
    if (
      track.xp >= spell.xp &&
      magicCapFor(life, life.progression.specialization) >= spell.rank &&
      !track.spells.includes(spell.id)
    )
      track.spells.push(spell.id);
  life.stats.mana = clamp(
    Math.max(life.stats.mana, 14 + Math.sqrt(life.training.magicXp) * 3),
  );
  life.stats.sword = clamp(
    Math.max(life.stats.sword, 5 + Math.sqrt(maxSwordXp(life)) * 3),
  );
}

const historicalDecisions = new Set(["expanded.calamity", "expanded.succession", "expanded.conflict", "expanded.border-road"]);
function queueResponsibility(life: ExpandedLife) {
  const q = life.expansion.queue;
  // Preserve each existing offer, but never duplicate responsibility on restoration.
  life.expansion.queue = [...new Set(q)].filter(id => id !== "expanded.parental-debt");
  if (!parentalResponsibilityDue(life) || life.pending === "expanded.parental-debt" || life.expansion.queue.length >= LIMITS.queue) return;
  let index = 0;
  while (historicalDecisions.has(life.expansion.queue[index])) index++;
  life.expansion.queue.splice(index, 0, "expanded.parental-debt");
}
function drain(life: ExpandedLife) {
  life.pending = null;
  const political = dueCrisisDecision(life) ?? nextGovernanceDecision(life) ?? nextCourtDecision(life);
  if (political) {
    life.pending = political;
    life.seen[political] = life.age;
    return;
  }
  queueResponsibility(life);
  // A full queue retains the due ledger; presenting it consumes no queue slot.
  if (parentalResponsibilityDue(life) && !historicalDecisions.has(life.expansion.queue[0]) && !life.expansion.queue.includes("expanded.parental-debt"))
    life.pending = "expanded.parental-debt";
  while (!life.pending) {
    if (!historicalDecisions.has(life.expansion.queue[0])) {
      life.pending = nextHouseDecision(life);
      if (life.pending) break;
    }
    if (!life.expansion.queue.length) break;
    life.pending = life.expansion.queue.shift()!;
    if (getExpandedDecision(life)) { queueResponsibility(life); break; }
    life.pending = null;
    queueResponsibility(life);
  }
  if (life.pending) life.seen[life.pending] = life.age;
}
export function beginExpanded(life: ExpandedLife): ExpandedLife {
  if (life.phase !== "birth") return life;
  return {
    ...structuredClone(life),
    phase: "alive",
    pending: "expanded.memory",
    seen: { "expanded.memory": 0 },
  };
}
export function finishExpanded(life: ExpandedLife, cause: string) {
  if (life.phase === "ended") return;
  closeRoad(life, "ended");
  if (isRuler(life)) closeOffice(life, "death");
  closeRoyalMarriageAlliance(life);
  closeEducationDebt(life);
  closeParentalDebt(life);
  life.phase = "ended";
  life.pending = null;
  life.expansion.queue = [];
  life.expansion.optionalActivity = null;
  delete life.expansion.education.guildJobYear;
  if (life.expansion.swords) {
    life.expansion.swords.mentorship = null;
    life.expansion.swords.compatibilityDecision = null;
    life.expansion.swords.compatibilityStudy = null;
  }
  life.progress = 0;
  life.ending = {
    cause,
    legacy:
      "A life shaped by circumstances, choices and the people who shared it.",
  };
  life.expansion.summary = buildSummary(life);
  entry(life, "ending", "The last page of this life", cause, "ending");
}
export function chooseExpanded(life: ExpandedLife, id: string): ExpandedLife {
  const decision = getExpandedDecision(life);
  const c = decision?.choices.find((c) => c.id === id);
  if (!c || c.disabled || (c.cost ?? 0) > life.coins) return life;
  const tutoring = decision?.id === FAMILY_TUTORING_ID;
  const next = structuredClone(life);
  next.pending = null;
  next.expansion.optionalActivity = null;
  if (
    !id.startsWith("expanded.career.job-") &&
    !(next.expansion.careerPaths && (id.startsWith('expanded.career-path.') || id.startsWith('expanded.career-work.') || decision?.id === "expanded.millis-clinic" || id==='expanded.research.accept')) &&
    id !== "expanded.sword-mentor.enroll"
  )
    next.coins -= c.cost ?? 0;
  next.coins = clamp(next.coins + (c.coins ?? 0), 0, 1_000_000);
  for (const [k, v] of Object.entries(c.effects ?? {}))
    next.stats[k as keyof typeof next.stats] = clamp(
      next.stats[k as keyof typeof next.stats] +
        v *
          (k === "knowledge" && v > 0 ? talentMultiplier(next, "academic") : 1),
    );
  const magicGain =
    (c.magicXp ?? 0) *
    ((c.magicXp ?? 0) > 0 ? talentMultiplier(next, "magic") : 1);
  const swordGain =
    (c.swordXp ?? 0) *
    ((c.swordXp ?? 0) > 0 ? talentMultiplier(next, "sword") : 1);
  // Older saves reconstruct their school track from the pre-lesson XP total.
  if (tutoring && magicGain > 0 && !next.progression)
    next.progression = getProgression(next);
  next.training.magicXp += magicGain;
  const action = id.split(".")[2];
  if (
    id.startsWith("expanded.practice.") &&
    isSwordStyle(action) &&
    next.expansion.swords &&
    !next.expansion.swords.selected &&
    !next.expansion.swords.legacy
  )
    allocateSwordStyle(next, action);
  grantSwordXp(next, swordGain);
  if (!tutoring || magicGain > 0) syncLearning(next, magicGain);
  const tutoringOutcome = tutoring ? settleFamilyTutoring(life, next, id) : undefined;
  // The selected card above authorizes the action against the original pending state.
  let cause: string | null = null;
  if (decision?.id === "expanded.long-road-home") resolveRoadChoice(next, id);
  else if (decision?.id === "expanded.beastfolk-mentor") resolveMentorChoice(next, id);
  else if (decision?.id === "expanded.rikarisu-passage") resolveRikarisuChoice(next, id);
  else if (decision?.id === "expanded.hitogami-dream") resolveDreamChoice(next, id);
  else if (decision?.id === "expanded.orsted-ledger") resolveLedgerChoice(next, id);
  else if (decision?.id === ORSTED_WAGON_ID) resolveWagonChoice(next, id);
  else if (!tutoring) cause = applyExpandedChoice(next, id);
  if (!isDisplaced(next)) closeRoad(next, "left");
  if (next.expansion.swords) {
    next.expansion.swords.compatibilityDecision = null;
    next.expansion.swords.compatibilityStudy = null;
  }
  next.expansion.economy.peak = Math.max(
    next.expansion.economy.peak,
    next.coins,
  );
  entry(
    next,
    id.slice(9),
    c.label,
    cause ? `The danger ended this life: ${cause}.` : (tutoringOutcome?.[0] ?? c.outcome),
    "choice",
  );
  const educationText = decision?.localized?.choices[id];
  if (educationText)
    next.history[next.history.length - 1].message = {
      key: "expanded.education-choice",
      params: { title: educationText.label, text: tutoringOutcome?.[1] ?? educationText.outcome },
    };
  if (id === "expanded.discovery.assess" && !life.expansion.genetics.discovered && next.expansion.genetics.discovered) {
    const record = next.history[next.history.length - 1];
    record.text = "Laplace Factor confirmed. " + confirmedFactorText(next.expansion.genetics, "en");
    record.message = {key: "expanded.education-choice", params: {
      title: educationText?.label ?? "ขอรับการประเมิน", text: "ตรวจพบปัจจัยลาปลาซ " + confirmedFactorText(next.expansion.genetics, "th"),
    }};
  }
  const careerOutcome=houseSponsorshipChoiceOutcome(life,next,id,'en') ?? careerChoiceOutcome(life,next,id,'en');
  if(careerOutcome) {
    const record=next.history[next.history.length-1];
    record.text=careerOutcome;
    record.message={key:'expanded.career-choice',params:{titleTh:educationText?.label??c.label,textTh:houseSponsorshipChoiceOutcome(life,next,id,'th')??careerChoiceOutcome(life,next,id,'th')??careerOutcome}};
  }
  const socialMessage = socialChoiceMessage(life, next, id, c.label,
    decision?.localized?.choices[id]?.label ?? c.label);
  if (socialMessage) {
    const record = next.history[next.history.length - 1];
    record.text = socialChoiceOutcome(life, next, id, "en")!;
    record.message = socialMessage;
  }
  const politicalOutcome = crisisChoiceOutcome(next, id);
  if (politicalOutcome) {
    const record = next.history[next.history.length - 1];
    record.text = politicalOutcome.en;
    record.message = {
      key: "expanded.career-choice",
      params: {titleTh: educationText?.label ?? c.label, textTh: politicalOutcome.th},
    };
  }
  if (cause && !politicalOutcome)
    next.history[next.history.length - 1].message = {
      key: "expanded.fatal-choice",
      params: { cause },
    };
  if (cause || next.stats.health <= 0) {
    finishExpanded(next, cause ?? "illness");
    return next;
  }
  if (id.startsWith("expanded.memory."))
    next.expansion.queue.unshift(...applyHistoryYear(next));
  if (next.stats.health <= 0) {
    finishExpanded(next, "violence");
    return next;
  }
  if (!inCustody(next) && !isRuler(next)) queueReadySwordTrial(next);
  drain(next);
  return activateHouseState(activateSuccession(activateSocialState(activateCareerPaths(next))));
}
export function setFocusExpanded(
  life: ExpandedLife,
  focus: Focus,
): ExpandedLife {
  if (
    life.phase !== "alive" || inCustody(life) ||
    !Object.hasOwn(FOCUSES, focus) ||
    (focus === "work" && life.expansion.education.stage === "university") ||
    life.age < FOCUSES[focus].minAge
  )
    return life;
  if (
    focus === "sword" &&
    life.expansion.swords &&
    !life.expansion.swords.selected
  ) {
    if (life.pending || life.expansion.queue.length) return life;
    const n = structuredClone(life);
    n.pending = "expanded.sword-select";
    n.expansion.optionalActivity = n.pending;
    return n;
  }
  return { ...life, focus };
}
function year(life: ExpandedLife) {
  life.age++;
  if (life.seen["expanded.border-road"] === life.age - 1) {
    const choice = life.history.find(record =>
      record.kind === "choice" && record.message?.key.startsWith("expanded.border-road."));
    const action = choice?.message?.key.split(".")[2];
    if (action && roadAftermath[action])
      entry(life, "road-news." + action, "News from the border road", roadAftermath[action][0], "world");
  }
  Object.assign(life, activateHouseState(life));
  const education = life.expansion.education;
  const guildJob = education.guildJobYear === worldYear(life) &&
    education.stage === "university" && !isRuler(life);
  delete education.guildJobYear;
  const assignment = serviceAssignment(life);
  const serviceYear = debtServiceYear(life, worldYear(life), assignment);
  life.progress = 0;
  if (inCustody(life)) {
    applyEconomyYear(life, serviceYear, assignment);
    life.expansion.processedYear = worldYear(life);
    life.stats.health = clamp(life.stats.health - agingLoss(life));
    applyFamilyYear(life);
    const cause = checkSurvival(life, assignment);
    if (cause) return finishExpanded(life, cause);
    const history = applyHistoryYear(life);
    advanceCourtYear(life, assignment);
    advanceHouseYear(life, assignment);
    creditDebtServiceYear(life, serviceYear);
    settleCustodyRelease(life);
    life.expansion.queue = history;
    drain(life);
    return;
  }
  if (!guildJob) {
    const focus = FOCUSES[life.focus];
    for (const [k, v] of Object.entries(focus.effects))
      life.stats[k as keyof typeof life.stats] = clamp(
        life.stats[k as keyof typeof life.stats] +
          v *
            (k === "knowledge" && v > 0 ? talentMultiplier(life, "academic") : 1),
      );
    life.training.magicXp +=
      (focus.magic ?? 0) * trainingMultiplier(life, "magic");
    grantSwordXp(life, (focus.sword ?? 0) * trainingMultiplier(life, "sword"));
    syncLearning(life, (focus.magic ?? 0) * trainingMultiplier(life, "magic"));
  }
  const attendingFullTime = fullTimeTraining(life);
  const annualEconomy = applyEconomyYear(life, serviceYear, assignment, guildJob);
  if (guildJob) {
    entry(life, "guild-job-completed", "Guild job completed",
      `The guild paid ${STUDENT_GUILD_PAY} silver. Your university studies resume next year.`);
    life.history.at(-1)!.message = {
      key: "expanded.education-choice",
      params: { title: "ทำงานกิลด์เสร็จแล้ว", text: `กิลด์จ่ายค่าจ้าง ${STUDENT_GUILD_PAY} เหรียญเงิน คุณจะกลับไปเรียนในปีหน้า` },
    };
  }
  life.stats.health = clamp(life.stats.health - agingLoss(life));
  const governing = isRuler(life);
  if (!governing) applyTrainingYear(life);
  life.expansion.processedYear = worldYear(life);
  const cause = checkSurvival(life, assignment);
  if (cause) {
    finishExpanded(life, cause);
    return;
  }
  if (!governing) creditMentorStudy(life);
  if (!governing && !attendingFullTime && assignment === null) creditRikarisuWork(life);
  const attending = education.stage === "university";
  const studyYear = attending && !governing && !guildJob;
  if (!governing) applyEducationYear(life, guildJob);
  if (studyYear) recordStudyYear(life);
  const priorRole = life.expansion.career.role;
  if (!governing && (assignment === null || assignment === "creditor")) {
    applyCareerYear(life, attendingFullTime || attending, assignment);
    creditCareerWork(life, worldYear(life), {fullTime:attendingFullTime, university:attending}, assignment);
  }
  advanceHouseYear(life, assignment);
  applyFamilyYear(life);
  applyPoliticalYear(life);
  if (
    life.expansion.genetics.carrier &&
    life.age >= 8 &&
    (life.training.magicXp >= 60 || maxSwordXp(life) >= 60)
  )
    life.expansion.genetics.signs = true;
  const due: string[] = applyHistoryYear(life);
  advanceCourtYear(life, assignment);
  advanceGovernanceYear(life);
  if (attending && education.stage !== "university") {
    if (education.stage === "graduated") due.push("expanded.university-graduation");
    due.push("expanded.work");
  }
  if (
    priorRole !== "child" &&
    life.expansion.career.role === "child" &&
    !due.includes("expanded.work")
  )
    due.push("expanded.work");
  if (life.stats.health <= 0) {
    finishExpanded(life, "violence");
    return;
  }
  if (life.age === 3) due.push("expanded.reading");
  if (life.age === 5) due.push("expanded.practice");
  if (life.age === 8) due.push("expanded.assessment");
  if (life.age === 15) due.push("expanded.work", "expanded.university");
  const enrolledYear = !governing && education.stage === "university";
  if (enrolledYear && studyYear && education.probation) due.push("expanded.school-year");
  // Enrolled years previously occupied the annual event slot, suppressing its RNG draw.
  // Relief is additional to the usual annual roll in continuing conflicts.
  if (!enrolledYear && !due.some(id => id !== "expanded.border-road") && life.age - life.expansion.lastRandom >= 3) {
    const factionOfferChance = 0.30;
    const orstedLimit = factionEligible(life, "orsted") ? factionOfferChance : 0;
    const hitogamiLimit =
      orstedLimit + (factionEligible(life, "hitogami") ? factionOfferChance : 0);
    const roll = draw(life);
    if (roll < hitogamiLimit + 0.25) {
      const x = life.expansion;
      let pool =
        life.age < 8
          ? ["practice", "protection"]
          : life.age < 15
            ? ["practice", "opportunity", "protection"]
            : ["opportunity", "practice", "career", "family", "protection"];
      if (life.age >= 18) {
        pool.push("courtship");
        if (x.family.marriages.some((m) => m.end === null)) pool.push("child");
        if (x.standing.title) pool.push("defense");
        if (x.politics.faction) pool.push("assignment", "defect");
        if (x.education.stage === "graduated") pool.push("research");
        if (x.standing.reputation >= 70) pool.push("grant");
        if (x.genetics.signs && !x.genetics.discovered) pool.push("discovery");
      }
      if (life.age >= RACES[life.race].lifespan * 0.6) pool.push("retire");
      if (life.age >= 16 && !governing && !Object.hasOwn(life.seen, "expanded.flooded-crossing"))
        pool.push("flooded-crossing");
      const event = roll < orstedLimit
        ? "orsted"
        : roll < hitogamiLimit
          ? "hitogami"
          : pool[Math.floor(draw(life) * pool.length)];
      due.push(`expanded.${event}`);
      x.lastRandom = life.age;
    }
  }
  const completed = Object.entries(life.expansion.training?.records ?? {}).find(
    ([, r]) => r.completedYear === worldYear(life),
  );
  if (completed && life.expansion.training) {
    life.expansion.training.selection = {
      role: completed[0] as import("./career-access").OrdinaryRole,
      mode: life.expansion.training.mode,
    };
    due.push("expanded.training-placement");
  }
  if (life.expansion.social) repayDebtsYear(life, annualEconomy);
  else repayEducationYear(life, annualEconomy);
  creditDebtServiceYear(life, serviceYear);
  if (memoryAges.some(age => age === life.age)) due.push(`expanded.recall-${life.age}`);
  life.expansion.queue = due;
  if (!governing) queueReadySwordTrial(life);
  drain(life);
  if (!life.pending && !studyYear && !guildJob)
    entry(
      life,
      "year",
      "A year of small changes",
      "Another year brings practice, work and time with others.",
    );
}
export function advanceExpanded(
  life: ExpandedLife,
  mode: "year" | "decision" | "tick",
  delta = 1 / 12,
): ExpandedLife {
  if (life.phase !== "alive" || life.pending) return life;
  if (mode === "tick" && (!Number.isFinite(delta) || delta <= 0)) return life;
  const next = structuredClone(activateHouseState(activateSuccession(activateSocialState(activateCareerPaths(life)))));
  if (parentalResponsibilityDue(next)) {
    drain(next);
    return next;
  }
  if (mode === "tick") {
    if (!inCustody(next) && !isRuler(next)) creditSwordMentorship(next, Math.min(0.25, delta, 1 - next.progress));
    next.progress += Math.min(0.25, delta);
    if (next.progress >= 1 - 1e-9) {
      year(next);
      if (!isDisplaced(next)) closeRoad(next, "left");
    }
    else {
      if (!inCustody(next) && !isRuler(next)) queueReadySwordTrial(next);
      if (next.expansion.queue.length) drain(next);
    }
  } else
    for (let i = 0; i < (mode === "year" ? 1 : 12); i++) {
      if (!inCustody(next) && !isRuler(next)) creditSwordMentorship(next, 1 - next.progress);
      year(next);
      if (!isDisplaced(next)) closeRoad(next, "left");
      if (next.pending || next.phase !== "alive") break;
    }
  return next;
}
