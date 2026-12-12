---
name: Six-Faced Life
description: A quiet illustrated chronicle of a second life.
colors:
  paper: "#f7efdf"
  white: "#fffbf1"
  ink: "#32362c"
  muted: "#625e50"
  line: "#dfd0b5"
  green: "#354e41"
  green-dark: "#223c32"
  sage: "#e7ebde"
  gold: "#89652f"
  sidebar: "#efe3ca"
  decision-paper: "#fff8e9"
typography:
  display:
    fontFamily: "Chronicle, Georgia, serif"
    fontSize: "53px"
    fontWeight: 500
    lineHeight: 1.04
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Chronicle, Georgia, serif"
    fontSize: "42px"
    fontWeight: 600
    lineHeight: 1.13
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Chronicle, Georgia, serif"
    fontSize: "28px"
    fontWeight: 600
    lineHeight: 1.17
    letterSpacing: "-0.015em"
  body:
    fontFamily: "LifeSans, Arial, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.7
  narrative:
    fontFamily: "LifeSans, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 400
    lineHeight: 1.9
  label:
    fontFamily: "LifeSans, Arial, sans-serif"
    fontSize: "12px"
    fontWeight: 500
    lineHeight: 1.5
  occupation-subhead:
    fontFamily: "LifeSans, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 700
    lineHeight: normal
rounded:
  control-small: "4px"
  field: "5px"
  control: "6px"
  panel: "9px"
  spread: "10px"
spacing:
  choice-gap: "8px"
  control-gap: "12px"
  section: "24px"
  spread-gap: "32px"
  page-gutter: "40px"
components:
  button-primary:
    backgroundColor: "{colors.green}"
    textColor: "#f8f8ee"
    rounded: "{rounded.control}"
    padding: "11px 17px"
  button-primary-hover:
    backgroundColor: "{colors.green-dark}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "11px 17px"
  button-quiet:
    backgroundColor: "transparent"
    textColor: "{colors.muted}"
    rounded: "{rounded.control}"
    padding: "11px 17px"
  input:
    backgroundColor: "#f9f9f1"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "0 12px"
    height: "42px"
  nav-item:
    textColor: "#626b60"
    rounded: "{rounded.control}"
    padding: "12px 13px"
  nav-item-active:
    backgroundColor: "#dfe5d8"
    textColor: "#324f3b"
  decision-card:
    backgroundColor: "{colors.decision-paper}"
    rounded: "{rounded.panel}"
    padding: "22px 24px 17px"
  choice:
    backgroundColor: "#fdfdf9"
    textColor: "{colors.ink}"
    rounded: "{rounded.field}"
    padding: "12px 13px"
---

# Design System: Six-Faced Life

## Shell navigation and compact layouts

The brand is a full-name home link to the current chronicle (new-life setup when
absent). Main navigation and Help retain their existing appearance as real links,
with visible focus,44px targets and aria-current. Breadcrumbs use an ordered list
inside a named navigation landmark; ancestors link to current life/archive and
the current item remains text. Breadcrumb rows wrap instead of hiding return paths.

Desktop/tablet sidebars scroll vertically and their sections do not shrink out of
reach. Brand text has flexible width beside a fixed-size icon; the full title can
occupy two lines without clipping. Long character names wrap. The mobile menu is
in normal flow below the actual header, with a bounded scrolling region rather
than a72px absolute-position assumption. Palette, fonts and artwork are unchanged.

Routes restore heading focus on ordinary transitions. Archive return restores the
specific row and list position; one bounded font-layout correction never takes
focus again and is cancelled when the player interacts. The retrospective return
control has a44px minimum height. No new decorative motion is introduced.
See [verification](../docs/verification/shell-navigation.md) for actual results and
the outstanding real200% zoom acceptance check.

