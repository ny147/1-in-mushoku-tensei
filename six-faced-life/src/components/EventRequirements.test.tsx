// @vitest-environment jsdom
import { afterEach, expect, it } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { choose, getDecision } from "../game/engine";
import { createExpandedLife } from "../game/expanded/origins";
import { loadGame } from "../game/storage";
import type { ExpandedLife, Language } from "../game/types";
import { LanguageProvider } from "../i18n/context";
import { ChoiceReadingProvider } from "./ChoiceOutcome";
import { DecisionPanel } from "./LifeView";
import { ExpandedDetails } from "./ExpandedDetails";

afterEach(cleanup);

function fixture(language: Language = "en") {
  const life = createExpandedLife({ seed: 42, language });
  life.phase = "alive";
  life.age = 35;
  life.pending = "expanded.grant";
  life.expansion.standing.reputation = 70;
  life.expansion.standing.status = "commoner";
  life.expansion.standing.feats = [
    "service-asura", "assignment-asura", "research-water", "service-millis", "research-fire",
  ];
  return life;
}

function panel(life: ExpandedLife) {
  return render(<LanguageProvider language={life.language ?? "en"}>
    <ChoiceReadingProvider><DecisionPanel life={life} onChoose={() => {}} /></ChoiceReadingProvider>
  </LanguageProvider>);
}

it.each([
  [69, 5, "commoner", [false, true, true]],
  [70, 4, "commoner", [true, false, true]],
  [70, 5, "noble", [true, true, false]],
  [70, 5, "commoner", [true, true, true]],
] as const)("matches grant acceptance at %i reputation, %i feats and %s status", (rep, count, status, met) => {
  const life = fixture();
  const standing = life.expansion.standing;
  standing.reputation = rep;
  standing.feats.length = count;
  standing.status = status;
  const before = structuredClone(life);
  panel(life);
  const list = screen.getByRole("list", { name: "Grant requirements" });
  expect(Array.from(list.children, row => row.getAttribute("data-met"))).toEqual(met.map(String));
  expect(list.textContent).toContain("Reputation " + rep + " / 70");
  expect(list.textContent).toContain("Achievements " + count + " / 5");
  expect(list.textContent).toContain(status === "noble" ? "Current standing: Noble" : "Current standing: Commoner");
  if (count === 4 || rep === 69) expect(list.textContent).toContain("Need 1 more");
  expect(life).toEqual(before);
  const button = screen.getByRole("button", { name: /Accept status/ }) as HTMLButtonElement;
  expect(button.disabled).toBe(!met.every(Boolean));
  expect(getDecision(life)?.choices[0].disabled).toBe(button.disabled);
  expect(choose(life, "expanded.grant.accept") === life).toBe(button.disabled);
});

it.each(["en", "th"] as const)("keeps the checklist in both modes and labels saved feats in %s", language => {
  const life = fixture(language);
  const th = language === "th";
  life.expansion.standing.feats[4] = "unknown-old-key";
  delete life.expansion.social;
  const { data } = loadGame({ getItem: () => JSON.stringify({ version: 1, active: life, archive: [] }), setItem: () => {} });
  const restored = data.active;
  if (restored?.ruleset !== "expanded-1") throw Error("Save rejected");
  const view = panel(restored);
  for (const name of th ? ["แบบย่อ", "แบบเต็ม"] : ["Short", "Full"]) {
    fireEvent.click(screen.getByRole("radio", { name }));
    expect(screen.getByRole("list").textContent).toContain(th ? "ผลงาน 5 / 5" : "Achievements 5 / 5");
  }
  view.unmount();
  render(<LanguageProvider language={language}><ExpandedDetails life={restored} character /></LanguageProvider>);
  const section = screen.getByRole("region", { name: th ? "ผลงาน (5)" : "Achievements (5)" });
  expect(section.querySelectorAll("li")).toHaveLength(5);
  expect(section.textContent).toContain(th ? "รับราชการทหาร" : "Military service");
  expect(section.textContent).toContain(th ? "ภารกิจของฝ่าย" : "Faction assignment");
  expect(section.textContent).toContain(th ? "วิจัย" : "Research");
  expect(section.textContent).toContain(th ? "ผลงานเดิมที่ไม่ทราบประเภท" : "Unclassified achievement");
  expect(section.textContent).not.toMatch(/unknown-old-key|service-asura/);
});

it("preserves the grant count and the distinct count for old duplicate entries", () => {
  const life = fixture();
  life.expansion.standing.feats = Array(5).fill("service-asura");
  expect(getDecision(life)?.choices[0].disabled).toBe(false);
  life.pending = "expanded.challenge";
  panel(life);
  expect(screen.getByText(/Distinct achievements 1\/3/)).toBeTruthy();
});

it("shows both missing silver and experience without exposing hidden traits", () => {
  const life = fixture();
  life.pending = "expanded.instruction";
  life.training.magicCap = 1;
  life.training.magicXp = 59;
  life.coins = 7;
  panel(life);
  const button = document.querySelector(".choice")!;
  expect(button.textContent).toContain("Need 1 more silver");
  expect(button.textContent).toContain("59 / 60");
  expect(button.textContent).not.toMatch(/Laplace|requirements met/i);
});

it("explains a missing marriage in Thai without claiming eligibility", () => {
  const life = fixture("th");
  life.pending = "expanded.child";
  panel(life);
  expect(screen.getByText(/ต้องมีคู่สมรสในปัจจุบัน/)).toBeTruthy();
  expect(document.querySelector(".choice-lock")?.textContent).not.toContain("คุณสมบัติครบ");
});

it("shows the actual missing age on the courtship option", () => {
  const life = fixture();
  life.age = 17;
  life.pending = "expanded.opportunity";
  panel(life);
  expect(screen.getByText(/Age 17 \/ 18/)).toBeTruthy();
});

it("keeps an unavailable appointment distinct from meeting the skill thresholds", () => {
  const life = fixture();
  life.pending = "expanded.career";
  delete life.expansion.careerPaths;
  const saved = getDecision(life)!;
  const job = saved.choices.find(c => c.id.startsWith("expanded.career.job-"))!;
  job.requirements = [{ id: "age", current: 35, required: 15, met: true }];
  job.vacancy = false;
  job.disabled = true;
  job.description = "No vacancy this year. Qualifications met.";
  life.expansion.swords!.compatibilityDecision = saved;
  panel(life);
  const button = screen.getByRole("button", { name: new RegExp(job.label) });
  expect(button.textContent).toContain("No vacancy");
  expect(button.textContent).not.toContain("Qualifications met");
});
