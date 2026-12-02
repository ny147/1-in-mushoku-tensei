import { effectNumber } from "../../i18n/effect-text";
import { translate } from "../../i18n/messages";
import { getProgression, MAGIC_SCHOOLS } from "../progression";
import type { ExpandedLife } from "../types";
import { courtCard, courtOption } from "./crown-service";
import { worldYear } from "./facts";

export const FAMILY_TUTORING_ID = "expanded.family-tutoring";
export const familyTutoringTitle = ["Family tutoring", "เรียนพิเศษด้วยทุนครอบครัว"] as const;
export const FAMILY_TUTORING_MIN_AGE = 8;
export const FAMILY_TUTORING_MAX_AGE = 14;
const fee = 24;

export function familyTutoringAvailable(life: ExpandedLife) {
  return life.phase === "alive" && life.age >= FAMILY_TUTORING_MIN_AGE &&
    life.age <= FAMILY_TUTORING_MAX_AGE && life.expansion.education.tutoringYear === undefined;
}

export function familyTutoringDecision(life: ExpandedLife) {
  if (life.pending !== FAMILY_TUTORING_ID || life.expansion.optionalActivity !== FAMILY_TUTORING_ID ||
    !familyTutoringAvailable(life)) return null;

  const balance = life.expansion.economy.familyFunds;
  const affordable = balance >= fee;
  const remaining = affordable
    ? [`${balance - fee} silver would remain after the lesson.`, `หลังเรียนจะเหลือ ${balance - fee} เหรียญเงิน`]
    : ["There is too little in the fund to book a lesson.", "เงินในกองทุนไม่พอจ่ายค่าเรียน"];
  const card = courtCard(FAMILY_TUTORING_ID, familyTutoringTitle, [
    `A local tutor offers a single lesson. It costs ${fee} silver, paid entirely from family education funds. The fund has ${balance} silver. ${remaining[0]}`,
    `ครูในชุมชนเสนอให้เรียนพิเศษหนึ่งครั้ง ค่าเรียน ${fee} เหรียญเงินจ่ายจากทุนการศึกษาของครอบครัวทั้งหมด ตอนนี้มีทุน ${balance} เหรียญเงิน ${remaining[1]}`,
  ]);
  const school = MAGIC_SCHOOLS[getProgression(life).specialization].name;
  courtOption(card, "reading", ["Reading lesson", "เรียนการอ่าน"],
    ["Read a passage with the tutor and discuss what it means.", "อ่านบทเรียนกับครูแล้วคุยกันถึงความหมาย"], !affordable);
  card.choices[0].effects = { knowledge: 4 };
  courtOption(card, "magic", ["Magic lesson", "เรียนเวทมนตร์"],
    [`Practice with a tutor in your current school, ${school}.`,
      `ฝึกกับครูในสายเวทที่คุณกำลังเรียน คือ${translate("th", school)}`], !affordable);
  card.choices[1].magicXp = 8;
  courtOption(card, "later", ["Not now", "ไว้ก่อน"],
    ["You can return while eligible. No charge.", "กลับมาได้เมื่อยังอยู่ในเกณฑ์ โดยไม่เสียค่าใช้จ่าย"]);
  return card;
}

// The engine has already authorized the choice and applied normal learning rules.
export function settleFamilyTutoring(before: ExpandedLife, after: ExpandedLife, choiceId: string) {
  if (choiceId === FAMILY_TUTORING_ID + ".later") return undefined;
  after.expansion.economy.familyFunds -= fee;
  after.expansion.education.tutoringYear = worldYear(after);
  if (choiceId === FAMILY_TUTORING_ID + ".reading") {
    const gain = effectNumber(after.stats.knowledge - before.stats.knowledge);
    return [
      `You worked through a passage with the tutor. Knowledge +${gain}.`,
      `คุณอ่านบทเรียนกับครูจนเข้าใจ ความรู้ +${gain}`,
    ] as const;
  }
  const gain = effectNumber(after.training.magicXp - before.training.magicXp);
  const school = MAGIC_SCHOOLS[getProgression(after).specialization].name;
  return [
    `You practiced ${school.toLowerCase()} with the tutor. Magic XP +${gain}.`,
    `คุณฝึก${translate("th", school)}กับครู ประสบการณ์เวทมนตร์ +${gain}`,
  ] as const;
}