Standing and household obligations use a native disclosure beside existing life
facts. It starts open on the birth record and stays compact in the chronicle.
Separate labels show birth rank/wealth, current standing, royal ancestry, usable
house access, housing, household liability and personal repayment commitments.
Long housing/debt facts span the fact grid; phones retain a single reading column.
The disclosure summary keeps a 44px target and existing keyboard focus treatment.
No new colors, fonts, artwork or motion are introduced.

Parental-debt choices reuse manual chronicle cards with accurate English/Thai
terms before commitment. Outcomes show actual liability, payments, service credit,
affected parents and housing years; saved bilingual text preserves those facts
after balances change. Service explains supplied necessities versus cash wages.
Results use existing time controls, with no added continuation button.

Completed talent assessments display the saved score and identified magical,
academic or swordsmanship talent, including its +25% learning bonus, as plain
text in life details and Natural aptitude. Unassessed
and ordinary results have explicit English/Thai labels; they reuse the existing
type, spacing and responsive reading order.

Expanded lives extend this visual system with an age/K-year line and a compact
two-column definition list for wealth, standing, locality and education (one
column below 420px). Need/protection guidance uses the existing sage surface and
plain text, without new modal interruptions. Native disclosures keep education
and occupation requirements, individual family/marriage records and completed
summary sections readable without making the main chronicle a dashboard.

The ending and archived retrospective render the same stored bilingual snapshot.
Legacy archives explicitly distinguish unknown family facts from a verified zero.
New text inherits self-hosted English/Thai typography and existing focus/reduced
motion rules; language changes no longer expose compatibility career labels as
the expanded occupation. Manual-only decisions retain pending focus and correctly
named time guidance even with Watch enabled.

## Overview

**Creative North Star: "The illustrated life chronicle"**

Thai lives preserve this direction with self-hosted Noto Serif Thai for narrative headings and Noto Sans Thai for practical text. English retains Cormorant Garamond and DM Sans. The document language follows the current form/life/retrospective, with Thai-specific line heights, neutral tracking and wrapping controls to keep combining marks and longer labels legible. The new-life header has a labeled language selector. Its description explains how to switch again while playing. Mixed archive entries carry explicit language labels. See [ASSETS.md](ASSETS.md) for pinned font sources and licenses.

Warm parchment, dark green ink, and original painted fantasy countryside make the interface feel like a personal record. Expressive serif titles carry the story; compact sans-serif controls keep the simulation legible. Gold is a restrained accent, never the dominant surface.

This documents the implemented system in `src/styles.css` and the React components. Typography tokens describe base roles; media queries adjust individual components. The approved direction in PRODUCT.md remains the visual authority.

Reviewed against the source on 2026-10-24. This is the current implementation guide; the original approved spec and implementation ledgers under `../docs/superpowers/` retain historical proposals and validation. The progression expansion uses the same visual system.

**Key Characteristics:**

- Quiet paper surfaces and fine dividers.
- Self-hosted literary type paired with practical controls.
- A regional pixel scene beside a readable character record; original painting on other spreads and as the loading/failure fallback.
- Muted state colors, clear focus outlines, and restrained motion.

## Colors

The active chronicle uses a compact sunset masthead with a dark reading area for the name and age. The character record pairs a sepia monogram with the wheat-field illustration. The world atlas uses muted blue water, warm terrain, ochre coastlines, and a compass rose. Pale labels identify the six playable regions, russet highlights the selection, and forest green marks the character’s location. Small squares identify ports at the eastern passage. The phone overview keeps the whole map in view and opens a scrollable reading view for the fine labels. The regional entry shows the selected landscape, including when the phone picker replaces the map buttons.

The birth record places its greeting over the shaded countryside panorama. An ochre rule separates the illustration from the character’s name in russet and the origin facts on wheat parchment. The ending and archived retrospective use the opening illustration behind the life’s name and years, with a dark wash for legibility. Past Lives uses sepia monograms on cream ledger rows and an illustrated cover when the archive is empty. The help guide uses the same parchment, ochre rules and russet headings.

