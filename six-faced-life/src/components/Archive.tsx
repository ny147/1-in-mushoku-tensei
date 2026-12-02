import { useI18n } from "../i18n/context";
import type {ReactNode} from 'react';
import { Retrospective } from "./Retrospective";
import { expandedLabel } from "../i18n/expanded";
import { careerTitle } from "../game/simulation";
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Flower2,
  Heart,
  MapPin,
  Sparkles,
  Swords,
} from "lucide-react";
import type { Life } from "../game/types";
import { languageOf } from "../i18n/locale";
import { translate } from "../i18n/messages";
import { CAREERS, RACES, REGIONS, rankFor } from "../game/world";
import { magicCapFor } from "../game/expanded/magic-rank";
import { SwordProgress } from "./SwordProgress";
import { LifeRecord, LifeTimeline } from "./LifeView";
import { archiveRowId } from '../navigation';

export function Ending({
  life,
  onNew,
  onBack,
  saved = true,
  scene,
}: {
  life: Life;
  onNew: () => void;
  onBack?: () => void;
  saved?: boolean;
  scene?:ReactNode;
}) {
  const { t } = useI18n();

  return (
    <div className="ending-page page-enter">
      {scene}
      {onBack && (
        <button className="text-button" onClick={onBack}>
          <ArrowLeft size={15} />
          {t("Back to past lives")}
        </button>
      )}
      <section className="ending-letter">
        <header className="ending-heading">
          <Flower2 size={32} strokeWidth={1.3} aria-hidden="true" />
          <h2 id="retrospective-heading" tabIndex={-1}>
            {t("Once, you were")}
            <br />
            {life.name} {life.surname}
            {t(".")}
          </h2>
          <p className="ending-years">
            {t(RACES[life.race].name)} {t(" · ")}
            {life.age} {t(" years in this world")}
          </p>
        </header>
        <p className="ending-cause">
          {life.ruleset === "expanded-1"
            ? expandedLabel(life.ending?.cause ?? "", life.language ?? "en")
            : t(life.ending?.cause)}
        </p>
        {life.ruleset !== "expanded-1" && (
          <blockquote>{t(life.ending?.legacy)}</blockquote>
        )}
        <p className="ending-reflection">
          {t("Not every day was remarkable. Not every choice was easy.")}
          <br />
          {t("But this life was yours, and it mattered.")}
        </p>
        <div className="legacy-grid">
          <div>
            <MapPin size={18} />
            <strong>{t(REGIONS[life.region].short)}</strong>
            <span>{t("Your last home")}</span>
          </div>
          <div>
            <Sparkles size={18} />
            <strong>
              {t(rankFor(life.training.magicXp, magicCapFor(life)))}
            </strong>
            <span>{t("Magic rank")}</span>
          </div>
          <div>
            <Swords size={18} />
            <strong>
              {t(rankFor(life.training.swordXp, life.training.swordCap))}
            </strong>
            <span>{t("Sword rank")}</span>
          </div>
          <div>
            <Heart size={18} />
            <strong>
              {t(
                life.ruleset === "expanded-1"
                  ? careerTitle(life)
                  : life.flags.parent
                    ? "A parent"
                    : life.flags.partnered
                      ? "A partner"
                      : CAREERS[life.career].name,
              )}
            </strong>
            <span>{t("One part of your story")}</span>
          </div>
        </div>
        {life.ruleset === "expanded-1" && life.expansion.swords && (
          <SwordProgress life={life} />
        )}
        <span className="ending-saved">
          <BookOpen size={14} />
          {t(
            saved
              ? "This life is kept in your past lives."
              : "Your latest progress is not yet saved. Keep this tab open and retry saving above.",
          )}
        </span>
        <button className="button primary" onClick={onNew}>
          {t("Somewhere, begin again")}
          <ArrowRight size={17} />
        </button>
      </section>
      {life.ruleset === "expanded-1" ? (
        <Retrospective life={life} />
      ) : (
        <p className="expanded-note">
          {life.language === "th"
            ? "ชีวิตเก่าไม่ได้บันทึกการสมรสและผู้สืบสกุลครบถ้วน ข้อมูลที่ไม่ทราบจึงไม่ได้แสดงเป็นศูนย์"
            : "Legacy lives did not record complete marriage or descendant histories. Unrecorded facts are unknown, rather than zero."}
        </p>
      )}
      <LifeTimeline life={life} />
      <LifeRecord life={life} all />
    </div>
  );
}

export function Archive({
  lives,
  lifeHref,
  onRead,
  onNew,
  hasActive = false,
  saved = true,
}: {
  lives: Life[];
  lifeHref: (life: Life) => string;
  onRead: (life: Life) => void;
  onNew: () => void;
  hasActive?: boolean;
  saved?: boolean;
}) {
  const { t } = useI18n();

  if (!lives.length)
    return (
      <section className="empty-archive archive-cover page-enter">
        <BookOpen size={42} strokeWidth={1} />
        <h2>{t("Every life leaves a story.")}</h2>
        <p>
          {t("Your completed lives will be kept here.")}
          <br />
          {t("For now, there are still pages waiting to be written.")}
        </p>
        <button className="button primary" onClick={onNew}>
          {t(hasActive ? "Return to your life" : "Begin a new life")}
          <ArrowRight size={17} />
        </button>
        <span>
          {t(
            saved
              ? "Browser-local archive · up to 20 lives"
              : "Saving unavailable · keep this tab open",
          )}
        </span>
      </section>
    );
  return (
    <div className="archive-list page-enter">
      <p className="archive-intro">
        {t(
          "Different names, different paths. Every one of them, a life you lived.",
        )}
      </p>
      {lives.map((life) => (
        <a
          className="archived-life"
          id={archiveRowId(life.id)}
          href={lifeHref(life)}
          key={life.id}
          onClick={event => {
            if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey ||
              (event.currentTarget.target && event.currentTarget.target !== '_self')) return;
            event.preventDefault();
            onRead(life);
          }}
        >
          <span className="archive-seal">{life.name.charAt(0)}</span>
          <span>
            <strong>
              {life.name} {life.surname}
            </strong>
            <small>
              {t(RACES[life.race].name)} {t(" · ")}
              {t(REGIONS[life.birthRegion].short)} {t(" ·")}
              {t(" ")}
              {life.age} {t(" years")}
            </small>
            <span lang={languageOf(life)}>
              {life.ruleset === "expanded-1"
                ? (life.expansion.summary?.narrative[languageOf(life)].split(
                    "\n",
                  )[0] ?? "")
                : translate(languageOf(life), life.ending?.legacy ?? "")}
            </span>
            <small className="archive-language" lang={languageOf(life)}>
              {languageOf(life) === "th" ? "ไทย" : "English"}
            </small>
          </span>
          <ArrowRight size={20} />
        </a>
      ))}
      <p className="local-note">
        {t(
          saved
            ? "Your most recent 20 completed lives are saved in this browser."
            : "Your latest progress is not yet saved. Keep this tab open and retry saving above.",
        )}
      </p>
    </div>
  );
}
