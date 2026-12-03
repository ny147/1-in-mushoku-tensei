import type { ExpandedLife, Life } from "../game/types";
import { careerNodeText } from "../i18n/careers";
import { useI18n } from "../i18n/context";
import { expandedLabel } from "../i18n/expanded";
import { entryText } from "../i18n/story";
import { marriageRecords } from "./LifeAtAGlance";

type Change = { when: number; text: string };
type I18n = ReturnType<typeof useI18n>;

const relationshipEvents: Record<string, string> = {
  met: "Met {name}",
  friend: "Befriended {name}",
  rival: "New rival {name}",
  enemy: "New enemy {name}",
};

function expandedChanges(life: ExpandedLife, { t, language }: I18n): Change[] {
  const x = life.expansion;
  const changes: Change[] = [];
  const add = (when: number, text: string) => changes.push({ when, text });

  for (const promotion of x.careerPaths?.recent ?? []) {
    if (promotion.code === "promotion")
      add(
        promotion.year,
        t("Promoted to {rank}", {
          rank: careerNodeText(promotion.node, language),
        }),
      );
  }
  for (const record of x.career.timeline) {
    if (record.reason === "promotion") {
      const level = t("Level {level}", { level: record.level });
      add(
        record.year,
        t("Promoted to {rank}", {
          rank: `${expandedLabel(record.role, language)} · ${level}`,
        }),
      );
    }
  }

  for (const fact of x.facts) {
    if (fact.kind === "achievement" && fact.code === "noble-grant")
      add(fact.year, t("Granted noble standing"));
    // Consolidated facts keep their first recorded date. The value cannot date
    // later occurrences of the same event.
    if (
      fact.kind === "family" &&
      fact.detail &&
      Object.hasOwn(relationshipEvents, fact.code)
    )
      add(fact.year, t(relationshipEvents[fact.code], { name: fact.detail }));
  }
  for (const title of x.standing.titles)
    add(
      title.year,
      t(title.won ? "Gained world title {rank}" : "Lost world title {rank}", {
        rank: title.position,
      }),
    );
  const court = x.succession?.court;
  if (court?.relinquishedYear != null)
    add(court.relinquishedYear, t("Relinquished a noble title"));
  for (const provider of Object.values(x.house?.service.providers ?? {})) {
    const request = provider?.request;
    if (request?.status === "relinquished" && request.resolutionYear !== null)
      add(request.resolutionYear, t("Relinquished a noble title"));
  }
  if (court?.office) {
    add(court.office.accessionYear, t("Took office as ruler of Asura"));
    if (court.office.endYear !== null)
      add(court.office.endYear, t("Reign in Asura ended"));
  }
  for (const { start, name } of marriageRecords(life))
    add(start, t("Married {name}", { name: name ?? t("Spouse") }));
  for (const person of x.family.people) {
    if (person.role === "child")
      add(person.born, t("Welcomed {name}, your child", { name: person.name }));
  }
  return changes;
}

function legacyChanges(life: Life, { t, language }: I18n): Change[] {
  const recordedChoices = life.history.filter(
    (entry) =>
      entry.message?.params?.failed === 0 &&
      (entry.message.key === "choice.career-promotion.accept-promotion" ||
        entry.message.key === "choice.adult-bond.partner"),
  );
  return [
    ...recordedChoices.map((entry) => ({
      when: entry.age,
      text: entryText(entry, language).title,
    })),
    ...life.family
      .filter((person) => person.role === "Child")
      .map((person) => ({
        when: person.bornAt,
        text: t("Welcomed {name}, your child", { name: person.name }),
      })),
  ];
}

export function RecentChanges({ life }: { life: Life }) {
  const i18n = useI18n();
  const { t } = i18n;
  const expanded = life.ruleset === "expanded-1";
  const changes = (
    expanded ? expandedChanges(life, i18n) : legacyChanges(life, i18n)
  )
    .sort((a, b) => b.when - a.when)
    .slice(0, 5);
  return (
    <section
      className="rail-section recent-life-changes"
      aria-labelledby="recent-life-changes-heading"
    >
      <h2 id="recent-life-changes-heading">{t("Recent changes")}</h2>
      {changes.length ? (
        <ul>
          {changes.map(({ when, text }, index) => (
            <li key={index}>
              <span>{expanded ? `K${when}` : t(`Age ${when}`)}</span>
              {text}
            </li>
          ))}
        </ul>
      ) : (
        <p>{t("No changes recorded yet.")}</p>
      )}
    </section>
  );
}