The opening is an illustrated book cover. A lone traveler looks across wheat fields under a blue and apricot sky. The title echoes the sunset in russet ink. Sky-tinted navigation fades to wheat parchment, forest ink marks the current destination, and an ochre rule marks pending decisions. Regional pixel scenes retain their own landscape palettes.

### Primary

- **Forest green:** primary actions, active controls, icon strokes, and links; the darker green is the primary button hover state.
- **Restrained gold:** small accents and time-step hover. Keyboard focus uses a distinct darker gold outline (`#8c7039`).

### Neutral

- **Warm paper:** the page canvas; **ivory white** and **decision paper** distinguish content surfaces.
- **Green ink:** main text; **muted olive ink** supports descriptions and metadata.
- **Paper line:** hairline rules; **sage** and the slightly deeper sidebar paper provide tonal separation.

Condition meters use subdued clay, olive, blue sage, and ochre fills. Labels and numeric values accompany their colors.

## Typography

**Display Font:** Cormorant Garamond, self-hosted as `Chronicle`, with Georgia and serif fallbacks.
**Body Font:** DM Sans, self-hosted as `LifeSans`, with Arial and sans-serif fallbacks.

Both families ship weights 400, 500, 600, and 700 with `font-display: swap`. Headings use balanced wrapping; scene headlines use pretty wrapping. Body paragraphs default to a generous line height.

### Hierarchy

- **Display** — The new-life title reaches 60px on wide screens. At 850px and below, it sits over the painting in ivory and pale gold at 33–46px.
- **Headline:** the current person or page; 38px at the narrower desktop breakpoint and 35px on phones.
- **Title:** decision headings; 33px on wide screens and 28px on phones. Character-rail headings are smaller serif companions.
- **Body:** descriptive prose and help. Decision narrative uses its own airier role and a maximum measure of 70ch.
- **Label:** choice titles and practical controls. Secondary metadata varies by context; preserve the source's readable contrast rather than fading it for decoration.

## Layout

Desktop uses a fixed left navigation (226px), a top bar (76px), and centered content with a maximum width of 1580px. The chronicle is a story column plus a character rail (274px), separated by the spread-gap token. The rail is divided by rules rather than enclosed in repeated cards.

At 1250px and 1050px the sidebar narrows to 205px and 184px. At 850px the chronicle becomes one column, with the character sections in supporting columns below the story; narrow phone content reflows to one column. At 650px the sidebar becomes a menu below a 72px mobile header, page gutters become 20px, and time controls wrap into rows. The mobile menu has two columns and a visible How to play row below them. Additional 360px adjustments support narrow phones.

At 1700px the character rail grows to 310px and the spread gap to 40px. Pixel scene height grows with its separate metadata, caption/hero and footer bands, with a 245px minimum (300px on wide screens). Painted scenes retain their existing height rules. A pending phone decision hides the scene so its story follows the time guidance directly. Keep narrative, decisions, yearly focus, and record in reading order before supporting character information.

## Elevation & Depth

Depth comes primarily from tonal paper layers, hairline borders, and the painted scene's dark text overlay. Standard decision cards are flat. Small ambient shadows belong to primary buttons, opening/birth/ending spreads, and the open mobile navigation.

### Shadow Vocabulary

- **Primary action:** `0 3px 8px #2c47261a`.
- **Opening spread:** `0 10px 35px #3c492012`.
- **Birth record:** `0 10px 40px #4655320d`.
- **Mobile navigation:** `0 12px 22px #3c4a2412`.

## Shapes

Controls have gently curved corners; larger paper spreads and artwork use slightly softer corners. Borders are generally 1px. Circular initials, radio-like choice indicators, and small status dots are recurring accents. Meters are thin rounded tracks, not prominent pills.

## Components

### Buttons

Primary actions use forest green with pale text. Secondary actions use a fine paper border; quiet actions drop the visible border. All inherit sans-serif type. The standard button has a 39px minimum height. Hover transitions change background, text, or border over 150ms; disabled buttons reduce opacity to 0.45. Keyboard focus has a 2px gold outline offset by 4px.

