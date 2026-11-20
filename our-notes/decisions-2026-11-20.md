# Decisions log: Claude session, 2026-11-20

Everything decided about the game in Avery's long Claude Code session on 2026-11-20: research → KB → ideas → reviews → master doc → Mid redesign → repo. Later decisions replace earlier ones; where something was reversed, both are noted. Scores are self-graded by AI and nothing has been playtested.

## 1. The project
- **What:** an original daily casual web game. One shared puzzle a day, 2–5 minutes, a spoiler-free share card. Built for ourselves first.
- **Who:** Avery, Chris, Loten. Claude does research, prototypes and analysis; Muse does independent idea review and rescoring.
- **Spark:** Krillion (daily open prompts, rarer answers score more) and its App Store copy Farout (#2 in Trivia within weeks). Lesson: daily shareable formats spread fast, and clones arrive just as fast. The moat is voice, community and speed, not the mechanic.
- **Platform:** web first (Next.js on Vercel, same stack as Yappers). Installable web app once we have regulars; native only when a clone takes the store spot or push becomes key.
- **Ethics line:** no fake urgency, no loot boxes, no paid streak rescue, no guilt notifications, at most one opt-in reminder a day. A free streak freeze.
- **Money:** free and ad-free for v1. Later: paid packs or archive (Clues by Sam model), then maybe a "Plus". Test willingness to pay with a fake-door "Plus, coming soon" button. Business vs passion project is still undecided.

## 2. How we score ideas: Rubric v2.1, out of 80
| Criterion | Weight |
| --- | --- |
| Mastery (skill + a risk/reward choice + content that stays fresh) | 15 |
| Shareability | 15 |
| Instant payoff | 10 |
| Works with few players | 10 |
| Originality + defensibility | 10 |
| Production cost | 10 |
| Instantly understandable | 10 |

Points = weight × score (1–5) ÷ 5.

**History:**
- v1: 6 equal criteria, out of 30. Replaced because it overweighted our own costs.
- v2: weighted criteria out of 100, including a 20-point "we'd play it daily" criterion.
- v2.1: Mastery was widened to include a risk/reward choice (Schell: ~8 in 10 unfun prototypes lack one) and content freshness (Eyal: fixed content goes stale).
- Dropping the per-person score columns made it out of 80.

**Outside the score:**
- **"Would we play it daily?"** is an unscored team gut check that can veto any score.
- **Ethics and moderation** is a pass/fail gate.
- **Final checks:** Schell's Eight Filters and Koster's game-atoms checklist.

**Rule:** every leading idea needs a once-a-day risk/reward choice, such as a 🔒 double down, a lock, or a bet.

## 3. Ideas: where things stand
**Three rankings exist.** The newest is the KB-corrected rescore in `ideas-round3-muse-rescore-2026-11-20.md` (revised by a later session; see `ideas-round3-analysis-2026-11-20.md`). The doc's Game ideas tab still shows the *first-pass* numbers until it's updated.

| Idea | Muse /80 (KB-corrected, newest) | Muse /80 (first pass) | Claude /80 (earlier) |
| --- | --- | --- | --- |
| The Milk Run (new, Muse) | 64 | 66 | — |
| Mid | 64 | 60 | 66 |
| Split Second (new, Muse) | 63 | 65 | — |
| Closeout (new, Muse) | 63 | 65 | — |
| Ballpark | 61 | 65 | 64 |
| Blind Six | 61 | 61 | 63 |
| Halfway Line | 61 | 62 | 63 |
| Now Boarding (new, Muse) | 60 | 63 | — |
| Quadrant | 58 | 59 | 60 |
| Bracket + Locks | 57 | 56 | 59 |
| Ten Words | 57 | 59 | 59 |
| Odd One In (new, Muse) | 56 | 58 | — |
| Call Your Shot | 55 | 47 | 58 |
| Left on Read (+ Read Receipts) | 55 | 45 | 57 |
| Fake Out | 52 | 41 | 54 |
| Bracket of the Day | 51 | 53 | 54 |

- **Dropped earlier because near-copies exist:**
  - Teammate chain (NBA Hoop Connect)
  - Hot Take % (Pollster, 94%)
  - Category wager (Bloomberg Pointed)
  - Know Your Squad (askUs)
  - Daily Unfold, and the guess-the-year ideas
- **Dead Center** (name the middle item of a real ranked list) was merged into Mid.
- **Blind Six's test format** changed from a Google Form to a one-page web build, because a form lets players go back and change earlier answers.
- **First cheap tests proposed in the Game ideas tab:**
  - Split Second: group chat plus phone stopwatches
  - Mid: paper test, "a country starting with P, aim for the middle"
  - The Milk Run: a one-page prototype

## 4. Mid: the redesign Avery favors (decided in chat, not yet rescored)
Avery prefers Mid for marketing: it's funny, has a gimmick, is based on public opinion like Krillion, and lends itself to heavy AI use. Muse's scores (60 first pass, 64 KB-corrected) are for the **older** design (real ranked lists plus one crowd round). This redesign answers Muse's two objections: the daily content treadmill and needing a crowd.

**Rule:** "Name the most mid answer": the answer at the crowd's cumulative 50% point. Half of people said something more popular, half said something rarer.

**Daily format (Krillion-style):**
- 5 prompts, about 20 seconds each.
- Mostly closed lists, e.g. "a country starting with P", NBA teams, Beatles songs. Easy Monday, harder and more open-ended by Sunday.
- **Instant scoring** against an answer key that's fixed before the day starts.
- **Mid-o-meter:** a live needle hunts while you type, then lands with an overshoot and settles. Every tap responds within 100 ms, the score ticks up, and misses get a playful animation rather than a red X.
- **Zones:** 🔥 too common · warm · 🥣 just right · cool · 🧊 too rare. Zones instead of an exact target soften noise and answer-sheet leaks.
- **🔒 Double down:** once a day, doubles or zeroes one prompt.
- **AI roast line** after each answer, e.g. "Paraguay. Painfully, perfectly mid."
- **Reveal:** the full spread of answers (the "hunt" reward).
- **Quirky answers without skewing the middle:**
  - answers given only once are excluded, or the long tail is trimmed, when computing the middle
  - a separate 🃏 wildcard slot scores weird answers on their own
  - the funniest real one-offs go into a "Hall of Weird"

**How the answer key is built:**
- **Start:** AI-seeded "virtual respondents" (e.g. 100). The AI estimates answer *shares* rather than sampling answers, to reduce its bias toward obvious answers.
- **Gut answers:** after playing, players give 5-second gut answers to some of *tomorrow's* prompts. That's the Hook model's investment step (it loads tomorrow's reason to come back), and it keeps answers from being influenced by the reveal.
- **Fade-out:** AI respondents fade as real answers grow. A prompt's key is fully people-based at ~300–500 answers, about 1,200 gut answers a day.
- **Calibration:** track how far off the AI estimate was, to correct future estimates.

