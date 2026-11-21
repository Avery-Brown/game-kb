# Review: Daily Game Master Plan vs the full knowledge base

*Nov 20, 2026. Sources: the plan (Main tab, uploaded today) and `game-kb/` — Claude's
research library: Round 1 ideas + review, Round 2 ideas + the Mid rethink, principles,
topics, and source notes.*

## The short version

The plan's §7 totals all check out against the KB — every one of the 11 matches the
KB's Rubric v2 scoring exactly. But the plan is a *summary*, and three things got lost
in the summarising: the criterion breakdowns (which are where the reasoning lives), four
scored ideas that were silently dropped, and several design details that change how the
ideas should be judged. Two of those details also correct mistakes in my own rescore
from earlier today — those corrections are listed openly in §3, and the affected files
have been updated.

## 1. What the plan leaves out

**Four scored ideas vanished.** The KB's integrated ranking has 19 entries; the plan's
§7 shows 11. Missing entirely: Commissioner's Court (51), Emoji Relay (49), Contrarian
Draft (49) and Know Your Squad (48). They're parked, not contenders — but a reader of
the plan can't tell they were ever scored, and Know Your Squad matters for one reason:
the KB review recommends running it as a *feature inside another game* (e.g. Yappers),
which is a live option for this team specifically.

**Dead Center is invisible.** The plan presents Mid as one idea at 66\*. The KB shows
the merger explicitly: Dead Center (66\*, real-list game) + a Goldilocks crowd round =
Mid (66\*), plus two rejected variants (Goldilocks alone 61, Mid Ladder 62) and the
original crowd-only Mid at 44. If the team ever argues about "Mid", they're arguing
about at least three different games; the plan doesn't give them the map.

**The team's own scores are still blank — everywhere.** Rubric v2.1's full form is
/100: Claude's /80 plus the team's "we'd play it daily" average worth /20. The KB
review flags the play-daily columns as blank, and nothing in the plan fills them. Every
ranking in every document so far — the plan's, mine, the KB's — is one analyst's
opinion. The single highest-value next step in the whole project is Chris and Loten
spending ten minutes filling in that column; it can reorder everything, and it's
question 1 in both the plan's §10 and the KB review's §7.

> **Postscript (later on Nov 20):** the team columns were dropped — scores are final
> at /80, and "would we play it daily?" continues as an unscored gut check that can
> veto. Mid was also redesigned the same day. See `decisions-2026-11-20.md` and
> `../STATUS.md` for the current state; the analysis above stands as written for the
> documents it reviewed.

## 2. Design details in the KB that the plan's one-liners hide

- **Halfway Line has a gamble.** Three cuts a day, and one cut can be 🔒 locked: double
  if within 1 point of 50/50, zero otherwise. The plan's one-liner ("drag one line…")
  makes it sound like a single judgement call; it isn't.
- **Quadrant has a gamble too** — lock one chip, ×2 if it lands close, else 0.
- **Crowd games are AI-seeded by design.** Call Your Shot, the brackets and Mid's crowd
  round all assume an AI reference pool that seeds rarity/vote distributions until real
  players arrive. That's why the KB scores their payoff as instant (the reveal is
  against the pool, provisional until midnight) and their cold-start at 3, not 1–2.
  Whether an AI pool is *credible* is a real question — the KB's own Mid analysis is
  blunt that an AI crowd "isn't the public" — but it's a designed feature, not an
  oversight.
- **Left on Read is a daily deduction, not a weekly serial.** The standalone game is
  self-contained per day (deduce who sent each message; instant reveal). The weekly arc
  belongs to Read Receipts; the 57-point entry is the *combination*. The plan's table
  entry "Left on Read + Read Receipts 57\*" is the combo, which the plan's §3 text
  doesn't make clear.
- **Fake Out's payoff is split, not absent.** Each session opens by spotting the truth
  among *yesterday's* fakes — that half pays instantly (KB: Payoff 3). Only the
  fake-writing half waits a day.
- **Ballpark's known flaw is named in the KB:** band widths must be tuned so "always
  pick the middle ring" isn't a dominant strategy (principle 10). Also named: Intuii,
  Outrangeous *and* Moonshot as prior art — Originality 2, not 3.

