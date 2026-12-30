import { EventRequirements } from "./EventRequirements";
import { choiceLock } from "../i18n/choice-locks";
import { CareerGoal, CareerRoute } from "./CareerGoal";
import { shortOptionDetails } from "../i18n/short-option-text";
import { currencyUnit } from "../i18n/money";
import { EducationProgress } from "./EducationProgress";
import { SwordProgress } from "./SwordProgress";
import type { SwordStyle } from "../game/expanded/sword-state";
import { selectedSwordTrack } from "../game/expanded/sword-state";
import { swordStyleName } from "../i18n/sword";
import { useI18n } from "../i18n/context";
import { ExpandedDetails, ExpandedFamily, MarriageSection } from "./ExpandedDetails";
import { careerTitle } from "../game/simulation";
import { confirmedFactorText } from "../i18n/factor";
import { expandedLabel } from "../i18n/expanded";
import { talentAssessmentText } from "../i18n/education";
import { entryText } from "../i18n/story";
import { currentDecisionText } from "../i18n/current-decision";
import { choiceEffects } from "../i18n/choice-effects";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Compass,
  Feather,
  Heart,
  Leaf,
  MapPin,
  Shield,
  Sparkles,
  Sprout,
  Swords,
  Users,
  Wallet,
  Wind,
} from "lucide-react";
import { useState, type ReactNode } from "react";
import { getDecision } from "../game/engine";
import {
  FOCUSES,
  RACES,
  REGIONS,
  RANK_XP,
  guildRank,
  lifeStage,
  rankFor,
} from "../game/world";
import type { Entry, Focus, Life, MagicSchool, Stat } from "../game/types";
import { WorldMap } from "./WorldMap";
import { getProgression, MAGIC_SCHOOLS } from "../game/progression";
import { magicCapFor } from "../game/expanded/magic-rank";
import { CareerProgress, Spellbook, StudyFocus } from "./Progression";
import { shortDecisionText } from "../i18n/short-decision-text";
import { ChoiceReadingControl, useChoiceReadingMode, ChoiceOutcome, type ChoiceResult } from "./ChoiceOutcome";
import { Landscape } from "./Landscape";
import { LifeAtAGlance, relationshipSummary, type CharacterLink } from "./LifeAtAGlance";
import { RecentChanges } from "./RecentChanges";
import { characterHeading } from "../navigation";
import { OptionalActivities } from "./OptionalActivities";
import { activityAvailable, type Activity } from "../game/expanded/activities";

const statMeta: {
  id: Stat;
  label: string;
  icon: typeof Heart;
  color: string;
}[] = [
  { id: "health", label: "Health", icon: Heart, color: "health" },
  { id: "happiness", label: "Happiness", icon: Sprout, color: "happy" },
  { id: "knowledge", label: "Knowledge", icon: BookOpen, color: "knowledge" },
  { id: "bonds", label: "Bonds", icon: Users, color: "bonds" },
];
export const focusIcons: Record<Focus, typeof Heart> = {
  balanced: Leaf,
  magic: Sparkles,
  sword: Swords,
  study: BookOpen,
  work: BriefcaseBusiness,
  bonds: Users,
  explore: Compass,
  rest: Wind,
};