**Share card:** `Mid #142 🥣🔥🥣🧊🥣 🔒×2 · "Paraguay — painfully mid" · More mid than 84% of players · link`. No answers shown.

**Candidate target feeling:** "smug" (you read the room better than everyone else). This is a guess to test.

**Known risks:**
- the AI's starting key skews toward obvious answers
- mastery may level off once players learn "mid = the 3rd or 4th answer that comes to mind"; the fix to test is a "Spread" round (name the top, mid and rare answer)
- typing is slower than tap-only ideas
- "Mid" is a generic word and needs a distinct brand
- answers leak once the day starts

Claude's rough self-score for the redesign: ~67/80 (Mastery 12, Share 15, Payoff 10, Few players 8, Original 8, Cost 6, Clear 8). Don't fold in Ballpark or Blind Six mechanics (Koster: one lesson per game).

## 5. AI prompt pipeline (for Mid, reusable for others)
1. **Generate** candidate prompts from a category × twist grid (country × starting letter, NBA × conference…), with random seed words to avoid repeats. Per NYU's study, one big prompt fails; separate steps work.
2. **List every valid answer** in a separate AI step. Code checks closed lists against real sources.
3. **Estimate the spread** as shares.
4. **Filter automatically:**
   - 8–40 valid answers
   - no single answer above ~35%
   - most people can name 3
   - not a repeat of a recent prompt
5. **Human pick weekly** from a 30-day buffer: swap duds, put an easy prompt first each day, vary the categories.
6. **People's gut answers replace the AI estimate** before each prompt goes live.

