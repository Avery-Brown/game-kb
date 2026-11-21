# Review of Round 1 ideas + rubric (2026-11-20)

Run from `prompts/review-ideas-and-rubric.md`. Reviews `ideas-2026-11-20.md` and the doc "Game Ideas Round 1" (rev 5: **team "play daily" columns still blank**).

## 1. Verdict
The original rankings don't hold. Rubric v1 put 2 of its 6 criteria on *our costs* (content, build) and none on *mastery*, *payoff timing* or *cold start*. That rewarded cheap, poll-like ideas: Know Your Squad tied for #1 despite thin skill and a delayed reveal. Re-checking originality also found close existing games for the two other tied leaders: askUs (daily friend polls) and Scrandle (daily food matchups scored against the crowd's consensus). Under a weighted Rubric v2, the order becomes **Blind Six (63/80) → Call Your Shot (58) → Left on Read (57)**, and Know Your Squad falls to #9. A structural issue matters more than any single score: **6 of 10 ideas need a crowd to be fun, and we launch with roughly 20 friends.**

## 2. Rubric v2

Ethics and moderation is a **gate**, not a score: an idea needs a workable plan for harmful content before it's tested.

| Criterion | Weight | 1 = | 3 = | 5 = | KB source |
| --- | --- | --- | --- | --- | --- |
| We'd play it daily (team avg) | 20% | Wouldn't open it twice | Would play when reminded | Would open it unprompted every morning | principles.md #1; wardle-time-interview-2022 (built for an audience of one) |
| Mastery / skill ceiling | 15% | A poll with nothing to get better at | Some skill, plateaus within weeks | Deep skill that refreshes daily; can't be "solved" | theory-of-fun-koster; mda-framework (Challenge) |
| Shareability | 15% | Nothing worth posting | Shareable but not a brag | Spoiler-free brag that makes others want to play | topics/sharing-and-virality.md |
| Instant payoff | 10% | All reward arrives tomorrow | Partial reveal now, rest tomorrow | Full reveal in the same session | hooked-eyal (variable reward); game-feel-swink (reveal moment) |
| Cold-start viability | 10% | Broken without 1,000+ players | Works with ~50 using AI seeding | Fun with 1 player (vs truth or logic) | topics/scoring-and-game-theory.md (self-referential rarity) |
| Originality + defensibility | 10% | A near-identical game exists | Exists in another form; real twist | Nothing close; moat in voice, community or content | topics/sharing-and-virality.md (clone defense) |
| Production cost (content + build) | 10% | Daily hand-crafting + complex backend | Weekly review + moderate backend | Generated in minutes, weekend build | topics/content-pipelines.md |
| Instantly understandable | 10% | Needs a tutorial | One sentence of explanation | Understood from one screenshot | topics/onboarding-and-mobile-ux.md |

**Changes from v1:** content and build are merged into one 10% criterion, down from 2/6 of the score. Defensibility is merged with originality. Added: mastery, instant payoff, cold start. Measurability was dropped because every web idea is equally easy to measure (topics/metrics-and-testing.md). Ethics became a gate.

**Scoring:** weighted score = Σ weight × (score ÷ 5). Claude scores 7 criteria (out of 80). The team's average "play daily" adds up to 20, for 100 total.

## 3. Re-scored ranking

