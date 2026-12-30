import { useI18n } from "../i18n/context";
import { Compass, MapPin, Maximize2, Mountain, Sparkles, X } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { Life, RegionId } from "../game/types";
import { RACES, REGIONS } from "../game/world";
import { WorldMap } from "./WorldMap";
import { successionHistory } from "../i18n/succession";

export function WorldView({ life }: { life: Life | null }) {
  const { t, language } = useI18n();

  const [selected, setSelected] = useState<RegionId>(life?.region ?? "asura");
  const dialogTitle = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const mapOpener = useRef<HTMLButtonElement>(null);
  const region = REGIONS[selected];
  const currentRegion = life?.phase === "ended" ? undefined : life?.region;
  return (
    <div className="world-page page-enter">
      <div className="world-intro">
        <p>{t("Six regions. Countless possible lives.")}</p>
        <span className="world-desktop-hint">
          <Compass size={15} aria-hidden="true" />
          {t("Choose a region on the map or in the list")}
        </span>
      </div>
      <WorldMap selected={selected} current={currentRegion} onSelect={setSelected} />
      <button
        ref={mapOpener}
        type="button"
        className="atlas-enlarge"
        aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}
      >
        <Maximize2 size={16} aria-hidden="true" />
        {t("View larger map")}
      </button>
      <dialog
        ref={dialog}
        className="atlas-dialog"
        aria-labelledby={dialogTitle}
        onClose={() => mapOpener.current?.focus()}
      >
        <header>
          <h2 id={dialogTitle}>{t("World atlas")}</h2>
          <button type="button" aria-label={t("Close map")} onClick={() => dialog.current?.close()}>
            <X size={22} aria-hidden="true" />
          </button>
        </header>
        <div className="atlas-scroll" role="region" aria-label={t("Scrollable world map")} tabIndex={0}>
          <WorldMap selected={selected} current={currentRegion} mode="large" />
        </div>
      </dialog>
      <p className="map-caption">
        {t(
          "Geography is simplified. Birth weights reflect game balance.",
        )}
      </p>
      <div className="world-below">
        <nav className="region-list" aria-label={t("World regions")}>
          {Object.entries(REGIONS).map(([id, r]) => (
            <button
              key={id}
              className={id === selected ? "active" : ""}
              onClick={() => setSelected(id as RegionId)}
              aria-pressed={id === selected}
            >
              <MapPin size={16} />
              <span>{t(r.name)}</span>
              {currentRegion === id && (
                <span className="you-tag">{t("You")}</span>
              )}
            </button>
          ))}
        </nav>
        <section className="region-detail">
          <div className="region-picker">
            <label htmlFor="world-region">{t("Explore a region")}</label>
            <select
              id="world-region"
              value={selected}
              onChange={(event) => setSelected(event.target.value as RegionId)}
            >
              {Object.entries(REGIONS).map(([id, region]) => (
                <option key={id} value={id}>
                  {t(region.name)}{life?.region === id ? ` · ${t("Your home")}` : ""}
                </option>
              ))}
            </select>
          </div>
          <div className="region-plate">
            <img src={`/assets/pixel-life/regions/${selected}.png`} alt="" width={768} height={256} />
          </div>
          <div className="region-title">
            <Mountain size={25} strokeWidth={1.2} />
            <h2>{t(region.name)}</h2>
            {life?.region === selected && (
              <span className="subtle-tag">{t("Your home")}</span>
            )}
          </div>
          <p>{t(region.description)}</p>
          <dl>
            <div>
              <dt>
                <Sparkles size={14} />
                {t("Known for")}
              </dt>
              <dd>{t(region.opportunity)}</dd>
            </div>
            <div>
              <dt>{t("Possible beginnings")}</dt>
              <dd>
                {t(
                  [
                    ...new Set(
                      life?.ruleset === "expanded-1" && selected === "demon"
                        ? [...region.races, "superd" as const]
                        : region.races,
                    ),
                  ]
                    .map((id) => t(RACES[id].name))
                    .join(", "),
                )}
              </dd>
            </div>
            <div>
              <dt>{t("Random birth weight")}</dt>
              <dd>
                {region.weight}
                {t("% of new lives")}
              </dd>
            </div>
          </dl>
          <p className="region-travel-note">
            {t(
              "A birthplace is a beginning, not a boundary. Travel opportunities can appear as your life unfolds.",
            )}
          </p>
        </section>
      </div>
      {life?.ruleset === "expanded-1" && (
        <section className="expanded-details">
          <h2>
            {language === "th"
              ? "ยุคสมัยและขอบเขตประวัติศาสตร์"
              : "Era and historical boundaries"}
          </h2>
          <p>
            {language === "th"
              ? "ชีวิตใหม่เกิดอย่างสุ่มในปี K397–K427 ภัยพิบัติมานาเกิดใน K417 ตัวเลขปีใช้ลำดับเหตุการณ์จากแหล่งข้อมูลรอง ไม่ใช่ผลตรวจสอบต้นฉบับครบถ้วน"
              : "New lives are born uniformly in K397–K427. The Mana Calamity occurs in K417. These year anchors use a secondary chronology, rather than a complete primary-text audit."}{" "}{successionHistory(life, language)}
          </p>
          <p>
            {language === "th"
              ? "มิกุรด์และสเปิร์ดเกิดบนทวีปปีศาจ ส่วนที่อื่นยังมีเผ่าพันธุ์ตามพื้นที่ ความขัดแย้งในภูมิภาคและเหตุการณ์หลัง K430 เป็นเรื่องแต่งสำหรับเกม การท้าชิงเจ็ดมหาอำนาจเปิดเฉพาะอันดับ 5–7 หลัง K430 เท่านั้น"
              : "Migurd and Superd protagonists begin on the Demon Continent. Regional conflicts and continuation after K430 are authored game material. Seven Great Powers challenges permit only positions 5–7, after K430."}
          </p>
          <p>
            {language === "th"
              ? "ฮิโตงามิเริ่มรับคนตั้งแต่ K417 และองค์กรของออร์สเตดตั้งแต่ K425 โดยไม่มีกำหนดสิ้นสุด ข้อเสนอหลัง K430 เป็นเรื่องแต่งสำหรับเกม ผู้ที่อายุ 18 ปีขึ้นไปและยังไม่สังกัดฝ่ายใดต้องมีประสบการณ์เวทมนตร์หรือดาบสายใดสายหนึ่งอย่างน้อย 60 หรือชื่อเสียงอย่างน้อย 12 ไม่จำเป็นต้องมีคนรู้จัก เมื่อสุ่มเหตุการณ์ แต่ละฝ่ายที่เข้าเกณฑ์มีโอกาสยื่นข้อเสนอ 30% คุณเข้าร่วมได้เพียงฝ่ายเดียวตลอดชีวิต"
              : "Hitogami recruits from K417 and the Orsted Corporation from K425, with no end date. Offers after K430 are original game stories. Unaffiliated adults aged 18 or older need 60 magic XP, 60 XP in one sword style, or 12 reputation. No social contact is required. Each eligible faction has a 30% chance per random event roll. You can join only one side in a lifetime."}
          </p>
          <p>
            {language === "th"
              ? "ความยากจน การเสียชีวิต พรสวรรค์ ค่าเรียน และการสืบทอดเป็นสมดุลเกม ไม่ใช่สถิติหรือพันธุศาสตร์จากต้นฉบับ"
              : "Poverty weights, mortality, talents, school costs and inheritance probabilities are authored game balance, rather than canon statistics or biological genetics."}
          </p>
        </section>
      )}
    </div>
  );
}
