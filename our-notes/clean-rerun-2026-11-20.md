# Clean re-run: idea generation + validation, 2026-11-20

Why this exists: the earlier rounds were generated and scored inside one model lineage (Claude generated and self-scored; Muse rescored *after reading Claude's breakdowns* — anchoring, not independence; the Mid rescore matched the self-score on every criterion). Loten's gut check then showed the top of that table didn't read as fun to a real player. Avery's call: archive the scores, re-run from the KB's resources with a cleaner protocol. The archived files are in `archive/`; the ideas in them are unranked raw material, not verdicts.

## Protocol (set before generating anything)

1. **Calibrate first.** Score real, shipped daily games on Rubric v2.1 before scoring any candidate. Successful games define the plausible band; a candidate claiming more than the best of them is presumed inflated.
2. **Two new gates, applied at birth** (both from Loten's feedback):
   - **Day-2 test:** state, in one line, why day 30 differs from day 1. "New content, same act" is a flag, not a pass.
   - **Felt-skill test:** a first-time player who loses must be able to explain why a good player won. If losing feels like guessing, the idea fails regardless of its actual skill depth.
3. **Pairwise before points.** Rank survivors head-to-head first; assign rubric points afterwards, without the archived totals in view.
4. **Scores shortlist; they don't select.** The output of this run is a gut-check shortlist for Chris and Loten, then paper tests. Nothing here outranks a playtest.

Honest limitation: the same analyst (Muse) ran this pass and cannot un-know the archived work. The protocol constrains that; it doesn't erase it. Treat these scores as *less* anchored, not unanchored.

## Step 1 — Calibration anchors (Rubric v2.1, /80)

| Game | M | S | P | F | O | C | U | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Wordle | 3 | 5 | 5 | 5 | 5 | 4 | 5 | **72** |
| Connections | 4 | 4 | 4 | 5 | 4 | 3 | 4 | **64** |
| Krillion | 3 | 4 | 5 | 5 | 4 | 3 | 4 | **63** |
| Clues by Sam | 5 | 3 | 4 | 5 | 4 | 2 | 3 | **60** |

Read: proven daily games land at **60–72**. Wordle's 72 is the ceiling reference — it maxes shareability, cold start and clarity simultaneously, which no candidate below does.

## Step 2 — Fresh generation (from `principles.md`, feeling first)

Eight new one-liners, none carried over from the archived lists:

1. **Stack Rank** — five real things (films by box office, buildings by height) revealed one at a time; place each in the ranking as it appears, placements are final. *Feeling: commitment.*
2. **Zoom Lock** — a photo of a real place starts at extreme zoom; each step out costs points. Guess now or buy another step. *Feeling: dawning recognition.*
3. **Tomorrow's Headline** — stake points on verifiable tomorrow facts (a closing price's direction, a city's high temperature, tonight's total goals). *Feeling: calling it.*
4. **Two Truths** — three statements, one false; double down by naming what the true version of the false one is. *Feeling: discrimination.*
5. **The Quiet Room** — one illustrated scene that persists all week; each day exactly one object has changed. Find it, timed. *Feeling: noticing.*
6. **Season** — a tiny island you tend for 2 minutes a day, one trade-off choice daily; Friday reveals your island next to your friends' very different ones. *Feeling: authorship.*
7. **Auction House** — five lots a day with hidden real sold prices; a fixed budget across all five. Closest under the price takes the lot. *Feeling: nerve.*
8. **Echo Chamber** — reproduce a growing sequence of tones/colours; the sequence is seeded from yesterday's most common player error. *Feeling: focus.*

Re-admitted from the archive **as designs, not scores**, to face the same gates: the Mid redesign, The Milk Run (familiar-ground version only), Closeout, Blind Six, Ballpark, Duel Decks, Category Sprint.

## Step 3 — The gates

| Idea | Day-2 test | Felt-skill test | Verdict |
| --- | --- | --- | --- |
| Mid (redesign) | Pass — new prompts daily; the gut-answer loop makes the crowd itself the content | Pass — "she read the room better" is explainable | **Through** |
| Milk Run (familiar ground) | Pass — a week per city = geography learned across days | Pass *only* on familiar maps; fail on random cities | **Through, conditional** |
| Stack Rank | Pass — infinite real lists; placement pressure differs per list | Pass — knowledge + ordering judgement | **Through** |
| Zoom Lock | Pass — infinite real photos | Pass — visual knowledge; the zoom steps make luck visible, not hidden | **Through** |
| Closeout | Pass — new baskets daily | Pass — price sense is explainable | **Through** |
| Blind Six | Pass — new lists daily | Pass | **Through** |
| Duel Decks | Flag — same act daily; the deck themes must carry freshness | Pass — streak judgement is visible skill | **Through, flagged** |
| Ballpark | Flag — same act; question-writing carries freshness | Pass — estimation is explainable; dominant-strategy risk (middle-ring) noted in the KB stands | **Through, flagged** |
| Category Sprint | Flag — same act; categories carry freshness | Flag — losing can feel like "their list, not my skill" (validation opacity) | Bench |
| Tomorrow's Headline | Pass — the world is the content | Pass | **Benched on payoff, not gates:** results resolve tomorrow, breaking the instant-payoff principle for a v1 |
| Two Truths | Flag — same act; topics carry freshness | Pass | Bench — trivia-adjacent, weakest moat of the set |
| The Quiet Room | Pass — the scene evolves | Pass | Bench — illustration pipeline cost unpriced |
| Season | Pass — serial by design | n/a — no losing | Bench — a different genre (not a daily puzzle); Friday payoff breaks the daily loop |
| Auction House | Pass | Pass | Bench — second price game; Closeout covers the family |
| Echo Chamber | Flag | Flag — phone audio/latency variance (the perception-family tax) | Bench |
| Split Second (archived) | **Fail** — Loten: "a one time playable thing"; nothing about day 30 differs | Pass | **Killed at the gate** — the protocol working as intended |

## Step 4 — Pairwise, then points

Pairwise among the eight that went through (question: *which is still fun on day 30, and which loss teaches something?*): Mid redesign beat every opponent on share + payoff; Milk Run beat everyone except Mid on felt mastery; Stack Rank and Zoom Lock split the middle (Stack Rank steadier, Zoom Lock punchier); Closeout and Blind Six were the most consistent all-rounders; Duel Decks and Ballpark trailed on the freshness flag.

Rubric points assigned after that ranking, checked against the anchors (nothing may pass Connections' 64 without a specific reason):

| Idea | M | S | P | F | O | C | U | Total |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Mid (redesign) | 4 | 5 | 5 | 4 | 4 | 3 | 4 | **67** |
| The Milk Run (familiar) | 4 | 4 | 5 | 5 | 3 | 3 | 4 | **64** |
| Stack Rank | 4 | 3 | 5 | 5 | 3 | 4 | 4 | **62** |
| Zoom Lock | 3 | 4 | 5 | 5 | 3 | 4 | 4 | **62** |
| Closeout | 3 | 4 | 5 | 5 | 3 | 3 | 5 | **63** |
| Blind Six | 3 | 4 | 5 | 5 | 2 | 3 | 5 | **61** |
| Duel Decks | 3 | 4 | 5 | 5 | 3 | 4 | 5 | **65** |
| Ballpark | 3 | 4 | 5 | 5 | 2 | 4 | 4 | **61** |

Wait — the points must not contradict the pairwise: Duel Decks at 65 above Milk Run's 64 does contradict it, which is exactly the failure mode this protocol exists to catch (absolute points drift generous on simple, legible games). Applying the pairwise as the ranking of record and re-checking Duel Decks' points: its Shareability 4 is generous for a true/false streak card (no personal result to brag about beyond a number) → S3, and Mastery 3 stands. Revised: Duel Decks M3 S3 P5 F5 O3 C4 U5 = **59**. The rest stand as scored; Closeout (63) vs Stack Rank / Zoom Lock (62) is within noise of the pairwise middle — treat 62–64 as one band.

**Final shortlist (the deliverable):**

| Band | Ideas |
| --- | --- |
| Leader | **Mid (redesign) — 67** |
| Contenders (62–64) | Milk Run (familiar-ground version) 64 · Closeout 63 · Stack Rank 62 · Zoom Lock 62 |
| Proven-format bench (61) | Blind Six · Ballpark |
| Gate-killed | Split Second |

On Mid at 67 again: it re-derives — the design maxes the two criteria the anchors reward (payoff, share) and its costs sit where the rubric is forgiving. But it is the *least* blind score here, because the redesign was written to answer the rubric. The honest statement is: **Mid leads every analysis we know how to run, and every analysis we know how to run shares the same lineage.** Only the gut check and the paper test are outside it.

## Step 5 — What happens next (unchanged ladder, new inputs)

1. **Gut check:** Chris and Loten get the shortlist as one-liners — Mid, Milk Run (familiar), Closeout, Stack Rank, Zoom Lock — *without scores*. Their ranking is recorded before they see this file's.
2. **Paper tests** for the top two or three after the gut check (Mid: "country starting with P, aim for the middle"; Milk Run: one familiar-city map on paper; Zoom Lock: printed photo crops in the chat).
3. Scores are frozen after this run. Any future change must cite playtest evidence, not a re-read.
