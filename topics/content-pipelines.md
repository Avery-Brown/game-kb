# Content pipelines

**Bottom line:** a daily game needs 365 good puzzles a year. Use AI drafts with a human gate, never AI straight to live, and keep a 30-day buffer reviewed weekly.

## Options
| Approach | Cost per puzzle | Quality risk | Example |
| --- | --- | --- | --- |
| Hand-authored | High | Low (with a good editor) | NYT Connections: creator → editor → test panel |
| Procedural (code) | ~0 | Same-y or broken | Sudoku |
| AI-assisted + human gate | Low | Medium | NYU Connections study |
| Player-generated | 0 | High, needs moderation | GeoGuessr community maps |

## Lessons from the NYU LLM Connections study → [llm-connections-puzzle-generation](../sources/papers/llm-connections-puzzle-generation.md)
- One mega-prompt fails ("the more rules we added, the more GPT seemed to ignore them"). Use separate roles: generator → editor → difficulty rater → human pick.
- Generate **one piece at a time** (one group, one prompt), each with a candidate pool.
- **Diversity:** inject random seed words or a story prompt. Changing temperature alone doesn't fix repetition.
- **Require a category style** (wordplay, fill-in-the-blank, synonyms) to get variety.
- **Use embeddings, not LLM judgment, for difficulty and similarity.**
- Red herrings make the puzzle, but too many feel unfair. Measure "did this feel fair?" in playtests.
- Results: AI puzzles matched or beat NYT puzzles about half the time in blind comparisons (n=78).

## Practitioners
- **Clues by Sam:** generated puzzles, verified by a logic solver ("always 100% correct"), with difficulty rising through the week. → [clues-by-sam](../sources/articles/clues-by-sam.md)
- **NYT Connections:** began at an internal Game Jam. The editor works from a Google Sheet. Overlap beats trivia for difficulty. 60 boards were ready at beta. → [connections-wyna-liu](../sources/articles/connections-wyna-liu.md)
- **NYT brand:** "human-made, edited, curated, tested". If we use AI, keep a human editor and say so. → [nyt-games-jonathan-knight](../sources/articles/nyt-games-jonathan-knight.md)

## Curation is a feature
- Wordle's word list was cut from ~13K to common words. Fairness beats a big pool. → [wardle-time-interview-2022](../sources/articles/wardle-time-interview-2022.md)

## Long-term depth
- Archive of past puzzles (a natural paid unlock).
- Personal stats: distribution, best day, rarest answer.
- Themed weeks, holidays, categories (Farout Plus sells genre packs).
- Friend leagues (the same pattern as the Yappers site).
- Combine a few elements to get variety cheaply (the Royal Match obstacle lesson).

## Test before committing to an idea
Hand-write 10 puzzles. If 10 is painful, 365 will be impossible.
