import { ROAD_REPUTATION } from "./balance";
import { trainingDecision, applyTrainingChoice } from "./training-events";
import { universityDecision } from "./university-events";
import { socialDecision, applySocialChoice } from "./social-events";
import { crisisDecision, applyCrisisChoice } from "./succession-events";
import { restrictionDecision, restrictDestinations, applyRestrictionChoice } from "./succession-restrictions";
import { courtDecision, applyCourtChoice, courtCard, courtOption } from "./crown-service";
import { governanceDecision, applyGovernanceChoice } from "./governance";
import { houseServiceDecision, applyHouseServiceChoice, consumesWorkThisYear } from "./house-service";
import { royalMarriageDecision, applyRoyalMarriageChoice } from "./royal-marriage";
import { careerProject, applyCareerProject } from './career-work';
import { careerDecision, applyCareerChoice } from './career-events';
import {
  swordDecision,
  applySwordChoice,
  swordApproach,
  applySwordApproach,
} from "./sword-events";
import {
  selectedSwordTrack,
  syncSwordCompatibility,
  isSwordStyle,
} from "./sword-state";
import { isOrdinaryRole, millisTraineeshipRequired, ordinaryEntry } from "./career-access";
import type { Choice, Decision, ExpandedLife, RegionId } from "../types";
import {
  EXPANDED_COPY,
  expandedLabel,
  describeCareerRequirements,
} from "../../i18n/expanded";
import { OCCUPATIONS } from "./balance";
import {
  educationRequirements,
  assessTalent,
  bookGuildJob,
  enrollUniversity,
  withdrawUniversity,
  moveByOrdinaryTravel,
  travelCost,
} from "./education";
import {
  appoint,
  careerRequirements,
  promotionReady,
  promote,
  nobleFamilyFunds,
} from "./careers";
import {
  allegianceAllows,
  qualifiesForFactionOffer,
  acceptFaction,
  refuseFaction,
  defect,
  titleEligible,
  contestTitle,
  recordTitle,
} from "./politics";
import {
  introducePartner,
  marriageAllowed,
  marry,
  addChild,
  addSocialTie,
  divorce,
} from "./family";
import { canAssessObservedSign, discoverGenetics } from "./genetics";
import { worldYear, fact } from "./facts";
import { draw, clamp } from "./random";
import { REGIONS } from "../world";
import { historicalRecord, canServeHistory, serviceRecord } from "./history";
import { recordNobleAssociation } from "./social-state";
import { serviceAssignment } from "./service-priority";
import { dreamDecision } from "./dream-warning";
import { roadDecision } from "./long-road-home";
import { mentorDecision } from "./beastfolk-mentor";
import { rikarisuPassageDecision } from "./rikarisu-passage";
import { ledgerDecision } from "./orsted-ledger";
import { ORSTED_WAGON_ID, wagonDecision } from "./orsted-wagon";
import { FAMILY_TUTORING_ID, familyTutoringDecision } from "./family-tutoring";
import { memoryDecision } from "./memories";
import { magicNeedsUniversity } from "./magic-rank";
import { getProgression, syncSpells } from "../progression";

export const MANUAL = new Set([
  "orsted",
  "hitogami",
  "marriage",
  "service",
  "challenge",
  "defect",
  "defense",
  "assignment",
  "school-year",
  "border-road",
  "flooded-crossing",
]);
export function getExpandedDecision(life: ExpandedLife): Decision | null {
  const decision = getExpandedDecisionSnapshot(life);
  if (!decision) return null;
  const key = decision.id.slice(9);
  if (key === "instruction" && life.training.magicCap < 6 &&
      magicNeedsUniversity(life, life.training.magicCap + 1)) {
    return {
      ...decision,
      choices: decision.choices.map((choice) => choice.id === "expanded.instruction.magic"
        ? { ...choice, disabled: true, description: expandedLabel("king-magic-study"),
          requirements: [{ id: "king-magic-study", current: 0, required: 1, met: false }] }
        : choice),
    };
  }
  if ((key !== "orsted" && key !== "hitogami") || allegianceAllows(life, key))
    return restrictDestinations(life, decision);
  // A rival offer saved under earlier rules can still be dismissed.
  return {
    ...decision,
    choices: decision.choices.map((choice) =>
      choice.id === `${decision.id}.accept` ? { ...choice, disabled: true } : choice,
    ),
  };
}

