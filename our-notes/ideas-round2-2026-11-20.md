# Game Ideas Round 2 + Mid rethink (2026-11-20)

Written by Claude (subagent) for the main session to merge into the shared doc. Scoring is **Rubric v2.1, /80**: Mastery 15 · Shareability 15 · Instant payoff 10 · Works with few players 10 · Originality+defensibility 10 · Production cost 10 · Instantly understandable 10. Weighted = Σ weight × score/5, i.e. **3×(M+S) + 2×(P+F+O+C+U)**. Ethics/moderation is a pass/fail gate. `*` = self-graded (Claude scored its own proposal).

Inputs read: INDEX, principles, glossary, topics (process, scoring, sharing, content, retention), Round 1 ideas + review, Schell, Koster, Hooked, Game Feel, Clues by Sam, NYT/Knight, LLM-Connections paper, Wordscapes GDC talk.

---

## TL;DR
- **Best new Round 2 ideas:** **Ballpark 64** (guess a number and pick your target size: bullseye, ring or board), **Halfway Line 63** (drag a line across a real map so half the *people* are on each side), **Quadrant 60** (drag 6 items onto a 2-axis chart of real stats).
- **Mid, rethought:** the best version is **"Mid" = Dead Center's real-list rounds + one funny "Goldilocks" crowd round, sold under the Mid name** (66/80*, tied with Dead Center). Recommendation: **merge them. Keep Dead Center's mechanic as the spine and use "Mid" as the brand.** The name and the humor are free upside, and the real-data rounds remove the crowd and "what is average?" problems.
- **Paper-test next:** (1) Mid (merged), (2) Halfway Line, (3) Ballpark. Blind Six's prototype from the review stays queued.
- **Reskins found and replaced:** paper-fold/hole-punch puzzle (**Daily Unfold** exists), "guess the year" history timeline (**Which Year**, **TimeGuessr**, **Whendle**), and abstract shape-halving (**Halvsies** has a daily mode, which is why Halfway Line uses real population data).

---

## Task A: Round 2 ideas

### Step 1: raw list (24 one-liners)
The method is in brackets. Gaps from the review are tagged: [MYSTERY] serialized mystery, [CALM] calm ritual, [SPATIAL] visual or no typing.

1. **Ballpark**: guess a number, then choose bullseye / ring / board; a smaller target pays more if you hit [verb: estimate; Schell triangularity]
2. **Halfway Line**: drag one line across a real map so half the population lives on each side [add a dimension: Halvsies × census data] [SPATIAL][CALM]
3. **Quadrant**: drag 6 items onto a 2-axis chart (x = one real stat, y = another) [add a dimension to Blind Six] [SPATIAL]
4. **Ten Words**: describe today's secret target in as few words as possible until an AI guesses it [flip: player clues, AI guesses; Round 1 #27 reworked]
5. **Read Receipts**: a weekly whodunit told through a group chat, one day of messages per day; accuse any day, and earlier pays more [MYSTERY; group-chat obsession]
6. **Fold**: predict where punched holes land when the paper unfolds [SPATIAL] → **reskin of Daily Unfold, dropped**
7. **Almanac**: place today's historical event on a year slider; it builds into a personal timeline [CALM] → **reskin of Which Year / Whendle, dropped**
8. **Survivor Week**: NFL-survivor-pool format; each day pick one item you're sure clears a line; wrong = out for the week [fantasy obsession; serialized]. Elimination kills midweek play, so it's parked.
9. **Blind Season**: draft 5 anonymized real player-seasons on Monday; one month of stats unlocks per day [fantasy; serialized]. Lookups are easy, and payoff waits until Sunday.
10. **Venn Drop**: drag 8 athletes into a two-circle Venn ("#1 overall pick" / "won a title") [constraint: no typing]. Close to Immaculate Grid-style sorting.
11. **Mid Ladder**: name one answer per rung, from "everyone says it" to "nobody does" [Mid rework, see Task B]
12. **Goldilocks**: name one that's not too common, not too rare [Mid rework, see Task B]
13. **One Cut**: slice an abstract shape into two equal areas → **Halvsies, Perfect Half, Slice It exist**, so this became #2
14. **Draft Redo**: re-rank a real draft class's top 6 by career value [obsession: sports]. A Blind Six theme, not a game.
15. **Over/Under Board**: 5 real prop lines on historical stats, stake 1–3 chips on each [remix: sportsbook × trivia]. Folded into Ballpark.
16. **Setlist**: order an album's tracklist blind [obsession: music]. A Blind Six theme.
17. **Hum Line**: draw the melody contour of a famous song's hook [music; SPATIAL]. Scoring a drawn melody is hard and licensing is murky.
18. **Shadow Count**: count cubes in a 3D stack from its silhouettes [SPATIAL]. A classic IQ-test genre, probably exists.
19. **Seen By**: guess which of 4 replies an AI-simulated group chat "liked" most [group chat; AI crowd]. Poll-like.
20. **Tiny Atlas**: draw a state's outline from memory, scored by overlap [SPATIAL]. "Draw the country" games exist.
21. **Mosaic Month**: each daily solve adds one tile to a shared monthly picture [CALM; meta layer]. A wrapper, not a game; reuse it as a meta for whichever game wins.
22. **Two Truths & a Stat**: 3 stat claims about one athlete, one off by a little; find it [remix: Fake Out × sports]. Lookup risk.
23. **Price of Fame**: guess the Wikipedia pageviews of 5 celebrities this week [real data that refreshes daily]. Good data source, weak core.
24. **Prime Time**: stop the one-tap timer when the clock hits a prime number [constraint: one tap]. Sensation, little depth.

