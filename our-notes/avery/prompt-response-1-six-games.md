# Prompt Response 1 — The Six Games

Date: 2026-11-20
Source: `prompt-response-1.md` (full staged output, Stages 0–5)
Prompt: `prompt-generate-game-ideas.md`
Status: Awaiting human pick — no ranking, scoring, or recommendation has been made, per Stage 5.

These are the 6 revised cards from Stage 3, after the Stage 4 adversarial pass. Presented alphabetically to avoid implying a ranking.

---

# Certainty Bet
One-liner: One yes/no question a day — the answer is easy, deciding how much to stake on yourself is the game.
Target feeling (1 word) / MDA aesthetics (2–3): Tension / Challenge, Sensation, Fellowship
Daily loop (2–5 min, minute by minute): Min 0 — read one verifiable yes/no question ("Has a No.1 single ever been knocked off by its own B-side?"). Min 1 — answer Yes or No. Min 1–2 — stake 10, 30, or 60 of today's 100 points. Min 2–3 — reveal, with the source line and what % of players staked high.
The risk/reward choice (once a day): The stake itself — 60 wins big and posts a bold share, 10 protects your weekly total.
Scoring (why it's skill, not luck — and how a player could try to game it): Skill is calibration over time, not single-day knowledge; weekly score rewards well-calibrated staking across 7 different domains. Gaming attempt: always stake 10 to protect rank — countered by calibration scoring, where under-staking a correct answer caps your ceiling.
Share card (write the actual card text; no spoilers):
```
Certainty Bet #42
Today: I KNEW it 🟩 60 staked
Week: ▓▓▓▓░░ 4/5 called right
Only 18% staked big today
```
Why day 30 is different from day 1: You have a personal calibration profile — "you over-stake on music, under-stake on sport" — and Friday questions deliberately hit your weak domain.
Content plan for 365 puzzles (where they come from, what code verifies, who picks): Questions drafted by AI one at a time per `topics/content-pipelines.md`, each must resolve to a single citable source; code verifies the source URL resolves and the answer matches a structured fact table; a human editor picks from 15 drafts/week, 30-day buffer, difficulty ramps Mon (obvious) → Sun (genuinely 50/50 for the crowd).
First audience: Trivia group chats and fantasy league chats who already argue about confidence.
Kill rule (what result in a 3-day paper test would end this idea): If fewer than half of testers change their stake size at least once across 3 days, the core choice is dead — kill it.
Adversarial revision: Day-1 players froze on stake size with no sense of a good week, and day-30 players could learn editor patterns. Weekly scoring was changed from total points to calibration scoring, and the day-1 card now shows a sample week before your first stake.
Known weakness: A binary question has a 50% floor — a lucky guesser can beat a knowledgeable player on any single day, and some players will feel that as cheating even if the week corrects it.

---

# Chrono Five
One-liner: Put five real events in time order, pick one Anchor — get it right for double, wrong for double trouble.
Target feeling (1 word) / MDA aesthetics (2–3): Satisfaction / Challenge, Discovery, Fellowship
Daily loop (2–5 min, minute by minute): Min 0 — five undated event cards appear, shuffled. Min 0–2 — drag them into order; the drag itself is the fun (`principles.md` #1). Min 2 — tap one card as your Anchor. Min 2–3 — reveal slides each card to its true year, one by one (`principles.md` #15, polish the reveal).
The risk/reward choice (once a day): The Anchor — double points if that card is in exactly the right slot, double deduction if it is two or more slots off.
Scoring (why it's skill, not luck — and how a player could try to game it): Partial credit by adjacent-pair accuracy (10 pairs in a 5-ordering, code-computed), so a near-miss order still scores — skill is relative era knowledge, not memorised dates. Gaming attempt: Anchor the "obvious oldest" every day — countered because Anchor only pays on exact slot, and editors seed at least two era-adjacent events daily.
Share card (write the actual card text; no spoilers):
```
Chrono Five #118
Order: 🟩🟩🟨🟩⬜  8/10 pairs
Anchor: 🎯 nailed it
Beat 71% of players today
```
Why day 30 is different from day 1: Themes rotate (inventions Mon, sport Wed, pop culture Fri) and Sunday packs all five within a single decade; regulars develop era heuristics instead of facts.
Content plan for 365 puzzles (where they come from, what code verifies, who picks): Events pulled from a structured dated-events database; code verifies each date, rejects any set where two events are <1 year apart on Mon–Tue (too hard) and enforces the weekly ramp; human editor picks the set and writes the one-line event phrasing, 30-day buffer.
First audience: History-curious Wordle/Connections players, and pub-quiz chats.
Kill rule (what result in a 3-day paper test would end this idea): If testers place cards randomly and still average above 6/10 pairs, the sets are too easy to be a game — kill or rebuild the pool.
Adversarial revision: Day-1 players felt cheated by events 14 months apart, and day-30 players learned to isolate the "weird" trap card first. Mon–Tue sets now enforce a minimum date gap by code, and Anchor payout was changed to exact-slot only with double deduction for 2+ slots off.
Known weakness: Knowledge-gated in a way rarity games are not — a player who simply does not know a domain (e.g., pre-1950 sport) has no compensating skill to use that day.

---

# Deep Cut Daily
One-liner: One prompt, one answer — declare Safe or Rare, then try to name the valid answer nobody else will.
Target feeling (1 word) / MDA aesthetics (2–3): Cleverness / Expression, Challenge, Fellowship
Daily loop (2–5 min, minute by minute): Min 0 — one prompt ("Name a pasta dish"). Min 0–1 — declare Safe or Rare. Min 1–2 — type one answer, validity checked instantly. Min 2–3 — provisional tier shown; final percentile locks at end of day against the full crowd (`topics/scoring-and-game-theory.md`, self-referential rarity fix).
The risk/reward choice (once a day): Safe guarantees a modest fixed score for any valid answer; Rare scores by rarity percentile but scores zero if your answer is invalid or lands in the most-common 25%.
Scoring (why it's skill, not luck — and how a player could try to game it): Skill is crowd-modelling — avoiding focal points (`topics/scoring-and-game-theory.md`) while staying valid. Gaming attempt: typing obscure nonsense hoping it slips through — blocked by the validation pipeline in that topic (normalise, alias table, fuzzy match, cached AI judge, weekly review of rejects); a second attempt, looking up answer sites, is blunted by a 60-second answer timer.
Share card (write the actual card text; no spoilers):
```
Deep Cut Daily #87
Mode: RARE 🎲
Tier: Deep Cut 🐠  — rarer than 91% today
Streak of Rare calls: 3
```
Why day 30 is different from day 1: You learn the crowd, not the categories — you develop a personal "too obvious / just right / too cute" sense, and themed weeks rotate the skill.
Content plan for 365 puzzles (where they come from, what code verifies, who picks): Prompts drafted in batches, human editor picks and sequences them Mon easy/familiar → Sun niche; code verifies each prompt has a pre-seeded reference answer pool of at least 40 valid answers (from a reference corpus, not live players) so day-1 rarity is not pure noise; validity lists reviewed weekly.
First audience: The existing Krillion / Pointless-loving group-chat crowd — built for a fantasy league chat archetype.
Kill rule (what result in a 3-day paper test would end this idea): If in a 20-person paper test the same answer wins Rare on 2 of 3 days, the prompt pool has a dominant focal answer — kill that pool design.
Adversarial revision: Day-1 players had no feedback until end of day, and day-30 players could reuse a private bank of obscure answers. Added a provisional tier at submit time (against the seeded reference pool), with the final percentile still locking at end of day; prompts are now editor-checked against a "repeat-in-spirit" log.
Known weakness: Cold-start rarity is inherently noisy — with a small player base the percentile is unstable, and the game is materially worse at 200 players than at 20,000. It needs the crowd it is trying to attract.

---

# Draft 3, Clear the Bar
One-liner: Draft three players from an eight-man board — together they must beat a hidden historical stat bar.
Target feeling (1 word) / MDA aesthetics (2–3): Ownership / Fantasy, Challenge, Fellowship
Daily loop (2–5 min, minute by minute): Min 0 — a stat is named ("Points in a single NBA season") and an 8-player board appears, no stats shown. Min 0–2 — tap 3 to draft, in any order. Min 2 — optionally use your one Cut: drop a pick and take a remaining player, blind. Min 2–3 — reveal counts up each player's real total against the Bar.
The risk/reward choice (once a day): The Cut — you may replace one pick after drafting, but you must cut before you see any totals, so it is pure self-doubt vs. conviction.
Scoring (why it's skill, not luck — and how a player could try to game it): Score is how far your trio clears (or misses) the Bar, banded into tiers; skill is player-era knowledge and portfolio thinking (one safe star + one value pick beats three similar picks). Gaming attempt: always draft the three most famous names — countered because the Bar is calibrated by code to the board so the famous trio sometimes just misses by design.
Share card (write the actual card text; no spoilers):
```
Draft 3 #56 — Points Bar
My trio: 🟩🟩🟨  Cleared by +112
Cut used: ✂️ yes — and it saved me
Top 22% today
```
Why day 30 is different from day 1: Sports and stats rotate (NBA points, NFL passing yards, MLB home runs, EPL goals, a non-sport "chart weeks" board on Fridays), and Sunday boards use only pre-1990 players.
Content plan for 365 puzzles (where they come from, what code verifies, who picks): Boards generated from a licensed / public stats database; code verifies every player's stat, computes all 56 possible trios, and only ships a board where 15–35% of trios clear the Bar (a fairness band, checked before it ships, `principles.md` #17); human editor picks the theme and checks names are recognisable.
First audience: Fantasy sports players — the Fantasy Yappers league is the literal first audience.
Kill rule (what result in a 3-day paper test would end this idea): If testers who know no sport clear the Bar as often as fans do, fandom is not the skill — kill it.
Adversarial revision: Day-1 non-fans recognised only half the board, and day-30 players learned the obvious trio is often a trap. Board fairness band added (15–35% of trios clear) and at least three board players must be non-obvious value picks, verified by code against a fame proxy.
Known weakness: It excludes non-sports players on sports days in a way the other five cards do not, and the Friday non-sport board is a patch, not a fix — audience is narrower by design.

---

# Imposter
One-liner: Nine words, two hidden groups — one word fits both groups on the surface and belongs to neither; find only that word.
Target feeling (1 word) / MDA aesthetics (2–3): Insight / Discovery, Challenge, Sensation
Daily loop (2–5 min, minute by minute): Min 0 — a 3×3 grid of words, no instructions beyond "One word is the imposter. Tap it." Min 0–2 — tap words to test-fit them mentally; you get two free probes that show "fits a group / fits no group" without naming it. Min 2–3 — lock one word; reveal animates the two true groups forming and the imposter left alone.
The risk/reward choice (once a day): Spend both probes early for safety, or save a probe and lock with a bonus if you are right with a probe unspent.
Scoring (why it's skill, not luck — and how a player could try to game it): Score by probes unspent + time band, never by speed alone. Uniqueness is code-proven: a solver checks, per `sources/papers/llm-connections-puzzle-generation.md`, that exactly one word belongs to no valid group and every other word belongs to exactly one — no solver pass, no ship. Gaming attempt: brute-force tapping — locked to one final answer, probes are capped at two, so brute force cannot converge.
Share card (write the actual card text; no spoilers):
```
Imposter #203
⬜⬜⬜
⬜🟪⬜   ← found it, 1 probe to spare
⬜⬜⬜
Harder than 64% of Mondays
```
Why day 30 is different from day 1: Difficulty ramps Mon (imposter fits one group superficially) → Sun (imposter is an overlap word and part of a false group, the two red-herring types from the NYU paper); wordplay / fill-in-the-blank category styles rotate so pattern-learning does not flatten it (`principles.md` #7).
Content plan for 365 puzzles (where they come from, what code verifies, who picks): Pipeline copied from the NYU study — generator builds one group at a time from a candidate pool of 8, editor model renames mismatched categories, embeddings (not LLM judgment) rate similarity / difficulty, human picks 5 from 15; solver verifies exactly one solution; 30-day buffer, weekly review; "did this feel fair?" tracked in beta because the paper never measured fairness.
First audience: Connections players who finish in 90 seconds and want a harder, shorter hit.
Kill rule (what result in a 3-day paper test would end this idea): If more than 1 in 5 testers calls a puzzle "unfair" after seeing the reveal, the red-herring density is wrong — kill this density, not just the puzzle.
Adversarial revision: Day-1 players did not know probes existed, and day-30 players learned the imposter is usually the most pun-like word. Probes are now taught by the board itself on day 1 (two probe pips visible), and Sunday puzzles must pass an additional solver check that the imposter is not the highest-ambiguity word in the grid.
Known weakness: This is the hardest content pipeline of the six — if the generator / solver / human-pick pipeline slips, a single ambiguous puzzle destroys trust in a way a subjective game never risks. Fairness is binary here.

---

# Median Mind
One-liner: Guess a price — but you score on how close you are to what everyone else will guess, not to the price.
Target feeling (1 word) / MDA aesthetics (2–3): Sneakiness / Fellowship, Challenge, Expression
Daily loop (2–5 min, minute by minute): Min 0 — one item with a photo ("A night in this exact Airbnb", "This used car"). Min 0–1 — type your guess of the crowd's median guess. Min 1–2 — optionally nudge: you see yesterday's crowd behaviour ("yesterday the crowd guessed 20% high") as your only hint. Min 2–3 — reveal shows true price, crowd median, and your distance from the median.
The risk/reward choice (once a day): After entering, you may "Shade" — move your guess 10% toward where you think snobs / bargain-hunters will drag the median — for double points if you land closer, zero if you land farther than your original.
Scoring (why it's skill, not luck — and how a player could try to game it): This is the Keynesian beauty contest from `topics/scoring-and-game-theory.md` played at 1–2 levels deep, which is where real players actually reason; skill is modelling the crowd's bias per category, which is learnable. Gaming attempt: always guess the true price — that is a losing strategy by design when the crowd is biased, which is the point; collusion in a single chat cannot move a global median.
Share card (write the actual card text; no spoilers):
```
Median Mind #31
True price: not the point 👀
Me vs the crowd: 🎯 within 3%
Shade: used it, it paid
Crowd guessed 18% high today
```
Why day 30 is different from day 1: Categories rotate and the crowd has category biases you learn (crowds overprice experiences, underprice used goods); your personal "crowd-reading" stats by category become the progression.
Content plan for 365 puzzles (where they come from, what code verifies, who picks): Items sourced from real listings with a captured price and date; code verifies the listing price / a second source agrees within 5%, and rejects items with no stable price; human editor picks items with a "guessable but bias-prone" feel, 30-day buffer; median computed from a seeded reference panel on day 1 of launch until live volume is stable, then live with a minimum-n lock.
First audience: Group chats who already play "guess how much this cost" with listings friends send.
Kill rule (what result in a 3-day paper test would end this idea): If testers say "so I shouldn't guess the real price?" with confusion rather than delight on day 1, the flip is not legible in 30 seconds — kill it.
Adversarial revision: Day-1 players guessed the real price and felt tricked at the reveal, and day-30 players could build a category-bias table. Day-1 reveal now explicitly teaches the flip with your own result, and item selection now requires, by code, that the seeded panel's median differs from the true price by at least 8% — otherwise the day has no game.
Known weakness: The dominant strategy is real and only partly mitigated by category rotation — a disciplined regular can flatten this game faster than any other card here, and its day-60+ life depends on ever-stranger item categories.

---

## What distinguishes them

They split into three mechanics families — *crowd-modelling* (Deep Cut Daily, Median Mind, and in a lighter form Certainty Bet), where the content engine is other players and the main risk is cold-start / crowd-size dependence; *closed, code-verifiable deduction* (Chrono Five, Imposter), where the engine is a structured database / a solver-checked generator pipeline in the style of `sources/papers/llm-connections-puzzle-generation.md` and the main risk is fairness — one bad puzzle breaks trust; and *domain-knowledge drafting* (Draft 3, Clear the Bar), where the engine is a stats database with a code-checked fairness band and the main risk is audience narrowness. Certainty Bet sits between the first two: verifiable facts, but the skill is self-calibration, and its risk is the 50% luck floor on any single day.

## Next step — human pick

Per Stage 5, humans provide: (1) gut ranking, (2) top 3, (3) which one to paper-test first.
