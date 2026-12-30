# Locked choices and Standing achievements

Branch `codex/event-requirements-achievements` stacked on PR #86 at
`f16a901` by user request. Implementation `f25b238`.
[Plan and scope](docs/superpowers/plans/event-requirements-achievements.md).
Grant requirements and Standing use the existing saved achievement count.
Title challenges still count distinct keys. No save migration or balance changes.

959 tests passed across 107 files. Production built with the existing chunk
advisory. Isolated Chromium on port 5228 verified the grant after advancing a
year, both reading modes, pending reload, navigation to Standing, deferral
with four achievements and keyboard acceptance with five. Noble status
persisted after reload. English at 1440px and Thai at 360px had no overflow
or console errors. Other locked options were sampled in tests. Codex usage
windows unavailable. Review #86 first, then the stacked PR.

# Open-ended faction recruitment

Branch `codex/expand-faction-recruitment` from `84730eb`, implementation
`eb2a114`. [Plan and approved scope](docs/superpowers/plans/expand-faction-recruitment.md).
Recruitment continues after K430 as authored game content. Lifetime allegiance
survives political record trimming. Older lives retain identifiable membership.

All 948 tests in 106 files passed after refreshing four natural-aging seeds
and splitting the same 500 lifetime replays into smaller batches. Production
build passed with the existing chunk advisory. Chromium on isolated port 5227
verified K445 Watch mode, both text lengths, keyboard acceptance, reloads and
world guide for Orsted in English at 1440px and Hitogami in Thai at 390px.
No horizontal overflow or console errors. Codex usage windows unavailable.
Next step is manual review of the recruitment PR.

# The Border Road Closes

Branch `codex/border-road-closes` from `7c2dcc7`, implementation `a25b3de`.
[Approved scope and plan](docs/superpowers/specs/border-road-closes.md).
The manual encounter uses active regional conflicts from age 18, leaves
existing decisions intact and reports the chosen outcome the next year.

933 tests passed across 106 files. Production build passed with the chunk
advisory. Isolated Chromium on port 5226 verified the age 17 to 18 transition,
English and Thai Short and Full previews at 1440 and 360 pixels, pending and
resolved reloads, keyboard shelter selection and the age 19 chronicle entry.
No console errors or horizontal overflow. Codex usage windows unavailable.
Next step is manual PR review.

# Career goals and promotion guidance — 2026-12-13

