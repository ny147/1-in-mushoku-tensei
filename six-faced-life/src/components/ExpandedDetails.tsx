import { Achievements } from "./Achievements";
import { previousLife } from "../game/expanded/memories";
import { currentRequirementText } from "../i18n/current-requirements";
import { moneyText } from "../i18n/money";
import type { ExpandedLife, Life } from "../game/types";
import { useI18n } from "../i18n/context";
import { expandedLabel } from "../i18n/expanded";
import { talentAssessmentText } from "../i18n/education";
import { worldYear } from "../game/expanded/facts";
import { materialNeeds } from "../game/expanded/economy";
import {
  careerIncomeExpanded,
  careerRequirements,
  expandedPromotionRequirements,
} from "../game/expanded/careers";
import { educationRequirements } from "../game/expanded/education";
import { OCCUPATIONS } from "../game/expanded/balance";
import { descendantCounts } from "../game/expanded/family";
import { CareerPaths } from './CareerPaths';
import { characterHeading } from "../navigation";
import { marriageRecords, relationshipSummary, standingSummary } from "./LifeAtAGlance";
import { StandingDetails } from './StandingDetails';

export function OriginWarnings({ life, birth = false }: { life: ExpandedLife; birth?: boolean }) {
  const { t, language } = useI18n();
  const debt = life.expansion.social?.debt;
  const needs = materialNeeds(life);
  const householdLiability = birth && debt?.status === "household" && debt.balance > 0;
  if (life.race !== "superd" && !needs.length && !householdLiability) return null;

  return (
    <div className="origin-warnings">
      {life.race === "superd" && (
        <p className="expanded-warning">
          {t("Extreme survival start: about 90% of Superd die before age 15 under typical starting conditions. Protection and care improve the odds.")}
        </p>
      )}
      {needs.map((need) => (
        <p className="expanded-warning" key={need}>
          {expandedLabel(need, language)}
        </p>
      ))}
      {householdLiability && (
        <p className="expanded-warning">
          {t("Your family starts with a household liability of {amount}.", {
            amount: moneyText(debt.balance, language),
          })}
        </p>
      )}
    </div>
  );
}

