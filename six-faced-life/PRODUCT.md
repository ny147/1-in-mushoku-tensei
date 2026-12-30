# Six-Faced Life

<!-- impeccable:product-schema 1 -->

## Platform

web

## Product Purpose

A single-player browser life simulator inspired by 1 in 8 Billion, in the world of Mushoku Tensei. The original protagonist is reincarnated with memories of a previous life. Players experience random family circumstances, train, make consequential choices, live to an ending, and begin another life.

## Users

Audience: fans who want a thoughtful, replayable second-life story on desktop or phone. First release in English. Original narrative, character names, code, and artwork; setting references acknowledge the original series. Fantasy probabilities are authored balance, not canon statistics.

Approved visual commitment: warm parchment, dark ink, restrained green/gold accents, serif narrative titles and sans-serif controls. The main screen is a readable chronicle with character identity, an atmospheric scene, meaningful choices, training, family, and time controls. The user approved this direction and requested implementation; do not reopen visual discovery.

Browser-local saves and archive. No account, multiplayer, payments, or AI backend. React, TypeScript, Vite; pure seeded simulation. The [original approved specification](../docs/superpowers/specs/2026-10-23-six-faced-life-design.md) records the first release; the implemented expansion below and current user decisions supersede its earlier proposals.

The user chose a story and progression expansion on 2026-10-24. The current game has 55 authored events, five separate magic study tracks and 30 spells, and experience/reputation-based promotion paths for five working vocations. Study/career requirements are visible in the existing training/character interface. Older saves migrate without resetting the life or its pending decision. The user authorized automatic task commits, branch pushes and PR delivery, then switched from Cloudflare to Vercel on 2026-10-25. GitHub Actions checks PRs; Vercel's native Git integration runs the tests and production build independently before publishing main. No deployment API token is needed in GitHub. Migration PR #5 is merged, the project is imported, and the game is live at [six-faced-life.vercel.app](https://six-faced-life.vercel.app); the first hosted release passed tests/build and isolated browser smoke checks. Browser-local saves remain origin-specific. Sites publishing remains outside this request.

## Positioning

Each playthrough follows an original character who remembers a previous life but starts with a new family, birthplace and set of gifts. A choice about study, work or family changes that particular life. The chronicle records what happened, and the archive lets players revisit a completed life after beginning another.

## Operating Context

Players read and act on a desktop or phone. They choose English or Thai for each new life. A returning player opens the same browser profile and site address to continue. Time starts paused on reload. The chronicle brings the player back to the current decision, while the character and world views provide detail for planning.

## Evidence on Hand

- The [original design specification](../docs/superpowers/specs/2026-10-23-six-faced-life-design.md) records the approved premise and first-release scope. The current behavior below records later decisions.
- The [simulation tests](src/game/engine.test.ts) give reproducible examples of life progression. The [UX verification record](../docs/verification/uxui-refinements.md) documents checks of the rendered game.
- The [player experience review](../docs/superpowers/specs/2026-11-18-player-experience.md) records the original observations, design decisions and acceptance cases.

## Product Principles

- **Lead with the story.** Introduce the event in the character’s life first. Reveal progression details when they help the player decide. For a lesson with a fee, show the fee and relevant learning effects alongside the choice, before the player commits.
- **Show the consequence.** After a choice, show what actually happened to this character and record the outcome in their chronicle.
- **Protect continuity.** Preserve the character’s language, history and pending decision when the player returns or the save format changes.

## Current behavior

### Natural lifespans

Expanded lives use the following authored ranges for the protagonist's
natural old age. These are game balance values. Illness, hunger, violence
and other dangers can still end a life earlier.

| Race | Natural old age in years |
| --- | --- |
| Human | 68–92 |
| Beastfolk | 300–360 |
| Dwarf | 320–380 |
| Migurd | 330–390 |
| Elf | 340–400 |
| Superd | 528–707 |