### Inputs / Fields

New-life fields use a pale paper fill, a 1px muted border and a minimum height of 44px. The birthplace and birth year share a row where space allows. Their icons disappear in narrow forms before the fields stack.

Initial magic practice uses a required native radio group with five labeled icons. Forest ink and a check mark identify the selection. The gold keyboard outline surrounds the focused label. The narrowest forms wrap to two rows. A polite live region previews the first spell and its description. The age for switching disciplines remains visible below it.

### Navigation

The fixed navigation uses small line icons, sentence-case labels, and sage hover fills. Active items gain deeper sage, green ink, stronger weight, and a small green dot. Phone navigation opens under the brand header; secondary desktop identity and colophon content are hidden there.

### Cards / Containers

The decision card pairs an ivory surface with a fine green-tinted border. Choice rows contain a circular indicator, title, explicit tradeoff text, and an arrow. Hover shifts their background and border; unavailable choices retain the disabled treatment. Mobile cards use 7px corners and tighter padding.

### Chronicle Scene and Character Record

Original painted countryside is cropped with `object-fit: cover`. A dark green gradient supports pale scene text; location and season sit above the narrative caption. Use the source artwork rather than a decorative placeholder. Condition, training, family, and location sections use serif headings, thin rules, quiet icons, and restrained progress bars.

Page entrance is a subtle half-second opacity and clipping reveal. Respect `prefers-reduced-motion`, which disables animation, transitions, and smooth scrolling.

### Magic Study

The training section contains a compact study selector separated by a dashed paper rule. Its native select uses ivory white, a fine olive border, field corners, 13px sans-serif type, and a 44px minimum height. The labeled selector appears from age eight when a change handler is available; earlier states explain the unlock in plain text. Nearby 12px guidance distinguishes yearly Practice magic focus from discipline selection, explains preserved study and event-based instruction, and links the chronicle rail to the full spellbook. The spellbook heading is the focus/scroll target.

Keep the next spell visible beneath the selector, with its experience threshold and either remaining experience or the instruction requirement. Learned spells use a native details/summary disclosure with a count, check icons, and an empty-state sentence. The summary has its own gold keyboard outline (2px, offset 3px); avoid replacing this compact disclosure with another card.

### Career Progress

“Your calling” shares the existing ruled character-section treatment on both chronicle and character pages. A small muted award tile accompanies the current title and tenure. From age fifteen, yearly silver income appears with its living-cost and work-bonus qualification directly below it.

Separate the next promotion with a dashed rule. Pair the thin career-experience meter with explicit experience, skill, and reputation requirements, each showing the current amount earned. Met conditions use a check and green text; unmet conditions use an outlined circle and muted text. Readiness text explains that an offer may appear, rather than presenting requirements as a promotion button. Early-life and established-career states use short explanatory prose. The career section spans both supporting columns on the character page at 850px and below, and in the chronicle rail at 650px and below.

### Character Spellbook

The character page orders condition/savings, background, training/work, family, then the full spellbook. DOM and keyboard order follow this sequence at every width. A fine top rule introduces the serif heading (29px; 27px on phones). Each discipline is an independent native details/summary disclosure with a serif title (25px; 24px on phones), experience/rank metadata, description, learned spell names and explanations, and the next spell's explicit requirement.

Summaries identify discipline, learned count and current-study status. On entry only the current discipline opens; a real study change opens its new section without closing others. Playback does not reset user expansion choices. The current discipline alone receives a pale sage fill (`#edf0e4`), 6px corners, and 18px padding; the remaining disciplines are separated by paper rules. “Current study” text accompanies the highlight. Preserve the distinction between learned spells, an unwritten spellbook, and instruction needed; these states use words and icons alongside color.

## Interaction and state

### Career training and education finance

