import type { Choice, ExpandedLife } from "../types";
import { draw } from "./random";
import { courtCard, courtOption } from "./crown-service";

type Pair = readonly [string, string];
type Path = [Pair, Pair, Pick<Choice, "effects" | "coins" | "magicXp" | "swordXp">];
type Memory = [Pair, Pair, Path, Path];
type Background = { name: Pair; memories: [Memory, Memory, Memory] };

const insight = { effects: { knowledge: 4 } };
const connection = { effects: { bonds: 4 } };
const joy = { effects: { happiness: 5 } };
const rest = { effects: { health: 4 } };
const practice = { magicXp: 8 };
const pay = { coins: 8 };
const training = { swordXp: 8 };

export const backgrounds: Background[] = [
  { name: ["Doctor", "แพทย์"], memories: [
    [["A doll on rounds", "ตรวจไข้ให้ตุ๊กตา"],
     ["A child brings you a rag doll with a fever. You remember kneeling beside small patients so they could see your face.", "เด็กคนหนึ่งอุ้มตุ๊กตาผ้าตัวร้อนมาหา คุณจำได้ว่าเคยย่อตัวลงให้คนไข้ตัวน้อยมองเห็นหน้าคุณ"],
     [["Ask the doll what hurts", "ถามตุ๊กตาว่าเจ็บตรงไหน"], ["Its shy owner answers for it and stays to play.", "เจ้าของขี้อายตอบแทนตุ๊กตาแล้วอยู่เล่นด้วยกัน"], connection],
     [["Draw a patient chart", "วาดใบบันทึกอาการ"], ["You invent a little picture for each symptom.", "คุณคิดรูปเล็ก ๆ แทนอาการแต่ละอย่าง"], insight]],
    [["The healer’s hands", "มือของนักรักษา"],
     ["A healer calls up a soft light. In your old ward you watched a screen for the same steady rhythm.", "นักรักษาเรียกแสงนวลออกมา จังหวะสม่ำเสมอนั้นคล้ายภาพบนจอในหอผู้ป่วยที่คุณเคยทำงาน"],
     [["Trace the pulse of mana", "จับจังหวะมานา"], ["Your own mana holds a steadier beat.", "มานาของคุณไหลสม่ำเสมอขึ้น"], practice],
     [["Sit with those waiting", "นั่งกับคนที่รอตรวจ"], ["You learn the names behind the anxious faces.", "คุณได้รู้จักชื่อของผู้คนที่นั่งรอด้วยความกังวล"], connection]],
    [["After the night shift", "หลังเวรดึก"],
     ["At dawn a weary healer is still working. You remember falling asleep over a bowl of soup after a shift.", "ฟ้าสางแล้วแต่นักรักษาที่อ่อนล้ายังทำงานอยู่ คุณนึกถึงครั้งที่เผลอหลับคาชามซุปหลังออกเวร"],
     [["Take over the records", "รับช่วงทำบันทึก"], ["The clinic pays you for a morning of careful notes.", "คลินิกจ่ายค่าจ้างให้คุณที่ช่วยจดบันทึกตลอดเช้า"], pay],
     [["Share a quiet breakfast", "ชวนกินมื้อเช้าเงียบ ๆ"], ["A slow meal gives you both a chance to recover.", "มื้ออาหารที่ไม่เร่งรีบช่วยให้ทั้งคู่ได้พักฟื้น"], rest]],
  ] },
  { name: ["Engineer", "วิศวกร"], memories: [
    [["The crooked wheel", "ล้อที่เอียง"],
     ["A toy cart always veers left. A drawing table and a silver ruler flash through your mind.", "รถของเล่นเลี้ยวซ้ายเองเสมอ ภาพโต๊ะเขียนแบบกับไม้บรรทัดสีเงินแวบเข้ามา"],
     [["Measure the axle", "วัดเพลา"], ["A thread shows you where the two sides differ.", "เส้นด้ายช่วยให้คุณเห็นว่าสองข้างต่างกันตรงไหน"], insight],
     [["Make a winding racecourse", "ทำสนามแข่งคดเคี้ยว"], ["The little cart wins every left turn.", "รถคันจิ๋วชนะทุกโค้งซ้าย"], joy]],
    [["One change at a time", "เปลี่ยนทีละอย่าง"],
     ["A mage repeats a flickering spell. You remember rows of prototypes, each a little different.", "นักเวทร่ายคาถาที่ติด ๆ ดับ ๆ ซ้ำไปมา คุณนึกถึงต้นแบบหลายชิ้นที่ต่างกันทีละนิด"],
     [["Vary the mana flow", "ปรับการไหลของมานา"], ["You find a rhythm that keeps your spell steady.", "คุณพบจังหวะที่ทำให้คาถาคงที่"], practice],
     [["Sketch the variations", "ร่างภาพแต่ละแบบ"], ["A pattern emerges across the drawings.", "คุณมองเห็นแบบแผนจากภาพร่างหลายใบ"], insight]],
    [["The dry fountain", "น้ำพุที่แห้งเหือด"],
     ["A fountain coughs once and stops. You remember the sound of a pump in your old workshop.", "น้ำพุพ่นน้ำครั้งเดียวแล้วหยุด เสียงนั้นทำให้คุณนึกถึงปั๊มในโรงงานเก่า"],
     [["Accept the repair job", "รับจ้างซ่อม"], ["The keeper pays when water arcs over the basin again.", "ผู้ดูแลจ่ายค่าซ่อมเมื่อน้ำพุพุ่งเหนืออ่างอีกครั้ง"], pay],
     [["Try a spell instead", "ลองใช้เวทมนตร์"], ["You learn to lift a thin stream with very little mana.", "คุณฝึกยกสายน้ำเล็ก ๆ ด้วยมานาเพียงนิดเดียว"], practice]],
  ] },
  { name: ["Teacher", "ครู"], memories: [
    [["A lesson in pebbles", "บทเรียนจากก้อนกรวด"],
     ["A playmate keeps skipping seven. You remember a classroom full of raised hands.", "เพื่อนเล่นนับข้ามเลขเจ็ดทุกครั้ง คุณนึกถึงห้องเรียนที่เต็มไปด้วยมือเล็ก ๆ ที่ยกขึ้น"],
     [["Count stones together", "นับก้อนหินด้วยกัน"], ["Your friend asks for another lesson tomorrow.", "เพื่อนขอให้คุณสอนอีกในวันพรุ่งนี้"], connection],
     [["Invent a counting rhyme", "แต่งกลอนนับเลข"], ["You discover how rhythm helps a lesson stick.", "คุณค้นพบว่าจังหวะช่วยให้จำบทเรียนได้อย่างไร"], insight]],
    [["The back row", "แถวหลังสุด"],
     ["A young reader hides a page. You recognize the silence of a pupil afraid of making mistakes.", "เด็กคนหนึ่งซ่อนหน้าหนังสือ คุณจำความเงียบของนักเรียนที่กลัวอ่านผิดได้ดี"],
     [["Read a line wrong first", "ลองอ่านผิดให้ฟังก่อน"], ["The child laughs and gently corrects you.", "เด็กหัวเราะแล้วช่วยแก้คำผิดให้คุณเบา ๆ"], connection],
     [["Draw a story in the margin", "วาดนิทานที่ขอบหน้า"], ["Soon the two of you are laughing at a very round dragon.", "ไม่นานทั้งคู่ก็หัวเราะกับมังกรตัวกลมดิ๊ก"], joy]],
    [["A borrowed blackboard", "กระดานที่ยืมมา"],
     ["A shopkeeper wants lessons for the local children. Chalk dust on your sleeve feels familiar.", "เจ้าของร้านอยากให้คุณสอนเด็กในละแวกนี้ ฝุ่นชอล์กบนแขนเสื้อช่างคุ้นเคย"],
     [["Offer paid lessons", "รับสอนพิเศษ"], ["The shopkeeper pays for a week of sums.", "เจ้าของร้านจ่ายค่าเรียนเลขหนึ่งสัปดาห์"], pay],
     [["Train the oldest pupil to teach", "ฝึกลูกศิษย์คนโตให้สอนเพื่อน"], ["Explaining your method teaches you something too.", "การอธิบายวิธีสอนทำให้คุณได้เรียนรู้ไปด้วย"], insight]],
  ] },
  { name: ["Businessperson", "นักธุรกิจ"], memories: [
    [["Three for a copper", "สามชิ้นหนึ่งเหรียญ"],
     ["A fruit seller bundles bruised pears together. You remember pricing the last goods on a shelf.", "แม่ค้าจัดลูกแพร์ช้ำขายเป็นชุด คุณนึกถึงการตั้งราคาสินค้าชิ้นสุดท้ายบนชั้น"],
     [["Compare the bundles", "เปรียบเทียบแต่ละชุด"], ["You learn how size can disguise a poor bargain.", "คุณเรียนรู้ว่าขนาดอาจทำให้ของดูคุ้มเกินจริง"], insight],
     [["Help call out the offer", "ช่วยร้องขาย"], ["The seller saves the sweetest pear for you.", "แม่ค้าเก็บลูกที่หวานที่สุดไว้ให้คุณ"], joy]],
    [["The empty stall", "แผงที่ว่างเปล่า"],
     ["Two traders want the same stall. You remember long meetings over a single contract.", "พ่อค้าสองคนอยากได้แผงเดียวกัน คุณนึกถึงการประชุมยาวนานเพื่อสัญญาฉบับเดียว"],
     [["Negotiate a morning shift", "เจรจาแบ่งกะเช้า"], ["Both traders greet you warmly when they change shifts.", "พ่อค้าทั้งสองทักคุณอย่างเป็นมิตรตอนเปลี่ยนกะ"], connection],
     [["Find a second stall for a fee", "รับค่าจ้างหาอีกแผง"], ["A nearby vacancy earns you a finder’s fee.", "คุณได้ค่านายหน้าจากแผงว่างใกล้ ๆ"], pay]],
    [["A handshake at dusk", "จับมือยามพลบค่ำ"],
     ["A merchant asks you to value a shipment. You remember your first sale and the customer who came back.", "พ่อค้าขอให้คุณตีราคาสินค้า คุณนึกถึงการขายครั้งแรกและลูกค้าที่กลับมาอีก"],
     [["Bargain for a commission", "ต่อรองค่านายหน้า"], ["Your share arrives with the first sale.", "คุณได้รับส่วนแบ่งทันทีที่ขายได้"], pay],
     [["Introduce a trusted buyer", "แนะนำผู้ซื้อที่ไว้ใจได้"], ["You leave with two invitations to dinner.", "คุณได้รับคำเชิญไปกินมื้อเย็นถึงสองบ้าน"], connection]],
  ] },
  { name: ["Athlete", "นักกีฬา"], memories: [
    [["A line in the dust", "เส้นบนพื้นดิน"],
     ["Children draw a finish line. For a moment you hear a crowd chanting your name.", "เด็ก ๆ ขีดเส้นชัยบนพื้น ชั่วขณะหนึ่งคุณได้ยินเสียงคนดูตะโกนชื่อคุณ"],
     [["Set a gentle pace", "วิ่งเหยาะ ๆ ให้ได้จังหวะ"], ["You finish with breath to spare.", "คุณเข้าเส้นชัยโดยยังมีแรงเหลือ"], rest],
     [["Run beside the slowest child", "วิ่งคู่กับเด็กที่ช้าที่สุด"], ["You cross the line hand in hand.", "คุณจับมือกันข้ามเส้นชัย"], connection]],
    [["The old warmup", "ท่าอบอุ่นร่างกายที่คุ้นเคย"],
     ["A practice yard echoes with footsteps. Your feet remember a drill from another life.", "เสียงก้าวเท้าดังก้องลานฝึก เท้าของคุณยังจำแบบฝึกจากชาติก่อนได้"],
     [["Join the footwork drill", "เข้าร่วมฝึกก้าวเท้า"], ["Your balance improves during sword practice.", "คุณทรงตัวได้ดีขึ้นเวลาฝึกดาบ"], training],
     [["Lead a stretching circle", "นำกลุ่มยืดกล้ามเนื้อ"], ["The stiffness in your legs eases.", "อาการตึงขาของคุณคลายลง"], rest]],
    [["One more round", "อีกสักรอบ"],
     ["A friendly contest stirs the nerves you used to feel before a final.", "การแข่งขันกระชับมิตรทำให้คุณตื่นเต้นเหมือนก่อนลงแข่งรอบชิง"],
     [["Enter the agility trial", "ลงแข่งทดสอบความคล่องตัว"], ["The quick turns carry over into your sword drills.", "การเปลี่ยนทิศอย่างรวดเร็วช่วยให้คุณฝึกดาบได้ดีขึ้น"], training],
     [["Coach a nervous newcomer", "ช่วยฝึกให้มือใหม่ที่ประหม่า"], ["You cheer each other hoarse.", "คุณทั้งคู่เชียร์กันจนเสียงแหบ"], joy]],
  ] },
  { name: ["Office worker", "พนักงานออฟฟิศ"], memories: [
    [["The morning list", "รายการยามเช้า"],
     ["Everyone needs something at once. You remember the little notes stuck around your desk.", "ทุกคนอยากได้อะไรพร้อมกันไปหมด คุณนึกถึงกระดาษโน้ตที่ติดรอบโต๊ะทำงาน"],
     [["Put chores in order", "เรียงลำดับงานบ้าน"], ["You discover which errands fit into a single trip.", "คุณรู้แล้วว่างานไหนทำพร้อมกันได้ในเที่ยวเดียว"], insight],
     [["Pair up for chores", "จับคู่กันทำงานบ้าน"], ["A shared task turns into a long chat.", "งานที่ทำด้วยกันกลายเป็นบทสนทนายาว ๆ"], connection]],
    [["Room at the table", "ที่ว่างข้างโต๊ะ"],
     ["Someone eats alone at midday. You remember your first lunch at a new job.", "มีคนนั่งกินข้าวคนเดียว คุณนึกถึงมื้อกลางวันวันแรกในที่ทำงานใหม่"],
     [["Ask to sit together", "ขอนั่งด้วย"], ["By the end of lunch you have a new friend.", "พอหมดมื้อกลางวันคุณก็ได้เพื่อนใหม่"], connection],
     [["Start a lunchtime game", "ชวนเล่นเกมพักเที่ยง"], ["Laughter carries well past the last bite.", "กินหมดแล้วเสียงหัวเราะก็ยังไม่หยุด"], joy]],
    [["Closing time", "เวลาเลิกงาน"],
     ["A clerk is buried in papers. You remember the glow of an office window late at night.", "เสมียนจมอยู่ในกองเอกสาร คุณนึกถึงแสงไฟจากหน้าต่างออฟฟิศยามดึก"],
     [["Sort the backlog for pay", "รับจ้างจัดเอกสารค้าง"], ["The clerk pays for a desk finally cleared.", "เสมียนจ่ายค่าจ้างเมื่อโต๊ะโล่งเสียที"], pay],
     [["Suggest a stopping point", "ชวนพักงานไว้ก่อน"], ["You both get home in time for a full night’s sleep.", "ทั้งคู่กลับบ้านทันนอนเต็มอิ่ม"], rest]],
  ] },
];

// A separate stream keeps birth rolls and all subsequent annual draws intact.
// The immutable seed also gives existing expanded saves a stable background.
export function previousLife(life: ExpandedLife) {
  const roll = draw({ rng: life.seed ^ 0x4d454d });
  return backgrounds[Math.floor(roll * backgrounds.length)];
}

export const memoryAges = [6, 13, 28] as const;
export function memoryDecision(life: ExpandedLife) {
  const index = memoryAges.findIndex(age => life.pending === "expanded.recall-" + age && life.age === age);
  if (index < 0 || !life.pending) return null;
  const { name, memories } = previousLife(life);
  const [title, text, first, second] = memories[index];
  const card = courtCard(life.pending, title, [
    `You were ${/^[AEIOU]/.test(name[0]) ? "an" : "a"} ${name[0].toLowerCase()}. ${text[0]}`,
    `ในชาติก่อนคุณเป็น${name[1]} ${text[1]}`,
  ]);
  card.kind = "memory";
  for (const [action, [label, outcome, reward]] of [["first", first], ["second", second]] as const) {
    courtOption(card, action, label, outcome);
    Object.assign(card.choices[card.choices.length - 1], reward);
  }
  return card;
}
