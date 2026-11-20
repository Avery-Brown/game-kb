# Prompt: Merge everything into one master doc

## Goal
Avery, Chris and Loten have built up research, ideas, reviews and book notes across two Claude Docs and a local knowledge base. Combine everything into **one master Claude Doc**. It should be the single place the three of us read to understand where the project stands, what we believe, and what to do next.

This is a merge, not a summary of summaries. Where sources agree, merge them into one statement. Where they conflict, or where a later review overturned an earlier conclusion, **the latest wins**. Note what changed in one line, with the date.

## Sources (read them all before writing)

**Claude Docs** (read with the docs tools; check each for comments and edits by Chris or Loten since creation):
1. "Daily Game Playbook": https://claude.ai/artifact/YD7StiqcqkhHN6q1LnvxVd (research, 2026-11-20)
2. "Game Ideas Round 1": https://claude.ai/artifact/DXYCAGFAUtewCVRnGKCahn (10 ideas, scores, review section, team "play daily" columns)

**Local knowledge base, `~/game-kb/`:**
- `INDEX.md`, `principles.md`, `glossary.md`, `CLAUDE.md`
- `topics/*.md` (8 syntheses, including Rubric v2 in `process-and-ideation.md`)
- `sources/**` (papers, articles, talks, books, newsletters, tools). Respect each file's `access:` field.
- `our-notes/ideas-2026-11-20.md` (full Round 1 writeups) and `our-notes/ideas-review-2026-11-20.md` (Rubric v2 review)
- `prompts/*.md` (for context only; don't merge them into the doc)

**Decisions made in conversation but not yet written into the docs** (include them):
- **Dead Center.** Revised version of Mid: name the item at the *middle* of a real ranked list (e.g. "a US state, aiming for #25 by population"). Scored by distance from the middle, so it works solo and the reveal is instant. Claude's Rubric v2 score: 66/80 (self-graded; confirm in a playtest).
- **"Double down" pick.** A once-a-day risk/reward choice to add to Blind Six and Dead Center (Schell's triangularity).
- **Blind Six prototype.** A one-page web build, not a Google Form, because a form lets players go back and change earlier placements.
- **Read in full since the playbook was written:** Hooked, Theory of Fun (2nd ed.), and the Wordscapes GDC slides. Partly read: Game Feel and The Art of Game Design.

## Structure of the master doc
Plant the outline first, then fill one section at a time.

1. **Where we are (½ page).** What the project is, who's involved, and the current status. Close with a "next 3 actions" checklist.
2. **The bet.** Current leading ideas and why. Include a ranked table using Rubric v2 with columns for: Claude score, team scores (from the Round 1 doc; mark blanks), and status (test next / reserve / dropped, with the reason). Add Dead Center and Bracket + Locks as rows.
3. **Principles we design by.** Merge `principles.md`, the playbook's top 10, and the book takeaways into one ranked list of about 15, deduplicated. Each item gets a one-line "why" and a source link.
4. **How we evaluate ideas.** Rubric v2 (weights + 1/3/5 anchors), the ethics and moderation gate, Schell's Eight Filters as a final check, and Koster's game-atoms checklist. Show how they fit together, e.g. "rubric to rank, filters + atoms to sanity-check".
5. **How we test.** The gated pipeline (stages + pass criteria), paper-test plans for the ideas we'll test next, playtest rules (Schell's 5 questions, friend bias, watch faces), metrics and benchmarks, and Habit Testing after launch (Eyal's 5% rule).
6. **Design playbook for the build.** Practical guidance by topic, merged across sources:
   - the core loop and Hook mapping
   - the share card
   - the reveal and game feel (100 ms, staging, fun failure states)
   - puzzle principles (Schell's 10)
   - scoring and anti-gaming
   - content pipeline (AI + human gate, solver verification)
   - onboarding and mobile UX
   - streaks and ethics
   - monetization
7. **Market landscape.** One table of every existing game we found (Krillion, Farout, Wonderhop, Scrandle, askUs, BlindRank, Clues by Sam, NYT Games, etc.): what it does, how it's close to which of our ideas, and the lesson.
8. **Open questions and decisions needed.** Every unresolved question across all sources, deduplicated, as a plain checklist. Don't assign owners or add owner fields for now.
9. **Changelog.** What changed between the playbook, Round 1, the review, and later decisions, newest first.
10. **Sources.** Every source we used, with an access level (full / partial / secondary / stub), grouped by type, plus links to the two earlier docs and the knowledge base location.

## Rules
- **Latest wins.** Rubric v2 replaces v1. The review's ranking replaces Round 1's. Note each reversal once in the changelog, not throughout the doc.
- **Don't drop team input.** Carry over any scores, comments or edits Chris or Loten made in the earlier docs, credited to them. If none exist, say so in the "Where we are" section.
- **Copyright:** book material appears only as paraphrase in our own words with short quotes (under ~20 words), never long passages, exactly as in `sources/books/*.md`.
- **Be honest about evidence:** flag self-graded scores, vendor-sourced benchmarks, secondary summaries and stubs. Mark guesses as guesses.
- **Scannable:** lead each section with its point, use tables for comparisons, numbers over adjectives, and keep it under ~15 pages. Link to the knowledge base for depth instead of copying it.
- Use a diagram where the shape matters (the pipeline with gates; optionally the Hook loop for our game), and tables elsewhere.
- Keep the two earlier docs unchanged. Link to them from the master doc.

## After the doc is done
1. Add a line to `~/game-kb/INDEX.md` pointing to the master doc, and update the game-design-kb memory entry with its link.
2. Reply in chat with the link and a 3-line summary of what changed versus the earlier docs.