Follow-up to 4f2c96f on `codex/remove-career-practice`, [PR #84](https://github.com/ny147/1-in-mushoku-tensei/pull/84).
Work and opportunity and Browse careers show progress and practical steps
in English and Thai. Goal previews are temporary. The game still requires
manual acceptance and uses the same qualifications and save format.

927 tests passed in 105 files. After refining service and previous-title
wording, 147 focused tests and the production build passed with the existing
chunk advisory. Chrome on isolated port 5224 at 1440px and 360px verified
keyboard goal changes, Farmhand to Farmer promotion, reload with Farm Steward
as the next goal, and Thai Knight guidance without overflow or console errors.
Next step is manual review of PR #84.

# Remove beginner career training — 2026-12-13

Branch `codex/remove-career-practice` from `72d479d`. Ordinary jobs use their
existing requirements. Only the required Millis priest traineeship remains
open to new applicants. Saved offers, courses with progress, active training
and placements remain usable. Review other careers returns to the six paths.

Full suite passed (924 tests, 105 files). After the navigation adjustment,
111 focused tests passed and production built with the existing chunk advisory.
Isolated Chrome on port 5223 at 1440px and 360px verified keyboard navigation,
locked magic jobs, the priest quote, return to careers and paused reloads
without overflow or console errors. Next step is manual PR review.

# PR #83 conflict resolution — 2026-12-13

Merged `origin/main` at `0fb6549` into `codex/nonhuman-lifespans` at
`d7895c5`. Only this checkpoint conflicted. Both histories are retained.
The application patch against main matches the original PR. All 136 targeted
tests passed across aging, legacy replays, App, EventEffects and life-scene.
Production build passed with the existing chunk advisory. Full suite and
browser checks were not repeated for this documentation conflict. Next step
is manual review of [PR #83](https://github.com/ny147/1-in-mushoku-tensei/pull/83).

# Nonhuman lifespans — 2026-12-13

Branch `codex/nonhuman-lifespans` from `ae72f82`. Expanded Beastfolk,
Dwarves, Migurd and Elves have new natural lifespan ranges in PRODUCT.md.
Ordinary nonhuman aging scales with lifetime. Human and Superd birth rolls
stay the same. Active expanded saves with an old natural age migrate on
load without changing health, family records, decisions or RNG. Pre-expansion
replays retain the original age rules.

906 tests passed across 105 files including 200 legacy replays. Production
build passed with the existing chunk advisory. Seeded play reached natural
old age at 364 (Dwarf), 346 (Beastfolk), 387 (Migurd) and 340 (Elf).
Isolated Chrome on 5219 restored a paused age-301 decision and verified
an age-180 Elf's migration from 210 to 365, keyboard choice and reload at
1440px and 360px without overflow or console errors. Next step is manual
PR review. No deployment.

# PR #78 conflict resolution — 2026-12-13

Merged `origin/main` at `ae72f82` into `codex/short-choice-text` at
`9bb9972`. Only this checkpoint conflicted. Kept both histories and checked
that the application patch against main matches the original PR. All 149
targeted tests in 14 files passed (App, EducationProgress, EventEffects,
memories and i18n). Production build passed with the existing chunk advisory.
Full suite and browser checks were not repeated for this documentation
resolution. Next step is manual review of [PR #78](https://github.com/ny147/1-in-mushoku-tensei/pull/78).

# Short choice descriptions — 2026-12-12

`codex/short-choice-text` removes repeated prompts and tuition quotes from
Short choice buttons. English and Thai summaries cover common effects,
household debt, training and additional story choices. Full keeps the original
wording. Brief text and unreviewed passages may still match across modes.

All 913 tests in 103 files passed, including 18 Short/Full comparisons.
The production build passed with the existing chunk-size warning. Isolated
Chrome on port 5212 compared 12 decisions in both languages at 390px and
1440px. The English university panel measured 677px in Short and 1,227px
in Full at 390px. Keyboard switching preserved the save and restored Short
text. Reload, outcome focus and overflow checks passed. No console errors
appeared in the final run. Physical devices and screen readers were not tested.

# Previous-life memories — 2026-12-13

Branch `codex/previous-life-memories` from `26a9665`. Six backgrounds and
18 bilingual memories use the existing birth seed without drawing from the
annual stream. See the birth record and character details. Decisions appear
at 6, 13 and 28 outside custody. Age 28 keeps the existing university test
journey uninterrupted through graduation. No save schema change or backfill.

901 tests passed across 104 files. Production build passed with the existing
chunk-size advisory. Isolated Chrome on 5219 covered seeded Teacher birth,
character details, pending reload, keyboard choices and persisted results at
all three ages in English at 1440px and Thai at 360px. No horizontal overflow
or console errors observed. Next step is manual PR review. No deployment.

# Chronicle chibi implementation — 2026-12-12

`codex/chibi-animation` · [PR #80](https://github.com/ny147/1-in-mushoku-tensei/pull/80)
· starting commit `736c995`. Implementation authorized after draft setup.
Pilot review reproduced idle x = 14/30/28/30 before clothing. Human adult
farmer celebration frame 3 also touches the left cell boundary in the old
body atlas. No isolated missing-leg case confirmed. Reviewed farmer idle,
walk and cheer with partner and child on Asura and Demon backdrops at
128px and enlarged farmer frames.

Implementation `ac3c9f0` refines child hair and passing boot contrast, keeps
infants seated and compiles 30 bodies, 73 outfits, 56 trims, eight effects
and one partner sheet. Shared landmarks keep the idle left edge at 22/22/22/22.
The hero restarts on clip changes while family idle continues. No region,
ambient, simulation or storage changes.

Coverage and integration checks passed from `six-faced-life/`. A second
`python scripts/prepare-pixel-wardrobe.py` export was byte-identical.
`python scripts/test_pixel_registration.py` passed six checks including
deleted boot and shifted clothing controls. Reviewed a race/stage contact
sheet. `npm test` passed 897 tests in 103 files. `npm run build` passed
with the existing Vite chunk-size advisory.

Unique PNG bytes from the manifest against `46eb52c`, including the backdrop.
Asura Human adult using rank 3 fire magic went from 1,453,228 to 499,891
bytes (5 layers). Adding a spouse and Elf infant, child and teen went from
2,452,365 to 575,909 (12 layers). Layer counts stayed the same. The family
exceeds the older seven-layer design example but fits the scene plan's
20-layer and 2 MB targets.

Isolated Chrome on 5214 covered English and Thai at 360, 390 and 1440px,
five-person wrapping, keyboard motion, reduced motion, offscreen and simulated
document visibility, 8× play, pause, pending reload, ending and failed art.
No horizontal overflow or normal console errors. Across all six landscapes,
1,048 samples over 6.1 seconds showed synchronized columns for idle, walk,
celebration, magic, reading and rest. Only the intentional failed request
logged an error. Next step is manual review and merge of #80. No deployment.

# Chibi animation spec — 2026-12-12

Branch `codex/pixel-animation-spec`, [PR #79](https://github.com/ny147/1-in-mushoku-tensei/pull/79)
to main. Commit `063e20e` contains the [spec](docs/superpowers/specs/2026-12-12-chibi-animation-design.md)
and comparison art. The user selected row A, gentle idle and bouncy actions,
for the huge-headed, tiny-legged hero and family. Keep regional backgrounds.
Follow-up after `c494c3e` — use the second Mushoku Tensei pixel reference
for appearance. The [family study](docs/superpowers/specs/assets/2026-12-12-chibi-family.png)
illustrates stepped hair, rectangular eyes and charcoal outlines. Row A guides
motion only. Grid, timing details and export approach are proposals. No runtime edits.

Verified a 16px lower-body shift in Human adult idle, manifest coverage,
paths, npm scripts, links, PNG integrity and spec diff whitespace. The exact
missing-leg case remains unconfirmed. No blocker for docs. Tests, build and
browser QA deferred to implementation. No publication.

Next implementation step after manual merge and task branch setup — reproduce
the drift in a failing registration test and build the Human adult farmer
idle, walk and celebration pilot with spouse and child idle before batch export.

Usage at 11:56 Bangkok, 12 Dec — five-hour 20% remaining (reset 16:23 today),
weekly 87% remaining (reset 11:23 on 19 Dec).

# New-life setup and birth record — 2026-12-12

`codex/life-opening-ux` moves the language selector to the header and shows
five keyboard-selectable magic disciplines with first-spell previews. The
birth record highlights the character’s name under the painted greeting.
Replacing an unfinished life focuses **Keep my current life** first. The
simulation and save format are unchanged. The separate Chronicle comfort
work was outside the fetched base `9a02b46` and is not part of this change.

All 895 tests in 103 files passed. The production build passed with Vite’s
existing chunk-size advisory. Isolated Chrome on port 5212 covered English
and Thai, required selection, simulated touch, arrow keys, changing language,
confirmation and cancellation, long names, the household disclosure, reload
at birth and at a pending decision, and a manual outcome. At 390 × 844 the
full start button fit with all five previews in either language. Sampled
widths from 320 to 1700 CSS pixels had no horizontal overflow or console
errors. Physical devices and screen readers were not tested.

# Orsted’s missing wagon — 2026-12-06

`codex/orsted-missing-wagon` adds a manual follow-up in **Optional activities**
for active Orsted members who filed either ledger report and have at least 24
faction trust. The briefing reflects whether the clerk’s name stayed private.
Delivering brings the medicine to the clinic before nightfall. Tailing reveals
who diverted the wagon and leaves the clinic without its delivery that night.
Both outcomes are recorded in the bilingual Chronicle and close the case.

Isolated Chrome on port 5207 played the protected report and delivery in
English at 1440 px, and the full report and tailing in Thai at 390 px. Both
checked keyboard interaction, Watch mode, deferral, reload, layout and console.
A second English check at 390 px verified that 23 trust displays the requirement
without opening the assignment. All 894 tests in 103 files passed. The production
build passed with the existing Vite chunk-size warning.

# Millis clinic case — 2026-12-06

`codex/millis-clinic-case` adds a manual case under **Career work** for active
Priest–Healers in Millis. Learned Healing Touch grants 3 work units, supplies
cost 8 personal silver and grant 4 units, and free volunteers grant 2 units.
Each route grants one completed project toward promotion and uses the shared
annual project slot. The Chronicle records the distinct outcome in English
and Thai.

Isolated Chrome on port 5207 checked the Career work entry, spell and funds
requirements, charge, keyboard interaction, Watch mode, reload, layout and
console. Healing Touch ran at 1440 px in English, supplies at 390 px in Thai,
and volunteers at 390 px in English. The volunteer route also verified accepting
the Senior Priest–Healer promotion in the browser. All 888 tests in 102 files
passed. The production build passed with the existing Vite chunk-size warning.

# Life at a glance · 2026-12-03

[PR #72](https://github.com/ny147/1-in-mushoku-tensei/pull/72) is open
against `main` from `codex/next-feature`. The previous branch tip was an
ancestor of the fetched `origin/main` at `19bea76`. The feature is in
`0dad0ea`. Review and merge manually.

The Chronicle places Standing, Career, Marriage, and Relationships below the
name in normal play and below the decision when a choice is pending. Each row
opens and focuses its matching Character heading. Character shows up to five
recent changes using recorded promotions, standing and title changes,
marriages, and new relationships. Older saves display dated facts when those
facts exist. The save format, gameplay rules, and completed-life archive remain
the same.

All 876 tests in 100 files passed. The production build passed with the
existing Vite bundle-size warning. Isolated Chromium profiles at 1440 px and
390 px passed in English and Thai. Checks covered all four keyboard heading
targets, Back navigation, reload, row order, and exact preservation of the
pending save. The checked views had no horizontal overflow or console errors.
`git diff --check` passed. Account usage readings were unavailable through the
tools in this session.

# Flooded crossing — 2026-12-06

`codex/flooded-crossing` adds a manual Chronicle event to the ordinary random
pool from age 16, at most once per expanded life. A learned Stone Wall keeps
the bridge open. A learned Healing Touch treats the injured traveler while the
bridge closes. The upstream detour is free and requires no spell. Both spells
work regardless of current practice. The event records its distinct outcomes
in English and Thai.

Isolated Chrome on port 5207 reached the event through year advancement and
verified all three choices, Watch mode, keyboard selection, reload, layout,
and the console. Stone Wall ran at 1440 px in English, Healing Touch at
390 px in Thai, and the detour at 390 px in English. All 881 tests in 101
files passed. The production build passed with the existing Vite chunk-size
warning.

# University credit for King-tier magic — 2026-12-02

`codex/65-king-magic-university` is [PR #70](https://github.com/ny147/1-in-mushoku-tensei/pull/70),
the top of the stack for issue #65. Merge #67, #68, #69 and #70 in that order.
King-tier magic and above require one credited year at Ranoa. Leaving or
re-enrolling retains the credit. Existing characters keep ranks already earned
in each discipline, along with learned spells. Years outside Ranoa pause credit
and tuition while the character remains enrolled.

All 872 tests in 100 files passed on the complete stack. The production build
passed with the existing Vite chunk-size warning. Isolated Chrome on port 5206
passed keyboard, reload, layout and console checks in English at 1440 px and in
Thai at 390 px. Browser coverage included the birth practice, the Millis entry
and placement, and the credited King instruction and learned spell.

# Magic practice at birth — 2026-12-02

`codex/65-birth-magic-practice` follows [PR #68](https://github.com/ny147/1-in-mushoku-tensei/pull/68).
New-life setup requires an initial magic school. The birth record and current
practice use the saved choice. Switching at age eight still retains each
discipline's experience and spells.

All 861 tests in 99 files passed, including English and Thai setup flows. The
production build passed with the existing Vite chunk-size warning.

# Millis priest traineeship — 2026-12-02

`codex/65-millis-traineeship` follows [PR #67](https://github.com/ny147/1-in-mushoku-tensei/pull/67).
New Priest–Healers complete the six-unit course in Millis before entering or
accepting placement. Training and its stipend pause away from Millis. Existing
earned ranks keep their entry eligibility.

Older pending appointments use the same entry requirement. Only verified Millis
attendance counts toward the six-unit qualification. The compatibility follow-up
passed 82 focused tests across training, appointments, migration and choice feedback.

All 860 tests in 99 files passed. The production build passed with the existing
Vite chunk-size warning. After correcting the Thai placement result, all 23
focused training and choice-result tests passed. Chrome on port 5206 verified
the blocked entry, funded placement after reload, current rank and requirements
at 1440 px in English and 390 px in Thai, with keyboard use and no console errors
or horizontal overflow.

# Priest–Healer career — 2026-12-02

The first branch for [issue #65](https://github.com/ny147/1-in-mushoku-tensei/issues/65),
`codex/65-priest-healer`, combines Healer and Cleric into a three-rank career.
Existing active lives retain earned titles, recorded work and pay. The next
branches add Millis traineeship, the birth practice choice and the university
requirement for King-tier magic, in that order.

All 860 tests in 99 files passed. The production build passed with the existing
Vite chunk-size warning.

# Faction recruitment rates — 2026-12-02

`codex/faction-recruitment-40` gives each eligible faction a 20% offer chance
in a year open to random events. When both qualify, the chance of either offer
is 40%. Ordinary random events keep their 25% chance.

All 860 tests in 99 files passed with two workers. The production build passed
with the existing Vite chunk-size warning.
Isolated Chrome on port 5203 verified the K426 Orsted offer in English at 1440 px
and the K426 Hitogami offer in Thai at 390 px. Watch mode left the offers for the
player to decide. Both offers survived reload and saved keyboard acceptance.
Neither layout overflowed, and Chrome reported no browser errors.

# Choose a birth year — 2026-12-02

`codex/choose-birth-year` adds a birth-year picker to new-life setup in English
and Thai. Players can choose K397–K427 or leave **Let fate decide** selected
for the existing seeded roll. The birth record shows the year, and the game
uses it to date the chronicle and family records. The save format is unchanged.

All 858 tests in 99 files passed with two workers. The production build passed
with Vite's existing chunk-size warning. Isolated Chrome on port 5202 verified
keyboard selection, the saved birth record after reload, the dated chronicle,
and no horizontal overflow or browser errors at 1440 px in English (K427) and
390 px in Thai (K397).

# Asura birth odds — 2026-12-02

New expanded Asura lives target 20% ordinary noble, 10% royal and 70%
commoner. A separate roll adds ordinary nobles from the prior commoner outcomes.
The existing royal seeds, region and race rolls, non-Asura births and saved
origins are preserved. [Issue #62](https://github.com/ny147/1-in-mushoku-tensei/issues/62) ·
[PR #63](https://github.com/ny147/1-in-mushoku-tensei/pull/63)

The 10,000 fixed Asura seeds yielded 2,005 ordinary nobles, 987 royals and
7,008 commoners. All 851 tests in 99 files passed with two workers and a
90-second default timeout. The production build passed with the existing Vite
chunk-size warning. Isolated Chromium verified both ordinary noble and royal
birth records after keyboard creation and reload in English at 1440 px and Thai
at 390 px.

# Family-funded tutoring — 2026-12-02

`codex/family-funded-tutoring` adds **Family tutoring** to Optional activities
for expanded lives from ages 8 through 14. The offer quotes the 24-silver fee,
the family education fund balance and what remains after paying. Reading grants
4 base Knowledge. Magic grants 8 base XP in the current school. The Chronicle
records the actual gain after talents and caps. **Not now** is free, and the
offer can be reopened while eligible. One paid lesson is saved per life. Time
stays paused and Watch mode leaves the decision to the player.

Isolated Chromium checked English at 1440 px and Thai at 390 px. Both passed
keyboard navigation, Short and Full text, deferral, pending and paid save
reloads, horizontal fit and console checks.

GitHub Actions passed all 842 tests in 99 files and built the production app.
The local production build also passed with Vite’s existing chunk-size warning.
Focused local checks passed all 18 tutoring and catalogue tests. The branch is
open for manual review in [PR #60](https://github.com/ny147/1-in-mushoku-tensei/pull/60).

# University study years — 2026-12-01

Ordinary credited years now record actual progress in the Chronicle. First academic failure opens the existing study review. Students can review enrollment and withdraw under Optional activities. Existing pending study choices remain playable.

# Individual Chronicle option descriptions — 2026-12-01

Short uses reviewed bilingual wording inside decision buttons, including disabled house payments, deadlines, service obligations, and live quotes. Full restores the original terms before the player commits.

# In-game language switch — 2026-12-01

The active chronicle has a language switch under the character’s name. It saves the active life’s language and the preference for future lives. Completed archives keep their recorded language.

# Chronicle reading mode — 2026-12-01

Short now covers additional bilingual story choices, recorded outcomes, and live course and funding quotes. Full restores the original copy. Manual choice announcements use the selected reading mode.

# University guild jobs and graduation — 2026-11-30

`codex/university-guild-jobs` adds a manual **Guild jobs** activity for enrolled
students. Each safe job pays 24 silver when the next year advances. The student
pays regular living costs, keeps university funding reserved, and gains no study
credit or probation for that year. Students can book jobs in consecutive years.
Four credited study years lead to a diploma ceremony before the work decision.
Older active students with Earn a living selected resume with Read & learn.

All 824 tests in 98 files passed with two workers. The production build passed
with Vite’s existing chunk-size warning. Isolated Chromium on port 5192 verified
keyboard use, booking and graduation across reloads, the paid year, and layout
fit without console errors at 1440 px in English and 390 px in Thai.

# Repository cleanup — 2026-11-30

`codex/repo-cleanup` removes the retired Cloudflare plan and design and two
completed implementation ledgers. The original plans link to the ledgers in
Git history. The [Vercel deployment guide](docs/deployment.md) covers current
hosting. Removed 39 local and 46 GitHub Codex branches after confirming their
commits were included in `origin/main`.

# Spouse sprites in the chronicle — 2026-11-30

`codex/family-sprite-gender` gives adult and elder spouses distinct
feminine-presenting idle sprites for all six races. The chronicle selects the
art using the spouse's recorded race and age. Existing marriage records use the
new sprites on load. The simulation continues to store the same family facts.

All 821 tests in 98 files passed with two workers. The production build passed
with Vite's existing chunk-size warning. Isolated Chrome on port 5191 verified
the adult spouse at 1440px in English and the elder spouse at 390px in Thai.
Both checked the localized caption, keyboard motion toggle, save reload,
horizontal fit, and zero browser errors.

# World atlas redraw — 2026-11-30

`codex/world-atlas` shares one original SVG across the World atlas and chronicle
mini-map. The redraw follows the supplied Mushoku Tensei reference for major
landmasses, island chains, and sea passages. The atlas shows ten labels, including
Fittoa, Rikarisu, Zant Port, and Wind Port, and distinguishes the current-location
pin from the selected region. The phone picker changes regions and **View larger
map** opens a scrollable reading view. The mini-map labels the current region.
An ended life opens the atlas at its last region. Only unfinished lives show the
current-location pin.

All 816 tests passed with two workers. The production build passed with the
existing chunk-size warning. Isolated Chrome on port 5190 verified the 1440 px
English atlas and mini-map, the 390 px Thai and 320 px English phone layouts,
the six region controls, map fit, port label fit, keyboard navigation, the
picker, larger-map scrolling and focus return, and no console or page errors.

[Design decisions](docs/superpowers/specs/2026-11-30-world-atlas-design.md) ·
[Implementation plan](docs/superpowers/plans/2026-11-30-world-atlas.md)

# PR #49 conflict resolution — 2026-11-30

Merged `origin/main` at `f14c8b1` into `codex/golden-hour-chronicle`.
The merge preserves the theme and Ranoa admission checkpoint entries below.
All 811 tests passed with two workers. The production build passed with the
existing chunk-size warning. Isolated Chrome on port 5188 verified the opening
art, themed chronicle, keyboard admission shortcut, and pending decision after
reload at 1440 px in English and 390 px in Thai.

# Birth, endings, and Past Lives — 2026-11-29

On `codex/golden-hour-chronicle`, the birth record adds wheat parchment and an
ochre frame around the countryside panorama. The ending and archive preview
reuse the opening’s sunset illustration. Past Lives uses sepia ledger entries
and an illustrated empty state. The help guide uses the same paper and ink.
This continues the theme work in [PR #49](https://github.com/ny147/1-in-mushoku-tensei/pull/49).

Isolated Chrome on port 5188 verified English at 1440 px and Thai at 390 px
and 320 px. Birth-to-chronicle, the help guide, empty and mixed-language
archives, the live ending, and archived reload and keyboard return all passed.
The narrow check included a long character name. All 806 tests passed with
two workers. The production build passed with the existing chunk-size warning.

# Ranoa admission shortcut — 2026-11-29

The Beastfolk recommendation and Rikarisu fare-credit results link directly to the existing University admission decision when the activity is available. Opening it pauses playback. Enrollment and payment remain separate decisions. Both reward narratives explain which costs are covered.

# Golden-hour chronicle — 2026-11-28

On `codex/golden-hour-chronicle`, the new-life screen opens on an original
illustration of a traveler in Asura's wheat fields. The shared navigation,
paper surfaces and decision controls draw their colors from the sunset.

Isolated Chrome on port 5187 verified the English desktop at 1440 px and
Thai phone at 390 px through setup, the birth record, a pending choice after
reload and keyboard selection. Both fit horizontally and reported no
page or console errors. All 806 tests passed with two workers. The production
build passed with the existing chunk-size warning.

The follow-up extends the cover to the chronicle masthead, character passport and
illustrated world atlas. Chrome verified all three routes at 1440 px in English
and 390 px in Thai, all six region illustrations, keyboard navigation, choice
selection after reload, horizontal fit and map proportions. The full suite
again passed all 806 tests and the production build passed with the same warning.

Checkpoint at 20:56 Bangkok on November 28. The five-hour window had 7%
remaining (resets November 29 at 00:57) and the weekly window had 85%
remaining (resets December 5 at 19:57). The opening commit is `ea488ca`;
the in-game changes accompany this checkpoint on the same branch. The next
step is manual review and merge of [PR #49](https://github.com/ny147/1-in-mushoku-tensei/pull/49).

# Passage from Rikarisu — 2026-11-28

On `codex/passage-from-rikarisu`, a Migurd character age 15 or older in a Demon
Continent settlement can work a year for a caravan outfitter. The player can
take up to 48 silver or have the outfitter cover the full Ranoa fare when
enrolling. Only enrollment that uses the earned fare consumes it.
[Design](docs/superpowers/specs/2026-11-28-passage-from-rikarisu-design.md) · [Plan](docs/superpowers/plans/2026-11-28-passage-from-rikarisu.md)

Isolated Chrome on port 5174 verified fare redemption and the exact university
quote in English at 1280 px, and the 48-silver payment in Thai at 390 px.
Both checked keyboard choices, reading mode, pending and settled reloads,
horizontal fit, and the absence of page and console errors.
The default local test run hit the existing five-second career-training UI
timeout. With `VITEST_MAX_WORKERS=2`, all 806 tests in 96 files passed. The
production build passed with Vite's existing chunk-size warning.

# A Letter to Ranoa — 2026-11-28

On `codex/beastfolk-ranoa-mentor`, Beastfolk characters in the Great Forest
can study with a local teacher. A year of Read & learn and a qualifying
assessment earn a recommendation for Ranoa's full scholarship. The other
ending pays up to 12 silver for one nursery job. The existing University
admission activity handles enrollment and travel. [Implementation plan](docs/superpowers/plans/2026-11-28-beastfolk-ranoa-mentor.md)

Isolated headless Chrome on port 5174 verified the English scholarship at
1280 px and the Thai nursery job at 390 px. Both walked through the two
scenes, switched reading modes, selected by keyboard, and survived reload.
There was no horizontal overflow or page or console error.
The local full test run passed 802 tests in 95 files. The production build
passed with Vite's existing chunk-size warning.

# Seeded lifetime CI timeout — 2026-11-28

The Vercel build after PR #45 stopped when the 500-life regression exceeded its
60-second test timeout. `codex/seeded-lifetime-ci-timeout` runs seeds 0–166,
167–333, and 334–499 as three cases with independent 60-second timeouts.
Each seed still checks state validity, completion, and restored choice outcomes.

The original case passed locally in 26.39 seconds. With `CI=true`,
`npm run build:vercel` passed 799 tests in 94 files, then built the application
with the existing Vite chunk-size warning. Vercel project access was unavailable
through the connector. The user reviews and merges the fix manually.

# The Long Road Home — 2026-11-27

PR #44 implements the [approved design](docs/superpowers/specs/2026-11-27-long-road-home-design.md) and [plan](docs/superpowers/plans/2026-11-27-long-road-home.md) on `codex/long-road-home-design`. A dated Fittoa displacement unlocks the refuge and return-passage choices. The follow-up uses the route-selection year, rechecks normal travel conditions, and records the actual result. [Runner verification](https://github.com/ny147/1-in-mushoku-tensei/actions/runs/45957768909) passed English desktop (1280 px) refuge recovery and Thai phone-width (390 px) passage to Asura. Both exercised Short and Full, next-year availability, reload and horizontal fit. Account usage windows were unavailable.

# The Laplace Factor Awakens — 2026-11-27

PR #43 on `codex/laplace-factor-assessment` adds voluntary discovery from age eight and immediate carrier status on the active Character profile. Assessment records the actual manifestation and reveals its existing gameplay effects. English desktop and Thai phone-width Chrome walkthroughs passed in [run 45953838742](https://github.com/ny147/1-in-mushoku-tensei/actions/runs/45953838742). Usage windows were unavailable. The [spec](docs/superpowers/specs/2026-11-27-laplace-factor-assessment.md) and [plan](docs/superpowers/plans/2026-11-27-laplace-factor-assessment.md) describe the approved scope.

# The Dream’s Warning — 2026-11-27

The [spec](docs/superpowers/specs/2026-11-27-hitogami-dream-warning.md) and [plan](docs/superpowers/plans/2026-11-27-hitogami-dream-warning.md) describe an optional Hitogami delivery warning on `codex/hitogami-dream-warning`, based on `9700f6f`. The player’s decision persists until the ferry dispatch is recorded. Domain and rendered app tests cover both outcomes and both languages. [Runner verification](https://github.com/ny147/1-in-mushoku-tensei/actions/runs/45923659644) passed the full suite and build and exercised the mission in isolated Chrome profiles. English at 1280 px stopped the cart and Thai at 390 px allowed it through. Both reloaded, recorded the dispatch and passed horizontal-fit checks. Account usage windows were unavailable.

# Orsted’s first assignment — 2026-11-27

Branch `codex/orsted-first-assignment` starts at `9dcde2b`. The [approved spec](docs/superpowers/specs/2026-11-27-orsted-first-assignment.md) and [implementation plan](docs/superpowers/plans/2026-11-27-orsted-first-assignment.md) cover the optional ledger investigation and its two reports. Tests exercise the public simulation, save loader and bilingual app entry point. Account usage windows were unavailable in this session.

# Shared choice reading control — 2026-11-26

The approved revision places one Text length control above the decision and its result. It applies the session preference to both stages, with localized full-copy fallback for decision text and option descriptions. Branch `codex/shared-choice-reading-control` starts from `24a0a9e` for manual review.

# Pull request template — 2026-11-26

Added the GitHub pull request template and matching `AGENTS.md` guidance on
`codex/pull-request-template`. Pull request bodies describe the change, what
improves, its impact, verification, and related work. CLI and API submissions
fill in the same sections explicitly. PR titles use lowercase type prefixes
such as `feat:` and `fix:`. This is a documentation-only change;
no gameplay, save, dependency, or deployment changes.

# Choice result reading mode — 2026-11-26

The approved default is Short for each new session. The result panel offers Full to restore the original narrative and keeps the selected mode across choices. English and Thai use full copy whenever a reviewed summary is unavailable. This change is on `codex/choice-result-reading-mode` for manual review.

# Test suite cleanup — 2026-11-27

`codex/prune-redundant-tests` ([PR #45](https://github.com/ny147/1-in-mushoku-tensei/pull/45))
consolidates new-life routing coverage, removes a
short language-independence test covered by full seeded lifetimes, and trims
equivalent invalid-language inputs. Debt and service release scenarios run
once each across a mix of English and Thai saves. The career outcome still
renders in both languages from one recorded project. Application code is unchanged.

The follow-up groups malformed social records by validation rule and keeps
representative raw-save recovery checks. It checks every occupation and level
once across English and Thai career saves, pairs the two Dream Warning outcomes
with the two App languages, and relies on the storage codec suite for the
maximum-length archive round trip. The 500-lifetime and 10,000-Superd checks
still run in the full suite.

On Node 22.16.0, `npm test` passed 797 tests in 94 files in 74.73 seconds,
down from 859 tests in 95 files in 80.80 seconds before the first pass.
`npm run build` passed with the existing Vite chunk-size warning.

# Local noble-family request title — 2026-12-01

The existing `expanded.house-request` decision is titled “A Request from the Local Noble Family” in English and “คำขอจากตระกูลขุนนางท้องถิ่น” in Thai.

# House sponsorship and royal marriage — Stage 3, 2026-11-25

PR #35 is merged into `main` at `55315b9`. The
[Stage 3 implementation plan](docs/superpowers/plans/2026-11-25-house-sponsorship-and-royal-marriage.md)
was approved and implemented on `codex/house-sponsorship-plan` in
[PR #36](https://github.com/ny147/1-in-mushoku-tensei/pull/36). Local house
reserves pay eligible tuition, unused funding returns to its provider, and
annual settlement credits the oldest eligible service obligation. House
requests track deliberate refusals. Eligible dynasts can choose a political
marriage through their existing family records.

A house petition grants protection for the next eligible local annual
settlement and reopens after three years. Reigning characters defer new
royal marriage proposals until their reign ends. The current marriage
candidate must already be local. Prior succession and ancestry stay factual.

The focused implementation and App regression run passed 52 tests. The Node
22.16.0 production build passed with Vite's bundle-size warning. Isolated
Chromium on port 5174 exercised sponsored training and withdrawal, a duty
refusal and royal marriage at 1280 px in English and 390 px in Thai. Keyboard
choices and reload worked with no horizontal overflow or browser errors.
The post-review `npm test` run passed all 822 tests in 94 files.
Implementation commit `a9c5dc3` is pushed to PR #36, which the user
reviews and merges manually.

At the November 25 pre-handoff usage check in Asia/Bangkok, 8% of the
five-hour window and 61% of the weekly window remained. Reset times were
November 26 at 00:02:18 and November 28 at 19:27:19 respectively.

# Asura succession crisis — Stage 2, 2026-11-25

The [Stage 2 implementation plan](docs/superpowers/plans/2026-11-23-asura-succession.md)
was approved for implementation on the existing `codex/asura-succession-plan`
branch and [PR #35](https://github.com/ny147/1-in-mushoku-tensei/pull/35).
K424 allegiance, household protection, the seeded K425 result, defeat,
custody, permanent exile, court service and playable rule are implemented.
A reigning protagonist must remain in Asura while holding office. A life
born after accession records the year it hears the K425 news.

On Node 22.16.0, all 778 tests in 90 files passed, including 500 seeded
lifetime and restoration runs. The production build passed with Vite's
existing chunk-size warning. Isolated headless Chrome on port 5174 checked
household flight, adult surrender and a claimant's relief decision at 390
and 1280 pixels across English and Thai. Each check confirmed keyboard
choice and save restoration, with no page errors or horizontal overflow.
The user reviews and merges PR #35 manually.

# Superd birth odds, 2026-11-22

New Demon Continent protagonists roll 55% Migurd, 25% dwarf, and 20% Superd.
Letting fate choose the birthplace gives about a 1.8% overall Superd chance.
The change is on `codex/superd-birth-odds`, targeting `main` for manual review.

The 2,000-seed Demon Continent regression failed on the old odds and passed
with the new pool. `npm test` passed 751 tests in 83 files. `npm run build`
passed with Vite's existing chunk-size warning. Isolated Chromium on port 5188
verified explicit and randomly selected Demon Continent starts, plus an Asura
start, at desktop and mobile widths. The birth results survived reload. The
checked layouts had no horizontal overflow or console errors.

# Faction recruitment and allegiance, 2026-11-22

In [PR #33](https://github.com/ny147/1-in-mushoku-tensei/pull/33) on
`codex/faction-recruitment-rate`, Orsted's organization and Hitogami's
apostles each have a 17.5% chance to make an offer in an eligible random-event
year. The two offers share one roll with ordinary events, which retain a 25%
chance on that roll. The calendar windows, eligibility requirements, spacing
between random events, and manual allegiance choices still apply.

The new 2,000-roll regression failed on the previous implementation and passed
with the new rates. `npm test` passed 744 tests in 83 files. `npm run build`
passed with Vite's existing chunk-size warning. Isolated Chromium at port 5184
verified the K430 Orsted offer at 1280 px and the K427 Hitogami offer at 390 px
using seed 6. Watch mode paused for both, pending offers survived reload, and
keyboard acceptance or refusal persisted after reload. There was no horizontal
overflow or console error in either browser run.

The allegiance follow-up makes acceptance commit the life to one side.
Defection ends membership, and later recruitment is limited to the former side
after the existing pursuit period. Older lives that switched sides use the last
recorded allegiance. An old pending rival offer remains available to decline.

The full suite passed 750 tests in 83 files. The production build passed with
the existing Vite chunk-size warning. Isolated Chromium on port 5184 verified
joining and defecting through the English desktop decision panels and dismissing
a saved rival offer through the Thai mobile panel. Keyboard choices and resulting
state survived reload, with no horizontal overflow or console errors.

# Player experience improvements, 2026-11-18

Implemented all five [PR #31 proposals](https://github.com/ny147/1-in-mushoku-tensei/pull/31)
on `codex/player-experience` from `origin/main` at `2846da4`.
Implementation commit `b27a354` is in [PR #32](https://github.com/ny147/1-in-mushoku-tensei/pull/32), targeting `main`.
The [implementation plan](docs/superpowers/plans/2026-11-18-player-experience.md)
tracks birth, playback guidance, optional activities, saving and the mobile World
selector. This branch incorporates the specification and product direction.

Verification on Node 22.16.0 passed. `npm test` passed 743 tests in 83 files.
`npm run build` passed with Vite's bundle-size warning. Isolated Chromium QA
used port 5174 and checked English and Thai, birth through first choice,
keyboard focus and disclosure, normal and exceptional origins, Watch mode,
save replacement and failure recovery, and all six regions. The ordinary birth
action ended at y=770 in a 390 × 844 viewport. The Thai maximum-length birth
name fit at 320 CSS pixels. Actual 200% Chromium tab zoom yielded a 640 CSS
pixel viewport from 1280 and showed no horizontal overflow in World or the
chronicle. No browser console errors were observed in those checks.

The two untracked local settings files were stashed at the user's request
under “Local Codex and Gemini settings before PR 31 implementation.”
The user reviews and merges manually.

## Player experience review and change specification, 2026-11-18

In the follow-up Impeccable Init interview, the user confirmed that story leads
and progression details appear when relevant to a choice. The updated
[product brief](six-faced-life/PRODUCT.md) records this decision. The user left
the workflow for future landing pages and showcases open on a per-project basis.

Branch `codex/player-experience-spec` starts at `2846da4` (PR #30 merged).
The user authorized leaving the two untracked tool directories untouched.
The [change spec](docs/superpowers/specs/2026-11-18-player-experience.md)
records five proposals with acceptance cases. Independent review, source
detection and desktop/phone inspection are complete. Impeccable also saved
its local snapshot in the app's ignored critique directory. The spec contains
the shareable findings and score. Only documentation changed. The next step is human
review of the proposed birth, playback, activities, save and map changes.
Application tests and production build were outside this documentation check.
The previous real-zoom limitation is recorded below.

## App shell navigation implemented, manual zoom check pending, 2026-11-14

User approved spec/plan implementation and explicitly authorized continuing
`codex/ui-navigation-review`/PR30 while leaving updater-generated `.codex/hooks.json`
and `.gemini/settings.json` untouched/uncommitted. These remain local only.
PR30 targets main: https://github.com/ny147/1-in-mushoku-tensei/pull/30
No merge/deployment/publication authorized. User merges manually.

Implemented canonical view/life query URLs, real section/logo/breadcrumb links,
Back/Forward/reload, paused route returns, latest-life data ownership, archive
preview/list row+scroll return, storage-load deferral, safe malformed routes,
short-sidebar scrolling, fitting full title and normal-flow scrollable mobile
menu. No engine/schema/package/artwork changes. Source foundation commits:
7448ad7,17fc13a,e63d355,f4553d8. Final reviewed fix/evidence commit9d3e43e is
pushed to its own upstream. PR30 is confirmed draft, with implementation title/body.
Final fetch includes origin/main e27c2b1 (zero behind). This documentation-only
delivery followup records the final state; inspect git log -1 for its commit.

One independent whole-branch review found late font restoration could steal moved
focus and an undersized archive-return target. Both fixed in one pass with an
observed RED->GREEN regression and44px target; scoped rereview returned ready
subject to verification. Final npm test733/733 in82files PASS(88.46s), npm run build
PASS(TypeScript/Vite, existing >500kB advisory, JS837.11kB). Focused79/79 PASS.
Evidence/limits: docs/verification/shell-navigation.md. Existing plan ledger updated.

Browser:33 actual width checks EN/TH/long names320–1440 passed brand/overflow;
short sidebar Help reachable, Back/Forward/reload/brand/current life/native new
tab/menu Escape+Enter, archive row focus/scroll, direct-preview return, invalid
URLs, unreadable-save repair/retry, no-life and exact save fingerprints checked.
No warnings/errors captured. Screenshot/logs/fixture page ignored under
six-faced-life/.openai/navigation-qa/. QA localhost5174 save restored to originally
empty; prior127.0.0.1:5174 disposable Mira life only read. Player5173 and hosted
saves untouched. QA Vite stopped, viewport reset. npm's stripped port argument
briefly started Vite5173; stopped without opening it, then used direct Vite5174.

Remaining required acceptance: real200% browser zoom, including enlarged mobile
header/menu and short-sidebar keyboard reachability. Connected browser gives
viewport controls, not a verified real-zoom control; native inventory has no QA
window. Do not substitute viewport simulation for this check. PR30 stays draft
until a human runs and records it. Code is implemented; full acceptance not yet
verified. No screen-reader or native reduced-motion preference audit is claimed.

Usage observed Nov14 19:38 Bangkok:47%five-hour/82%weekly remaining; resets
Nov14 23:57:14 /Nov21 13:28:14 Bangkok. No billing/reset-credit action.

Next: on a separate QA origin/profile, set actual Chrome zoom200%, inspect title,
sidebar Help by Tab, and phone menu/header fit+scroll, reset zoom and record result
in docs/verification/shell-navigation.md and the existing plan ledger. If no defect,
mark PR30 ready. Required app checks already pass; rerun only if code changes.
Preserve current branch and local hook files. Never merge, auto-merge or publish.

Historical checkpoint:

# App shell UX specification and plan, 2026-11-14

User requested a spec and implementation plan for the review findings. This is a
documentation followup on existing `codex/ui-navigation-review`, PR30 targeting
main: https://github.com/ny147/1-in-mushoku-tensei/pull/30
Current fetched origin/main e27c2b1 is included. Existing updater-generated local
`.codex/hooks.json` and `.gemini/settings.json` remain untouched/untracked, outside
the commit. They are known prior-session tool output, not new unrelated app work.

Documents:
- docs/superpowers/specs/2026-11-14-shell-navigation-design.md
- docs/superpowers/plans/2026-11-14-shell-navigation.md

Proposed native History API/query routes, working logo/breadcrumb/main-nav links,
paused return to current life, archive-preview URLs and list focus/scroll return,
safe invalid-route/load-retry behavior, scrollable short sidebar and fitting full
brand title. Keep existing theme, simulation and saves. These are detailed author
proposals for document approval; not individually confirmed user decisions.

Plan has five unstarted tasks: route helpers; browser history/shell links; archive
return; sidebar/brand/mobile menu; full verification/docs/delivery. Native execution
is recommended for shared App state, with one independent whole-branch review.
User has not selected an execution method. Do not begin product implementation.

Independent builder check of written spec: no important unanswered questions or
contradictions. Author self-review maps every N/L/V acceptance requirement to a
task and checks interface names, test boundaries and file paths. Local Markdown
references, placeholders, staged whitespace and the complete task diff were
checked; no errors found. No application tests, build or new browser QA have been
run for this planning-only followup. The previous review evidence remains
historical, with its limits recorded in the snapshot below.

Usage observed Nov14 17:15 Bangkok:41%five-hour/91%weekly remaining; resets
Nov14 18:28:14 /Nov21 13:28:14 Bangkok. No billing/reset-credit action.

Delivery uses the existing branch/upstream and PR30; inspect git log -1 for the
spec/plan delivery commit. Next: user reviews spec/plan and chooses execution.
Before a new implementation task, resolve the two local
hook files with the user under the clean-start rule; do not delete/stash/stage
them automatically. Require manual documentation merge or explicit integration
instructions before creating an implementation branch from fresh origin/main.
User merges manually. No publication, merge or product behavior change.

Historical checkpoint:

# App shell UX review, 2026-11-14

User requested an impeccable review of sidebar overflow and navigation. Review-only
branch `codex/ui-navigation-review` starts from freshly fetched origin/main e27c2b1
(PR29 is now merged upstream). No application behavior, styles, saves, dependencies
or publishing changes. The review snapshot/backlog is:
`six-faced-life/.impeccable/critique/2026-11-14T10-07-29Z__src-app-tsx.md`.

Findings: P1 navigation has no URL/history integration and browser Back exits;
logo/breadcrumb are noninteractive. P1 fixed sidebar makes Help unreachable in a
short window. P2 tablet brand exceeds the sidebar boundary. Scoped score25/40;
two P1 issues, no P0. Proposed fixes are recommendations, not implemented decisions.

Evidence: independent bundled detector on App.tsx/LifeView.tsx returned zero
findings (exit0); browser reproduced Back -> about:blank, brand x191 beyond sidebar
x184, Help y684-725 below a545px viewport. Thai character fits at390px, menu opens
and Escape closes it; console capture returned no warnings/errors. Source and
screenshots inspected. See snapshot for exact scope/limits. No application tests
or build run for this documentation-only review. Existing Vite5174 reused; created
a disposable Thai age-zero fixture on previously empty5174. It remains there.
Player5173/hosted saves untouched; viewport override reset; no new server.
Browser API is read-only for evaluation, so no detector injection/overlays.

User approved Impeccable's update notice. `npx impeccable skills update` completed
managed user installations to4.9.0 and engine0.1.23. This review used already-read
3.5.0 instructions. Updater reported the older `~/.codex/skills/impeccable` copy is
unmanaged and remains; do not silently delete it. It also created local untracked
`.codex/hooks.json` and `.gemini/settings.json`; inspected these as hook configuration
and leave them local, excluded from the task commit. No app package files changed.

Usage observed Nov14 17:06 Bangkok:50%five-hour/92%weekly remaining; resets
Nov14 18:28:14 /Nov21 13:28:14 Bangkok. No billing/reset-credit action.

Delivery: report/checkpoint commit `c6a9718` pushed with its own branch upstream.
PR30 explicitly targets main: https://github.com/ny147/1-in-mushoku-tensei/pull/30
The documentation-only delivery followup records this link; inspect git log -1
for its commit. Full staged task diff reviewed, including new snapshot; whitespace
check passed. Final fetch verified origin/main e27c2b1 is included (zero behind).
Only the updater's two inspected local hook files remain untracked and uncommitted.
The user merges manually; do not merge/publish. Review task is complete; no UI
fix is claimed. Next implementation should address navigation, short-height
sidebar, then brand fitting, followed by desktop/mobile, keyboard, history and
isolated-save checks. This review does not authorize a broader visual redesign.

Historical checkpoint:

# Ending layout bug fix — verified for review, 2026-11-14

User requested review/fix of the ending screenshot. Task branch:
`codex/fix-retrospective-layout`, based on freshly fetched `origin/main` c0b38ab.
The full sword panel was incorrectly inside the four-column life-facts grid,
squeezing XP text and orphaning the career fact. It now follows all four facts
at full width; shared sword rows use flexible columns and safe text wrapping.
No gameplay, persistence, stored prose, dependencies or publishing changes.

Verification: npm test695/695 in80files PASS(115.00s); build PASS with existing
>500kB advisory. Canonical fixture followup9/9 PASS; ending/sword16/16 PASS.
Browser18+30 PASS EN/TH, desktop/narrow widths320–1280, keyboard disclosure/focus,
archive/reload data preservation, old/legacy endings and live shared panels.
No console/page errors or overflow. Independent scoped review: no findings.
Evidence/limits: docs/verification/ending-layout.md. QA scripts/artifacts ignored
in six-faced-life/.openai/ending-qa and checkpoints/. Existing5174 server reused;
player5173, existing Chrome profiles and hosted saves untouched.

Usage observed Nov14 15:45 Bangkok:60%five-hour/94%weekly remaining; resets
Nov14 18:28:14 /Nov21 13:28:14 Bangkok. No billing/reset action.

Delivery: implementation and evidence committed as5afd809, pushed to its own
upstream origin/codex/fix-retrospective-layout. PR29 explicitly targets main:
https://github.com/ny147/1-in-mushoku-tensei/pull/29
This documentation-only delivery followup records the PR. Inspect git log -1
for its commit. Final fetch verified origin/main c0b38ab is included; no upstream
integration was needed. Local required checks pass; remote CI may still be running.

Next: human PR29 review/manual merge after current CI. All requested fix work is
complete. Preserve the branch; do not merge automatically, enable auto-merge,
delete it or publish. For followups recheck actual Git/usage state and continue
this PR while it remains open.

Historical checkpoint:

# Standing foundations — implemented for review, 2026-11-14

Stage1 plan implemented on `codex/standing-foundations`, ready-for-review PR28 targeting main:
https://github.com/ny147/1-in-mushoku-tensei/pull/28
User explicitly approved carrying PR27 design/plan commits into this separate
branch. Base e7fa05b; main preserved. User merges manually; no publication.
Final implementation1132b5e, release tests5f8579f/211f964; documentation delivery
commit follows (inspect git log -1). Plan and evidence:
- docs/superpowers/plans/2026-11-13-standing-foundations.md
- docs/verification/standing-foundations.md

Built independent wealth/noble/royal identity, strict optional social records and
prospective migration, earned-noble funding parity, childhood household payments,
manual age15 accept/service/refuse, real housing consequences, one shared annual
education/parental repayment cap, paused creditor service with actual in-kind
support/credit and explicit exit, EN/TH actual outcomes and completed records.
Existing pending decisions/queues/RNG/reserves/legacy/archive facts preserved.
Succession/rulership and sponsorship/marriage remain later stages, not implemented.

Final verification: npm test693/693 in80files PASS(100.86s); npm run build PASS,
TypeScript/Vite, existing >500kB advisory(JS829.34kB). Browser main23+matrix31
PASS54, zero console/page/resource errors or overflow, widths1280/390/320 EN/TH.
Actual all3choices manual inWatch, Enter/focus, immediate save/reload, exit/credit,
shared repayments,12/12/10credit/zero wages, study pause, housing22/22/22/18 checked.
Final extra assertions verify displayed0salary during each credited year and
required region/support/no-exit-fee quote terms. Desktop/Thai/creditedpay screenshots
visually inspected. All browsers fresh temporary contexts on5174; QA save restored,
player5173/existing Chrome profiles/hosted saves untouched. No OS/screenreader/full
reduced-motion audit claimed; recovery/hidden-tab coverage is automated.

Whole-source review found two Important UI findings; one fixwave1132b5e resolved
pay display and preaccept contract terms (plus refusal region wording), RED→GREEN
and scoped independent rereview approved. No remaining required finding known.
Earlier40fullsuite fixture failures resolved with explicit adult compatibility
fixtures and actual dynamic bilingual catalogue tests; no assertions weakened.

Usage observed Nov14 13:39 Bangkok:78%five-hour/97%weekly remaining; resets
Nov14 18:28:14 /Nov21 13:28:14 Bangkok. No automatic billing/reset action.
Ignored QA scripts/runtime/artifacts remain .openai/standing-qa and checkpoints/;
source dependency/lockfiles/hosting metadata unchanged. Isolated Vite5174 remains
running. Prior credits interruption is historical; resumed checks above completed.

Delivery: implementation/source1132b5e and documentation1ed99cc pushed to own
upstream origin/codex/standing-foundations; local/remote HEAD matched. Final fetch
succeeded, latest origin/main e7fa05b included (zero behind). GitHub test/build/
config-validation job132364867826 passed on1ed99cc; PR28 marked ready only after
all current checks passed. This documentation-only followup records the handoff;
CI may rerun on it, with no application-code changes.

Next: human PR28 review/manual merge after current CI. All Stage1 tasks complete;
no uncommitted source work or known required finding. Preserve branch; do not
merge automatically, enable auto-merge, delete it or publish. For later followups
check actualstatus/fetch/usage and continue this PR while open. Later stages need
their own reviewed plans. Do not repeat completed implementation.

Historical checkpoint:

# Standing foundations — implementation plan for review, 2026-11-13

User linked PR #27 and requested an implementation plan. Prepared the detailed
Stage 1 plan at `docs/superpowers/plans/2026-11-13-standing-foundations.md`, plus
the Stage 2/3 delivery roadmap. This authorizes planning, not application code;
the design's explicitly proposed balance/compatibility/governance choices remain
proposals. All eight execution tasks are unstarted. No gameplay or publication.

Continue this documentation follow-up on the existing clean-start branch
`codex/standing-impact-design`, PR #27 targeting main:
https://github.com/ny147/1-in-mushoku-tensei/pull/27
Starting HEAD `6544ec4`; freshly fetched origin/main `e7fa05b`. Inspect
`git log -1 --oneline` for the plan/checkpoint delivery commit. User merges manually.

Plan covers versioned social identity, independent wealth, strict validation,
prospective active-save migration, earned nobility, childhood household costs,
age-15 accept/service/refuse choices, shared education/parental repayment budget,
real creditor work/housing consequences, EN/TH actual history, save/Watch tests,
isolated browser QA and code-stage PR delivery. Exact royal/debt frequencies,
48-silver liability, 12-silver annual service credit, bounded housing cost and
education-first repayment allocation are reviewable builder defaults, not
separately confirmed user decisions. No new Continue button. Later Stage 2 keeps
permanent no-pardon exile and the complete 20% opposition claimant/ruler route;
Stage 3 adds sponsorship/marriage after its own detailed plan and review.

Self-review mapped Stage 1 requirements to tasks and checked current source
paths/interfaces, queue bounds, annual work bonus, final-year service pay,
source-aware education reserves, parent/property facts and migration composition.
Plan header, eight unexecuted tasks, existing source paths, local document links,
key constraints and documentation whitespace checks PASS. `git diff --check`
PASS. Complete task diff reviewed, including the new plan; final fetch succeeded
and current origin/main `e7fa05b` is included (zero behind). No known planning
blocker. Application tests/build/browser QA are unnecessary for this documentation-
only change and have not been run. Browser saves remain untouched. Git delivery
uses this existing branch/PR; verify remote head matches the delivery commit.

Usage observed Nov13 21:26 Bangkok: 75% five-hour /38% weekly remaining;
resets Nov14 00:10:43 /Nov16 19:12:06 Bangkok. No billing/reset action.
Next: review the written design and Stage 1 plan/defaults, then choose execution
method. Native execution is recommended for the coupled accounting/queue work.
Before actual code, recheck usage/status/fetch and require PR27's manual merge
or explicit integration instructions, then start a clean Stage 1 branch from
fresh origin/main with its own implementation PR. Do not merge or publish.

Historical checkpoint:

# Standing consequences — design awaiting approval, 2026-11-13

User requested a design discussion using grill-me and i-have-adhd. ADHD output
preferences remain active until the user says to stop. We interviewed one decision
at a time, inspected existing behavior, and wrote the agreed staged design:
`docs/superpowers/specs/2026-11-13-standing-consequences-design.md`.
Task branch `codex/standing-impact-design`, based on fresh origin/main `e7fa05b`.
Design commit `9b5d224` is pushed in draft PR #27, explicitly targeting main:
https://github.com/ny147/1-in-mushoku-tensei/pull/27
This checkpoint commit follows it; inspect `git log -2 --oneline` for its SHA.
The user reviews/merges manually. No gameplay implementation or publication.

Confirmed: wealth and Standing are independent, including poor noble/royal births;
dynasty means Asura royal family. Earned nobles have equal rights/duties. Some poor
households have parental debt: childhood resource effects, a personal decision at
15, accept/service/refuse routes, housing/relationship consequences for refusal,
fixed affordable repayments and hardship pauses without compounding interest.
Nobles across kingdoms gain sponsorship for future service; repeated deliberate
refusals can escalate through warnings/support suspension to disclosed title loss.
Adult royals can receive optional political-marriage proposals with real costs.

Asura succession directly involves local nobles/royals: personal allegiance at
18+, household protection/escape for children. Ariel80% /opposition20%, independent
of player actions. Defeat offers surrender/prison, escape/capture risk, or lethal
resistance. Victory brings cash/recognition and lasting crown duties/privileges.
Political flight means permanent exile: **cannot return to Asura; no pardon**.
Do not restore the assistant's rejected return-with-pardon recommendation.

The initial builder check surfaced the throne-claim question. User explicitly
chose: player CAN become ruler; a dynasty claimant leads the opposition's fixed
20% route; coronation continues the same life with royal income and occasional
kingdom decisions. These replace the first draft's proposed no-player-monarch
limit. Updated Stage2 includes a complete crown path, not a cosmetic title.

Selected delivery: 1) Standing/debt, 2) succession/exile and playable ruler,
3) broader house sponsorship/royal marriage. Exact balance values, prospective
active-save migration, ancestry/office representation and detailed governance
budget/stability/loss-of-office mechanics are marked builder proposals for
full-document approval, not individually confirmed user decisions. The older
2026-10-28 succession spec now points to the newer superseding rules.

Initial independent builder check and follow-up completed; revised design found
no remaining material planning question. Inspected complete task diff, source
constraints and local references. Local-link/whitespace/confirmed-constraint checks
PASS; `git diff --check` PASS. No application code/config/dependency changes;
application tests/build/browser QA were not run or claimed. Browser saves intact.
Final fetch succeeded; branch contains latest origin/main `e7fa05b` as observed.
PR remains draft because full written design still needs user approval.

Usage observed Nov13 21:12 Bangkok:83% five-hour /40% weekly remaining; resets
Nov14 00:10:42 /Nov16 19:12:05 Bangkok. No billing/reset action.
No known design-document or remote delivery blocker. Exact next step: ask the
user to approve the written design or name a change. After approval, invoke
`superpowers:writing-plans` to prepare the Stage1 implementation plan; do not
start game code merely because staged delivery was selected. Recheck Git/fetch/
usage on resumption. Preserve this branch/PR for follow-up design work; actual
implementation stages follow their own branch/PR workflow. Do not merge/publish.

Historical checkpoint:

# Scene-edge miniature overlays — fixed for review, 2026-11-12

User reported the tiny left/right animations mismatching the current character.
Task branch `codex/fix-scene-edge-sprites` starts at freshly fetched origin/main
`eec7ced`. Implementation `16462c2` is pushed in PR #26, base main:
https://github.com/ny147/1-in-mushoku-tensei/pull/26
This checkpoint commit follows it; inspect `git log -2 --oneline` for its SHA.
The user reviews and merges manually. No merge, deployment or publication.

Root cause: `getSceneLayers` unconditionally added two regional ambient sheet
rows, a miniature generic walker and flag, independent of the protagonist.
Removed both overlays at selection and their obsolete responsive CSS positions.
The regional backdrop stays still; protagonist, clothing/rank/effects and
eligible recorded family retain their existing artwork and motion controls.
No simulation, RNG, persistence, schema, dependency or hosting changes.
Unused source art/manifest entries remain; they are no longer loaded by scenes.
README, PRODUCT and DESIGN describe the corrected presentation.

Six regression cases reproduced the unwanted overlays in all six regions (RED),
then passed with the current beastfolk adult and backdrop preserved (GREEN).
Focused renderer tests: 14/14 PASS. Full `npm test`: 493/493 in 70 files PASS,
99.86s. `npm run build`: TypeScript and Vite PASS; existing >500kB advisory.
Initial sandbox esbuild spawn EPERM resolved by rerunning with child-process
permission; no test failure suppressed. Independent review: no actionable issue.
Design detector: advisories only for unchanged scene colors/type, no new values.

Browser QA on isolated 5174: desktop1280 and phone390; Thai present family and
English solo/away-family scenes; no ambient sprites or horizontal overflow;
keyboard Enter stops scene motion with visible focus and all layers still;
reload returns idle with motion on. No warning/error console entries in checked
tab. Previous QA save restored. Player5173 and hosted browser saves untouched.
Reduced-motion/fallback coverage comes from the existing passing suite; no new
manual OS-preference check claimed. Ignored preview:
`checkpoints/scene-edge-fix-desktop.png`; existing harness in app `.openai/`.
PowerShell npm wrapper dropped the QA port flag; that server was stopped without
opening it. Correct QA command: from app, `node node_modules/vite/bin/vite.js
--host 127.0.0.1 --port 5174` (server remains available on5174).

Usage Nov12 19:15 Bangkok: 49% five-hour /43% weekly remaining; resets
Nov12 23:29:34 /Nov16 19:12:05 Bangkok. No billing/reset action.
Fresh final fetch confirms latest origin/main `eec7ced` is included. Complete
task diff/whitespace review passed. No unresolved source issue or pending code.
Next: review PR26 and merge manually after its CI checks. For follow-ups,
recheck status/fetch/usage and continue this branch and PR; do not merge or
publish automatically.

Historical checkpoint:

# Vercel test-worker timeout — fixed for review, 2026-11-12

User requested investigation, then authorized the fix. PR #24 was manually
merged into main as c34cd5c. GitHub CI passed; Vercel production build
HLKira2RTwAQJ1N2mxNqQTQo6gxT failed with all 487 tests passing followed by an
unhandled Vitest `onTaskUpdate` RPC timeout. Previous 2714a94 release stays live.
New task branch `codex/vercel-test-worker-timeout` starts at fresh origin/main
c34cd5c. Implementation b507fc9 is pushed in PR #25 targeting main:
https://github.com/ny147/1-in-mushoku-tensei/pull/25
This delivery checkpoint follows; inspect git log -2 for its SHA.
No merge, redeploy or publication was performed.

Reproduced on Vitest 3.2.7: a 65-second synchronous block leaves 2/2 assertions
passing but runner exits 1 with the exact production error (65.19s). Upgraded
only Vitest and required test-runner dependencies to pinned 4.1.12, containing
upstream fix vitest-dev/vitest#8297. Vite stays 7.3.7 through overrides.vite=$vite.
This also avoids npm10/11's edgesOut failure resolving optional Vite8/devtools
peers. No ignored errors, retries, removed tests or widened test timeouts.

Clean npm ci using Node22.16.0 / bundled npm10.9.2 PASS; audit0 vulnerabilities.
Final `npm run test:runner` PASS, 2/2 and exit0 (65.18s). The deliberate slow
fixture has a dedicated opt-in config and is absent from default discovery.
`CI=true npm run build:vercel` PASS: 487/487 in70files (94.78s), TypeScript/Vite
build PASS (2.54s), existing >500kB advisory. UI/runtime bundle hashes unchanged.
Independent review: no actionable finding. No app source, game assertions/seeds,
browser saves, hosting settings or publishing changed. Docker Linux engine was
unavailable; no constrained Linux/Vercel reproduction claimed. Actual production
build will need verification after human merge.

Evidence and exact commands: docs/verification/vitest-worker-timeout.md.
Usage Nov12 18:41 Bangkok: 71% five-hour /47% weekly remaining; resets
Nov13 00:49:34 /Nov16 19:12:05 Bangkok. No billing/reset action.
Ignored RED/GREEN/build logs remain in checkpoints/. README/deployment guide
updated. Final fetch contains origin/main c34cd5c; clean task diff/whitespace
review passed. GitHub CI starts on the PR; see its Checks for current result.
Next: human review/manual merge after CI, then verify Vercel's main build.
Keep this branch for follow-ups; do not merge, auto-merge or delete it.
Historical checkpoint:

# Family pixel scene — implemented for review, 2026-11-11

User confirmed only living family who share the protagonist's current region
should appear, then approved the written design and implementation. Task branch:
`codex/family-pixel-scene`, freshly based on `origin/main 2714a94`.
PR #24: https://github.com/ny147/1-in-mushoku-tensei/pull/24, base main.
Implementation commit `565ab7c`; this delivery checkpoint follows it (inspect
`git log -2 --oneline` for its SHA). The user merges manually. No publication.

Built recorded spouse/direct-child pixel companions using existing race/age
sprites and bilingual “Together here” names. Spouses require an active marriage
and partnership with self. Dead, separated and away people are hidden; children
are independent of marriage. Region equality is the available home proxy.
Family uses existing idle/motion/fallback rules; large households wrap. No
simulation, RNG, dependency, save-schema or storage-key changes.

Verification: 487/487 tests in 70 files PASS (89.11s); TypeScript/Vite production
build PASS with existing >500 kB bundle advisory. New selection/render/translation
regressions were observed RED then GREEN; 33 focused tests pass. Desktop 1280 and
phone 390, English/Thai, keyboard motion stop, reload idle, separated/away and
18-person family checked on isolated 5174; no clipping or horizontal overflow.
Previous QA save restored; player 5173 storage untouched. Automated tests cover
reduced motion and failed-art fallback; no manual OS-preference claim. Initial
synthetic QA fixture peak-wealth error was fixed before use; no app console error.
Independent whole-branch review: no actionable findings. Detector advisories
were existing scene colors/type and deliberate reuse of its dark motion surface,
now documented in DESIGN.md. No unresolved source defect.

Spec: docs/superpowers/specs/2026-11-11-family-pixel-scene-design.md.
Plan/ledger: docs/superpowers/plans/2026-11-11-family-pixel-scene.md.
Ignored QA harness, test log and screenshot remain under .openai/ and checkpoints/.
Usage Nov11 20:21 Bangkok: 32% five-hour /52% weekly remaining; resets
Nov12 00:34:07 /Nov16 19:12:05 Bangkok. No billing/reset action.
Fresh final fetch confirms latest origin/main 2714a94 is included.
Delivery: branch pushed with its own upstream; PR open for review. GitHub CI
started and was pending at creation; local required tests/build passed. No merge,
auto-merge or branch deletion. Next: human PR review and manual merge after CI.
For further changes recheck status/fetch/usage; continue this branch and PR.

# Career paths — implemented for review, 2026-11-11

User approved native implementation and requested continuation. Existing branch
`codex/career-paths-design`; PR23 base main:
https://github.com/ny147/1-in-mushoku-tensei/pull/23
Tasks1–7 through5127661, review fixes/delivery follow in Git history. See
`git log -3 --oneline` for final SHAs. User merges manually; no publication.

Built six career paths, F/D/B/S adventurers, professional/academic magic,
healing/cleric and martial branches, distinct work/projects, grouped training,
EN/TH reader and actual outcomes. Existing records/pay/courses/loans and pending
choices survive migration; legacy/completed lives retain their facts.

Final478/478 tests in70files (87.39s), build PASS with existing bundle advisory.
Independent review's prestige reentry defect fixed via RED→GREEN production-flow
save regressions; actual bilingual outcome defect also fixed RED→GREEN. No
unresolved Critical/Important issue. Minor deferred: repeated description/effects
copy. Full evidence/limits: docs/verification/career-paths.md. Review rulings there.

Browser EN/TH1280/390, promotion/reload, inherited rank/teacher, cleric, academic
research, part-time26-silver loan and ending/archive navigation checked on isolated
5174. No player5173 storage touched. Populated archive/storage failure/reduced-motion
coverage is automated, not manually claimed. Ignored fixtures/logs preserved.

Resume observation:88% five-hour /64% weekly remaining. No billing/reset action.
Fresh fetch confirms task contains origin/main0f791ee. Exact delivery commit follows.
Next: human PR review and manual merge after CI. Recheck actual Git/fetch/usage
before further changes; do not repeat completed implementation. Historical notes:

# Career paths implementation plan — 2026-11-10, 17:21 Bangkok

User requested an implementation plan for the agreed design. Prepared
[eight-task plan](docs/superpowers/plans/2026-11-10-career-paths.md) on the existing
clean `codex/career-paths-design` branch, starting at **3cde8da**, with fresh
`origin/main 0f791ee`. Delivery updates existing **[PR #23](https://github.com/ny147/1-in-mushoku-tensei/pull/23)**,
base main; inspect `git log -1 --oneline` for this follow-up's exact commit.

Plan covers catalogue/ledger, strict safe-point migration, appointment/pay,
career-specific annual work and manual projects, six-path decisions/grouped
training, EN/TH reading/history, seeded save regressions, browser QA and delivery.
It supplies proposed salaries/promotion gates/request thresholds/project rewards,
and explicit inherited-role mappings. Teacher-course specialization freezes its
discipline without changing existing courses or finance purpose identifiers.
These numeric/default choices are proposals for plan review, not completed rules.

Self-reviewed coverage, interfaces, current paths, engine order, validation before
migration, old queued offers, teacher ambiguity and single-pay/project limits.
Checked plan header/eight tasks/local links and documentation whitespace/full diff.
Application tests/build/browser QA were not run: only documentation changed.
The plan's checkboxes are all unexecuted. No game code, browser save or hosting
changed. No known planning/delivery blocker. User merges manually.

Usage observed Nov10 17:21 Bangkok: **85% five-hour /84% weekly remaining**;
resets Nov10 21:49:58 /Nov16 19:12:05 Bangkok. No billing/reset action.
Next: user reviews plan and numeric defaults, then chooses execution method.
Native execution with one independent whole-branch review is recommended for
the coupled ledger/domain/UI tasks. Do not implement until review; preserve
the user's chosen method. Before execution recheck Git/fetch/usage and follow
the plan's Before execution checklist. Historical design checkpoint follows.

# Career paths design — 2026-11-10, 17:04 Bangkok

User agreed to six paths: Farming/everyday work, Trade, Martial service,
Adventuring, Magic/scholarship, Healing/religious service. Mage and Professor
share a professional/academic path; healing remains separate. Adventuring uses
only **F → D → B → S**; the seven-rank proposal was rejected as too many ranks.

Written design: [six career paths](docs/superpowers/specs/2026-11-10-career-paths-design.md).
Structural direction is agreed; the written document awaits review. Annual work
representing routine requests and inherited adventurer ranks are explicitly
author proposals. Exact balance and detailed migration belong in the later plan.
No application implementation or publishing has been authorized.

Branch `codex/career-paths-design`, clean start from fetched `origin/main 0f791ee`.
Design commit **a4188d9** is pushed in **[PR #23](https://github.com/ny147/1-in-mushoku-tensei/pull/23)**,
base **main**. This checkpoint follows in a documentation commit; inspect
`git log -2 --oneline` for the final delivery SHA. User merges manually.

Checks: all design-local Markdown links resolve; source responsibilities and
full design diff reviewed; whitespace checked. Independent read-only builder
review reported "nothing important left" and no inaccurate current-behavior
statement in inspected source. Application tests/build/browser QA were not run
for this documentation-only change. No player storage or hosting was touched.
Final fetch succeeded; task contains current `origin/main 0f791ee` (zero behind).

Usage observed Nov10 17:04 Bangkok: **92% five-hour /85% weekly remaining**.
Resets: Nov10 21:49:58 /Nov16 19:12:06 Bangkok. No billing or reset action.
No unresolved delivery blocker or application changes.
Next: review the written design and its marked proposals. After written-design
approval, invoke writing-plans and produce the detailed implementation plan;
do not start game implementation from structural approval alone. Recheck actual
Git status, fetch and usage before resuming work. Historical checkpoints follow.

# Pixel head/wardrobe correction — 2026-11-09

User reported head/clothing misalignment and confirmed that interpretation.
Task branch `codex/pixel-layer-registration` starts clean from fetched
`origin/main5c3cf90` (PR21 merged). Implementation **116c181** is pushed in **[PR #22](https://github.com/ny147/1-in-mushoku-tensei/pull/22)**, base main.
Final fetch confirmed zero commits behind origin/main5c3cf90. This delivery
note follows in a documentation commit. User merges manually; no publishing authorized.

Implemented scoped head-occlusion fix: exported garments no longer paint over
faces. Authoring-only template matching protects race head silhouettes per pose;
64 existing PNGs/byte metadata re-exported, original body/source art retained.
A broad first prototype was rejected; only the reviewed template result ships.
Screenshot case Elf15/farmer/Ranoa inspected. Existing garment pose drift in
some other clips is explicitly not fixed by this head-exclusion correction.

Checks:4/4 Python registration tests (literal face test RED→GREEN),396/396 app
suite in61 files,71.65s; build PASS with existing advisory. Independent review
found no confirmed Important/Critical introduced issue. Details/remaining art
limits/minor test-hardening suggestions:
[verification](docs/verification/pixel-head-registration.md).

Usage at verification boundary:24% five-hour/88% weekly remaining. No billing/
reset action. Browser QA5174 only; tab closed/viewport reset, own server stopped
at handoff. Ignored sources/prototype/contacts retained. Next: human review of
the new task PR; do not merge automatically or claim the entire pose catalogue
has been re-registered. Inspect actual Git/fetch/usage on further resumption.

# UX/UI refinements — completed for human review, 2026-11-09 20:33 Bangkok

PR #21: https://github.com/ny147/1-in-mushoku-tensei/pull/21, base main.
Branch `codex/uxui-refinement-spec`; resumed from clean `9641fd0` with fresh fetch.
All eight plan tasks are complete. Final delivery commit follows this checkpoint;
inspect `git log -3 --oneline` for its exact SHA. The user merges manually.

Completed: condition-first character, stage-aware sword disclosures, independent
spellbook state, separate scene text/control bands, wrapping time groups,
current economic silver/เหรียญเงิน and accessible explicit-change record filters.
Resolved remaining enlarged long-name overflow through header/detail/rail reflow.
Also fixed funded-vs-loan university labels with EN/TH failing-first regressions.
Historical outcomes/readers/catalogues, domain rules, saves and RNG unchanged.

Final tests396/396 in61 files,68.08s; final TypeScript/Vite build PASS, existing
bundle-size advisory. Detector empty; whitespace checked. Independent review's
Important findings are fixed. Browser acceptance and updated design previews
completed; exact observations/limitations in
[verification](docs/verification/uxui-refinements.md). Actual native zoom/OS
reduced-motion/AT listening not claimed; CSS zoom2/media simulations labeled.
No outstanding Critical/Important issue; deferred minor: strengthen financial
history snapshot examples. No need to repeat completed implementation on resume.

Usage at final task boundary:56% five-hour/93% weekly remaining. No billing/reset
operation. Player5173 storage untouched; isolated5174 tabs closed/viewport reset,
server stopped at handoff. Ignored QA fixtures/logs retained. Next action: review
PR #21 and merge manually after CI. No automatic merge, branch deletion or
publication. Historical incomplete checkpoint follows for provenance only.

# UX/UI implementation — incomplete acceptance save point, 2026-11-06 20:12 Bangkok

User approved implementing PR #21 on the existing `codex/uxui-refinement-spec`
branch. Tasks1–7 are implemented; Task8 acceptance/documentation remains open.
Implementation/review-fix checkpoint **`2e042c5`** is pushed to PR #21.
PR draft state and base main were verified through authenticated GitHub REST.
This delivery note follows in a documentation commit. Final fetch succeeded;
branch contains current origin/main `100e395`, with zero commits behind.
PR: https://github.com/ny147/1-in-mushoku-tensei/pull/21 (base main; keep draft).
The user merges manually. No publication is authorized.

Implemented: current economic silver/เหรียญเงิน presentation with protected
historical copy; condition-first character, age-aware sword disclosures, independent
spellbook state, normal-flow scene text bands, wrapping time groups and accessible
filters with explicit-change announcements. Domain/saves/RNG unchanged.

Verification: final394/394 tests in61 files,77.01s; final build PASS with existing
bundle advisory; detector `[]`; whitespace clean. Independent review's three
Important monetary gaps reproduced and fixed. See
[verification record](docs/verification/uxui-refinements.md) for exact browser
coverage, deferred minor and remaining acceptance. **TH390 long-name character
still overflows at CSS zoom2.** The attempted passport wrap rule did not resolve
it. Do not mark ready. Next: restart isolated5174 and investigate overflowing
rectangles at the documented fixture, then finish Task8 matrix and product/design/
sidecar documentation. Do not repeat completed Tasks1–7.

Usage observed 2026-11-06 20:12 Bangkok: **6% five-hour /14% weekly remaining**;
resets Nov7 00:04 /Nov9 09:20 Bangkok. Check usage again on resumption; no credit,
reset or billing operation. Low-capacity save point taken before more work.
Player5173 storage untouched; QA browser closed/viewport reset; ignored fixture/
logs retained. Task-owned changes are committed/pushed when delivery succeeds;
inspect `git log -3 --oneline`, clean status and fetch before continuing.

# Save point — Six-Faced Life

## UX/UI review and implementation plan — prepared, 2026-11-06

The user requested review of **[PR #21](https://github.com/ny147/1-in-mushoku-tensei/pull/21)**
and an implementation plan. This is a follow-up on the clean existing
**`codex/uxui-refinement-spec`** branch; no separate PR is needed. Pre-planning
head was **`75575f7`**, with freshly fetched **`origin/main` at `100e395`**.
Review/plan commit **`11e8b1d`** is pushed to PR #21, base **main**; the PR title
and description now include the plan and review. This checkpoint delivery note
follows in its own documentation commit. The user merges manually.

Plan: `docs/superpowers/plans/2026-11-06-uxui-refinements.md`.
Spec: `docs/superpowers/specs/2026-11-06-uxui-refinements-design.md`.
Review found **no blocking findings**, confirmed by an independent read-only
review of the original PR head against its base. The plan covers monetary
formatting and isolated live copy, character/sword order and disclosure,
independent spellbook state, scene geometry, time controls, filter semantics,
and integrated acceptance/documentation/delivery in eight tasks.

**Scope:** documentation only. No application code, dependencies, browser
storage, simulation, history, hosting or publication changed. The spec status
now links the requested plan without treating it as implementation approval.
Detailed design and execution method remain for user review. Native sequential
execution with an independent whole-branch review is recommended.

**Verification:** checked existing component/i18n/domain responsibilities,
actual package scripts and source constraints. The plan specifically guards
catalogue-reconstructed history, disclosure choices across playback, explicit
filter announcements and real-browser layout checks. Application tests/build
and browser QA are future implementation requirements, not checks run for this
documentation-only follow-up. Local Markdown links, eight task cycles, actual
test command paths and documentation diff were checked; `git diff --check`
passed. Preserve the older dated evidence below.

**Next:** user reviews the design/plan and chooses an execution method. After
approval, recheck usage, clean Git status and fetch; use the plan's Before
Execution checklist. Intended code branch: `codex/uxui-refinements` from fetched
`origin/main` after the documentation is integrated, or obtain the user's
integration instruction if it remains unmerged. Do not implement automatically.

Usage observed **2026-11-06 19:43 Bangkok**: **48% five-hour /21% weekly
remaining**; resets **Nov7 00:04 /Nov9 09:20 Bangkok**. No billing/reset action.

## UX/UI refinement specification — proposed, 2026-11-06

User requested a spec to implement the preceding Impeccable review. Task branch
**`codex/uxui-refinement-spec`** starts from freshly fetched **`origin/main
100e395`**. The review remains in [PR #20](https://github.com/ny147/1-in-mushoku-tensei/pull/20);
this spec is self-contained and does not depend on merging that documentation.
Specification **`b14494e`** is pushed in **[PR #21](https://github.com/ny147/1-in-mushoku-tensei/pull/21)**,
base **main**. This delivery note follows in its own commit. The user merges
manually; no merge, auto-merge, branch deletion or publishing was performed.

Spec: `docs/superpowers/specs/2026-11-06-uxui-refinements-design.md`.
It proposes all five review priorities: condition-first character information,
stage-appropriate sword/spellbook disclosures, nonoverlapping scene text,
readable tablet time controls, canonical silver/เหรียญเงิน, and accessible
All/Memories filter state/status. The first two character changes form one
priority. These details are proposals, not confirmed implementation decisions.

**Scope:** documentation only. Existing identity, simulation, saved lives,
immutable past prose, locks, focus, playback and recovery behavior are protected.
No UI code, dependencies, save migration, implementation plan or publishing.
Minor review observations and Impeccable format/skill updates are deferred.

**Validation:** checked source responsibilities, current unlock/disclosure/focus
behavior, relative reference paths and document diff. Independent builder check
identified the shared Thai narrative catalogue boundary; the spec now explicitly
protects rendered history as well as payloads, retaining old and newly recorded
narrative wording while standardizing structured economic UI/live-only copy.
The reviewer rechecked that clarification and reported no important gaps.
Application tests/build and browser QA are specified for future implementation,
not claimed as executed for this documentation-only task.

**Next:** user reviews the proposed spec. After explicit design approval, invoke
the writing-plans workflow and create the implementation plan. Do not infer
implementation or publishing approval from the spec's existence or Git merge.
No application changes are pending.

Usage observed **2026-11-06 19:35 Bangkok**: **59% five-hour /22% weekly
remaining**; resets **Nov7 00:04 /Nov9 09:20 Bangkok**. No billing/reset action.

## Pixel life scene — implemented for human review, 2026-11-04 19:06 Bangkok

User resumed from **`ba145ad`** on existing **`codex/pixel-life-scene`**.
Implementation and acceptance are complete; final commit/push updates existing
**[PR #19](https://github.com/ny147/1-in-mushoku-tensei/pull/19)**, base **main**.
User merges manually. Do not merge, auto-merge, delete the branch or publish.
ADHD-friendly output remains enabled. Native execution selected; independent
whole-branch review already completed on Nov3, no Critical/Important code issue.

Spec: `docs/superpowers/specs/2026-11-02-pixel-life-scene-design.md`.
Plan/ledger: `docs/superpowers/plans/2026-11-02-pixel-life-scene.md`.

**Built:** visual-only scene follows actual region, race, five age stages, primary
career, focus and selected discipline's earned capped rank. Bounded reactions,
loading/failure painted fallback, EN/TH descriptions, session motion toggle,
visibility/media cleanup, chronicle replacement and still active-ending slot.
Archive previews have no live scene. Simulation/saves/RNG unchanged. Player
**127.0.0.1:5173 storage untouched**; all disposable QA used5174.

**Final Migurd correction:** the original source drifted in pose geometry, so
mechanically recentering it still left clothes behind. A new ImageGen edit of
`human-adult-draft.png`, changing hair to blue while preserving poses, is retained
as ignored `sources/body-migurd-adult-v2.png`. The exporter requires this accepted
source for child/teen/adult and shares clothing's reference geometry. Original
rejected source remains intact. A reproduced torso-leak test went RED→GREEN;
neighbor-row and raised-pose regression checks still pass. Exporter skips
unchanged images and atomically replaces changed PNGs to avoid observed Windows
write contention. No new runtime dependency or new manifest category.

**Verification after final export:**
- Full `npm.cmd test -- --maxWorkers=2`: **372/372 tests,59 files**,82.71s.
- `npm.cmd run build`: PASS, existing >500kB JS advisory (740.39kB output).
- `python scripts/test_pixel_registration.py`: **3/3**, all defects observed
  failing before their fixes. Python/Pillow is authoring-only, not a build need.
- Actual current PNG metadata/byte and full scene-enum/rank matrix are included
  in the full suite. Runtime179 PNGs **41,749,648 bytes**; conservative per-scene
  upper bound **1,720,121 bytes**, max7 layers/six potentially moving.
- Inspected all17 corrected clips at frames0/3/7 for child/farmer, teen/sword and
  adult/magic with max gear. Prior all-race/stage/career/rank/effect contacts stand.
  The previous Migurd torso leakage/neighbor-row fragments are resolved in these
  contacts. Exact new ImageGen prompt and source hash are committed with prior
  production provenance. ASSETS/product/design/readme/sidecar describe built use.

**Browser QA evidence:** Nov3 EN850/1280/1700 +TH360/850/1700, no overflow; live
ending still/archive excluded; phone pending scene hidden/stopped; Space motion
button keeps focus/time paused; all four speeds retain1s sprite timing; offscreen
suspension/reload; empty console errors. Nov4 corrected adult magic/max gear and
child North God/Thai360 rechecked; ready=true, no overflow, empty console errors.
Reduced-motion/hidden subscriptions and failed/stale loads tested automatically,
not claimed as browser OS/network-emulation checks. Current preview is paused.

**Deferred minor limitations from independent review:**
1. Allocating carried expanded legacy sword XP into a style can trigger a cosmetic
   promotion celebration despite no new rank (`model.ts`/`reactions.ts`).
2. Without IntersectionObserver, CSS pending phone visibility is resampled only
   on scroll/resize; fallback motion may remain stale (`PixelLifeScene.tsx`).
These do not change gameplay/saves. No unresolved Critical/Important code issue.
Reviewer set art/browser/docs aside to parent; parent acceptance is now complete,
with exact evidence/limits above. Do not expand scope by silently fixing minors.

**Delivery:** final task commit is after `ba145ad` in Git history /PR head. Fresh
fetch on Nov4 confirms `origin/main 53f8fb7` is contained. Final diff/index/clean
status and remote-head checks are recorded in the delivery response/PR. If user
asks to resume, inspect actual Git/usage before more work; don't repeat completed
model/renderer/artwork generation. Next action is human review of PR19.

**Preserved local environment:** isolated Vite5174, exec session40828; browser2,
tab5, paused Thai Migurd child/North God. Viewport reset; marked deliverable.
Screenshot: `.sites-workflow/pixel-life/final-migurd-preview.jpg` (ignored).
Sources/QA fixture/logs/contact sheets under `.sites-workflow/pixel-life/` must
remain. New contact: `migurd-v2-all-poses.png`. Do not delete these originals or
scratch art merely to clean a plan workspace. Port5173 save remains protected.

Usage observed **Nov4 19:06 Bangkok**: **71% five-hour /55% weekly remaining**;
resets **Nov4 19:14 /Nov9 09:20** Bangkok. No credit/reset/billing action.

## Swordsmanship styles — implemented, 2026-10-29

User requested implementation of **PR #18**. Continued clean existing
**`codex/swordsmanship-styles`**, with fresh fetch and sufficient usage.
Implementation **`19b2d57`** is pushed, following ledger `0b6c8db`, migration
`1f29fd1`, learning `671d51c`, and mentor rules `79479d9`. Existing PR:
https://github.com/ny147/1-in-mushoku-tensei/pull/18 — base **main**.

Implemented three independent retained styles, manual initial selection and
pending/queued switching locks, single-track career qualifications, selected-style
events/challenges, talent/factor learning, and nonduplicated course milestones.
Mentors in Asura/Millis/Demon Continent charge 16/32/64/128 silver for consecutive
promotions: an actual eligible elapsed training year, paid pauses and a durable,
deferable manual guaranteed trial. Aura ceiling remains. Original bilingual scenes,
service/assignment approaches, native controls and factual completed records work.
Old saves allocate unassigned XP once without RNG; pending instruction/title/career
offers retain their original context. Changing study while pending preserves the
save and offered career qualification. Ended/archived lives remain unchanged.

**Verification:** full `npm.cmd test -- --maxWorkers=2`: **345/345 tests in 53
files**, 76.10s. Fresh **`npm.cmd run build` passed**, existing >500kB advisory.
Last Thai instruction wording additionally passed 6/6 focused tests and build.
Independent review found three Important issues plus save-validation hardening;
all reproduced RED then fixed GREEN. No deferred review findings. Public
old-offer→allocation→mentorship→pause/reload→deferred trial→promotion→assignment
→immutable archive flow passes. Sandbox esbuild spawn EPERM required successful
escalated test execution. No dependencies or deployment configuration changed.

**Isolated browser 5174:** EN 1280 desktop / 360 mobile, switching/reload, pending
locks, one-time 16-silver fee, retained farmer employment, ordinary practice queued
before ready trial, Watch/manual readiness after reload, Enter completion and
`outcome-heading` focus. Thai ready-trial scene/mobile inspected; no horizontal
overflow. Player **5173 storage untouched**. Disposable fixture:
`six-faced-life/.sites-workflow/sword-qa.html`; logs also ignored there. Corrected
a disposable fixture peak-wealth value and restarted Vite after its formatter
watcher temporarily cached an empty module; no unresolved application defect.

Plan/spec and execution ledger: `docs/superpowers/plans/2026-10-29-swordsmanship-styles.md`
and matching approved spec. Product/readme/design and sidecar describe the built
feature. Historical planning handoff below is superseded. Usage around **19:48
Asia/Bangkok**: five-hour **28% remaining**, weekly **50% remaining**, resets
**Oct 29 23:39** / **Nov 4 13:44**. No billing/reset actions. Fresh final fetch
succeeded; branch contains **origin/main bdc32a0**, without merging/rebasing.

**Next:** review updated PR #18 and merge manually after CI. No gameplay work
remains; PR metadata records remote readiness/checks. Do not auto-merge, delete
the branch, or publish the game automatically.

## Swordsmanship styles — approved design and implementation plan, 2026-10-29

Task **`codex/swordsmanship-styles`** started from a clean working tree and freshly
fetched **`origin/main bdc32a0`** (PR #17 merged). Design:
`docs/superpowers/specs/2026-10-29-swordsmanship-styles-design.md`.
The user explicitly approved the concrete design on 2026-10-29 ("approve it").
Implementation plan: `docs/superpowers/plans/2026-10-29-swordsmanship-styles.md`.
**Planning only; no gameplay or save migration has been implemented.**

User confirmed: all three styles available with initial sword practice; learn
multiple but practice one at a time; events use the selected style, switching
free only between events; jobs use the strongest learned style. Self-practice
reaches Advanced. Saint+ requires a directly sought mentor, increasing upfront
fee, one training year alongside employment with sword focus, and a guaranteed
manual chronicle trial. Existing recognized schools retain progress; otherwise
the player allocates old sword XP/rank to one school once, without duplication.

The design distinguishes builder-origin proposals: per-style ledger and compatibility
queries, existing XP thresholds, regional original teachers, fees 16/32/64/128,
elapsed-time mentorship with pausing, explicit migration/pending-offer exceptions,
and style-specific service/assignment choices. The user's design approval accepts
these details; they were not separate interview answers. Frozen legacy
rules, old ended archives, magic instruction and unrelated Asura work retain
their scope. The user's i-have-adhd skill remains active: concise prompts, visible
state, one decision at a time; grill-me also requests one question at a time.

A fresh read-only design builder review reported **"nothing important left"**. Reviewed
the new design against relevant engine/events, careers/courses, XP/rank/talent,
activities, economy/history, validation/storage, product and checkpoint context.
The implementation plan has eight dependency-ordered tasks, exact file/interface
contracts, failing-test examples and commands, a shared state shape, five Review
Focus cases, verification/delivery steps and an unchecked progress ledger. Native
execution is recommended because storage, events and the new ledger are tightly
connected; no execution method has been selected by the user. Self-review checked
spec coverage, task/interface consistency and proportion; no extra plan subagent
was dispatched. Grandfathered ceilings must not be sold again; course milestone
credit cannot be duplicated by switching; elapsed time is not a birthday count.

Plan structure, source references (including intentionally new files), spec link,
unchecked implementation tasks, whitespace and documentation changes were checked.
No application tests, build or browser QA were run for this documentation-only
work. Usage observed **2026-10-29 19:17 Asia/Bangkok**: five-hour **82% remaining**, weekly **59%
remaining**. Resets: five-hour **2026-10-29 23:39**, weekly **2026-11-04 13:44**,
both Asia/Bangkok; account/reset-credit identifiers omitted.

Design commit **`9f63bcb`** is pushed on its explicit task upstream. **[Draft PR
#18](https://github.com/ny147/1-in-mushoku-tensei/pull/18)** targets **`main`** and
is attached to this chat. Final fetch succeeded; the branch contains latest
**`origin/main bdc32a0`** (zero commits behind), without merging/rebasing upstream.
The previous checkpoint commit is **`9ae2ffe`**. Approved design and reviewed
implementation plan are committed/pushed as **`7f36240`**; PR #18's title/body
now record approval and the plan handoff, while remaining draft. Next: the
user reviews that plan and chooses **native** (recommended) or **subagent-driven**
execution as required by writing-plans. Preserve the approved design; do not
restart the interview or ask for design approval again. After that choice, use
the selected execution skill and begin Task 1 on this branch. The user merges
manually. Do not implement before the execution handoff, or publish automatically.

## Natural event timing — 2026-10-28

User explicitly requested no **Continue to next decision** button: let events
arrive as time moves. Task **`codex/natural-choice-timing`** from a clean, freshly
fetched **`origin/main 585cf32`** (PR #16's design was merged; its gameplay is still
unimplemented). This task removes the two existing story-panel shortcuts and
records the same confirmed constraint in the Asura design; it does not implement
or change the proposed Asura reward/punishment numbers.

Removed continuation controls from actual-choice results and quiet-time panels,
plus their unused callback props. EN/TH guidance points to Play above when paused.
Existing toolbar controls remain. Playing still resumes naturally after a choice;
paused play stays paused. No engine, RNG, save-schema or persistence changes.

Three regressions failed first for the existing buttons, then passed: outcome
waits while paused and reaches the next event through timed playback; EN/TH quiet
panels have no shortcut. Final **304/304 tests in 45 files passed** using
`npm.cmd test -- --maxWorkers=2` (73.97s). **`npm run build` passed**, existing
>500kB advisory only. Read-only review found no blocking issues; Impeccable detector
reported no findings for the changed UI components.

Isolated **5174** QA: 1280px desktop / 360px mobile; EN protection result and TH
instruction result have no continuation button; heading focus, guidance and no
overflow verified. At 8×, ordinary Play progressed from age 25 to the age-29
research event and waited there. Choosing while playing kept Play active; paused
reload retained the choice and showed Thai quiet-time guidance with no shortcut.
Screenshot: `C:/Users/Neary/.codex/visualizations/2026/10/28/01a1825c-dba6-7f30-ad58-5e4d28d76c87/natural-choice-timing-mobile.jpg`. Player 5173
storage untouched. Application console had no warnings/errors. Usage at start:
five-hour **51% remaining**, weekly **83% remaining**.

Implementation **`e2a916a`** is pushed on its explicit task upstream. Ready-for-review
**[PR #17](https://github.com/ny147/1-in-mushoku-tensei/pull/17)** targets `main` and
is attached to this chat. Local checks pass; remote CI awaits observation. This
documentation follow-up records delivery. Next: review and merge PR #17 manually.
Preserve the Asura branching design as a separate pending implementation; use this
same branch/PR for timing follow-ups. Do not deploy, auto-merge or delete branches.

## Asura succession paths — proposed design, 2026-10-28

New task **`codex/asura-succession-paths`**, created from clean freshly fetched
**`origin/main 545bfad`** (PR #15 merged). **No gameplay changes yet.** Design:
`docs/superpowers/specs/2026-10-28-asura-succession-paths-design.md`.

User confirmed: join Ariel or oppose her; Ariel wins 80%/loses 20%; reward is noble
title plus **one-time cash**, no estate income; losers risk **imprisonment or death**.
Recommended approach and exact balances remain proposals: K424 pledge/K425 result,
adult Asura participants, remote/child news without blocking decisions; 500 silver
and noble standing for winner; loser conditional 20% execution / 50% three-year
prison / 30% escape. Leaving before the climax withdraws the commitment. Prison
has real income/study/action restrictions with retained progress and release.

Current implementation interrupts every life at both K424 and K425 and fixes
Ariel's accession. New route must preserve already-recorded old outcomes, pending
choice IDs, legacy futures and completed archives. Independent design review is
complete; migration, custody side effects, post-K425 births and noble-versus-
legendary-title distinctions are explicit builder calls in the proposal. No
additional user-only question remains beyond approval of the concrete design.
Next: get design approval, then invoke writing-plans before product implementation.
Design commit **`4dcc16f`** is pushed; **[draft PR #16](https://github.com/ny147/1-in-mushoku-tensei/pull/16)**
targets **`main`** and is attached to the chat. The branch contains current
`origin/main 545bfad`; documentation diff and whitespace checks pass. No
application tests were run for this design-only work. Usage at task start:
five-hour **61% remaining**, weekly **84% remaining**. Use this same branch for
the eventual implementation/PR; do not merge or publish automatically.

## Event effect clarity and household aid — 2026-10-28

User approved the audit update: explicit EN/TH consequences before decisions and
actual changes afterward. Branch **`codex/event-effect-clarity`** from clean,
freshly fetched **`origin/main 417e272`**. Spec/ledger:
`docs/superpowers/specs/2026-10-28-event-effect-clarity-design.md` and
`docs/superpowers/plans/2026-10-28-event-effect-clarity.md`.

Implemented pure, read-only Effects previews for structured legacy/expanded gains
and expanded domain actions: caps, known talent/fractional learning, protection,
resources, focus, instruction, careers/pay, family expenses, factions and real
risk semantics. Unassessed gains are marked base; hidden traits stay hidden.
Existing story/fees/quotes remain. Actual result feedback now includes domain
changes and precise fractions rather than rounding e.g. 3.75 to 4. IDs, RNG,
schema, playback, archive and existing lives are preserved.

Household-aid bug fixed: the +12 allowance is now included once after the
child/adult resource split, instead of only in child support. The 8-coin purchase,
existing inclusive expiry and child purse behavior remain. Shared annual-income
and challenge-odds helpers avoid presentation/accounting drift without changing
their rules. Review's stipend/promotion/work-focus-income issue was reproduced
RED then fixed GREEN. No remaining important review findings.

Final checks: **302/302 tests in 45 files passed** using
`npm.cmd test -- --maxWorkers=2` (68.35s); **`npm run build` passed**, existing
>500kB advisory only. Aid tests cover real purchase, adults/children, age 15,
expiry and save restore. Preview/outcome tests cover caps, fractional/hidden talent,
Thai, danger vs fatal odds, declines, menus, old optional state and training debt.
Impeccable detector reported pre-existing stylesheet/font/token drift; this task
does not refresh those design records or upgrade the skill.

Isolated browser QA **5174**, 1280px desktop / 360px mobile: EN community protection,
TH child choice, readable effect wrapping, no horizontal overflow, native keyboard
selection and outcome focus; paused reload retains chosen focus. Adult aid after
purchase/reload consumes 8 coins, then leaves **986** after the next year's
necessities (992 + 12 − 18), with no wages. No application console errors observed;
one invalid disposable setup fixture was corrected before these checks. Existing
player **5173 storage untouched**. Ignored fixture:
`six-faced-life/.sites-workflow/event-effects-qa.html`. Screenshot:
`C:/Users/Neary/.codex/visualizations/2026/10/28/01a1825c-dba6-7f30-ad58-5e4d28d76c87/event-effects-mobile.jpg`.

Fresh fetch succeeded; branch contains **`origin/main 417e272`**. Usage at
**19:21 Asia/Bangkok**: five-hour **67% remaining**, weekly **85% remaining**.
No billing/reset actions. Implementation commit **`9422c9a`** is pushed with its
explicit task upstream. Ready-for-review **[PR #15](https://github.com/ny147/1-in-mushoku-tensei/pull/15)**
targets **`main`** and is attached to this chat. Local checks pass. Remote CI is
pending observation; the app diagnostic connector is unavailable, so inspect the
configured GitHub repository's Actions/checks if needed. This documentation-only
follow-up records delivery on the same PR. Next step: review PR #15 and merge
manually. Use this same task branch and PR for follow-ups; do not merge, auto-merge,
delete branch or deploy automatically.

## PR #14 CI repair — 2026-10-28

User reported CI failure. Continue on **`codex/talent-learning-balance`** and
the existing **[PR #14](https://github.com/ny147/1-in-mushoku-tensei/pull/14)**;
do not create a new PR. The checkout was clean, fetch succeeded, and current
`origin/main` remains `7af7e45`. Production code remains unchanged in this repair.

Failed [CI run 40680245061](https://github.com/ny147/1-in-mushoku-tensei/actions/runs/40680245061)
at `0233ad1`: **274 passed, one Thai language test failed**. The test created a
random character through the real new-life form, then always expected a visible
choice-outcome region and +3 knowledge. The failing CI character had academic
talent (+3.75 knowledge, displayed +4) and an immediately pending historical
decision; the decision panel correctly takes priority over the outcome region.

Reproduced deterministically: ordinary seed **0** passes the old assumptions;
academic seed **17** fails the +3 assertion; K425 historical seed **5** fails
the outcome-region assertion. Tests now control the birth RNG at its crypto
boundary and verify real saved seeds/talents, exact fractional knowledge,
localized gains, outcome-or-pending-decision focus, paused controls and reload.
All three cases exercise the same real new-life/language flow. No application
behavior was weakened or bypassed. Focused `language.test.tsx` passed **12/12**.

Exact CI command passed: Node **22.16.0**, `CI=true`, `npm run build:vercel`
(unmodified default workers), **277/277 tests in 43 files**, 68.89 seconds;
TypeScript and Vite production build passed with the existing bundle warning.
Full output is ignored at `six-faced-life/.sites-workflow/ci-local-validation.log`.
This follow-up commit saves only the test and checkpoint/ledger changes. Push
this same branch and verify its new-head GitHub Actions run before final handoff;
the local test failure is fixed, remote success must still be observed.

## Talent odds and learning update — 2026-10-28

**User approved implementation:** "yes, pls update it" after agreeing to a
single categorical birth roll (20% magic, 20% academic, 20% swordsmanship,
40% none) and +25% relevant learning. ADHD response preferences remain active;
keep updates short and concrete. The earlier career-difficulty discussion is
not authorization for any additional career rebalance.

Branch **`codex/talent-learning-balance`** from clean, freshly fetched
**`origin/main 7af7e45`** (talent-display PR #13 is merged). Design and detailed
execution ledger: `docs/superpowers/specs/2026-10-28-talent-learning-design.md`
and `docs/superpowers/plans/2026-10-28-talent-learning.md`.
Task 1 commit **`a5c8602`** adds birth odds, sword flag, validation and active-only
migration. Task 2 commit **`003826f`** adds learning/display, tests and docs.
Both are pushed on this task branch with its explicit upstream.

**Implemented:** one talent maximum for new expanded births, +25% relevant
positive gains in focus/choices/course targets/existing job XP, fractional XP,
EN/TH labels and bonus disclosure after assessment. Magic/academic assessment
and scholarship rules remain; sword alone gives neither. No-talent ordinary
careers, course length/funding and legacy simulation remain unchanged.
Existing flags (including old dual talents) stay; missing sword=false migration
consumes no random state. Old archive snapshots stay unchanged. Retained birth
draw count preserves unrelated RNG alignment; no retrospective XP grants.

**Fresh checks:** 3 birth/save tests failed before implementation, then
30/30 focused tests passed. 10 learning and 2 sword-display cases failed before
their implementation, then focused tests passed. Full **275/275 tests in 43
files passed** via `npm.cmd test -- --maxWorkers=2`, 82.12 seconds.
**`npm run build` passed** with the existing >500kB bundle warning.
Fresh read-only reviewer found no blocking defects. Two nonblocking extra-test
opportunities remain: dedicated talent+pause/resume and physical-factor+sword
stacking tests; existing guards and multiplier paths were inspected.

**Isolated browser QA (5174):** English magic/academic and Thai sword assessment,
hidden-before-assessment state, ordinary result, 1280px desktop/360px mobile,
keyboard assessment/outcome focus, character navigation, saved magic/water XP
11.25, sword XP 11.25, academic study +5 knowledge, ordinary magic/water XP 9,
and paused normal-app reload retaining talent and fraction. Readable mobile
wrapping and no reported console errors. Player 5173 storage untouched.
Ignored fixture `.sites-workflow/talent-learning-qa.html` requires a reload
between scenarios; it seeds disposable port5174 data only.

Ready-for-review **[PR #14](https://github.com/ny147/1-in-mushoku-tensei/pull/14)**
targets `main` and is attached to this chat. Final fetch succeeded; the branch
contains current `origin/main 7af7e45`. Local checks pass; remote checks had not
reported at PR creation. No source work remains. Next action: review PR #14
and merge manually. Do not merge, auto-merge, delete the branch or publish
the playable game automatically.

Usage observed around **18:27 Asia/Bangkok**: five-hour **50% remaining**, reset
**Oct 28 18:44:08**; weekly **92% remaining**, reset **Nov 4 13:44:08**.
No billing or reset-credit actions were taken.

## Talent assessment display fix — 2026-10-27

User reported talent missing after taking the assessment. New task branch:
**`codex/talent-assessment-result`**, based on freshly fetched **`origin/main
8240b9d`** (PR #12 is now merged). Clean working directory confirmed at start.

Root cause: the assessment already persisted its score/assessed flag, but
ExpandedDetails omitted it and CharacterView showed a placeholder directing
players to nonexistent results. Both now display the stored score and identified
exceptional magical/academic talent in EN/TH. Unassessed potential stays hidden;
ordinary results explicitly retain the possibility of practice. Existing assessed
saves work immediately, with no schema, simulation, random-state or balance change.

Verification: four EN/TH regression cases first failed for absent results and
unassessed labels, then passed. Full **`npm.cmd test -- --maxWorkers=2` passed
258/258 tests in 41 files**, 85.61 seconds. **`npm run build` passed**, retaining
the existing >500kB bundle warning. The later test-only review improvement
separately guarding both display locations passed **10/10 focused tests**.
Read-only review found no critical/important
defects; browser verification was performed by the implementer.

Isolated browser QA reused port **5174**: English ordinary assessment (30/100),
Thai double-talent assessment (50/100) at a real 360px iframe viewport, character
navigation, readable wrapping, no visible horizontal overflow inside the mobile
game, no reported console errors, and restored result after normal app navigation.
Enter-key character navigation also restored the result and focused the page
heading. Assessment choices pause time and focus the outcome heading. Player 5173 storage
was untouched. The ignored `.sites-workflow/talent-qa.html` is disposable QA only;
reload the harness between fixtures so an old iframe cannot save over a new one.

Implementation commit **`27ac54c`** is pushed with its upstream on this task
branch. Ready-for-review **[PR #13](https://github.com/ny147/1-in-mushoku-tensei/pull/13)**
targets `main`. The final fetch succeeded and the branch contains current
`origin/main 8240b9d`. Local checks passed; remote CI was initially pending.
No source work remains. Next step: review PR #13 and merge manually.
Do not merge, enable auto-merge, delete the branch, or publish automatically.

Usage observed around **20:44 Asia/Bangkok**: five-hour **63% remaining**, reset
**Oct 28 00:50:32**; weekly **58% remaining**, reset **Nov 2 19:20:55**.
No billing or reset-credit actions were taken.

## Resumed final handoff — 2026-10-27 19:51 Asia/Bangkok

The user resumed with "continue to implement it", lifting the stop below.
The accessible-careers implementation is already complete at **`cf07048`**;
checkpoint **`69bd250`** contains all 252 passing tests/build evidence and resume
instructions. Do not reimplement completed tasks or reopen the approved design.

Resumption checks: clean `codex/accessible-career-design`, fetch/prune succeeded,
and current **`origin/main c88743a`** is contained in this branch. GitHub reports
PR #12 open, mergeable and clean, with no review comments or requested changes.
Its **Test, build, and validate deployment** check for `69bd250` passed:
https://github.com/ny147/1-in-mushoku-tensei/actions/runs/40503294826/job/122186139798.
This CI uses Node 22 and `npm run build:vercel` (complete tests plus production
build). The earlier default-worker timing failures are resolved by successful
remote CI; local bounded-worker evidence remains in the verification report.

This resumption changes documentation only, records successful CI and completes
the ready-for-review handoff on the same PR. No application rerun is needed for
unchanged code; final documentation checks and the new-head CI are checked before
marking PR #12 ready. No code implementation remains pending. After handoff the
next action is **human review and manual merge**. Do not merge, enable auto-merge,
delete the branch or deploy automatically.

Usage observed around **19:50 Asia/Bangkok**: five-hour **99% remaining**, reset
**Oct 28 00:50:32**; weekly **63% remaining**, reset **Nov 2 19:20:55**.
No billing or reset-credit actions. Source/browser verification is recorded in
`docs/verification/accessible-careers.md`; no player storage was accessed here.

## User-requested stop checkpoint — 2026-10-27 19:20 Asia/Bangkok

**Stop requested:** "prepare to stop with saving check point" after implementing
the approved accessible-careers plan. Preserve this work and stop. Do not start
new implementation or mark the PR ready as part of this checkpoint.

Branch: **`codex/accessible-career-design`**. Existing draft **PR #12**, base `main`:
https://github.com/ny147/1-in-mushoku-tensei/pull/12.
Latest implementation commit: **`cf07048`** (`feat: record training and finance
life outcomes`). This following documentation-only commit records the stop.
Task commits before it: `8025c91` state/migration, `6bdf4f2` ordinary access,
`b7a6f34` finance, `864c4aa` training, `1f40c5c` university, `94032f6` manual UI.

**Implementation complete:** ten ordinary training routes and reliable direct
entry, paid full-/part-time attendance, retained progress/qualifications/manual
placement, voluntary provider-funded education loans, refunds/affordable
repayment/death closure, academic university gates, EN/TH controls and factual
summaries. The user approved the plan and its baseline with "ok, implement it".
Existing expanded active saves migrate with no course/debt; legacy lives and
old completed snapshots remain preserved. No deployment or main integration.

**Verification actually completed:** final `npm test -- --maxWorkers=2` passed
**252/252 tests in 41 files**, 89.21 seconds. `npm run build` passed; Vite retains
its >500kB single-chunk warning. Domain/UI regressions were observed failing
before fixes. Four retimed historical fixtures needed new guard markers;
automatic lifetime QA excludes navigating the newly manual training browser.
Default-worker runs hit time/RPC limits. The unchanged 10,000-birth mortality
sample/assertions now allow 180 seconds; 500-life restoration keeps 60 seconds.
Full final engine mortality: 8,972/10,000 deaths, 7,302 with protection.

Fresh read-only code review found no Critical/Important defects and checked
2,837 legal transitions for save validity. Its one missing university-placement
reason was fixed with an EN/TH regression (RED→GREEN). No deferred code findings.
Browser QA on isolated **5174** verified EN farmer→swordsman, TH farmer→mage,
pause/modes/reload, university loan 352, scholarship without debt, academic
refusal, injury-delayed placement after recovery/story interruption, 360px/1280px,
keyboard focus, wrapping/overflow and no console errors. Automated App tests
also cover Watch/manual, hidden-tab and storage-write/recovery behavior.
See `docs/verification/accessible-careers.md` for precise coverage/limitations.

The plan's existing execution ledger records task evidence and rulings. Code,
tests, docs and design preview updates are committed; no unfinished source edits
are intended at this stop. Git diff checks passed after normalizing staged files
with the repository's existing line-ending filters. No player 5173 storage was
accessed. The ignored `.sites-workflow/education-qa.html` fixture and local QA
server on 5174 may remain available; reuse that port instead of starting 5173.

Usage observed **19:20 Asia/Bangkok**: five-hour **15% remaining** (reported reset
**Oct 27 19:48:55**), weekly **65% remaining** (reset **Nov 2 19:20:55**).
No credits, reset-credit or billing actions. The final fetch/push and PR update
are delivery housekeeping for this checkpoint; keep PR #12 draft per this stop.

**Exact resume step:** inspect `git status --short --branch`, fetch origin/prune
(OpenSSL retry if needed), recheck usage, read this section and the plan execution
ledger, then review **PR #12** and its checks with the user. Implementation and
verification are already done; do not repeat the interview or reimplement tasks.
The remaining action is final review/ready-for-review handoff when continuing.
The user merges manually; publishing remains separately authorized.

## Accessible career implementation plan — 2026-10-27 18:37 Asia/Bangkok

The user requested an implementation plan from **PR #12**, pushed to the same
PR. Continue on `codex/accessible-career-design`, whose prior delivered commit
is **`f1c0ac0`**. The working tree was clean at session start. Fetch/prune
succeeded with the OpenSSL backend after the default network attempt failed;
`origin/main` is **`c88743a`** and is contained in this task branch. GitHub API
confirmed PR #12 is open/draft, targets `main`, and has no comments/reviews.

Created `docs/superpowers/plans/2026-10-27-accessible-careers.md`: seven ordered
tasks covering validated active-save migration, ordinary direct entry, education
reserves/refunds/repayment, paid training, university loans, manual EN/TH controls,
and factual endings/full-flow verification. The plan specifies bounded schemas,
per-course skill milestones, annual attendance/income order, funding arithmetic,
withdrawal examples, exact module interfaces and future test/browser coverage.
The existing design links the plan and records the user's planning request.
**Product implementation has not started.** Proposed balance values stay proposals;
the planning request does not silently approve those values or authorize coding.

This is a documentation-only delivery. Source paths/current rules and npm scripts
were inspected. The plan was self-reviewed against the design for coverage,
task dependencies, type consistency, failure cases and proportion; an ordering
issue was corrected by defining the career catalogue before save validation.
Local document-link, task-sequence, npm-command and quote-arithmetic checks
passed. The complete staged documentation diff was inspected and
`git diff --cached --check` passed.
Application tests, build and browser QA are not needed for these documentation
changes and were not run. Player saves were not accessed. The delivery commit
and final remote verification are recorded in the Git history and handoff.

Usage observed at **18:37 Asia/Bangkok**: five-hour **91% remaining**, weekly
**77% remaining**; reported resets **Oct 27 19:48:55** and **Nov 2 19:20:55**,
respectively. No billing or reset-credit action was taken.

Exact next step after reviewing this plan: agree the proposed balance baseline
and choose native or subagent implementation, then execute **Task 1**. On
resumption inspect status/branch, fetch, check usage and read the plan ledger.
Do not repeat the design interview or implement tasks during this plan-only
delivery. Keep PR #12 for follow-ups; the user merges manually. No deployment.

## Accessible career design — 2026-10-26 21:00 Asia/Bangkok

The user reports being stuck as farmer even when not poor and explicitly asked
for `grill-me` **before planning anything**. The design interview is complete;
the requested `i-have-adhd` response style stays active until turned off. Keep
responses short with one clear next action. **No game implementation or
implementation plan has been written.**

Confirmed: all ordinary careers get accessible training routes; paid full-time
apprenticeships take 2–3 years; optional slower part-time training retains the
current job; entry requirements decrease and existing skills count; ordinary
qualified applicants and graduates get guaranteed appointments without vacancy
waiting. Loans are voluntary, interest-free and repaid only from income after
necessities, with hardship pauses. Loans cover career training **and university**;
university keeps academic readiness with clearer guidance. Mastery and prestigious
roles remain harder. See the full confirmed/proposed distinction in
`docs/superpowers/specs/2026-10-26-accessible-careers-design.md`.

Source investigation found most jobs have only a deterministic **10% vacancy
chance per world year**, versus always-available farmer/laborer. Swordsman needs
80 sword XP/cap 2; mage needs 100 discipline XP/cap 2; ordinary focus gives 9
XP/year and instruction itself requires prior XP and a fee. These are source
findings, not observations of the player's private save or current hosted build.

New clean task branch: `codex/accessible-career-design`, from freshly fetched
`origin/main` **`c88743a`** (PR #11 is merged). Ordinary fetch was sandbox-blocked
at FETCH_HEAD; the authorized escalated fetch succeeded. Only the design and this
checkpoint change. A fresh builder reviewer found **nothing important left**;
remaining internal allocation/schema/refund choices are explicitly delegated.
Design/checkpoint commit **`ae116d4`** is pushed to the task branch. Draft design
**PR #12** targets `main`: https://github.com/ny147/1-in-mushoku-tensei/pull/12.
It is attached to this chat and stays draft while the written design awaits user
review. The following documentation-only commit records delivery. User merges
manually; no deployment.

Proposed defaults, **not yet user-approved**: lower ordinary thresholds listed in
the design; 24 coins/year full-time apprentice pay, 8 coins per equivalent year
tuition; 4/6-year part-time duration; 10% positive earned-surplus repayment;
provider-paid loans including university's existing tuition/living reserve;
retained qualification during injury and manual placement acceptance. Review
these before implementation planning. Existing expanded lives need validated
no-course/no-debt migration; frozen legacy lives and completed snapshots stay intact.

Verification is documentation-only: source paths/values, the full new document,
and the staged task diff were inspected; `git diff --cached --check` passed after
removing two Markdown line-break trailing spaces. Final fetch/prune succeeded,
the branch contains current `origin/main` **`c88743a`**, the working tree was clean,
and `git diff --check origin/main...HEAD` passed. No application tests,
build, or browser QA were run or claimed; no player storage was touched.
Usage observed around **20:56 Asia/Bangkok**: five-hour **24% remaining**, reset
**Oct 27 00:20:55**; weekly **88% remaining**, reset **Nov 2 19:20:55**. No billing
or reset-credit action. This is above the below-10% checkpoint trigger.

Exact next step: have the user review the design/proposed defaults. The
brainstorming skill requires
design-document approval before invoking writing-plans to create the implementation
plan. Do not repeat the completed interview, treat proposed numbers as approved,
or begin product implementation at this checkpoint.

## Optional activities follow-up — 2026-10-26 20:15 Asia/Bangkok

User feedback: careers seemed restricted to farmer; user explicitly clarified
that players should open optional activities whenever they choose, including
Seven Great Powers challenges. **Implemented** on
`codex/career-choice-access`, created cleanly from freshly fetched `origin/main`
at **`271f718`**. PR #10 was already merged by the user; deliver this follow-up
as a new PR targeting `main`, not as commits to the closed PR.

Chronicle now has an Optional activities disclosure below yearly focus, from age
eight: careers, instruction, assessment, university, travel, meeting people and
legendary challenges. Opening pauses playback/focuses and saves the decision,
consumes no time/random draws/resources and stays manual in Watch/reload. Pending
decisions cannot be replaced. First work also links to other careers. Job rows
show vacancy status, missing qualifications and all positive fees. Qualifications,
costs and deterministic yearly vacancies remain; legendary challenges no longer
interrupt ordinary lives randomly. Existing pending challenge saves still load.

Fresh checks after final code edit: **197/197 tests across 33 files**, 64.04 sec;
**production build passed**, existing >500 kB bundle advisory only; diff check
passed. Legacy 21,168 hashes and measured childhood cohorts remain unchanged.
Isolated browser 5180: desktop menu, merchant chosen/charged 30 once and restored
at 170 coins/age 35, voluntary challenge reload/decline, Thai keyboard disclosure,
fees/vacancies and 390/320px wrapping without overflow or captured warn/error logs.
Owned server/tab stopped/closed and viewport reset; player 5173 storage untouched.
Screenshot outside Git: `C:/Users/Neary/.codex/visualizations/2026/10/26/01a177e4-3d14-7050-9342-aaa2304e4fe6/optional-activities-mobile.png`.

One fresh follow-up review found hidden affordable fees: reproduced RED→GREEN,
fixed before final suite. Two minor explanatory gaps deferred: instruction lock
reasons remain generic; university button does not explain its post-graduation
lock. No required review finding remains. See the existing follow-up plan at
`docs/superpowers/plans/2026-10-26-optional-activities.md`.

Usage observed **20:13**: five-hour **52% remaining**, reset **Oct 27 00:20:55**;
weekly **92% remaining**, reset **Nov 2 19:20:55**. No billing/reset credits changed.
Delivery confirmed: code commit **`20d819a`** is pushed to
`codex/career-choice-access`; follow-up **PR #11** is ready for review and targets
`main`: https://github.com/ny147/1-in-mushoku-tensei/pull/11. Remote head matched
that commit; this final documentation commit records the handoff. No required
implementation work remains. User reviews/merges manually; do not repeat the
implementation or planning. No deployment was performed.

## Completed implementation — PR #10, 2026-10-26 19:47 Asia/Bangkok

**Implementation and required review repairs are complete.** Continue only for
new feedback; do not repeat the implementation. Branch
`codex/life-simulation-spec`, existing PR
https://github.com/ny147/1-in-mushoku-tensei/pull/10, base `main`.
Repair checkpoint **`c741baf`** and final code/verification commit **`3f0868e`**
are pushed. The following documentation-only commit confirms delivery;
use `git log -1` for its identifier.

Final fresh checks after that last code change: **186/186 tests across 32 files**
in 62.52 seconds, **`npm run build` passed**, `git diff --check` passed.
Full-engine cohort remains 89.72% Superd childhood mortality, 73.02% with care/
protection; all 21,168 legacy hashes remain unchanged. The sole whole-branch
review's eight required findings are fixed; no declined findings or deferred
minors. Existing Vite >500 kB bundle advisory remains nonblocking.

Post-repair isolated browser checks: family and scholarship enrollment restore;
remote succession news has no military service option; Calamity widowhood closes
the marriage and restores; completed snapshot displays dismissal and named
friend/rival/enemy facts. Keyboard focus works, no overflow at 390/320px, no
captured warning/error logs in these flows. Owned 5180 Vite process stopped,
owned QA tab closed and viewport reset. Port 5173 browser saves were untouched.
Screenshot: `C:/Users/Neary/.codex/visualizations/2026/10/26/01a177e4-3d14-7050-9342-aaa2304e4fe6/expanded-reviewed-summary.png`.

Fetch/prune succeeded and HEAD contains latest `origin/main` **`9d19b9a`**;
no upstream integration was needed. Latest usage observation around **19:45**:
five-hour **74% remaining**, reset **October 27 00:20:55**; weekly **96% remaining**,
reset **November 2 19:20:55**. No credits or billing changed.

Delivery confirmed through GitHub API: PR #10 is **ready for review** (`draft:
false`), targets **`main`**, and its title/body now describe the implementation
and measured validation. Remote code head matched **`3f0868e`**. This final
documentation commit follows on the same branch. **User merges manually. No deployment.**
No remaining implementation blocker; future work is human review/feedback.

## Verified repair checkpoint — PR #10, 2026-10-26 19:42 Asia/Bangkok

Continue **`codex/life-simulation-spec`**, existing PR #10 targeting `main`.
All eight findings from the sole independent review have been repaired in the
one RED→GREEN pass. New regressions cover family compaction/count safety,
800-year family restoration, title history, impossible decisions, attainable
university progress, local historical service and attribution, disaster
widowhood, and bilingual social/career-outcome snapshots.

Fresh checks: **`npm test` 185/185 across 32 files** (67.67 seconds), and
**`npm run build` passed** TypeScript/Vite; only the existing >500 kB bundle
advisory remains. Full-engine Superd cohort remains 8,972/10,000 childhood deaths,
7,302 with protection/care, from 2,207,675 candidate births. Legacy 21,168 hashes
remain unchanged. Code and these checkpoint changes are saved together in the
commit immediately following `ea8bbe0`; use `git log -1` for its identifier.

Latest fetch/prune succeeded. Usage observed at **19:38 Asia/Bangkok**:
five-hour **84% remaining**, reset **October 27 00:20:55**; weekly **97% remaining**,
reset **November 2 19:20:55**. No billing or reset credits changed.

Next: finish affected isolated browser checks on **port 5180**, then update the
verification report and this checkpoint, fetch again, inspect the complete task
diff/status, push the same branch and update PR #10's description/readiness.
Do not dispatch a second reviewer or redo completed implementation. Owned QA
Vite process is running on 5180; stop it and close the owned QA tab afterward.
Player 5173 browser storage remains untouched. User merges manually; no deployment.

Family representation ruling: group demographic profiles by generation/carrier
while retaining birth year, ancestry, lifespan and RNG per live profile; merge
equivalent extinct profiles. Binomial sampling uses beta decomposition rather
than per-person loops. The existing one-million modeled distant-birth safety bound
is now explicitly disclosed in the UI and final snapshot if reached; it never
discards an already recorded person or changes living/dead counts.

## Resumed review repairs — PR #10

User explicitly requested continuation and save points. On **2026-10-26 around
19:21 Asia/Bangkok**, usage recheck reports **100% remaining in both windows**.
The prior 7% save-point trigger is historical; the agent did not redeem credits
or change billing. Fetch/prune succeeded; continue `codex/life-simulation-spec`
and preserve its task-owned documentation changes.

The sole independent review is complete: eight actionable findings, none declined
to judge. They are recorded in the plan ledger below. Required repair pass:
genuine family compaction/count validation; bounded title-yield history; invalid
pending-state recovery; attainable university progress (including capped skills);
local historical service/record attribution; unified family-death bookkeeping;
and complete social/career-outcome snapshots. Reproduce each with failing tests,
fix, then run the complete suite/build and affected isolated browser checks.
Do not dispatch another reviewer or repeat completed baseline work. Save/push
bounded verified milestones to the existing draft PR #10, targeting `main`.

## Required save point — capacity trigger, PR #10

**2026-10-26 19:06 Asia/Bangkok:** five-hour **7% remaining**, reset tonight
**23:06:56**; weekly **85% remaining**, reset **November 2 at 18:06:56**.
The repository's below-10% rule requires a checkpoint assessment. Do not start
substantial new repairs without capacity to verify and save them. No credits,
reset credits or billing were changed.

Task remains **incomplete**. Code through **`f453e6f`** is implemented on
`codex/life-simulation-spec`; existing PR #10 targets `main` and must stay draft.
Fresh final `npm test` passed **171/171 across 30 files** with expanded creation
enabled. TypeScript/Vite build passed after the default switch (nonblocking chunk
warning). Legacy 21,168 full-state hashes remain unchanged. Additional product,
design/sidecar/setup and verification-report documentation is saved with this
checkpoint; its commit follows the code commit.

The sole fresh whole-branch reviewer (`final_review`, reviewing
`9d19b9a..f453e6f`) identified a required family-capacity repair: named people
are never compacted; the retained-person gate disables new NPC partnerships at
44 people, and cohort admission silently refuses births at 256 records. Do not
claim this is implemented compaction or mark the PR ready on the strength of the
green suite. The reviewer was asked to finalize all collected findings when the
7% trigger was observed. Consolidated findings will be appended to the plan's
existing ledger when available. No repair pass has started.

Exact next step after capacity is available: recheck usage/status, fetch origin,
read this checkpoint and the plan's review findings, then perform the **one
RED→GREEN repair pass** required by executing-plans. Start with a failing test
that fills retained distant relatives and demonstrates that living/direct family
counts, inheritance and later-family formation survive actual compaction. Fix
other Important/Critical findings from that same review, run the affected checks
and complete `npm test`/`npm run build`, repeat only affected isolated QA, update
the same draft PR and checkpoint. Do not regenerate legacy baseline expectations,
repeat the completed interview, or request implementation approval again.

QA cleanup completed: owned port-5180 Vite process stopped, owned IAB tab closed,
temporary viewport reset. Screenshot outside Git:
`C:/Users/Neary/.codex/visualizations/2026/10/26/01a177e4-3d14-7050-9342-aaa2304e4fe6/expanded-chronicle-mobile.png`.
Ignored local fixture page remains under `six-faced-life/public/screenshots/`;
it is QA-only and not staged. Player 5173 and production saves were untouched.

## Active execution — PR #10 (2026-10-26)

**Latest checkpoint around 19:00 Asia/Bangkok:** domain and bilingual UI are now
implemented; expanded births are enabled by default. Legacy tests explicitly
request legacy rules, and all 21,168 pre-change state hashes remain identical.
Full suite **169/169 passed** before the switch; default/Thai/legacy targeted
checks **13/13 passed** afterward. Final full suite, independent whole-branch
review and final delivery remain pending. Earlier in-progress details below
record the work chronologically, not the latest release state.

Full-engine calibrated Superd cohort: 10,000 births from 2,207,675 uniformly
spaced uint32 seed attempts; 8,972 deaths before 15, protected cohort 7,302.
Persecution coefficient now 0.155. Hazard-only cohort: 9,149/6,893; matched
other-race hazards 1,478 poor versus 435 comfortable per 10,000. Long tests now
yield to avoid Vitest RPC timeout; genetics keeps all 300,000 samples with
aggregated invariant checks. Initial worker timeout and one shared-CPU 5-second
genetics timeout were diagnosed, fixed and followed by the clean full run.

New large-save lossless dictionary encoding reduces the 20-full-chronicle fixture
from 7,644,765 to 1,140,474 stored characters without losing fields/prose or
evicting archive entries. Unknown/corrupt encoding recovers without writes.
Default new-life UI, desktop/mobile/Thai flows, faction refusal/watch boundary,
scholarship and immediate study/reload have browser evidence on isolated 5180.
Player port 5173 and production were untouched. QA server/session cleanup and
review remain before handoff. The user approved updating Impeccable; its updater
reported five skills updated to v4.7.0 outside the repository.

The user approved the concrete plan with **"let implement it"**. Continue native
execution of the existing plan on `codex/life-simulation-spec`; no further plan
or spec approval is pending. The older planning gate below is historical.

Verified foundation: baseline `238c3e4` captured before code edits as 21,168
full-state SHA256 action checkpoints across 200 EN/TH lives. Legacy extraction
commit `6bb5345`; expanded origin/schema foundation `da70c70`. Existing saves
remain legacy; unknown rules recover without overwriting storage. The default
new-life route is still legacy until final release checks pass.

Domain work added after that foundation: independent expanded transaction/queue,
household economy and cause-specific mortality, talents/education funding,
per-career experience and access, fixed/local historical exposure and seeded
conflicts, optional factions and title boundaries, individual family/genetics,
and bilingual immutable death snapshots. These are **in progress**, not a claim
of complete spec acceptance. Full suite **138/138 passed** and TypeScript/Vite
build passed on October 26 around **18:30 Asia/Bangkok**; Vite reports its existing
nonblocking chunk-size warning. Hazard-only cohorts measured 88.38% Superd death
before 15 (10,000 births), 63.83% with care/protection; matched other races 14.78%
poor versus 4.35% comfortable. These are not yet full-engine/policy benchmarks.

Next: integrate actual expanded components/playback and EN/TH entry translation,
then exercise full engine/restore/bounds, run actual population cohorts and QA,
review the whole branch, and enable the expanded default only after acceptance.
Record remaining limits/decisions in the plan's existing ledger. No production
deployment, user browser save operation or merge is authorized.

Session start was clean at `6930486`; fetch succeeded with escalation. Last
usage at **18:22 Asia/Bangkok**: five-hour **85%**, weekly **98%** remaining,
resets October 26 **23:06:56** / November 2 **18:06:56** respectively. No low-usage
trigger. Same PR #10 remains draft until implementation/verification completes.

## Current implementation request — PR #10

Updated **2026-10-26, Asia/Bangkok**. The user asked to implement
[PR #10](https://github.com/ny147/1-in-mushoku-tensei/pull/10) and push to the same
PR. This approves its concrete specification as the implementation baseline and
supersedes the older planning-only restriction below. Do not repeat the design
interview or ask for spec approval again.

Existing branch **`codex/life-simulation-spec`** is the open draft PR's head;
base is `main`. Start-of-session status was clean at `238c3e4`. Fetch/prune
succeeded with sandbox escalation after the ordinary sandbox denied FETCH_HEAD
writes. The branch contains current `origin/main` at `9d19b9a`; no upstream
integration, worktree, new branch, deployment or player-storage operation occurred.
GitHub CLI is absent; authenticated GitHub REST through the existing credential
helper confirmed the PR's state/head/base without displaying credentials.

Completed this session: read spec and affected engine/types/storage/progression,
playback/translation integration and product/design context; wrote and
self-reviewed the twelve-task
[implementation plan](docs/superpowers/plans/2026-10-25-life-simulation-expansion.md).
It pins interfaces, initial balance, seeded cohorts, compatibility fixtures,
validation/queue boundaries, family compaction, immutable summaries, bilingual UI
and final release checks. Spec/README now record the implementation request.
**No application implementation has started.**

**Pending gate:** the installed `superpowers:writing-plans` skill requires review
of the completed plan and execution-method selection before implementation.
Recommend native execution because tasks share the schema and routing contracts.
This gate comes from the skill, not AGENTS.md, Git permissions, or absent approval
to push. The user already authorizes same-PR commit/push delivery.

Verification for this documentation follow-up: **37 local Markdown links**
resolve; tracked diff and new plan were reviewed; `git diff --check` passes.
Application tests/build/browser checks are unnecessary and were not run. Do not
reuse historical test counts as verification of the unimplemented expansion.

Delivery: plan/spec/checkpoint committed as **`881420d`** and pushed to
`origin codex/life-simulation-spec` with its own upstream. Existing draft PR #10
was updated in place and still explicitly targets `main`; its description
accurately states that code implementation awaits plan review. A documentation
follow-up records this delivery. Final fetch/freshness is checked before handoff.

Usage observed at session start on **2026-10-26**: five-hour **100% remaining**,
resets **October 26 at 23:06:56**; weekly **100% remaining**, resets
**November 2 at 18:06:56**, all Asia/Bangkok. At **18:11** the subsequent reading
was five-hour **96%**, weekly **99%** remaining with the same resets.
No low-usage trigger or billing/reset
action. Account identifiers and reset-credit details are intentionally omitted.

Exact next step: user reviews the linked plan and chooses native or delegated
execution. Then recheck usage/status, fetch origin, read this plan/spec, and start
Task 1 by capturing legacy fixtures from baseline `238c3e4` before changing code.
Continue the same branch/PR; preserve the player's 5173 save. Commit/push bounded
verified task steps and update this checkpoint/plan ledger. Expanded creation
stays disabled until all acceptance checks pass. The user merges manually.

## Current design save point — unequal lives and historical events

**Historical:** the implementation request above supersedes this section's
pending spec approval and planning-only restriction.

Updated 2026-10-25 **21:33 Asia/Bangkok**. Active task: create a specification and
implementation plan for the user's game-design expansion, using their explicitly
invoked `grill-me` and `i-have-adhd` skills. ADHD output rules remain active until
the user disables them. Ask one design question at a time with a recommendation;
inspect the project before asking questions the code already answers.

Branch **`codex/life-simulation-spec`** was created from clean, freshly fetched
`origin/main` at **`9d19b9a`** (PR #8 is now merged). The branch initially required
sandbox escalation to write Git metadata. No user work was discarded or stashed.
The previous calmer-decision checkpoint below is historical.

Written: [draft specification](docs/superpowers/specs/2026-10-25-life-simulation-expansion-design.md).
It records every confirmed interview decision, proposed detailed rules and
balance, compatibility boundaries, verification, sources and five implementation
phases. A fresh read-only builder review found **"nothing important left"** for
planning. This does not approve the spec or verify nonexistent implementation.

Confirmed: shared calendar and fixed major outcomes; uniformly random births
from 20 years before the Mana Calamity through 10 years afterward; original
regional conflicts; Superd as the only new race; Superd mortality target 90%
before age 15 under typical conditions, with meaningful mitigation; special-talent
scholarships; separate status/job/title tracks; Seven Great Powers positions
5–7 only; optional faction offers; latent inherited Laplace Factor discovered
during life; inheritance within each life, separate reincarnation next run;
simultaneous adult marriages where customs permit; independently developing
descendants; new rules only for new lives; and a separate versioned simulation
that preserves legacy rules.

**Pending:** user approval of the concrete spec, then the detailed implementation
plan at `docs/superpowers/plans/2026-10-25-life-simulation-expansion.md`. No plan
file exists yet. The brainstorming workflow requires spec approval before the
writing-plans stage. Proposed percentages, limits, chronology mapping and other
builder calls are explicitly distinguished from confirmed interview choices.
The user requested planning only: do not implement game code or deploy.

Source boundary: official Seven Seas volume 3/17 descriptions corroborate story
arcs. Exact K-year anchors and factor manifestations use an identified secondary
wiki/search-index reference; direct wiki retrieval returned HTTP 402. No complete
primary-text chronology/genetics audit is claimed. All demographic, mortality,
genetic and economic numbers are authored game balance or user decisions.

Documentation checks passed: 33 local Markdown links across the three task
files, no trailing whitespace, referenced npm test/build scripts, complete task
diff review (including the new spec), and `git diff --check`. A final fetch/prune
initially hit sandbox FETCH_HEAD permissions, then succeeded with escalation;
the branch contains current `origin/main` at `9d19b9a`. Final fetch/prune after PR
creation also succeeded with the same upstream base.
Application tests/build/browser QA are unnecessary and have not been run for
this task. Specification/README/checkpoint committed as **`eff5cd3`** and pushed
with its own upstream. [Draft PR #10](https://github.com/ny147/1-in-mushoku-tensei/pull/10)
explicitly targets `main` and is attached to this chat. A documentation-only
follow-up records delivery. The draft is intentional: spec approval and the
detailed plan remain pending. No remote CI pass is claimed.

GitHub CLI is absent; the existing Git credential helper authenticated GitHub
REST under sandbox escalation without displaying credentials. The initial PR
attempt was skipped because PowerShell wrapped an empty API list as one item.
Read-only inspection confirmed no PR existed; using the direct response fixed
the delivery script, and GitHub confirmed exactly this draft PR. No app code
was involved. The spec was requested in the Codex panel; opening was queued.

Usage observed **2026-10-25 21:33:00 Asia/Bangkok**: five-hour **57% remaining**,
resets **October 26 at 00:41:09**; weekly **79% remaining**, resets **November 1 at
13:17:43**. No below-10% trigger; no billing or reset-credit action.

Exact next step: **user reviews and approves the linked spec**, starting with
its four proposed-detail review items. After approval, recheck status/usage and
fetch, continue this branch, write/self-review the detailed plan, and update
PR #10. Do not repeat the completed interview or start game implementation.
The user merges manually; do not merge, enable auto-merge, delete the branch,
or deploy the game.

Updated 2026-10-25 (Asia/Bangkok). Active task: calmer decision pacing on `codex/calmer-decisions`, based on freshly fetched `origin/main` at `cc8322e` (Thai PR #7 is now merged). Earlier checkpoints below are historical; the Thai integration blocker is resolved upstream.

## Current calmer-decision save point

The user approved keeping major milestones, reducing random-event probability from 68% to 25% in an eligible year, and at least three years between random decisions. They explicitly requested implementation without further planning questions. Implementation and delivery are complete. There is no new multi-step plan or outstanding design approval.

Implemented in `six-faced-life/src/game/engine.ts`: derive random spacing from existing `life.seen` ages; ignore first-memory, fixed milestones and unknown event IDs for this gap. Major milestones keep their exact dates and neither obey nor reset random spacing. Quiet years retain normal progression and chronicle entries. No save-schema, translation, event/choice ID, pending-choice, history, archive or rendering changes; saved RNG is retained, while future events follow the newly approved balance.

Verification: new regressions failed under old behavior (a random decision at age 26 after one at 25; 71 of 100 eligible-year seeds triggered). After implementation, all **104 tests across eleven files passed** with `npm test`; **npm run build passed** TypeScript/Vite. Vite reports its nonblocking >500 kB chunk warning (JS 500.08 kB / 152.09 kB gzip). Seeded tests cover two quiet intervening years, restored state, normal quiet-year history, milestone priority, and sparse-but-reachable events at the three-year boundary. Existing 100-lifetime, pending/future-equality, progression and storage tests pass. Fresh independent code review found no Critical/Important/Minor issue; reviewer inspected engine/event/save context without rerunning executor checks.

Isolated browser QA on port 5178: resumed the pre-existing QA life at its pending memory, chose normally, advanced two quiet years with chronicle/stat changes, then Next decision stopped at the age-three reading milestone. Reload preserved the exact pending milestone and paused controls; captured console warnings/errors were empty. No UI changes require new layout checks. Player port 5173 and its storage were untouched. QA tab closed and owned Vite server stopped. Proof screenshot outside Git: `C:/Users/Neary/.codex/visualizations/2026/10/25/01a17157-5909-7d52-ba89-f044fa8b0d47/calmer-decisions-preview.png`.

Usage observation 2026-10-25 14:45:49 Asia/Bangkok: five-hour **9% remaining**, resets October 25 at 18:17:43; weekly **86% remaining**, resets November 1 at 13:17:43. Below-10% checkpoint trigger reached after required checks completed. Finish only the bounded delivery step, then reassess before new work. No billing/reset credits changed.

Delivery: implementation and verification checkpoint committed as **`a1dbbe6`**, pushed with its own upstream on `codex/calmer-decisions`. [PR #8](https://github.com/ny147/1-in-mushoku-tensei/pull/8) targets `main`, is ready for review and attached to this chat. A documentation-only follow-up records this delivery. Full task diff and `git diff --check` reviewed; final fetch/prune succeeded and the branch contains latest `origin/main` at `cc8322e`. No remote CI pass is claimed. Exact next step: user reviews and manually merges PR #8; before new work, recheck usage, status and fetch. No deployment is authorized or performed for this task.

## Previous Thai-language implementation save point (merged PR #7)

**Implementation complete; integration blocked.** The user approved full Thai coverage with language chosen only for new lives, the design/plan, native execution, and persistent save points. Use the existing [design](docs/superpowers/specs/2026-10-25-thai-language-design.md), [completed plan/ledger](docs/superpowers/plans/2026-10-25-thai-language.md), branch `codex/thai-language` and [draft PR #7](https://github.com/ny147/1-in-mushoku-tensei/pull/7), targeting `main`. Do not repeat approval questions, completed work, or create another PR.

Implemented: fixed English/Thai per new life, immediate form preview, remembered next-life preference separated from save recovery, legacy-English compatibility, full 55-event/choice and 30-spell/domain/UI/help/accessibility translations, bounded narrative snapshots, actual translated outcomes, mixed-language archives, and licensed self-hosted Thai typography. Existing personal names, pending decisions, seeds/rules and browser saves are preserved. No dependency or deployment configuration changed.

Verified milestones: persistence `cc2079f`, catalogues `9f546c8`, narrative `4f6c808`, interface `c42bc44`, fonts/docs/pre-review checkpoint `77a806c`, final review fixes **`9d86fd9`**. A final documentation-only checkpoint follows that code commit. The branch is pushed with its own upstream; only task-owned files were staged.

Fresh final verification on 2026-10-25: full **npm test passed 101/101 across eleven files** after the review's behavioral/CSS fixes. A TypeScript-only regression-fixture typing correction followed; the unchanged twelve narrative test cases passed again, and **npm run build passed TypeScript/Vite**. Final JS 499.94 kB / 152.05 kB gzip; CSS 52.40 kB / 11.04 kB gzip. Local documentation links, structured design JSON, pinned font hashes and git diff --check were verified. The 25-lifetime test alone has a bounded 30s timeout after exceeding 5s under parallel CPU load; all seeds/assertions remain. No lint/e2e or remote-CI pass is claimed.

Fresh whole-branch review of `01acad7..77a806c` found no Critical/Important issues and two Minor issues. Both were reproduced and fixed: incomplete birth parameters now fall back to canonical saved text, with missing/number/empty-background regressions; Thai excerpts inside an English archive now use LifeThaiSans, confirmed by browser computed font before/after. The reviewer did not independently inspect platform rendering; the following executor browser QA covers the actual inspected views.

Isolated port 5178 browser QA: desktop 1280px and phones 390px/320px, Thai new-life form/birth/choices, pending restore paused, real outcome/focus/reload, immediate study/reload with old-school history retained, spellbook, mobile world/help/menu Escape and keyboard Space playback. A Thai test life finished at 72 with one h1 and zero unwritten timeline labels. It reopened in Thai over an English active life, returned to English, and an English life stayed English after canceling Thai setup. Both Thai fonts available, locally tagged mixed-archive text uses the bundled face, no inspected horizontal overflow or captured app warnings/errors. Storage failure/retry covered in automated tests; no browser fault injection or exhaustive cross-browser audit claimed. Temporary viewport reset, QA tab closed, only our Vite server stopped. Player browser storage was never opened/cleared. An npm argument issue briefly started our own server on 5173 before it was stopped without browser navigation; all QA used 5178. Original hosting metadata is untouched. Screenshot is outside Git at `C:/Users/Neary/.codex/visualizations/2026/10/25/01a17157-5909-7d52-ba89-f044fa8b0d47/thai-language-preview.png`.

**Exact integration blocker:** final fetch/prune succeeded; `origin/main` is `ae9a2d1`, three upstream commits beyond the task's base `01acad7`. GitHub reports mergeable=false/dirty and no current head check runs. Non-mutating `git merge-tree --write-tree --name-only origin/main HEAD` identifies **only CONTINUE.md** as conflicted; README/PRODUCT merge automatically. Per AGENTS.md, do not automatically merge/rebase/synchronize upstream. Keep PR #7 draft. The user handles integration and merges manually; no auto-merge, deletion, or deployment.

**Exact next step:** user-authorized integration must reconcile CONTINUE.md while preserving both the production-deployment evidence on main and this completed-feature checkpoint. Rerun required checks and update the same PR after integration; only then assess readiness. No feature code remains pending, and no new design/plan approval is needed. Resume by checking usage/status and fetching origin; do not redo Tasks1–6.

Usage observed 2026-10-25 **13:59:49 Asia/Bangkok**: five-hour **21% remaining**, resets October 25 **18:17:43**; weekly **88% remaining**, resets November 1 **13:17:43**. Earlier below-10% checkpoint is historical; resumption rechecked reset windows. No credits or billing changed.
Updated 2026-10-25 (Asia/Bangkok). Vercel migration PR #5 is merged and the game is deployed at https://six-faced-life.vercel.app. Start with the production checkpoint below; earlier task checkpoints are historical.

## Current production deployment checkpoint

Live game: [six-faced-life.vercel.app](https://six-faced-life.vercel.app). Project: [ny147s-projects / six-faced-life](https://vercel.com/ny147s-projects/six-faced-life). Verified source: merged `main` commit `01acad7664173ee99e012a8c0f3bf8b3a91a2907` from manually merged PR #5. [Main GitHub CI](https://github.com/ny147/1-in-mushoku-tensei/actions/runs/40160749076) passed for this commit.

The user installed/connected the Vercel plugin, merged PR #5, and approved workspace access. The plugin still returned HTTP 403 for the `ny147s-projects` workspace after approval. The already authenticated browser provided the correct workspace and Git connection, so deployment was completed through Vercel's UI. Do not create a duplicate project, request API tokens, change accounts, or weaken protection to work around the plugin grant. If future MCP operations are needed, resolve that workspace grant separately; the live site does not depend on the plugin connection.

Project created with Root Directory `six-faced-life`, Vite preset, `npm ci`, `npm run build:vercel`, output `dist`, connected Git repository `ny147/1-in-mushoku-tensei`, and production source `main`. The first import used Vercel's default Node 24; Node was then set to 22.x to match the documented setup and the same source was rebuilt with the latest project settings and no build cache. Final production deployment [FRegNWsarqHf5qA7fVifWYgXtd5N](https://vercel.com/ny147s-projects/six-faced-life/FRegNWsarqHf5qA7fVifWYgXtd5N) is **Ready**, completed at 2026-10-25 11:21:09 Asia/Bangkok in 34 seconds. Its logs show **51/51 tests passed across seven files**, followed by successful TypeScript/Vite build and deployment. No hosting tokens, application environment variables, paid upgrades, custom domains, or additional services were configured.

Hosted verification: public stable URL returned HTTP 200 with the real app HTML; favicon, compiled JS/CSS, original WebP and two representative self-hosted TTF fonts returned HTTP 200 and their correct file types. Direct `/chronicle/deployment-check` navigation returned the SPA. The stable browser opening screen loaded its artwork without horizontal overflow or captured warnings/errors. A separate deployment hostname was used for destructive QA: fresh test life, birth record, pending decision restored after reload while paused, actual memory choice, recorded outcome restored after reload, and direct `/chronicle/hosted-check` navigation all passed with no captured warnings/errors. Stable production storage and the local player's port 5173 saves were untouched. No exhaustive mobile/assistive-technology audit, runtime-log scan through MCP, rollback, or artificial push-to-main test was performed.

Operational next step: play on the stable production hostname so browser-local progress stays on one origin. The Vercel Git connection is active; future reviewed merges to main use the repository's test-gated build, while automatic task-branch deployments remain disabled by the app config. The browser QA tab is closed and the stable production tab is left open. [Deployment guide](docs/deployment.md) contains the current hosting and rollback instructions.

Documentation delivery: branch `codex/vercel-live-checkpoint`, created clean from fetched `origin/main` at `01acad7`, records this deployment evidence only. No application or deployment configuration changed in this follow-up. Documentation checks passed: 38 local links across six files, referenced settings/source/deployment evidence and `git diff --check`. Application tests were not rerun locally for these prose-only edits; the deployed source's 51-test build and main CI evidence are recorded above. Usage observed 2026-10-25 11:24 Asia/Bangkok (04:24 UTC): five-hour 30% remaining (resets October 25 at 14:52:47), weekly 45% remaining (resets October 31 at 10:39:46), all reset times Asia/Bangkok. No low-capacity trigger. Deployment documentation committed as `8b784f8` and pushed with its own upstream; [documentation-only PR #6](https://github.com/ny147/1-in-mushoku-tensei/pull/6) targets `main` and is attached to the chat. [Linux CI run 40161797526](https://github.com/ny147/1-in-mushoku-tensei/actions/runs/40161797526) passed for that commit. A documentation-only follow-up records this delivery. Final fetch/prune succeeded and the branch contains current `origin/main` at `01acad7`. The user merges documentation PR #6 manually; do not merge, enable auto-merge, delete the branch, or reuse already merged PR #5 for new changes.

## Previous Vercel migration checkpoint (historical; PR #5 is merged)

**The import/hosted checks described as pending in this section are now completed above.** The following records the source migration and its earlier evidence.

The user requested Vercel instead of Cloudflare, asked to update all related setup and create a new PR, and confirmed PR #4 was already merged. No hosting credentials were configured. This supersedes the Cloudflare activation steps below. Use the [new design](docs/superpowers/specs/2026-10-25-vercel-deployment-design.md), [plan/ledger](docs/superpowers/plans/2026-10-25-vercel-deployment.md), and [current deployment guide](docs/deployment.md).

Branch `codex/vercel-deployment` started clean from freshly fetched `origin/main` at `21e6b06` (merge of PR #4). Implemented: Vercel native Git integration configuration in app-root `vercel.json`, Vite/npm settings, SPA rewrite, main-only automatic deployments including disabling slash-containing task branches, and `build:vercel` (`npm test && npm run build`). GitHub CI runs the same command and retains its diagnostic artifact; Vercel independently builds source and runs tests before publishing. No deployment token, project/org ID, enable variable, Vercel CLI, or Actions deployment job is required. Wrangler dependency/config/scripts and the Cloudflare deploy job are removed. Existing ignored Cloudflare state remains protected; `.vercel/` is ignored.

Fresh verification: exact `npm run build:vercel` passes all 51 tests across seven files, TypeScript and Vite. Existing dependency records are unchanged; Wrangler and 60 obsolete lockfile package paths are removed. actionlint 1.7.12, `git diff --check`, and 39 local links across nine documents pass. All seven configured top-level properties pass their corresponding official Vercel schema definitions; unused experimental function definitions were excluded because the upstream schema mixes draft-04 and newer keywords. No full upstream-schema or hosted validation is claimed. Isolated production preview on 5177 served 13 HTML/JS/CSS/favicon/WebP/font responses; browser QA verified a fresh life, decision, pause, memory choice, paused restore after reload, and a direct local fallback path, with no captured warnings/errors or opening-screen overflow. This is Vite preview, not Vercel CDN verification. Port 5173 and its browser saves remain untouched.

Remote/account boundary: GitHub `production` environment still exists, but queried secret/variable lists are empty and the new workflow does not reference it. No Vercel project has been imported or deployed. After manually merging the new PR, the user imports `ny147/1-in-mushoku-tensei` into Vercel with Root Directory `six-faced-life`, Production Branch `main`, Node.js 22.x, Vite preset and output `dist`. The app-local config supplies install/build settings. Do not ask for API tokens or repeat the retired Cloudflare setup. A Vercel integration is available but not confirmed installed/connected; code migration does not depend on it.

Independent read-only review found no Critical/Important/Minor issue. Account/project import, hosted routing/assets and rollback remain external checks; the native independent-build and automatic-branch-control boundaries are intentional and documented. Latest usage observation: 2026-10-25 10:51 Asia/Bangkok (03:51 UTC), five-hour 65% remaining (resets October 25 at 14:52:47), weekly 50% remaining (resets October 31 at 10:39:46). All reset times Asia/Bangkok. No low-capacity trigger.

Delivery: implementation committed as `ec62b42` (`ci: replace Cloudflare deployment with Vercel Git integration`) and pushed with its own upstream on `codex/vercel-deployment`. [New PR #5](https://github.com/ny147/1-in-mushoku-tensei/pull/5) targets `main` and is attached to the chat. [GitHub Linux CI run 40159739528](https://github.com/ny147/1-in-mushoku-tensei/actions/runs/40159739528) passed for that implementation commit. A documentation-only follow-up records final evidence on the same PR. Fetch/prune succeeded and the branch contains current `origin/main` at `21e6b06`.

Next: the user reviews and manually merges PR #5, then imports the Vercel project following [docs/deployment.md](docs/deployment.md). Root Directory `six-faced-life`, Vite preset, Node 22.x, Production Branch `main`, output `dist`, no environment variables required. Confirm the actual first deployment's commit/Ready status, hosted asset types, SPA navigation and save/reload before claiming a live release. If account assistance is requested, use the available Vercel integration only after connection is confirmed. No hosted release is claimed now. Do not merge automatically, enable auto-merge, delete the task branch, configure hosting tokens, or repeat the retired Cloudflare activation. Resume source work with `git status --short --branch`, `git fetch origin --prune` and the new plan ledger; update PR #5 for this task's follow-ups. Port 5177 QA server/tab are stopped/closed; player port 5173 and its saves are intact.

## Retired Cloudflare deployment

The static Cloudflare workflow passed local dry-run and GitHub CI checks before
PR #4 merged. PR #5 replaced it with Vercel on October 25. The
[Vercel deployment guide](docs/deployment.md) documents current operations. The
[original checkpoint](https://github.com/ny147/1-in-mushoku-tensei/blob/5fcb7be5a469133fde5952a4a8af719b70d2e92d/CONTINUE.md#previous-cloudflare-checkpoint-historical-pr-4-is-merged-and-hosting-superseded)
preserves the historical Cloudflare setup and verification.

## User decisions

- On 2026-10-25, the user connected Vercel, manually merged PR #5, and approved continuing deployment. The production site is now live; the browser UI completed setup because the plugin's workspace API grant still returned 403.

- On 2026-10-25, after manually merging PR #4, the user switched hosting to Vercel before configuring Cloudflare and requested a new PR. Native Vercel Git integration replaces token-driven Actions deployment; project import remains pending until the migration PR merges.

- Build a browser life simulator inspired by https://1in8b.life/en/, set in Mushoku Tensei.
- Original reincarnated protagonist with memories of a previous life.
- Design approved; implementation requested and completed.
- On October 24, the user chose more story events and deeper magic/career progression; that expansion is now implemented and verified.
- The user identified “What to do next / time controls” as the most confusing area, completed the review, then explicitly requested implementation of its fixes. The approved illustrated-chronicle identity remains the visual direction.
- The playable game stays local; Sites source uploads and deployment require a new request. On 2026-10-24 the user superseded the earlier restriction on Git delivery by adopting automatic task commits, branch pushes, and PRs targeting `main`. Follow-up commits update the task's existing open PR; the user merges manually.

## Current state

Project: `D:\Developer\mashoku bilion\six-faced-life`.
Local game: http://127.0.0.1:5173/.

Implemented: generated birth records; six regions/five races; memory-driven childhood; 55 milestone/recurring events; five magic study disciplines with 30 learnable spells; instruction-gated mastery; magic and sword training; yearly priorities; five working career ladders with experience, reputation, promotions, titles and increased income; university and linked research; adult relationships/family; travel; aging/endings; replay; versioned local saves; an archive of the last 20 completed lives; desktop/mobile chronicle, character, world, and retrospective views.

Original landscape and self-hosted fonts are in `public/assets/`. Font licenses and generation details are included. `PRODUCT.md`, `DESIGN.md`, and `.impeccable/design.json` describe the built product and visual system.

## Current UX implementation checkpoint

Task branch: `codex/ux-clarity-fixes`, created clean from freshly fetched `origin/main` at `e2bd13f`. The preceding review was delivered separately on [PR #2](https://github.com/ny147/1-in-mushoku-tensei/pull/2), latest review commit `1ff7c45`; its recommendations are now authorized for implementation. This task has its own [spec](docs/superpowers/specs/2026-10-24-ux-clarity-fixes.md) and [plan/progress ledger](docs/superpowers/plans/2026-10-24-ux-clarity-fixes.md). Implementation decisions preserve existing timed playback after a manual choice rather than adding a mandatory confirmation step.

Implemented: explicit time-state/next-action guidance and Review choices; separate Play/Pause action text; adjacent Watch mode explanation and mode-aware pending copy; actual manual-choice outcome and actual deltas in place with continuation, polite announcement and stable focus; navigation/spellbook/archive focus targets; 44px utility controls; accessible phone Help and Escape/menu state; actionable magic/career guidance; retry saving the latest in-memory data and safe retry loading of unreadable data; truthful storage wording; ended timelines without future squares; one h1 per retrospective; Latest moment labels; readable phone region selection. The original landscape now has a 554,172-byte WebP derivative, 83.2% smaller than its 3,293,374-byte PNG, with the original retained as fallback/source. Game engine, event identifiers, random consumption and save schema are unchanged.

Fresh verification on October 24: **51 tests passed across seven files**, including eight initially failing UX/recovery/keyboard cases, actual capped/risky outcomes, hidden automatic playback and immediate focus/study persistence. `npm run build` passed TypeScript and Vite (JS 353.95 kB / 112.86 kB gzip; CSS 51.16 kB / 10.78 kB gzip). Independent code review found no Important/Critical issue; its minor archive save-message concern was corrected to refer to latest progress. A keyboard regression test reproduced Space starting playback from a spell disclosure; the interactive-element guard now prevents it, and a fresh browser page confirmed it.

Browser QA used only isolated port 5176: desktop 1280px, phones 390×844 and 320×800; pending-choice navigation, actual outcomes, mobile help, full spellbook, 44px playback controls, Escape focus, automatic choice/playback, pause/reload, failed writes/repeated retry/recovery and persisted choice after real app reload, failed reads/retry, a 114-year ending/archive reopen, one h1, completed timeline and region selection. No horizontal overflow or captured console warnings/errors on inspected paths. WebP currentSrc and visual fidelity checked. Port 5173 and existing 5174/5175 browser saves were untouched. QA fixture source files were removed, preview stopped, tab closed and viewport reset. Ignored evidence: `six-faced-life/screenshots/ux-clarity-desktop.png` and `ux-outcome-mobile.png`. Full assistive-technology sessions, actual 200% zoom and exhaustive pixel/network/event audits were not claimed.

Usage observed 2026-10-24 at 21:41:52 Asia/Bangkok: five-hour **52% remaining** (resets October 25 at 02:06:33), weekly **62% remaining** (resets October 31 at 10:39:46). Neither window triggers the low-capacity save point. Delivery: implementation committed as `91b52b3` (`fix: clarify choices playback and save recovery`), pushed with its own upstream on `codex/ux-clarity-fixes`, and [PR #3](https://github.com/ny147/1-in-mushoku-tensei/pull/3) is open against `main`. This follow-up records delivery on the same PR. Documentation links/design JSON and all 11 retained previews were checked; full source/asset/task diff, untracked additions, staged diff and `git diff --check` reviewed. Engine/event/save-schema and dependency files were confirmed unchanged. Fetch/prune succeeded and the branch contains current `origin/main` at `e2bd13f`. No outstanding implementation blocker remains. Next step: review PR #3 and merge manually; resume inspection with `git status --short --branch` and `git log -2 --oneline`. Do not publish, merge automatically, enable auto-merge or delete the branch.

## Previous documentation checkpoint (historical; PR #1 is merged)

The workspace is now a Git repository; the earlier no-Git note described initial development only. On 2026-10-24, the documentation task began with a clean working tree on `main`. `git fetch origin` succeeded, and `codex/update-project-docs` was created from freshly fetched `origin/main` at `19364d8` (`docs: add project-specific agent instructions`). The user then authorized adopting the poker-game repository's workflow rules, adapted to this game's stack and `main` base. This continues the same documentation task and preserves its changes. Commit/push/PR delivery is now authorized; the user merges manually.

The refresh adds a root README and updates the app README, DESIGN.md, PRODUCT.md, AGENTS.md, this checkpoint, and historical-document status notes. AGENTS.md now requires a PR per task, fetch/prune on resumed sessions, usage checks, and a save-point assessment below 10% remaining. This project uses CONTINUE.md and active progress ledgers instead of introducing poker-specific checkpoint files. Application code, design tokens, dependencies, and browser storage are unchanged. Final documentation checks passed across 11 Markdown files and 45 local links/anchors, documented npm scripts, 11 structured design previews, and nine palette tokens against CSS. `git diff --check` passed. Application tests and browser QA were not rerun for these documentation-only edits.

Latest usage observation: 2026-10-24 12:43 Asia/Bangkok (05:43 UTC), five-hour window 39% remaining (resets October 24 at 15:39:46) and weekly window 90% remaining (resets October 31 at 10:39:46), all times Asia/Bangkok. No low-capacity save-point trigger.

Delivery: task changes are committed as `a6f6142` (`docs: adopt task PR workflow and refresh project guides`) and pushed on `codex/update-project-docs`. [PR #1](https://github.com/ny147/1-in-mushoku-tensei/pull/1) is open against `main`; the checkpoint follow-up commit records this delivery on the same PR. The final fetch/prune succeeded, and the branch contains the latest `origin/main` at `19364d8`. No outstanding implementation work or delivery blocker remains. Next step: the user reviews PR #1 and merges manually. Do not merge, enable auto-merge, or delete the branch. To inspect locally, run `git status --short --branch` and `git log -2 --oneline` from the repository root. Future changes for this task update PR #1; new tasks follow the clean-start rules.

Before resuming, inspect the actual Git state and follow `AGENTS.md`. Continue this documentation task on its existing branch with its in-progress changes; for a new task, require a clean working tree and create a branch from freshly fetched `origin/main`. Do not implement on `main` or automatically merge/rebase.

Local source snapshots from the implementation remain at `checkpoints/six-faced-life-2026-10-24.zip` and `checkpoints/six-faced-life-2026-10-23.zip`. They predate the Git/documentation refresh and are not the current repository state. Snapshots contain source, assets, configuration, dependency lockfile, and documentation, excluding installed dependencies and generated build output. `checkpoints/` is ignored and may be absent in a fresh clone.

## Restart locally

```powershell
Set-Location 'D:\Developer\mashoku bilion\six-faced-life'
npm run dev
```

Open http://127.0.0.1:5173/ in the same browser to continue the saved life. If the preview is already running, use the open tab instead of starting a second server. Use Node.js 22.12+ or a supported Node.js 24 release. If dependencies have been removed, run `npm ci` inside the app first. Vite uses a strict port. The dev server was left running at the implementation save point, but its current process state has not been rechecked during this documentation task.

**In-game saves are browser-local and are not part of the source ZIP.** Keep the same browser profile and local URL; do not clear site storage if you want to preserve progress. Playback starts paused after reload. Pending decisions retain their outcomes and randomness.

## Historical implementation verification

These results belong to the original implementation and October 24 progression expansion. They are not fresh test/build/browser results for the documentation task. Rerun relevant checks for application changes.

- `npm test`: **39 tests passed**.
- `npm run build`: TypeScript and Vite production build passed.
- Automated engine runs completed 100 seeded lifetimes across every race, checking valid stats, nonnegative balances, and endings.
- Expansion tests also completed 25 school/vocation combinations, requiring earned spells, genuine promotions, valid balances, and endings. Tests verify actual increased yearly income, linked research outcomes, legacy migration, and study changes saving immediately.
- Actual browser playthrough completed a 74-year life through 52 decisions, including university, partnership, parenthood, teaching, and retirement.
- Browser checks covered pending-decision reload, training/focus controls, archive/reopened retrospective, world guide, new-life flow, clean console, and HTTP 200 preview.
- Desktop and 390×844 mobile layouts checked; no horizontal overflow. Final UX review approved delivery.
- Expansion browser QA used isolated port 5174 to avoid altering the player's 5173 saves: age 8 specialization, study switch/reload, merchant/invention route, promotion at 20, title Established trader, and base income 29→41. Desktop/mobile progression sections passed review with no major defects.

Five Important review findings were reproduced with failing tests and fixed: inherited enum keys in corrupted saves, hidden-tab watch-mode decisions, rapid paused focus saving, a parenthood event after partner death, and excluded travel destinations. The full suite passed after the fixes. No Important/Critical finding remains open.

The expansion's review found no Important/Critical defects. One misleading affordability hint for knowledge-gated assessments was reproduced and fixed, and its optional-cost TypeScript issue was corrected. Final tests and production build passed afterward. All 25 original event IDs and 69 literal choice IDs were retained.

## Scope and known limits

- This is a complete first playable version with a bounded event catalogue and choice-based danger, rather than tactical combat.
- School XP and learned spells are separate; instruction rank is shared. Existing magic experience migrates into the named discipline. Newly added career experience starts counting with this update; old history, savings, random state, and pending decision are preserved. Passed childhood milestones are not replayed for older characters.
- Geography, lifespans, birth weights, and other probabilities are authored/simplified game balance, not canon statistics.
- Mobile users scroll to the first choice; the layout was approved after readability improvements.
- Source ZIP preserves development state; browser progress remains separate.
- A private Sites project was registered during development, but source synchronization was blocked by automatic approval review. The user then explicitly chose local-only. No source upload or deployment followed. Preserve `.openai/hosting.json` as existing registration metadata and never publish without a new explicit user request.

## Context files

- `README.md`: repository entry point, setup, documentation map, and Git delivery rules.
- `AGENTS.md`: required workflow and verification instructions.
- `six-faced-life/README.md`: run instructions and implementation guide.
- `six-faced-life/DESIGN.md`: implemented design system.
- `docs/superpowers/specs/2026-10-23-six-faced-life-design.md`: approved design.
- `docs/superpowers/plans/2026-10-23-six-faced-life.md`: implementation plan.
- `docs/superpowers/plans/2026-10-24-story-progression.md`: expansion implementation plan.
- `docs/research/reference-findings.md`: reference evidence and incomplete REA analysis boundary.
- `six-faced-life/screenshots/chronicle-desktop-final.png` and `chronicle-mobile-final.png`: final UI evidence.
- `six-faced-life/screenshots/progression-desktop-2026-10-24.png` and `progression-mobile-2026-10-24.png`: expansion UI evidence.

## Next session

Start with the current production checkpoint, then inspect Git as required by `AGENTS.md`. The game is live at https://six-faced-life.vercel.app; do not import or create another Vercel project. PRs #4 and #5 are merged. Resume an interrupted documentation delivery on `codex/vercel-live-checkpoint`, preserving its changes; new code work gets its own clean task branch from freshly fetched main. The user merges manually. Vercel's Git connection deploys the tested app on main. The plugin's workspace API grant remains separate from browser deployment access. Keep player saves on their original profile/origin: stable production and local 5173 have separate data.