// Sword migration stores and validates the original decision payload.
export function getExpandedDecisionSnapshot(life: ExpandedLife): Decision | null {
  if (!life.pending || life.phase !== "alive") return null;
  if (life.pending === "expanded.discovery" && life.expansion.optionalActivity === life.pending) {
    if (!canAssessObservedSign(life)) return null;
    const card = courtCard(life.pending, ["A sign during practice", "สัญญาณระหว่างฝึก"],
      ["Your mentor sets down the practice rod. “I noticed something unusual while you trained. May I take a closer look?” The assessment is free.",
       "ครูวางไม้ฝึกลง “ตอนเจ้าฝึก ข้าสังเกตเห็นอะไรแปลกไป ขอข้าตรวจดูสักหน่อยได้ไหม” การตรวจครั้งนี้ไม่มีค่าใช้จ่าย"]);
    courtOption(card, "assess", ["Accept the assessment", "ยินยอมรับการตรวจ"],
      ["Ask the mentor to explain the sign.", "ให้ครูตรวจและอธิบายสัญญาณที่พบ"]);
    courtOption(card, "later", ["Keep it private", "เก็บเรื่องนี้ไว้ก่อน"],
      ["You leave the sign unexplored. You can ask your mentor again.", "คุณยังไม่ตรวจสัญญาณนี้ และกลับมาถามครูได้ภายหลัง"]);
    return card;
  }
  if (life.pending === "expanded.long-road-home") return roadDecision(life);
  if (life.pending === "expanded.beastfolk-mentor") return mentorDecision(life);
  if (life.pending === "expanded.rikarisu-passage") return rikarisuPassageDecision(life);
  if (life.pending === "expanded.hitogami-dream") return dreamDecision(life);
  if (life.pending === "expanded.orsted-ledger") return ledgerDecision(life);
  if (life.pending === ORSTED_WAGON_ID) return wagonDecision(life);
  if (life.pending === FAMILY_TUTORING_ID) return familyTutoringDecision(life);
  if (life.pending.startsWith("expanded.recall-")) return memoryDecision(life);
  if (life.expansion.house) {
    const house = houseServiceDecision(life) ?? royalMarriageDecision(life);
    if (house) return house;
  }
  if (life.expansion.succession) {
    const political = restrictionDecision(life) ?? crisisDecision(life) ?? courtDecision(life) ?? governanceDecision(life);
    if (political) return political;
  }
  const social = socialDecision(life);
  if (social) return social;
  if (careerDecisionDeferred(life, life.pending)) {
    const decision = courtCard(life.pending, ["Work and training deferred", "พักงานและการฝึกชั่วคราว"],
      ["House service takes the place of ordinary work this year.", "งานรับใช้สกุลแทนงานประจำในปีนี้"]);
    courtOption(decision, "later", ["Close this opportunity", "ปิดโอกาสนี้"],
      ["Return to your chronicle.", "กลับไปยังบันทึกชีวิต"]);
    return decision;
  }
  const saved = life.expansion.swords?.compatibilityDecision;
  if (saved?.id === life.pending) {
    if (["expanded.service", "expanded.assignment"].includes(saved.id) && serviceAssignment(life))
      return { ...saved, choices: saved.choices.map(c => c.id.endsWith(".later") ? c : { ...c, disabled: true }) };
    if (saved.id === "expanded.career") {
      return { ...saved, choices: saved.choices.map((choice) => {
        const role = choice.id.split(".job-")[1];
        if (!role || !millisTraineeshipRequired(life, role) ||
            choice.requirements?.some((item) => item.id === "millis-traineeship")) return choice;
        const requirements = [...(choice.requirements ?? []),
          { id: "millis-traineeship", current: 0, required: 1, met: false }];
        return { ...choice, requirements, vacancy: true, disabled: true,
          description: describeCareerRequirements(requirements, true, "en") };
      }) };
    }
    return saved;
  }
  const career=careerDecision(life);
  if(career)return career;
  const sword = swordDecision(life);
  if (sword) return sword;
  const education = universityDecision(life) ?? trainingDecision(life);
  if (education) return education;
  const key = life.pending.slice(9);
  const copy = EXPANDED_COPY[key];
  if (!copy) return null;
  const x = life.expansion,
    y = worldYear(life);
  if ((key === "orsted" || key === "hitogami") && !qualifiesForFactionOffer(life, key))
    return null;
  if (
    [
      "border-road",
      "marriage",
      "courtship",
      "child",
      "service",
      "challenge",
      "defect",
      "assignment",
      "defense",
    ].includes(key) &&
    life.age < 18
  )
    return null;
  if (
    key === "university" &&
    (life.age < 15 || ["university", "graduated"].includes(x.education.stage))
  )
    return null;
  if (key === "school-year" && x.education.stage !== "university") return null;
  if (key === "assignment" && !x.politics.faction) return null;
  if (key === "service" && !serviceRecord(life)) return null;
  if (key === "defect" && !x.politics.faction) return null;
  if (key === "defense" && x.standing.title === null) return null;
  if (
    ["career", "work", "retire", "grant", "research"].includes(key) &&
    life.age < 15
  )
    return null;
  const option = (action: string, extra: Partial<Choice> = {}): Choice => {
    const c = copy.choices[action];
    return {
      id: `expanded.${key}.${action}`,
      label: c?.[0] ?? action,
      description: copy.descriptions?.[action]?.[0] ?? c?.[2] ?? "Your qualifications and the stated cost apply.",
      outcome: c?.[2] ?? "The result is recorded in your life details.",
      ...extra,
    };
  };
  let choices = Object.keys(copy.choices).map((action) => option(action));
  switch (key) {
    case "border-road":
      choices = [
        option("donate", { cost: 2 }),
        option("shelter", { cost: 8, effects: { bonds: 5 } }),
        option("organize", { effects: { bonds: 4 } }),
        option("abstain"),
      ];
      break;
    case "flooded-crossing": {
      const { earth, healing } = getProgression(life).magic;
      choices = [
        option("stone-wall", { disabled: !earth.spells.includes("stone-wall"), effects: { bonds: 4 } }),
        option("healing-touch", { disabled: !healing.spells.includes("healing-touch"), effects: { bonds: 4 } }),
        option("detour", { effects: { bonds: 2 } }),
      ];
      break;
    }
    case "memory":
      choices = [
        option("observe", { effects: { knowledge: 3, bonds: 2 } }),
        option("practice", { magicXp: 8 }),
      ];
      break;
    case "reading":
      choices = [
        option("learn", { effects: { knowledge: 8 } }),
        option("home", { effects: { bonds: 4 } }),
      ];
      break;
    case "practice":
      choices = [
        option("magic", { magicXp: 12 }),
        option("sword", { swordXp: 12 }),
      ];
      break;
    case "work":
      choices = [
        option("farmer", {
          disabled: careerRequirements(life, "farmer").some((r) => !r.met),
        }),
        option("laborer"),
        option("career"),
        option("later"),
      ];
      break;
    case "family":
      choices = choices.map((c) => ({
        ...c,
        disabled: c.id.endsWith(".separate")
          ? !x.family.marriages.some((m) => m.end === null)
          : (c.id.endsWith(".friend") || c.id.endsWith(".rival")) &&
            x.family.friends.length >= 32,
      }));
      break;
    case "university":
      choices = [
        option("enroll", {
          disabled: educationRequirements(life).some((r) => !r.met),
        }),
        option("later"),
      ];
      break;
    case "instruction":
      choices = [
        option("magic", {
          cost: 8,
          disabled:
            life.training.magicXp < 60 * life.training.magicCap ||
            life.training.magicCap >= 6,
        }),
        option("sword", {
          ...(x.swords
            ? {
                label: "Review sword mentorship",
                description:
                  "Review regional teachers, requirements and one-time fees.",
                outcome: "You review a sword mentor offer without paying yet.",
              }
            : {}),
          cost: x.swords ? 0 : 8,
          disabled:
            !x.swords &&
            (life.training.swordXp < 60 * life.training.swordCap ||
              life.training.swordCap >= 6 ||
              (x.genetics.auraImpaired && life.training.swordCap >= 2)),
        }),
        option("later"),
      ];
      break;
    case "aid":
      choices = [option("accept", { cost: 8 }), option("later")];
      break;
    case "career": {
      choices = OCCUPATIONS.filter(
        (role) =>
          !["child", "student", "retired"].includes(role) &&
          role !== x.career.role,
      ).map((role) =>
        option(`job-${role}`, {
          label: expandedLabel(role),
          cost:
            role === "merchant"
              ? ordinaryEntry("merchant").starterFee
              : role === "adventurer"
                ? ordinaryEntry("adventurer").starterFee
                : role === "knight"
                  ? Math.max(0, 120 - nobleFamilyFunds(life))
                  : 0,
          disabled:
            careerRequirements(life, role).some((r) => !r.met) ||
            !appointmentAvailable(life, role),
          requirements: careerRequirements(life, role),
          vacancy: appointmentAvailable(life, role),
          description: describeCareerRequirements(
            careerRequirements(life, role),
            appointmentAvailable(life, role),
            "en",
          ),
        }),
      );
      choices.unshift(option("promote", { disabled: !promotionReady(life) }));
      choices.push(option("later"));
      break;
    }
    case "travel":
      choices = (Object.keys(REGIONS) as RegionId[])
        .filter((r) => r !== life.region)
        .map((region) =>
          option(`move-${region}`, {
            label: REGIONS[region].name,
            cost: travelCost(life),
          }),
        );
      choices.push(option("later"));
      break;
    case "marriage":
      choices = x.family.people
        .filter(
          (p) => p.role === "spouse" && p.partner === null && p.died === null,
        )
        .map((p) =>
          option(`marry-${p.id}`, {
            label: p.name,
            disabled: !marriageAllowed(life, p.id),
          }),
        );
      if (!choices.length) return null;
      choices.push(option("later"));
      break;
    case "child":
      choices = [
        option("accept", {
          disabled:
            x.family.directBorn >= 12 ||
            !x.family.marriages.some((m) => m.end === null),
        }),
        option("later"),
      ];
      break;
    case "challenge":
      choices = ([5, 6, 7] as const).map((rank) =>
        option(`rank-${rank}`, {
          label: `Position ${rank}`,
          risk: 1,
          disabled: !titleEligible(life, rank),
        }),
      );
      choices.push(option("later"));
      break;
    case "service":
      choices = [option("accept", { risk: 0.1 }), option("later")];
      break;
    case "assignment":
      choices = [option("accept", { risk: 0.05 }), option("later")];
      break;
    case "research":
      choices = [
        option("accept", {
          disabled:
            x.education.stage !== "graduated" ||
            life.training.magicXp < 500 ||
            x.education.research >= 64,
          ...(x.careerPaths?{disabled:!careerProject(life,'research') || life.coins<8}:{}),
        }),
        option("later"),
      ];
      break;
    case "grant":
      choices = [
        option("accept", {
          disabled:
            x.standing.reputation < 70 ||
            x.standing.feats.length < 5 ||
            x.standing.status === "noble",
        }),
        option("later"),
      ];
      break;
    case "opportunity":
      choices = choices.map((c) => ({
        ...c,
        disabled: life.age < 18 && c.id.endsWith(".courtship"),
      }));
      break;
  }
  // No decisions remain actionable after the protagonist's death or invalidation.
  if (key === "service" || key === "assignment") {
    const a = swordApproach(life, key);
    if (a)
      choices.push(
        option(a.style, {
          label: a.en,
          description: `${a.en}. Advanced ${a.style}; ${a.reward} silver on success; ${a.risk * 100}% immediate fatal risk.`,
          outcome: "The actual outcome of your chosen approach is recorded.",
          risk: a.risk,
        }),
      );
  }
  if (life.age < 18)
    choices = choices.filter((c) => !c.id.endsWith(".service"));
  if ((key === "service" || key === "assignment") && serviceAssignment(life, y))
    choices = choices.map(c => c.id.endsWith(".later") ? c : { ...c, disabled: true });
  if (["succession", "conflict"].includes(key) && !canServeHistory(life, key))
    choices = choices.filter((c) => !c.id.endsWith(".service"));
  if (y < x.birthYear) return null;
  const approach =
    key === "service" || key === "assignment" ? swordApproach(life, key) : null;
  const localized = approach
    ? {
        title: copy.title[1],
        text: copy.text[1],
        choices: Object.fromEntries(
          choices.map((c) => {
            const action = c.id.split(".")[2],
              old = copy.choices[action];
            return [
              c.id,
              old
                ? { label: old[1], description: old[3], outcome: old[3] }
                : {
                    label: approach.th,
                    description: `${approach.th} ต้องใช้รูปแบบดาบที่เลือกขั้นสูงขึ้นไป ได้ ${approach.reward} เหรียญเมื่อสำเร็จ เสี่ยงเสียชีวิตทันที ${approach.risk * 100}%`,
                    outcome: "บันทึกผลจริงของวิธีที่คุณเลือกแล้ว",
                  },
            ];
          }),
        ),
      }
    : undefined;
  return {
    id: life.pending,
    localized,
    kind: "Life",
    title: copy.title[0],
    text: copy.text[0],
    choices,
    requiresManual:
      MANUAL.has(key) ||
      x.optionalActivity === life.pending ||
      (key === "family" && x.family.marriages.some((m) => m.end === null)),
  };
}
export function appointmentAvailable(life: ExpandedLife, role: string) {
  if (isOrdinaryRole(role)) return true;
  const stream = {
    rng:
      (life.expansion.worldSeed ^
        Math.imul(worldYear(life), 2654435761) ^
        role
          .split("")
          .reduce(
            (h, c) => Math.imul(h ^ c.charCodeAt(0), 16777619) >>> 0,
            2166136261,
          )) >>>
      0,
  };
  return draw(stream) < (role === "professor" ? 0.02 : 0.1);
}
const workDecisions = new Set(["expanded.work", "expanded.career", "expanded.career-path",
  "expanded.career-work", "expanded.millis-clinic", "expanded.training", "expanded.training-quote", "expanded.training-placement"]);
