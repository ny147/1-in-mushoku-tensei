import { previousLife } from "../game/expanded/memories";
import { useI18n } from "../i18n/context";
import { ExpandedDetails, OriginWarnings } from "./ExpandedDetails";
import { expandedLabel } from "../i18n/expanded";
import {
  ArrowRight,
  Calendar,
  Check,
  Dices,
  Droplet,
  Flame,
  HeartPulse,
  Languages,
  Leaf,
  MapPin,
  Mountain,
  Sparkles,
  Wind,
} from "lucide-react";
import { useState } from "react";
import { MAX_BIRTH_YEAR, MIN_BIRTH_YEAR } from "../game/expanded/balance";
import type { Language, Life, MagicSchool, RegionId } from "../game/types";
import { MAGIC_SCHOOLS, SCHOOL_IDS } from "../game/progression";
import { RACES, REGIONS } from "../game/world";
import { Landscape } from "./Landscape";

const birthYears = Array.from(
  { length: MAX_BIRTH_YEAR - MIN_BIRTH_YEAR + 1 },
  (_, index) => MIN_BIRTH_YEAR + index,
);

const disciplines = {
  water: { icon: Droplet, label: "Water" },
  fire: { icon: Flame, label: "Fire" },
  earth: { icon: Mountain, label: "Earth" },
  wind: { icon: Wind, label: "Wind" },
  healing: { icon: HeartPulse, label: "Healing" },
};

export function SetupLanguage({ onChange }: { onChange: (language: Language) => void }) {
  const { language, t } = useI18n();
  const help = t("You can switch languages in your chronicle while playing.");
  return (
    <div className="setup-language">
      <span id="life-language-help">{help}</span>
      <div className="select-wrap">
        <Languages size={17} aria-hidden="true" />
        <select
          aria-label="Language / ภาษา"
          aria-describedby="life-language-help"
          id="life-language"
          value={language}
          onChange={(event) => onChange(event.target.value as Language)}
        >
          <option value="en" lang="en">English</option>
          <option value="th" lang="th">ไทย</option>
        </select>
      </div>
    </div>
  );
}