| v2 rank | Idea | v1 Claude /25 | Mastery | Share | Payoff | Cold start | Orig+Def | Cost | Understand | **v2 Claude /80** | Team (/20) | Biggest change |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Blind Six | 20 | 3 | 4 | 5 | 5 | 2 | 4 | 5 | **63** | blank | Single player against the truth, instant reveal; v1 never credited these |
| 2 | Call Your Shot | 17 | 4 | 4 | 5 | 3 | 2 | 3 | 4 | **58** | blank | Two layers of skill, and an AI-seeded pool fixes cold start |
| 3 | Left on Read | 15 | 4 | 3 | 5 | 5 | 3 | 2 | 3 | **57** | blank | Deep logic skill + works solo; v1 over-punished build cost |
| 4 | Bracket of the Day | 20 | 2 | 4 | 4 | 3 | 2 | 5 | 4 | **54** | blank | Poll-like (low mastery); Scrandle and Daily Hot Takes are close |
| 4 | Fake Out | 18 | 4 | 4 | 3 | 2 | 4 | 3 | 3 | **54** | blank | Human opponents keep the bluffing fresh, but it needs a crowd |
| 6 | Commissioner's Court | 19 | 2 | 3 | 4 | 3 | 3 | 4 | 4 | **51** | blank | Share card was inflated (see notes) |
| 7 | Emoji Relay | 19 | 3 | 4 | 3 | 2 | 3 | 3 | 3 | **49** | blank | Content cost was underrated (moderation) |
| 7 | Contrarian Draft | 17 | 3 | 4 | 3 | 2 | 3 | 3 | 3 | **49** | blank | The uniqueness bonus needs a crowd |
| 9 | Know Your Squad | 20 | 2 | 2 | 2 | 5 | 2 | 4 | 5 | **48** | blank | askUs exists; delayed reveal; little to master |
| 10 | Mid | 15 | 2 | 4 | 4 | 2 | 2 | 3 | 2 | **44** | blank | Confusing and noisy |

