import { ChevronRight } from "lucide-react";
import type { MouseEvent } from "react";
import { CAREER_NODES } from "../game/expanded/career-catalogue";
import { careerNode, pathRequirements } from "../game/expanded/career-paths";
import { expandedPromotionRequirements } from "../game/expanded/careers";
import type { HouseProvider } from "../game/expanded/house-state";
import { isRuler } from "../game/expanded/governance";
import {
  CAREER_TITLES,
  PROMOTION_REPUTATION,
  PROMOTION_XP,
  careerTitle,
  getProgression,
  promotionSkill,
} from "../game/progression";
import type { ExpandedLife, Life } from "../game/types";
import { careerNodeText } from "../i18n/careers";
import { useI18n } from "../i18n/context";
import { currentRequirementText } from "../i18n/current-requirements";
import { expandedLabel } from "../i18n/expanded";
import { houseSponsorName } from "../i18n/houses";
import { routeHref, type CharacterSection } from "../navigation";

type I18n = ReturnType<typeof useI18n>;

export function standingSummary(life: Life, { t, language }: I18n): string[] {
  if (life.ruleset !== "expanded-1") return [t("Standing not recorded")];

  const { standing, social, succession, house, politics } = life.expansion;
  const lines = [expandedLabel(standing.status, language)];
  if (standing.title !== null)
    lines.push(t("World title {rank}", { rank: standing.title }));
  const debt = social?.debt;
  if (debt?.status === "service" && debt.service?.endedYear === null) {
    const years = debt.service.requiredYears - debt.service.completedYears;
    if (years > 0)
      lines.push(t("Creditor service remaining: {years}", { years }));
  }
  if (house?.sponsorship?.status === "owed")
    lines.push(t("Tuition sponsorship service due"));
  const providers = house?.service.providers ?? {};
  for (const provider of Object.keys(providers) as HouseProvider[]) {
    if (providers[provider]?.request?.status === "service")
      lines.push(
        t("House service due: {house}", {
          house: houseSponsorName(provider, language),
        }),
      );
  }
  if (
    house?.service.terms.some(
      (term) => term.completedYear === null && term.cancelledYear === null,
    )
  )
    lines.push(t("Marriage alliance service due"));
  if (succession?.court.request?.status === "service")
    lines.push(t("Crown service due"));
  if (politics.faction && politics.obligations > 0)
    lines.push(
      t("Faction obligations: {count}", { count: politics.obligations }),
    );
  return lines;
}

function careerSummary(life: Life, { t, language }: I18n): string[] {
  if (life.ruleset === "expanded-1") {
    if (isRuler(life)) return [t("Ruler of Asura")];
    const { role, records } = life.expansion.career;
    const node = careerNode(life);
    if (node) {
      const next = Object.values(CAREER_NODES).filter(
        (candidate) =>
          candidate.predecessor === node.id &&
          candidate.occupation !== "cleric",
      );
      return [
        careerNodeText(node.id, language),
        ...next.map((candidate) => {
          const missing = pathRequirements(life, candidate.id).filter(
            (requirement) => !requirement.met,
          );
          const requirements = missing.map((requirement) =>
            currentRequirementText(requirement, language),
          );
          return `${t("Next milestone")} · ${careerNodeText(candidate.id, language)} · ${requirements.join(", ") || t("Requirements met")}`;
        }),
        ...(!next.length ? [t("No next rank recorded")] : []),
      ];
    }
    const requirements = expandedPromotionRequirements(life);
    const title = expandedLabel(role, language);
    if (
      life.expansion.careerPaths ||
      ["child", "student", "retired"].includes(role)
    )
      return [title, t("No rank yet")];
    const level = records[role].level;
    const next = requirements.length
      ? `${t("Next milestone")} · ${t("Level {level}", { level: level + 1 })} · ${requirements.map((row) => currentRequirementText(row, language)).join(", ")}`
      : t("No next rank recorded");
    return [`${title} · ${t("Level {level}", { level })}`, next];
  }

  const { career } = getProgression(life);
  const ranks = CAREER_TITLES[life.career];
  if (!ranks) return [t(careerTitle(life)), t("No rank yet")];
  if (career.level >= 3)
    return [t(ranks[career.level]), t("No next rank recorded")];
  const skill = promotionSkill(life);
  const requirements = [
    `${t("Career experience")} ${Math.round(career.experience)} / ${PROMOTION_XP[career.level]}`,
    `${Math.round(skill.current)} / ${t(`${skill.required} ${skill.label}`)}`,
    `${Math.round(career.reputation)} / ${t(`${PROMOTION_REPUTATION[career.level]} reputation`)}`,
  ];
  return [
    t(ranks[career.level]),
    `${t("Next milestone")} · ${t(ranks[career.level + 1])} · ${requirements.join(", ")}`,
  ];
}

export function marriageRecords(life: ExpandedLife) {
  const { people, marriages } = life.expansion.family;
  return marriages.map((marriage) => ({
    ...marriage,
    name: people.find((person) => person.id === marriage.person)?.name,
  }));
}

function marriageSummary(life: Life, { t }: I18n): string[] {
  const active =
    life.ruleset === "expanded-1"
      ? marriageRecords(life).filter((marriage) => marriage.end === null)
      : [];
  return active.length
    ? active.map(({ name, start }) =>
        t("{name}, since K{year}", { name: name ?? t("Spouse"), year: start }),
      )
    : [t("No active marriage recorded")];
}

export function relationshipSummary(life: Life, { t }: I18n): string {
  const family = life.ruleset === "expanded-1" ? life.expansion.family : null;
  const children =
    family?.directBorn ??
    life.family.filter((person) => person.role === "Child").length;
  const friends =
    family?.friends.filter((person) => person.role === "friend").length ?? 0;
  const rivals =
    family?.friends.filter((person) => person.role === "rival").length ?? 0;
  return [
    t("Children {count}", { count: children }),
    t("Friends {count}", { count: friends }),
    t("Rivals {count}", { count: rivals }),
  ].join(" · ");
}

export type CharacterLink = (
  event: MouseEvent<HTMLAnchorElement>,
  section: CharacterSection,
) => void;

export function LifeAtAGlance({
  life,
  onOpen,
}: {
  life: Life;
  onOpen: CharacterLink;
}) {
  const i18n = useI18n();
  const { t } = i18n;
  const rows: { section: CharacterSection; label: string; lines: string[] }[] =
    [
      {
        section: "standing",
        label: "Standing",
        lines: standingSummary(life, i18n),
      },
      { section: "career", label: "Career", lines: careerSummary(life, i18n) },
      {
        section: "marriage",
        label: "Marriage",
        lines: marriageSummary(life, i18n),
      },
      {
        section: "relationships",
        label: "Relationships",
        lines: [relationshipSummary(life, i18n)],
      },
    ];
  return (
    <section
      className="life-at-a-glance"
      aria-labelledby="life-at-a-glance-heading"
    >
      <h2 id="life-at-a-glance-heading">{t("Life at a glance")}</h2>
      <ul>
        {rows.map(({ section, label, lines }) => (
          <li key={section}>
            <a
              href={routeHref(
                { page: "character", section },
                new URL(window.location.href),
              )}
              onClick={(event) => onOpen(event, section)}
            >
              <strong>{t(label)}</strong>
              <span>
                {lines.map((line, index) => (
                  <span key={index}>{line}</span>
                ))}
              </span>
              <ChevronRight size={16} aria-hidden="true" />
            </a>
          </li>
        ))}
      </ul>
    </section>
  );
}
