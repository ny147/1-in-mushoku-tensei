// @vitest-environment jsdom
import {
  cleanup,
  render,
  screen,
  fireEvent,
  act,
} from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { PixelLifeScene } from "./PixelLifeScene";
import { expandedSceneLife, expandedFamilySceneLife } from "./fixtures";
import { resolveScene, sampleSceneFacts } from "./model";
import { RACES, REGIONS } from "../../game/world";
let images: {
  src: string;
  onload: (() => void) | null;
  onerror: (() => void) | null;
}[] = [];
beforeEach(() => {
  images = [];
  vi.stubGlobal(
    "Image",
    class {
      src = "";
      onload = null;
      onerror = null;
      constructor() {
        images.push(this);
      }
    },
  );
});
afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});
const props = () => ({
  presentation: {
    model: resolveScene(sampleSceneFacts(expandedSceneLife())),
    clip: "idle" as const,
    characterMotion: true,
    ambientMotion: true,
    reaction: null,
  },
  onVisibilityChange: vi.fn(),
  motionEnabled: true,
  onMotionChange: vi.fn(),
});
it.each(Object.keys(REGIONS) as (keyof typeof REGIONS)[])(
  "shows the current character without unrelated miniature overlays in %s",
  (region) => {
    const life = expandedSceneLife();
    life.region = region;
    life.race = "beastfolk";
    life.age = 29;
    const p = props();
    p.presentation.model = resolveScene(sampleSceneFacts(life));
    const { container } = render(<PixelLifeScene {...p} />);
    act(() => images.forEach((image) => image.onload?.()));

    expect(container.querySelector('[data-scene-ready="true"]')).toBeTruthy();
    expect(container.querySelector(".pixel-ambient")).toBeNull();
    expect(images.some((image) => image.src.includes("/ambient/"))).toBe(false);
    expect(
      container.querySelector<HTMLElement>(".pixel-backdrop")?.style.backgroundImage,
    ).toContain(`/regions/${region}.png`);
    expect(
      container.querySelector<HTMLElement>(".pixel-protagonist .pixel-hero")?.style
        .backgroundImage,
    ).toContain("/bodies/beastfolk-adult.png");
  },
);
it.each([
  { race: "human", spouseAge: 25, row: 0 },
  { race: "human", spouseAge: 70, row: 6 },
  { race: "beastfolk", spouseAge: 25, row: 2 },
  { race: "superd", spouseAge: 425, row: 11 },
] as const)(
  "uses the partner sprite for a $spouseAge-year-old $race spouse",
  ({ race, spouseAge, row }) => {
    const life = expandedFamilySceneLife();
    const spouse = life.expansion.family.people.find(
      (person) => person.role === "spouse",
    )!;
    life.race = spouse.race = race;
    life.age = spouseAge;
    spouse.born = life.expansion.birthYear;
    const p = props();
    p.presentation.model = resolveScene(sampleSceneFacts(life));
    const { container } = render(<PixelLifeScene {...p} />);
    act(() => images.forEach((image) => image.onload?.()));

    const stage = spouseAge < RACES[race].lifespan * 0.7 ? "adult" : "elder";
    const protagonist = container.querySelector<HTMLElement>(
      ".pixel-protagonist .pixel-hero",
    );
    const partner = container.querySelector<HTMLElement>(
      `[data-companion-id="${spouse.id}"] .pixel-hero`,
    );
    expect(protagonist?.style.backgroundImage).toContain(
      `/bodies/${race}-${stage}.png`,
    );
    expect(partner?.style.backgroundImage).toContain(
      "/companions/partners.png",
    );
    expect(partner?.style.backgroundPositionY).toBe(`${-row * 128}px`);
    expect(partner?.style.animationTimingFunction).toBe("steps(4)");
  },
);