**Supply:** 5 prompts a day is ~1,800 a year. Categories × constraints give thousands. The bottleneck is gut-answer volume, not prompts.

**AI inside the game:**
- answer matching ("Phillipines" = "the Philippines" = "PH")
- an AI judge for edge cases, ruled once and cached
- the roast line
- picking entries for the Hall of Weird

**Guardrails:** fact-check every closed list before it ships, keep a human final pick, and expect answer-sheet sites.

## 6. How we test (gated; most ideas should die at steps 1–2)
1. **Score and shortlist** (done). Gate: friends' gut checks and top 3 narrow it to ~3 ideas.
2. **Paper test in the group chat**, 2–3 days. Gate: people ask for tomorrow's puzzle unprompted.
3. **Ugly prototype**, 1–2 evenings with AI, share card included, ~20 friends. Gate: friends replay on their own.
4. **Friends beta with analytics**, ~2 weeks, 100–200 players. Gate: D7 ≥ 10% and sharing climbing.
5. **Public launch** plus weekly improvements.

- **Proposed kill rule** (to confirm): D7 < 10% after 200 players and 3 rounds of changes → move to the next idea.
- **Metrics:** D1/D7/D30, completion rate, share rate, K-factor. Use PostHog or Vercel Analytics.
- **Small scale:** under ~1,000 daily players, skip A/B tests; watch 5 people play without helping.
- **After launch:** Eyal's habit testing (devoted players ≥ 5%).

## 7. The master doc ("Daily Game Master Plan", a Claude Doc)
- **Standalone:** no links to other docs, no local paths, no owner fields. Book material only as paraphrase.
- **Tabs, in order:**
  1. **How we pick:** the criteria and the step-by-step process.
  2. **Game ideas:** Muse's 16 ideas, the score breakdown, a Yes/Maybe/No gut-check dropdown per person, a top-3 table and cards. This is the tab to share with friends.
  3. **The main tab:** the full plan, finalized.
  4. **Research library**
  5. **Toolkit**
- **Main tab structure:** foundation first, to build credibility with Chris and Loten.
  1. Where we are
  2. How we built this
  3. How daily games work (Playbook-depth, added this session)
  4. Principles
  5. Market landscape
  6. How we evaluate ideas
  7. The bet
  8. How we test
  9. Design playbook
  10. Open questions
  11. Changelog
  12. Sources
- **Removed:**
  - the old Idea cards tab (replaced by Game ideas)
  - the per-person score columns
  - "Next 3 actions" (Avery deleted it; don't recreate it)
- **Known mismatch:** "The bet" in the main tab shows Claude's earlier ranking (Mid 66), and the Game ideas tab shows Muse's first-pass scores; neither has the KB-corrected rescore yet.

## 8. The knowledge base and repo
- `~/game-kb` is mirrored in the private GitHub repo `Avery-Brown/game-kb`. Keep it private: the book notes come from books Avery bought.
- The Claude Doc is for discussion and decisions; the repo is for research and notes.
- Commits use Avery's GitHub no-reply address.
- Muse is connected to the repo. New Muse work goes in `our-notes/`.
- Book access levels:

  | Book | Read |
  | --- | --- |
  | Hooked | Full |
  | Theory of Fun, 2nd ed. | Full |
  | Wordscapes GDC slides | Full |
  | Art of Game Design | Partial |
  | Game Feel | Partial (ch. 1, 2, 9, 17) |
  | Glued to Games | Secondary, from memory |

  Three GDC talks are found but not watched.

## 9. Still open
- Friends' gut checks and top 3 (in the Game ideas tab).
- Update the doc's Game ideas tab to the KB-corrected scores, and "The bet" to match.
- Rescore the Mid redesign.
- Write the Mid redesign into the doc.
- Build a starter bank of 30 Mid prompts with answer lists and estimated spreads.
- Build a clickable Mid-o-meter prototype.
- Decide whether "fun with just our friends" is a hard requirement for v1.
- Decide whether a sports-only audience is OK.
- Decide whether we'll moderate player-written content; if not, Fake Out is out.
- Business or passion project?
- Choose the one-word target feeling.
- Confirm the kill rule.
- Choose the first audience (which group chats, leagues or subreddits).
- Plan for a clone in month two.
- Decide when to lock a name and app listing.