Ordinary health loss from aging now scales with the length of a nonhuman
life. Childhood and education still follow the same calendar. Retirement
opportunities and the later-years stage follow the race's base lifespan.
New relatives use the updated racial baselines and children still blend
their parents' lifespans.

On load, active expanded protagonists in the four revised ranges keep
their relative position in the old lifespan roll. Current health, family
records, past decisions and random state stay intact. Completed lives and
pre-expansion saves retain their original lifespans.

### Previous-life memories

Expanded lives remember one of six occupations from another world. The birth
record and character details show Doctor, Engineer, Teacher, Businessperson,
Athlete or Office worker. The original opening choice remains available.
At ages 6, 13 and 28, outside custody, each occupation offers a different
memory with two choices. Rewards come from those choices. There is no
passive stat bonus. These stories and their rewards are original game content.

The background uses a separate roll from the saved birth seed. Existing
expanded lives keep their current decisions and encounter only future
milestones. Legacy lives keep their original events.

The Asura succession turns local noble standing and royal ancestry into
chronicle choices in K424. The seeded K425 result is independent of the player's
pledge. Personal outcomes include court recognition, captivity, permanent exile
and an alternate reign for an eligible opposition claimant. The ruler's personal
income and the public treasury are separate. Binding decisions pause Watch mode.

Local noble standing opens tuition sponsorship and recurring house duties.
The chronicle quotes the provider's contribution and service before enrollment.
Financial hardship can defer a duty. Repeated deliberate refusal can suspend
benefits and lead to a decision about relinquishing the title. An unmarried
adult Asuran dynasty character can consider a political alliance with an
eligible existing prospect. The marriage uses the ordinary family records.

- The birth record places the chronicle action before the origins and household
  disclosure. It keeps identity, known aptitude or assessment state, and any
  immediate survival, material or household liability warning in view.
- New-life setup requires one of five initial magic disciplines. The player
  can preview each first spell without learning it or changing a save. The
  language selector in the header preserves the other draft fields. The birth
  record shows the choice and the character uses it for early practice. Players
  may switch disciplines from age eight and keep progress in each school.
- King-tier magic, Emperor and God require at least one credited year of Ranoa
  University study, alongside the existing discipline XP and instruction.
  Enrollment alone and guild-job years award no qualifying credit. Withdrawal
  and later enrollment retain qualifying credit. Previously earned ranks and
  spells are retained in the schools that earned them. Study and tuition pause
  during years outside Ranoa.
- While a choice blocks time, the chronicle and transport explain what Play or
  Pause will do when decisions are resolved. Watch describes automatic selection
  when an eligible option exists. Manual choices and chained decisions still
  wait for the player where required.
- Optional activities lead with actions that can be opened. Future opportunities
  explain their opening conditions, and creditor-service review appears for an
  active contract. A pending decision offers a jump back to the choice.
- Empty setup explains browser-local saving. Replacement setup names the saved
  unfinished life when possible and still requires confirmation. Keyboard focus
  moves to **Keep my current life** when the warning appears. Storage failures
  show a retry action.
- The World atlas places six playable regions and ten geographic labels on the
  reference-informed map. The **You** pin follows the character’s current region
  independently of the region being browsed. Desktop has map and list controls.
  Phones have a region picker and a larger, read-only map for the landmark labels.
  The chronicle mini-map shows the same geography with one current-region label.

- Sections use browser history and query URLs (`view`, plus `life` for a completed
  retrospective). Back/Forward changes the view using the latest saved/in-memory
  life; it never rewinds a choice or restores an older active life. Reload opens
  the requested section paused. Links refer to this browser's origin-specific
  data, not a shareable cloud save. Invalid/missing preview links recover visibly.
- The brand returns to the current chronicle, or new-life setup with no life.
  Breadcrumb ancestors, main navigation and Help are keyboard-operable links.
  Leaving the chronicle pauses time; returning stays paused until Play. Archived
  previews restore the list row/scroll when returning from a known list entry;
  directly opened previews return safely to the list. Storage recovery retains a
  requested preview until the save can be read successfully.
