// @vitest-environment jsdom
import {
  cleanup,
  fireEvent,
  render,
  screen,
  act,
  within,
} from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import App from "./App";
import { beginLife, choose, createLife, openActivity } from "./game/engine";
import { loadGame, saveGame, SAVE_KEY } from "./game/storage";
import { createExpandedLife } from "./game/expanded/origins";
import { addSocialTie, introducePartner, marry } from "./game/expanded/family";
import { applySuccessionYear, dueCrisisDecision } from "./game/expanded/succession-events";
import { getDecision } from "./game/engine";
import { enterCareerNode, promoteCareerNode } from './game/expanded/career-paths';
import type { ExpandedLife } from "./game/types";

function responsibilitySave(): ExpandedLife {
  for (let seed = 0; seed < 100; seed++) {
    const life = createExpandedLife({ seed, language: "en" });
    if (!life.expansion.social?.debt) continue;
    life.phase = "alive";
    life.age = 15;
    life.pending = "expanded.parental-debt";
    life.stats.health = 100;
    return life;
  }
  throw Error("Missing seeded household debt");
}

describe("manual household responsibility persistence", () => {
  it("keeps a malformed household ledger intact through visible load retries and recovers from the repaired save", () => {
    const life = responsibilitySave();
    const invalid = structuredClone(life);
    invalid.expansion.social!.debt!.balance--;
    const raw = JSON.stringify({ version: 1, active: invalid, archive: [] });
    window.localStorage.setItem(SAVE_KEY, raw);
    render(<App />);
    expect(screen.getByRole("alert")).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Retry loading" }));
    expect(window.localStorage.getItem(SAVE_KEY)).toBe(raw);
    expect(screen.getByRole("alert")).toBeTruthy();
    saveGame(window.localStorage, { version: 1, active: life, archive: [] });
    fireEvent.click(screen.getByRole("button", { name: "Retry loading" }));
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByRole("heading", { name: "Household debt responsibility" })).toBeTruthy();
    expect(loadGame(window.localStorage).data.active).toEqual(life);
  });

  it.each([
    ["Accept affordable instalments", "accepted"],
    ["Accept creditor service", "service"],
    ["Refuse personal responsibility", "refused"],
  ])("holds Watch, saves %s immediately, and reloads paused", (label, status) => {
    vi.useFakeTimers();
    const life = responsibilitySave();
    saveGame(window.localStorage, { version: 1, active: life, archive: [] });
    const view = render(<App />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Watch mode" }));
    fireEvent.click(screen.getByRole("button", { name: "Play time" }));
    act(() => vi.advanceTimersByTime(2200));
    expect(loadGame(window.localStorage).data.active).toEqual(life);
    const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    fireEvent(document, new Event("visibilitychange"));
    act(() => vi.advanceTimersByTime(2200));
    expect(loadGame(window.localStorage).data.active).toEqual(life);
    hidden.mockReturnValue(false);
    fireEvent(document, new Event("visibilitychange"));
    fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${label}`) }));
    const chosen = loadGame(window.localStorage).data.active as ExpandedLife;
    expect(chosen.expansion.social!.debt!.status).toBe(status);
    expect(chosen.expansion.social!.debt!.decisionYear).toBe(life.expansion.birthYear + 15);
    expect(chosen.coins).toBe(life.coins);
    expect(chosen.age).toBe(15);
    expect(chosen.history.length).toBe(life.history.length + 1);
    view.unmount();
    render(<App />);
    expect(screen.getByRole("button", { name: "Play time" })).toBeTruthy();
    act(() => vi.advanceTimersByTime(5000));
    expect(loadGame(window.localStorage).data.active).toEqual(chosen);
  });

  it.each([
    ["Keep the service contract", "service"],
    ["Exit service; keep earned credit", "accepted"],
  ])("keeps saved service review manual and persists %s", (label, status) => {
    vi.useFakeTimers();
    const accepted = choose(responsibilitySave(), "expanded.parental-debt.service");
    const review = openActivity(accepted, "debt-service-exit") as ExpandedLife;
    expect(review.pending).toBe("expanded.debt-service-exit");
    saveGame(window.localStorage, { version: 1, active: review, archive: [] });
    render(<App />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Watch mode" }));
    fireEvent.click(screen.getByRole("button", { name: "Play time" }));
    act(() => vi.advanceTimersByTime(2200));
    expect(loadGame(window.localStorage).data.active).toEqual(review);
    fireEvent.click(screen.getByRole("button", { name: new RegExp(`^${label}`) }));
    const saved = loadGame(window.localStorage).data.active as ExpandedLife;
    expect(saved.expansion.social!.debt!.status).toBe(status);
    expect(saved.expansion.social!.debt!.balance).toBe(48);
    expect(saved.age).toBe(review.age);
    expect(saved.pending).toBeNull();
  });

  it("retries the actual refused route after a failed write without applying the family strike twice", () => {
    vi.useFakeTimers();
    const life = responsibilitySave();
    saveGame(window.localStorage, { version: 1, active: life, archive: [] });
    const raw = window.localStorage.getItem(SAVE_KEY);
    const view = render(<App />);
    let blocked = true;
    const setItem = Storage.prototype.setItem;
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (this: Storage, key, value) {
      if (blocked) throw new DOMException("Full", "QuotaExceededError");
      setItem.call(this, key, value);
    });
    fireEvent.click(screen.getByRole("button", { name: /^Refuse personal responsibility/ }));
    expect(screen.getByRole("alert").textContent).toMatch(/not been saved/i);
    expect(window.localStorage.getItem(SAVE_KEY)).toBe(raw);
    fireEvent.click(screen.getByRole("button", { name: "Retry save" }));
    expect(window.localStorage.getItem(SAVE_KEY)).toBe(raw);
    blocked = false;
    fireEvent.click(screen.getByRole("button", { name: "Retry save" }));
    const saved = loadGame(window.localStorage).data.active as ExpandedLife;
    expect(saved.expansion.social!.debt!.status).toBe("refused");
    expect(saved.stats.bonds).toBe(Math.max(0, life.stats.bonds - 8));
    expect(saved.history.length).toBe(life.history.length + 1);
    expect(screen.queryByRole("alert")).toBeNull();
    view.unmount();
    render(<App />);
    act(() => vi.advanceTimersByTime(5000));
    expect(loadGame(window.localStorage).data.active).toEqual(saved);
  });
});

it('keeps a career project manual in Watch mode and persists its exact cost immediately',()=>{
  vi.useFakeTimers();
  const l=createExpandedLife({seed:1});l.phase='alive';l.age=25;l.pending=null;l.stats.health=90;
  delete l.expansion.social; // Existing adult without a retrospective household obligation.
  l.coins=200;l.expansion.economy.peak=200;enterCareerNode(l,'farmhand');
  saveGame(window.localStorage,{version:1,active:l,archive:[]});render(<App/>);
  fireEvent.click(screen.getByRole('checkbox',{name:'Watch mode'}));
  fireEvent.click(screen.getByText('Optional activities',{exact:true}));
  fireEvent.click(screen.getByRole('button',{name:'Career work'}));
  fireEvent.click(screen.getByRole('button',{name:'Play time'}));
  act(()=>vi.advanceTimersByTime(2200));
  expect(loadGame(window.localStorage).data.active?.pending).toBe('expanded.career-work');
  const hidden=vi.spyOn(document,'hidden','get').mockReturnValue(true);
  act(()=>vi.advanceTimersByTime(1200));
  expect(loadGame(window.localStorage).data.active?.pending).toBe('expanded.career-work');
  hidden.mockReturnValue(false);
  fireEvent.click(screen.getByRole('button',{name:/^Prepare tools and seed /}));
  const after=loadGame(window.localStorage).data.active;
  expect(after?.coins).toBe(196);expect(after?.age).toBe(25);
  expect(after?.ruleset==='expanded-1' && after.expansion.careerPaths?.work.farming.milestones).toBe(1);
});

it("keeps a live ending still across the chronicle boundary and archive preview", () => {
  const life = beginLife(createLife({ seed: 32 }));
  life.phase = "alive";
  life.age = 25;
  life.deathAge = 26;
  life.pending = null;
  saveGame(window.localStorage, { version: 1, active: life, archive: [] });
  const { container } = render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "+1 year" }));
  expect(loadGame(window.localStorage).data.active?.phase).toBe("ended");
  expect(container.querySelector('.pixel-scene')?.getAttribute('data-clip')).toBe('ending');
  expect(container.querySelector('.pixel-layer[style*="pixel-frames"]')).toBeNull();
  fireEvent.click(screen.getByRole("link", { name: "Past lives 1" }));
  expect(container.querySelector('.pixel-scene')).toBeNull();
});

it('keeps scene motion independent of gameplay and starts the scene paused',()=>{
  const life=createExpandedLife({seed:32});life.phase='alive';life.age=25;life.pending=null;life.focus='study';
  saveGame(window.localStorage,{version:1,active:life,archive:[]});
  const {container}=render(<App/>);
  const before=loadGame(window.localStorage).data.active;
  expect(container.querySelector('.pixel-scene')?.getAttribute('data-clip')).toBe('idle');
  fireEvent.click(screen.getByRole('button',{name:'Scene motion'}));
  expect(loadGame(window.localStorage).data.active).toEqual(before);
  fireEvent.click(screen.getByRole('button',{name:'Play time'}));
  expect(container.querySelector('.pixel-scene')?.getAttribute('data-clip')).toBe('read');
  expect(screen.getByRole('button',{name:'Scene motion'}).getAttribute('aria-pressed')).toBe('false');
});

it("keeps expanded allegiance decisions manual even when watch mode finds a free option", () => {
  vi.useFakeTimers();
  let life = createExpandedLife({ seed: 0 });
  for (let seed = 1; life.expansion.birthYear > 407; seed++)
    life = createExpandedLife({ seed });
  life.phase = "alive";
  life.age = 425 - life.expansion.birthYear;
  life.pending = "expanded.orsted";
  life.expansion.politics.contact = true;
  life.training.magicXp = 100;
  saveGame(window.localStorage, { version: 1, active: life, archive: [] });
  render(<App />);
  fireEvent.click(screen.getByRole("checkbox", { name: "Watch mode" }));
  fireEvent.click(screen.getByRole("button", { name: "Play time" }));
  act(() => vi.advanceTimersByTime(2200));
  const stored = loadGame(window.localStorage).data.active;
  expect(stored?.pending).toBe("expanded.orsted");
  if (stored?.ruleset !== "expanded-1") throw Error("expanded");
  expect(stored.expansion.politics.faction).toBeNull();
});

beforeEach(() => {
  window.history.replaceState({}, '', '/');
  window.localStorage.clear();
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});

it.each(["en", "th"] as const)("keeps a royal proposal manual and saves the marriage in %s", language => {
  vi.useFakeTimers();
  let life = createExpandedLife({seed: 0, region: "asura", language});
  for (let seed = 1; seed < 5000 && !(life.expansion.social?.royalHouse && life.expansion.birthYear <= 407); seed++)
    life = createExpandedLife({seed, region: "asura", language});
  expect(life.expansion.social?.royalHouse).toBe("asura");
  life.phase = "alive";
  life.age = 425 - life.expansion.birthYear;
  life.expansion.social!.debt = null;
  life.expansion.social!.household.housing = "unrecorded";
  applySuccessionYear(life);
  life.pending = dueCrisisDecision(life);
  life = choose(life, "expanded.asura-result.read") as ExpandedLife;
  const prospect = introducePartner(life)!;
  prospect.strength = 75;
  life = openActivity(life, "royal-marriage") as ExpandedLife;
  expect(life.pending).toBe("expanded.royal-marriage");
  const accept = getDecision(life)!.choices.find(c => c.id.startsWith("expanded.royal-marriage.accept"))!;
  const label = language === "th" ? getDecision(life)!.localized!.choices[accept.id].label : accept.label;
  saveGame(localStorage, {version: 1, active: life, archive: []});
  const view = render(<App />);
  if (language === "en") {
    fireEvent.click(screen.getByRole("checkbox", {name: "Watch mode"}));
    fireEvent.click(screen.getByRole("button", {name: "Play time"}));
    const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    fireEvent(document, new Event("visibilitychange"));
    act(() => vi.advanceTimersByTime(2200));
    expect(loadGame(localStorage).data.active?.pending).toBe(life.pending);
    hidden.mockRestore();
    fireEvent(document, new Event("visibilitychange"));
  }
  const button = screen.getByText(label).closest("button")!;
  button.focus();
  expect(document.activeElement).toBe(button);
  if (language === "en") {
    const failure = vi.spyOn(Storage.prototype, "setItem").mockImplementationOnce(() => {
      throw new DOMException("Full", "QuotaExceededError");
    });
    fireEvent.click(button);
    expect(screen.getByRole("alert").textContent).toMatch(/not been saved/i);
    expect(loadGame(localStorage).data.active?.pending).toBe(life.pending);
    failure.mockRestore();
    fireEvent.click(screen.getByRole("button", {name: "Retry save"}));
  } else {
    fireEvent.click(button);
  }
  const stored = loadGame(localStorage).data.active as ExpandedLife;
  expect(stored.expansion.family.marriages).toHaveLength(1);
  expect(stored.expansion.family.marriages[0].person).toBe(prospect.id);
  expect(stored.expansion.house?.marriage.alliances).toHaveLength(1);
  view.unmount();
  render(<App />);
  expect(loadGame(localStorage).data.active).toEqual(stored);
});

describe("clear next actions and recovery", () => {
  it("opens optional careers and keeps the manual browser after reload", () => {
    const l = createExpandedLife({ seed: 2 });
    delete l.expansion.social;
    l.phase = "alive";
    l.age = 35;
    l.coins = 200;
    l.expansion.economy.peak = 200;
    l.stats.knowledge = 50;
    saveGame(window.localStorage, { version: 1, active: l, archive: [] });
    const view = render(<App />);
    fireEvent.click(screen.getByText("Optional activities", { exact: true }));
    fireEvent.click(screen.getByRole("button", { name: "Browse careers" }));
    expect(loadGame(window.localStorage).data.active?.pending).toBe(
      "expanded.career",
    );
    expect(document.activeElement?.id).toBe("decision-heading");
    view.unmount();
    render(<App />);
    expect(
      screen.getByRole("heading", { name: "Choose your career path" }),
    ).toBeTruthy();
    expect(loadGame(window.localStorage).data.active?.age).toBe(35);
    fireEvent.click(screen.getByRole('button',{name:/^Trade No job/}));
    const detail=loadGame(window.localStorage).data.active;
    expect(detail?.pending).toBe('expanded.career-path');
    expect(detail?.ruleset==='expanded-1' && detail.expansion.careerPaths?.selection).toBe('trade');
    fireEvent.click(screen.getByRole('button',{name:/^Trade Assistant /}));
    const hired=loadGame(window.localStorage).data.active;
    expect(hired?.ruleset==='expanded-1' && hired.expansion.careerPaths?.active).toBe('trade-assistant');
    expect(hired?.coins).toBe(190);
  });
  it("keeps a voluntarily opened legendary challenge manual in Watch mode and permits declining it", () => {
    vi.useFakeTimers();
    const l = createExpandedLife({ seed: 2 });
    delete l.expansion.social;
    l.phase = "alive";
    l.age = 35;
    saveGame(window.localStorage, { version: 1, active: l, archive: [] });
    render(<App />);
    fireEvent.click(screen.getByText("Optional activities", { exact: true }));
    fireEvent.click(
      screen.getByRole("button", { name: "Legendary challenges" }),
    );
    fireEvent.click(screen.getByRole("checkbox", { name: "Watch mode" }));
    fireEvent.click(screen.getByRole("button", { name: "Play time" }));
    act(() => vi.advanceTimersByTime(2200));
    expect(loadGame(window.localStorage).data.active?.pending).toBe(
      "expanded.challenge",
    );
    fireEvent.click(
      screen.getByRole("button", { name: /^Continue without committing/ }),
    );
    expect(loadGame(window.localStorage).data.active?.pending).toBeNull();
    expect(loadGame(window.localStorage).data.active?.age).toBe(35);
  });
  function startPending() {
    const life = beginLife(createLife({ ruleset: "legacy-1", seed: 32 }));
    saveGame(window.localStorage, { version: 1, active: life, archive: [] });
    return life;
  }

  it("restores Thai full copy and opens the next session in short mode", () => {
    const life = beginLife(createLife({ ruleset: "legacy-1", seed: 32, language: "th" }));
    const saved = { version: 1 as const, active: life, archive: [] };
    saveGame(window.localStorage, saved);
    const view = render(<App />);
    const pick = () => fireEvent.click(screen.getByRole("button", { name: /^ฟัง มอง แล้วเรียนรู้/ }));
    const control = screen.getByRole("group", { name: "ความยาวของข้อความ" });
    expect(screen.getByText("คุณยังจำชีวิตก่อนได้ จะเริ่มชีวิตใหม่นี้อย่างไร")).toBeTruthy();
    pick();
    expect(screen.getByRole("group", { name: "ความยาวของข้อความ" })).toBe(control);
    expect(screen.getByText("คุณเก็บความลับไว้และเริ่มเข้าใจภาษา")).toBeTruthy();
    fireEvent.click(screen.getByRole("radio", { name: "แบบเต็ม" }));
    expect(within(screen.getByRole("heading", { name: "ฟัง มอง แล้วเรียนรู้", level: 2 }).closest("section")!).getByText("คุณเก็บความลับไว้กับตัว ถ้อยคำเริ่มมีความหมาย และโลกก็ค่อย ๆ แปลกหน้าน้อยลง")).toBeTruthy();
    view.unmount();
    saveGame(window.localStorage, saved);
    render(<App />);
    pick();
    expect(screen.getByRole("radio", { name: "แบบย่อ", checked: true })).toBeTruthy();
  });

  it("shows the complete account in Short when a choice has no summary", () => {
    const life = beginLife(createLife({ ruleset: "legacy-1", seed: 32 }));
    life.pending = "first-spell";
    life.age = 5;
    saveGame(window.localStorage, { version: 1, active: life, archive: [] });
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: /^Learn the incantation carefully/ }));
    const result = screen.getByRole("region", { name: "Your choice" });
    const copy = within(result).getByText("The familiar structure of an incantation gives your magic a safe beginning.");
    fireEvent.click(screen.getByRole("radio", { name: "Full" }));
    expect(copy.textContent).toBe("The familiar structure of an incantation gives your magic a safe beginning.");
  });

  it("takes the player to the blocking choice without advancing time", () => {
    const life = startPending();
    render(<App />);
    fireEvent.click(screen.getByRole("button", { name: "Review choices" }));
    expect(document.activeElement).toBe(
      screen.getByRole("heading", {
        name: "A familiar mind. An unfamiliar world.",
      }),
    );
    expect(loadGame(window.localStorage).data.active?.age).toBe(life.age);
    expect(loadGame(window.localStorage).data.active?.pending).toBe(
      "first-memory",
    );
  });

  it("shows the actual outcome without a continuation button and waits for playback", () => {
    vi.useFakeTimers();
    startPending();
    render(<App />);
    const control = screen.getByRole("group", { name: "Text length" });
    expect(screen.getByText("You remember your past life. How will you begin this one?")).toBeTruthy();
    expect(screen.getByText("Keep your secret and learn the language.")).toBeTruthy();
    fireEvent.click(within(control).getByRole("radio", { name: "Full" }));
    expect(screen.getByText(/You open your eyes to wooden beams/)).toBeTruthy();
    expect(screen.getByText("Keep your memories close and learn the language around you.")).toBeTruthy();
    fireEvent.click(within(control).getByRole("radio", { name: "Short" }));
    fireEvent.click(
      screen.getByRole("button", { name: /^Listen\. Watch\. Learn\./ }),
    );
    const result = screen.getByRole("region", { name: "Your choice" });
    expect(screen.getByRole("group", { name: "Text length" })).toBe(control);
    expect(screen.getByRole("radio", { name: "Short", checked: true })).toBeTruthy();
    expect(within(result).getByText("You keep your secret and learn the language.")).toBeTruthy();
    expect(document.activeElement).toBe(within(result).getByRole("heading"));
    const savedChoice = window.localStorage.getItem(SAVE_KEY);
    fireEvent.click(screen.getByRole("radio", { name: "Full" }));
    expect(within(result).getByText("You keep your secret. Words begin to take shape, and the world slowly becomes less unfamiliar.")).toBeTruthy();
    expect(window.localStorage.getItem(SAVE_KEY)).toBe(savedChoice);
    expect(within(result).getByText("Knowledge +8")).toBeTruthy();
    expect(within(result).queryByRole("button")).toBeNull();
    expect(
      screen.getByText(
        "The next event appears as time passes. If paused, press Play above.",
      ),
    ).toBeTruthy();
    act(() => vi.advanceTimersByTime(1000));
    expect(loadGame(window.localStorage).data.active?.age).toBe(0);
    expect(loadGame(window.localStorage).data.active?.pending).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Play time" }));
    act(() => vi.advanceTimersByTime(120000));
    expect(loadGame(window.localStorage).data.active?.pending).not.toBeNull();
    expect(screen.queryByRole("region", { name: "Your choice" })).toBeNull();
    expect(
      screen.getByRole("heading", { name: "Letters from another world" }),
    ).toBeTruthy();
    expect(loadGame(window.localStorage).data.active?.age).toBe(3);
    fireEvent.click(screen.getByRole("button", { name: /^Teach yourself to read/ }));
    expect(screen.getByRole("radio", { name: "Full", checked: true })).toBeTruthy();
  });

  it.each(["en", "th"] as const)(
    "quiet time has no continuation shortcut in %s",
    (language) => {
      const life = choose(
        beginLife(createLife({ ruleset: "legacy-1", seed: 32, language })),
        "observe",
      );
      saveGame(window.localStorage, { version: 1, active: life, archive: [] });
      render(<App />);
      expect(
        screen.queryByRole("button", {
          name: /Continue to next decision|ไปยังทางเลือกถัดไป/,
        }),
      ).toBeNull();
      expect(
        screen.getByText(
          language === "th"
            ? "เลือกเป้าหมายด้านล่าง ทางเลือกใหม่จะปรากฏเมื่อเวลาผ่านไป หากหยุดเวลาอยู่ ให้กดเล่นด้านบน"
            : "Choose your focus below. New choices appear as time passes. If paused, press Play above.",
        ),
      ).toBeTruthy();
    },
  );

  it("focuses new page content after navigation", () => {
    startPending();
    render(<App />);
    fireEvent.click(screen.getByRole("link", { name: "How to play" }));
    expect(document.activeElement).toBe(
      screen.getByRole("heading", { name: "A little guidance." }),
    );
  });

  it("keeps automatic decisions from stealing focus or announcing every tick", () => {
    vi.useFakeTimers();
    startPending();
    render(<App />);
    const watch = screen.getByRole("checkbox", { name: "Watch mode" });
    watch.focus();
    fireEvent.click(watch);
    fireEvent.click(screen.getByRole("button", { name: "Play time" }));
    expect(screen.getByText(/Watch mode is choosing/)).toBeTruthy();
    act(() => vi.advanceTimersByTime(1200));
    expect(loadGame(window.localStorage).data.active?.pending).toBeNull();
    expect(document.activeElement).toBe(watch);
    expect(screen.getByRole("status", { name: "" }).textContent).toBe("");
  });

  it("keeps the last manual outcome visible during ordinary timed playback", () => {
    vi.useFakeTimers();
    startPending();
    render(<App />);
    fireEvent.click(
      screen.getByRole("button", { name: /^Listen\. Watch\. Learn\./ }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Play time" }));
    act(() => vi.advanceTimersByTime(500));
    expect(screen.getByRole("region", { name: "Your choice" })).toBeTruthy();
    expect(loadGame(window.localStorage).data.active?.pending).toBeNull();
  });

  it("retries the latest in-memory save after repeated failures without losing the life", () => {
    const life = startPending();
    let blocked = true;
    const setItem = Storage.prototype.setItem;
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(function (
      this: Storage,
      key,
      value,
    ) {
      if (blocked) throw new DOMException("Full", "QuotaExceededError");
      setItem.call(this, key, value);
    });
    render(<App />);
    fireEvent.click(
      screen.getByRole("button", { name: /^Listen\. Watch\. Learn\./ }),
    );
    expect(screen.getByRole("alert").textContent).toMatch(/not been saved/i);
    fireEvent.click(screen.getByRole("button", { name: "Retry save" }));
    expect(screen.getByText("Not saved")).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: /Take it all in A little/ }),
    );
    fireEvent.click(screen.getByRole("button", { name: /Family & friends/ }));
    blocked = false;
    fireEvent.click(screen.getByRole("button", { name: "Retry save" }));
    const restored = loadGame(window.localStorage).data.active!;
    expect(restored.id).toBe(life.id);
    expect(restored.pending).toBeNull();
    expect(restored.focus).toBe("bonds");
    expect(restored.stats.knowledge).toBe(life.stats.knowledge + 8);
    expect(screen.queryByRole("alert")).toBeNull();
    expect(screen.getByText("Saved in this browser")).toBeTruthy();
  });

  it("retries loading without overwriting unreadable data with an empty game", () => {
    const life = startPending();
    const raw = window.localStorage.getItem(SAVE_KEY);
    const getItem = Storage.prototype.getItem;
    let blocked = true;
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(function (
      this: Storage,
      key,
    ) {
      if (blocked) throw new DOMException("Blocked", "SecurityError");
      return getItem.call(this, key);
    });
    render(<App />);
    expect(
      screen.queryByText("Your story is saved in this browser."),
    ).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Retry loading" }));
    expect(getItem.call(window.localStorage, SAVE_KEY)).toBe(raw);
    blocked = false;
    fireEvent.click(screen.getByRole("button", { name: "Retry loading" }));
    expect(loadGame(window.localStorage).data.active?.id).toBe(life.id);
    expect(
      screen.getByRole("heading", {
        name: "A familiar mind. An unfamiliar world.",
      }),
    ).toBeTruthy();
    expect(screen.queryByRole("alert")).toBeNull();
  });
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.useRealTimers();
});

describe("browser playback and saving", () => {
  it("does not start time when Space is used on the spell disclosure", () => {
    const life = choose(
      beginLife(createLife({ ruleset: "legacy-1", seed: 32 })),
      "observe",
    );
    saveGame(window.localStorage, { version: 1, active: life, archive: [] });
    const { container } = render(<App />);
    const summary = container.querySelector(".known-spells summary")!;
    fireEvent.keyDown(summary, { key: " ", code: "Space" });
    expect(screen.getByRole("button", { name: "Play time" })).toBeTruthy();
    expect(screen.queryByRole("button", { name: "Pause time" })).toBeNull();
  });

  it("keeps a queued watch-mode choice pending when the page becomes hidden", () => {
    vi.useFakeTimers();
    const life = beginLife(createLife({ ruleset: "legacy-1", seed: 32 }));
    saveGame(window.localStorage, { version: 1, active: life, archive: [] });
    render(<App />);
    fireEvent.click(screen.getByRole("checkbox", { name: "Watch mode" }));
    fireEvent.click(screen.getByRole("button", { name: "Play time" }));
    const hidden = vi.spyOn(document, "hidden", "get").mockReturnValue(true);
    act(() => vi.advanceTimersByTime(1200));
    expect(loadGame(window.localStorage).data.active?.pending).toBe(
      "first-memory",
    );
    hidden.mockReturnValue(false);
    act(() => vi.advanceTimersByTime(1000));
    expect(loadGame(window.localStorage).data.active?.pending).toBeNull();
  });

  it("saves every focus change immediately even when paused and changed quickly", () => {
    vi.useFakeTimers();
    const life = choose(
      beginLife(createLife({ ruleset: "legacy-1", seed: 32 })),
      "observe",
    );
    life.age = 6;
    saveGame(window.localStorage, { version: 1, active: life, archive: [] });
    render(<App />);
    fireEvent.click(
      screen.getByRole("button", { name: /Take it all in A little/ }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: /Read & learn Turn old/ }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: /Read & learn Turn old/ }),
    );
    fireEvent.click(
      screen.getByRole("button", { name: /Practice magic Develop/ }),
    );
    expect(loadGame(window.localStorage).data.active?.focus).toBe("magic");
  });

  it("opens the chronicle at the top after leaving the birth record", () => {
    saveGame(window.localStorage, {
      version: 1,
      active: createLife({ ruleset: "legacy-1", seed: 32 }),
      archive: [],
    });
    render(<App />);
    vi.mocked(window.scrollTo).mockClear();
    fireEvent.click(screen.getByRole("button", { name: "Open my chronicle" }));
    expect(window.scrollTo).toHaveBeenCalledWith({
      top: 0,
      behavior: "instant",
    });
  });
  it("saves study selection immediately without discarding an existing life", () => {
    vi.useFakeTimers();
    const life = choose(
      beginLife(createLife({ ruleset: "legacy-1", seed: 32 })),
      "observe",
    );
    life.age = 10;
    saveGame(window.localStorage, { version: 1, active: life, archive: [] });
    render(<App />);
    const select = screen.getByRole("combobox", { name: "Magic discipline" });
    fireEvent.change(select, { target: { value: "fire" } });
    fireEvent.change(select, { target: { value: "healing" } });
    const restored = loadGame(window.localStorage).data.active!;
    expect(restored.id).toBe(life.id);
    expect(restored.progression?.specialization).toBe("healing");
    expect(restored.coins).toBe(life.coins);
  });
});

it.each(["en","th"] as const)("keeps %s time controls in order and focuses the full spellbook",language=>{
 const life=createExpandedLife({seed:32,language});life.phase="alive";life.age=8;life.pending=null;
 saveGame(window.localStorage,{version:1,active:life,archive:[]});
 const {container}=render(<App/>);
 const main=container.querySelector(".time-main")!;
 const forward=container.querySelector(".time-forward")!;
 expect(main.compareDocumentPosition(forward)&Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
 expect([...main.querySelectorAll("button")].map(b=>b.textContent)).toEqual([language==="en"?"Play":"เล่น","1×","2×","4×","8×"]);
 fireEvent.click(screen.getByRole("button",{name:language==="en"?"Open your full spellbook":"เปิดตำราเวทฉบับเต็ม"}));
 expect(document.activeElement?.id).toBe("spellbook-heading");
});

it.each(["en", "th"] as const)("plays Orsted’s optional ledger story manually in %s", (language) => {
  vi.useFakeTimers();
  const thai = language === "th";
  const life = createExpandedLife({ seed: 2, language });
  life.phase = "alive";
  life.age = 35;
  life.pending = null;
  delete life.expansion.social;
  life.expansion.politics.faction = "orsted";
  life.expansion.politics.trust = 98;
  saveGame(window.localStorage, { version: 1, active: life, archive: [] });
  render(<App />);
  const summary = screen.getByText(thai ? "กิจกรรมที่เลือกทำได้" : "Optional activities", {exact: true});
  const open = () => {
    if (!summary.closest("details")?.open) fireEvent.click(summary);
    fireEvent.click(screen.getByRole("button", {name: thai ? "ภารกิจบัญชีเสบียงของออร์สเตด" : "Orsted’s ledger assignment"}));
  };
  const manual = (title: string) => {
    fireEvent.click(screen.getByRole("button", {name: thai ? "เดินเวลา" : "Play time"}));
    act(() => vi.advanceTimersByTime(2200));
    expect(screen.getByRole("heading", {name: title})).toBeTruthy();
  };
  fireEvent.click(screen.getByRole("checkbox", {name: thai ? "โหมดเฝ้าดู" : "Watch mode"}));
  open();
  manual(thai ? "เบาะแสในบัญชีเสบียง" : "A lead in the ledger");
  fireEvent.click(screen.getByRole("button", {name: thai ? /^สืบเรื่องเกวียนที่หายไป/ : /^Investigate the missing wagon/}));
  open();
  manual(thai ? "ลายเซ็นของเสมียน" : "The clerk’s signature");
  fireEvent.click(screen.getByRole("button", {name: thai ? /^ปกปิดตัวพยาน/ : /^Protect the witness/}));
  const result = screen.getByRole("region", {name: thai ? "ทางเลือกของคุณ" : "Your choice"});
  expect(within(result).getByText(thai ? /ปิดชื่อพยาน.*\+2/ : /witness unnamed.*\+2/)).toBeTruthy();
  fireEvent.click(screen.getByRole("radio", { name: thai ? "แบบเต็ม" : "Full" }));
  expect(within(result).getByText(thai ? /คุณส่งใบรับเสบียงโดยปกปิดชื่อเสมียน.*\+2/ : /withheld the clerk’s name.*\+2/)).toBeTruthy();
  const saved = loadGame(window.localStorage).data.active as ExpandedLife;
  expect(saved.expansion.politics.orstedLedger).toBe("protected");
  expect(saved.expansion.politics.trust).toBe(100);
});

it.each([
  ["en", true], ["th", false],
] as const)("plays the dream warning in %s (stop delivery: %s)", (language, stop) => {
  vi.useFakeTimers();
  const thai = language === "th";
  const life = createExpandedLife({seed: 2, language});
  life.phase = "alive";
  life.age = 35;
  life.pending = null;
  delete life.expansion.social;
  life.expansion.politics.faction = "hitogami";
  life.expansion.politics.trust = 97;
  saveGame(window.localStorage, {version: 1, active: life, archive: []});
  render(<App />);
  const open = (label: string) => {
    const summary = screen.getByText(thai ? "กิจกรรมที่เลือกทำได้" : "Optional activities", {exact: true});
    if (!summary.closest("details")?.open) fireEvent.click(summary);
    fireEvent.click(screen.getByRole("button", {name: label}));
  };
  fireEvent.click(screen.getByRole("checkbox", {name: thai ? "โหมดเฝ้าดู" : "Watch mode"}));
  open(thai ? "คำเตือนในฝัน" : "The Dream’s Warning");
  fireEvent.click(screen.getByRole("button", {name: thai ? "เดินเวลา" : "Play time"}));
  act(() => vi.advanceTimersByTime(2200));
  expect(screen.getByRole("heading", {name: thai ? "คำเตือนในฝัน" : "The Dream’s Warning"})).toBeTruthy();
  const action = stop ? /^Stop the oil cart/ : /^ปล่อยให้เกวียนไปส่งของ/;
  fireEvent.click(screen.getByRole("button", {name: action}));
  const saved = loadGame(window.localStorage).data.active as ExpandedLife;
  expect(saved.expansion.politics.trust).toBe(stop ? 100 : 97);
  open(thai ? "อ่านข่าวจากท่าเรือ" : "Read the ferry dispatch");
  fireEvent.click(screen.getByRole("button", {name: thai ? /^บันทึกข่าวจากท่าเรือ/ : /^Record the dispatch/}));
  const result = screen.getByRole("region", {name: thai ? "ทางเลือกของคุณ" : "Your choice"});
  const account = stop ? /by candlelight/ : /จับตัวเขาไป/;
  expect(within(result).getByText(account)).toBeTruthy();
  expect((loadGame(window.localStorage).data.active as ExpandedLife).expansion.politics.dreamWarning).toBe("closed");
});

describe.each(["en", "th"] as const)("Laplace Factor in %s", language => {
  const thai = language === "th";
  function start(manifestation: "none" | "mana" | "physical" | "appearance", discovered = false, auraImpaired = false) {
    const life = createExpandedLife({seed: 2, language});
    life.phase = "alive";
    life.age = 8;
    life.pending = null;
    Object.assign(life.expansion.genetics, {
      carrier: manifestation !== "none", manifestation, signs: manifestation !== "none", discovered, auraImpaired,
    });
    saveGame(window.localStorage, {version:1, active:life, archive:[]});
  }
  function profile() {
    window.history.replaceState(null, "", "?view=character");
    render(<App />);
    return screen.getByText(thai ? "ปัจจัยลาปลาซ" : "Laplace Factor", {selector:"dt"}).parentElement!;
  }
  it.each(["none", "mana"] as const)("shows the stored %s status before discovery", manifestation => {
    start(manifestation, false, manifestation === "mana");
    const row = profile();
    expect(row.querySelector("dd")?.textContent).toBe(manifestation === "none" ? (thai ? "ไม่มี" : "No") : (thai ? "มี" : "Yes"));
    expect(row.querySelectorAll("dd")).toHaveLength(1);
  });
  it.each(["physical","appearance","mana"] as const)("explains confirmed %s effects", manifestation => {
    start(manifestation, true);
    const row = profile();
    expect(row.textContent).toContain(manifestation === "physical" ? "15%" : manifestation === "mana" ? "25%" :
      thai ? "ไม่มีโบนัสค่าสถานะ" : "no stat bonus");
    expect(row.textContent).not.toMatch(/battle aura|ออร่าต่อสู้/);
  });
  it("keeps the mentor decision manual and records the real finding", () => {
    vi.useFakeTimers();
    start("mana", false, true);
    window.history.replaceState(null, "", "?view=chronicle");
    const app = render(<App />);
    fireEvent.click(screen.getByRole("checkbox",{name:thai ? "โหมดเฝ้าดู" : "Watch mode"}));
    fireEvent.click(screen.getByText(thai ? "กิจกรรมที่เลือกทำได้" : "Optional activities",{exact:true}));
    fireEvent.click(screen.getByRole("button",{name:thai ? "ถามครูเรื่องสัญญาณผิดปกติระหว่างฝึก" : "Ask about an unusual training sign"}));
    fireEvent.click(screen.getByRole("button",{name:thai ? "เดินเวลา" : "Play time"}));
    act(()=>vi.advanceTimersByTime(2200));
    expect(screen.getByRole("heading",{name:thai ? "สัญญาณระหว่างฝึก" : "A sign during practice"})).toBeTruthy();
    fireEvent.click(screen.getByRole("button",{name:thai ? /^ยินยอมรับการตรวจ/ : /^Accept the assessment/}));
    expect(screen.getByRole("region",{name:thai ? "ทางเลือกของคุณ" : "Your choice"}).textContent).toContain("25%");
    app.unmount();
    const row = profile();
    expect(row.textContent).toContain(thai ? "ออร่าต่อสู้" : "battle aura");
    expect(row.textContent).toContain("25%");
  });
});

describe("Ranoa admission reward shortcut", () => {
  it.each([
    ["en", "beastfolk-mentor", "letter", true],
    ["th", "rikarisu-passage", "fare", true],
    ["en", "beastfolk-mentor", "local-work", false],
    ["th", "rikarisu-passage", "cash", false],
    ["en", "rikarisu-passage", "later", false],
  ] as const)("opens only from the earned reward: %s %s %s", (language, activity, action, offered) => {
    const mentor = activity === "beastfolk-mentor";
    const region = mentor ? "forest" : "demon";
    let life = createExpandedLife({ seed: 0, region, language });
    for (let seed = 1; seed < 1000 && life.race !== (mentor ? "beastfolk" : "migurd"); seed++)
      life = createExpandedLife({ seed, region, language });
    life.phase = "alive";
    life.age = 19;
    life.stats.knowledge = 95;
    life.training.magicXp = 150;
    delete life.expansion.social;
    const year = life.expansion.birthYear + life.age;
    if (mentor) life.expansion.beastfolkMentor = { startedYear: year - 1, studiedYear: year };
    else life.expansion.rikarisuPassage = { startedYear: year - 1, workedYear: year };
    life = openActivity(life, activity) as ExpandedLife;
    const decision = getDecision(life)!;
    const id = decision.id + "." + action;
    const label = language === "th" ? decision.localized!.choices[id].label : decision.choices.find(c => c.id === id)!.label;
    saveGame(localStorage, { version: 1, active: life, archive: [] });
    render(<App />);
    if (mentor && offered) {
      vi.useFakeTimers();
      fireEvent.click(screen.getByRole("checkbox", { name: "Watch mode" }));
      fireEvent.click(screen.getByRole("button", { name: "Play time" }));
    }
    const toggle = (full: boolean) => fireEvent.click(screen.getByRole("radio", {
      name: language === "th" ? (full ? "แบบเต็ม" : "แบบย่อ") : (full ? "Full" : "Short"),
    }));
    const rewardButton = screen.getByText(label).closest("button")!;
    if (offered) {
      const short = rewardButton.textContent!;
      toggle(true);
      expect(rewardButton.textContent!.length).toBeGreaterThan(short.length);
      toggle(false);
      expect(rewardButton.textContent).toBe(short);
    }
    fireEvent.click(screen.getByText(label).closest("button")!);
    expect(document.activeElement?.id).toBe("outcome-heading");
    const link = screen.queryByRole("button", { name: language === "th" ? "เปิดเมนูสมัครมหาวิทยาลัย" : "Open University Admission" });
    if (!offered) {
      expect(link).toBeNull();
      return;
    }
    expect(link).toBeTruthy();
    const narrative = document.querySelector(".outcome-narrative")!;
    const short = narrative.textContent!;
    expect(screen.getByRole("status", { name: "" }).textContent).toContain(short);
    toggle(true);
    expect(narrative.textContent!.length).toBeGreaterThan(short.length);
    toggle(false);
    expect(narrative.textContent).toBe(short);
    const rewarded = loadGame(localStorage).data.active!;
    link!.focus();
    fireEvent.click(link!);
    expect(document.activeElement?.id).toBe("decision-heading");
    if (mentor) act(() => vi.advanceTimersByTime(3000));
    expect(loadGame(localStorage).data.active).toEqual(openActivity(rewarded, "university"));
    expect(loadGame(localStorage).data.active?.pending).toBe("expanded.university");
  });
});

it.each(["en", "th"] as const)("quotes family tutoring and records the actual gain in %s", (language) => {
  vi.useFakeTimers();
  const thai = language === "th";
  const life = createExpandedLife({ seed: 2, language });
  life.phase = "alive";
  life.age = 8;
  life.expansion.economy.familyFunds = 48;
  life.expansion.genetics.magicTalent = true;
  life.expansion.education.assessed = false;
  saveGame(window.localStorage, { version: 1, active: life, archive: [] });
  render(<App />);

  fireEvent.click(screen.getByRole("checkbox", { name: thai ? "โหมดเฝ้าดู" : "Watch mode" }));
  fireEvent.click(screen.getByText(thai ? "กิจกรรมที่เลือกทำได้" : "Optional activities", { exact: true }));
  fireEvent.click(screen.getByRole("button", { name: thai ? "เรียนพิเศษด้วยทุนครอบครัว" : "Family tutoring" }));
  const heading = thai ? "เรียนพิเศษด้วยทุนครอบครัว" : "Family tutoring";
  const panel = screen.getByRole("region", { name: heading });
  const quote = panel.querySelector(".decision-narrative")!;
  const checkQuote = () => {
    const unit = thai ? "เหรียญเงิน" : "silver";
    expect(quote.textContent).toContain(`48 ${unit}`);
    expect(quote.textContent?.match(new RegExp(`24 ${unit}`, "g"))).toHaveLength(2);
  };
  checkQuote();
  const shortQuote = quote.textContent;
  fireEvent.click(screen.getByRole("radio", { name: thai ? "แบบเต็ม" : "Full" }));
  checkQuote();
  expect(quote.textContent).not.toBe(shortQuote);

  const magic = within(panel).getByRole("button", { name: thai ? /^เรียนเวทมนตร์/ : /^Magic lesson/ });
  expect(magic.textContent).toContain("+8");
  expect(magic.textContent).not.toContain("+10");
  fireEvent.click(screen.getByRole("button", { name: thai ? "เดินเวลา" : "Play time" }));
  act(() => vi.advanceTimersByTime(2200));
  expect(screen.getByRole("heading", { name: heading })).toBeTruthy();
  fireEvent.click(magic);
  act(() => vi.advanceTimersByTime(2200));

  const saved = loadGame(window.localStorage).data.active as ExpandedLife;
  expect(saved.age).toBe(8);
  expect(saved.progress).toBe(life.progress);
  expect(screen.getByRole("button", { name: thai ? "เดินเวลา" : "Play time" })).toBeTruthy();
  expect(saved.focus).toBe(life.focus);
  expect(saved.expansion.economy.familyFunds).toBe(24);
  const result = screen.getByRole("region", { name: thai ? "ทางเลือกของคุณ" : "Your choice" });
  const gain = thai ? /ประสบการณ์เวทมนตร์ \+10/ : /Magic XP \+10/;
  expect(result.querySelector(".outcome-narrative")?.textContent).toMatch(gain);
  fireEvent.click(screen.getByRole("radio", { name: thai ? "แบบย่อ" : "Short" }));
  expect(result.querySelector(".outcome-narrative")?.textContent).toMatch(gain);
});

it.each([
  ["en", "Life at a glance", ["Standing", "Career", "Marriage", "Relationships"]],
  ["th", "ชีวิตโดยสรุป", ["ฐานันดร", "อาชีพ", "การสมรส", "ความสัมพันธ์"]],
] as const)("links the Chronicle summary to Character sections in %s and retains the pending choice", (language, label, rows) => {
  const life = createExpandedLife({ seed: 32, language });
  life.phase = "alive";
  life.pending = "expanded.memory";
  const decision = getDecision(life);
  expect(decision).toBeTruthy();
  saveGame(window.localStorage, { version: 1, active: life, archive: [] });
  const view = render(<App />);
  const glance = screen.getByRole("region", { name: label });
  const heading = document.getElementById("decision-heading")!;
  expect(heading.compareDocumentPosition(glance) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  const scene = document.querySelector(".story-column > .scene")!;
  expect(heading.compareDocumentPosition(scene) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  const links = within(glance).getAllByRole("link");
  expect(links).toHaveLength(4);
  rows.forEach((row, index) => expect(links[index].textContent).toContain(row));
  fireEvent.click(links[2]);
  expect(document.activeElement?.textContent).toBe(rows[2]);
  expect(location.hash).toBe("#marriage-heading");
  expect(loadGame(window.localStorage).data.active?.pending).toBe(life.pending);

  view.unmount();
  render(<App />);
  expect(document.activeElement?.textContent).toBe(rows[2]);
  act(() => {
    window.history.replaceState({}, "", "/?view=chronicle");
    window.dispatchEvent(new PopStateEvent("popstate"));
  });
  expect(document.activeElement?.id).toBe("page-title");
  expect(document.getElementById("decision-heading")?.textContent).toBe(heading.textContent);
  expect(loadGame(window.localStorage).data.active?.pending).toBe(life.pending);
});

it("shows actual recorded changes without treating appointments and declined choices as changes", () => {
  let life = createExpandedLife({ seed: 4, region: "ranoa", language: "en", birthYear: 410 });
  life.phase = "alive";
  life.age = 30;
  life.pending = null;
  life.stats.health = 90;
  life.coins = 500;
  life.expansion.economy.peak = 500;
  life.expansion.standing.status = "commoner";
  life.expansion.standing.reputation = 80;
  life.expansion.standing.feats = ["one", "two", "three", "four", "five"];
  expect(enterCareerNode(life, "farmhand")).toBe(true);
  life.pending = "expanded.grant";
  const declined = choose(life, "expanded.grant.later");
  saveGame(window.localStorage, { version: 1, active: declined, archive: [] });
  window.history.replaceState({}, "", "/?view=character");
  const view = render(<App />);
  const recent = () => screen.getByRole("region", { name: "Recent changes" });
  expect(recent().textContent).toContain("No changes recorded yet.");
  view.unmount();

  life = choose(life, "expanded.grant.accept") as ExpandedLife;
  life.expansion.careerPaths!.work.farming = { years: 2, units: 6, milestones: 1 };
  life.age++;
  expect(promoteCareerNode(life, "farmer")).toBe(true);
  const partner = introducePartner(life)!;
  partner.strength = 100;
  life.age++;
  expect(marry(life, partner.id)).toBe(true);
  life.age++;
  expect(addSocialTie(life, "friend")).toBe(true);
  saveGame(window.localStorage, { version: 1, active: life, archive: [] });
  render(<App />);
  const changes = within(recent()).getAllByRole("listitem").map(item => item.textContent);
  expect(changes).toEqual([
    expect.stringContaining("K443Befriended"),
    `K442Married ${partner.name}`,
    "K441Promoted to Farmer",
    `K441Met ${partner.name}`,
    "K440Granted noble standing",
  ]);
});

it("puts time and the scene before the life summary in normal play", () => {
  const life = choose(responsibilitySave(), "expanded.parental-debt.service");
  expect(life.pending).toBeNull();
  saveGame(window.localStorage, { version: 1, active: life, archive: [] });
  render(<App />);
  const summary = screen.getByRole("region", { name: "Life at a glance" });
  const transport = screen.getByRole("region", { name: "Time controls" });
  const scene = document.querySelector(".story-column > .scene")!;
  expect(transport.compareDocumentPosition(scene) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(scene.compareDocumentPosition(summary) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(within(summary).getByRole("link", { name: /^Standing/ }).textContent)
    .toContain("Creditor service remaining: 4");
});
