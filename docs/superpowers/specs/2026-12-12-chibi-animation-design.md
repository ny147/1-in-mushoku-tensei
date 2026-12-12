# Chibi animation for the Chronicle

**First milestone** — Compare one fully dressed hero standing, walking and celebrating at actual game size. Both little boots should read clearly, even on a phone.

**Confirmed on 12 December 2026** — Redraw the hero and family together. Keep regional scenery unchanged. Use very cute chibi proportions with a huge head and tiny legs. Follow **row A** for movement. The technical details below are proposed for implementation. No runtime change has shipped with this spec.

![Three motion studies. In the selected top row the hero blinks with planted feet, crouches and makes a small joyful hop.](assets/2026-12-12-chibi-motion.png)

The generated study shows key poses. Only the top row applies. The columns compare two separate activities. Keep the bold square outlines and simple color blocks from the user's reference. Draw original fantasy people for this game. Leave the paper texture, labels and comparison lines out of the sprites.

## What needs fixing

Players report missing leg sections and misplaced characters. At base `7923bb0`, the Human adult body already shifts before clothing is added. In the first four 64px idle cells, take rows 49–55 inclusive and count pixels with alpha ≥128. The leftmost occupied x values are **14, 30, 28, 30**. That first 16px shift becomes 32 CSS pixels at game scale. This measures lower-body drift. The exact missing-leg case still needs reproduction.

Inspect the bare pose, dressed pose, final composite and browser frame separately. Record race, stage, outfit, clip, zero-based frame, layer and viewport for each failure. The [earlier face fix](../../verification/pixel-head-registration.md) protects heads. It supplies no guarantee about feet.

## Drawing and movement

Use a 32×32 logical grid enlarged by nearest neighbor into the existing 64×64 transparent cell. One logical pixel spans four CSS pixels at the current 128px display size. Keep a one-logical-pixel clear border. Use flat opaque clusters, a dark warm outline one logical pixel thick, two or three tones per material and clear eye highlights. Check contrast against all six landscapes.

Start with a 24-pixel-tall standing adult, about 14 pixels of head including hair, six of torso and four of legs and boots. Leave at least one clear pixel between the boots in front-facing idle. Adapt height, hair, ears, clothing and posture for each race and age. Preserve the distinct adult and elder spouse designs. Babies can be bundled or seated. Keep both leg shapes readable where the pose exposes them.

| Motion | Pose sequence | Ground rule |
| --- | --- | --- |
| Idle, including family | Four frames over 1 s. Relax, breathe up one pixel, settle, hold. Use a blink as an occasional accent if timing allows. | Both boots stay fixed. No idle hops. |
| Walk | Eight frames over 1 s. Contact, dip, pass, rise, repeat with sides exchanged. | Walk in place. Keep hips centered, show the far boot with a contrasting edge during overlap. |
| Celebrate | Eight frames over 2 s. Stand, dip, push, rise, peak, descend, land, settle. | Peak three logical pixels above ground. Land on the starting marks. |
| Other actions | Use small purposeful gestures for reading, work, training, greetings and observation. Keep rest quiet and ending still. | Reserve lift for authored accents. Keep the contact point steady for seated poses. |

Use a ground origin at logical (16, 28), equivalent to cell (32, 56), measured from the top left. The sole ends immediately above that line. Animate inside the cell. Never recenter each frame from its visible bounds. Check the last-to-first transition as carefully as adjacent frames.

## Implementation contract

Paths below are relative to `six-faced-life/`. Build on the [scene](2026-11-02-pixel-life-scene-design.md) and [family](2026-11-11-family-pixel-scene-design.md) specs.

1. **Author shared poses.** Store reproducible source poses and per-frame landmarks for pelvis, hands, left and right boots, contact state and protected face/leg regions. Draw the complete body first. Fit garments and rank details to the same pose. Limit hems to their intended coverage. Mark deliberate overlaps, seated poses and airborne frames explicitly. Keep facial features and tiny boots clear of effects.
2. **Export together.** Adapt `scripts/prepare-pixel-wardrobe.py` and `scripts/pixel_registration.py` to use fixed cells and shared landmarks. Fail on overflow before cropping. Avoid inferring feet from the lowest opaque pixels of loose artwork. Update `public/assets/pixel-life/` and regenerate dimensions and byte counts in `src/components/life-scene/assets.json`. Supply reproducible inputs for future fixes.
3. **Cover the catalogue.** At this base there are 30 bodies (six races × five stages), 73 outfits, 56 rank overlays, eight effects and one partner sheet. Check every reachable combination from `model.ts` and `assets.ts`. Adapt effects where alignment requires it. Leave regional and unused ambient assets alone. Preserve occupation, discipline, rank caps, age restrictions and family eligibility.
4. **Keep layers synchronized.** Preserve the 17-row `CLIPS` order and eight columns on 512×1088 sheets. Idle uses columns 0–3, ending only 0, others 0–7. Preserve the existing two-second reactions and one-second loops. Partners use four 64px frames across 12 rows in existing race/stage order. Effects use eight 128px cells at 1×. In `PixelLifeScene.tsx` and `scene.css`, sample the same frame across a person's layers. On clip or outfit replacement restart the affected group together at frame zero if needed. Never expose a mixed or empty frame.
5. **Preserve the reader experience.** Keep `useLifeScene.ts` in charge. Play follows activity at constant animation speed. Pause returns to idle after reactions. Pending decisions take priority and hide the scene on phones. Motion off, reduced motion, hidden tabs, offscreen and ended states stay still. Preserve session reset, painted loading/error fallback, wrapping families, English/Thai names and accessible descriptions. No changes to simulation, saves, randomness, cover, archive or deployment.

## Checkpoints and acceptance

- [ ] **Pilot** — Capture the old drift and seek a missing-leg example. Produce Human adult farmer idle, walk and celebrate plus a spouse and child idle. Compare the dressed loops at 128px and enlarged against light and dark regions. Review row A proportions and landing before scaling production.
- [ ] **Coverage** — Generate contact sheets and machine-check every used frame, including loop seams. Extend `scripts/test_pixel_registration.py` with independent expected boot regions and contact coordinates. Verify both leg-to-boot connections, zero idle foot drift, declared lift and no edge clipping. Prove detection by deleting a boot and shifting an outfit in test copies. Revalidate existing face and torso checks against the new silhouettes. Manually review intentional occlusion, infant rest, elder posture, long hems, raised arms and rank effects.
- [ ] **Integration** — Add tests in `src/components/life-scene/` for frame selection, clip swaps and family alignment. Run `python scripts/test_pixel_registration.py` with Pillow, `npm test` and `npm run build`. Measure unique loaded bytes and layers for solo and large-family cases separately against the current baseline. Document any increase against the design budget.
- [ ] **Browser review** — Use an isolated preview such as `npm run dev -- --port 5174`. Inspect 360px, 390px and 1440px widths in English and Thai. Step through frames and watch three loops at normal speed. Check fast playback, pause, pending choices, reload, motion toggle by keyboard, reduced motion, visibility changes, ending, failed assets and family wrapping. Require no cut-off limbs, unintended jumps, mixed frames, text collisions, horizontal overflow or console errors in normal use.

At each milestone update `CONTINUE.md` with branch, PR, commit, checks, remaining defects and the next concrete step. Keep QA captures outside Git. Ship the complete character set together after review.