- Sidebar content scrolls in short windows; the full brand title may wrap at
  compact sizes. The phone disclosure menu follows the actual header height and
  can scroll. Existing game rules, save format and browser-local ownership remain.

- Wealth, present noble standing and Asura royal ancestry are distinct. New Asura
  births target 20% ordinary nobles, 10% royal ancestry and 70% commoners. New
  poor nobles/royals retain ordinary noble access; earned titles give
  the same funding rights while preserving birth history and actual
  qualification/funding gates.
- Some new poor households have parental liability. Childhood support payments
  remain separate from the child's purse; at 15, manual accept/service/refuse
  choices disclose real family, shelter and financial consequences. Accepted debt
  shares one affordable annual budget with education loans and has hardship pauses
  without interest. Creditor service replaces cash wages with necessities and debt
  credit, retains pauses/earned credit, and offers explicit fee-free exit.
- English/Thai standing disclosures and actual stored choice outcomes distinguish
  household from personal debt. Consequential choices stay manual in Watch mode;
  pending choices and source-aware education reserves survive reload. Existing
  lives acquire no invented liabilities/royal ancestry; old snapshots stay factual.

- Expanded lives keep separate Sword God, Water God and North God XP and ranks.
  Select one to practice from age five; switch freely between decisions. Jobs
  use a single qualified learned style; events use the selected style. Courses
  credit each milestone once across switches. Self-practice reaches Advanced.
- Saint/King/Emperor/God require consecutive local mentorships costing
  16/32/64/128 silver, one eligible elapsed training year with sword focus, then
  a guaranteed manual chronicle trial. Employment continues; changing region,
  style or focus, university and active career courses pause mentor progress.
  Sword God teachers are in Asura, Water God in Millis, North God on the Demon
  Continent. Teachers and prices are original game balance; aura impairment
  retains its Advanced ceiling. Ready trials persist and can be deferred.
- Advanced selected styles add distinct service/assignment approaches: offensive
  rewards, defensive risk reduction, or limited safe scouting. Effects disclose
  their actual scope. New English/Thai records show all styles and real completed
  mentorship years. Old lives allocate unassigned XP once; old pending offers
  and completed archives retain their original facts and rules.

- Event choices show bilingual Effects text for immediate learning/stat gains,
  ongoing protection/resources, focus changes, job pay, family costs and risks.
  Unassessed learning is labeled as base gains; assessed previews include talent.
  Menus and declines explain whether they change the character immediately.
  Choice feedback confirms actual domain changes and fractional gains, including
  reputation, trust, aid expiry, education/debt and relationships. Household aid
  supplies its +12 yearly resources to adults as well as children, through the
  existing two-year expiry; purchasing it still costs 8 silver.

- New expanded lives roll one talent: 20% magical, 20% academic, 20%
  swordsmanship, or 40% none. Relevant positive magic/sword experience or
  knowledge learning gains increase by 25%, including practice, choices,
  course skill milestones and existing job skill gains. No talent is required
  for ordinary work. Existing lives retain their original talents without rerolls.
- Completed talent assessments show the saved score, identified talent and
  learning bonus in chronicle details and the character's Natural aptitude.
  Unassessed lives keep potential hidden; ordinary results explain that practice
  can still develop skills. English and Thai are supported. Sword talent alone
  does not grant the academic assessment bonus or university scholarship.

- Players must meet the listed qualifications and fees for ordinary work.
  General beginner courses are closed. The Priest–Healer path still offers
  its required Millis traineeship. Saved quotes, existing course progress,
  debt and earned placements remain available through the existing decisions.
