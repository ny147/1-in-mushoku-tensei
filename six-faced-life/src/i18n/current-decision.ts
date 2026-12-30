import { grantRequirements } from "../game/expanded/grant";
import {
  currentRequirementText,
  isMonetaryRequirement,
} from "./current-requirements";
import { worldYear } from "../game/expanded/facts";
import { expandedLabel } from "./expanded";
import type { Decision, Language, Life } from "../game/types";
import { decisionText } from "./story";
import { moneyText } from "./money";
import { courseDescription, fundingDescription, ew } from "./education";
import { quoteTraining, type TrainingQuote } from "../game/expanded/training";
import type { EducationQuote } from "../game/expanded/education-finance";
import { universityQuote } from "../game/expanded/education";
import { isOrdinaryRole } from "../game/expanded/career-access";
import { quoteSwordMentor } from "../game/expanded/sword-mentors";
import { swordApproach } from "../game/expanded/sword-events";
import { isSwordStyle } from "../game/expanded/sword-state";
import { socialEffects } from "./social";
import { swordMentorText } from "./sword";

function funding(q: EducationQuote, language: Language, short: boolean): string {
  const th = language === "th",
    m = (n: number) => moneyText(n, language);
  if (short && q.total === 0) return th ? "ค่าใช้จ่ายรวม 0 เหรียญเงิน" : "Total cost: 0 silver.";
  if (short) return th
    ? `รวม ${m(q.total)} (สมัคร ${q.admission} เดินทาง ${q.travel} เรียน ${q.tuition} ครองชีพ ${q.living} เริ่มอาชีพ ${q.starterFee}) ครอบครัว ${q.family} ส่วนตัว ${q.personal} กู้ ${q.loan} จ่ายตรงให้ผู้สอน`
    : `Total ${m(q.total)} (admission ${q.admission}, travel ${q.travel}, tuition ${q.tuition}, living ${q.living}, starter ${q.starterFee}). Family ${q.family}, personal ${q.personal}, loan ${q.loan} paid directly to provider.`;
  return th
    ? `รวม ${m(q.total)}: ค่าสมัคร ${m(q.admission)} ค่าเดินทาง ${m(q.travel)} ค่าเรียน ${m(q.tuition)} ค่าครองชีพ ${m(q.living)} ค่าเริ่มอาชีพ ${m(q.starterFee)} ครอบครัว ${m(q.family)} ส่วนตัว ${m(q.personal)} เงินกู้ ${m(q.loan)} เงินกู้จ่ายให้ผู้จัดการศึกษา ไม่เข้าเงินใช้จ่ายของคุณ`
    : `Total ${m(q.total)}: admission ${m(q.admission)}, travel ${m(q.travel)}, tuition ${m(q.tuition)}, living ${m(q.living)}, starter fee ${m(q.starterFee)}. Family ${m(q.family)} · Personal ${m(q.personal)} · Loan ${m(q.loan)}. Borrowed funds pay the provider, never your purse.`;
}
function course(q: TrainingQuote, language: Language, short: boolean): string {
  if (short) {
    const fullTime = q.mode === "full-time";
    return language === "th"
      ? `${fullTime ? "เต็มเวลา: 24 เหรียญเงินต่อปีแทนค่าจ้างและความก้าวหน้าในงาน" : "นอกเวลา: คงค่าจ้างและความก้าวหน้าในงาน ไม่มีเบี้ยเลี้ยง ถ้าไม่มีงานก็ไม่มีรายได้"} เหลือ ${q.remainingYears} ปี ฝึกได้ทุกเป้าหมายประจำปี`
      : `${fullTime ? "Full-time: 24 silver/year instead of pay and advancement" : "Part-time: keep job pay and advancement, no stipend or income without a job"}. ${q.remainingYears} years left. Any focus.`;
  }
  // Exact authored fragment, scoped to this quote; preserve duration/attendance copy.
  return courseDescription(q, language).replace(
    language === "th" ? "24 เหรียญต่อปี" : "24 coins/year",
    language === "th" ? "24 เหรียญเงินต่อปี" : "24 silver/year",
  );
}
const liveIntro: Record<string, readonly [string, string]> = {
  instruction: [
    "Eight silver buy a year of instruction. Readiness still limits the rank you can learn.",
    "ค่าเรียนแปดเหรียญเงินช่วยให้คุณฝึกกับผู้สอนหนึ่งปี แต่ระดับที่เรียนได้ยังขึ้นอยู่กับความพร้อม",
  ],
  aid: [
    "Eight silver secure two years of twelve additional household resources. This does not guarantee survival.",
    "แปดเหรียญเงินช่วยเพิ่มทรัพยากรครัวเรือนปีละสิบสองหน่วยเป็นเวลาสองปี แต่ไม่ได้รับประกันการรอดชีวิต",
  ],
  service: [
    "Voluntary military service pays thirty silver but carries a ten percent immediate fatal risk and may endanger dependants. You must decide manually.",
    "งานทหารโดยสมัครใจให้ค่าจ้างสามสิบเหรียญเงิน แต่มีโอกาสเสียชีวิตทันทีสิบเปอร์เซ็นต์และอาจทำให้ผู้พึ่งพาเดือดร้อน คุณต้องตัดสินใจด้วยตนเอง",
  ],
  assignment: [
    "An authored assignment pays twenty silver, but carries a five percent fatal risk. Unfulfilled obligations erode trust.",
    "ภารกิจที่แต่งขึ้นนี้ให้ค่าจ้างยี่สิบเหรียญเงิน แต่มีโอกาสเสียชีวิตห้าเปอร์เซ็นต์ การละเลยหน้าที่ทำให้ความไว้ใจลดลง",
  ],
};
/** Only current labels/descriptions: canonical choices, outcomes and history stay intact. */
export function currentDecisionText(
  decision: Decision,
  life: Life,
  language: Language,
  short = false,
): Decision {
  const d = decisionText(decision, life, language);
  if (life.ruleset !== "expanded-1" || !d.id.startsWith("expanded.")) return d;
  const key = d.id.slice(9),
    th = language === "th";
  if ((key === "orsted" || key === "hitogami") && worldYear(life) > 430) {
    const note = th ? "ข้อเสนอหลัง K430 นี้แต่งขึ้นสำหรับเกม" : "This post-K430 offer is an original game story.";
    return { ...d, text: d.text + " " + note };
  }
  const adaptQuote = (text: string, q: EducationQuote) =>
    text
      .replace(fundingDescription(q, language), funding(q, language, short))
      .replace(
        ew("policy", language),
        short && q.loan === 0 && text.includes(fundingDescription(q, language)) ? "" : short ? (th
          ? "ไร้ดอกเบี้ย จ่าย 10% ของรายได้ต่อปีหลังหักรายจ่ายจำเป็น (ขั้นต่ำ 1 เหรียญเงินถ้าไหว) พักเมื่อเดือดร้อนหรือเรียนมหาวิทยาลัย ไม่แตะเงินออม"
          : "Interest-free. Repay 10% of yearly earnings after needs (min. 1 silver if affordable). Pauses for hardship or university. Savings safe.")
          : ew("policy", language).replace(
          th ? "1 เหรียญเมื่อ" : "1 coin when",
          th ? "1 เหรียญเงินเมื่อ" : "1 silver when",
        ),
      );
  const t = life.expansion.training;
  let quote: EducationQuote | undefined;
  if (key === "university") quote = universityQuote(life);
  if (key === "training-quote" && t?.selection)
    quote = quoteTraining(life, t.selection.role, t.selection.mode);
  const adapt = (text: string) => {
    let result = quote ? adaptQuote(text, quote) : text;
    if (key === "training-quote" && quote)
      result = result.replace(
        courseDescription(quote as TrainingQuote, language),
        course(quote as TrainingQuote, language, short),
      );
    if (key === "sword-mentor") {
      const q = quoteSwordMentor(life);
      if (q) {
        if (th)
          result = result.replace(
            `${q.fee} เหรียญ`,
            moneyText(q.fee, language),
          );
        const capital = q.requirements.find((r) => r.id === "capital");
        if (capital) {
          const values = `${capital.current}/${capital.required}`;
          result = result.replace(
            `${th ? "เงินส่วนตัว" : "Personal silver"}: ${values}`,
            `${th ? "เงินส่วนตัว" : "Personal silver"}: ${moneyText(values, language)}`,
          );
        }
      }
      swordMentorText(life, language).forEach((line, i) => {
        result = result.replace(line, swordMentorText(life, language, true)[i]);
      });
    }
    return result;
  };
  return {
    ...d,
    text: liveIntro[key]?.[th ? 1 : 0] ?? adapt(d.text),
    choices: d.choices.map((c) => {
      let label = adapt(c.label),
        description = adapt(c.description);
      const action = c.id.split(".")[2];
      if (short && key === "parental-debt" &&
          (action === "accept" || action === "service" || action === "refuse")) {
        // Replace the quote only. Keep any appended start-paused warning.
        description = description.replace(
          socialEffects(life, action, language),
          socialEffects(life, action, language, true),
        );
      }
      if (quote && action === "enroll-loan" && quote.loan > 0)
        label = th
          ? `กู้ ${moneyText(quote.loan, language)}และ${key === "university" ? "เข้าเรียนมหาวิทยาลัย" : "เริ่มฝึก"}`
          : `Borrow ${moneyText(quote.loan, language)} and enroll${key === "university" ? " at university" : ""}`;
      if (key === "training") {
        const role = action?.startsWith("course-") ? action.slice(7) : null;
        if (role && isOrdinaryRole(role)) {
          const q = quoteTraining(life, role, "full-time");
          description = description.replace(
            courseDescription(q, language),
            course(q, language, short),
          );
        }
        if (action === "mode-full-time")
          description = th
            ? "24 เหรียญเงินต่อปีแทนค่าจ้างและความก้าวหน้าในงานเดิม"
            : "24 silver/year replaces regular wages and work progression.";
      }
      if (
        (key === "service" || key === "assignment") &&
        isSwordStyle(action) &&
        th
      ) {
        const a = swordApproach(life, key);
        if (a)
          description = `${a.th} ต้องใช้รูปแบบดาบที่เลือกขั้นสูงขึ้นไป ได้ ${moneyText(a.reward, language)}เมื่อสำเร็จ เสี่ยงเสียชีวิตทันที ${a.risk * 100}%`;
      }
      for (const r of c.requirements ?? []) {
        if (!isMonetaryRequirement(r.id)) continue;
        description = description.replace(
          `${expandedLabel(r.id, language)} ${Math.floor(r.current)}/${r.required}`,
          currentRequirementText(r, language, Math.floor, "/"),
        );
      }
      if (key === "career" && c.vacancy === false && c.requirements?.every(r => r.met))
        description = th ? "ปีนี้ไม่มีตำแหน่งว่าง ลองใหม่ปีหน้า" : "No vacancy this year. Try again next year.";
      if (c.id === "expanded.grant.accept")
        return { ...c, label, description, requirements: grantRequirements(life) };
      return { ...c, label, description };
    }),
  };
}
