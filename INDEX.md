# Index

Read `principles.md` first. Access levels: full = read firsthand · partial = automated read · secondary = summary not from the text · stub = no content yet.

## Master doc
- **[Daily Game Master Plan](https://claude.ai/artifact/1EZRobA1uaX8s1rxyKLV1b)**: the main reference, merging everything below (2026-11-20)

## Core
- [STATUS.md](STATUS.md): where the project stands right now — leaders, the Mid redesign, parked/dropped ideas, open decisions, next steps. Read this before the dated notes
- [principles.md](principles.md): 18 ranked principles, each linked to its sources
- [glossary.md](glossary.md): terms (MDA, SDT, K-factor, D1/D7...)
- [CLAUDE.md](CLAUDE.md): how to use and update this KB

## Topics (cross-source syntheses)
- [retention-and-habits](topics/retention-and-habits.md): scarcity, streaks, Hook loop, reward psychology, ethics line · retention, streaks
- [sharing-and-virality](topics/sharing-and-virality.md): Wordle's spread, share card checklist, K-factor, clone defense · growth
- [scoring-and-game-theory](topics/scoring-and-game-theory.md): Krillion tiers, beauty contest, focal points, scoring that can't be gamed, answer validation · scoring
- [content-pipelines](topics/content-pipelines.md): AI + human puzzle pipeline, curation, long-term depth · content
- [metrics-and-testing](topics/metrics-and-testing.md): 2025 benchmarks, definitions, validation ladder, tools, kill rule · metrics
- [monetization](topics/monetization.md): models compared, evidence, ethics · money
- [onboarding-and-mobile-ux](topics/onboarding-and-mobile-ux.md): web vs PWA vs native, onboarding, mobile checklist, feel · ux
- [process-and-ideation](topics/process-and-ideation.md): gated 5-stage pipeline, MDA-first design, ideation, design doc template, rubric · process

## Sources
| File | Type | Access | Hook |
| --- | --- | --- | --- |
| [mda-framework](sources/papers/mda-framework.md) | paper | full | M→D→A, the 8 kinds of fun, the Monopoly feedback-loop example |
| [llm-connections-puzzle-generation](sources/papers/llm-connections-puzzle-generation.md) | paper | full | Multi-role LLM puzzle pipeline; AI matched or beat NYT puzzles ~half the time |
| [wardle-time-interview-2022](sources/articles/wardle-time-interview-2022.md) | article | full | Built for one person; 90 → 10M players; share grid came from a player |
| [wardle-npr-2022](sources/articles/wardle-npr-2022.md) | article | stub | Fetch timed out |
| [deconstructor-duolingo-gamification-2025](sources/articles/deconstructor-duolingo-gamification-2025.md) | article | partial | Meta → Fun → Lock-in; retaining current users is the biggest lever |
| [deconstructor-royal-match-2021](sources/articles/deconstructor-royal-match-2021.md) | article | partial | Polish beats novelty; near-miss boards |
| [clues-by-sam](sources/articles/clues-by-sam.md) | article | full | Closest model: free ad-free daily + newsletter + $1–€5 puzzle packs; solver-verified, harder through the week |
| [nyt-games-jonathan-knight](sources/articles/nyt-games-jonathan-knight.md) | article | full | Human-curated puzzles, multi-game retention, Wordle as funnel, social layer |
| [connections-wyna-liu](sources/articles/connections-wyna-liu.md) | article | partial | Game Jam origin; overlap beats trivia for difficulty; 60-board buffer |
| [theory-of-fun-koster](sources/books/theory-of-fun-koster.md) | book | full (2nd ed.) | Fun = learning; 6 boredom modes; Mastery Problem; "game atoms" checklist; skill-free = cardinal sin; players optimize/cheat |
| [art-of-game-design-schell](sources/books/art-of-game-design-schell.md) | book | partial (filters, puzzles ch., triangularity, playtesting, key lenses) | 10 puzzle principles; triangularity (8/10 unfun prototypes lack risk/reward choice); Eight Filters; 5 playtest questions |
| [hooked-eyal](sources/books/hooked-eyal.md) | book | full | Hook Model, Habit Zone, finite vs infinite variability, Manipulation Matrix, YouVersion daily-plan case, habit testing (5% rule) |
| [game-feel-swink](sources/books/game-feel-swink.md) | book | partial (ch. 1, 2, 9, 17) | <100 ms response; stage the reveal; make failure states fun; easy but deep; harmony of abstraction |
| [glued-to-games-rigby-ryan](sources/books/glued-to-games-rigby-ryan.md) | book | secondary | SDT: competence, autonomy, relatedness |
| [quantic-foundry-motivation-model](sources/tools/quantic-foundry-motivation-model.md) | tool | secondary | 12 motivations; each of us takes the quiz |
| [gdc-2023-wordscapes-design-analytics](sources/talks/gdc-2023-wordscapes-design-analytics.md) | talk | full (slides) | Design + data together; 3 case studies; feedback ≠ data; protect the payer experience |
| [gdc-2023-cards-dice-rngs](sources/talks/gdc-2023-cards-dice-rngs.md) | talk | stub | Using randomness on purpose (overview only) |
| [gdc-2023-beach-buggy-200m-players](sources/talks/gdc-2023-beach-buggy-200m-players.md) | talk | stub | 10 years of organic indie growth, no paid acquisition (overview only) |
| [gdc-2023-good-numbers](sources/talks/gdc-2023-good-numbers.md) | talk | stub | Choosing score values |
| [game-makers-toolkit](sources/talks/game-makers-toolkit.md) | video | stub | Videos not yet picked |
| [farout-teardown-2026-11-20](sources/apps/farout-teardown-2026-11-20.md) | app teardown | full (static decompile) | Krillion copy's real rules: bundled rarity priors (not live), 10/25/50/75/100 tiers at 12/3/0.7/0.15%, length-scaled typo budget, blocklist with reasons, share format, monthly streak restore |
| [newsletters](sources/newsletters/newsletters.md) | newsletter | partial | DoF, MDM, GameDev Reports + monthly refresh routine |

## Prompts
- [prompts/brainstorm-10-ideas.md](prompts/brainstorm-10-ideas.md): generate 10 ideas, score 5 of 6 rubric criteria, plan a paper test for the top 3
- [prompts/restructure-foundation-first.md](prompts/restructure-foundation-first.md): restructure the Master Plan foundation-first, scores out of 80
- [prompts/review-ideas-and-rubric.md](prompts/review-ideas-and-rubric.md): outside review of Round 1 scores + propose a weighted Rubric v2
- [prompts/master-synthesis.md](prompts/master-synthesis.md): merge both Claude Docs + the whole KB + later decisions into one master doc
- [prompts/brainstorm-best-ideas-2026-11-20.md](prompts/brainstorm-best-ideas-2026-11-20.md): generate new ideas from the Master Plan that beat the current leaders; 10 hard constraints, kill round, mandatory sceptical re-rank (produced Round 3)

## Our notes
- [our-notes/ideas-review-2026-11-20.md](our-notes/ideas-review-2026-11-20.md): the Rubric v2 review of Round 1 — canonical per-criterion breakdowns for the original ideas
- [our-notes/archive/](our-notes/archive/README.md): superseded notes (Round 1's /25-scored ideas live here) — kept for the record, don't plan from them
- [our-notes/ideas-round2-2026-11-20.md](our-notes/ideas-round2-2026-11-20.md): Round 2 (Ballpark, Halfway Line, Quadrant, Ten Words, Read Receipts) + the Mid rework (Dead Center merged under the Mid name) + a combined /80 ranking
- [our-notes/ideas-round3-muse-rescore-2026-11-20.md](our-notes/ideas-round3-muse-rescore-2026-11-20.md): the 16 ideas explained and scored for the team (friends-facing). Scores are the final KB-corrected revisions: the original 11 re-based on the KB's full designs, the 5 new ones (The Milk Run, Split Second, Closeout, Now Boarding, Odd One In) KB-rescored in the analysis note below. This is the source of the doc's Game ideas tab
- [our-notes/ideas-round3-analysis-2026-11-20.md](our-notes/ideas-round3-analysis-2026-11-20.md): the working analysis behind the rescore — 5 new idea cards, the first sceptical pass over the original 11, the KB correction banner, and §9's KB rescore of the 5 new ideas (with originality checks: Traveling Salesman, Blind Buzzer, Price Is Right, Zendo)
- [our-notes/plan-review-2026-11-20.md](our-notes/plan-review-2026-11-20.md): review of the Master Plan against this KB — what the plan's summary omits (4 parked ideas, the Dead Center variants, the then-blank team "play daily" /20) and the corrections to the first rescore; postscript covers the /20 being dropped
- [our-notes/mid-redesign-rescore-2026-11-20.md](our-notes/mid-redesign-rescore-2026-11-20.md): Muse's rescore of the Mid redesign — 67/80, the current leader; F and C grades flagged as resting on the starter-bank and pipeline tests
- [our-notes/ideas-100-2026-11-20.md](our-notes/ideas-100-2026-11-20.md): 100 further ideas, each scored and sceptically rescored /80; best: Color Match, Slow Hands, Flag Mixer (63). Five flagged as cousins of KB raw-list entries
- [our-notes/decisions-2026-11-20.md](our-notes/decisions-2026-11-20.md): **start here for current state.** Every decision from the 2026-11-20 Claude session, including the Mid redesign (instant scoring, Mid-o-meter, AI-seeded answer key) and the AI prompt pipeline
- [our-notes/](our-notes/README.md): playtests, decisions, reading notes