The chronicle rail adds a ruled **Training and education finance** section from
age 15. Reuse the literary heading, small sans-serif guidance, forest progress
meter and secondary 44px controls. Show the active role, full-/part-time or paused
state, units and remaining participating years, plus the income replacement.
Retained qualifications remain visible after attendance ends. A native disclosure
holds principal, balance, repayment, paused reason and plain-language policy.

Optional activities and career browsing open training in the existing decision
panel. The quote identifies the target, duration, income, fee components,
family/personal contribution, exact optional loan and refund/repayment terms.
Scholarships are explicitly identified. Manual placement identifies health and
university blockers; no forced appointment or vacancy waiting follows graduation.
English and Thai use existing fonts/tokens and wrap naturally at 360px. Quote
navigation focuses the decision heading; a completed explicit choice is persisted
even when its next management panel has the same decision identifier.

Expanded chronicles place a native **Optional activities** disclosure directly
below yearly focus, from age eight. Reuse paper rules and secondary buttons, with
44px touch targets, wrapping labels and explicit age/era guidance. Career browsing,
instruction, assessment, university admission, travel, meeting people and legendary
challenges reuse the main decision panel. Opening one pauses playback, focuses
the decision heading, persists immediately and remains manual after reload or
in Watch mode. Pending decisions disable the menu actions with a visible reason.
Legendary challenges never appear as random interruptions. Career choice rows
show vacancy status and missing qualifications; every positive choice fee is
visible before commitment, with any affordability shortfall separately stated.

Time controls sit above the chronicle. Speeds are 1×, 2×, 4×, and 8×, with an explicit pressed state and 44px minimum targets. The button names its action, Play or Pause; separate guidance distinguishes paused, moving, waiting for a manual choice, and Watch mode choosing automatically. Review choices focuses and scrolls to the blocking decision. The manual-step tooltips explain that year advance stops early for a decision and next-decision advance searches up to twelve years per activation. A pending decision blocks both advancement buttons. Watch mode has an adjacent explanation that it makes choices while time plays. Hidden tabs suspend both timed progression and automatic choices; reload starts paused.

A manual choice leaves its actual narrative outcome and actual stat/experience/silver changes in a sage paper section where the choice was. Show fractional gains to at most two decimal places. Also confirm changed protection/aid expiry, focus, education, job/income, reputation/trust, faction obligations, relationships and education debt from the before/after state. When nothing changes immediately, say so explicitly. The heading receives focus and a polite live region announces the result. Results and quiet-time panels have no continuation button: the next event arrives as time advances. Guidance points to Play above when paused, while active playback continues without an extra click. Capped gains and failed risks use actual before/after state, never the promised reward. This transient feedback does not alter saves; the permanent result remains in the chronicle. Timed playback can continue while the result is visible; a new decision or manual time step supersedes it. Automatic choices do not move focus or announce every tick.

Choice rows retain their narrative and existing fee/requirement text, with a
compact **Effects** line underneath in ink (12px inherited choice copy, 1.65 line
height, 6px top separation, wrapping at narrow widths). English and Thai explicitly
name immediate gains, duration/expiry, persistent focus switches, yearly family
costs, job base pay and conditional rewards. Unassessed learning is labeled as
base gain without exposing latent talent. A challenge's danger marker is never
presented as a fatal probability: quote its real win odds and loss consequences.
Navigation and declines explain that no offer has been accepted yet.

Playback, mobile navigation, history filters and study controls have 44px minimum touch height; speed buttons are also at least 44px wide. Mobile choice descriptions and pause reassurance are 12px, and choice titles are 14px. Narrow-phone maps hide tiny overlaid region buttons and retain the existing readable region list. The menu exposes its expanded/controlled state and Escape restores focus to its toggle. Page navigation moves focus to the new h1; completed-life content uses a subordinate heading, and ended timelines stop at their final year without future labels.

Choice rows show their consequences and availability. Add missing-silver text only when the actual cost exceeds savings; a knowledge or story prerequisite must not produce a misleading affordability message. Preserve native disabled controls and the visible requirement explanation.

