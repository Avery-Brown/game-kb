# Prompt Response 2: Stages 3–5 (cards for the 2 approved finalists)

Date: 2026-11-20
Prompt: `prompt-generate-game-ideas-v2.md`, Stages 3–5.
Input: the 2 finalists approved under "## Human gate decision" in `prompt-response-2.md` (Contain the Spread, Rule Probe), their Stage 2 survivor entries (1 and 4), audit rows 1 and 4, and conditionals 4c and 4h. The other 10 survivors were cut at the gate and are not used here.
Run by: Claude Code (Opus 5.5) in a fresh session. This session did not generate the ideas (Stages 0–2 ran in other sessions), so Stage 4 plays them as a stranger would.
Companion: `prompt-response-2-finalists.md` (the 2 revised cards and the Stage 5 summary only).

**Two kinds of evidence, kept apart.** *Computed* numbers come from two throwaway Python scripts written in this session and not committed: a brute-force containment solver for the day-1 board, and a 76-rule toy grammar for the day-1 rule. They are facts about those boards and that toy grammar only. Everything about how a player *feels* or *does* is a **hypothesis for the human paper test, not a result**. LLMs are poor judges of puzzle difficulty and feel (`sources/papers/llm-connections-puzzle-generation.md`: the authors used embeddings for difficulty because "LLMs were bad at judging" it), which is why the narration below is written out in full rather than summarised.

---

## Stage 3: draft cards (both written before any Stage 4 work)