export function ExpandedDetails({
  life,
  birth = false,
  character = false,
}: {
  life: ExpandedLife;
  birth?: boolean;
  character?: boolean;
}) {
  const i18n = useI18n();
  const { language, t } = i18n,
    th = language === "th",
    x = life.expansion;
  const label = (key: string) => expandedLabel(key, language);
  return (
    <section
      className="expanded-details"
      aria-label={th ? "ยุคสมัยและโอกาส" : "Era and opportunity"}
    >
      <h2>
        {birth
          ? th
            ? "ชาติกำเนิดและยุคสมัย"
            : "Origins and era"
          : th
            ? "ชีวิตในยุคสมัยนี้"
            : "Your life in history"}
      </h2>
      <p className="expanded-calendar">
        K{worldYear(life)} · {th ? "อายุ" : "Age"} {life.age}
      </p>
      <dl className="expanded-facts">
        {!birth && (
          <div>
            <dt>{th ? "อาชีพในชาติก่อน" : "Previous life"}</dt>
            <dd>{previousLife(life).name[th ? 1 : 0]}</dd>
          </div>
        )}
        {!birth && (
          <div>
            <dt>{th ? "ทรัพยากรครอบครัว" : "Family resources"}</dt>
            <dd>{label(x.origin.wealth)}</dd>
          </div>
        )}
        {!character && (
          <div>
            <dt>{th ? "ฐานะ" : "Standing"}</dt>
            <dd>{label(x.standing.status)}</dd>
          </div>
        )}
        <div>
          <dt>{th ? "ถิ่นที่อยู่" : "Locality"}</dt>
          <dd>
            {label(
              (birth ? x.origin.birthplace : x.origin.locality) === "capital"
                ? "capital-city"
                : birth
                  ? x.origin.birthplace
                  : x.origin.locality,
            )}
          </dd>
        </div>
        <div>
          <dt>{th ? "การศึกษา" : "Education"}</dt>
          <dd>{label(x.education.stage)}</dd>
        </div>
      </dl>
      {character && (
        <>
          <h3 id={characterHeading("standing")} tabIndex={-1}>{t("Standing")}</h3>
          <p>{standingSummary(life, i18n).join(" · ")}</p>
          <Achievements life={life} />
        </>
      )}
      <StandingDetails life={life} birth={birth}/>
      {!birth && <p>{talentAssessmentText(life, language)}</p>}
      {!birth && <OriginWarnings life={life} />}
      {x.education.probation && (
        <p className="expanded-warning">
          {th
            ? "ภาคทัณฑ์การศึกษา: ต้องมีความก้าวหน้าในปีหน้า มิฉะนั้นจะต้องยุติการเรียน"
            : "Study probation: make progress next year or attendance will end."}
        </p>
      )}
      {x.education.scholarship && (
        <p>
          {th
            ? "ทุนครอบคลุมค่าเรียน ค่าครองชีพ และค่าเดินทาง ต้องเรียนและแสดงความก้าวหน้า"
            : "Scholarship covers tuition, living and travel costs. Study and progress are required."}
        </p>
      )}
      {x.genetics.discovered && (
        <p>
          {th
            ? "การประเมินยืนยันลักษณะสืบทอดที่สังเกตพบแล้ว"
            : "An assessment established an inherited trait from observed signs."}{" "}
          {x.genetics.auraImpaired
            ? th
              ? "ความเข้ากันได้กับออราต่อสู้จำกัดระดับการเรียนดาบ"
              : "Impaired battle-aura compatibility limits sword instruction."
            : ""}
        </p>
      )}
      {x.politics.faction && (
        <p>
          {label(x.politics.faction)} ·{" "}
          {th ? "หน้าที่ค้างอยู่" : "Outstanding obligations"}{" "}
          {x.politics.obligations} · {th ? "ความไว้ใจ" : "Trust"}{" "}
          {Math.round(x.politics.trust)}
        </p>
      )}
      {birth && (
        <p className="expanded-note">
          {th
            ? "มิกุรด์และสเปิร์ดเกิดบนทวีปปีศาจในระบบชาติกำเนิดนี้ แต่ย้ายถิ่นได้ในภายหลัง เด็กในครอบครัวที่ย้ายถิ่นเกิดตามบ้านที่อาศัยอยู่จริง"
            : "Migurd and Superd protagonists are born on the Demon Continent. Migration is possible; children are born where their family actually lives."}
        </p>
      )}
    </section>
  );
}
export function ExpandedCareer({ life, character = false }: { life: ExpandedLife; character?: boolean }) {
  const { language } = useI18n(),
    th = language === "th",
    x = life.expansion,
    label = (key: string) => expandedLabel(key, language),
    record = x.career.records[x.career.role];
  if (x.careerPaths) return <CareerPaths life={life} character={character} />;
  const promotion = character ? expandedPromotionRequirements(life) : [];
  return (
    <section className="rail-section expanded-career">
      <h2 id={character ? characterHeading("career") : undefined} tabIndex={character ? -1 : undefined}>
        {th ? "งานและโอกาส" : "Work and opportunity"}
      </h2>
      <h3>{label(x.career.role)}</h3>
      <p>
        {moneyText(careerIncomeExpanded(life), language)}{" "}
        {th ? "ต่อปี ก่อนหักค่าใช้จ่าย" : "per year before living costs"}
      </p>
      <p>
        {th ? "ระดับ" : "Level"} {record.level} ·{" "}
        {th ? "ประสบการณ์" : "Experience"} {record.xp} · {record.years}{" "}
        {th ? "ปี" : "years"}
      </p>
      <p>
        {th ? "รายรับปีล่าสุด" : "Last annual income"}{" "}
        {moneyText(x.economy.lastIncome, language)} ·{" "}
        {th ? "จ่ายจริง" : "Actually spent"}{" "}
        {moneyText(x.economy.lastExpenses, language)}
      </p>
      {promotion.length > 0 && (
        <>
          <h3>{th ? "เงื่อนไขการเลื่อนตำแหน่ง" : "Promotion requirements"}</h3>
          <ul className="requirement-list">
            {promotion.map(row => (
              <li key={row.id} data-met={row.met}>
                {row.met ? (th ? "ผ่าน" : "Met") : th ? "ยังไม่ผ่าน" : "Unmet"}{" · "}
                {currentRequirementText(row, language)}
              </li>
            ))}
          </ul>
        </>
      )}
      <details>
        <summary>
          {th
            ? "เงื่อนไขการศึกษาและอาชีพ"
            : "Education and career requirements"}
        </summary>
        <h3>{th ? "มหาวิทยาลัย" : "University"}</h3>
        <ul className="requirement-list">
          {educationRequirements(life).map((r) => (
            <li key={r.id} data-met={r.met}>
              {r.met ? (th ? "ผ่าน" : "Met") : th ? "ยังไม่ผ่าน" : "Unmet"}:{" "}
              {currentRequirementText(r, language)}
            </li>
          ))}
        </ul>
        {OCCUPATIONS.filter(
          (r) => !["child", "student", "retired"].includes(r),
        ).map((role) => (
          <div className="career-requirements" key={role}>
            <h3>{label(role)}</h3>
            <ul className="requirement-list">
              {careerRequirements(life, role).map((r) => (
                <li key={r.id} data-met={r.met}>
                  {r.met ? (th ? "ผ่าน" : "Met") : th ? "ยังไม่ผ่าน" : "Unmet"}:{" "}
                  {currentRequirementText(r, language)}
                </li>
              ))}
            </ul>
          </div>
        ))}
        <p>
          {th
            ? "งานทั่วไปที่คุณสมบัติครบรับเข้าได้ทันที อัศวินและศาสตราจารย์ยังต้องมีคุณสมบัติและตำแหน่งว่าง"
            : "Qualified ordinary applicants can enter immediately. Knight and professor appointments retain their requirements and vacancies."}
        </p>
      </details>
    </section>
  );
}
export function ExpandedFamily({ life, character = false }: { life: ExpandedLife; character?: boolean }) {
  const i18n = useI18n();
  const { language } = i18n,
    th = language === "th",
    x = life.expansion,
    c = descendantCounts(life);
  return (
    <section className="rail-section expanded-family">
      <h2 id={character ? characterHeading("relationships") : undefined} tabIndex={character ? -1 : undefined}>
        {th ? "ผู้คนข้างกาย" : "The people beside you"}
      </h2>
      <p>
        {character ? relationshipSummary(life, i18n) : `${th ? "บุตรที่เกิด" : "Children born"} ${c.born}`} ·{" "}
        {th ? "ผู้สืบสกุลที่ยังมีชีวิต" : "Surviving descendants"}{" "}
        {c.survivingDescendants}
      </p>
      {x.family.projectionLimited && (
        <p className="expanded-warning">
          {th
            ? "ระบบถึงขีดจำกัดผู้สืบสกุลที่จำลองหนึ่งล้านคนแล้ว จึงไม่สร้างการเกิดรุ่นไกลเพิ่ม คนที่บันทึกไว้ยังเติบโตและมีชีวิตตามข้อมูลจริง"
            : "The one-million modeled-descendant limit was reached. Further distant births are not projected; existing recorded people continue to age with their actual living counts."}
        </p>
      )}
      <details>
        <summary>
          {character
            ? th ? "บันทึกครอบครัวและความสัมพันธ์" : "Family and relationship record"
            : th ? "ครอบครัวและประวัติการสมรส" : "Family and marriage record"}
        </summary>
        <ul className="family-ledger">
          {x.family.people.map((p) => (
            <li key={p.id}>
              <strong>{p.name}</strong>
              <span>
                {expandedLabel(p.role, language)} · K{p.born}
                {p.died === null
                  ? ` · ${worldYear(life) - p.born} ${th ? "ปี" : "years"}`
                  : `–K${p.died}`}{" "}
                · {th ? "ความผูกพัน" : "Closeness"} {Math.round(p.strength)}
              </span>
            </li>
          ))}
        </ul>
        {!character && <MarriageRecords life={life} />}
        {x.family.friends.map((p) => (
          <p key={p.id}>
            {p.name} · {expandedLabel(p.role, language)} ·{" "}
            {Math.round(p.strength)}
          </p>
        ))}
        <p>
          {th
            ? "ระบบรองรับคู่สมรสที่ต่างคนกันตลอดชีวิตหกคนและบุตรโดยตรงสิบสองคน ญาติรุ่นหลังอาจเก็บเป็นกลุ่มประชากรโดยยังรักษาจำนวนที่มีชีวิต"
            : "The simulation supports six distinct lifetime spouses and twelve direct children. Later generations may use demographic cohorts while retaining living counts."}
        </p>
      </details>
    </section>
  );
}


function MarriageRecords({ life }: { life: ExpandedLife }) {
  const { language, t } = useI18n();
  const th = language === "th";
  return marriageRecords(life).map((m, i) => (
    <p key={`${m.person}-${i}`}>
      {m.name ?? t("Spouse")} · K{m.start}–{m.end === null
        ? th ? "ปัจจุบัน" : "present"
        : `K${m.end}`}
      {m.reason && ` · ${m.reason === "widowhood" ? (th ? "คู่เสียชีวิต" : "widowed") : th ? "หย่า" : "divorced"}`}
    </p>
  ));
}

export function MarriageSection({ life }: { life: Life }) {
  const { t } = useI18n();
  const hasRecord = life.ruleset === "expanded-1" && life.expansion.family.marriages.length > 0;
  return (
    <section className="rail-section expanded-family">
      <h2 id={characterHeading("marriage")} tabIndex={-1}>{t("Marriage")}</h2>
      {hasRecord ? <MarriageRecords life={life} /> : <p>{t("No marriages recorded")}</p>}
    </section>
  );
}