export function NewLife({
  onCreate,
  activeName,
  onCancel,
  saved = true,
}: {
  onCreate: (name: string, region: RegionId | undefined, language: Language, birthYear: number | undefined, magicPractice: MagicSchool) => void;
  activeName?: string;
  onCancel: () => void;
  saved?: boolean;
}) {
  const { t, language } = useI18n();
  const hasActive = activeName !== undefined;

  const [name, setName] = useState("");
  const [region, setRegion] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [magicPractice, setMagicPractice] = useState<MagicSchool | "">("");
  const [replace, setReplace] = useState(false);
  const firstSpell = magicPractice && MAGIC_SCHOOLS[magicPractice].spells[0];

  return (
    <div className="new-life page-enter">
      <div className="opening-art">
        <picture className="landscape">
          <img
            src="/assets/asura-golden-hour.webp"
            alt={t("An original painting of a sunlit fantasy village, golden fields, and distant mountains")}
            width={1024}
            height={1536}
            fetchPriority="high"
          />
        </picture>
        <div className="opening-shade" />
        <div className="opening-art-copy">
          <Leaf size={26} strokeWidth={1.3} />
          <p>
            {t("Somewhere in the Six-Faced World,")}
            <br />
            {t("a life is waiting to begin.")}
          </p>
        </div>
        <span className="art-credit">{t("An imagined corner of Asura")}</span>
      </div>
      <h1 className="opening-title" id="page-title" tabIndex={-1}>
        {t("A new world.")}
        <br />
        <span>{t("A second chance.")}</span>
      </h1>
      <div className="opening-copy">
        <p className="opening-description">
          {t("You remember a life before this one.")}
          <br />
          {t("What you do with this one is up to you.")}
        </p>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!magicPractice) return;
            if (hasActive && !replace) {
              setReplace(true);
              return;
            }
            onCreate(
              name,
              region ? (region as RegionId) : undefined,
              language,
              birthYear ? Number(birthYear) : undefined,
              magicPractice,
            );
          }}
        >
          <label htmlFor="name">
            {t("Your name ")}
            <span>{t("optional")}</span>
          </label>
          <input
            id="name"
            maxLength={32}
            autoComplete="off"
            placeholder={t("Let this world name you")}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <div className="birth-fields">
            <div>
              <label htmlFor="birthplace">{t("Birthplace")}</label>
              <div className="select-wrap">
                <MapPin size={16} aria-hidden="true" />
                <select
                  id="birthplace"
                  value={region}
                  onChange={(event) => setRegion(event.target.value)}
                >
                  <option value="">{t("Let fate decide")}</option>
                  {Object.entries(REGIONS).map(([id, r]) => (
                    <option value={id} key={id}>{t(r.short)}</option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label htmlFor="birth-year">{t("Birth year")}</label>
              <div className="select-wrap">
                <Calendar size={16} aria-hidden="true" />
                <select
                  id="birth-year"
                  value={birthYear}
                  onChange={(event) => setBirthYear(event.target.value)}
                >
                  <option value="">{t("Let fate decide")}</option>
                  {birthYears.map((year) => (
                    <option value={year} key={year}>K{year}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
          <p className="fate-note">
            <Dices size={16} aria-hidden="true" />
            {t("Your family, race, and gifts are drawn by fate.")}
          </p>
          <fieldset className="birth-practice" aria-describedby="birth-magic-practice-help">
            <legend>{t("Initial magic practice")} <span>{t("Required")}</span></legend>
            <div className="discipline-options">
              {SCHOOL_IDS.map((id) => {
                const { icon: Icon, label } = disciplines[id];
                return (
                  <label key={id}>
                    <input
                      type="radio"
                      name="birth-magic-practice"
                      value={id}
                      required
                      checked={magicPractice === id}
                      onChange={() => setMagicPractice(id)}
                    />
                    <Icon size={23} strokeWidth={1.7} aria-hidden="true" />
                    {t(label)}
                    {magicPractice === id && (
                      <Check className="practice-check" size={13} strokeWidth={3} aria-hidden="true" />
                    )}
                  </label>
                );
              })}
            </div>
            <p className="spell-preview" aria-live="polite">
              {firstSpell ? (
                <>
                  <strong>{t("First spell")} · {t(firstSpell.name)}</strong>{" "}
                  {t(firstSpell.description)}
                </>
              ) : t("Choose a discipline to see its first spell.")}
            </p>
            <p id="birth-magic-practice-help">
              {t("You can switch disciplines from age eight.")}
            </p>
          </fieldset>
          {saved && hasActive && (
            <p className="setup-save-note">
              {activeName
                ? t("{name} is saved in this browser.", { name: activeName })
                : t("Your unfinished life is saved in this browser.")}
            </p>
          )}
          {replace && (
            <div className="inline-warning" role="alert">
              {t(
                "Beginning again replaces your unfinished life. Completed lives stay in your archive.",
              )}
              <button type="button" className="text-button" autoFocus onClick={onCancel}>
                {t("Keep my current life")}
              </button>
            </div>
          )}
          <button className="button primary begin-button" type="submit">
            {t(
              replace ? "Leave this life and begin again" : "Begin a new life",
            )}
            <ArrowRight size={18} />
          </button>
          {hasActive && !replace && (
            <button
              type="button"
              className="button quiet return-button"
              onClick={onCancel}
            >
              {t("Return to your chronicle")}
            </button>
          )}
          {saved && !hasActive && (
            <p className="setup-save-note">
              {t("Your life will be saved in this browser.")}
            </p>
          )}
        </form>
      </div>
    </div>
  );
}

export function BirthRecord({
  life,
  onBegin,
}: {
  life: Life;
  onBegin: () => void;
}) {
  const { t, language } = useI18n();
  const region = t(REGIONS[life.birthRegion].name);
  const birthplace = language === "en" ? `the ${region.replace(/^The /, "")}` : region;

  return (
    <section className="birth-record page-enter">
      <div className="birth-illustration">
        <Landscape
          alt={t("A peaceful village in an original fantasy landscape")}
        />
        <div className="birth-greeting">
          <h1 id="page-title" tabIndex={-1}>
            {t("Welcome back to the world.")}
          </h1>
          <p>{t("A different sky. The same soul.")}</p>
        </div>
      </div>
      <div className="birth-paper">
        <div className="birth-name">
          {life.name} {life.surname}
        </div>
        <p>
          {life.ruleset === "expanded-1"
            ? t("You are born in {region} in {year}.", {
                region: birthplace,
                year: `K${life.expansion.birthYear}`,
              })
            : t("You are born in {region}.", { region: birthplace })}
        </p>
        <div className="memory-seal">
          <Sparkles size={17} aria-hidden="true" />
          <span>{t("You carry memories of a previous life.")}</span>
        </div>
        <dl className="birth-details">
          <div>
            <dt>{t("Race")}</dt>
            <dd>{t(RACES[life.race].name)}</dd>
          </div>
          {life.ruleset === "expanded-1" && (
            <div>
              <dt>{t("Family resources")}</dt>
              <dd>{expandedLabel(life.expansion.origin.wealth, language)}</dd>
            </div>
          )}
          <div>
            <dt>{t("A natural gift")}</dt>
            <dd>
              {life.ruleset === "expanded-1"
                ? t("Not assessed")
                : t(life.aptitude)}
            </dd>
          </div>
          {life.ruleset === "expanded-1" && (
            <div>
              <dt>{t("Initial magic practice")}</dt>
              <dd>{t(MAGIC_SCHOOLS[life.expansion.study].name)}</dd>
            </div>
          )}
          {life.ruleset === "expanded-1" && (
            <div>
              <dt>{language === "th" ? "อาชีพในชาติก่อน" : "Previous life"}</dt>
              <dd>{previousLife(life).name[language === "th" ? 1 : 0]}</dd>
            </div>
          )}
        </dl>
        {life.ruleset === "expanded-1" && <OriginWarnings life={life} birth />}
        <button className="button primary" type="button" onClick={onBegin}>
          {t("Open my chronicle")}
          <ArrowRight size={18} />
        </button>
        <details className="birth-origins">
          <summary>{t("Origins and household")}</summary>
          {life.ruleset === "expanded-1" ? (
            <ExpandedDetails life={life} birth />
          ) : (
            <dl className="expanded-facts">
              <div>
                <dt>{t("Family")}</dt>
                <dd>{t(life.background.replace("A ", ""))}</dd>
              </div>
            </dl>
          )}
        </details>
      </div>
    </section>
  );
}