Focus and magic-study changes save immediately, including while paused. The top bar pairs a status icon with “Saved on this device” or “Not saved.” Failed writes show a persistent recovery alert explaining that current progress remains in this tab, with Retry save for the latest in-memory data. Failed loads show the original recovery explanation and Retry loading; retrying before any new game changes never writes empty state over the stored payload. Opening/archive/ending wording reflects actual save status. Keep storage state visible; do not replace it with a transient decorative toast.

Magic study has five independent experience/spell tracks and one shared instruction cap. Changing the current discipline preserves previous studies and grants no experience. Career requirements describe eligibility for an event offer; they do not promise an immediate promotion. Yearly income is base pay before living costs and work-focus bonuses.

## Source map and maintenance

| Source | Design responsibility |
| --- | --- |
| [styles.css](src/styles.css) | Font faces, palette, layout, interaction styles, responsive overrides, and reduced motion |
| [App.tsx](src/App.tsx) | App shell, navigation, time controls, storage feedback, and help |
| [LifeView.tsx](src/components/LifeView.tsx) | Chronicle, choices, yearly focus, condition/training rail, and character record |
| [ChoiceOutcome.tsx](src/components/ChoiceOutcome.tsx) | Actual manual-choice feedback and next action |
| [Landscape.tsx](src/components/Landscape.tsx) | Same original landscape served as optimized WebP with PNG fallback |
| [Progression.tsx](src/components/Progression.tsx) | Study selector/disclosure, career requirements, and full spellbook |
| [NewLife.tsx](src/components/NewLife.tsx) | Opening form and birth record |
| [WorldMap.tsx](src/components/WorldMap.tsx), [WorldView.tsx](src/components/WorldView.tsx) | Simplified regional guide and location information |
| [Archive.tsx](src/components/Archive.tsx) | Past lives and ending retrospectives |
| [design.json](.impeccable/design.json) | Structured foundations and 11 illustrative component previews |

Keep this guide and the structured sidecar aligned when foundations or documented components change. Previews illustrate states; the React components and CSS determine runtime behavior. The sidecar is not a complete inventory of every contextual color or responsive override. Retain its existing previews when extending it.

For UI changes, inspect desktop and narrow phone layouts, keyboard operation, explicit state labels, overflow, and the browser console. Exercise pending decisions and reload in an isolated save when persistence or playback changes. Use a separate port such as 5174; preserve the player's `127.0.0.1:5173` storage. Historical screenshots are ignored local evidence and may be absent in a clone. See [CONTINUE.md](../CONTINUE.md) for prior validation; this documentation refresh does not constitute a new browser audit.

## Do's and Don'ts

### Do:

- **Do** retain the warm paper, forest ink, and restrained gold relationship.
- **Do** pair serif narrative headings with sans-serif controls and explicit state labels.
- **Do** retain the original painting for other spreads and fallback; keep pixel scenery crisp with its forest-ink text overlay.
- **Do** preserve visible keyboard focus and the stacked mobile reading order.

### Don't:

- **Don't** add heavy shadows to every character section or decision row.
- **Don't** replace the self-hosted font pair or introduce a competing display face.
- **Don't** communicate condition or interaction state through color alone.

## Sword practice and mentorship

The chronicle rail and character view use the same compact Sword styles section: three factual rank/XP rows, a labeled native Practice style select, and explicit decision-lock text. Paid mentorship shows the paid fee, eligible-year progress, paused reason and manual trial readiness. Teacher quotes and bilingual trials reuse the existing decision/outcome panels and keyboard outcome focus. Completed records show factual per-style ranks and actual mentorship years. Existing paper/ink tokens, fonts, mobile order and reduced-motion rules remain.

The ending and archived ending keep their four compact life facts together. The
read-only Sword styles section follows at full width, with start-aligned records
and the existing native advancement disclosure. Shared sword rows use two flexible
columns so English/Thai names and rank/XP values can wrap within narrow panels.

