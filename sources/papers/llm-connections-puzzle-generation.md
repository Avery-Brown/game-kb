---
title: "Making New Connections: LLMs as Puzzle Generators for The New York Times' Connections Word Game"
author: Tim Merino, Sam Earle, Ryan Sudhakaran, Shyam Sudhakaran, Julian Togelius (NYU, Jester Labs)
type: paper
url: https://arxiv.org/html/2407.11240v1
access: full-text-read
tags: [content-pipeline, ai-generation, puzzle-design, difficulty, red-herrings, playtesting]
added: 2026-11-20
---

## TL;DR
- Generating a whole puzzle in one prompt works poorly. A multi-step pipeline works much better: a creator model builds one group at a time, an editor model fixes category names, and a human picks the best puzzles.
- In head-to-head blind tests, AI puzzles matched or beat real NYT puzzles about half the time on enjoyment, creativity and difficulty.
- Red herrings are what make a puzzle good, and an embedding-similarity score proved a useful stand-in for difficulty.

## Key ideas
- **How NYT makes Connections, as the paper describes it:** a creator drafts the puzzle, an editor tests and edits it, then a panel of testers rates quality and difficulty. Difficulty levers are word familiarity, how ambiguous the categories are, and variety of wordplay. "More overlap makes a harder puzzle."
- **Inferred rules for a valid puzzle:** 16 unique words, four groups of four, exactly one solution, and categories more specific than "5-letter words".
- **Red herrings come in two types.** *Overlap words* fit two categories. A *false group* is four words that look like a set but aren't one of the answers.
- **Design principles:** categories in one puzzle should be clearly distinct, a category name must not reuse its own answer words, and spelling must be exact. Breaking these makes players feel cheated.
- **Pipeline details:**
  - GPT-4 generates one group at a time: a category name plus a pool of 8 candidate words.
  - **Diversity fix:** early runs repeated the same categories, and changing temperature or seed didn't help. The fix was to have the model write a short story from 4 random words taken from real puzzles, then use it as inspiration.
  - **Category styles:** the prompt lists styles (synonyms, wordplay, fill-in-the-blank) and requires one. This produced groups like WORDS THAT CAN FOLLOW "FIRE".
  - **Intentional-overlap tree:** each new group reuses a word from an earlier group under another meaning.
  - **False-connection tree:** a root "false group" is never placed in the puzzle. Each of its words seeds a real group, so solvers see five apparent groups but only four are real.
  - **Picking the final four words uses embeddings, not the LLM.** LLMs were bad at judging difficulty. MPNet average cosine similarity tracks NYT difficulty colors: yellow 0.40, green 0.35, blue 0.29, purple 0.27 across 150 real puzzles.
  - **Editor prompt** renames groups that don't fit (HAWK THE WARES → THINGS FOR SALE). A final prompt assigns difficulty colors.
  - **Human selection:** 15 puzzles generated per type, 5 picked by hand.
- **Study design:** 78 responses from 52 users recruited on social media. Each played one AI and one NYT puzzle, in random order and unlabeled, then answered which was more creative, which was harder, and which they liked more.

## Concrete numbers
- Solve rates: one-step 58%, intentional overlap 31%, AI false group 56%, seeded false group 93%, NYT 69%. Pooled AI vs NYT was not significantly different.
- AI false-group puzzles were liked more than NYT in 43% of comparisons and tied in 14%.
- Overlap puzzles were rated harder than NYT in 60% of comparisons, and 69% of plays ended in four mistakes, so they were probably *too* hard.
- False groups with similarity above ~0.5 fooled players. Those below ~0.43 didn't.
- Free-text answers split: 6 players disliked the ambiguity and 7 liked it.

## How this applies to our daily game
- **This is our blueprint for the content pipeline.** Use separate generator, editor and difficulty-rater steps with narrow prompts, then a human picks the final puzzle. Don't use one mega-prompt.
- Inject randomness (seed words, a story prompt) to avoid repeated content.
- Use embeddings or other numeric measures, not LLM judgment, for difficulty and similarity.
- Cap difficulty. Players found the overlap puzzles unfair, and *fairness* was never measured, so we should measure it ("did this feel fair?").
- Generate a buffer of puzzles and review them weekly. Compare outputs against existing puzzles to avoid copying.

## Disagreements / caveats
- Small sample (78 responses), side-by-side difficulty judgments, and prior exposure only self-reported.
- GPT-4 cost limited scale. Open models at the time couldn't follow the prompts.
- The editor model "is not perfect" and naming mismatches still slip through.
- Players may tire of synthetic puzzles over time, which this study didn't measure.

## Our notes