it("renders present family with their own age sprites and removes them immediately when away", () => {
  const life = expandedFamilySceneLife();
  const p = props();
  p.presentation.model = resolveScene(sampleSceneFacts(life));
  const { container, rerender } = render(<PixelLifeScene {...p} />);
  act(() => images.forEach((i) => i.onload?.()));
  expect(container.querySelectorAll(".pixel-companion").length).toBe(2);
  expect(
    container.querySelectorAll('.pixel-companion [style*="infant"]').length,
  ).toBe(2);
  expect(screen.getByText(/Together here/).textContent).toContain("Partner");
  expect(screen.getByText(/Together here/).textContent).toContain("Child");
  expect(screen.getByRole("img", { name: /Together here/ })).toBeTruthy();
  const child = life.expansion.family.people.find(
    (person) => person.role === "child",
  )!;
  child.home = life.region === "asura" ? "ranoa" : "asura";
  rerender(
    <PixelLifeScene
      {...p}
      presentation={{
        ...p.presentation,
        model: resolveScene(sampleSceneFacts(life)),
      }}
    />,
  );
  // Existing cached layers must not retain an absent person's artwork or name.
  expect(
    container.querySelector(`[data-companion-id="${child.id}"]`),
  ).toBeNull();
  expect(screen.getByText(/Together here/).textContent).not.toContain(
    child.name,
  );
  life.expansion.family.marriages[0].end = life.expansion.birthYear + life.age;
  rerender(
    <PixelLifeScene
      {...p}
      presentation={{
        ...p.presentation,
        model: resolveScene(sampleSceneFacts(life)),
      }}
    />,
  );
  expect(screen.queryByText(/Together here/)).toBeNull();
  expect(container.querySelector(".pixel-companion")).toBeNull();
});
it("keeps family motion stopped with the scene", () => {
  const p = props();
  p.presentation.model = resolveScene(
    sampleSceneFacts(expandedFamilySceneLife()),
  );
  p.presentation.characterMotion = false;
  const { container } = render(<PixelLifeScene {...p} />);
  act(() => images.forEach((i) => i.onload?.()));
  const companions = container.querySelectorAll(".pixel-companion");
  expect(companions).toHaveLength(2);
  for (const companion of companions) {
    const layers = companion.querySelectorAll<HTMLElement>(".pixel-layer");
    expect(layers.length).toBeGreaterThan(0);
    for (const layer of layers) expect(layer.style.animationName).toBe("none");
  }
});
it.each(["infant", "/companions/partners.png"])(
  "uses the painted fallback when the %s asset fails",
  (asset) => {
    const p = props();
    p.presentation.model = resolveScene(
      sampleSceneFacts(expandedFamilySceneLife()),
    );
    const { container } = render(<PixelLifeScene {...p} />);
    act(() => {
      for (const image of images) {
        if (image.src.includes(asset)) image.onerror?.();
        else image.onload?.();
      }
    });
    expect(container.querySelector('[data-scene-ready="false"]')).toBeTruthy();
    expect(container.querySelector(".landscape")).toBeTruthy();
    expect(container.querySelector(".pixel-companion")).toBeNull();
  },
);
it("uses a complete fallback until all current layers load, and keeps controls accessible", () => {
  const p = props();
  const { container } = render(<PixelLifeScene {...p} />);
  expect(container.querySelector('[data-scene-ready="false"]')).not.toBeNull();
  act(() => images.forEach((i) => i.onload?.()));
  expect(container.querySelector('[data-scene-ready="true"]')).not.toBeNull();
  expect(screen.getByRole("img", { name: /pixel scene/i })).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Scene motion" }));
  expect(p.onMotionChange).toHaveBeenCalledWith(false);
});
it("never lets stale images replace a newer scene and handles failures", () => {
  const p = props();
  const { rerender, container } = render(<PixelLifeScene {...p} />);
  const old = [...images];
  // A callback already queued by the browser survives handler detachment.
  const queued = old.map((i) => i.onload);
  const next = {
    ...p,
    presentation: {
      ...p.presentation,
      model: {
        ...p.presentation.model,
        region:
          p.presentation.model.region === "asura"
            ? ("demon" as const)
            : ("asura" as const),
      },
    },
  };
  rerender(<PixelLifeScene {...next} />);
  act(() => queued.forEach((load) => load?.()));
  expect(container.querySelector('[data-scene-ready="false"]')).not.toBeNull();
  act(() =>
    images.filter((i) => !old.includes(i)).forEach((i) => i.onerror?.()),
  );
  expect(container.querySelector('[data-scene-ready="false"]')).not.toBeNull();
});
it("settles only the newest complete scene and disconnects visibility observation", () => {
  const disconnect = vi.fn();
  let notify: (entries: { isIntersecting: boolean }[]) => void = () => {};
  vi.stubGlobal(
    "IntersectionObserver",
    class {
      constructor(callback: typeof notify) {
        notify = callback;
      }
      observe() {}
      disconnect = disconnect;
    },
  );
  const p = props();
  const { container, unmount } = render(<PixelLifeScene {...p} />);
  act(() => notify([{ isIntersecting: false }]));
  expect(p.onVisibilityChange).toHaveBeenLastCalledWith(false);
  act(() => images.slice(1).forEach((image) => image.onload?.()));
  expect(container.querySelector('[data-scene-ready="false"]')).not.toBeNull();
  act(() => images[0].onload?.());
  expect(container.querySelector('[data-scene-ready="true"]')).not.toBeNull();
  unmount();
  expect(disconnect).toHaveBeenCalledOnce();
  expect(
    images.every((image) => image.onload === null && image.onerror === null),
  ).toBe(true);
});