- Voluntary education loans cover quoted unmet course/university costs through
  provider reserves. They have no interest, affordable income-surplus repayment,
  hardship/university pauses, source-aware unused-funding refunds, and no inherited
  obligations. University academic readiness, scholarships, probation and four
  successful study years remain. New controls are manual in Watch mode and save
  immediately. Existing active expanded lives migrate with no course/debt; old
  completed snapshots and frozen legacy lives remain intact.
- University students can open **Guild jobs** to book one safe job for the next
  year, including in consecutive years. It pays 24 silver when the year advances.
  Normal living costs apply, tuition is waived, and prepaid funds and scholarship
  support are reserved for study years. Guild-job years add no study credit or
  academic probation. Four successful study years trigger a graduation ceremony
  before the ordinary work decision.

- Expanded lives have an Optional activities menu below yearly focus from age eight. Players can browse careers and seek education/instruction, plan travel, meet people, or open legendary challenges when age/era permits. Opening an activity pauses time, persists the decision and stays manual in Watch mode. It cannot replace another pending decision. Career qualifications and fees remain real; ordinary entry is guaranteed when qualified, and prestige retains yearly vacancies. Seven Great Powers challenges are initiated voluntarily, with a safe decline option, rather than appearing randomly.

- From ages 8 through 14, expanded lives can open **Family tutoring** in Optional activities. One lesson per life costs 24 silver from family education funds. The offer shows the current balance and what remains after payment. Reading grants 4 base Knowledge and Magic grants 8 base XP in the current discipline. Normal talent and rank rules apply, and the Chronicle records the actual gain. **Not now** is free and keeps the offer available while eligible. The activity leaves time paused and preserves yearly focus. Watch mode leaves the choice to the player.

- New lives use the separate `expanded-1` ruleset. Existing lives retain legacy rules and seeded futures. Players can choose a birth year from K397 to K427 or let fate sample uniformly from that range. The birth record displays the year. Expanded origins include separate wealth/status, locality and Superd Demon Continent starts. Economic needs and cause-specific hazards create real early endings; care and protection improve odds.
- New protagonists born on the Demon Continent roll 55% Migurd, 25% dwarf, and 20% Superd. A randomly selected birthplace gives about a 1.8% overall chance of a Superd birth.
- Expanded education has free talent assessment, readiness/funding requirements, full scholarships for demonstrated exceptional talent or an earned Great Forest recommendation, probation, withdrawal and successful graduation. Independent occupation ledgers cover ordinary work and the requested specialized paths; one primary occupation earns pay. Noble standing, faction allegiance and Seven Great Powers positions 5–7 remain separate tracks.
- Named history has fixed major outcomes and local exposure. Regional conflicts and post-K430 continuation are authored adaptations. Faction recruitment, adult marriage, dangerous service and legendary challenges remain manual in Watch mode. The world guide distinguishes chronology evidence from game balance.
- The Border Road Closes pauses even in Watch mode once per life from age 18 during an active local regional conflict. Donate supplies for 2 silver (+3 reputation), pay for temporary shelter for 8 silver (+8 reputation and +5 bonds), help organize relief for free (+4 bonds), or stay out for no cost or reward. Both reading modes show capped gains in English and Thai. The next year brings news of the families without a second reward.
- Hitogami recruits from K417 and the Orsted Corporation from K425 without an end date. Post-K430 recruitment is authored game content. Unaffiliated adults (18+) need 60 magic XP, 60 XP in one sword style, or 12 reputation. Social contact is optional. Each eligible faction has a 30% chance per random event roll (60% combined), ordinary events retain 25%, and at most one random event occurs. Active university study still occupies the slot. Refusing blocks that faction for five years. Pursuit blocks recruitment through its final year.
- **The flooded crossing** can appear once per expanded life from age 16 in an ordinary random-event slot. Learned Stone Wall keeps the bridge open, learned Healing Touch treats the injured traveler while the bridge closes, and the free detour takes the group to an upstream footbridge. The two spell choices grant 4 Bonds each and the detour grants 2, subject to the normal stat cap. Spell requirements and the outcome appear in English and Thai. Watch mode leaves the choice to the player.
- Accepting allegiance commits a life to one faction. Defection ends active membership and leaves the former faction as the only side that can recruit the player later. Older lives that already switched sides use their most recent allegiance.
- Expanded family records distinguish individual relatives, adult marriages, separation, widowhood, direct children and later descendant cohorts. Genetics remain latent until observed/discovered. Death stores an immutable factual bilingual retrospective; old archives explicitly leave unrecorded facts unknown.
- Distant relatives compact into demographic profiles retaining ages, ancestry, carrier state, living/dead counts and independent random state. The one-million modeled distant-birth safety bound is disclosed if reached; further distant births are then outside the projection, while recorded people continue to age. Direct children and spouses remain individually recorded.
- Calendar/resource details and full requirement/family histories extend the existing illustrated chronicle through disclosures. English/Thai remain fixed per life. Large expanded archives use optional lossless repeated-text encoding without deleting history or silently evicting past lives.