### Draft 1: Contain the Spread
One-liner: A glow creeps across a small grid one step per turn by a rule you can see; drop one chill wall per turn and seal it off in fewer walls than par.
Target feeling (1 word) / MDA aesthetics (2–3): Relief / Challenge, Fantasy (holding the line), Fellowship.
Closest games: **enclose.horse** (https://enclose.horse/) is a daily with a wall budget where you enclose a stationary horse for maximum area in one submission. Here the threat moves after every wall, so the skill is timing and triage. A design where all walls could be placed before the first spread *is* enclose.horse. **Queens / Pips** (`sources/articles/linkedin-games-2024-2025.md`, `sources/articles/nyt-pips-2025.md`): both are static placements with one unique answer checked at the end; here the board changes after every tap, there are many valid seals, and you're scored against a solver optimum. Firefighter problem (graph theory, Hartnell 1995) is the maths behind it [from memory].
Puzzle model: one shared board a day, not the Pips tiered variant, because "I lost 3, you lost 9" only means something on the same board (principles.md #3; topics/process-and-ideation.md asks cards to state this).
Daily loop (2–5 min, minute by minute): 0:00 the link opens on today's 7×7 board: grey rocks, one glowing cell, one ⭐ lantern, and the rule as a single icon ("1 wall, then it spreads to its 4 neighbours"). 0:00–0:30 first tap drops a wall and the glow steps. 0:30–2:30 one wall, one step, until the glow has nowhere left to go. 2:30–3:00 reveal: your seal, then the par line replayed step by step, and "% of players who saved the lantern". 3:00 share.
The risk/reward choice (once a day): **The lantern.** One cell per board can't be walled. Saving it means walling close to the glow, where one mis-ordered wall lets it out. Fencing the doorways far from the glow is safe but gives the lantern up. A saved lantern puts ⭐ on the share card and takes 2 off your score.
Scoring (why it's skill, not luck — and how a player could try to game it): Score = walls used to seal it (lower is better), with cells lost as the tie-break; par = the solver's minimum walls. There's no randomness after the board is published; the skill is reading distances (how many steps until the glow reaches each gap) and ordering walls. Gaming: replaying a solver's line, and posted par lines (topics/scoring-and-game-theory.md, "answer sites"). Friend leagues and percentile bands, not a global top 100.
Share card (write the actual card text; no spoilers):
```
Contain the Spread #1 · Mon
🧊🧊 sealed in 2 walls (par 2)
🔥 9 cells lost · ⭐ lost
<link to today's board>
```
Why day 30 is different from day 1: the spread rule changes by weekday (Mon–Tue 4 neighbours; Wed wind, no spreading upwind; Thu two sources; Fri a pulse every 3rd step that spreads twice; Sat 8 neighbours on a rock-heavy board; Sun 9×9 mixed). Boards grow from 7×7 to 9×9. Personal stats: lanterns saved, average over par.
Content plan for 365 puzzles (where they come from, what code verifies, who picks, and the estimated human minutes per puzzle): A generator stamps rooms and corridors from templates, adds random rock, a source and a lantern. A solver computes par, the par line, the lantern line and the breakout cost, and rejects boards that can't be sealed or that are trivially sealed. A human plays 3 candidates on a phone and picks 1. **~10 min per board** [estimate, untested]; weekly batch of 7 ≈ 70 min; 30-day buffer (topics/content-pipelines.md, topics/community-and-live-ops.md 30-min rule). No text, no data licence, no moderation surface.
First audience: Queens / Zip / enclose.horse players; r/WebGames (topics/sharing-and-virality.md).
Kill rule (what result in a 3-day paper test would end this idea): 6 testers, 3 printed boards, Avery moves the glow by hand. Kill if fewer than 2 of 6 ask for day 4, or if on day 3 most testers still fence doorways (static play).

### Draft 2: Rule Probe
One-liner: A hidden rule sorts strips of shapes into YES and NO; build test strips to probe it, then prove you've cracked it by sorting 5 fresh strips. Fewer probes scores higher.
Target feeling (1 word) / MDA aesthetics (2–3): Aha / Discovery, Challenge, Fellowship.
Closest games: **Zendo** (Looney Labs, multiplayer, a human master sets the rule); no daily solo version found in Stage 2. **Queens / Pips**: both are deductions from constraints you can see; here the constraint itself is hidden and you induce it from experiments.
Puzzle model: one shared rule a day (not the Pips variant); the conversation is "how many probes did you need?".
Items: a strip of 1–4 glyphs. Each glyph is one of 3 shapes (circle, triangle, square) × 3 colours (red, blue, yellow) × 2 fills (solid, hollow) = 18 glyphs. No words, no trivia, no data source.
Daily loop (2–5 min, minute by minute): 0:00 two trays, YES and NO, with 2 example strips each; a palette of 18 glyphs and an empty strip with a Test button. 0:15–2:00 build a strip, tap Test, and it drops into YES or NO. 2:00 tap **Call it**. 2:00–2:30 sort 5 fresh strips. 2:30–3:00 reveal: the rule in plain English, the fewest probes possible, crowd stats. 3:00 share.
The risk/reward choice (once a day): **When to Call it.** Each probe costs 1; each mis-sorted test strip costs 2. Calling early is a bet on your hypothesis.
Scoring (why it's skill, not luck — and how a player could try to game it): Score = probes + 2 × errors, lower is better; par = the solver's minimum probes. Skill = choosing probes that split your hypotheses. Gaming: a script that enumerates the rule grammar; posting the rule in a group chat.
Share card (write the actual card text; no spoilers):
```
Rule Probe #1 · Mon
🔍🔍 2 probes (par 1)
✅✅✅✅✅ 5/5 sorted
<link to today's rule>
```
Why day 30 is different from day 1: rule complexity ramps Mon → Sun (one attribute → two-part → counting → position and order). Personal "rules cracked" log; the crowd's most common first probe.
Content plan for 365 puzzles (where they come from, what code verifies, who picks, and the estimated human minutes per puzzle) — **conditional 4h:** Rules are code predicates in a small DSL over strips (`any(red)`, `all(hollow)`, `count == 2`, `all_different(shape)`, `first.shape == last.shape`, `any(red & triangle)` …, about 10 primitives). One shared item generator draws random strips. Code enumerates DSL expressions up to complexity 4 (thousands of candidates) and keeps a rule only if: (1) it disagrees with every rule used in the last 180 days on a 5,000-strip truth table; (2) 30–70% of random strips are YES; (3) the solver's minimum probes from the 4 starting examples hits the weekday target (Mon 1–2 … Sun 5–6); (4) the 5 test strips separate it from every rival consistent with the starting examples, up to complexity 4. A human picks 1 of 5 survivors per day, plays it once and writes the one-line English reveal: **~10–15 min per rule** [estimate, untested], ≈ 1.5 h per weekly batch. A hand-written special rule (one DSL line plus a check run) fits inside 30 min.
**Day-1 puzzle (conditional 4c, rule visible in 2–3 probes):** Rule: *contains a red glyph*. YES examples: [red solid circle, blue solid triangle]; [red hollow triangle]. NO examples: [blue hollow square, yellow solid circle]; [yellow hollow triangle]. Test strips: [blue solid circle] NO · [red solid square, yellow solid triangle] YES · [yellow solid circle, yellow hollow circle] NO · [blue hollow square, red hollow circle] YES · [blue solid triangle] NO. *Computed* on the 76-rule toy grammar: the 4 examples leave 2 rules ("contains red", "no yellow"); one probe (a lone blue circle) separates them; 3 of the 5 test strips also separate them.
First audience: Zendo and board-game players, logic-puzzle subreddits, Clues by Sam players (sources/articles/clues-by-sam.md).
Kill rule (what result in a 3-day paper test would end this idea): Wizard of Oz in DMs: a tester texts a strip ("red circle, blue triangle") and Avery replies YES/NO from the predicate. Kill if, on day 2 or 3, more than 2 of 6 testers give up or pass 8 probes without cracking it.

---

## Stage 4: adversarial pass (a lint check, not a playtest)

### Contain the Spread

The day-1 board this pass plays (7×7; `#` rock, `G` glow, `★` lantern; rows top to bottom):
```
. . . . . . .
. # # . # # .
. # . . ★ # .
. # . . . . .
. # G . . # .
. # # # # # .
. . . . . . .
```
*Computed* by the solver (cells lost / walls): **doorway line** (wall the top gap, then the right gap) 9 lost / 2 walls, lantern lost. **Tight room line** (the two cells just inside the gaps) 6 / 2, lantern saved. **Race line** (wall the row above the glow, one cell ahead of it each turn) 3 / 3, lantern saved: the minimum cells lost. Minimum walls to seal = 2. Whatever the first wall, the best you can still reach is 6 lost or better; a breakout (one gap left open) loses 32–34 of the 35 open cells.

**(a) Day-1 player.**
> The link opens on a small grid: grey rocks shaped like a room, one orange cell glowing in its bottom-left corner, a star up and to the right. Two gaps in the room's wall, top and right. The only text is "1 wall, then it spreads." I hesitate: does it move first or do I? I tap the top gap, because that's where things escape. The glow steps right and up; now it's three cells. Okay, it moves after me. I tap the right gap. The glow fills toward the star and swallows it. I didn't know the star could be lost; I thought it was decoration. Two more steps and the room is full. Sealed, 2 walls, par 2. Fine, I matched par. Then the replay shows another line, walls dropped right on top of the glow, racing it along the row, losing only 3 cells. Why doesn't that count for more? I feel a bit cheated, but I want to try the race tomorrow.

Hypotheses for the paper test: turn order (wall, then spread) isn't readable from a static board; the lantern reads as decoration until it's lost; a par that the cautious line matches makes the better line feel unrewarded.

**(b) Day-30 regular.**
> A month in. Mondays and Tuesdays are one move now: find the front, wall the cell just ahead of it on the side it's heading, repeat. I call it walking the line, and it gets the low-loss seal on most early-week boards. I don't look at doorways any more. The lantern used to make me nervous; now I know it usually sits just behind the walking line, so saving it is a side effect, not a choice. What's still alive: Wednesday wind, where my trick breaks because the right wall often looks wasted, and Thursday's two sources, where I pick which fire to let grow. Saturdays with diagonal spread feel unfair. I lose 20 cells and the par replay looks like magic. And the rooms all look alike: rectangles with two or three gaps. I'd like a board that doesn't look like a floor plan. I still play, but by habit.

Hypotheses: a "walk the front" heuristic may hit par on simple-rule days; lantern placement could become predictable; 8-neighbour spread may outrun one wall a turn and feel arbitrary; template rooms may look the same.

**(c) Competitive optimiser.**
> The score is walls used, so I want the fewest walls, not the fewest cells lost. On day 1 the minimum is 2, and the doorway line gets it: plug both gaps, let the room fill. The race line, which loses only 3 cells, uses 3 walls and scores *worse*. So my dominant strategy is to ignore the glow, find the narrowest gaps in the rock and plug them in order of distance. That's a static fence planned before the first step: enclose.horse with a timer. The design doesn't survive this scoring. It does survive if the score is cells lost, because then I must race the front.

Finding: the walls-used score rewards the static fence (computed on the day-1 board: 2 walls for the doorway line vs. 3 for the minimum-loss line). This is the enclose.horse drift the gate flagged, caused by the scoring, not the board. Whether humans find the race line without a hint is a hypothesis.

**Revised card: Contain the Spread**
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

### Rule Probe

**(a) Day-1 player.**
> Two trays: YES holds two strips, NO holds two. Little shapes, red, blue, yellow, some hollow. Below is a palette of 18 glyphs and an empty strip with a Test button. I stare at YES: both have red, but one also has a triangle, and NO has a triangle too, so not triangles. Red? I hesitate over how to build a probe. Can a strip be one glyph? Does the order matter? I tap a red square, just one, Test. YES. Then I notice NO has two yellows, so maybe it's "no yellow". I test a lone blue circle. NO. Two probes; I tap Call it. Five new strips; I sort them in ten seconds, 5/5. Reveal: "Any strip with something red." A small, satisfying click. Then: par 1. One? The replay shows the blue circle alone would have done it. I feel faintly told off for being careful.

Hypotheses for the paper test: the build-a-strip step may be the main hesitation (length, order); a par shown as the theoretical minimum may punish sensible caution; the rule *was* visible within 2–3 probes, as conditional 4c requires (computed on the toy grammar: 1 optimal probe; this player used 2).

**(b) Day-30 regular.**
> I've got a routine. Probe one: a single glyph that differs from a YES example in one attribute. Probe two: change another attribute. It's a binary search with pictures, and on Mondays and Tuesdays I'm done in two probes before I've had a thought. The aha has shrunk to bookkeeping. I've learned the families too: contains X, all X, exactly n, all different. By week three I could often guess the family from the starting examples alone. Thursdays and Fridays, with two-part rules like "a hollow triangle", still click. But twice this month the reveal felt like the computer's rule, not a person's: "all glyphs differ in fill" is true, and nobody would ever say it out loud. The same 18 glyphs every day are starting to look like a spreadsheet. And someone in our group chat posted "red lol" before I'd played.

Hypotheses: one-attribute days may flatten into a routine by week 2–3 (Koster's "figured it out" moment, topics/metrics-and-testing.md); grammar-made rules may feel arbitrary; a one-sentence answer is very easy to spoil.

**(c) Competitive optimiser.**
> The glyph grammar is finite, so I can write it down: a few hundred rules. Each probe should split the rules still consistent in half. On day 1 the four examples leave two rules, so one probe is optimal, and with a simplicity prior I might call it at zero. Under probes + 2 per error, a wrong call costs about 6 (three test strips tell the rivals apart), so I call once I'm about 83% sure. That's a real decision on Thursdays; on Mondays it's free. The true dominant strategy is a 30-line script that enumerates rules and picks the best probe. The design survives among friends, not on a public leaderboard.

Finding: the call-it threshold (call when P(right) > 1 − 1/6, about 83%) is arithmetic from the draft scoring, not a playtest; whether players feel a real decision near it is a hypothesis for a spreadsheet test (principles.md #10). The script exploit is real for any public ranking.

**Revised card: Rule Probe**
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

## Stage 5: stop, for a human pick

The two finalists share an engine shape and differ in what the player does. Both are trivia-free and language-light. Both are generated by code and checked by a solver, with an estimated ~10–15 human minutes per puzzle, and neither needs a data licence. **Contain the Spread** is spatial, turn-by-turn containment: you react to a threat that moves after every tap, and its content engine is a board generator plus a search solver. Its main risk is drift toward a static fence (enclose.horse with a timer), and whether humans can find the race line or only admire it in the replay. **Rule Probe** is induction: you design experiments to discover a hidden rule, and its content engine is a rule DSL plus an item generator with a human-written reveal sentence. Its main risk is day-30 flattening into a binary-search routine, rules that feel like the computer's rather than a person's, and an answer short enough to spoil in four letters. No ranking or recommendation is made here (Stage 5).

**Questions for Avery, Chris and Loten:**
1. Your gut ranking of the two.
2. Which one to paper-test first. Both kill rules above are written for a 3-day, 6-tester test.
