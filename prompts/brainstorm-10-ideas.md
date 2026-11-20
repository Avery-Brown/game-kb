# Prompt: Brainstorm 10 daily game ideas and score them

## Setup (read before generating anything)
Read these files in `~/game-kb/`, in this order: `INDEX.md`, `principles.md`, `topics/process-and-ideation.md`, `topics/scoring-and-game-theory.md`, `topics/sharing-and-virality.md`, `topics/content-pipelines.md`. Open individual source files only when you need a detail or citation.

## Who we are
Avery, Chris and Loten: three friends building an original daily casual game to play ourselves and then grow. We build with AI coding tools on a web-first stack (Next.js on Vercel). The spark was Krillion (daily rarity trivia) and how quickly a copy (Farout) appeared in the App Store.

**Our interests (fill in before running; leave blank to skip):**
- Avery: <e.g. sports, fantasy leagues, trivia, ...>
- Chris: <...>
- Loten: <...>
- Games we're all playing lately: <...>

## Task
1. **Go wide first.** Write 25+ one-line concepts using at least four of the ideation methods in `topics/process-and-ideation.md`: verb first, remix two mechanics, our obsessions, constraints, flip something. Show this raw list briefly.
2. **Narrow to 10 that differ from each other.** Across the 10, vary:
   - the core verb (guess, rank, predict, connect, sort, bluff, draw...)
   - the target MDA aesthetics (at least 4 different main pairs)
   - the content source (hand-made, procedural, AI + human, crowd-generated)
   - include **at least 2 wildcards**: strange ideas that could be great.
3. **Originality check.** For each idea, search the web for existing games that do the same thing. Name the closest match and state our twist in one line. If it's a reskin of an existing game with no real twist, replace it.
4. **Write each of the 10 using the one-page design doc template** from `topics/process-and-ideation.md`, plus:
   - **Sample day 1:** an actual puzzle or prompt, written out in full.
   - **Sample share card:** the exact text or emoji a player would post.
   - **Red flags:** dominant strategy, answer-sheet risk, content cost, cold start problems (e.g. rarity scoring with few players).
5. **Score each idea with the rubric** (1–5 per criterion):

| Criterion | 1 = | 5 = | Who scores |
| --- | --- | --- | --- |
| We'd play it daily | Meh | Already arguing about it | **Leave blank, for Avery, Chris, Loten** |
| Instantly understandable | Needs a tutorial | Gets it from one screenshot | Claude |
| Shareability | Nothing to post | The share card is a brag | Claude |
| Content cost | Hand-crafted art each day | Generated and reviewed in minutes | Claude |
| Build effort | Needs multiplayer servers | A weekend with AI | Claude |
| Defensibility | A clone copies it in a day | Community or taste-driven | Claude |

   - Give a one-line reason for every score, citing a KB file where relevant.
   - **Calibrate honestly.** Most ideas should land at 2–4 per criterion. Rate a 5 only when you can name the evidence. If more than 3 ideas score above 22/25 on Claude's criteria, re-score more strictly.

## Output
1. **Ranked table:** idea · one-liner · closest existing game · 5 Claude scores · Claude subtotal (/25) · three blank columns for Avery, Chris, Loten's "play daily" scores · final total (/30, filled in later).
2. **The 10 one-page design docs** (from step 4).
3. **Top 3 by Claude's subtotal**, each with a **paper test plan** (stage 2 of the pipeline): exactly how we'd run it by hand in a group chat for 3 days, what we'd post each day, and what response counts as passing ("people ask for tomorrow's puzzle").
4. **One paragraph:** which idea you'd bet on and why, plus the strongest argument against it.

## Where to save
- Write everything to `~/game-kb/our-notes/ideas-<YYYY-MM-DD>.md`.
- Also create a Claude Doc titled "Game Ideas Round 1" with the ranked table (the "play daily" columns are editable cells for each of us) and the top 3. That way Chris and Loten can score and comment.

## Rules
- Original ideas only. Inspired by a genre is fine; a clone with a new name is not.
- Every idea must fit a 2–5 minute daily session with a spoiler-free share card.
- No dark patterns (see the ethics line in `topics/retention-and-habits.md`).
- Be specific: real sample puzzles, real share text, real numbers.