The original-rule behavior below continues to apply to legacy lives; shared playback,
language, accessibility and recovery behavior applies to both rulesets.

- New lives offer full English or Thai. While playing, switch languages below the character’s name in the chronicle. The active life remembers this setting after reload, and new lives use it as their default. Historical entries without translation data keep their recorded wording. The new-life form previews its selected language without changing existing progress. Mixed archives label each life and use that life's language when reading its retrospective. Thai prose, controls, help, requirements, errors and accessible labels are authored locally; no translation backend is required.
- Water, fire, earth, wind, and healing each retain their own experience and learned spells. Study selection unlocks at age eight; changing it preserves prior study and grants no experience. Instruction rank is shared across disciplines.
- Adventurer, merchant, healer, guard, and teacher careers have three earned promotion steps. Experience, reputation, and vocation-specific skills determine eligibility; the player accepts an event offer for a new title and increased base pay. Changing vocation resets its career track while preserving magical study and savings.
- Childhood milestones, linked research, regional stories, profession dilemmas, and family/legacy events use age, location, living-family, and story prerequisites. Stable event/choice identifiers preserve pending decisions in existing saves.
- Decisions interrupt time advancement. Hidden tabs suspend timed playback and automatic choices; reload starts paused. Choice, focus, and study changes persist promptly, with immediate saving for focus and study.
- Random decisions have a 25% chance in an eligible year, with at least three years between random decisions. Fixed-age milestones keep their dates and neither obey nor reset this random-event spacing. Quiet years still develop the character and chronicle. Existing saves use their recorded event ages without resetting progress; already-pending choices remain available.
- The user approved the UX review fixes after identifying next-action/time-control clarity as the first priority. Current guidance names the time state, explains automatic choices, and offers Review choices. Manual outcomes show their actual consequences in place with keyboard focus. Results and quiet-time panels have no continuation shortcut: events arrive through time progression, with guidance to press Play above when paused. Playing continues after a choice, and paused play stays paused; automatic choices preserve focus. Mobile help remains accessible, utility targets are larger, and compact study guidance links to the spellbook.
- Save failures provide persistent recovery: Retry save writes the latest in-memory life; Retry loading reopens untouched data after a read failure. No retry clears storage or replaces unreadable data with an empty game. Storage assurances reflect the current status. Completed timelines show only lived years; small-screen world selection uses the readable region list.
- Saves retain one active life and the most recent 20 completed lives in browser localStorage. Profiles and origins have separate saves; there is no cloud sync or save export/import interface. Legacy migration preserves history, random state, pending decisions, savings, and aggregate training; passed childhood milestones do not replay.

## Documentation and delivery

[DESIGN.md](DESIGN.md) and the [structured design sidecar](.impeccable/design.json) describe the built interface. [README.md](README.md) describes setup and implementation. The root [CONTINUE.md](../CONTINUE.md) distinguishes current repository state from historical verification and ignored source backups. Follow [AGENTS.md](../AGENTS.md) for task PRs, usage checks, save points, and manual integration. Git delivery does not authorize publishing the playable game.

