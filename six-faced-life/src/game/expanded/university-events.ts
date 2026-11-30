import type { ExpandedLife } from "../types";
import { STUDENT_GUILD_PAY } from "./balance";
import { courtCard, courtOption } from "./crown-service";
import { canBookGuildJob } from "./education";

export function universityDecision(life: ExpandedLife) {
  const id = life.pending;
  if (id === "expanded.guild-jobs" && life.expansion.optionalActivity === id && canBookGuildJob(life)) {
    const card = courtCard(id, ["Guild jobs", "งานพิเศษของกิลด์"], [
      "The guild needs help sorting supplies. You can take the job and stay enrolled as a student.",
      "กิลด์ต้องการคนช่วยจัดเสบียง คุณรับงานนี้ได้และยังมีสถานะเป็นนักศึกษา",
    ]);
    courtOption(card, "accept", ["Help sort guild supplies", "ช่วยจัดเสบียงให้กิลด์"], [
      `Earn ${STUDENT_GUILD_PAY} silver when the next year advances. This job delays graduation by one year without adding academic probation. Normal living costs still apply.`,
      `รับ ${STUDENT_GUILD_PAY} เหรียญเงินเมื่อเข้าสู่ปีถัดไป งานนี้เลื่อนการเรียนจบออกไปหนึ่งปีโดยไม่เพิ่มโทษภาคทัณฑ์ ค่าใช้จ่ายประจำปียังคงตามปกติ`,
    ]);
    courtOption(card, "later", ["Leave the guild board", "ออกจากกระดานงานกิลด์"], [
      "You leave the job on the board.", "คุณยังไม่รับงานจากกระดาน",
    ]);
    return card;
  }
  if (id === "expanded.university-graduation" && life.expansion.education.stage === "graduated") {
    const card = courtCard(id, ["University graduation", "สำเร็จการศึกษาจากมหาวิทยาลัย"], [
      "At the Ranoa graduation ceremony, your instructors call your name. Four successful years of study have earned you a degree.",
      "ในพิธีจบการศึกษาที่ราโนอา อาจารย์ขานชื่อคุณ การเรียนครบสี่ปีตามเกณฑ์ทำให้คุณได้รับปริญญา",
    ]);
    courtOption(card, "accept", ["Accept your diploma", "รับใบปริญญา"], [
      "You accept your diploma from Ranoa University.", "คุณรับใบปริญญาจากมหาวิทยาลัยราโนอา",
    ]);
    return card;
  }
  return null;
}
