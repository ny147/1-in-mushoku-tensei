import type { Choice, ExpandedLife, Language } from "../game/types";
import { ASURA_CRISIS } from "../game/expanded/balance";
import { REGIONS } from "../game/world";
import { careerRequirements, expandedPromotionRequirements } from "../game/expanded/careers";
import { CAREER_NODES, type CareerNodeId } from "../game/expanded/career-catalogue";
import { educationRequirements, requirement, universityQuote } from "../game/expanded/education";
import { worldYear } from "../game/expanded/facts";
import { serviceAssignment } from "../game/expanded/service-priority";
import { SWORD_MENTORS } from "../game/expanded/sword-mentors";
import { SWORD_XP } from "../game/expanded/sword-state";
import { currentRequirementText } from "./current-requirements";
import { careerNodeText } from "./careers";
import { swordStyleName } from "./sword";
import { domainText } from "./world";

// Only fill gaps in the existing descriptions. Shared gates and personal
// Choice.cost shortfalls are shown separately by the decision panel.
export function choiceLock(life: ExpandedLife, choice: Choice, language: Language): string {
  if (!choice.disabled) return "";
  const [, key, action] = choice.id.split(".");
  const x = life.expansion, th = language === "th";
  const text = (en: string, thai: string) => th ? thai : en;
  const missing = (rows: NonNullable<Choice["requirements"]>) =>
    rows.filter(r => !r.met).map(r => currentRequirementText(r, language, Math.floor)).join(" · ");
  const study = text("Finish or leave university first", "ต้องจบหรือถอนตัวจากมหาวิทยาลัยก่อน");
  const selected = text("Already selected", "เลือกอยู่แล้ว");
  const funds = (have: number, need: number) => have >= need ? "" :
    text(`Need ${need - have} more silver`, `ขาดอีก ${need - have} เหรียญเงิน`);
  if (key === "asura-oath" && action.endsWith("-funded")) return funds(life.coins, ASURA_CRISIS.supply);
  if (key === "asura-defeat" && action === "escape-paid" && x.succession?.crisis.quote)
    return funds(life.coins, x.succession.crisis.quote.fee);
  if (key.startsWith("govern-")) {
    const office = x.succession?.court.office;
    if (office) return text("Treasury · ", "คลังแผ่นดิน · ") + funds(office.treasury, action === "mediate" ? 5 : 15);
  }
  switch (key) {
    case "house-request":
    case "crown-request":
      return action === "pay" ? funds(life.coins, key === "house-request" ? 8 : 12) : "";
    case "millis-clinic":
      return action === "healing-touch" ? text("Learn Healing Touch first", "ต้องเรียนเวทสัมผัสเยียวยาก่อน") : "";
    case "opportunity":
      return missing([requirement("age", life.age, 18)]);
    case "work":
      return missing(careerRequirements(life, "farmer"));
    case "career":
      if (action === "promote")
        return missing(expandedPromotionRequirements(life)) || text("No further promotion in this role", "ตำแหน่งนี้ไม่มีขั้นถัดไป");
      // Legacy appointments already describe missing qualifications and vacancies.
      return "";
    case "career-path": {
      const id = action.replace(/^(enter|promote)-/, "") as CareerNodeId;
      if (x.careerPaths?.active === id) return text("Current role", "ตำแหน่งปัจจุบัน");
      if (x.education.stage === "university") return study;
      if (choice.vacancy === false) return text("No vacancy this year", "ปีนี้ไม่มีตำแหน่งว่าง");
      const prior = CAREER_NODES[id]?.predecessor;
      if (prior && action.startsWith("enter-") && !x.careerPaths?.earned[id] && id !== "knight" && id !== "professor")
        return text("Work first as ", "ต้องทำงานในตำแหน่งนี้ก่อน · ") + careerNodeText(prior, language);
      return missing(choice.requirements ?? []);
    }
    case "training":
      if (action.startsWith("placement-")) return text("Current role", "ตำแหน่งปัจจุบัน");
      return action.startsWith("mode-") ? selected : study;
    case "training-quote":
      return action.startsWith("enroll-") ? text("Training requires Millis", "ต้องอยู่ที่มิลิสเพื่อฝึก") : selected;
    case "training-placement":
      return action === "accept-" + x.career.role ? text("Current role", "ตำแหน่งปัจจุบัน") : "";
    case "university": {
      const rows = educationRequirements(life);
      const reasons = missing(rows.filter(r => r.id !== "funding" || !x.training));
      const loan = x.training && action === "enroll" ? universityQuote(life).loan : 0;
      return [reasons, loan && funds(0, loan)].filter(Boolean).join(" · ");
    }
    case "instruction": {
      const magic = action === "magic";
      const cap = magic ? life.training.magicCap : life.training.swordCap;
      if (cap >= 6) return text("Maximum instruction rank reached", "ถึงขั้นการสอนสูงสุดแล้ว");
      const xp = magic ? life.training.magicXp : life.training.swordXp;
      const need = missing([requirement(action, xp, 60 * cap)]);
      // Do not identify a latent cause or disclose undiscovered traits.
      return need || (choice.requirements?.length ? "" : text("Further instruction unavailable at this rank", "ไม่สามารถเรียนต่อในขั้นนี้ได้"));
    }
    case "sword-abandon":
      return text("No active mentorship", "ไม่ได้ฝึกกับอาจารย์อยู่");
    case "sword-trial":
    case "sword-mentor": {
      const s = x.swords;
      const m = s?.mentorship;
      const style = m?.style ?? s?.selected;
      if (!style) return "";
      const region = SWORD_MENTORS[style].region;
      if (life.region !== region) return text("Travel to ", "ต้องไปที่") + domainText(language, REGIONS[region].name);
      if (!m || !s) return ""; // Enrollment quotes already list rank, fee and XP.
      if (s.selected !== style) return text("Select ", "ต้องเลือก") + swordStyleName(style, language);
      if (m.progress !== 1) return text("Complete one training year", "ต้องฝึกให้ครบหนึ่งปี");
      const track = s.tracks[style];
      if (track.cap !== m.target - 1) return text("Required prior rank ", "ต้องมีขั้นก่อนหน้า ") + (m.target - 1);
      return missing([requirement("sword", track.xp, SWORD_XP[m.target])]) || text("Trial unavailable for this style", "ไม่สามารถทดสอบสายนี้ได้");
    }
    case "assignment":
    case "service": {
      const service = serviceAssignment(life);
      if (!service) return "";
      const names = {
        creditor: ["Debt service", "งานใช้หนี้"], crown: ["Crown service", "งานราชสำนัก"],
        duty: ["House duty", "ภาระงานสกุล"], sponsorship: ["Sponsorship service", "งานตอบแทนทุน"],
        marriage: ["Marriage obligation", "ภาระจากการสมรส"],
      };
      return names[service][th ? 1 : 0] + text(" already occupies this year", "ใช้เวลาของปีนี้แล้ว");
    }
    case "research":
      return [
        x.education.stage !== "graduated" && text("University degree required", "ต้องจบมหาวิทยาลัย"),
        missing([requirement("magic", life.training.magicXp, 500)]),
        x.education.research >= 64 && text("Research limit reached (64)", "วิจัยครบ 64 ครั้งแล้ว"),
      ].filter(Boolean).join(" · ");
    case "child":
      return x.family.directBorn >= 12 ? text("Child limit reached (12)", "มีบุตรครบ 12 คนแล้ว")
        : text("An active marriage is required", "ต้องมีคู่สมรสในปัจจุบัน");
    case "family":
      return action === "separate" ? text("No active marriage", "ไม่มีคู่สมรสในปัจจุบัน")
        : text("Social circle full (32)", "ความสัมพันธ์ครบ 32 คนแล้ว");
    case "marriage": {
      const f = x.family, partner = f.people.find(p => "marry-" + p.id === action);
      if (!partner) return "";
      const active = f.marriages.filter(m => m.end === null);
      if (worldYear(life) - partner.born < 18) return text("Partner must be 18", "อีกฝ่ายต้องมีอายุ 18 ปี");
      if (partner.strength < 65) return text("Relationship ", "ความสัมพันธ์ ") + Math.floor(partner.strength) + "/65";
      if (active.some(m => m.person === partner.id)) return text("Already married", "สมรสกันอยู่แล้ว");
      if (life.region === "millis" && active.length) return text("Millis permits one spouse", "มิลิสอนุญาตให้มีคู่สมรสคนเดียว");
      if (f.marriages.length >= 64 || (new Set(f.marriages.map(m => m.person)).size >= 6 && !f.marriages.some(m => m.person === partner.id)))
        return text("Marriage limit reached", "ถึงขีดจำกัดการสมรสแล้ว");
      return text("Each current spouse needs relationship strength 65", "ต้องมีความสัมพันธ์กับคู่สมรสทุกคนอย่างน้อย 65");
    }
    default:
      return "";
  }
}
