import type { ExpandedLife } from "../types";
import { courtCard } from "./crown-service";

export const ORSTED_WAGON_ID = "expanded.orsted-wagon";
export const orstedWagonTitle = ["The missing wagon", "เกวียนที่หายไป"] as const;
const requiredTrust = 24;

export function wagonOpening(life: ExpandedLife) {
  const politics = life.expansion.politics;
  if (
    life.phase !== "alive" || life.age < 18 || politics.faction !== "orsted" ||
    (politics.orstedLedger !== "full" && politics.orstedLedger !== "protected") ||
    politics.orstedWagon !== undefined
  ) return { kind: "irrelevant" } as const;
  if (politics.trust < requiredTrust)
    return { kind: "orsted-wagon-trust", current: politics.trust, required: requiredTrust } as const;
  return { kind: "available" } as const;
}

const choices = [
  {
    action: "deliver",
    label: ["Deliver the medicine", "นำยาไปส่ง"],
    description: [
      "Ask the driver to take the medicine straight to the settlement clinic. The person who diverted it may go unidentified.",
      "ขอให้คนขับนำยาไปส่งที่สถานรักษาของชุมชนทันที คุณอาจไม่ได้รู้ว่าใครสั่งเปลี่ยนเส้นทาง",
    ],
    outcome: [
      "The driver agreed to finish the original delivery. The clinic received the medicine before nightfall. You never learned who had diverted the wagon.",
      "คนขับตกลงไปส่งของตามกำหนดเดิม สถานรักษาได้รับยาก่อนค่ำ แต่คุณไม่ได้รู้ว่าใครสั่งเปลี่ยนเส้นทางเกวียน",
    ],
  },
  {
    action: "tail",
    label: ["Tail the wagon", "ตามเกวียนไป"],
    description: [
      "Let the wagon continue so you can find who diverted it. The clinic will miss tonight’s delivery.",
      "ปล่อยให้เกวียนเดินทางต่อเพื่อสืบว่าใครสั่งเปลี่ยนเส้นทาง สถานรักษาจะไม่ได้รับยาในคืนนี้",
    ],
    outcome: [
      "The wagon led you to a storehouse. You learned which buyer had ordered the diversion and sent their name to Orsted. The clinic went without its delivery that night.",
      "เกวียนพาคุณไปถึงโกดัง คุณรู้แล้วว่าพ่อค้าคนใดสั่งเปลี่ยนเส้นทางและส่งชื่อให้ออร์สเตด คืนนั้นสถานรักษายังไม่ได้รับยา",
    ],
  },
  {
    action: "later",
    label: ["Decide later", "ค่อยตัดสินใจ"],
    description: ["Leave the assignment open for later.", "เก็บภารกิจนี้ไว้ตัดสินใจภายหลัง"],
    outcome: ["You left the assignment open.", "คุณยังไม่ได้ตัดสินใจว่าจะทำอย่างไรกับเกวียน"],
  },
] as const;

export function wagonDecision(life: ExpandedLife) {
  if (life.pending !== ORSTED_WAGON_ID || life.expansion.optionalActivity !== ORSTED_WAGON_ID ||
      wagonOpening(life).kind !== "available") return null;

  const lead = life.expansion.politics.orstedLedger === "protected" ? [
    "You kept the clerk’s name out of your report. They agree to meet you again and show you where the missing wagon will pass.",
    "คุณปิดชื่อเสมียนไว้ในรายงาน เสมียนจึงยอมมาพบคุณอีกครั้งและบอกว่าเกวียนที่หายไปจะผ่านที่ไหน",
  ] : [
    "You included the clerk’s signature in your report. The clerk asks to stay out of the follow-up, and Orsted’s courier brings you the wagon’s route instead.",
    "คุณแนบลายเซ็นของเสมียนไว้ในรายงาน เสมียนขอไม่ร่วมสืบต่อ ผู้ส่งสารของออร์สเตดจึงนำเส้นทางเกวียนมาให้คุณแทน",
  ];
  const card = courtCard(ORSTED_WAGON_ID, orstedWagonTitle, [
    `${lead[0]} The wagon is carrying medicine that a settlement clinic expects before nightfall.`,
    `${lead[1]} บนเกวียนมียาที่สถานรักษาของชุมชนกำลังรอให้มาถึงก่อนค่ำ`,
  ]);
  for (const { action, label, description, outcome } of choices) {
    const id = `${card.id}.${action}`;
    card.choices.push({ id, label: label[0], description: description[0], outcome: outcome[0] });
    card.localized!.choices[id] = { label: label[1], description: description[1], outcome: outcome[1] };
  }
  return card;
}

export function resolveWagonChoice(life: ExpandedLife, choice: string) {
  if (wagonOpening(life).kind !== "available") return;
  if (choice === `${ORSTED_WAGON_ID}.deliver`) life.expansion.politics.orstedWagon = "delivered";
  if (choice === `${ORSTED_WAGON_ID}.tail`) life.expansion.politics.orstedWagon = "tailed";
}