## Pixel life scene

Regional backdrops stay still. Omit the old miniature walker and flag overlays:
they are generic decorations unrelated to the current character. Animated people
are the protagonist and eligible recorded family, using their own scene layers.

When recorded family is present, the caption leads a wrapping group of 128px
sprite boxes (64px cells at 2×), beginning with the protagonist. Each living,
co-regional spouse in an active marriage and direct child uses artwork for their
own race and age stage with everyday clothes and the idle loop. Adult and elder
spouses use a dedicated four-frame sprite in the same pixel scale, with a
feminine silhouette and race-specific features. The scene grows to fit
large households. A 12px English/Thai “Together here” caption names people and
relationships, with the same information in the accessible scene description.
It reuses the motion control's dark forest surface `#173b2de8` beneath ivory text.
No eligible family means no family caption or extra layout. Existing reduced-motion,
visibility, settled-ending and loading/error fallback rules cover all sprites.

Chronicle characters use large stepped hair silhouettes, jewel eyes, small
cloaks and two short boots. Draw poses on a 32×32 logical grid anchored at
(16, 28), with four CSS pixels per logical pixel. The hero, garments, trim
and effects share a 128px box. Idle feet stay planted through a one-pixel
breath. Walking alternates support and celebration rises three pixels before
returning to the same marks. Infants stay seated.

The active chronicle uses original layered pixel artwork for the current region,
race and life stage. Everyday clothes follow the primary occupation. Magic or
sword focus uses training clothes and the selected discipline's earned capped
rank. The scene is visual only and never changes gameplay or saved progress.

Play shows the current activity; Pause and pending choices show gentle idle
motion. Sprite speed stays constant at every playback speed. **Scene motion**
turns all scene movement off for the current app session; reload restores the
preference to on. Device reduced-motion preferences take priority and show a
still frame. Hidden tabs, offscreen scenes and completed lives also stay still.
Short reactions never block decisions or replay saved history. A pending phone
decision hides the scene to keep the story visible. Failed or still-loading art
uses the original painted landscape as a complete fallback. New-life and other
painted screens retain their original artwork; archive previews have no live scene.

Use 64px sprite cells at integer scale, restrained effects and the existing literary caption hierarchy. Raster layers are decorative beneath one localized image description. Scene motion is a native 44px button with explicit pressed state, keyboard focus and a reduced-motion explanation. Keep caption and hero on opposite sides at every breakpoint.

## Refinement interaction details

Before age five, Sword styles shows an unlock sentence and native disclosure of
all retained XP/ranks; no disabled selector occupies the compact view. From five,
records and the labeled selector remain visible and general advancement rules
have their own disclosure. Legacy allocation and paid mentorship fee, progress,
paused reason and ready/deferred trial guidance always remain outside disclosures.

Pixel scenes use normal-flow metadata, a caption beside the hero, and a wrapping
footer for credit, reduced-motion explanation and motion control. Raster layers,
integer scale and animation/suspension rules remain intact. Time actions use
intrinsic wrapping groups; preserve 44px targets, action text and keyboard order.
Mobile header, detail columns, speed controls and supporting sections reflow
with enlarged text and long names, without clipping or shrinking type.

All/Memories remain native buttons in a named filter group with aria-pressed.
A named results region and separate polite status expose full matching counts
only on an explicit filter transition; yearly history growth stays silent.
Current monetary values and requirements use silver / เหรียญเงิน. Outcome prose
and catalogue-reconstructed history preserve their old text; numeric feedback
alongside it uses current units. See the dated verification record in docs for
rendered checks and the limits of zoom/media simulations.


## Career path reading

The work panel leads with current title/pay and the next milestone. Six native
disclosures contain branch ladders; retained work and university requirements
remain available separately. Inherited recognition and unknown teaching disciplines
are explicit. Existing paper/ink tokens, typography and mobile order are retained.
