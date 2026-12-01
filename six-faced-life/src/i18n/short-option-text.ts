import type { Language } from "../game/types";
import { shortDecisionText } from "./short-decision-text";

// Replace only reviewed option wording. Live names, amounts and appended blockers
// outside a matched phrase stay in the description.
const phrases: Record<Language, readonly (readonly [string, string])[]> = {
  en: [
    ["If any house funds are spent, one full year of local house service is due after completion or withdrawal. Unused house silver returns to that house.", "Spend any house funds: owe 1 full local service year after finishing or withdrawing. Unused silver returns to the house."],
    ["payable only at boarding.", "pay only on boarding."],
    ["chance to survive under permanent exile. Failure means immediate death.", "survival in permanent exile; failure means immediate death."],
    ["Your reign and annual salary of 60 silver end. You can seek ordinary work again.", "End your reign and 60 silver/year salary. Ordinary work reopens."],
    ["Scholarship covers admission, tuition, living and travel; no borrowing.", "Full scholarship: admission, tuition, living and fare. No loan."],
    ["Your earned Rikarisu passage covers the full fare when you enroll.", "Rikarisu covers your fare on enrollment."],
    ["Serve the local house for one full eligible year in place of your usual paid work and advancement. Hardship and other commitments defer service. Completion clears refusal strikes.", "One full eligible year replaces paid work and advancement. Hardship or other commitments delay service. Finish to clear refusals."],
    ["Lose your title, local house protection and access to new sponsorship. Your ancestry and education stay on record.", "Lose title, local protection and new sponsorship. Keep ancestry and education records."],
    ["The house issues a first warning.", "First warning."],
    ["The house suspends new benefits until you complete negotiated service.", "New benefits pause until you complete the agreed service."],
    ["Choose between negotiated service and relinquishing your title.", "Next: agree to serve or give up your title."],
    ["The house protects your household for one annual settlement while you remain eligible locally. You can petition again in three years.", "Local eligibility grants one annual settlement of household protection. Petition again in 3 years."],
    ["Give up your noble privileges and court relief permanently. Your ancestry and Powers rank remain on record.", "Permanently lose noble privileges and court relief. Keep ancestry and Powers rank."],
    ["Your second refusal suspends petitions until a year of service is complete.", "Second refusal: petitions pause until you serve a year."],
    ["Your third refusal requires you to negotiate service or relinquish your title.", "Third refusal: negotiate service or surrender your title."],
    ["Let this life begin with a bond, not a plan.", "Bond with your new family."],
    ["There is something warm beneath your skin. Could it be mana?", "Is that warmth mana?"],
    ["Victory brings recognition at court. Defeat puts you at risk of prison, exile or death.", "Win: court recognition. Lose: risk prison, exile or death."],
    ["If crowned, your primary wage becomes 60 personal silver per full year. Courses and mentorship pause. Creditor service ends with earned credit retained and the unpaid balance due in affordable instalments. The public treasury starts at 30.", "If crowned: 60 personal silver/full year replaces wages. Courses and mentorship pause. Creditor service ends; keep credit and repay the balance in affordable instalments. Treasury starts at 30."],
    ["Custody confiscates half your remaining silver, rounded down. Serve two full years.", "Custody: lose half your remaining silver (rounded down); serve 2 full years."],
    ["and commit to one full eligible year of local household service in place of ordinary work.", "and serve the local house for 1 full eligible year instead of ordinary work."],
    ["Remain unmarried. The house can make another proposal in", "Stay single. Next possible proposal:"],
    ["per year before living costs", "/year before living costs"],
    ["New guild members start at F.", "New members start at F."],
    ["No vacancy this year. Check again next year", "No vacancy; retry next year"],
    ["One project per year; no extra annual salary", "1 project/year; no extra salary"],
    ["On failure: no reward or cost refund", "Failure: no reward or refund"],
    ["silver once; train one eligible year, then manually pass the guaranteed trial.", "silver once; 1 eligible year, then a manual, guaranteed pass."],
    ["Service replaces ordinary work without a wage and restores petition access. Illness, custody, creditor service and full-time study defer the deadline.", "Unpaid service replaces work and restores petitions. Illness, custody, creditor service or full-time study delays the deadline."],
    ["Credit starts in the next eligible elapsed year, not on acceptance. Study, illness, relocation or changing jobs pauses service. Early exit preserves earned credit; the unpaid balance becomes affordable instalments, with no exit fee.", "Credit starts next eligible year. Study, illness, moving or changing jobs pauses service. Leave early: keep credit, repay the balance in affordable instalments, no exit fee."],
    ["Hardship and university pause payment. Savings are not taken.", "Hardship or university pauses payments. Savings stay yours."],
    ["No personal savings or nonexistent assets are seized.", "No savings or nonexistent assets seized."],
  ],
  th: [
    ["หากใช้เงินตระกูลไปแล้ว ต้องรับงานให้ตระกูลในท้องถิ่นหนึ่งปีเต็มหลังจบหรือถอนตัว เงินที่ยังไม่ได้ใช้จะคืนตระกูลเดิม", "ใช้เงินตระกูลเมื่อใด ต้องรับใช้ในท้องถิ่น 1 ปีเต็มหลังจบหรือถอนตัว เงินที่เหลือคืนตระกูลเดิม"],
    ["จ่ายเมื่อขึ้นเรือเท่านั้น", "จ่ายเฉพาะตอนขึ้นเรือ"],
    ["หากพลาดจะเสียชีวิตทันที", "พลาดคือตายทันที"],
    ["รัชสมัยและเงินปี 60 เหรียญสิ้นสุด คุณกลับไปเลือกงานทั่วไปได้", "สิ้นรัชสมัยและเงินปี 60 เหรียญ กลับไปทำงานทั่วไปได้"],
    ["ทุนการศึกษาจ่ายค่าสมัคร ค่าเรียน ค่าครองชีพ และค่าเดินทางทั้งหมด ไม่ต้องกู้", "ทุนเต็ม: ค่าสมัคร เรียน ครองชีพ และเดินทาง ไม่ต้องกู้"],
    ["เจ้าของร้านจากริคาริสุจ่ายค่าเดินทางให้ทั้งหมดเมื่อคุณเข้าเรียน", "ริคาริสุออกค่าเดินทางทั้งหมดเมื่อเข้าเรียน"],
    ["รับใช้สกุลท้องถิ่นหนึ่งปีเต็มเมื่อพร้อม โดยพักงานประจำ ค่าจ้าง และความก้าวหน้า ความลำบากและภาระอื่นจะเลื่อนการรับใช้ เมื่อทำครบจะล้างประวัติการปฏิเสธ", "รับใช้ 1 ปีเต็มที่เข้าเกณฑ์แทนงาน ค่าจ้าง และความก้าวหน้า เลื่อนได้เมื่อเดือดร้อนหรือติดภาระ ทำครบล้างประวัติปฏิเสธ"],
    ["เสียบรรดาศักดิ์ ความคุ้มครองของสกุล และสิทธิขอทุนอุปถัมภ์ใหม่ ประวัติเชื้อสายและการศึกษายังคงอยู่", "เสียบรรดาศักดิ์ ความคุ้มครอง และสิทธิขอทุนใหม่ คงประวัติเชื้อสายและการศึกษา"],
    ["สกุลจะเตือนเป็นครั้งแรก", "คำเตือนครั้งแรก"],
    ["สกุลจะพักสิทธิประโยชน์ใหม่จนกว่าจะรับใช้ครบตามที่ตกลง", "พักสิทธิใหม่จนรับใช้ครบตามข้อตกลง"],
    ["ต้องเลือกระหว่างรับใช้สกุลตามข้อตกลงกับสละบรรดาศักดิ์", "เลือกว่าจะรับใช้ตามตกลงหรือสละบรรดาศักดิ์"],
    ["สกุลจะคุ้มครองครอบครัวหนึ่งรอบปีตราบที่ยังมีสิทธิในท้องถิ่น ยื่นคำร้องได้อีกครั้งในสามปี", "มีสิทธิในท้องถิ่นจึงคุ้มครองครอบครัว 1 รอบปี ยื่นใหม่ใน 3 ปี"],
    ["สละอภิสิทธิ์ขุนนางและสิทธิขอความช่วยเหลือถาวร ยังคงประวัติเชื้อสายและอันดับมหาอำนาจ", "เสียอภิสิทธิ์และเงินช่วยเหลือถาวร คงเชื้อสายและอันดับมหาอำนาจ"],
    ["การปฏิเสธครั้งที่สองจะพักสิทธิยื่นคำร้องจนกว่าจะรับงานครบหนึ่งปี", "ปฏิเสธครั้งที่ 2 พักสิทธิยื่นคำร้องจนรับใช้ครบ 1 ปี"],
    ["การปฏิเสธครั้งที่สามทำให้ต้องเลือกระหว่างรับงานกับสละบรรดาศักดิ์", "ปฏิเสธครั้งที่ 3 ต้องเลือกรับงานหรือสละบรรดาศักดิ์"],
    ["เริ่มต้นชีวิตนี้ด้วยความผูกพัน แทนที่จะเป็นแผนการ", "สร้างสายใยกับครอบครัวใหม่"],
    ["มีบางอย่างอุ่นอยู่ใต้ผิวหนัง นั่นอาจเป็นมานาหรือเปล่า?", "ไออุ่นนี้คือมานาหรือ"],
    ["เมื่อชนะจะได้รับการรับรองจากราชสำนัก หากพ่ายแพ้อาจถูกจำคุก ลี้ภัย หรือเสียชีวิต", "ชนะ: ราชสำนักรับรอง แพ้: เสี่ยงจำคุก ลี้ภัย หรือตาย"],
    ["หากขึ้นครองราชย์ คุณจะได้รับเงินส่วนตัว 60 เหรียญเงินต่อปีเต็มแทนค่าจ้างเดิม การเรียนและการฝึกกับอาจารย์จะพักไว้ งานใช้หนี้สิ้นสุดโดยคงเครดิตเดิมและผ่อนยอดค้างตามกำลัง คลังแผ่นดินเริ่มที่ 30 เหรียญเงิน", "ขึ้นครองราชย์: รับ 60 เหรียญเงินต่อปีเต็มแทนค่าจ้าง พักเรียนและฝึกกับอาจารย์ จบงานใช้หนี้ คงเครดิตและผ่อนยอดค้างตามกำลัง คลังเริ่มที่ 30 เหรียญเงิน"],
    ["เมื่อถูกคุมขังจะถูกริบเงินครึ่งหนึ่งของยอดที่เหลือโดยปัดลง และรับโทษสองปีเต็ม", "จำคุก 2 ปีเต็ม ริบครึ่งหนึ่งของเงินที่เหลือ (ปัดลง)"],
    ["และรับภาระทำงานให้ตระกูลในอัสราครบหนึ่งปีที่เข้าเงื่อนไขแทนงานปกติ", "และรับใช้ตระกูลในอัสรา 1 ปีเต็มที่เข้าเกณฑ์แทนงานปกติ"],
    ["คงสถานะโสดไว้ ตระกูลจะเสนอการสมรสได้อีกครั้งในปี", "ยังโสด รับข้อเสนอใหม่ได้ในปี"],
    ["ต่อปี ก่อนหักค่าใช้จ่าย", "/ปี ก่อนหักค่าใช้จ่าย"],
    ["ผู้สมัครใหม่เริ่มที่แรงก์ F", "สมาชิกใหม่เริ่มขั้น F"],
    ["ไม่มีตำแหน่งว่างปีนี้ ลองตรวจสอบอีกครั้งปีหน้า", "ปีนี้ไม่มีที่ว่าง ลองใหม่ปีหน้า"],
    ["ทำโครงการได้หนึ่งครั้งต่อปี ไม่มีค่าจ้างรายปีเพิ่ม", "1 โครงการ/ปี ไม่มีเงินปีเพิ่ม"],
    ["หากล้มเหลว ไม่ได้รางวัลและไม่คืนเงิน", "ล้มเหลว: อดรางวัล ไม่คืนเงิน"],
    ["ฝึกหนึ่งปีที่เข้าเงื่อนไขแล้วทดสอบด้วยตนเอง ผ่านแน่นอนเมื่อครบเงื่อนไข", "ฝึก 1 ปีที่เข้าเกณฑ์ แล้วทดสอบเอง ผ่านแน่นอนเมื่อครบเงื่อนไข"],
    ["งานนี้แทนงานปกติโดยไม่มีค่าจ้างและคืนสิทธิยื่นคำร้อง การเจ็บป่วย ถูกคุมขัง ทำงานใช้หนี้ หรือเรียนเต็มเวลาจะเลื่อนกำหนด", "รับใช้แทนงานโดยไม่มีค่าจ้าง ได้สิทธิยื่นคำร้องคืน เจ็บป่วย ถูกขัง ทำงานใช้หนี้ หรือเรียนเต็มเวลาเลื่อนกำหนด"],
    ["เริ่มได้เครดิตในปีที่ผ่านไปและเข้าเงื่อนไขถัดไป ไม่ใช่ทันทีที่รับสัญญา การเรียน เจ็บป่วย ย้ายถิ่นหรือเปลี่ยนงานพักสัญญา ออกก่อนครบสัญญายังคงเครดิตที่ได้ หนี้ที่ยังไม่ชำระเปลี่ยนเป็นผ่อนตามกำลัง ไม่มีค่าธรรมเนียมออกจากสัญญา", "เริ่มลดหนี้ปีถัดไปที่เข้าเกณฑ์ พักเมื่อเรียน เจ็บป่วย ย้ายถิ่นหรือเปลี่ยนงาน ออกก่อนยังคงเครดิต ผ่อนยอดค้างตามกำลัง ไม่มีค่าออก"],
    ["พักเมื่อเดือดร้อนหรือเรียนมหาวิทยาลัย ไม่หักเงินออมเดิม", "เดือดร้อนหรือเรียนมหาวิทยาลัยพักหนี้ ไม่หักเงินออม"],
    ["ไม่ยึดเงินออมส่วนตัวหรือทรัพย์สินที่ไม่มีจริง", "ไม่ยึดเงินออมหรือทรัพย์ที่ไม่มีจริง"],
  ],
};

export function shortOptionText(full: string, language: Language): string {
  let text = shortDecisionText(full, language);
  for (const [source, short] of phrases[language]) text = text.replace(source, short);
  return language === "en"
    ? text.replace(/^Pay (\d+) personal silver to fulfil this request\.$/, "Pay $1 from personal silver.")
        .replace(/^Answer in K(\d+)\. No refusal is recorded\.$/, "Due K$1; no refusal.")
    : text.replace(/^จ่ายจากเงินส่วนตัว (\d+) เหรียญเพื่อทำตามคำขอ$/, "จ่ายเงินส่วนตัว $1 เหรียญเงิน")
        .replace(/^ตอบในปี K(\d+) โดย(?:ไม่ถูกนับ|ไม่นับ)ว่าปฏิเสธ$/, "ตอบ K$1 ไม่นับว่าปฏิเสธ");
}
