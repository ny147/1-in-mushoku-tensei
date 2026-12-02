import type { Language } from "../game/types";

// Court cards often use the same localized sentence before and after a choice.
// Match the resolved text so stale history and new consequences fall back safely.
const fixed: Record<Language, Map<string, string>> = {
  en: new Map([
    ["A forest teacher sets a worn primer before you. She offers lessons and, once you’re old enough and ready, a recommendation for a scholarship at Ranoa.", "A forest teacher offers lessons and a Ranoa scholarship recommendation once you qualify."],
    ["Your mentor lent you a primer. Choose Read & learn and spend a year in the Great Forest, then visit her again.", "Choose Read & learn for a year in the Great Forest, then revisit your mentor."],
    ["Your mentor lent you a primer. Choose Read & learn and spend a year in the Great Forest, then visit her again. If Ranoa offers a place before the letter is ready, you can defer and apply again later.", "Choose Read & learn for a year in the Great Forest, then revisit your mentor. If admission comes first, defer and reapply."],
    ["Your mentor has an envelope for Ranoa on her desk. Beside it is a request for help sorting seedlings at the forest nursery.", "Your mentor has a Ranoa letter and a nursery job to offer."],
    ["Your mentor assessed you and wrote the letter. Open University admission to use your full scholarship, including travel and living costs.", "Assessed and recommended. Open University admission for full funding, including travel and living costs."],
    ["You agreed to work with the outfitter. Spend an available year in the settlement with Earn a living as your focus, then return for your pay.", "Choose Earn a living for one free year in the settlement, then return for your pay."],
    ["One available year on Earn a living in the settlement is still due. Assigned service and active full-time training take precedence.", "Still due: one free year on Earn a living here. Assigned service and full-time training come first."],
    ["The outfitter closes her ledger. Your work is complete. You can collect the silver or have her cover your university fare to Ranoa.", "Work complete. Take silver or have your fare to Ranoa covered."],
    ["Two wagons left the depot, but the ledger lists three. A clerk slips you a copy before the ink dries.", "Two wagons left. A clerk shows you a ledger listing three."],
    ["You traced the extra entry to a forged receipt. Return to Optional activities when you are ready to report.", "You found a forged receipt. Return to Optional activities to report."],
    ["The forged receipt proves the discrepancy. The clerk’s signed statement would corroborate it, but also identify your witness.", "The receipt proves fraud. A signed statement strengthens the case but names the clerk."],
    ["In the dream, Hitogami draws a cartwheel in the dust. “Keep the oil cart from the ferry today.” You ask why. He wipes the wheel away.", "Hitogami wants today’s oil cart kept from the ferry. He won’t say why."],
    ["The guild needs help sorting supplies. You can take the job and stay enrolled as a student.", "Sort guild supplies while staying enrolled."],
    ["At the Ranoa graduation ceremony, your instructors call your name. Four successful years of study have earned you a degree.", "Four successful study years earned you a Ranoa degree."],
    ["A local teacher offers a practical assessment. Poverty alone is not scholarship eligibility.", "A teacher offers assessment. Poverty alone does not qualify you for a scholarship."],
    ["Admission requires readiness and full funding. Exceptional demonstrated talent can earn tuition, living and travel support.", "Admission needs readiness and full funding. Proven exceptional talent can cover tuition, travel and living costs."],
    ["Study or magic practice and measurable progress are necessary. One failed year brings probation; another ends attendance.", "Study or practice magic and show progress. One failed year means probation; another ends enrollment."],
    ["Qualifications and an actual opening are both required. A new appointment replaces your primary paid occupation.", "You need qualifications and a vacancy. Appointment replaces your main paid job."],
    ["Serving the community takes time and strengthens protection for three years. Persecution and other dangers remain possible.", "Community service takes time and gives 3 years of protection. Persecution and other dangers remain."],
    ["Moving costs money and exposes the household to a year of travel danger. Locality changes with the destination.", "Pay to move to a new locality. Your household faces travel danger for one year."],
    ["A contact offers paid assignments and demands trust, secrecy and service. Membership can expose your family to danger. Refusal is allowed.", "Orsted offers paid work for secrecy, trust and service. Joining puts family at risk. You may refuse."],
    ["Hitogami offers guidance tied to future obligations. Advice can create dependency and dangerous consequences. Refusal is allowed.", "Hitogami’s guidance brings obligations, dependency and danger. You may refuse."],
    ["Defection ends membership, destroys faction trust and creates three years of possible pursuit.", "Leaving ends membership and trust. Pursuit is possible for 3 years."],
    ["Millis recognizes one current spouse. Elsewhere, another marriage requires the acceptance of existing partners. Household support costs increase.", "Millis allows one spouse. Elsewhere, existing partners must agree to another marriage. Support costs rise."],
    ["Assessment can explain observed signs. Appearance alone, including Superd features, is never a diagnosis.", "Assessment explains training signs. Appearance, including Superd features, cannot establish a diagnosis."],
    ["Retirement ends your current wages. Savings, family and recorded work remain. No pension is invented.", "Retirement stops wages. You keep savings, family and work history; there is no pension."],
    ["Choose an ordinary career. No previous skills or rare talent are needed. Qualified applicants can also apply directly through Browse careers.", "Train for ordinary work without prior skills or rare talent. Already qualified? Apply through Browse careers."],
    ["Accept when you are ready. Injury can delay safe placement; your qualification is retained. No vacancy roll is needed.", "Placement is guaranteed. Injury can delay it, but you keep your qualification and can accept when ready."],
    ["Consumed fees are not refundable. Unused borrowed funds cancel debt; unused personal and family contributions return to their owners.", "Spent fees stay spent. Unused loans cancel debt; unused family and personal funds go back to their owners."],
  ]),
  th: new Map([
    ["ครูในป่าวางหนังสือเรียนเล่มเก่าตรงหน้าคุณ เธอเสนอจะสอนให้ และเมื่อคุณอายุถึงเกณฑ์และพร้อมแล้ว เธอจะเขียนจดหมายแนะนำเพื่อขอทุนที่ราโนอา", "ครูในป่าเสนอจะสอนและเขียนจดหมายขอทุนราโนอาให้เมื่อคุณพร้อม"],
    ["ครูให้คุณยืมหนังสือเรียน เลือกอ่านและเรียนรู้ ใช้เวลาหนึ่งปีในป่าใหญ่ แล้วกลับมาพบเธออีกครั้ง", "เลือกอ่านและเรียนรู้ในป่าใหญ่ 1 ปี แล้วกลับไปหาครู"],
    ["ครูให้คุณยืมหนังสือเรียน เลือกอ่านและเรียนรู้ ใช้เวลาหนึ่งปีในป่าใหญ่ แล้วกลับมาพบเธออีกครั้ง หากราโนอาเสนอที่เรียนก่อนจดหมายพร้อม คุณเลื่อนการตัดสินใจและกลับมาสมัครภายหลังได้", "เลือกอ่านและเรียนรู้ในป่าใหญ่ 1 ปี แล้วกลับไปหาครู หากมหาวิทยาลัยเสนอที่เรียนก่อน เลื่อนสมัครได้"],
    ["บนโต๊ะของครูมีซองจดหมายถึงราโนอา ข้างกันนั้นมีใบขอคนช่วยคัดต้นกล้าที่เรือนเพาะชำของชุมชน", "ครูมีจดหมายถึงราโนอาและงานที่เรือนเพาะชำให้เลือก"],
    ["ครูประเมินคุณและเขียนจดหมายให้ เปิดเมนูสมัครมหาวิทยาลัยเพื่อใช้ทุนเต็มจำนวนที่รวมค่าเดินทางและค่าครองชีพ", "ครูประเมินและแนะนำคุณแล้ว เปิดเมนูสมัครมหาวิทยาลัยเพื่อใช้ทุนเต็มจำนวน รวมค่าเดินทางและค่าครองชีพ"],
    ["คุณตกลงทำงานกับเจ้าของร้าน เลือกทำมาหากินเป็นเป้าหมายประจำปีและทำงานในชุมชนหนึ่งปีที่ไม่มีภาระอื่นมาขัด แล้วกลับมารับค่าจ้าง", "เลือกทำมาหากินในชุมชน 1 ปีที่ไม่มีภาระอื่น แล้วกลับมารับค่าจ้าง"],
    ["ยังต้องใช้เวลาอีกหนึ่งปีในชุมชนโดยเลือกทำมาหากิน งานรับใช้ที่ได้รับมอบหมายและการฝึกอาชีพเต็มเวลาต้องทำก่อน", "ยังต้องทำมาหากินในชุมชนอีก 1 ปี งานรับใช้และการฝึกเต็มเวลาต้องทำก่อน"],
    ["เจ้าของร้านปิดสมุดบัญชี คุณทำงานครบแล้ว จะรับเงินหรือให้เธอจ่ายค่าเดินทางไปเรียนที่ราโนอาก็ได้", "งานเสร็จแล้ว เลือกรับเงินหรือค่าเดินทางไปราโนอา"],
    ["เกวียนออกจากคลังสองคัน แต่ในบัญชีลงไว้สามคัน เสมียนแอบส่งสำเนาให้คุณทั้งที่หมึกยังไม่แห้ง", "เกวียนออกไป 2 คัน แต่สำเนาบัญชีที่เสมียนให้ระบุ 3 คัน"],
    ["คุณตามรอยรายการเกินไปจนพบใบรับเสบียงปลอม เมื่อพร้อมส่งรายงานให้กลับไปที่กิจกรรมที่เลือกทำได้", "คุณพบใบรับเสบียงปลอม กลับไปที่กิจกรรมที่เลือกทำได้เพื่อรายงาน"],
    ["ใบรับเสบียงปลอมยืนยันว่ายอดไม่ตรงกัน คำให้การพร้อมลายเซ็นของเสมียนจะช่วยยืนยันหลักฐาน แต่ก็จะเปิดเผยตัวพยาน", "ใบรับเสบียงพิสูจน์การทุจริต คำให้การที่ลงชื่อช่วยยืนยัน แต่เปิดเผยตัวเสมียน"],
    ["ในฝัน ฮิโตงามิวาดวงล้อเกวียนลงบนฝุ่น “วันนี้อย่าให้เกวียนน้ำมันไปถึงท่าเรือ” เมื่อคุณถามว่าทำไม เขาก็ลบรอยล้อทิ้ง", "ฮิโตงามิขอให้รั้งเกวียนน้ำมันไม่ให้ถึงท่าเรือวันนี้ แต่ไม่บอกเหตุผล"],
    ["กิลด์ต้องการคนช่วยจัดเสบียง คุณรับงานนี้ได้และยังมีสถานะเป็นนักศึกษา", "ช่วยกิลด์จัดเสบียงได้โดยยังเป็นนักศึกษา"],
    ["ในพิธีจบการศึกษาที่ราโนอา อาจารย์ขานชื่อคุณ การเรียนครบสี่ปีตามเกณฑ์ทำให้คุณได้รับปริญญา", "คุณเรียนผ่านครบ 4 ปีและได้รับปริญญาจากราโนอา"],
    ["ครูในชุมชนเสนอตรวจความสามารถจากการปฏิบัติจริง ความยากจนเพียงอย่างเดียวไม่ใช่คุณสมบัติรับทุน", "ครูเสนอประเมินความสามารถ ความยากจนอย่างเดียวไม่ทำให้ได้ทุน"],
    ["การเข้าเรียนต้องมีความพร้อมและทุนเพียงพอ ผู้มีพรสวรรค์โดดเด่นที่พิสูจน์ความสามารถแล้วอาจได้รับทุนค่าเรียน ค่าครองชีพ และค่าเดินทาง", "ต้องพร้อมและมีทุนครบ พรสวรรค์โดดเด่นที่พิสูจน์แล้วอาจได้ทุนค่าเรียน ค่าเดินทาง และค่าครองชีพ"],
    ["คุณต้องมุ่งเรียนหรือฝึกเวทพร้อมแสดงความก้าวหน้า ปีที่ไม่ผ่านครั้งแรกเป็นช่วงภาคทัณฑ์ หากไม่ผ่านอีกครั้งจะต้องยุติการเรียน", "ต้องเรียนหรือฝึกเวทให้ก้าวหน้า ไม่ผ่านปีแรกติดภาคทัณฑ์ ไม่ผ่านอีกต้องออก"],
    ["คุณต้องมีคุณสมบัติและมีตำแหน่งว่างจริง การรับงานใหม่จะแทนที่อาชีพหลักที่รับค่าจ้างอยู่", "ต้องมีคุณสมบัติครบและตำแหน่งว่าง งานใหม่จะแทนงานหลักที่มีค่าจ้าง"],
    ["การช่วยงานชุมชนต้องใช้เวลาและช่วยให้ได้รับความคุ้มครองสามปี แต่การกดขี่และอันตรายอื่นยังอาจเกิดขึ้นได้", "งานชุมชนใช้เวลาและช่วยคุ้มครอง 3 ปี ยังเสี่ยงถูกกดขี่และเผชิญอันตรายอื่น"],
    ["การย้ายถิ่นมีค่าใช้จ่ายและทำให้ครัวเรือนเผชิญอันตรายระหว่างเดินทางหนึ่งปี สถานที่อยู่อาศัยจะเปลี่ยนตามจุดหมาย", "จ่ายเงินเพื่อย้ายถิ่น ครัวเรือนเสี่ยงภัยจากการเดินทาง 1 ปี"],
    ["ผู้ติดต่อเสนองานมีค่าตอบแทน โดยต้องการความไว้ใจ การรักษาความลับ และการรับใช้ การเข้าร่วมอาจทำให้ครอบครัวเผชิญอันตราย คุณมีสิทธิ์ปฏิเสธ", "ออร์สเตดเสนองานมีค่าจ้าง ต้องรักษาความลับ ความไว้ใจ และรับใช้ ครอบครัวอาจเสี่ยง ปฏิเสธได้"],
    ["ฮิโตงามิเสนอคำแนะนำที่ผูกกับหน้าที่ในอนาคต คำแนะนำอาจสร้างการพึ่งพาและผลอันตราย คุณมีสิทธิ์ปฏิเสธ", "คำชี้แนะของฮิโตงามิมาพร้อมหน้าที่ เสี่ยงต้องพึ่งพาเขาและเผชิญอันตราย ปฏิเสธได้"],
    ["การถอนตัวทำให้สมาชิกภาพสิ้นสุด สูญเสียความไว้ใจของฝ่าย และเสี่ยงถูกไล่ล่าสามปี", "ออกจากฝ่ายจะเสียสมาชิกภาพและความไว้ใจ อาจถูกตามล่านาน 3 ปี"],
    ["มิลิสยอมรับคู่สมรสปัจจุบันเพียงคนเดียว ในพื้นที่อื่น การสมรสเพิ่มต้องได้รับการยอมรับจากคู่เดิม ภาระค่าเลี้ยงดูจะเพิ่มขึ้น", "มิลลิสให้มีคู่สมรสคนเดียว ที่อื่นต้องได้ความยินยอมจากคู่เดิม ค่าเลี้ยงดูเพิ่มขึ้น"],
    ["การประเมินอาจอธิบายสัญญาณที่สังเกตพบได้ รูปลักษณ์เพียงอย่างเดียว รวมถึงลักษณะของเผ่าสเปิร์ด ไม่ใช่ข้อวินิจฉัย", "ประเมินได้จากสัญญาณขณะฝึก รูปลักษณ์รวมถึงลักษณะของซูเปิร์ดใช้วินิจฉัยไม่ได้"],
    ["การเกษียณทำให้ค่าจ้างปัจจุบันสิ้นสุด เงินออม ครอบครัว และประวัติการทำงานยังคงอยู่ โดยไม่มีบำนาญที่ไม่ได้บันทึกไว้", "เกษียณแล้วหยุดรับค่าจ้าง ยังมีเงินออม ครอบครัว และประวัติงาน ไม่มีบำนาญ"],
    ["เลือกอาชีพทั่วไป เริ่มได้โดยไม่ต้องมีทักษะเดิมหรือพรสวรรค์พิเศษ หากมีคุณสมบัติครบแล้ว สามารถสมัครงานได้โดยตรงจากเมนูดูอาชีพ", "ฝึกอาชีพทั่วไปได้โดยไม่ต้องมีทักษะหรือพรสวรรค์ ถ้าคุณสมบัติครบ สมัครผ่านเมนูดูอาชีพได้เลย"],
    ["รับงานเมื่อพร้อม อาการบาดเจ็บอาจทำให้ต้องรอฟื้นตัว แต่คุณวุฒิยังคงอยู่ ไม่ต้องรอตำแหน่งว่าง", "รับรองตำแหน่งงาน บาดเจ็บอาจต้องรอ แต่คุณวุฒิยังอยู่ รับงานได้เมื่อพร้อม"],
    ["ค่าที่ใช้ไปแล้วไม่คืน เงินกู้ที่ยังไม่ได้ใช้จะหักคืนหนี้ ส่วนเงินส่วนตัวและครอบครัวที่ยังไม่ใช้จะคืนให้เจ้าของ", "ค่าที่ใช้แล้วไม่คืน เงินกู้ที่เหลือตัดหนี้ เงินส่วนตัวและครอบครัวที่เหลือคืนเจ้าของ"],
  ]),
};

