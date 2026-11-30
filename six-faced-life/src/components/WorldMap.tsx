import { MapPin } from "lucide-react";
import { useI18n } from "../i18n/context";
import { REGIONS } from "../game/world";
import type { RegionId } from "../game/types";

const mapWidth = 1000;
const mapHeight = 680;
type MapPoint = readonly [x: number, y: number];

// These anchors are part of the illustration and use its SVG coordinate space.
const regionPoints = {
  asura: [151, 222],
  ranoa: [250, 122],
  millis: [789, 582],
  forest: [858, 461],
  demon: [833, 224],
  begaritt: [155, 565],
} as const satisfies Record<RegionId, MapPoint>;
const regionIds = Object.keys(regionPoints) as RegionId[];

const places = [
  { name: "Fittoa", point: [139, 166], label: [126, 160], align: "end" },
  { name: "Sharia", point: [202, 95], label: [190, 91], align: "end" },
  { name: "Rikarisu", point: [852, 105], label: [840, 105], align: "end" },
  { name: "Wind Port", point: [907, 334], label: [905, 321], align: "start", port: true },
  { name: "Zant Port", point: [882, 384], label: [892, 377], align: "start", port: true },
  { name: "Millishion", point: [861, 593], label: [872, 589], align: "start" },
  { name: "Rapan", point: [266, 608], label: [278, 629], align: "start" },
] as const;

const continents = [
  { name: "Central Continent", point: [306, 253] },
  { name: "Heaven Continent", point: [619, 87] },
  { name: "Millis Continent", point: [641, 539] },
] as const;
const landmarkNames = [...places, ...continents].map(({ name }) => name);

function anchorStyle([x, y]: MapPoint) {
  return { left: `${(x / mapWidth) * 100}%`, top: `${(y / mapHeight) * 100}%` };
}

export function WorldMap({
  selected,
  current,
  onSelect,
  mode = "atlas",
}: {
  selected: RegionId;
  current?: RegionId;
  onSelect?: (id: RegionId) => void;
  mode?: "atlas" | "compact" | "large";
}) {
  const { t } = useI18n();
  const compact = mode === "compact";
  const large = mode === "large";
  const mapNames = large ? [...landmarkNames, ...regionIds.map((id) => REGIONS[id].name)] : landmarkNames;
  const currentPoint = current && regionPoints[current];
  const [selectedX, selectedY] = regionPoints[selected];

  return (
    <div className={`world-map world-map--${mode}`}>
      <div className="world-map-sheet">
        <img
          className="atlas-artwork"
          src="/assets/world-atlas.svg"
          width={mapWidth}
          height={mapHeight}
          alt={t("An illustrated map of the Six-Faced World")}
          draggable={false}
        />
        {!compact && (
          <svg
            className="atlas-labels"
            viewBox={`0 0 ${mapWidth} ${mapHeight}`}
            role="img"
            aria-label={t("Map landmarks")}
          >
            <desc>{mapNames.map((name) => t(name)).join(", ")}</desc>
            {continents.map(({ name, point: [x, y] }) => (
              <text key={name} className="atlas-continent-label" x={x} y={y}>
                {t(name)}
              </text>
            ))}
            {places.map((place) => {
              const { name, point: [x, y], label: [labelX, labelY], align } = place;
              const port = "port" in place;
              return (
                <g key={name} className={port ? "atlas-port" : "atlas-place"}>
                  <line x1={x} y1={y} x2={labelX} y2={labelY} />
                  {port ? (
                    <rect x={x - 4} y={y - 4} width="8" height="8" rx="1" />
                  ) : (
                    <circle cx={x} cy={y} r="3.5" />
                  )}
                  <text x={labelX} y={labelY - 4} textAnchor={align}>{t(name)}</text>
                </g>
              );
            })}
            {large && regionIds.map((id) => {
              const [x, y] = regionPoints[id];
              return (
                <g key={id} className={`atlas-region-label${selected === id ? " selected" : ""}`}>
                  <circle cx={x} cy={y} r="5" />
                  <text x={x} y={y + 25}>{t(REGIONS[id].short)}</text>
                </g>
              );
            })}
            {!large && (
              <circle className="atlas-phone-selection" cx={selectedX} cy={selectedY} r="10" />
            )}
          </svg>
        )}
        {mode === "atlas" && regionIds.map((id) => (
          <button
            key={id}
            type="button"
            className={`map-location${selected === id ? " selected" : ""}`}
            style={anchorStyle(regionPoints[id])}
            onClick={() => onSelect?.(id)}
            aria-label={t(`Explore ${REGIONS[id].name}`)}
            aria-pressed={selected === id}
          >
            <span className="map-location-dot" />
            <span className="map-location-name">{t(REGIONS[id].short)}</span>
          </button>
        ))}
        {current && currentPoint && !compact && (
          <span
            className="atlas-you-pin"
            style={anchorStyle(currentPoint)}
            role="img"
            aria-label={t("You are in {region}", { region: t(REGIONS[current].name) })}
          >
            <MapPin size={14} aria-hidden="true" />
            {t("You")}
          </span>
        )}
        {compact && (
          <span className="atlas-compact-pin" style={anchorStyle(regionPoints[selected])} aria-hidden="true">
            <MapPin size={19} />
          </span>
        )}
      </div>
      {compact && <p className="atlas-compact-label">{t(REGIONS[selected].name)}</p>}
    </div>
  );
}
