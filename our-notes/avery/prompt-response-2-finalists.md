# Prompt Response 2: the 2 finalists

Date: 2026-11-20
Source: `prompt-response-2-cards.md` (Stages 3–5 in full: draft cards, the Stage 4 narration, the computed day-1 checks). Stages 0–2 and the human gate are in `prompt-response-2.md`.
Prompt: `prompt-generate-game-ideas-v2.md`. This is the prompt's "-six-games" companion, renamed because the gate approved 2 cards.
Status: Awaiting human pick. No ranking, scoring or recommendation has been made (Stage 5). Cards are in the order the gate listed them.

These are the 2 revised cards after the Stage 4 adversarial pass. Every player-feel finding behind them is a hypothesis for the human paper test, not a result.

---

# Contain the Spread
One-liner: A glow creeps across a small grid one step after every wall you drop; race it with one chill wall per turn and seal it off losing fewer cells than par.
Target feeling (1 word) / MDA aesthetics (2–3): Relief / Challenge, Fantasy (holding the line), Fellowship.
Closest games: **enclose.horse** (https://enclose.horse/) is a daily with a wall budget where you enclose a stationary horse for maximum area in one submission. Here the threat moves after every wall, so the skill is timing and triage; code rejects any board where pre-placed walls come close to par (see content plan). If paper testers still fence statically, it is enclose.horse (see Known weakness). **Queens / Pips** (`sources/articles/linkedin-games-2024-2025.md`, `sources/articles/nyt-pips-2025.md`): both are static placements with one unique answer; here the board changes after every tap, there are many valid seals, and you're scored against a solver optimum. Firefighter problem (Hartnell 1995) is the underlying maths [from memory].
Puzzle model: one shared board a day, not the Pips variant (principles.md #3).
Daily loop (2–5 min, minute by minute): 0:00 today's 7×7 board: rocks, glow, ⭐ lantern, and the cells the glow will take next shown as a faint **ghost preview**, so turn order reads without a tutorial (topics/onboarding-and-mobile-ux.md, "show, don't tell"). 0:00–0:30 first wall; the glow steps into its ghost cells and new ghosts appear. 0:30–2:30 one wall per turn (no passing, no undo) until it's sealed. 2:30–3:00 reveal: your cells lost against par, the par line replayed beside yours, "% who saved the lantern", the crowd's most common first wall. 3:00 share.
The risk/reward choice (once a day): **The lantern: chase or fence.** One cell can't be walled. Every board offers a safe line (fence the gaps far from the glow; it always seals, but gives up the lantern) and a chase line that saves it (walls right on the front, where one mis-ordered wall lets the glow out). A lost lantern counts as 4 cells lost. From Wednesday, code requires that one wrong wall on the chase line costs at least as much as the safe line, so the bet is real. Mon–Tue the lantern sits on the par line, to teach.
Scoring (why it's skill, not luck — and how a player could try to game it): Score = cells lost (+4 if the lantern is lost), lower is better. Par = the solver minimum. Walls are free but one per turn, so the only way to beat par is to read distances and race the front. Static fencing is legal but scores visibly worse (computed day 1: fence 9 + 4 = 13; tight 6; par 3). Gaming: an external solver (no defence beyond friend leagues and percentiles, topics/scoring-and-game-theory.md); posted par lines are mitigated by no answer in titles or metadata (topics/community-and-live-ops.md). Prototype the +4 lantern weight on a spreadsheet first (principles.md #10).
Share card (write the actual card text; no spoilers):
```
Contain the Spread #1 · Mon
🔥🔥🔥 3 cells lost (par 3) ✅
⭐ lantern saved · sealed on turn 3
<link to today's board>
```
Why day 30 is different from day 1: weekday spread rules (Mon–Tue 4 neighbours; Wed wind; Thu two sources; Fri a pulse every 3rd step; Sat 8 neighbours; Sun 9×9 mixed), and Sat only ships if the solver's par is within 8 cells of the board's best "walking the line" result, so it doesn't feel like magic. Board shapes come from cave, river and maze templates as well as rooms. Stats: lanterns saved, average over par, best week.
Content plan for 365 puzzles (where they come from, what code verifies, who picks, and the estimated human minutes per puzzle): The generator draws a template, rock, source and lantern. The solver computes par, the par line, the safe line, the lantern line and the breach cost. Code rejects a board if: it can't be sealed; **the static-fence score (best result using only walls placed ≥2 steps ahead of the glow) is within 2 cells of par** (the enclose.horse guard); from Wednesday, the walk-the-front heuristic hits par; or the breach cost is below the safe line. A human plays 3 survivors on a phone and picks 1: **~10 min per board** [estimate, untested], ≈ 70 min per weekly batch, 30-day buffer (topics/content-pipelines.md; ≤30 min rule, topics/community-and-live-ops.md). There's no text, no data licence and no answer box, so moderation is near zero. The brute-force solver took ~5–40 s on 7×7 boards in this session; 9×9 will need a better solver before Sunday boards exist.
First audience: Queens / Zip / enclose.horse players; r/WebGames (topics/sharing-and-virality.md).
Kill rule (what result in a 3-day paper test would end this idea): 6 testers, 3 boards (printed, with Avery moving the glow, or a 1-evening HTML grid). Kill if on day 3 most testers still fence the gaps instead of chasing, or if the median cells over par doesn't fall from day 1 to day 3 (no learnable skill), or if fewer than 2 of 6 ask for day 4 (topics/metrics-and-testing.md, validation ladder).

**What changed:**
- Scoring went from walls used to cells lost, because walls-used rewarded the static fence (optimiser, computed on the day-1 board).
- Added the ghost preview of the next step, because turn order wasn't readable (day-1 player).
- The lantern became an explicit chase-or-fence bet worth 4 cells, with a breach-cost check from Wednesday, because on day 1 it read as decoration (day-1 player) and later as a side effect (day-30 regular).
- Added generator filters: a static-fence guard, an anti-"walk the front" filter from Wednesday, and a Saturday fairness cap (optimiser, day-30 regular).
- Added non-room templates (day-30 regular). Removed passing (walls are free, so passing is never better).

**Known weakness:** It is a deterministic, perfect-information puzzle. A solver plays it perfectly, and the "risk" is only self-doubt about your own line, not chance. On the actual day-1 board the lantern is saved by every line except the doorway fence, so the risk/reward choice isn't felt until Wednesday. If paper testers fence statically even under cells-lost scoring, the game is enclose.horse with a timer and should be cut, per the gate. Whether a human can *find* the race line, or only admire it in the replay, is unknown. If they can't, par reads as "the computer's number".

---

# Rule Probe
One-liner: A hidden rule sorts strips of shapes into YES and NO; test strips of your own to probe it, then prove you've cracked it by sorting 5 fresh strips. Fewer probes scores higher.
Target feeling (1 word) / MDA aesthetics (2–3): Aha / Discovery, Challenge, Fellowship.
Closest games: **Zendo** (Looney Labs, multiplayer, a human sets the rule); no daily solo version found in Stage 2. **Queens / Pips** (`sources/articles/linkedin-games-2024-2025.md`, `sources/articles/nyt-pips-2025.md`): deduction from constraints you can see; here the constraint is hidden and you induce it from experiments.
Puzzle model: one shared rule a day, not the Pips variant (principles.md #3).
Items: a strip of 1–4 glyphs; 3 shapes × 3 colours × 2 fills = 18 glyphs. Colours come from a colour-blind-safe palette with an optional letter mark (R/B/Y), so colour is never the only cue (topics/onboarding-and-mobile-ux.md).
Daily loop (2–5 min, minute by minute): 0:00 YES and NO trays with 2 examples each. **Tap any example to copy it into the test strip and edit it**, so the first probe is one tap away and strip length and order are learned by doing. 0:15–2:00 probe: each tested strip drops into a tray. 2:00 Call it. 2:00–2:30 sort 5 fresh strips. 2:30–3:00 reveal: the rule in the editor's words, 3 highlighted example strips showing it, "fewest possible", the crowd's most common first probe. 3:00 share.
The risk/reward choice (once a day): **When to Call it.** Each probe costs 1; each mis-sorted test strip costs 2. A wrong call costs about 6, so calling is a bet you weigh against your confidence; it bites hardest on Thu–Sun rules. The 2-per-error weight is to be tested on a spreadsheet before the prototype (principles.md #10).
Scoring (why it's skill, not luck — and how a player could try to game it): Score = probes + 2 × errors, lower is better. The share card grades you against the crowd (percentile, provisional until end of day). The solver's "fewest possible" is shown only in the reveal, not as par up front. Skill = choosing probes that split your hypotheses, plus calibrated calling. Gaming: an enumerating script (no public leaderboard; friend leagues and percentile bands only, topics/scoring-and-game-theory.md); a posted rule (no answer in titles, metadata or notifications; one spoiler-tagged daily thread, topics/community-and-live-ops.md).
Share card (write the actual card text; no spoilers):
```
Rule Probe #1 · Mon
🔍🔍 2 probes · ✅✅✅✅✅ 5/5
fewer probes than 61% of players
<link to today's rule>
```
Why day 30 is different from day 1: complexity ramps through the week by solver minimum probes (Mon 1–2 … Sun 5–6). **Rule families rotate across weekdays**, and no family repeats within 14 days, so the family can't be guessed from the weekday. A new glyph set (e.g. arrows, dice faces, moons) arrives every 8 weeks as a "season", so a rule like "points left" becomes possible. There's a personal "rules cracked" log.
Content plan for 365 puzzles (where they come from, what code verifies, who picks, and the estimated human minutes per puzzle) — **conditional 4h:** rules are code predicates in a ~10-primitive DSL over strips (`any(red)`, `count == 2`, `all_different(shape)`, `first.shape == last.shape`, `any(red & triangle)` …). One shared item generator per glyph season. Code enumerates expressions up to complexity 4 and keeps a rule only if: (1) its truth table on 5,000 random strips differs from every rule in the last 180 days; (2) 30–70% of strips are YES; (3) the solver's minimum probes from the starting examples hits the weekday target; (4) the 5 test strips (3 that separate the rivals + 2 random) separate it from every consistent rival up to complexity 4; (5) **the rule can be said in ≤8 plain English words**, a human check that cuts "computer's rules". A human picks 1 of 5 survivors per day, plays it once and writes the reveal sentence: **~10–15 min per rule** [estimate, untested], ≈ 1.5 h per weekly batch, 30-day buffer. A hand-written special rule fits in 30 min. A new glyph season is a one-off ~1–2 days of work, not per-puzzle time.
**Day-1 puzzle (conditional 4c):** unchanged from the draft. The rule is *contains a red glyph*, and it was visible in 1 computed optimal probe (2 in the day-1 narration), within the 2–3 the gate asked for.
First audience: Zendo and board-game players, logic-puzzle subreddits, Clues by Sam players (sources/articles/clues-by-sam.md).
Kill rule (what result in a 3-day paper test would end this idea): Wizard of Oz in DMs. A tester texts a strip and Avery replies YES/NO from the predicate. Kill if, on day 2 or 3, more than 2 of 6 testers give up or pass 8 probes without cracking it; or if most testers answer "no" to "was the rule fair?" (the fairness question from sources/papers/llm-connections-puzzle-generation.md); or if fewer than 2 of 6 ask for day 4.

**What changed:**
- Par is no longer shown up front; you're graded against the crowd, and "fewest possible" moves to the reveal, because the theoretical minimum punished caution (day-1 player).
- Tap-to-copy examples into the test strip, because building a strip from scratch was the first hesitation (day-1 player).
- Rule families now rotate across weekdays with a 14-day no-repeat, and glyph sets change by season, because the routine flattened early-week days (day-30 regular).
- Added the ≤8-plain-words filter and 3 highlighted reveal examples, because some grammar rules felt arbitrary (day-30 regular).
- Test strips are 3 that separate rivals + 2 random, so the test doesn't leak the rival set; there's no public leaderboard (optimiser).
- Added a colour-blind-safe palette with letter marks.

**Known weakness:** The whole puzzle is one sentence. A single "red lol" in a group chat ends someone's day, and a 30-line script plays it perfectly. Spoiler etiquette (topics/community-and-live-ops.md) is the only defence. Conditional 4c is met only for the day-1 rule. Sat–Sun rules at 5–6 minimum probes may stall new players, and that's untested. The call-it bet may be near-free on easy days. The 10–15 min per rule is an estimate, and so is whether a 10-primitive DSL can produce 365 rules a year that pass the ≤8-words filter and still feel like a person's idea. If paper testers say the reveal felt arbitrary, the content engine is the problem, not the mechanic.

---

## What distinguishes them

The two finalists share an engine shape and differ in what the player does. Both are trivia-free and language-light. Both are generated by code and checked by a solver, with an estimated ~10–15 human minutes per puzzle, and neither needs a data licence. **Contain the Spread** is spatial, turn-by-turn containment: you react to a threat that moves after every tap, and its content engine is a board generator plus a search solver. Its main risk is drift toward a static fence (enclose.horse with a timer), and whether humans can find the race line or only admire it in the replay. **Rule Probe** is induction: you design experiments to discover a hidden rule, and its content engine is a rule DSL plus an item generator with a human-written reveal sentence. Its main risk is day-30 flattening into a binary-search routine, rules that feel like the computer's rather than a person's, and an answer short enough to spoil in four letters. No ranking or recommendation is made here (Stage 5).

**Questions for Avery, Chris and Loten:**
1. Your gut ranking of the two.
2. Which one to paper-test first. Both kill rules above are written for a 3-day, 6-tester test.
