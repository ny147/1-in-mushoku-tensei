# Six-Faced Life

A playable reincarnated-life simulator in the world of Mushoku Tensei, inspired by the life-simulation structure of [1 in 8 Billion](https://1in8b.life/en/).

Use Text length above a choice to switch between Short and Full for the prompt, options and result. Short shows shared instructions and quotes once and keeps the costs, risks and effects visible. Full restores the original wording. Brief passages and those without a reviewed summary may read the same in both modes. The game remembers your selection until you reopen it, then starts in Short.

Your original protagonist remembers another life. Discover a birthplace and family, make childhood discoveries, study magic or swordsmanship, earn a living, form relationships, travel, grow older, and begin again after an ending.

Play online at **[six-faced-life.vercel.app](https://six-faced-life.vercel.app)**. Keep using that stable hostname to continue a hosted life; local development and unique deployment URLs have separate browser saves.

## Run locally

Use Node.js 22.12+ or a supported Node.js 24 release. From the repository root:

```powershell
Set-Location 'six-faced-life'
npm ci
npm run dev
```

Open http://127.0.0.1:5173/. Vite binds to loopback and uses a strict port; reuse the existing preview if it is already running. Install dependencies only when needed. All npm commands below run inside `six-faced-life/`.

```sh
npm test
npm run build
npm run preview
```

`npm test` runs Vitest and React Testing Library. `npm run build` checks TypeScript and creates `dist/`; `npm run preview` serves that build on the URL printed by Vite. A preview on another port has separate browser saves. No `lint`, `typecheck`, or `test:e2e` script is configured.

Vitest is pinned to 4.1.12 to fix an internal worker timeout that could fail a
slow build even after every test passed. Its Vite peers use this project's
existing Vite range through the npm override. `npm run test:runner` separately
checks the failure with a deliberate 65-second synchronous block; expect it to
take just over a minute. This diagnostic fixture is outside ordinary test
discovery, so `npm test` and `build:vercel` retain the full application suite
without adding the diagnostic delay. See the [runner verification](../docs/verification/vitest-worker-timeout.md).

GitHub Actions and Vercel's native GitHub integration both use `npm run build:vercel`, which runs the complete tests before the TypeScript/Vite build. Vercel builds from source independently of GitHub's diagnostic artifact and automatically publishes only main. No deployment API token or GitHub secret is needed. The project is already imported and live with Root Directory `six-faced-life`, Vite preset, Node 22.x, Production Branch `main`, and output `dist`; the app-local `vercel.json` supplies build settings and SPA routing. The [deployment guide](../docs/deployment.md) covers the current release and rollback. `npm run preview -- --port 5177 --strictPort` serves an isolated local production build. Hosted browser saves are separate from local saves.

For QA that creates or replaces a life, use a separate origin so the player's save remains intact:

```sh
npm run dev -- --port 5174
```

## Playing

When starting a new life, choose a birth year from K397 to K427 or leave
**Let fate decide** selected for a random year. Your birth year sets your age
when world events occur and appears on your birth record.

Choose your first magic practice from water, fire, earth, wind, and healing.
Select a discipline to preview its first spell. You can compare all five before
starting. Your choice appears on the birth record. From age eight you can change
your discipline without losing prior XP or spells.

King-tier magic and higher require at least one credited year at Ranoa
University. The credit carries forward after leaving or re-enrolling. Magic
experience and instruction still determine the rank. Existing earned ranks and
learned spells carry forward in their original disciplines.
Study credit and tuition pause while an enrolled character is outside Ranoa.

New expanded lives roll family wealth independently of noble standing, including
poor nobles and royal relatives. New Asura births have a 20% chance of ordinary
nobility, a 10% chance of royal ancestry, and a 70% chance of commoner birth.
**Standing and household obligations**
separates birth facts, present legal standing, royal ancestry, house access and debt.
Earned nobles have the same ordinary funding access as born nobles; qualifications
and actual family funds still apply.

Some new poor households owe a fixed 48-silver parental liability. During ages
1–14, at most 1 silver/year comes from household support, preserving a support
floor of 9; the child's purse and education reserves are untouched. From 15, a
manual decision offers affordable instalments, a quoted creditor-service term,
or refusal. Refusal leaves personal debt at zero, records affected living parents,
and can add 4 silver/year to local shelter costs for the next three years.

Accepted parental debt and education loans share one 10% earned-surplus repayment
budget after necessities, dependants and education; education loans are paid first.
Hardship and university pause payments, with no interest. Creditor service gives
up to 12 silver of debt credit per eligible year and supplies necessities instead
of cash wages. Study, illness, moving or changing jobs can pause service. Reviewing
or exiting the contract is manual; exit retains credit and leaves the unpaid
balance on instalments without fees. Debt closes at death without passing to
children. These amounts and birth frequencies are authored game balance.

Existing active expanded lives adopt only prospective standing facts after their
pending choices clear, without invented royal ancestry, parental debt or past
payments. Legacy lives and completed snapshots retain their recorded rules/facts.
Succession/rulership and sponsorship/political marriage remain later stages.

Expanded sword practice has three retained styles: Sword God, Water God and North
God. A native **Practice style** selector shows each track and locks during pending
or queued choices. Practice opens at five; **Seek a sword mentor** opens at eight.
Self-practice reaches Advanced. Each subsequent rank costs 16/32/64/128 silver
and one full eligible simulated year, then a manual guaranteed trial. Sword God
mentors are in Asura, Water God in Millis, North God on the Demon Continent.
Changing focus/style/region or attending formal education pauses paid progress;
ordinary jobs continue. Trial deferral keeps completed training and paid access.
These teachers and fees are authored game balance, not canon appointments.
Old active saves retain pending offers and allocate unassigned sword XP to one
style once. Completed snapshots stay unchanged. No storage-key change is needed.

New lives use **expanded-1**. Birth years range uniformly from K397 to K427;
age and world year appear together. Family wealth and noble status affect
resources and access, while occupation, affiliation and exceptional titles remain
separate. Migurd and Superd protagonists begin on the Demon Continent, where
new lives roll 55% Migurd, 25% dwarf, and 20% Superd. Letting fate pick the
birthplace gives an overall Superd chance of about 1.8%. Migration and children
born at the family's actual home remain possible. Superd is an
explicit extreme-survival start: approximately 90% mortality before 15 under the
documented typical policy, improved by protection and care. These are authored
game-balance choices, not setting statistics.

Each new expanded character rolls one talent: **20% magic, 20% academic, 20%
swordsmanship, 40% none**. Talent grants **25% more relevant positive learning**:
magic experience, knowledge gains or sword experience, with fractional progress
preserved. This applies to focus, learning choices, course skill milestones and
existing job skill gains; course attendance length and costs stay the same.
Inherited-factor annual-practice bonuses combine multiplicatively with talent.
Take the free assessment to reveal the talent and bonus in EN/TH. Ordinary
characters can still train and enter careers. Magic/academic scholarship rules
remain; sword talent alone does not qualify for a university scholarship.
Old expanded saves retain their existing flags (including dual talents), missing
sword flags become false on active-save restoration, and no progress is rerolled.

Food, shelter, care, dependants, education and travel consume resources. Children
receive household support rather than adult wages. Warnings identify unmet needs.
Event choices display explicit Effects in English/Thai, distinguishing immediate
gains, ongoing costs/duration, focus changes and danger. Learning previews use base
values until assessment, then include known talent. Results confirm actual changes
including fractional gains, protection expiry, reputation, job income and debt.
Household aid costs 8 coins and adds 12 resources per year for children and adults
through its two-year expiry; it reduces unmet needs without guaranteeing survival.
From age 15, qualified applicants can enter ordinary work immediately; knight and
professor appointments retain their advanced requirements and scarce vacancies.
Career changes retain per-occupation experience. Apply through **Browse careers**
once you meet the listed requirements. In **Work and opportunity**, use
**Explore a career goal** to check any title. The guide defaults to your next
promotion when there is one. It shows what you still need and how to earn it.
Open a path in **Browse careers** to compare its jobs and accept a position.
Previewing a goal is temporary and does not change your job or advance time.

General beginner courses are closed.
The required priest traineeship remains on the Priest–Healer path. Saved
offers, existing courses, earned qualifications and placements remain valid.

Training and university can use explicitly accepted, interest-free loans for the
unfunded amount after family/personal contributions. Borrowed money pays the
provider rather than entering the purse. Repayment takes 10% of positive annual
earned surplus after necessities (at least 1 coin when affordable), shares one
ceiling across debts, and pauses during hardship or university. Unused borrowed
reserves cancel debt on withdrawal; consumed costs are not refundable. Debt closes
at death and is not inherited. The education finance disclosure shows the balance
and last repayment.

University retains age, knowledge and demonstrated-readiness requirements; credit
does not bypass them. Admission 80 plus the tuition/living reserve 232 and regional
travel 40/90/120 are quoted before commitment. A free assessment still lets an
exceptional pupil qualify for a full scholarship without borrowing. Attendance
and graduation remain distinct, and failed progress can interrupt study.

Calendar events distinguish Fittoa displacement, other civilian exposure, relief,
service and distant news. Major historical outcomes remain fixed. Regional
conflicts and post-K430 continuation are original game material. Faction allegiance,
marriage, dangerous service and legendary challenges require manual decisions even
in Watch mode. Only Seven Great Powers positions 5–7 are attainable after K430.

Orsted's organization recruits in K425–K430 and Hitogami's apostles in K417–K430.

In K424, adult nobles and royal family members living in Asura face a binding
allegiance choice. Children choose how their household seeks safety. The seeded
K425 result gives Ariel an 80% chance and the opposition a 20% chance. Personal
choices determine recognition and survival. A defeated supporter may surrender,
escape, or resist. Asuran exile is permanent. An eligible royal claimant who wins
can continue the same life as ruler with royal pay and a separate public treasury.
Lives with an existing succession record retain their earlier history.

Local noble households in Asura, Ranoa and Millis can sponsor eligible tuition
and request contributions or service. Sponsorship uses the house's reserve.
If the house pays tuition, one eligible year of service follows study. Unused
funds return to the house. Adult Asuran dynasty characters can choose political
marriage with an eligible local prospect after the succession. The alliance
records temporary protection alongside the existing family record.
To qualify, be at least 18, have no faction, choose **Develop a friendship** in
**The people beside you**, and reach 100 magic XP, 100 XP in one sword style, or
20 standing reputation. Each eligible faction has a 20% chance to offer
allegiance in a year open to random events, for a 40% chance of either offer
when both qualify. Ordinary random events have a 25% chance. Random events are
at least three years apart. Accepting sets your side for that life. Defection leaves you
unaffiliated, and any later offer can only come from your former faction.

After filing either Orsted ledger report, reach at least 24 faction trust to open
**The missing wagon** in **Optional activities**. The opening reflects whether
you kept the clerk’s name private. Deliver the medicine to the settlement clinic
before nightfall, or follow the wagon to identify who diverted it at the cost
of the clinic missing that night’s delivery. You can defer the choice, and
Watch mode waits for you.

From age 16, **The flooded crossing** can appear once per expanded life as an
ordinary random event. Cast a learned **Stone Wall** to keep the bridge open,
cast a learned **Healing Touch** to treat an injured traveler, or lead the
group to an upstream footbridge. The detour is free and needs no spell. Known
spells are usable regardless of your current practice, and Watch mode waits
for your choice.

Family details retain adult marriages, separations, widowhood, individual children,
social ties and later descendants. Traits are generated once and inherited;
unobserved latent genetics are not revealed by the interface or retrospective.
Completed lives store a factual English/Thai snapshot. Legacy retrospectives mark
unrecorded marriages/descendants as unknown rather than inventing a zero.

Existing lives without a discriminator, or with `legacy-1`, keep the original
birth pools, event registry, progression and random draw order. They are not
converted into expanded lives. See the [specification](../docs/superpowers/specs/2026-10-25-life-simulation-expansion-design.md)
and [verification report](../docs/verification/life-simulation-expansion.md).

- Choose **English** or **ไทย** in the new-life header. Switching languages keeps your draft intact. The choice stays with that life through reload and archived retrospectives. Existing lives without a language remain English. Canceling setup preserves the current life, and replacing an unfinished life still requires confirmation.
- Thai covers story events and choices, chronicle entries, spells/careers/world information, help, accessibility labels and save-recovery messages. Personal names remain as entered or generated. Mixed-language past lives show their language; opening one uses its own language, and returning restores the active language.
- Begin a new life, optionally supplying a name and birthplace.
- Open the birth record and make your first memory-driven choice.
- Play/pause, select a speed, advance one year, or jump to the next decision. Decisions always stop time. Space toggles playback outside form controls.
- The time guidance explains what is happening and what to do next. Use Review choices to go directly to a waiting decision. After a manual choice, read its actual outcome and changes in place, then Continue to next decision or let playback proceed. The result stays in the chronicle after its temporary feedback closes.
- Change the yearly focus to train, learn, work, connect, explore, or recover. Higher skill ranks require both experience and instruction.
- From age eight, choose water, fire, earth, wind, or healing as your current magic study. Each discipline has its own experience and six learnable spells. Your character page shows the complete spellbook, including what still needs practice or instruction.
- Working careers earn experience and reputation. Three promotion steps offer new titles and increased yearly pay when you meet the requirements. You can also change vocation through a later-life decision.
- Watch mode makes affordable, low-risk choices while playback is active. Progress pauses in hidden tabs and when the page is closed.
- How to play is available from both desktop and phone navigation. The training section explains yearly focus versus magic discipline and links to the full spellbook.
- Completed lives appear in Past lives. The most recent 20 are kept.

Saves live only in the current browser's local storage, under `six-faced-life.v1`. The browser profile, hostname, and port must match: `localhost`, `127.0.0.1`, and different ports have separate saves. Reload starts paused and preserves pending decisions; there is no offline catch-up. Source ZIPs and Git commits do not include browser progress. No account or server database is required. The game shows a recovery message when storage cannot be read, and a not-saved indicator when writing fails.

If saving fails, keep the tab open and use Retry save to write the latest in-memory progress after storage becomes available. If an existing save cannot be read, Retry loading attempts to reopen it without writing an empty replacement. Creating a new life remains an explicit player action. Clearing browser data is not a recovery step.

## Implementation

- `src/i18n/`: English/Thai presentation catalogues and language context, with a separate `six-faced-life.language` preference for the next new-life form. Preference failure does not affect game-save recovery. No translation service is contacted while playing.
- `src/game/narrative.ts`: bounded presentation references captured with new chronicle entries. Canonical English title/text and stable game identifiers remain in saves; seeded rules do not depend on language. Unknown future references retain their original text, and older English histories need no rewrite.
- `src/game/engine.ts`: routes creation and actions by ruleset; new lives default to expanded rules.
- `src/game/legacy/engine.ts`: frozen original births, annual progression, choices and endings for existing lives.
- `src/game/expanded/`: validated structured origin/calendar, independent RNG streams, economic survival, education, occupations, history, politics, genetics, family and immutable summary modules.
- `src/game/simulation.ts`: safe shared presentation/study adapters and manual Watch boundaries.
- `src/game/events.ts`: the 25 original events and combined 55-event catalogue.
- `src/game/expanded-events.ts`: 30 additional stories, including branching research, study choices, profession-specific problems, regional events, and legacy decisions.
- `src/game/progression.ts`: five magic disciplines, 30 learnable spells, career experience/reputation, promotion gates, titles/pay, and legacy-save migration.
- `src/game/world.ts`: six starting regions, five playable races, focus rules, careers, and instruction-gated ranks.
- `src/game/storage.ts`: ruleset-specific save validation, recovery and completed-life archive. `storage-codec.ts` optionally dictionary-encodes repeated prose in large mixed/expanded saves, retaining all facts and the same version-1 envelope/key. Unknown encodings are preserved through recovery, and oversized writes fail visibly rather than creating an unreadable save.
- `src/App.tsx`: playback, navigation, local persistence, and the responsive game interface.
- `src/components/`: chronicle, character, world guide, birth record, and retrospectives.

The test suite covers complete lifetimes across 100 seeds and all races, every combination of five study paths and five working vocations, deterministic restore, instruction-gated spells, promotions and actual yearly pay, linked research outcomes, malformed saves, legacy-save migration, storage failures, hidden-tab watch mode, immediate focus/study saving, and relationship/travel prerequisites. Historical browser QA played an entire original lifetime and the expansion's study, restore, and promotion flows through the visible interface; see [CONTINUE.md](../CONTINUE.md) for the dated results. Rerun relevant checks for application changes.

Existing first-release saves remain supported. Migration preserves the life, random state, pending decision, history, savings, and aggregate training. Existing magic experience seeds the named discipline; newly added career experience starts counting with this update. Instruction rank is shared across magic disciplines, while their experience and learned spells are separate. The new events can occur in existing lives once their age, location, and story prerequisites are met; already-passed childhood milestones are not replayed.

Expanded lives: open **Optional activities** below this year's focus to browse
careers, seek instruction/education, travel, meet someone or review a legendary
challenge. The menu unlocks activities by age and era. Career choices show missing
qualifications and fees; qualified ordinary applicants can enter immediately.
Prestigious appointments retain yearly vacancies. The first livelihood decision
also links to other careers. Opening an
activity pauses time and saves it; Watch mode leaves that choice to you. Finish
any pending story decision before opening another activity. Seven Great Powers
challenges are voluntary and retain their mastery/renown requirements.

Ordinary qualifications and fees
remain visible; yearly vacancy waiting applies to prestigious appointments only.
Training, borrowing, attendance changes and placement always remain manual in
Watch mode. New training/finance state migrates into existing active expanded
lives without resetting their records; frozen legacy lives and old completed
snapshots are preserved. See the [verification report](../docs/verification/accessible-careers.md).

## Scope and credits

The user authorized automatic task commits, branch pushes, and PRs targeting `main` on 2026-10-24; follow-up commits update the task's open PR, and the user merges manually. On 2026-10-25 the user switched from Cloudflare to Vercel, manually merged migration PR #5 and authorized the first deployment. That deployment is live and its tests/build and hosted smoke checks passed. Sites publishing, other new remote services, and paid upgrades remain outside this request. Follow the root [AGENTS.md](../AGENTS.md) for Git delivery, usage monitoring, and save points; the [repository README](../README.md) indexes the project documentation.

This is an unofficial fan creation. Mushoku Tensei and its setting belong to their respective creators. The code, protagonist names, event prose, and landscape artwork in this project are original. Game lifespans, demographics, probabilities, regional weights, and event timing are authored balance; the map is an illustrated schematic. The first release uses a bounded event catalogue and choice-based danger rather than tactical combat.

The reference HTML and JavaScript captured during investigation live outside this project and are never included in its build. See the parent `docs/research/reference-findings.md` for evidence and analysis limitations.

Typography: Cormorant Garamond and DM Sans for English, with Noto Serif Thai and Noto Sans Thai for Thai, all self-hosted under the SIL Open Font License. Original license files and pinned Thai font provenance are recorded in [ASSETS.md](ASSETS.md), alongside the illustration's generation record.

## Pixel life scene

Regional backdrops stay still, without unrelated miniature walker or flag
overlays. The protagonist and eligible recorded family retain their own animation.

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
uses the original painted landscape as a complete fallback. The new-life cover shows an original traveler crossing the wheat fields of Asura at sunset. The birth record keeps the countryside panorama. Archive previews have no live scene.


### Rebuilding the Chronicle sprites

The PNGs are checked in. To change them, edit the original tiles in
`scripts/chibi.py` or the shared poses in `scripts/pixel_registration.py`.
From this app directory with Python and Pillow (verified with 11.3.0), run

```sh
python scripts/prepare-pixel-wardrobe.py
python scripts/test_pixel_registration.py
```

The exporter rebuilds characters, outfits, rank trim, partners, effects and
their manifest entries together. Keep the clip order in sync with
`src/components/life-scene/assets.ts`. Regional art and ambient scenery
have separate exporters. See the [animation spec](../docs/superpowers/specs/2026-12-12-chibi-animation-design.md).

## Six career paths

Expanded lives now browse six paths: Farming/everyday work, Trade, Martial service,
Adventuring, Magic/scholarship, and the Priest–Healer career. Related jobs become
branches and earned titles. Adventurers use only F → D → B → S, an authored
simplification. Professional mages can work without university; Professor retains
degree/research/teaching and vacancy requirements. Priest–Healers advance to
Senior Priest–Healer and then Clinic Leader. The Work and opportunity panel shows
the current rank and what the next requires. Existing Healers and Clerics keep
their earned rank, work progress and pay. Qualified sword specialists can teach
without becoming mages.

New Priest–Healers must complete six units of priest traineeship in the Holy
Country of Millis. Full-time study takes three years and part-time takes six.
Time away from Millis pauses progress and the full-time stipend. Characters
with an earned rank can return to their career without retraining.
Older coursework keeps its earned XP. The entry qualification counts attendance
verified in Millis.

While working as a Priest–Healer in Millis, open **Optional activities → Career work**
to review **The Millis clinic case**. Cast a learned **Healing Touch** to treat
the most urgent patient, pay **8 silver** for clinic supplies, or organize
volunteers for free. Each route counts as a completed project toward promotion
and uses the same annual project slot as other Career work.

Career-specific annual work and one optional manual project per year develop
progress. Costs, chances and outcomes are disclosed; promotions can be deferred.
Only one occupation pays. Full-time training pays 24 silver instead of wages;
part-time keeps wages. Existing courses, interest-free provider loans and university
remain. Saved teaching courses retain their quoted discipline across study changes.

Active old expanded lives retain recorded work, occupation-specific earned pay and
inherited recognition without invented requests. Conversion waits for old pending
and queued offers to resolve. Legacy and completed lives keep their original rules
and factual records. Save keys and browser origins remain unchanged.
