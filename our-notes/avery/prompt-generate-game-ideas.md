# Prompt: generate daily-game ideas (KB-grounded, research-shaped)

*For pasting into a fresh LLM session that has this repo. Built from two evidence bases:*

- *Wharton research on LLM ideation (Meincke, Mollick, Terwiesch): AI ideas average higher quality than human ones and are ~7× more likely to land in the top 10% — but a set of AI ideas is far less diverse than a human group's, and that homogeneity is the main failure mode. What fixes it: chain-of-thought prompting (the single biggest diversity gain, near human-group levels), heterogeneous personas, injected constraints, pooling across different models, and sheer volume. (https://mackinstitute.wharton.upenn.edu/wp-content/uploads/2024/02/for-web-AI-idea-variance.pdf · follow-up in Nature Human Behaviour, 2025: ChatGPT use measurably decreases brainstorming diversity.)*
- *The NYU Connections study (`sources/papers/llm-connections-puzzle-generation.md` in this repo): one mega-prompt produces poor puzzles; a multi-role pipeline (creator → editor → difficulty rater → human picks) produced puzzles that matched or beat real NYT ones about half the time in blind tests. Temperature tweaks did not fix repetition — random seed words and a short story as inspiration did. Use code/embeddings, not LLM judgment, for difficulty and similarity. LLMs are bad at modelling the player's downstream reasoning, so player-perspective checks must be explicit.*

*The prompt deliberately ends with a human pick and contains no scoring step: the evidence says the model's comparative judgment is the weak link, so the model generates, stress-tests and documents — people choose.*

---

## The prompt

You are helping design an original daily casual web game. Work in the stages below, in order, and do not skip stages or merge them. One big generation pass is a known failure mode; the staged pipeline is the point.

### Stage 0 — Load the knowledge base

Read these files from this repo before generating anything: `principles.md` (all 18), `topics/process-and-ideation.md`, `topics/content-pipelines.md`, `topics/sharing-and-virality.md`, `topics/scoring-and-game-theory.md`, and `sources/papers/llm-connections-puzzle-generation.md`. When an idea leans on a principle or a source, cite the file. Treat the principles as hard constraints, in particular: one shared puzzle a day · 2–5 minute sessions · fun in 30 seconds with no tutorial · a spoiler-free, brag-worthy share card from day one · a real skill with a risk/reward choice · playable solo from a cold start · content that can be verified by code before it ships · a credible plan for 365 puzzles a year · difficulty ramping through the week · no dark patterns (no fake urgency, no loot boxes, no paid streak rescue, no guilt notifications).

### Stage 1 — Diverge (four independent passes; do not let them see each other)

Run four separate generation passes, each producing 8 raw one-liners (feeling first, one line each, no explanations yet). Each pass uses a different lens, and each begins with a short written chain of thought about what would make a player come back on day 30:

1. **The verb pass.** Start from verbs — guess, rank, sort, connect, bluff, predict, draw, trade, build, notice — and the team's own obsessions: sports, fantasy leagues, trivia, music, group-chat culture.
2. **The remix pass.** Take two mechanics from different shipped daily games (see `sources/` and `topics/`) and combine or flip one element: the scoring, the roles, who makes the puzzle.
3. **The persona pass.** Adopt three different designer personas in turn (a newspaper puzzle editor, a party-game designer, a mobile game designer) — a few ideas each, in character.
4. **The seed pass.** Take 4 random words, write a two-sentence story using them, and let the story's situation suggest the game. (This is the NYU study's working fix for repetition; changing your "temperature" is not.)

Within each pass, every new idea must be steered away from the ideas already in that pass: if two could be described with the same sentence pattern, replace one.

### Stage 2 — Pool, dedupe, prior-art check

Combine the 32 one-liners. Cluster near-duplicates and keep only the strongest of each cluster, saying what was merged. For every survivor, name the closest shipped game you know of and the one-sentence difference; if you cannot state a real difference, cut it. You should end with 10–14 distinct ideas.

### Stage 3 — Converge (full cards for the best 6)

Write each of the best 6 as a one-page card in this repo's design-doc shape:

```
# <Name>
One-liner:
Target feeling (1 word) / MDA aesthetics (2–3):
Daily loop (2–5 min, minute by minute):
The risk/reward choice (once a day):
Scoring (why it's skill, not luck — and how a player could try to game it):
Share card (write the actual card text; no spoilers):
Why day 30 is different from day 1:
Content plan for 365 puzzles (where they come from, what code verifies, who picks):
First audience:
Kill rule (what result in a 3-day paper test would end this idea):
```

### Stage 4 — Adversarial pass (player's chair, not designer's)

LLMs are poor at modelling how a puzzle feels to solve, so do this explicitly for each card: (a) role-play a first-time player, in first person, playing day 1 — narrate where you'd hesitate, what you'd tap first, where you'd feel cheated; (b) role-play a day-30 regular — what has gone stale, what have you "figured out" that flattens the game; (c) name the dominant strategy a competitive player would try, and whether the design survives it. Revise each card once in light of (a)–(c), and note what changed. Do not soften a flaw you found — record it on the card under "Known weakness".

### Stage 5 — Stop. Present for a human pick.

Output: the 6 revised cards, plus a one-paragraph summary of what distinguishes them from each other (mechanics family, content engine, main risk). Do not rank them, score them, or recommend a winner — comparative judgment and taste are the humans' job, and the research says the model's picks are its weakest output. End by asking the humans for: their gut ranking, their top 3, and which one they'd paper-test first.
