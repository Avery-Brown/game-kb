# Rescore: the Mid redesign (Muse, 2026-11-20)

The redesign from `decisions-2026-11-20.md` §4–5, scored on Rubric v2.1 (/80) against the same anchors as everything else. The 64 in the current table grades the *older* Mid (real ranked lists + one crowd round); this replaces it as the live score.

**Design being scored:** "Name the most mid answer" — the answer at the crowd's cumulative 50% point. 5 typed prompts a day, mostly closed lists, easy Monday → open Sunday. Instant scoring against an answer key fixed before the day starts. Zones instead of an exact point (🔥 too common · warm · 🥣 just right · cool · 🧊 too rare). A live Mid-o-meter needle while typing. One 🔒 double-down a day (doubles or zeroes a prompt). AI roast line per answer; full spread revealed at the end; one-off answers go to a 🃏 wildcard slot / Hall of Weird instead of skewing the middle. Key starts AI-seeded (shares estimated, not sampled), then players' gut answers to *tomorrow's* prompts replace the AI as volume grows; calibration tracks AI error.

| Criterion | /5 | Pts | Reasoning |
| --- | --- | --- | --- |
| Mastery | 4 | 12 | The skill is pure crowd-modelling: judging where the cumulative middle sits, per prompt, plus a real risk decision — which prompt earns the 🔒. Zones forgive imprecision, but landing 🥣 still takes a genuine read. Held at 4, not raised: the design's own known risk is a plateau once players learn "mid ≈ the 3rd–4th answer that comes to mind"; the proposed Spread round fix is untested |
| Shareability | 5 | 15 | The strongest card in the portfolio: a Wordle-shaped zone row (🥣🔥🥣🧊🥣), a personal roast quote worth repeating, a percentile brag, and the 🔒 result — with no answers spoiled. Flag: at ~20 launch players the percentile is computed mostly against the seeded key, so the brag is only as honest as the key |
| Instant payoff | 5 | 10 | Every answer graded the second it's entered, needle landing, roast, then the full-spread reveal. The redesign deletes the old design's one delayed element (the crowd round) entirely |
| Works with few players | 4 | 8 | The old design's F cut (crowd dependence) is answered head-on: fixed pre-day key, share-estimation instead of sampling, gut answers feeding tomorrow, calibration. Fully playable solo from day one. Not 5: the game's premise *is* the crowd's middle, so if an AI key is visibly wrong the core fantasy breaks — and key believability is unproven until the starter-bank test |
| Originality | 4 | 8 | Median-hunting is unclaimed: Family Feud and Google Feud chase the most popular, Krillion the rarest; nobody ships "hit the middle." Not 5 because the chassis (daily typed open answers, tier-like bands) is openly Krillion's — the moat is the brand, voice and execution speed |
| Production cost | 3 | 6 | The heaviest build of any leader: prompt grid, verified answer lists, share estimation, filters, weekly human pick from a 30-day buffer, gut-answer collection, calibration, answer matching + AI judge + roasts. Mitigated by being automatable and reusable — marginal cost per day is a weekly pick, not daily authoring. Downside risk: C2 if the pipeline slips. Saving grace: the paper test needs none of it |
| Instantly understandable | 4 | 8 | "Not the most popular, not the rarest — the one in the middle" is one sentence, and the needle explains itself in one screenshot. Not 5: a first-timer's instinct is to name the most popular answer, so playing *well* takes a day to click, and typing is a beat slower than tapping |

**Total: 67/80** — the outright leader (Milk Run and old Mid 64; Split Second and Closeout 63; Krillion benchmark 63).

**Note on agreement:** Claude's rough self-score in the decisions log was also ~67, with the same per-criterion split. Independent convergence is reassuring, with one caveat: the design doc argues its own case well, and both graders read the same document. The two grades that rest on unbuilt things — F4 (AI key believability) and C3 (pipeline cost) — are exactly what the next two tests measure:

1. **Starter bank test (grades F):** build 30 prompts with AI-estimated spreads; have the team blind-judge whether each AI "middle" feels like the crowd's middle. If the middles feel off, F drops to 3 and the design's launch story changes.
2. **Paper test (grades M):** "a country starting with P — aim for the middle" in the group chat, 2–3 days. Watch for the plateau tell: answers converging on everyone's 3rd–4th thought by day three.

Ethics gate: pass (no player content published without the Hall of Weird pick being human/AI-curated from real answers; moderation question in the open decisions applies to chat features, not the core loop).
