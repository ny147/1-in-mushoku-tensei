import { sharedShortText } from "./shared-short-text";
import type { Language, Life } from "../game/types";
import { PARENTAL_DEBT } from "../game/expanded/balance";
import { moneyText } from "./money";

// Match the resolved narrative exactly so a different outcome or revised translation
// keeps its full account until it has a reviewed short version in that language.
const summaries: Record<Language, Map<string, string>> = {
  en: new Map([
    ["You return at sunset with muddy boots and a story that belongs to both of you.", "You and your friend return with muddy boots and a shared adventure."],
    ["The lessons are demanding. For the first time, someone can answer the questions you never knew how to ask.", "You apprenticed for 18 silver, unlocking Advanced magic."],
    ["You sweep the training floor before sunrise, and stay for one more set after sunset.", "You joined sword school for 12 silver, unlocking Advanced swordsmanship."],
    ["Your memories remind you how to break a hard problem into smaller ones. It takes longer, but it is yours.", "You teach yourself one step at a time. It takes longer."],
    ["You arrive in Sharia carrying a small bag and a head full of questions. The university doors open.", "You paid 60 silver and moved to Ranoa for Saint-level study."],
    ["Your first guild card is plain, but seeing your name on it makes the future feel real.", "You joined the guild at rank F, earning 24 silver/year."],
    ["Your first patient thanks you for something small. It stays with you longer than you expect.", "You began a healing apprenticeship at 25 silver/year."],
    ["You learn the town by walking its streets, and the people by keeping them safe.", "You joined the guard for sword training and 22 silver/year."],
    ["The road is larger and harder than the stories made it sound. You return with a different understanding of courage.", "The hard journey changes what courage means to you."],
    ["They cannot understand every detail. They can understand that you trusted them with it.", "They don’t understand everything, but value your trust."],
    ["You tuck your notes into your traveling bag. It is time to see what the books left out.", "You became an adventurer and unlocked guild work."],
    ["A small clinic needs another pair of hands. For now, this is where you are needed.", "You became a healer at a small clinic."],
    ["The caravan reaches its destination. For the people on those wagons, an uneventful journey is a success.", "The caravan arrives safely."],
    ["Someone has to check the rope and count the bandages. Today, that someone is you.", "You check the ropes and medical supplies."],
    ["A tiny hand closes around your finger. For a moment, the distance between both your lives disappears.", "Your newborn closes a hand around your finger."],
    ["The treatment helps. So does being told that taking care of yourself is allowed.", "You paid the healer 10 silver and received treatment."],
    ["The words come slowly, then all at once. You send the letter before you can change your mind.", "You finish the letter and send it."],
    ["You entered custody. Half the remaining purse was confiscated. Release follows the K427 settlement.", "Jailed until after the K427 settlement, you lost half your silver."],
    ["You keep your secret. Words begin to take shape, and the world slowly becomes less unfamiliar.", "You keep your secret and learn the language."],
    ["A warm hand closes around your fingers. Whatever came before, these people are real.", "You bond with your new family."],
    ["You find a faint warmth within. You cannot shape it yet, but the possibility stays with you.", "You sense mana but cannot shape it yet."],
    ["You trace the unfamiliar letters until the marks become words. Your second education begins.", "You teach yourself to read."],
    ["Evening by evening, you learn together. The lessons matter almost as much as the time.", "You learn to read with a parent."],
    ["A worn primer becomes your most treasured possession. You practice the smallest spells in secret.", "You spend 8 silver on a primer and practice magic in secret."],
    ["A trembling bead of water hangs in the air. You collapse into the grass, exhausted and grinning.", "You cast water magic silently, exhausting yourself."],
    ["Wonder replaces worry on their faces. You no longer have to learn entirely alone.", "Your family supports further magic lessons."],
    ["You listen, learn and begin to belong.", "You begin to feel at home."],
    ["Curiosity becomes a small daily practice.", "You start practicing mana daily."],
    ["A free lesson opens a path to study.", "Free lessons open a path to study."],
    ["Your contribution is recorded as support, not military service.", "You provided civilian relief."],
    ["You begin university with the necessary costs reserved.", "You enroll with costs reserved."],
    ["You review qualifications and current vacancies before choosing a job.", "You check job requirements and openings."],
  ]),
  th: new Map([
    ["คุณกลับมาตอนตะวันตกดินพร้อมรองเท้าเปื้อนโคลน และเรื่องราวที่เป็นของคุณทั้งคู่", "คุณกับเพื่อนกลับจากการผจญภัยพร้อมรองเท้าเปื้อนโคลน"],
    ["บทเรียนเข้มข้น เป็นครั้งแรกที่มีคนตอบคำถามซึ่งคุณไม่เคยรู้ด้วยซ้ำว่าจะถามอย่างไร", "คุณจ่าย 18 เหรียญเงินเพื่อฝึกเวทขั้นสูงกับครู"],
    ["คุณกวาดลานฝึกก่อนอาทิตย์ขึ้น และฝึกต่ออีกชุดหลังอาทิตย์ลับฟ้า", "คุณจ่าย 12 เหรียญเงินเข้าโรงเรียนดาบ ฝึกวิชาดาบขั้นสูงได้แล้ว"],
    ["ความทรงจำเตือนให้คุณแยกปัญหายากออกเป็นส่วนเล็ก ๆ แม้ใช้เวลานานกว่า แต่นี่คือหนทางของคุณ", "คุณค่อย ๆ เรียนเองทีละขั้น แม้จะใช้เวลานานกว่า"],
    ["คุณมาถึงชาเรียพร้อมกระเป๋าใบเล็กและคำถามเต็มหัว ประตูมหาวิทยาลัยเปิดออกแล้ว", "คุณจ่าย 60 เหรียญเงินและย้ายไปราโนอาเพื่อเรียนขั้นเซนต์"],
    ["บัตรกิลด์ใบแรกเรียบธรรมดา แต่การเห็นชื่อตัวเองบนนั้นทำให้อนาคตดูเป็นจริงขึ้นมา", "คุณเข้ากิลด์ขั้น F มีรายได้ปีละ 24 เหรียญเงิน"],
    ["คนไข้รายแรกขอบคุณเรื่องเล็กน้อย สิ่งนั้นอยู่ในใจคุณนานกว่าที่คิด", "คุณเริ่มฝึกเวทรักษาและมีรายได้ปีละ 25 เหรียญเงิน"],
    ["คุณรู้จักเมืองด้วยการเดินตามถนน และรู้จักผู้คนด้วยการปกป้องพวกเขา", "คุณเข้าหน่วยยาม ฝึกดาบและมีรายได้ปีละ 22 เหรียญเงิน"],
    ["หนทางกว้างใหญ่และยากลำบากกว่าที่เรื่องเล่าเคยบอก คุณกลับมาพร้อมความเข้าใจเรื่องความกล้าที่เปลี่ยนไป", "การเดินทางอันยากลำบากทำให้คุณเข้าใจความกล้าในมุมใหม่"],
    ["พวกเขาอาจไม่เข้าใจทุกรายละเอียด แต่เข้าใจได้ว่าคุณไว้ใจมากพอที่จะเล่าให้ฟัง", "แม้ฟังไม่เข้าใจทั้งหมด แต่อีกฝ่ายซาบซึ้งที่คุณไว้ใจ"],
    ["คุณเก็บบันทึกลงกระเป๋าเดินทาง ถึงเวลาพบสิ่งที่หนังสือไม่ได้บอก", "คุณเป็นนักผจญภัยและรับงานกิลด์ได้แล้ว"],
    ["สถานพยาบาลเล็ก ๆ ต้องการคนช่วยอีกคน ในตอนนี้ ที่นี่ต้องการคุณ", "คุณเป็นหมอประจำคลินิกเล็ก ๆ"],
    ["กองเกวียนถึงจุดหมาย สำหรับคนบนเกวียน การเดินทางที่ไร้เหตุร้ายคือความสำเร็จ", "กองคาราวานไปถึงอย่างปลอดภัย"],
    ["ต้องมีคนตรวจเชือกและนับผ้าพันแผล วันนี้คนนั้นคือคุณ", "คุณตรวจเชือกและเสบียงปฐมพยาบาล"],
    ["มือเล็กจิ๋วกำนิ้วคุณไว้ ชั่วขณะหนึ่ง ระยะห่างระหว่างสองชีวิตก็เลือนหาย", "ลูกน้อยแรกเกิดกำมือรอบนิ้วของคุณ"],
    ["การรักษาช่วยได้ เช่นเดียวกับการได้ยินว่าคุณมีสิทธิ์ดูแลตัวเอง", "คุณจ่าย 10 เหรียญเงินเพื่อรับการรักษา"],
    ["ถ้อยคำไหลมาช้า ๆ แล้วพรั่งพรู คุณส่งจดหมายก่อนจะเปลี่ยนใจ", "คุณเขียนจดหมายจนจบแล้วส่งไป"],
    ["คุณถูกคุมขังและถูกริบเงินครึ่งหนึ่งของยอดที่เหลือ จะได้รับการปล่อยตัวหลังสะสางบัญชีปี K427", "คุณถูกริบเงินครึ่งหนึ่งและถูกขังจนสะสางบัญชีปี K427 เสร็จ"],
    ["คุณเก็บความลับไว้กับตัว ถ้อยคำเริ่มมีความหมาย และโลกก็ค่อย ๆ แปลกหน้าน้อยลง", "คุณเก็บความลับไว้และเริ่มเข้าใจภาษา"],
    ["มืออุ่นกุมปลายนิ้วของคุณ ไม่ว่าอะไรจะเกิดขึ้นมาก่อน ผู้คนตรงนี้มีตัวตนจริง", "คุณเริ่มผูกพันกับครอบครัวใหม่"],
    ["คุณพบไออุ่นจาง ๆ ภายใน แม้ยังควบคุมไม่ได้ แต่ความเป็นไปได้นั้นยังอยู่ในใจ", "คุณสัมผัสมานาได้ แต่ยังควบคุมไม่ได้"],
    ["คุณไล่นิ้วตามตัวอักษรแปลกตาจนรอยหมึกกลายเป็นคำ การศึกษาครั้งที่สองเริ่มขึ้นแล้ว", "คุณหัดอ่านจนอ่านได้เอง"],
    ["ค่ำแล้วค่ำเล่า คุณเรียนรู้ไปด้วยกัน บทเรียนสำคัญแทบไม่ต่างจากเวลาที่ได้ใช้ร่วมกัน", "คุณเรียนอ่านหนังสือกับพ่อแม่"],
    ["ตำราเก่ากลายเป็นของล้ำค่าที่สุดของคุณ คุณแอบฝึกเวทเล็ก ๆ อย่างเงียบเชียบ", "คุณจ่าย 8 เหรียญเงินซื้อตำราแล้วแอบฝึกเวท"],
    ["หยดน้ำสั่นไหวลอยอยู่กลางอากาศ คุณทรุดลงบนหญ้าทั้งเหนื่อยอ่อนและยิ้มกว้าง", "คุณร่ายเวทน้ำโดยไม่ออกเสียงจนหมดแรง"],
    ["ความกังวลบนใบหน้าพวกเขากลายเป็นความพิศวง คุณไม่ต้องเรียนรู้ตามลำพังทั้งหมดอีกแล้ว", "ครอบครัวสนับสนุนให้คุณเรียนเวทต่อ"],
    ["คุณฟัง เรียนรู้ และค่อย ๆ ผูกพันกับบ้านใหม่", "คุณเริ่มผูกพันกับบ้านใหม่"],
    ["ความอยากรู้กลายเป็นการฝึกเล็ก ๆ ในแต่ละวัน", "คุณเริ่มฝึกมานาทุกวัน"],
    ["บทเรียนที่ไม่ต้องเสียเงินเปิดทางสู่การศึกษา", "คุณได้เรียนอ่านฟรี เปิดทางให้เรียนต่อ"],
    ["ความช่วยเหลือของคุณถูกบันทึกเป็นการบรรเทาทุกข์ ไม่ใช่การรับราชการทหาร", "คุณช่วยบรรเทาทุกข์ในฐานะพลเรือน"],
    ["คุณเริ่มเรียนมหาวิทยาลัยโดยจัดเตรียมค่าใช้จ่ายที่จำเป็นไว้แล้ว", "คุณกันค่าใช้จ่ายไว้แล้วและเริ่มเรียนมหาวิทยาลัย"],
    ["คุณตรวจสอบคุณสมบัติและตำแหน่งที่เปิดรับก่อนเลือกงาน", "คุณตรวจคุณสมบัติและตำแหน่งว่าง"],
  ]),
};