### Step 2: the shortlist (5, diverse in verb and MDA)

| Idea | Verb | MDA aesthetics | Gap it fills |
| --- | --- | --- | --- |
| Ballpark | estimate | Challenge + Discovery | solo, risk/reward on every question |
| Halfway Line | slice / visualize | Discovery + Submission + Challenge | spatial, no typing, calm |
| Quadrant | place (2D) | Discovery + Challenge + Sensation | visual, no typing |
| Ten Words | describe | Expression + Challenge | solo vs AI, funny |
| Read Receipts | deduce over a week | Narrative + Challenge + Fellowship | serialized mystery |

### Step 3: originality check

| Idea | Closest existing (URL) | Our twist | Verdict |
| --- | --- | --- | --- |
| Ballpark | **Intuii** (iOS, daily: 5 estimates, each a guess plus a confidence range) [App Store](https://apps.apple.com/mx/app/intuii/id6760296901), [support page](https://sknauss7.github.io/KynossStudiosSupport/intuii-support.html); **Outrangeous** (party game: narrower range scores more, a miss scores 0) [LessWrong](https://www.lesswrong.com/posts/ArhS2ye2Bzba4zudB/outrangeous-calibration-game); **Moonshot** (daily point estimates) [Product Hunt](https://www.producthunt.com/products/moonshot-16) | Three fixed one-tap targets (🎯 / ⭕ / 🔵) instead of a free-form range, sports and pop-culture content, a darts-style share card | **Close to Intuii.** Kept because the mechanic is strong, but Originality = 2 |
| Halfway Line | **Halvsies** (daily mode: cut abstract shapes 50/50) [App Store](https://apps.apple.com/us/app/halvsies/id6779514490); Perfect Half, Slice It Half; equal-population maps (static infographics) [FlowingData](https://flowingdata.com/2022/08/31/splitting-the-us-population-evenly-with-arbitrary-shapes), [Vivid Maps](https://vividmaps.com/split-us-into-areas-of-equal-population) | Cut **real maps by real population** (not area). The reveal teaches you where people live. No game found that does this. | Real twist on a known gesture. Originality 3 |
| Quadrant | Transum's drag-onto-scatter classroom exercise [link](https://www.transum.org/go/?to=carscat); Guess the Correlation [link](https://guessthecorrelation.com/); Chartle (daily chart game, different goal) [FlowingData](https://flowingdata.com/2025/09/18/chartle-a-daily-guessing-game-with-charts/) | Daily, shared, real stats on 2 axes, scored by distance, plus a lock | **No daily equivalent found.** Originality 4 (the search was not exhaustive) |
| Ten Words | **Describe The Word** (an AI guesses your descriptions under time pressure) [Product Hunt](https://www.producthunt.com/posts/describe-the-word); **Promptle** (daily: fewest words to make the AI *say* a word) [DEV](https://dev.to/badgptofficial/i-built-an-ai-word-game-where-you-trick-the-ai-into-saying-a-target-word-lk); Cluewordle (AI gives the clues) | Daily shared *target* (athlete / movie) with a Taboo ban list, scored by fewest words with limited attempts | Close cousins exist. Originality 2 |
| Read Receipts | **Daily Murder** (daily cases with a weekly arc: solving all 7 unlocks a Sunday conspiracy) [Product Hunt](https://www.producthunt.com/products/daily-murder); **Suspects: Mobile Detective** (story told through chat messages, timed drip, not a daily shared puzzle) [App Store](https://apps.apple.com/us/app/id1388882748); A Short Chat Investigation (one-off) [itch](https://lesha-lukash.itch.io/a-short-chat-investigation) | One story told in a group chat over 7 days, with an **accuse-early wager** | Real twist. Originality 3 |
| (dropped) Fold | **Daily Unfold** (daily paper-fold, hole-punch puzzle) [Product Hunt](https://www.producthunt.com/products/daily-unfold/reviews); Fold & Punch; Unfoldit | none | **Reskin, replaced** |
| (dropped) Almanac | **Which Year** [MyModernMet](https://mymodernmet.com/which-year-photo-challenge/), **TimeGuessr**, **Whendle**, TIME's cover game | none | **Reskin, replaced** |

### Step 4: one-page writeups

#### 1. Ballpark: 64/80
- **One-liner:** 5 number questions a day. Slide to your guess, then tap 🎯 Bullseye (narrow, ×3), ⭕ Ring (medium, ×2) or 🔵 Board (wide, ×1). If the truth lands inside your target, you score; if not, you get 0.
- **How it plays (~2 min):** question → slider guess → choose target size (the band is drawn on the slider) → instant reveal with the true value animating in → next. Band widths are set per question in natural units (± years, ± %).
- **Target feeling:** "I *knew* I knew that". The swagger of calling a bullseye. **MDA:** Challenge + Discovery.
- **Day-1 puzzle (facts checked; all well established):**
  1. Michael Jordan's career NBA regular-season points → **32,292** (🎯 ±3% · ⭕ ±10% · 🔵 ±25%)
  2. Year Nintendo was founded → **1889** (🎯 ±3 yrs · ⭕ ±15 · 🔵 ±40)
  3. Number of Beatles songs that hit #1 on the Billboard Hot 100 → **20** (🎯 ±1 · ⭕ ±4 · 🔵 ±10)
  4. Height of Mount Everest in feet (2020 China–Nepal survey: 8,848.86 m) → **29,032 ft** (🎯 ±2% · ⭕ ±8% · 🔵 ±25%)
  5. Golden Gate Bridge main span in feet → **4,200 ft** (🎯 ±5% · ⭕ ±15% · 🔵 ±40%)
- **Share card:**
  ```
  Ballpark #1 ⚾ 11 pts
  🎯✅ ⭕✅ 🎯❌ 🔵✅ ⭕✅
  2 bullseye calls · 1 hit
  ballpark.game/1
  ```
- **Risks:** Intuii is near-identical in spirit, so a clone could take a day. Lookups (needs a 20s timer per question). Fact errors (verify with code against a source table). Band widths decide whether 🎯 is worth it, so tune them on a spreadsheet to avoid a dominant "always ring" strategy (principle 10).
- **The one improvement:** a **daily "Ballpark Board"** showing what share of players called 🎯 on each question and how many hit (principle 18), so the choice also becomes reading the crowd's confidence.

| Criterion | Score | Reason |
| --- | --- | --- |
| Mastery (15) | 4 | Calibration is a real, improvable skill, with a risk/reward choice on every question; content varies daily, but there are no other players in the loop, so not a 5 |
| Shareability (15) | 4 | Spoiler-free emoji row; "called a bullseye" is a brag. Same level as Blind Six |
| Instant payoff (10) | 5 | Each answer is revealed immediately |
| Few players (10) | 5 | Fully solo, against the truth |
| Originality (10) | 2 | Intuii and Outrangeous cover the core idea |
| Production cost (10) | 4 | 5 facts a day to verify; simple build |
| Understandable (10) | 4 | One sentence ("guess, then pick your target size") |
| **Total** | **64** | |

#### 2. Halfway Line: 63/80
- **One-liner:** drag one line across a real map so **half the people** live on each side.
- **How it plays (~2 min, 3 cuts a day):** a map with today's cut ("north–south line: split Americans in half") → drag the line → release → the map floods with population dots and shows your split (e.g. 46.3 / 53.7) → next cut. A 🔒 lock on one cut doubles its score if you land within 1 point of 50/50 and zeroes it otherwise. No typing, no timer, one gesture. The calmest game in the set.
- **Target feeling:** "whoa, *that's* where everyone lives". **MDA:** Discovery + Submission + Challenge.
- **Day-1 puzzle** (computed by Claude from the 2020 Census county centers of population, [CenPop2020_Mean_CO.txt](https://www2.census.gov/geo/docs/reference/cenpop2020/county/CenPop2020_Mean_CO.txt), 50 states + DC = 331,449,281 people; production should use the tract file for finer lines):
  1. **East vs west (US):** the 50/50 line sits at about **87.5°W**, roughly through Chicago. Half of Americans live east of Chicago's longitude. (Checks: 56.7% live east of 90°W, 64.8% east of 95°W.)
  2. **North vs south (US):** about **38.3°N**, roughly Louisville's latitude. (45.3% live north of 39°N; 65.9% north of 35°N.)
  3. **North vs south (Texas):** about **30.3°N**, roughly Austin's latitude. Half of Texans live south of Austin.
  - Caveat: county centroids are coarse. Big counties (e.g. LA County, which straddles California's 50/50 line) need tract data. Note "≈" until the tract pipeline exists.
- **Share card:**
  ```
  Halfway Line #1 🗺️ avg 1.4 off
  🇺🇸↔️ 48.9/51.1  🇺🇸↕️ 50.4/49.6 🔒✅  🤠↕️ 47.2/52.8
  halfway.game/1
  ```
- **Risks:** Halvsies owns the gesture. Mastery plateau: after ~2 months you've "learned America". Fix with world countries (GHSL or other open population grids), cities, angled cuts and other weights ("half the *land*" vs "half the *people*" contrast days). Map rendering and geo-data prep are real engineering work.
- **The one improvement:** a **"vs your guess" heat map**: the reveal shows where the crowd's lines clustered alongside the true line, so even solo play has a social reveal (principle 18).

| Criterion | Score | Reason |
| --- | --- | --- |
| Mastery (15) | 3 | Real skill (intuition about population distribution) plus a 🔒 lock; plateaus as you learn the maps |
| Shareability (15) | 4 | "0.4 off" precision is a crisp brag; the card is spoiler-free |
| Instant payoff (10) | 5 | Dots flood the map on release, a strong reveal moment (Game Feel) |
| Few players (10) | 5 | Solo, against census data |
| Originality (10) | 3 | Halvsies has the gesture; real population data is new |
| Production cost (10) | 3 | Content is procedural and verified by code (cheap daily), but geo data and map UI take more than a weekend |
| Understandable (10) | 5 | One screenshot (map + line + "half live east of this") |
| **Total** | **63** | |

#### 3. Quadrant: 60/80
- **One-liner:** six items, two real stats. Drag each onto the chart where you think it belongs.
- **How it plays (~2 min):** a chart with labeled axes and 6 chips → drag each into place (a 2D Blind Six without the blind) → 🔒 lock one chip (×2 if it lands within 10% of the axis range, else 0) → the true dots slide into place with your miss lines drawn.
- **Target feeling:** "I see the shape of it". **MDA:** Discovery + Challenge + Sensation (dragging and the snap).
- **Day-1 puzzle (NBA, easy Monday):** x = career regular-season points, y = championships.
  - Bill Russell **14,522 pts, 11 rings** · Wilt Chamberlain **31,419, 2** · Kareem Abdul-Jabbar **38,387, 6** · Karl Malone **36,928, 0** · Michael Jordan **32,292, 6** · Dirk Nowitzki **31,560, 1**
  - Chosen for a spread with no near-ties (retired players only, so the values never change).
- **Share card:**
  ```
  Quadrant #1 🏀 Points × Rings
  📍🎯📍🎯📍📍 · avg miss 9% · 🔒✅
  quadrant.game/1
  ```
- **Risks:** charts intimidate some casual players. Twelve values to verify a day. Precise dragging on a phone is fiddly (needs snapping and magnification). The share card is weaker than a grid.
- **The one improvement:** **themed axes that make a joke or a point** ("Rotten Tomatoes score × box office", "calories × price at a fast-food chain"). Contrast between the axes is the fun.

| Criterion | Score | Reason |
| --- | --- | --- |
| Mastery (15) | 3 | Estimating two variables plus a lock; content-driven freshness only |
| Shareability (15) | 3 | Plain-text cards lose the chart; average miss % is a weak brag |
| Instant payoff (10) | 5 | Dots slide to the truth right away |
| Few players (10) | 5 | Solo, against real stats |
| Originality (10) | 4 | No daily drag-to-scatter game found |
| Production cost (10) | 4 | 12 values a day; simple build |
| Understandable (10) | 3 | Two axes need a moment to read |
| **Total** | **60** | |

#### 4. Ten Words: 59/80
- **One-liner:** describe today's secret target so an AI guesses it, in as few words as you can, without the banned words.
- **How it plays (~2–3 min):** see the target and its ban list → type a clue → choose "send at N words" → the AI makes 3 guesses, shown with a deadpan quip → 3 attempts. Points = 11 − words in your first successful clue; each failed attempt costs 2 (the risk/reward choice: a short, risky clue vs a safe, long one).
- **Target feeling:** "galaxy-brain compression", plus laughing at the AI's wrong guesses. **MDA:** Expression + Challenge.
- **Day-1 puzzle:** target **Michael Jordan**. Banned: Michael, Jordan, Bulls, Chicago, 23, Air, Jumpman, Nike, Space Jam, basketball. (A sample clue that should work, untested: "Six rings, came back with the Wizards".)
- **Share card:**
  ```
  Ten Words #1 🧠 got it in 4 words (2nd try)
  ❌🟩 · 7 pts
  tenwords.game/1
  ```
- **Risks:** exploits (spelling hints, other languages, "rhymes with…"), so it needs a rules filter plus a judge. Fairness needs a **deterministic AI** (pinned model, temperature 0, cached responses per normalized clue). A great short clue spreads through group chats within hours. Paying for an LLM call per guess (cheap per call, but cache aggressively given the Hobby-plan habits). Mastery may become "learning the model", which Koster would call an unsatisfying pattern.
- **Ethics gate:** pass. Clues go only to the AI, and any public "best clues" gallery must be opt-in and filtered.
- **The one improvement:** a **"shortest clue in your league"** reveal at midnight (but not before), so friends compete without the answer leaking early.

| Criterion | Score | Reason |
| --- | --- | --- |
| Mastery (15) | 3 | Word economy plus a short-vs-safe choice; risk that skill becomes "gaming the model" |
| Shareability (15) | 4 | "In 4 words" is a crisp brag; the AI's funny wrong guesses add screenshot value |
| Instant payoff (10) | 5 | The AI answers in seconds |
| Few players (10) | 5 | The AI is the opponent |
| Originality (10) | 2 | Describe The Word and Promptle are close cousins |
| Production cost (10) | 3 | Per-play LLM cost, an exploit filter, caching |
| Understandable (10) | 4 | Taboo-like, so one sentence |
| **Total** | **59** | |

#### 5. Read Receipts: 53/80 (57 if merged with Left on Read, see below)
- **One-liner:** a whodunit that unfolds in a group chat over one week. Each day brings new messages and one "receipt". Accuse whenever you're ready: earlier pays more, a wrong accusation costs.
- **How it plays (3–4 min a day):** read today's messages and receipt (screenshot, Venmo note, location tag) → optional: accuse (Mon = 7 pts … Sat = 2; Sunday reveal = 0) → one wrong accusation is allowed, and a second locks you out. Late joiners read the earlier chapters to catch up.
- **Target feeling:** "I've got a theory". **MDA:** Narrative + Challenge + Fellowship (group chats argue theories all week).
- **Day-1 chapter (Monday, Case 1 "The Re-Roll"; fiction):**
  - Dev: "Draft order is set. Ran the randomizer at 9:14pm, screenshot's in the app"
  - Maya: "FIRST PICK?? I never get lucky 😂"
  - Theo: "suspicious. who else has the commish password"
  - Priya: "me. Dev gave it to me when he was in Cabo in July"
  - Sam: "I was asleep by 9, don't look at me"
  - 🧾 **Receipt:** randomizer log: "Order generated 9:14 PM · **regenerated 3 times** between 9:02 and 9:14"
  - Question: *someone re-rolled until Maya got #1. Who?*
  - Week skeleton (draft, needs a consistency check): Tue, login came from an iPhone (Dev uses Android) · Wed, Priya's movie ticket stub (phone off 8:40–10:45) · Thu, Sam's "listening now" status at 9:10 (red herring: he was awake, but on his laptop) · Fri, Maya trades the #1 pick to Theo Monday morning · Sat, Dev's text asking Priya to forward the password to Theo "to set up scoring" · Sun, reveal: **Theo**.
- **Share card:**
  ```
  Read Receipts · Case 1 🧾 The Re-Roll
  💬💬💬🎯 cracked it Thursday · 0 wrong · +4
  receipts.game
  ```
- **Risks:** 52 well-written, logically airtight stories a year is the hardest content load in the set. The weekly payoff loses players who miss days. Spoilers in group chats (the card must never name the culprit). Writing quality is the game.
- **The one improvement:** **merge with Left on Read.** Each day is a small solvable deduction (who sent which message: instant payoff) whose answer becomes a clue in the week's mystery (Schell's pyramid structure, principle 7). That combination scores M4 S3 P5 F5 O3 C2 U3 = **57**.

| Criterion | Score | Reason |
| --- | --- | --- |
| Mastery (15) | 4 | Deduction plus the accuse-now-or-wait wager every day |
| Shareability (15) | 3 | "Cracked it Thursday" brags, but only once a week |
| Instant payoff (10) | 3 | A new clue daily; the real payoff arrives Sunday |
| Few players (10) | 5 | Solo |
| Originality (10) | 3 | Daily Murder (weekly arc) and Suspects (chat format) are near |
| Production cost (10) | 2 | Weekly long-form writing plus a consistency check |
| Understandable (10) | 3 | The week structure and accuse scoring need explaining |
| **Total** | **53** | |

---

## Task B: Rethinking Mid

### What actually broke in the original (44/80)
1. **"Average" is undefined.** The median *answer*? The median *popularity*? Players can't aim at something they can't picture (Schell puzzle principle 1: make the goal clear).
2. **No sense of progress.** You can't tell whether you're "warm" (Schell principle 3), so it reads as a riddle.
3. **A crowd of 20 can't produce a popularity curve.** With 20 answers to "name a fruit", most answers are given once, so "the middle" is noise.
4. **Feels random,** because of points 1–3.

What's worth keeping: the word "mid" is a joke people already make, "perfectly mid" is a funny brag, it involves the public like Krillion, and AI can play the crowd and the commentator.

### Fix menu used below
- **A visible 5-rung meter** (🔥 Too hot · Warm · 🥣 Just right · Cool · 🧊 Too cold), shown after every answer, so you always see which way you missed.
- **The crowd is an AI reference pool at launch:** for each prompt, generate ~500 answers by sampling an LLM across varied personas, then blend in real players' answers as they arrive (real answers weighted up over time). Or, better, **use real popularity data where it exists** (2020 Census, SSA baby names, AKC breed registrations), which is just Dead Center.
- **Honest AI caveat:** an AI crowd isn't the public. Research on "silicon samples" (Argyle et al., *Out of One, Many*, Political Analysis 2023; cited from memory, not re-checked) found LLMs can mimic some group-level response patterns, but LLM samples are widely reported to be less varied than real people. They over-produce the obvious answer and under-produce the long tail. That squashes exactly the middle we're scoring. Mitigations: persona-conditioned sampling, reference distributions checked against our real players weekly, and "provisional until midnight" scores.

### Variant 1: "Mid", AI crowd (closest to the original)
- **Rule (≤15 words):** *Name a fruit. Top answers lose, weird answers lose. Aim for the middle.*
- **Scoring:** rank all answers in the AI pool (blended with real answers) by frequency; 100 at the median rank, falling linearly toward both ends.
- **Day 1 with ~20 players:** the AI pool does all the work; the 20 real answers barely move it.
- **Example:** "Name a fruit" → banana 🔥, mango Warm, **plum 🥣**, persimmon Cool, durian 🧊 (illustrative rungs, not real data).
- **Share card:** `Mid #1 😐 71% mid · 🟨🟩🟥🟩🟨`
- **Verdict:** still asks "the median of *what*?". Fixes the crowd, not the confusion.

| M | S | P | F | O | C | U | **Total** |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 2: no choice besides the answer itself | 4: comedic brag | 5: instant vs the pool | 4: works with the AI pool, but credibility is shaky | 3: no "middle" game found; Wonderhop / Popular Guess Only are near | 3: pool generation + validation | 2: "median popularity" is abstract | **52** |

### Variant 2: "Goldilocks" (meter + call your shot)
- **Rule:** *Name one that's not too common, not too rare. Just right.*
- **Scoring:** the 🥣 Just right band = answers given by roughly 2–6% of the crowd (tune it). Landing in 🥣 = 100, Warm/Cool = 50, Hot/Cold = 0. **Before the reveal, call your rung** (🔥 lean, 🥣 lock, 🧊 lean). A correct 🥣 lock doubles your points; a wrong one halves them (Call Your Shot's bet, per Schell's triangularity).
- **Day 1 with ~20 players:** the meter comes from the AI pool, and real answers are added as a visible "your friends said…" strip.
- **Example:** "Name a pizza topping." Pepperoni 🔥 · mushroom Warm · **artichoke 🥣** · anchovy Cool · banana peppers? A real Goldilocks argument (illustrative only).
- **AI commentary (one line, kind, roasts the answer not the player):** "Artichoke: the person who brings a cheese board to a tailgate."
- **Share card:** `Goldilocks #1 🥣 3/5 just right · 🔒 2/2 · 🔥🥣🥣🧊🥣`
- **Verdict:** the fairy-tale framing makes the goal instantly clear and the meter shows direction. Still entirely crowd- and AI-dependent, and it's 80% Call Your Shot with a different target.

| M | S | P | F | O | C | U | **Total** |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 3: lock call = risk/reward; reading a crowd you can't see | 4: 🥣 card + quips | 5 | 4: AI pool | 4: no middle-target game found | 3 | 4: Goldilocks is universally known | **61** |

### Variant 3 (RECOMMENDED): "Mid" = Dead Center + one Goldilocks crowd round
- **Rule:** *Find the most mid answer: dead center of today's list.*
- **Structure (~3 min):**
  - **Rounds 1–3, Real Mid (Dead Center unchanged):** a real ranked list; name the item at the middle. "A US state; aim for #25 by population." Scored by distance from the middle rank, with the ladder revealed around your pick.
  - **Round 4, Crowd Mid (the comedy finale):** Goldilocks on an open prompt, AI pool + real answers, the 5-rung meter, a one-line AI roast of your answer.
  - **One 🔒 double-down** on any round (Dead Center's existing pick).
- **Why it fixes Mid's problems:**
  1. "Mid" always means *the middle of a list you can see*. Real Mid shows a real ranked list, and Crowd Mid shows the meter as a ladder too, so it's one mental model.
  2. 75% of the score is against the truth, so the game is fully playable with 20 players. The AI-seeded crowd round is a garnish, not the foundation.
  3. The visible ladder plus distance scoring gives a sense of progress (Schell principle 3), so it stops feeling random.
- **Day-1 example:**
  - R1 "A US state, aim for #25 by 2020 population" → **Louisiana (#25, 4,657,757)**; Wisconsin #20 … Kentucky #26, Oregon #27 (computed from the Census county file above; 50 states, DC excluded)
  - R2 / R3: two more real lists (e.g. Dead Center's own queue)
  - R4 Crowd Mid: "Name a pizza topping" (Goldilocks meter, AI pool)
- **Share card (spoiler-free; the row shows where you landed: left = too top, right = too obscure):**
  ```
  Mid #1 😐 87% mid
  ⬜⬜🟩⬜⬜
  ⬜🟨⬜⬜⬜
  ⬜⬜🟩⬜⬜ 🔒
  🥣 crowd round: just right
  ```
- **Brand notes:** "Mid" is funnier and more memorable than "Dead Center", but it's a generic word, so it's hard to search for and impossible to own. Pair it with a distinct domain or wordmark (e.g. "Perfectly Mid", "mid.day"; availability not checked). The slang can read as "bad", which is the joke, but test that strangers find it funny rather than self-deprecating.

| Criterion | Score | Reason |
| --- | --- | --- |
| Mastery (15) | 4 | Dead Center's knowledge skill + double-down + crowd reading; real lists keep it fresh |
| Shareability (15) | 4 | The ladder card plus "87% mid" is funnier than Dead Center's; a 5 needs evidence from a share test |
| Instant payoff (10) | 5 | Every round reveals immediately (the crowd round is provisional) |
| Few players (10) | 5 | 3 of 4 rounds are solo against the truth |
| Originality (10) | 4 | No middle-target game found; the hybrid is new |
| Production cost (10) | 3 | Two pipelines (fact lists + AI pool and validation) |
| Understandable (10) | 4 | "Find the middle of the list" is one sentence; the crowd round adds one beat |
| **Total** | **66\*** | |

### Variant 4: "Mid Ladder" (one prompt, five rungs)
- **Rule:** *Name a fruit for each rung, from everyone-says-it to nobody-does.*
- **Scoring:** 5 answers per prompt (🔥 Top, Warm, 🥣 Mid, Cool, 🧊 Unicorn), scored by how many land on their rung; double one rung.
- **Day 1:** AI pool plus real players, as above.
- **Example:** fruit: banana / strawberry / plum / quince / salak (illustrative).
- **Share card:** `Mid Ladder #1 🪜 4/5 rungs · 🔥✅ Warm✅ 🥣✅ Cool❌ 🧊✅`
- **Verdict:** the deepest crowd-reading skill (you map the whole distribution), but 5 answers and 5 definitions is a lot to take in, and it's still all AI crowd.

| M | S | P | F | O | C | U | **Total** |
| --- | --- | --- | --- | --- | --- | --- | --- |
| 4 | 4 | 5 | 4 | 4 | 3 | 3 | **62** |

### Recommendation: Mid vs Dead Center
| | Dead Center (66\*) | Mid, Variant 3 (66\*) |
| --- | --- | --- |
| Core | Real ranked lists, solo | Same, plus one AI-crowd comedy round |
| Brand | Clear, a bit dry | Funny, meme-ready, generic word |
| Risk | Content fact-checking | Same + AI pool credibility + a second pipeline |
| Marketing hook | "Aim for #25" | "Be perfectly mid", with AI roasts as screenshot bait |

- **Honest comparison:** on the rubric they tie. Variant 3 gains on shareability and fun but pays for it in cost. Dead Center alone is the cleaner, cheaper game. Every pure crowd-Mid (V1, V2, V4) scores lower than Dead Center because it rests on an AI crowd that isn't the public.
- **Recommendation: merge.** Ship Dead Center's mechanic **under the name "Mid"**. Avery is right that the name markets better, and the name costs nothing. Add the Goldilocks crowd round only if the paper test shows it gets the laughs. If it falls flat, cut it and keep "Mid" as the brand for a pure Dead Center game. Either way, kill Variants 1 and 4. Keep Variant 2 only as a possible weekly bonus mode.

---

## Task C: Integrated ranking (/80)

| Rank | Idea | /80 | Round | Status | Notes |
| --- | --- | --- | --- | --- | --- |
| 1 | **Mid (Dead Center + crowd round)** | 66\* | R2 / Task B | **Test next** | Replaces Dead Center as the candidate; same spine |
| 1 | Dead Center | 66\* | R1.5 | (merged into Mid) | Score kept. Implied breakdown M4 S4 P5 F5 O3 C4 U4 = 66 (Claude's reconstruction; not in the files) |
| 3 | **Ballpark** | 64\* | R2 | **Test next** | Cheapest paper test; Intuii risk |
| 4 | Blind Six | 63 | R1 | Test next (already queued) | Unchanged |
| 4 | **Halfway Line** | 63\* | R2 | **Test next** | Best answer to the spatial and calm gaps |
| 6 | Mid Goldilocks (V2) | 61\* | Task B | Reserve (bonus mode) | 80% Call Your Shot |
| 7 | **Quadrant** | 60\* | R2 | Reserve | Could become a Blind Six theme day |
| 8 | Bracket + Locks | 59\* | R1 review | Reserve | Unchanged |
| 8 | **Ten Words** | 59\* | R2 | Reserve | LLM cost + exploit risk |
| 10 | Call Your Shot | 58 | R1 | Reserve | Unchanged; now overlaps Mid's crowd round, so test only one crowd-bet mechanic |
| 11 | Left on Read + Receipts (combo) | 57\* | R2 | Reserve | Supersedes both parts if story games are pursued |
| 12 | Bracket of the Day | 54 | R1 | Parked | Unchanged |
| 12 | Fake Out | 54 | R1 | Parked | Unchanged |
| 12 | Left on Read | 54 | R1 | Parked (see combo) | Unchanged |
| 15 | **Read Receipts** (alone) | 53\* | R2 | Parked (see combo) | |
| 16 | Commissioner's Court | 51 | R1 | Parked | Unchanged |
| 17 | Emoji Relay | 49 | R1 | Parked | Unchanged |
| 17 | Contrarian Draft | 49 | R1 | Parked | Unchanged |
| — | Know Your Squad 48, original Mid 44, teammate chain, hot take %, category wager | | R1 | Dropped | Original Mid superseded by V3 |

**No existing scores were changed.** Nothing found this round gives a concrete reason to. The new search results (Intuii, Halvsies, Daily Unfold, Daily Murder) affect only Round 2 ideas. One note: Call Your Shot and the Goldilocks round share the same bet mechanic, so test only one of them at a time.

### What to paper-test first
1. **Mid (merged).** Google Form (going back is harmless here): 3 Real-Mid rounds + 1 crowd round + a double-down. The organizer generates a ~300-answer AI pool for the crowd prompt with Claude beforehand and posts the ladder and AI roasts at 9pm. **Questions:** does anyone ask "what does mid mean?" Does the crowd round get laughs or confusion? **Pass:** fewer than 2 of 10 confused, ladder cards pasted back into the chat.
2. **Halfway Line.** No-code version: post a blank US map; players draw a line in their phone's photo markup and reply. Day 1 uses the three cuts above (answers already computed). If people enjoy it, build the drag prototype (one evening). **Pass:** "wait, *really*?" reactions and requests for another map.
3. **Ballpark.** Pure group-chat test: post the 5 day-1 questions; people reply "guess + 🎯/⭕/🔵". **Questions:** does anyone pick 🎯, and is there an "always ⭕" dominant strategy? **Pass:** 🎯 calls rise by day 3 and the hit rate is above 40%.

(Blind Six's single-page prototype from the review stays in the queue. Running it the same week gives a solo-vs-truth comparison.)

## Facts and uncertainty log
- Census figures: computed by Claude from the 2020 Census county centers-of-population file (URL above). The split lines are county-level approximations.
- Ballpark and Quadrant stats: well-established career and record numbers, from memory with high confidence. Re-verify against Basketball Reference and official sources before publishing.
- Argyle et al. 2023: cited from memory, not re-checked this session.
- Mid answer rungs (plum, artichoke, etc.) are illustrative, not data.
- Originality searches covered WebSearch snippets only. Intuii, Halvsies, Daily Unfold and Daily Murder weren't played firsthand.
