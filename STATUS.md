# Status — where things stand

*Updated 2026-11-20 (evening). This file is the current-state summary; when anything here disagrees with an older note, this file and `our-notes/decisions-2026-11-20.md` win.*

## The short version

The first day's scoring was **archived as tainted** (single model lineage end to end: Claude generated and self-scored, Muse's rescoring was anchored on Claude's breakdowns, the rubric was never calibrated — and Loten's first gut check contradicted the top of the table). A **clean re-run** (`our-notes/clean-rerun-2026-11-20.md`) now holds the only live ranking: calibrated against real games, two new gates (day-2, felt-skill), pairwise before points. Its output is a **shortlist for the team's unscored gut check** — scores shortlist, they don't select. Nothing has been playtested yet.

## The shortlist (clean re-run scores, /80)

| Idea | /80 | Note |
| --- | --- | --- |
| **Mid (redesign)** | **67** | Leader of every analysis — with the caveat that every analysis shares the same lineage. Gut check and paper test are the first outside evidence |
| The Milk Run (familiar-ground version) | 64 | Only valid on maps players know (own city, famous places, a week per city). Random cities = guessing (Loten) |
| Closeout | 63 | |
| Stack Rank | 62 | New in the re-run |
| Zoom Lock | 62 | New in the re-run |
| Blind Six · Ballpark | 61 | Proven-format bench |
| Split Second | — | **Killed at the day-2 gate** ("a one time playable thing") |

Calibration anchors: Wordle 72 · Connections 64 · Krillion 63 · Clues by Sam 60. Proven games land at 60–72; treat anything above that band as presumed inflated.

## Gut-check state

- **Loten:** leaders "don't look fun"; Split Second one-and-done; Milk Run = guessing on random cities, potential on familiar ground. Has **not** yet seen the Mid redesign or the new shortlist. Full notes: `our-notes/gut-checks-2026-11-20.md`.
- **Chris:** pending.
- Next gut check should use the shortlist as **one-liners without scores**, and be recorded before anyone reads the re-run's numbers.

## How scoring works now

Rubric v2.1, **out of 80** (the /100 team column was dropped; "would we play it daily?" is an unscored veto). Plus the two gates from the clean re-run: **day-2** (why is day 30 different?) and **felt-skill** (can a loser explain why the winner won?). Scores from the archived rounds are **void** — the ideas survive as raw material, the numbers don't. Scores are frozen after the clean re-run; future changes must cite playtest evidence.

## The Mid redesign (the design, regardless of scores)

"Name the most mid answer" — the answer at the crowd's cumulative 50% point. 5 prompts a day, instant scoring against a pre-set key, zones (🔥 too common · 🥣 just right · 🧊 too rare), a live Mid-o-meter, one 🔒 double-down a day, AI roast lines. The key starts AI-seeded; players' gut answers to *tomorrow's* prompts replace it as volume grows. Full design: `our-notes/decisions-2026-11-20.md` §4–5. Open work: a starter bank of 30 prompts with estimated spreads (also the test of AI-key believability); a clickable Mid-o-meter prototype.

## Dropped — don't revive

Teammate Chain (NBA Hoop Connect) · Hot Take % (Pollster) · Category Wager (Bloomberg Pointed) · Know Your Squad (askUs) · Daily Unfold · the guess-the-year ideas · Split Second (day-2 gate). Dead Center was merged into Mid, not dropped.

## Open decisions

Friends' gut checks on the new shortlist · update the Master Plan's Game ideas tab (still shows archived first-pass scores) · is "fun with just our friends" a hard requirement for v1? · is a sports-only audience OK? · will we moderate player-written content? (Fake Out stays parked until this is answered) · business or passion project? · the one-word target feeling · confirm the kill rule (proposed: D7 < 10% after 200 players and 3 rounds of changes → move on) · first audience · clone plan · when to lock a name.

## Next steps

1. **Gut check** on the shortlist one-liners (no scores shown) — Chris, and Loten again on the new list.
2. **Paper tests** for the top two or three: Mid ("country starting with P, aim for the middle"), Milk Run (one familiar-city map), Zoom Lock (printed crops in the chat). Gate: people ask for tomorrow's puzzle unprompted.
3. **Ugly prototype** with ~20 friends. Gate: friends replay unprompted.
4. **Friends beta** (100–200 players). Gate: D7 ≥ 10% and sharing climbing.

## Which file is canonical for what

| Question | File |
| --- | --- |
| What's the current state? | this file |
| What's the live ranking and how was it derived? | `our-notes/clean-rerun-2026-11-20.md` |
| What did the team actually say? | `our-notes/gut-checks-2026-11-20.md` |
| What was decided, and why? | `our-notes/decisions-2026-11-20.md` |
| The design principles | `principles.md` |
| Everything else | `INDEX.md` |
| Archived scores (void) | `our-notes/archive/` |
