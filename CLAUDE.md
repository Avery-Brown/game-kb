# Game design knowledge base

Shared design knowledge for Avery, Chris and Loten's daily casual game. Origin: the "Daily Game Playbook" doc (https://claude.ai/artifact/YD7StiqcqkhHN6q1LnvxVd), built 2026-11-20.

## How to use (for Claude)
1. In any game design or build session, read `INDEX.md` and `principles.md` first. Together they're short. Then read `STATUS.md` — it's the current state (leaders, open decisions, next steps) and wins over any dated note it disagrees with.
2. Open `topics/*.md` for the area in question. Open `sources/**` only when you need detail or a citation.
3. When you use an idea, cite the file (e.g. "per topics/scoring-and-game-theory.md").
4. Respect the `access:` field. `secondary-summary` and `partial` files aren't firsthand reads, so say so if it matters. `stub` files have no content yet.
5. Put new learnings (playtest results, decisions, our reading notes) in `our-notes/` or the `## Our notes` section of a source file. Never overwrite source summaries with opinions. When a note is superseded (dead scoring scale, replaced design), move it to `our-notes/archive/` with a line in that folder's README, and update `STATUS.md` and `INDEX.md` in the same commit.
6. When adding a source, use the frontmatter template in any existing source file, add a line to `INDEX.md`, and update `principles.md` only if a principle actually changes.
7. Keep files under ~300 lines; split rather than grow.

## Rules
- No long copyrighted passages. Summarize in our own words, use short quotes only, and link to the original.
- Specifics beat adjectives: numbers, named examples, dates.
- Don't invent content for sources nobody has read. Leave a stub.