Weights: Mastery 15, Share 15, the rest 10 each (Claude's part totals 80).

## 4. Per-idea notes

**Blind Six (63)**
- **Corrections:** v1 Build 5 is fair; content needs daily fact-checking, which is reflected in Cost 4.
- **Missed risk:** luck dominates when items are close together. Avoid near-ties in values ([gdc-2023-cards-dice-rngs](../../sources/talks/gdc-2023-cards-dice-rngs.md): let players manage randomness).
- **Originality:** BlindRank exists (scored vs community consensus, not confirmed daily), and DailyRank is an unclear match.
- **Improvement:** a difficulty ramp through the week plus sports and pop-culture themes (the Clues by Sam pattern), and a "lock confidence" token to add skill.

**Call Your Shot (58)**
- **Corrections:** Cold start goes from implicit to 3, because an AI reference pool can seed rarity tiers until there are enough players (topics/scoring-and-game-theory.md).
- **Missed risks:** answer-sheet sites (Krillion already has them); invalid-answer exploits (needs the validation pipeline).
- **Originality:** Wonderhop has separate popular and rare modes; the per-prompt bet is new.
- **Improvement:** show the crowd's distribution after the reveal ("41% said pepperoni"), which feeds the brag and teaches crowd-reading.

**Left on Read (57)**
- **Corrections:** v1 Build 2 stays as Cost 2, but its weight drops from 2/6 of the score to 10%.
- **Missed risk:** writing quality is the whole game, and AI chat banter can feel generic.
- **Originality:** a crowded logic genre, but the group chat format is new (text imonies isn't daily).
- **Improvement:** recurring characters with personalities, so the chat becomes a serial (adds Narrative).

**Bracket of the Day (54)**
- **Corrections:** Defensibility 3 → Orig+Def 2. Scrandle does daily food pairs judged against the crowd; Daily Hot Takes (Herd Game) does opinions against the crowd; Jackbox has Bracketeering.
- **Missed risk:** "match the crowd" converges on obvious picks, a focal-point equilibrium that gets boring.
- **Improvement:** the combination below.

**Fake Out (54)**
- **Corrections:** none; v1 was consistent.
- **Missed risk:** the truth can be looked up, so time limits help.
- **Improvement:** seed with AI-written fakes so day 1 works with few players.

**Commissioner's Court (51)**
- **Corrections:** the share card "ruled with the majority 4/5" implies 5 cases a day, but the loop has one case. Share 4 → 3.
- **Missed risk:** off-season dead months.
- **Improvement:** broaden to "rule on the dispute" for any domain (roommates, sports calls) to escape seasonality.

**Emoji Relay (49)**
- **Corrections:** Content 5 is inconsistent with Fake Out's 4, since both need moderation. Cost 3.
- **Missed risk:** emoji are a small vocabulary, so clues repeat.
- **Improvement:** a themed week; makers can tag difficulty.

**Contrarian Draft (49)**
- **Missed risks:** stat data licensing; the optimal pick becomes known after a week.
- **Improvement:** hide pick rates until the daily lock and rotate eras daily.

**Know Your Squad (48)**
- **Corrections:** Defensibility 4 → Orig+Def 2: [askUs](https://apps.apple.com/us/app/-/id6446650376) offers daily friend polls (1M+ downloads per an unofficial listing). Share 3 → 2: the share card means nothing outside the group.
- **Missed risks:** bullying fails the ethics gate without strict prompt filtering; Gas (2022 friend-poll app) peaked and faded.
- **Improvement:** run it as a *feature* inside another game (e.g. Yappers), not as the game itself.

**Mid (44)**
- **Corrections:** none. It stays a wildcard and could become a weekly bonus mode inside Call Your Shot.

## 5. Set-level review
- **Crowd dependence:** 6 of 10 need a crowd to score (Squad, Bracket, Call, Draft, Court, Mid), and 2 more need the crowd to make content (Emoji, Fake Out). Only Blind Six and Left on Read work for one player, which is why they rose.
- **Aesthetics:** heavy on Fellowship and Expression. Missing: **Submission/zen** (Wordscapes' "zen-like relaxing"), **Narrative** (serialized stories), **Discovery** (exploration), **Sensation** (feel and dexterity).
- **Verbs:** voting, predicting and ranking dominate. Missing: build, spatial or visual, word or letter manipulation.
- **Blind spots for Round 2:**
  1. A *serialized daily mystery*: each day is a chapter, and a week solves the case (Narrative + Challenge; Clues by Sam's generator approach).
  2. A *calm* daily ritual game (Submission; the Wordscapes positioning).
  3. A visual or spatial puzzle (no typing; mobile-first).

### Combination scored under v2
**Bracket + Locks:** an 8-item bracket scored by matching the crowd, plus 2 "🔒 lock" picks per day that score double or zero (Call Your Shot's bet mechanic).
- Mastery 3, Share 4, Payoff 4, Cold start 3, Orig+Def 3 (no daily bracket with confidence locks found), Cost 5, Understand 4 → **59/80**, above both parents.

## 6. Paper test recommendation
1. **Blind Six.** It's cheapest and fun with a single player. **Change:** don't use Google Forms. Players can go back, which destroys the core tension. Build the 20-minute single-page prototype instead. Themes: day 1 movies, day 2 NBA career points (fact-checked), day 3 US state populations.
2. **Call Your Shot.** **Plan:** a Google Form with 5 prompts and a 🐑/🦄 call each; post in 2 chats for ≥10 players. The organizer tallies answer frequency at 9pm (rare = given by ≤10% of players). **Pass:** average call accuracy above 60% by day 3 (skill emerging, not coin flips), plus people returning without a reminder.
3. **Bracket + Locks** (optional, very cheap). Same plan as the original bracket test, plus 2 lock picks.

Reserve: **Left on Read.** Hand-write 3 puzzles to test whether the chat format is fun before investing in a generator.

## 7. Open questions for Avery, Chris, Loten
1. Fill in the "play daily" scores (worth 20% of the total). This could reorder everything.
2. Is "fun with just our friends" a hard requirement for v1? If yes, raise the cold-start weight.
3. Sports-only audience OK, or must it be broad?
4. Are we willing to moderate player-made content? If not, drop Emoji Relay, Fake Out and Know Your Squad.
5. Do the v2 weights match what we care about? Adjust them before Round 2.