export function CharacterStats({ life }: { life: Life }) {
  const { t, language } = useI18n();

  return (
    <section className="rail-section">
      <h2>
        {t("Your condition")}
        <span>{t("0–100")}</span>
      </h2>
      <div className="stat-list">
        {statMeta.map(({ id, label, icon: Icon, color }) => (
          <div className={`stat ${color}`} key={id}>
            <div>
              <span>
                <Icon size={15} strokeWidth={1.6} />
                {t(label)}
              </span>
              <strong>{Math.round(life.stats[id])}</strong>
            </div>
            <div
              className="stat-track"
              role="meter"
              aria-label={t(label)}
              aria-valuenow={Math.round(life.stats[id])}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <span style={{ width: `${life.stats[id]}%` }} />
            </div>
          </div>
        ))}
      </div>
      <div className="money-row">
        <Wallet size={17} />
        <span>{t("Your savings")}</span>
        <strong>
          {t(life.coins.toLocaleString())}{" "}
          <small>{currencyUnit(language)}</small>
        </strong>
      </div>
    </section>
  );
}
export function Training({
  life,
  onStudyChange,
  onSpellbook,
}: {
  life: Life;
  onStudyChange?: (school: MagicSchool) => void;
  onSpellbook?: () => void;
}) {
  const { t } = useI18n();

  const studies = getProgression(life);
  const selectedSword =
    life.ruleset === "expanded-1" ? selectedSwordTrack(life) : null;
  const tracks = [
    {
      label: MAGIC_SCHOOLS[studies.specialization].name,
      xp: studies.magic[studies.specialization].xp,
      cap: magicCapFor(life, studies.specialization),
      icon: Sparkles,
      className: "magic",
    },
    {
      label:
        life.ruleset === "expanded-1" && life.expansion.swords
          ? life.expansion.swords.selected
            ? swordStyleName(
                life.expansion.swords.selected,
                life.language ?? "en",
              )
            : t("Swordsmanship")
          : life.training.school === "Not yet chosen"
            ? "Swordsmanship"
            : `${life.training.school} style`,
      xp:
        selectedSword?.xp ??
        (life.ruleset === "expanded-1" && life.expansion.swords
          ? (life.expansion.swords.legacy?.xp ?? 0)
          : life.training.swordXp),
      cap:
        selectedSword?.cap ??
        (life.ruleset === "expanded-1" && life.expansion.swords
          ? (life.expansion.swords.legacy?.cap ?? 2)
          : life.training.swordCap),
      icon: Swords,
      className: "sword",
    },
  ];
  return (
    <section className="rail-section training-section">
      <h2>{t("The skills you carry")}</h2>
      {tracks.map(({ label, xp, cap, icon: Icon, className }) => {
        const tier = Math.min(cap, RANK_XP.filter((n) => xp >= n).length - 1);
        const next = RANK_XP[tier + 1];
        const progress = next
          ? Math.min(100, ((xp - RANK_XP[tier]) / (next - RANK_XP[tier])) * 100)
          : 100;
        return (
          <div className={`training-track ${className}`} key={className}>
            <div className="training-icon">
              <Icon size={20} strokeWidth={1.4} />
            </div>
            <div className="training-info">
              <div>
                <h3>{t(label)}</h3>
                <span>{t(rankFor(xp, cap))}</span>
              </div>
              <div className="skill-progress">
                <span style={{ width: `${progress}%` }} />
              </div>
              <p>
                {Math.round(xp)} {t(" experience")}
                {t(
                  xp >= (next ?? Infinity)
                    ? " · seek a mentor to progress"
                    : next
                      ? ` · ${next} for next rank`
                      : " · mastery",
                )}
              </p>
            </div>
          </div>
        );
      })}
      <StudyFocus
        life={life}
        onChange={onStudyChange}
        onSpellbook={onSpellbook}
      />
      {life.flags.guildMember && (
        <div className="guild-line">
          <Shield size={16} />
          <span>{t("Adventurers’ Guild")}</span>
          <strong>
            {t("Rank ")}
            {t(guildRank(life.training.guildXp))}
          </strong>
        </div>
      )}
    </section>
  );
}
export function Family({ life, character = false }: { life: Life; character?: boolean }) {
  const i18n = useI18n();
  const { t } = i18n;
  if (life.ruleset === "expanded-1") return <ExpandedFamily life={life} character={character} />;

  return (
    <section className="rail-section family-section">
      <h2 id={character ? characterHeading("relationships") : undefined} tabIndex={character ? -1 : undefined}>
        {t("The people beside you")}
      </h2>
      {character && <p>{relationshipSummary(life, i18n)}</p>}
      {life.family.map((p) => (
        <div className="family-person" key={p.id}>
          <span
            className={`person-avatar ${p.role === "Mother" || p.role === "Partner" ? "warm" : ""}`}
          >
            {p.name.charAt(0)}
          </span>
          <div>
            <strong>{t(p.name)}</strong>
            <span>
              {t(p.role)}
              {t(
                life.flags[`farewell-${p.id}`]
                  ? " · Remembered"
                  : ` · ${life.age - p.bornAt} years old`,
              )}
            </span>
          </div>
          {!life.flags[`farewell-${p.id}`] && (
            <Heart size={13} className="family-heart" />
          )}
        </div>
      ))}
    </section>
  );
}
export function FocusPicker({
  life,
  onFocus,
}: {
  life: Life;
  onFocus: (focus: Focus) => void;
}) {
  const { t } = useI18n();

  const [expanded, setExpanded] = useState(false);
  const Icon = focusIcons[life.focus];
  return (
    <section className="focus-panel">
      <div className="section-topline">
        <h2>{t("This year’s focus")}</h2>
        <span>{t("Change anytime")}</span>
      </div>
      <button
        className="focus-current"
        aria-expanded={expanded}
        onClick={() => setExpanded(!expanded)}
      >
        <span className="focus-current-icon">
          <Icon size={22} strokeWidth={1.4} />
        </span>
        <span>
          <strong>{t(FOCUSES[life.focus].name)}</strong>
          <small>{t(FOCUSES[life.focus].description)}</small>
        </span>
        <ChevronDown size={16} className={expanded ? "rotated" : ""} />
      </button>
      {expanded && (
        <div
          className="focus-options"
          role="group"
          aria-label={t("Choose this year's focus")}
        >
          {Object.entries(FOCUSES)
            .filter(([id, f]) => life.age >= f.minAge &&
              (id !== "work" || life.ruleset !== "expanded-1" || life.expansion.education.stage !== "university"))
            .map(([id, focus]) => {
              const OptionIcon = focusIcons[id as Focus];
              return (
                <button
                  className={id === life.focus ? "selected" : ""}
                  aria-pressed={id === life.focus}
                  key={id}
                  onClick={() => {
                    onFocus(id as Focus);
                    setExpanded(false);
                  }}
                >
                  <OptionIcon size={17} />
                  <span>
                    <strong>{t(focus.name)}</strong>
                    <small>{t(focus.description)}</small>
                  </span>
                  {id === life.focus && <Check size={16} />}
                </button>
              );
            })}
        </div>
      )}
      {life.age < 5 && (
        <p className="focus-hint">{t("More paths open as you grow.")}</p>
      )}
    </section>
  );
}
export function DecisionPanel({
  life,
  onChoose,
  outcome,
  onActivity,
  decisionGuidance = "Time will stay paused after you choose.",
}: {
  life: Life;
  onChoose: (id: string) => void;
  outcome?: ChoiceResult | null;
  onActivity?: (key: Activity) => void;
  decisionGuidance?: string;
}) {
  const { t, language } = useI18n();
  const mode = useChoiceReadingMode();
  const readingText = (copy: string) => mode === "short" ? shortDecisionText(t(copy), language) : t(copy);

  const canonicalDecision = getDecision(life);
  const decision = canonicalDecision
    ? currentDecisionText(canonicalDecision, life, life.language ?? "en", mode === "short")
    : null;
  if (!decision && !outcome)
    return (
      <section className="quiet-moment">
        <Feather size={23} strokeWidth={1.2} />
        <div>
          <h2 id="decision-heading" tabIndex={-1}>
            {t("A little time to live.")}
          </h2>
          <p>
            {t(
              "Choose your focus below. New choices appear as time passes. If paused, press Play above.",
            )}
          </p>
        </div>
      </section>
    );
  return (
    <>
      <ChoiceReadingControl />
      {decision ? (
        <section className="decision-panel" aria-labelledby="decision-heading">
          <div className="decision-heading">
            <span>
              <Sparkles size={17} />
              {t("A choice awaits")}
            </span>
            <span>{t(decision.kind)}</span>
          </div>
          <h2 id="decision-heading" tabIndex={-1}>
            {t(decision.title)}
          </h2>
          <p className="decision-narrative">{readingText(decision.text)}</p>
          {life.ruleset === "expanded-1" && <EventRequirements life={life} decision={decision} language={language} />}
          <p className="decision-note" aria-live="polite">
            <span className="tiny-dot" />
            {t(decisionGuidance)}
          </p>
          {life.ruleset === "expanded-1" && decision.id === "expanded.career" && <CareerRoute life={life} />}
          {life.ruleset === "expanded-1" && decision.id === "expanded.career-path" && life.expansion.careerPaths?.selection && (
            <CareerGoal life={life} path={life.expansion.careerPaths.selection} />
          )}
          <div className="choices">
            {decision.choices.map((choice) => {
              const cost = choice.cost ?? 0;
              const disabled = choice.disabled || cost > life.coins;
              const lock = life.ruleset === "expanded-1" ? choiceLock(life, choice, language) : "";
              const fullDescription = t(choice.description);
              const preview = choiceEffects(life, choice, language, mode === "short");
              const costText = cost > 0 ? t(`Costs ${cost} silver`) : "";
              const { description, effects } = mode === "short"
                ? shortOptionDetails(choice.id, fullDescription, t(decision.text), preview, costText, language)
                : { description: fullDescription, effects: preview };
              return (
                <button
                  className="choice"
                  aria-describedby={choice.id === "expanded.grant.accept" ? "grant-requirements" : undefined}
                  disabled={disabled}
                  key={choice.id}
                  onClick={() => onChoose(choice.id)}
                >
                  <span className="choice-dot" />
                  <span>
                    <strong>{t(choice.label)}</strong>
                    {(description || cost > 0) && <small>
                      {description}
                      {cost > 0 && <>{description && " · "}{costText}</>}
                      {t(
                        cost > life.coins
                          ? ` · Need ${cost - life.coins} more silver`
                          : "",
                      )}
                    </small>}
                    {lock && <small className="choice-lock">{language === "th" ? "ยังเลือกไม่ได้ · " : "Unavailable · "}{lock}</small>}
                    {effects.length > 0 && (
                      <small className="choice-effects">
                        <b>
                          {life.language === "th" ? "ผลที่ได้รับ: " : "Effects: "}
                        </b>
                        {effects.join(" · ")}
                      </small>
                    )}
                  </span>
                  <ArrowRight size={17} />
                </button>
              );
            })}
          </div>
        </section>
      ) : outcome && <ChoiceOutcome result={outcome}
        onOpenAdmission={outcome.opensAdmission && onActivity && life.ruleset === "expanded-1" && activityAvailable(life, "university")
          ? () => onActivity("university") : undefined}
      />}
    </>
  );
}
const entryIcons: Record<Entry["kind"], typeof Heart> = {
  birth: Sprout,
  memory: Sparkles,
  training: Swords,
  life: Leaf,
  world: Compass,
  choice: Feather,
  ending: Leaf,
};
export function LifeRecord({
  life,
  all = false,
}: {
  life: Life;
  all?: boolean;
}) {
  const { t } = useI18n();

  const [count, setCount] = useState(all ? 1000 : 5);
  const [filter, setFilter] = useState<"all" | "memories">("all");
  const [announcement, setAnnouncement] = useState("");
  const changeFilter = (next: "all" | "memories") => {
    if (next === filter) return;
    setFilter(next);
    const total = life.history.filter(
      (e) => next !== "memories" || e.kind === "memory",
    ).length;
    setAnnouncement(
      `${t(next === "all" ? "All" : "Memories")}: ${total} ${t(total === 1 ? "moment" : "moments")}`,
    );
  };
  const entries = [...life.history]
    .reverse()
    .filter((e) => filter !== "memories" || e.kind === "memory");
  return (
    <section className="life-record">
      <div className="section-topline">
        <h2>
          {t("Your chronicle")}
          <span>
            {life.history.length}
            {t(" ")}
            {t(life.history.length === 1 ? "moment" : "moments")}
          </span>
        </h2>
        <div
          className="record-filters"
          role="group"
          aria-label={t("Chronicle filters")}
        >
          <button
            onClick={() => changeFilter("all")}
            aria-pressed={filter === "all"}
            className={filter === "all" ? "active" : ""}
          >
            {t("All")}
          </button>
          <button
            onClick={() => changeFilter("memories")}
            aria-pressed={filter === "memories"}
            className={filter === "memories" ? "active" : ""}
          >
            {t("Memories")}
          </button>
        </div>
      </div>
      <p
        className="sr-only"
        role="status"
        aria-label={t("Chronicle filter status")}
        aria-live="polite"
      >
        {announcement}
      </p>
      <div
        className="record-entries"
        role="region"
        aria-label={t("Chronicle results")}
      >
        {entries.slice(0, count).map((entry, i) => {
          const Icon = entryIcons[entry.kind];
          const localized = entryText(entry, life.language ?? "en");
          return (
            <article className={`record-entry ${entry.kind}`} key={entry.id}>
              <span className="record-marker">
                <Icon size={15} strokeWidth={1.5} />
              </span>
              <div className="record-entry-content">
                <div>
                  <h3>{localized.title}</h3>
                  <span>
                    {t("Age ")}
                    {entry.age}
                  </span>
                </div>
                <p>{localized.text}</p>
                {i === 0 && life.phase === "alive" && (
                  <span className="latest-label">{t("Latest moment")}</span>
                )}
              </div>
            </article>
          );
        })}
        {!entries.length && (
          <p className="empty-copy">
            {t(
              "Your memories of another life will find their way onto these pages.",
            )}
          </p>
        )}
      </div>
      {entries.length > count && (
        <button
          className="text-button show-earlier"
          onClick={() => setCount((n) => n + 12)}
        >
          {t("Read earlier moments")}
          <ArrowDown size={14} />
        </button>
      )}
    </section>
  );
}
export function LifeTimeline({ life }: { life: Life }) {
  const { t } = useI18n();

  const ended = life.phase === "ended";
  const max = ended
    ? life.age + 1
    : Math.max(100, Math.ceil((life.age + 1) / 25) * 25);
  return (
    <section className="life-timeline">
      <div className="section-topline">
        <h2>{t(ended ? "A lifetime, remembered" : "A lifetime, unfolding")}</h2>
        <span>{t("One square, one year")}</span>
      </div>
      <div className="year-grid">
        {Array.from({ length: max }, (_, i) => (
          <span
            key={i}
            title={t(
              i <= life.age
                ? `Age ${i}${life.history.some((e) => e.age === i && e.kind === "memory") ? " · A memory" : ""}`
                : `Age ${i} · Unwritten`,
            )}
            className={`${i < life.age ? "lived" : ""} ${i === life.age ? "current" : ""} ${life.history.some((e) => e.age === i && e.kind === "memory") ? "remembered" : ""}`}
          />
        ))}
      </div>
      <div className="timeline-key">
        <span>
          <i />
          {t("The years you’ve lived")}
        </span>
        {!ended && (
          <span>
            <i />
            {t("The story still ahead")}
          </span>
        )}
      </div>
    </section>
  );
}
export function LifeView({
  life,
  onFocus,
  onChoose,
  onStudyChange,
  outcome,
  decisionGuidance,
  onReviewDecision,
  onSpellbook,
  onCharacterSection,
  onActivity,
  onSwordStyle,
  scene,
}: {
  life: Life;
  onFocus: (focus: Focus) => void;
  onChoose: (id: string) => void;
  onStudyChange: (school: MagicSchool) => void;
  outcome?: ChoiceResult | null;
  decisionGuidance?: string;
  onReviewDecision?: () => void;
  onSpellbook?: () => void;
  onCharacterSection?: CharacterLink;
  onActivity?: (key: Activity) => void;
  onSwordStyle?: (style: SwordStyle) => void;
  scene?: ReactNode;
}) {
  const { t } = useI18n();

  return (
    <div
      className={`life-columns page-enter ${life.pending ? "has-decision" : ""}`}
    >
      <div className="story-column">
        {scene ?? (
          <section className="scene">
            <Landscape
              alt={t(
                "An imagined countryside of the Six-Faced World, painted in warm morning light",
              )}
            />
            <div className="scene-shade" />
            <div className="scene-top">
              <span>
                <MapPin size={13} />
                {t(REGIONS[life.region].name)}
              </span>
              <span>
                {life.ruleset === "expanded-1"
                  ? `K${life.expansion.birthYear + life.age} · `
                  : t("Scenario year ")}
                {life.ruleset === "expanded-1"
                  ? `${t("Age")} ${life.age}`
                  : life.age + 1}
              </span>
            </div>
            <div className="scene-caption">
              <span>{t(lifeStage(life.age, life.race, life.ruleset === "expanded-1"))}</span>
              <h2>
                {t(
                  life.age < 3
                    ? "Everything is new. Except you."
                    : life.age < 15
                      ? "A whole world to grow into."
                      : life.age < 45
                        ? "Make this life your own."
                        : "The things that stay with us.",
                )}
              </h2>
              <p>
                {t(
                  life.age < 3
                    ? "Small hands. Old memories. Endless possibility."
                    : careerTitle(life) + " · " + REGIONS[life.region].short,
                )}
              </p>
            </div>
            <span className="scene-art-note">
              {t("An imagined view of Asura")}
            </span>
          </section>
        )}
        <DecisionPanel
          life={life}
          onChoose={onChoose}
          outcome={outcome}
          onActivity={onActivity}
          decisionGuidance={decisionGuidance}
        />
        {life.pending && onCharacterSection && <LifeAtAGlance life={life} onOpen={onCharacterSection} />}
        <FocusPicker life={life} onFocus={onFocus} />
        {life.ruleset === "expanded-1" && onActivity && (
          <OptionalActivities life={life} onOpen={onActivity} onReviewDecision={onReviewDecision} />
        )}
        {life.ruleset === "expanded-1" && <ExpandedDetails life={life} />}
        <LifeRecord life={life} />
        <LifeTimeline life={life} />
      </div>
      <aside className="character-rail">
        <CharacterStats life={life} />
        <Training
          life={life}
          onStudyChange={onStudyChange}
          onSpellbook={onSpellbook}
        />
        <CareerProgress life={life} />
        {life.ruleset === "expanded-1" && (
          <SwordProgress life={life} onSelect={onSwordStyle} />
        )}
        {life.ruleset === "expanded-1" && (
          <EducationProgress
            life={life}
            onOpenTraining={
              onActivity ? () => onActivity("training") : undefined
            }
          />
        )}
        <Family life={life} />
        <section className="rail-section location-section">
          <div className="section-topline">
            <h2>{t("Your corner of the world")}</h2>
            <Compass size={16} />
          </div>
          <WorldMap selected={life.region} mode="compact" />
        </section>
        <div className="rail-quote">
          <Leaf size={20} strokeWidth={1.2} />
          <p>
            {t("“This time, I’ll live")}
            <br />
            {t("without regrets.”")}
          </p>
          <span>{t("A promise to yourself")}</span>
        </div>
      </aside>
    </div>
  );
}

