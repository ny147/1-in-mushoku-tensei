import type { Decision, ExpandedLife, Language } from "../game/types";
import { worldYear } from "../game/expanded/facts";
import { magicCapFor } from "../game/expanded/magic-rank";
import { selectedSwordTrack } from "../game/expanded/sword-state";
import { currentRequirementText } from "../i18n/current-requirements";
import { expandedLabel } from "../i18n/expanded";

export function EventRequirements({ life, decision, language }: {
  life: ExpandedLife; decision: Decision; language: Language;
}) {
  const th = language === "th";
  if (decision.id === "expanded.grant") {
    const rows = decision.choices.find(c => c.id === "expanded.grant.accept")?.requirements;
    if (!rows) return null;
    return (
      <ul id="grant-requirements" className="requirement-list" aria-label={th ? "เงื่อนไขการรับฐานันดร" : "Grant requirements"}>
        {rows.map(row => (
          <li key={row.id} data-met={row.met}>
            {row.met ? (th ? "ผ่าน" : "Met") : (th ? "ไม่ผ่าน" : "Unmet")} · {" "}
            {row.id === "non-noble"
              ? (th ? "ต้องยังไม่เป็นขุนนาง · ปัจจุบัน " : "Must not already be noble · Current standing: ") +
                expandedLabel(life.expansion.standing.status, language)
              : currentRequirementText(row, language, Math.floor)}
            {!row.met && row.id !== "non-noble" &&
              (th ? " · ขาดอีก " : " · Need ") + (row.required - Math.floor(row.current)) + (th ? "" : " more")}
          </li>
        ))}
      </ul>
    );
  }
  // All three positions share this gate. Old offers compare the two maxima independently.
  if (decision.id !== "expanded.challenge" || !decision.choices.some(c => c.disabled)) return null;
  const x = life.expansion;
  const legacy = !x.swords || x.swords.compatibilityDecision?.id === decision.id;
  const sword = selectedSwordTrack(life);
  const magic = life.training.magicXp, cap = magicCapFor(life);
  const combat = legacy
    ? (th ? "ประสบการณ์และขั้นสูงสุด" : "Best XP and rank") +
      " " + Math.max(magic, life.training.swordXp) + "/2000 · " + Math.max(cap, life.training.swordCap) + "/5"
    : (th ? "เวท" : "Magic") + " " + magic + "/2000 · " + cap + "/5" +
      (th ? " หรือดาบที่เลือก " : " or selected sword ") +
      (sword ? sword.xp + "/2000 · " + sword.cap + "/5" : (th ? "ยังไม่เลือก" : "none selected"));
  return <p className="expanded-warning">
    {worldYear(life) <= 430 && (th ? "ตั้งแต่ K431 · " : "From K431 · ")}
    {life.age < 18 && (th ? "อายุ 18 ปี · " : "Age 18 · ")}
    {th ? "ชื่อเสียง " : "Reputation "}{Math.floor(x.standing.reputation)}/90 · {" "}
    {th ? "ผลงานไม่ซ้ำ " : "Distinct achievements "}{new Set(x.standing.feats).size}/3 · {" "}
    {th ? "ประสบการณ์และขั้น " : "XP and rank · "}{combat}
  </p>;
}
