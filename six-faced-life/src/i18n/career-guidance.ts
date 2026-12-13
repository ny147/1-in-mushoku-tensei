import type { Language } from "../game/types";

const guidance: Record<string, [string, string]> = {
  age: ["Applications open at age 15.", "สมัครงานได้เมื่ออายุ 15 ปี"],
  health: [
    "Choose Slow down to recover health.",
    "เลือกผ่อนจังหวะชีวิตเพื่อฟื้นฟูสุขภาพ",
  ],
  knowledge: [
    "Choose Read & learn as your yearly focus.",
    "เลือกอ่านและเรียนรู้เป็นเป้าหมายประจำปี",
  ],
  capital: ["Save wages for the entry fee.", "เก็บค่าจ้างไว้จ่ายค่าเริ่มงาน"],
  equipment: [
    "Save for equipment. Eligible family funds count too.",
    "เก็บเงินซื้ออุปกรณ์ เงินครอบครัวที่ใช้ได้ก็นับรวมด้วย",
  ],
  magic: [
    "Choose Practice magic and keep studying the same discipline.",
    "เลือกฝึกเวทมนตร์และเรียนสาขาเดิมอย่างต่อเนื่อง",
  ],
  healing: [
    "Select Healing and choose Practice magic.",
    "เลือกสาขารักษาแล้วฝึกเวทมนตร์",
  ],
  sword: [
    "Train with a sword. Your strongest style counts.",
    "เลือกฝึกดาบ นับวิชาที่มีประสบการณ์สูงสุด",
  ],
  skill: ["Practice magic or train with a sword.", "ฝึกเวทมนตร์หรือฝึกดาบ"],
  combat: [
    "Build XP in one sword style or your selected magic discipline.",
    "สะสมประสบการณ์วิชาดาบหนึ่งสายหรือเวทสาขาที่เลือก",
  ],
  instruction: [
    "Open Seek instruction in Optional activities.",
    "เปิดหาผู้สอนในกิจกรรมที่เลือกทำได้",
  ],
  "millis-traineeship": [
    "Travel to Millis and complete six units of the priest traineeship on this path.",
    "เดินทางไปมิลิสแล้วฝึกนักบวชในสายนี้ให้ครบ 6 หน่วย",
  ],
  "career-years": [
    "Stay employed in this branch as years pass.",
    "ทำงานในสายนี้ต่อเนื่องไปแต่ละปี",
  ],
  "work-units": [
    "Each working year adds 1. Earn a living adds 2 instead.",
    "ปีที่ทำงานได้ 1 หน่วย เลือกทำมาหากินจะได้ 2 หน่วย",
  ],
  milestones: [
    "Complete a project in Optional activities → Career work. You can attempt one per year.",
    "ทำโครงการให้สำเร็จในกิจกรรมที่เลือกทำได้ → งานประจำสายอาชีพ ลองได้ปีละครั้ง",
  ],
  requests: [
    "Adventuring adds 4 requests per working year, or 6 with Earn a living. Career work adds more.",
    "นักผจญภัยทำได้ปีละ 4 คำขอ หรือ 6 เมื่อเลือกทำมาหากิน รับเพิ่มได้ในงานประจำสายอาชีพ",
  ],
  service: [
    "Work as a guard or knight, or complete martial projects in Career work.",
    "ทำงานยามหรืออัศวิน หรือทำโครงการสายทหารในงานประจำสายอาชีพ",
  ],
  "knight-years": [
    "Work as a knight for five years.",
    "ทำงานเป็นอัศวินให้ครบ 5 ปี",
  ],
  patron: [
    "A patron at birth or 30 reputation qualifies.",
    "มีผู้อุปถัมภ์แต่เกิดหรือสะสมชื่อเสียงให้ถึง 30",
  ],
  reputation: [
    "Paid work builds public reputation each year.",
    "ทำงานรับค่าจ้างเพื่อสะสมชื่อเสียงทุกปี",
  ],
  vacancy: [
    "Check Browse careers again next year. Openings change yearly.",
    "กลับมาดูอาชีพปีหน้า ตำแหน่งว่างเปลี่ยนทุกปี",
  ],
  degree: [
    "Open University admission and complete four successful study years.",
    "เลือกสมัครมหาวิทยาลัยและเรียนผ่านให้ครบ 4 ปี",
  ],
  research: [
    "Graduate, reach 500 total magic XP, then use Career work as a Magic Teacher to undertake research.",
    "เรียนจบและสะสมประสบการณ์เวทรวม 500 แล้วทำวิจัยในงานประจำสายอาชีพขณะเป็นครูเวทมนตร์",
  ],
  teaching: [
    "Work as a Magic Teacher or Sword Instructor.",
    "ทำงานเป็นครูเวทมนตร์หรือครูสอนดาบ",
  ],
};

export function careerHint(id: string, language: Language) {
  return guidance[id]?.[language === "th" ? 1 : 0];
}