export function shortChoiceText(full: string, language: Language): string {
  return summaries[language].get(full) ?? sharedShortText(full, language);
}

export function parentalDebtSummary(before: Life, after: Life, language: Language): string | undefined {
  if (before.ruleset !== "expanded-1" || after.ruleset !== "expanded-1" ||
      before.pending !== "expanded.parental-debt") return;
  const previous = before.expansion.social?.debt;
  const household = after.expansion.social?.household;
  const debt = after.expansion.social?.debt;
  if (!previous || !household || !debt || previous.status === debt.status) return;
  const balance = moneyText(debt.balance, language);
  const thai = language === "th";
  if (debt.status === "accepted") return thai
    ? `คุณรับหนี้ครอบครัว ${balance} มาผ่อนชำระตามกำลัง`
    : `You took on ${balance} of family debt in affordable instalments.`;
  if (debt.status === "service" && debt.service) {
    const credit = moneyText(PARENTAL_DEBT.annualServiceCredit, language);
    return thai
      ? `คุณรับหนี้ ${balance} และตกลงทำงานใช้หนี้ ${debt.service.requiredYears} ปีที่เข้าเงื่อนไข แต่ละปีจะลดหนี้ได้สูงสุด ${credit} และได้รับปัจจัยจำเป็นแทนค่าจ้าง`
      : `You accepted ${balance} of debt for ${debt.service.requiredYears} eligible years of creditor service. Each eligible year credits up to ${credit} and supplies necessities in place of wages.`;
  }
  if (debt.status === "refused" && household.housing === "security-lost" && household.housingLossYear !== null) {
    const cost = moneyText(PARENTAL_DEBT.refusalHousingCost, language);
    const years = `K${household.housingLossYear + 1}–K${household.housingLossYear + PARENTAL_DEBT.refusalHousingYears}`;
    const bonds = after.stats.bonds - before.stats.bonds;
    const parents = household.affectedParentIds.length;
    return thai
      ? `หนี้ ${balance} ยังเป็นของครัวเรือน การเสียหลักประกันที่อยู่ทำให้ค่าที่พักในภูมิภาคเดิมเพิ่ม ${cost} ต่อปี (${years}) กระทบพ่อแม่ ${parents} คน ความผูกพัน ${bonds} และความสัมพันธ์ในครัวเรือนเหลือ ${household.relationship}`
      : `The household kept the ${balance} debt and lost tenancy security, raising shelter costs in its home region by ${cost}/year (${years}). Parents affected: ${parents}, bonds change: ${bonds}, household relationship: ${household.relationship}.`;
  }
}