## Pixel life scene

Regional scenery omits the generic miniature walker and flag overlays. Character
animation depicts the protagonist and eligible recorded family; the regional
backdrop stays still.

Expanded chronicles show living partners in active marriages and direct children
whose recorded home matches the protagonist's current region. Their pixel sprites
use their own race and age. Adult and elder spouses have distinct
feminine-presenting artwork. The simulation does not record gender. An English/Thai
“Together here” caption names present family. Separated, deceased and away partners
are hidden. The scene checks children independently. Region is the available proxy
for living together.
Legacy and completed lives do not gain invented family members. Family artwork
is visual only and follows existing scene motion and fallback rules.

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

## Character and chronicle refinements

The character page presents condition and savings before background, training and
work, family, then the full spellbook. Sword records before age five remain in a
native disclosure; the practice selector appears at five. General advancement
rules are disclosed, while legacy allocation and paid/paused/ready mentorship
stay visible. Five independent spellbook disclosures open the current study on
entry; ordinary playback preserves the player's expansion choices.

Scene metadata, caption/hero and credit/motion controls have separate layout
bands that grow with English/Thai text. Time actions wrap in coherent groups.
Chronicle filters expose selected state and announce full matching counts only
when the player changes filters. Current economic UI uses silver / เหรียญเงิน,
including funding requirements and debt; historical and current outcome narrative
retain their original wording. No simulation, save-schema or historical-copy
migration accompanies these presentation changes.


## Six career paths

The career guide previews every playable title from Work and opportunity
and the selected path from Browse careers. It defaults to the next promotion
when available. Missing criteria include practical guidance, while completed
criteria can be expanded. The preview is local to the view. Employment and
promotion still require explicit choices and the existing eligibility checks.

Expanded lives now browse six paths: Farming/everyday work, Trade, Martial service,
Adventuring, Magic/scholarship, and the Priest–Healer career. Related jobs become
branches and earned titles. Adventurers use only F → D → B → S, an authored
simplification. Professional mages can work without university; Professor retains
degree/research/teaching and vacancy requirements. Priest–Healer entry requires
age 15, 25 Healing XP and a six-unit priest traineeship in the Holy Country of
Millis. Attendance pauses outside Millis. Earned ranks keep their eligibility.
Senior requires 2 career years, 6 work units and 1
project. Clinic Leader requires 5 career years, 16 work units, 2 projects and
150 Healing XP. Existing active Clerics transfer their earned rank, combined work
progress and prior pay into the unified path. Qualified sword specialists can
teach without becoming mages.

Active Priest–Healers in Millis can open **The Millis clinic case** under
**Career work**. Healing Touch requires the learned spell and grants 3 work
units. Supplies cost 8 personal silver and grant 4 units. Volunteers are free
and grant 2 units. All three grant one completed project toward Priest–Healer
promotion and share the existing annual project limit. Watch mode waits, and
the Chronicle records the care provided in English and Thai.

Career-specific annual work and one optional manual project per year develop
progress. Costs, chances and outcomes are disclosed; promotions can be deferred.
Only one occupation pays. Full-time training pays 24 silver instead of wages;
part-time keeps wages. Existing courses, interest-free provider loans and university
remain. Saved teaching courses retain their quoted discipline across study changes.

Active old expanded lives retain recorded work, occupation-specific earned pay and
inherited recognition without invented requests. Conversion waits for old pending
and queued offers to resolve. Legacy and completed lives keep their original rules
and factual records. Save keys and browser origins remain unchanged.

## Orsted’s first assignment

Adult Orsted members can investigate a disputed supply entry through Optional activities. They can defer the lead or return to file a report. A signed statement earns up to 8 faction trust. Withholding the witness’s identity earns up to 4. The chronicle records the actual gain, capped at 100 total trust. Defection ends an unfinished investigation. This optional story can be completed once per life, and both stages require a manual choice.