export function CharacterView({
  life,
  onStudyChange,
  onSwordStyle,
}: {
  life: Life;
  onStudyChange: (school: MagicSchool) => void;
  onSwordStyle?: (style: SwordStyle) => void;
}) {
  const { t, language } = useI18n();

  return (
    <div className="character-page page-enter">
      <div className="character-passport">
        <div className="portrait-seal">
          <span>{life.name.charAt(0)}</span>
          <Leaf size={24} />
        </div>
        <div>
          <h2>
            {life.name} {life.surname}
          </h2>
          <p>
            {t(RACES[life.race].name)} {t(" · ")}
            {life.age} {t(" years old ·")}
            {t(" ")}
            {t(lifeStage(life.age, life.race, life.ruleset === "expanded-1"))}
          </p>
          <span className="subtle-tag">
            <Sparkles size={13} />
            {t("A reincarnated soul")}
          </span>
        </div>
      </div>
      <div className="character-detail-grid">
        <CharacterStats life={life} />
        <RecentChanges life={life} />
        <div
          className="character-background"
          aria-label={t("Life and background")}
        >
          {life.ruleset === "expanded-1" ? <ExpandedDetails life={life} character /> : (
            <section className="rail-section">
              <h2 id={characterHeading("standing")} tabIndex={-1}>{t("Standing")}</h2>
              <p>{t("Standing not recorded")}</p>
            </section>
          )}
          <section>
            <h2>{t("The life you were given")}</h2>
            <dl className="detail-list">
              <div>
                <dt>{t("Born in")}</dt>
                <dd>{t(REGIONS[life.birthRegion].name)}</dd>
              </div>
              <div>
                <dt>{t("Home now")}</dt>
                <dd>{t(REGIONS[life.region].name)}</dd>
              </div>
              <div>
                <dt>{t("Family background")}</dt>
                <dd>
                  {life.ruleset === "expanded-1"
                    ? expandedLabel(
                        life.expansion.origin.wealth,
                        life.language ?? "en",
                      )
                    : t(life.background)}
                </dd>
              </div>
              <div>
                <dt>{t("Natural aptitude")}</dt>
                <dd>
                  {life.ruleset === "expanded-1"
                    ? talentAssessmentText(life, language)
                    : t(life.aptitude)}
                </dd>
              </div>
              {life.ruleset === "expanded-1" && life.phase !== "ended" && (
                <div>
                  <dt>{language === "th" ? "ปัจจัยลาปลาซ" : "Laplace Factor"}</dt>
                  <dd>{life.expansion.genetics.carrier
                    ? (language === "th" ? "มี" : "Yes")
                    : (language === "th" ? "ไม่มี" : "No")}</dd>
                  {life.expansion.genetics.discovered && <dd>{confirmedFactorText(life.expansion.genetics, language)}</dd>}
                </div>
              )}
              <div>
                <dt>{t("Temperament")}</dt>
                <dd>{t(life.personality)}</dd>
              </div>
              <div>
                <dt>{t("Calling")}</dt>
                <dd>{t(careerTitle(life))}</dd>
              </div>
              <div>
                <dt>{t("Your people")}</dt>
                <dd>{t(RACES[life.race].description)}</dd>
              </div>
            </dl>
            <div className="memory-summary">
              <Sparkles size={20} />
              <h3>{t("What you remember")}</h3>
              <p>
                {t(
                  life.flags.silentCasting
                    ? "You discovered that intention can shape a spell without an incantation."
                    : "You remember another world, another lifetime. These memories give you a different way of seeing.",
                )}
              </p>
              {life.flags.sharedSecret && (
                <p>{t("You have trusted someone with your secret.")}</p>
              )}
              {life.flags.earlyMana && (
                <p>{t("Early practice is helping your mana develop.")}</p>
              )}
            </div>
          </section>
        </div>
        <div className="character-training" aria-label={t("Training and work")}>
          <Training
            life={life}
            onStudyChange={life.phase === "alive" ? onStudyChange : undefined}
          />
          {life.ruleset === "expanded-1" && (
            <SwordProgress life={life} onSelect={onSwordStyle} />
          )}
          <CareerProgress life={life} character />
          {life.ruleset === "expanded-1" && <EducationProgress life={life} />}
        </div>
        <MarriageSection life={life} />
        <Family life={life} character />
        <Spellbook life={life} />
      </div>
    </div>
  );
}