## 3. Corrections to my rescore (earlier today)

My §8 rescore in `game-ideas-round3.md` was run against the plan's one-liners, not the
KB's full designs. Where the KB shows the design already answers my objection, the cut
is withdrawn. Corrected figures (KB breakdown → sceptical cut → revised):

| Idea | KB base | My earlier revised | Corrected revised | What changed |
| --- | --- | --- | --- | --- |
| Mid | 66 | 60 | **64** | Few-players cut shrinks (3 of 4 rounds are solo vs real lists); only the crowd round's AI-pool credibility is unpriced (−2) |
| Ballpark | 64 | 65 | **61** | My first pass had inflated it above the plan; KB originality is 2. Sceptical cut lands on the KB's own named risk: an untuned "always ring" dominant strategy (−3 mastery) |
| Blind Six | 63 | 61 | **61** | Same landing, better reason: near-tie sets make curation heavier than scored (−2 production) |
| Halfway Line | 63 | 62 | **61** | My "no gamble" claim was **wrong** — the lock exists. Cut moves to production: the KB's own day-1 math needs tract-level data, not county centroids (−2) |
| Quadrant | 60 | 59 | **58** | "No gamble" claim **wrong** — the lock exists. Cut: paired-stat sets with clean spread are scarcer than "12 values a day" (−2 production) |
| Ten Words | 59 | 59 | **57** | Cut moves to production: the deterministic-AI requirement (pinned model, temp 0, cached) is ongoing infra (−2) |
| Bracket + Locks | 59 | 56 | **57** | KB cold-start is 3 (seeded pool), not 1. Cut: locked picks settle at midnight, so the lock's payoff isn't instant (−2) |
| Call Your Shot | 58 | 47 | **55** | My payoff/cold-start cuts assumed a live crowd; the design seeds an AI pool. Remaining cut: the bet is only skill if call accuracy beats a coin flip — the R1 doc's own kill rule (−3 mastery) |
| Left on Read + Receipts | 57 | 45 | **55** | I scored the weekly serial; the scored design is a daily deduction with instant payoff. Cut: two systems (daily + weekly) to explain (−2 understandable) |
| Bracket of the Day | 54 | 53 | **51** | KB breakdown adopted; cut on mastery to the rubric's own anchor — the review calls it "poll-like," and 1 is defined as "a poll" (−3) |
| Fake Out | 54 | 41 | **52** | Payoff is 3, not 1 (the spotting half is instant). Cut: fake dedup/clustering + moderation tooling (−2 production). The moderation **gate warning stands** |

The Round 3 five (Milk Run 66, Split Second 65, Closeout 65, Now Boarding 63, Odd One
In 58 — sceptically revised) aren't in the KB, so nothing there validates or corrects
them; they stand as scored.

**Corrected combined ranking (16):** Milk Run 66 · Split Second 65 · Closeout 65 ·
Mid 64 · Now Boarding 63 · Ballpark 61 · Blind Six 61 · Halfway Line 61 · Odd One In 58 ·
Quadrant 58 · Bracket + Locks 57 · Ten Words 57 · Call Your Shot 55 · Left on Read 55 ·
Fake Out 52 · Bracket of the Day 51.

The headline survives correction: the top is still a tie cluster, and Mid at 64 is back
within striking distance of it — the KB's fuller design is genuinely better than the
plan's sketch of it. What died is my harsher narrative that the original ideas mostly
collapsed under scepticism. The crowd games didn't collapse; they're *seeded*, and the
honest argument about them is whether an AI pool is a legitimate foundation — which is
a product decision for the team, not a scoring detail.

## 4. Smaller notes

- The plan's §10 and the KB review's §7 ask the same seven questions in different
  words. They're one list; the team should answer it once.
- KB principle 18 ("show the crowd's data back to players") is already designed into
  Ballpark (the daily Board) and Call Your Shot (distribution reveal) as "the one
  improvement" — worth treating as a house rule for whichever game wins.
- The KB flags Blind Six's paper test must NOT use Google Forms (players can go back,
  which kills the tension) — the plan's §8 says the same. Consistent; keep the
  20-minute prototype plan.
