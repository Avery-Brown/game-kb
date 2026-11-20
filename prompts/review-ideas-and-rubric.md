# Prompt: Review the Round 1 game ideas and the scoring rubric

## Why this review exists
Claude came up with the 10 ideas *and* scored them, so this is self-grading. Three ideas tied at 20/25, and the rubric itself has never been tested. Your job is to be the outside critic. Check whether the scores hold up against our research, and whether the rubric measures what actually makes a daily game work. Be skeptical; agreeing with the earlier pass is not the goal.

## Read first
1. `~/game-kb/our-notes/ideas-2026-11-20.md`: the full writeups, the scores and their reasons.
2. The shared doc "Game Ideas Round 1" (https://claude.ai/artifact/DXYCAGFAUtewCVRnGKCahn): read it with the docs tools to pick up Avery, Chris and Loten's "play daily" scores and any comments. If the columns are still blank, say so and continue.
3. `~/game-kb/principles.md`, `topics/process-and-ideation.md` (rubric + pipeline), `topics/retention-and-habits.md`, `topics/scoring-and-game-theory.md`, `topics/sharing-and-virality.md`, `topics/metrics-and-testing.md`.
4. As needed: `sources/books/theory-of-fun-koster.md` (mastery → boredom), `sources/papers/mda-framework.md`, `sources/articles/clues-by-sam.md`, `sources/talks/gdc-2023-wordscapes-design-analytics.md`.

## Part A: Review the rubric itself
The current rubric has 6 equally weighted criteria, each scored 1–5: we'd play daily · instantly understandable · shareability · content cost · build effort · defensibility.

Assess it against the knowledge base:
- **What's missing?** Test these candidates against our research and include each only if the research supports it:
  - Skill ceiling or mastery. Koster says games die once mastered, so does the game keep showing new patterns?
  - Habit strength: does it work as a 2–5 minute ritual with a reason to return tomorrow?
  - Instant payoff: is the reward delivered the same session, or a day later?
  - Cold-start viability: is it fun with 10 players, or does it need a crowd?
  - Ease of measuring: can we track D1/D7 and share rate clearly?
  - Ethics and moderation risk.
- **What's redundant or mis-weighted?**
  - Build effort and content cost are about *our cost*, not player fun. Should they count as much as "we'd play daily"?
  - Defensibility partly duplicates originality.
- **Calibration:** are the 1 and 5 descriptions concrete enough that two people would give the same score?
- **Output:** propose **Rubric v2**. List the criteria with weights adding to 100%, concrete descriptions for 1, 3 and 5, and the KB file that justifies each criterion. Keep it to 8 criteria or fewer. Say which current criteria you'd drop or merge, and why.

## Part B: Review each idea's scores
For each of the 10 ideas:
1. **Check every score against the evidence.** Is the reason in the writeup true and consistent with the KB? Look especially for:
   - Inflated scores where the writeup's own red flags argue for a lower one. Example: Blind Six "Build 5" vs the fact-check risk; Bracket "Share 4" when results only lock the next day.
   - Inconsistencies between ideas: the same weakness scored differently, e.g. a one-day delay in Emoji Relay vs Fake Out.
   - Originality claims. Re-run a quick web search on the top 5 for anything the first check missed.
2. **Re-score under Rubric v2**, with a one-line reason per criterion citing a KB file.
3. **Catch what the scores missed:** how dominant strategies, cold start, answer sites and luck vs skill each affect the idea.
4. **One improvement:** the single change most likely to raise it. Example: Bracket + Call Your Shot's 🐑/🦄 bet as a skill layer.

## Part C: Look at the set as a whole
- Is the set diverse enough? Note which verbs, MDA aesthetics and audiences are over- or under-represented. Example: 5 of 10 rely on crowd-relative scoring.
- **Combinations:** do any two ideas make a stronger game together? Score up to 2 combinations under Rubric v2.
- **Blind spots:** any category of idea the brainstorm never explored that our research suggests could be strong?

## Output
1. **Verdict (3–5 sentences):** do the original rankings hold? What changed and why?
2. **Rubric v2:** a table of criterion · weight · 1/3/5 descriptions · source in the KB.
3. **Re-scored ranking:** idea · old Claude score · new weighted score (/100) · team "play daily" scores, if filled in · biggest change and why.
4. **Per-idea notes:** score corrections, missed risks, one improvement each.
5. **Paper test recommendation:** the 2–3 ideas (or combinations) to test first, with changes to the test plans if needed.
6. **Open questions** for Avery, Chris and Loten to settle.

## Where to save
- Write to `~/game-kb/our-notes/ideas-review-<YYYY-MM-DD>.md`.
- Update `topics/process-and-ideation.md` with Rubric v2, keeping v1 underneath with the date it was replaced.
- Add a short "Review" section to the "Game Ideas Round 1" doc: the verdict, the re-scored ranking table, and the recommendation. Keep everything else in the doc unchanged, including the team's score columns.

## Rules
- Cite a KB file or source URL for every material claim. Mark guesses as guesses.
- Don't make scores more lenient to protect earlier work. Make them harsher where the evidence says so.
- Don't change the team's scores or comments. Show them next to Claude's scores, never merged into them.
- Keep the voice short and specific: numbers, examples, sources.