## The missing wagon

Active adult Orsted members with either completed ledger report and at least
24 faction trust can open the follow-up from Optional activities. After a report,
members below 24 trust see the requirement and their current trust under Later
opportunities. The clerk provides the route if their name was withheld. If their
statement was included, they step back and Orsted’s courier provides the route.
Delivering the medicine helps the clinic that evening. Tailing the wagon identifies
who diverted it but leaves the clinic without its delivery that night. Either
choice completes the assignment once per life and records the outcome in English
and Thai. Deferring keeps the case open, and Watch mode waits for the player.

## The Dream’s Warning

Adult Hitogami apostles can open a dream warning through Optional activities. Stopping an oil delivery earns up to six faction trust. Letting it through earns none. Return to the activity to learn what happened at the ferry and record the dispatch. If the apostle defects first, the dispatch enters the chronicle when they leave. Each life can commit to one outcome.

## The Laplace Factor Awakens

Character shows the active protagonist’s Laplace Factor status immediately. From age eight, an observed training sign lets a player ask their mentor for a free assessment in Optional activities. The player can keep the sign private and come back later. Consent records the manifestation and reveals its effects on the profile. Mana and physical manifestations affect yearly focus training under the existing rules. Appearance alone grants no stat bonus.

## The Long Road Home

From age eight, survivors whose K417 record places them in Fittoa can open the refuge story while still displaced on the Demon Continent. Stay for up to 10 health from the following year, or reserve passage to the Asuran countryside under normal travel rules. The current fare is charged only on boarding. Both scenes are optional and manual. An independent move, cancellation or death closes a committed route.

## A Letter to Ranoa

Beastfolk characters in the Great Forest can meet a local teacher through
Optional activities from age 12. After accepting her lessons, spend a year in
the forest with Read & learn as your focus. From age 15, at least 40 Knowledge
and an assessment score of 60 or higher earn a recommendation for Ranoa's full
scholarship.
Use University admission to enroll and travel under the usual rules.
Alternatively, take a one-time nursery job for up to 12 silver from age 15.
Either choice completes the story. You can return later to decide.

## Passage from Rikarisu

Migurd characters age 15 or older in a Demon Continent settlement can meet a
caravan outfitter through Optional activities. Accept the offer and spend an
available year there with Earn a living as your focus. Then choose up to 48
silver or have the outfitter cover the full fare to Ranoa. The fare applies
when you enroll through University admission from the settlement. Admission,
tuition and living costs follow the usual funding rules.

Both the outfitter’s fare-credit result and the forest mentor’s recommendation
offer **Open University Admission** when the activity is available. Opening the
decision pauses playback. Costs and funding apply only when the player enrolls.

## Chronicle reading mode

Short is the default when the game opens. The control above the choices also
applies to the result. English and Thai summaries cover story prompts, longer
choices, effect previews and education quotes. Short shows shared instructions
and tuition terms once above the options. Where the label and effects already
explain the choice, Short omits repeated prose. Costs, requirements, risks and
debt terms remain visible. Full restores the original narrative and terms.
Already brief choices and text without a reviewed summary use their full wording.

Expanded university students can keep studying across ordinary years without annual confirmation. The Chronicle records credit, probation, and loss of enrollment. Review enrollment in Optional activities to withdraw. Graduation still requires four credited years.

### Locked choices and achievements

In expanded lives, Recognition for exceptional service can appear at 70
reputation. Accepting requires 70 reputation, five stored achievements and
a character who is not already noble. The event shows each requirement and
what is missing. Both text lengths retain locked-choice guidance in English
and Thai.

Character → Standing → Achievements lists the saved entries. Military service
and faction assignments each count once per region when they earn service
credit. Successful research counts once per magic school. Older unrecognized
entries retain their place in the count. Title challenges still count distinct
entries only.