const amounts: Record<Language, readonly (readonly [RegExp, string])[]> = {
  en: [
    [/^A local tutor offers a single lesson\. It costs (\d+) silver, paid entirely from family education funds\. The fund has (.+?) silver\. /, "One lesson costs $1 silver from family education funds. Balance $2 silver. "],
    [/^You worked through a passage with the tutor\. /, "Reading lesson complete. "],
    [/^You practiced (.+?) with the tutor\. /, "Completed a $1 lesson. "],
    [/^You sorted seedlings for the nursery and earned (\d+) silver\. The mentorship is complete\.$/, "Nursery work paid $1 silver and completed your mentorship."],
    [/^An outfitter in Rikarisu needs help weighing cargo and checking straps\. She offers (\d+) silver for a year’s work, or adds to your pay to cover the (\d+)-silver fare when you enroll at Ranoa\.$/, "Work a year in Rikarisu for $1 silver or the $2-silver fare when you enroll at Ranoa."],
    [/^You collected (\d+) silver from the outfitter and closed the agreement\.$/, "Agreement complete. You collected $1 silver."],
    [/^The outfitter set aside your (\d+)-silver fare\. Open University admission from this settlement when ready\. Admission, tuition and living costs still apply\.$/, "Apply from this settlement to use your $1-silver fare credit. Admission, tuition and living costs remain."],
    [/^You delivered the receipt and the signed statement\. Faction trust \+(\d+)\.$/, "Receipt and signed statement delivered. Trust +$1."],
    [/^You delivered the receipt and withheld the clerk’s name\. Faction trust \+(\d+)\.$/, "Receipt delivered, witness unnamed. Trust +$1."],
    [/^You persuaded the driver to wait until morning\. Faction trust \+(\d+)\.$/, "The driver agreed to wait until morning. Trust +$1."],
    [/^Earn (\d+) silver when the next year advances\. This job delays graduation by one year without adding academic probation\. Normal living costs still apply\.$/, "Earn $1 silver next year. Graduate a year later, with no new probation; normal living costs apply."],
  ],
  th: [
    [/^ครูในชุมชนเสนอให้เรียนพิเศษหนึ่งครั้ง ค่าเรียน (\d+) เหรียญเงินจ่ายจากทุนการศึกษาของครอบครัวทั้งหมด ตอนนี้มีทุน (.+?) เหรียญเงิน /, "เรียนได้ 1 ครั้ง ใช้ทุนการศึกษาของครอบครัว $1 เหรียญเงิน ยอดทุน $2 เหรียญเงิน "],
    [/^คุณอ่านบทเรียนกับครูจนเข้าใจ /, "เรียนการอ่านเสร็จแล้ว "],
    [/^คุณฝึก(.+?)กับครู /, "เรียน$1เสร็จแล้ว "],
    [/^คุณช่วยคัดต้นกล้าที่เรือนเพาะชำและได้รับ (\d+) เหรียญเงิน การเรียนกับครูสิ้นสุดลงแล้ว$/, "จบการเรียนกับครู ได้ค่าคัดต้นกล้า $1 เหรียญเงิน"],
    [/^เจ้าของร้านจัดเสบียงในริคาริสุต้องการคนช่วยชั่งสินค้าและตรวจสายรัด เธอเสนอค่าจ้าง (\d+) เหรียญเงินสำหรับการทำงานหนึ่งปี หรือจะสมทบให้พอจ่ายค่าเดินทาง (\d+) เหรียญเงินเมื่อคุณเข้าเรียนที่ราโนอา$/, "ทำงานที่ริคาริสุ 1 ปี รับ $1 เหรียญเงินหรือค่าเดินทาง $2 เหรียญเงินเมื่อเข้าเรียนที่ราโนอา"],
    [/^คุณรับเงิน (\d+) เหรียญเงินจากเจ้าของร้านและจบข้อตกลง$/, "จบข้อตกลง รับค่าจ้าง $1 เหรียญเงิน"],
    [/^เจ้าของร้านกันเงิน (\d+) เหรียญเงินไว้จ่ายค่าเดินทางให้คุณ เมื่อพร้อมให้เปิดเมนูสมัครมหาวิทยาลัยจากชุมชนนี้ คุณยังต้องจ่ายค่าสมัคร ค่าเรียน และค่าครองชีพ$/, "สมัครจากชุมชนนี้เพื่อใช้สิทธิ์ค่าเดินทาง $1 เหรียญเงิน ยังต้องจ่ายค่าสมัคร ค่าเรียน และค่าครองชีพ"],
    [/^คุณส่งใบรับเสบียงพร้อมคำให้การที่ลงลายเซ็น ความไว้วางใจของฝ่าย \+(\d+)$/, "ส่งใบรับเสบียงและคำให้การที่ลงชื่อแล้ว ความไว้วางใจ +$1"],
    [/^คุณส่งใบรับเสบียงโดยปกปิดชื่อเสมียน ความไว้วางใจของฝ่าย \+(\d+)$/, "ส่งใบรับเสบียงโดยปิดชื่อพยาน ความไว้วางใจ +$1"],
    [/^คุณเกลี้ยกล่อมให้คนขับรอจนถึงเช้า ความไว้วางใจของฝ่าย \+(\d+)$/, "คนขับยอมรอถึงเช้า ความไว้วางใจ +$1"],
    [/^รับ (\d+) เหรียญเงินเมื่อเข้าสู่ปีถัดไป งานนี้เลื่อนการเรียนจบออกไปหนึ่งปีโดยไม่เพิ่มโทษภาคทัณฑ์ ค่าใช้จ่ายประจำปียังคงตามปกติ$/, "รับ $1 เหรียญเงินปีหน้า จบช้า 1 ปี ไม่เพิ่มภาคทัณฑ์ ยังจ่ายค่าครองชีพตามปกติ"],
  ],
};

export function sharedShortText(full: string, language: Language): string {
  const exact = fixed[language].get(full);
  if (exact) return exact;
  for (const [pattern, summary] of amounts[language]) {
    if (pattern.test(full)) return full.replace(pattern, summary);
  }
  return full;
}