function careerDecisionDeferred(life: ExpandedLife, id: string): boolean {
  return workDecisions.has(id) && consumesWorkThisYear(life);
}

export function applyExpandedChoice(
  life: ExpandedLife,
  id: string,
): string | null {
  if (careerDecisionDeferred(life, id.slice(0, id.lastIndexOf(".")))) return null;
  if (life.expansion.house && (id.startsWith("expanded.house-") || id.startsWith("expanded.royal-marriage."))) {
    const decisionId = id.slice(0, id.lastIndexOf("."));
    const previous = life.pending;
    life.pending = decisionId;
    try {
      applyHouseServiceChoice(life, id) || applyRoyalMarriageChoice(life, id);
    } finally {
      life.pending = previous;
    }
    return null;
  }
  if (life.expansion.succession) {
    if (applyRestrictionChoice(life, id)) return null;
    if (id.startsWith("expanded.asura-")) return applyCrisisChoice(life, id);
    if (id.startsWith("expanded.crown-") || id.startsWith("expanded.govern-")) {
      const previous = life.pending;
      life.pending = id.slice(0, id.lastIndexOf("."));
      try {
        applyCourtChoice(life, id) || applyGovernanceChoice(life, id);
      } finally {
        life.pending = previous;
      }
      return null;
    }
  }
  if (applySocialChoice(life, id)) return null;
  if(applyCareerChoice(life,id))return null;
  if (applySwordChoice(life, id)) return null;
  if (applyTrainingChoice(life, id)) return null;
  const [, key, action] = id.split("."),
    x = life.expansion,
    y = worldYear(life);
  if ((key === "service" || key === "assignment") && action !== "later" && serviceAssignment(life, y)) return null;
  if ((key === "service" || key === "assignment") && isSwordStyle(action))
    return applySwordApproach(life, key, action);
  const queue = (event: string) => {
    if (!x.queue.includes(`expanded.${event}`))
      x.queue.unshift(`expanded.${event}`);
  };
  if (key === "border-road") {
    x.standing.reputation = clamp(x.standing.reputation + (ROAD_REPUTATION[action] ?? 0));
    return null;
  }
  if (key === "opportunity" && action !== "later") queue(action);
  if (key === "work" && action === "career") {
    queue("career");
    x.optionalActivity = "expanded.career";
  }
  if (key === "reading" && action === "learn") x.education.stage = "basic";
  if (key === "assessment" && action === "take") assessTalent(life);
  if (key === "university" && action === "enroll") enrollUniversity(life);
  if (key === "guild-jobs" && action === "accept") bookGuildJob(life);
  if (key === "school-year" && action === "withdraw") {
    withdrawUniversity(life);
    queue("work");
  }
  if (key === "school-year" && action === "study") life.focus = "study";
  if (key === "work" && ["farmer", "laborer"].includes(action))
    appoint(life, action as "farmer" | "laborer");
  if (key === "career" && action === "promote") promote(life);
  if (key === "career" && action.startsWith("job-"))
    appoint(
      life,
      action.slice(4) as typeof x.career.role,
      x.swords?.compatibilityDecision?.id === "expanded.career" &&
        x.swords.compatibilityStudy
        ? { school: x.swords.compatibilityStudy }
        : undefined,
    );
  if (key === "instruction" && action === "magic" && life.training.magicCap < 6 &&
      !magicNeedsUniversity(life, life.training.magicCap + 1)) {
    life.training.magicCap++;
    syncSpells(life);
  }
  if (key === "instruction" && action === "sword") {
    if (!x.swords) life.training.swordCap++;
    else if (x.swords.compatibilityDecision?.id === "expanded.instruction") {
      const t = selectedSwordTrack(life) ?? x.swords.legacy;
      if (t)
        t.cap = Math.max(
          t.cap,
          Math.min(6, life.training.swordCap + 1),
        ) as import("./sword-state").SwordRank;
      syncSwordCompatibility(life);
    } else queue("sword-mentor");
  }
  if (key === "protection" && action === "accept") {
    x.economy.protectionUntil = Math.max(x.economy.protectionUntil, y + 3);
    life.focus = "bonds";
    fact(life, "need", "protected");
  }
  if (key === "aid" && action === "accept") {
    x.economy.aidUntil = y + 2;
    fact(life, "need", "household-aid");
  }
  if (key === "travel" && action.startsWith("move-")) {
    moveByOrdinaryTravel(life, action.slice(5) as RegionId);
  }
  if (
    ["calamity", "succession", "conflict"].includes(key) &&
    action === "aid"
  ) {
    x.standing.reputation = clamp(x.standing.reputation + 5);
    x.standing.trust = clamp(x.standing.trust + 5);
    const record = historicalRecord(life, key);
    if (record) record.exposure = "support";
    fact(life, "history", "relief", key);
  }
  if (
    ["succession", "conflict"].includes(key) &&
    action === "service" &&
    canServeHistory(life, key)
  ) {
    const h = historicalRecord(life, key)!;
    x.serviceContext = {
      year: h.year,
      code: h.code,
      region: h.region!,
      locality: h.locality!,
    };
    queue("service");
  }
  if (key === "conflict" && action === "neutral")
    x.economy.protectionUntil = y + 1;
  if ((key === "orsted" || key === "hitogami") && action === "accept")
    acceptFaction(life, key);
  if ((key === "orsted" || key === "hitogami") && action === "refuse")
    refuseFaction(life, key);
  if (key === "defect" && action === "accept") {
    defect(life);
    addSocialTie(life, "enemy");
  }
  if ((key === "service" || key === "assignment") && action === "accept") {
    if (draw(life) < (key === "service" ? 0.1 : 0.05)) {
      life.stats.health = 0;
      return key;
    }
    life.coins += key === "service" ? 30 : 20;
    x.standing.service++;
    x.standing.reputation = clamp(x.standing.reputation + 8);
    if (key === "assignment") {
      x.politics.obligations = Math.max(0, x.politics.obligations - 3);
      x.politics.trust = clamp(x.politics.trust + 10);
    }
    const feat = `${key}-${life.region}`;
    if (!x.standing.feats.includes(feat) && x.standing.feats.length < 64)
      x.standing.feats.push(feat);
    const h = key === "service" ? serviceRecord(life) : undefined;
    if (h && key === "service") h.exposure = "participant";
    if (key === "service") x.serviceContext = null;
    fact(life, "achievement", key, feat);
  }
  if (key === "challenge" && action.startsWith("rank-")) {
    contestTitle(life, Number(action.slice(5)) as 5 | 6 | 7);
    if (life.stats.health <= 0) return "duel";
  }
  if (key === "defense" && action === "accept" && x.standing.title) {
    contestTitle(life, x.standing.title);
    if (life.stats.health <= 0) return "duel";
  }
  if (key === "defense" && action === "yield" && x.standing.title) {
    recordTitle(life, x.standing.title, false);
    x.standing.title = null;
  }
  if (key === "courtship" && action === "meet") {
    introducePartner(life);
    queue("marriage");
  }
  if (key === "marriage" && action.startsWith("marry-"))
    marry(life, action.slice(6));
  if (key === "child" && action === "accept") addChild(life);
  if (key === "family" && action === "care") life.focus = "bonds";
  if (key === "family" && action === "separate") {
    const m = x.family.marriages.find((m) => m.end === null);
    if (m) divorce(life, m.person);
  }
  if (key === "family" && (action === "friend" || action === "rival"))
    addSocialTie(life, action);
  if (key === "discovery" && action === "assess") discoverGenetics(life);
  if (key === "grant" && action === "accept") {
    x.standing.status = "noble";
    x.origin.patron = true;
    fact(life, "achievement", "noble-grant");
    if (x.social) recordNobleAssociation(life);
  }
  if (key === "retire" && action === "accept") appoint(life, "retired");
  if (key === "research" && action === "accept") {
    if(x.careerPaths) {applyCareerProject(life,'research');return null;}
    x.education.research++;
    x.standing.reputation = clamp(x.standing.reputation + 10);
    const feat = `research-${x.study}`;
    if (!x.standing.feats.includes(feat)) x.standing.feats.push(feat);
    fact(life, "education", "research", x.study);
  }
  return null;
}