import { LanguageProvider } from "../../i18n/context";
it.each(["en", "th"] as const)(
  "keeps %s text and reduced-motion controls available through fallback and load",
  (language) => {
    const p = props();
    const { container } = render(
      <LanguageProvider language={language}>
        <PixelLifeScene
          {...p}
          presentation={{ ...p.presentation, reducedMotion: true }}
        />
      </LanguageProvider>,
    );
    const button = screen.getByRole("button", {
      name: language === "en" ? "Scene motion" : "การเคลื่อนไหวของฉาก",
    }) as HTMLButtonElement;
    expect(button.disabled).toBe(true);
    expect(button.getAttribute("aria-pressed")).toBe("false");
    const description = document.getElementById(
      button.getAttribute("aria-describedby")!,
    );
    expect(description?.textContent).toBeTruthy();
    expect(container.querySelector(".scene-top")?.textContent).toBeTruthy();
    expect(
      container.querySelector(".scene-caption h2")?.textContent,
    ).toBeTruthy();
    expect(
      container.querySelector(".scene-art-note")?.textContent,
    ).toBeTruthy();
    act(() => images.forEach((i) => i.onerror?.()));
    expect(container.querySelector('[data-scene-ready="false"]')).toBeTruthy();
  },
);

it("restarts every protagonist layer on a clip swap without restarting family idle", () => {
  const p = props();
  p.presentation.model = resolveScene(sampleSceneFacts(expandedFamilySceneLife()));
  const { container, rerender } = render(<PixelLifeScene {...p} />);
  act(() => images.forEach((image) => image.onload?.()));
  const hero = () => Array.from(
    container.querySelectorAll<HTMLElement>(".pixel-protagonist .pixel-layer"),
  );
  const idle = hero();
  const child = container.querySelector(".pixel-companion .pixel-layer");
  expect(idle.length).toBeGreaterThanOrEqual(2);
  for (const layer of idle) {
    expect(layer.style.animationTimingFunction).toBe("steps(4)");
    expect(layer.style.getPropertyValue("--pixel-end")).toBe("-512px");
  }
  rerender(<PixelLifeScene {...p} presentation={{ ...p.presentation, clip: "celebrate" }} />);
  expect(hero()).toHaveLength(idle.length);
  for (const layer of hero()) {
    expect(idle).not.toContain(layer);
    expect(layer.style.backgroundPositionY).toBe("-1408px");
    expect(layer.style.animationTimingFunction).toBe("steps(8)");
    expect(layer.style.animationDuration).toBe("2000ms");
    expect(layer.style.getPropertyValue("--pixel-end")).toBe("-1024px");
  }
  expect(container.querySelector(".pixel-companion .pixel-layer")).toBe(child);
  for (const layer of container.querySelectorAll<HTMLElement>(".pixel-companion .pixel-layer")) {
    expect(layer.style.animationTimingFunction).toBe("steps(4)");
    expect(layer.style.animationDuration).toBe("1000ms");
    expect(layer.style.width).toBe("128px");
  }
  rerender(<PixelLifeScene {...p} presentation={{ ...p.presentation, clip: "ending" }} />);
  for (const layer of hero()) {
    expect(layer.style.backgroundPositionY).toBe("-1920px");
    expect(layer.style.animationName).toBe("none");
  }
});

it("switches a dressed hero to aligned training layers only when the complete set loads", () => {
  const p = props();
  const { container, rerender } = render(<PixelLifeScene {...p} />);
  act(() => images.forEach((image) => image.onload?.()));
  const before = images.length;
  const model = {
    ...p.presentation.model,
    outfit: "magic-training" as const,
    training: { family: "magic", discipline: "fire", rank: 3 } as const,
  };
  rerender(
    <PixelLifeScene
      {...p}
      presentation={{ ...p.presentation, model, clip: "magic" }}
    />,
  );
  act(() => images.slice(before, -1).forEach((image) => image.onload?.()));
  expect(container.querySelector(".pixel-protagonist .pixel-layer")).toBeNull();
  act(() => images.at(-1)?.onload?.());
  const layers = container.querySelectorAll<HTMLElement>(
    ".pixel-protagonist .pixel-layer",
  );
  expect(layers).toHaveLength(4);
  for (const layer of layers) {
    expect(layer.style.width).toBe("128px");
    expect(layer.style.animationTimingFunction).toBe("steps(8)");
    expect(layer.style.animationDuration).toBe("1000ms");
    expect(layer.style.backgroundPositionY).toBe(
      layer.classList.contains("pixel-effect") ? "0px" : "-256px",
    );
  }
});
