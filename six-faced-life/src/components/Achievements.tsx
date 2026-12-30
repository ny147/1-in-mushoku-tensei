import type { ExpandedLife, Language, MagicSchool, RegionId } from "../game/types";
import { MAGIC_SCHOOLS } from "../game/progression";
import { REGIONS } from "../game/world";
import { useI18n } from "../i18n/context";
import { translate } from "../i18n/messages";

function achievementName(key: string, language: Language) {
  const th = language === "th";
  const [kind, subject] = key.split(/-(.*)/);
  if (kind === "research" && Object.hasOwn(MAGIC_SCHOOLS, subject))
    return (th ? "วิจัย" : "Research · ") + translate(language, MAGIC_SCHOOLS[subject as MagicSchool].name);
  if ((kind === "service" || kind === "assignment") && Object.hasOwn(REGIONS, subject)) {
    const action = kind === "service"
      ? (th ? "รับราชการทหาร" : "Military service")
      : (th ? "ภารกิจของฝ่าย" : "Faction assignment");
    return action + " · " + translate(language, REGIONS[subject as RegionId].name);
  }
  return th ? "ผลงานเดิมที่ไม่ทราบประเภท" : "Unclassified achievement";
}

export function Achievements({ life }: { life: ExpandedLife }) {
  const { language } = useI18n();
  const feats = life.expansion.standing.feats;
  const th = language === "th";
  return (
    <section aria-labelledby="achievements-heading">
      <h4 id="achievements-heading">{th ? "ผลงาน" : "Achievements"} ({feats.length})</h4>
      <p>{th
        ? "งานทหารและภารกิจของฝ่ายที่สำเร็จและได้แต้มรับใช้นับแยกกันอย่างละหนึ่งครั้งต่อภูมิภาค งานวิจัยที่สำเร็จนับหนึ่งครั้งต่อสายเวท"
        : "Successful military service and faction assignments each count once per region when they earn service credit. Successful research counts once per magic school."}</p>
      {feats.length ? (
        <ol className="requirement-list">
          {feats.map((key, index) => <li key={index}>{achievementName(key, language)}</li>)}
        </ol>
      ) : <p>{th ? "ยังไม่มีผลงาน" : "No achievements yet."}</p>}
    </section>
  );
}
