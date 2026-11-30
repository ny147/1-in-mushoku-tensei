# World Atlas Implementation Plan

> **For agentic workers:** Use superpowers:executing-plans to implement the steps in this checkout. Steps use checkbox syntax for tracking.

**Goal.** Give every map view the same reference-informed geography and preserve how players browse and track their region.

**Architecture.** `world-atlas.svg` contains the shared geography. `WorldMap.tsx` registers translated labels, region controls, and location markers in the art’s coordinate space. `WorldView.tsx` owns region selection and the native larger-map dialog.

**Tech stack.** React, TypeScript, SVG, CSS, Vitest, and React Testing Library.

**Spec.** [World atlas redraw](../specs/2026-11-30-world-atlas-design.md)

## Constraints

Keep six playable regions, ten atlas landmarks, and one compact region label. Keep world state and saves compatible. Use the existing English and Thai typography and translation layer. Draw the artwork with geographic guidance from the supplied map. Preserve the existing player save by verifying on a separate preview origin.

## Review focus

- A life in Asura browsing Millis distinguishes the **You** pin from the selected place.
- An atlas with no active life shows no **You** pin.
- The chronicle map renders a single translated location even when the same atlas asset renders elsewhere.
- The phone dialog keeps landmarks readable, preserves the picker selection, and returns focus on dismissal.
- Region labels and port dots stay in position from 320 CSS pixels through desktop widths, including Thai.

## Steps

- [x] Add focused `WorldMap.test.tsx` and `WorldView.test.tsx` coverage for atlas versus compact labels, independent location, and the larger reading view. Run the tests and record the failures against the old map.
- [x] Draw `public/assets/world-atlas.svg`. Register the region anchors and landmark labels in `WorldMap.tsx` and translate names in `src/i18n/world.ts`. Keep the map placement data in the component and remove the retired presentation coordinates from `src/game/world.ts`.
- [x] Preserve the existing desktop region controls and phone picker in `WorldView.tsx`. Add **View larger map** and a native dialog with a scrollable reading area. Update the shared map CSS and the compact invocation in `LifeView.tsx`.
- [x] Run the map tests, full suite, production build, and isolated Chrome checks. Update the product, design, and checkpoint docs with the behavior and observed results.

Deliver `codex/world-atlas` through a PR targeting `main` under the root [Git workflow](../../../AGENTS.md).

## Progress

- Clean task branch created from `origin/main` at `4f47ffc`. The ten confirmed decisions are recorded in the spec.
- The four focused tests reproduced the missing behaviors on the old map and passed with the new implementation.
- The independent review prompted more space for the port labels and the passage event’s Thai spelling of Rikarisu. A fifth focused test reproduced and verified the location marker fix for ended lives.
- All 816 tests passed with two workers. The production build passed with the existing chunk-size warning. Isolated Chrome passed English desktop at 1440 px, Thai phone at 390 px, and English phone at 320 px. Browser checks also confirmed the continents and both port labels fit inside the illustrated frame.
