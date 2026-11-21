# Prompt: generate daily-game ideas v2 (KB-grounded, research-shaped)

*For pasting into fresh LLM sessions that have this repo. v2, revised 2026-11-20 after Prompt Response 1 (`prompt-response-1.md`) was run and audited against v1.*

*Evidence base (unchanged from v1):*
- *Wharton research on LLM ideation, three papers (citations re-checked 2026-11-20):*
  - *Quality — Girotra, Meincke, Terwiesch & Ulrich, "Ideas Are Dimes a Dozen" (SSRN 2023, doi 10.2139/ssrn.4526071): GPT-4 ideas were rated higher on average than MBA students', and the large majority of the best-rated ideas in the pooled set came from GPT-4. (v1 said "~7× more likely to land in the top 10%" — that exact figure wasn't confirmed in a 2026-11-20 check; use the paper, not the number.)*
  - *Diversity — Meincke, Mollick & Terwiesch, "Prompting Diverse Ideas: Increasing AI Idea Variance" (2024, https://mackinstitute.wharton.upenn.edu/wp-content/uploads/2024/02/for-web-AI-idea-variance.pdf · arXiv 2402.01727): a set of GPT-4 ideas is less diverse than a human group's (cosine similarity ~0.26–0.43 vs ~0.24 for humans), and that homogeneity is the main failure mode. Chain-of-thought prompting gave the biggest diversity gain, close to human groups; famous-person personas helped only slightly (0.368 vs 0.377 baseline). The paper tested GPT-4 only — **pooling across different models and volume are our extrapolation**, not its finding. Later work also finds separate LLM sessions tend to converge on the same themes, which is why this prompt adds an "Already taken" list and outside seed words.*
  - *Follow-up — Meincke, Nave & Terwiesch, Nature Human Behaviour (2025): using ChatGPT makes groups' brainstorming less diverse, even as individual ideas get better.*
- *The NYU Connections study (`sources/papers/llm-connections-puzzle-generation.md`): one mega-prompt produces poor puzzles; a multi-role pipeline (creator → editor → difficulty rater → human picks) produced puzzles that matched or beat real NYT ones about half the time in blind tests. Temperature tweaks did not fix repetition — random seed words and a short story as inspiration did. Use code/embeddings, not LLM judgment, for difficulty and similarity. LLMs are bad at modelling the player's downstream reasoning, so player-perspective checks must be explicit.*

*The prompt deliberately ends with a human pick and contains no model ranking of finalists: the evidence says the model's comparative judgment is the weak link, so the model generates, stress-tests and documents — people choose.*

## What changed in v2 (and why)

1. **Stage 1 passes now run in separate fresh sessions, and the prompt should be run in at least two different models with results pooled at Stage 2.** v1 ran all four passes in one session of one model — the "independence" was fictional, and pooling across models is one of the Wharton fixes v1 cited but never instructed. *(Audit finding 1.)*
2. **A human gate now sits between Stage 2 and Stage 3.** v1's Stage 3 ("best 6") smuggled in exactly the comparative ranking Stage 5 forbids. In v2 the model *proposes* 6 finalists with stated selection criteria, and a human approves, swaps, or cuts before any card is written. If no human is available, STOP after Stage 2 and present the survivors — do not proceed to cards. *(Audit finding 2.)*
3. **Mechanical spec-check at the end of Stage 1.** v1's execution drifted unchecked: the verb pass produced 9 ideas instead of 8, and v1 never said how many seed-word sets to use (Response 1 chose four on its own). v2 makes that four-set protocol explicit and requires a count/format audit before pooling. *(Audit finding 3.)*
4. **Stage 0 load list expanded.** v1 loaded 5 files and missed retention, metrics, monetization, onboarding — plus two topics that did not exist when v1 was written: `topics/licensing-and-legal.md` and `topics/community-and-live-ops.md`. In Response 1, Draft 3's sports-data terms problem and the >30-min/puzzle workload rule were only caught *after* the cards were written. They are now Stage 2 audit checks. *(Audit finding 4.)*
5. **A principles-audit table is now required at Stage 2:** every survivor × the hard constraints, pass/fail, before any card is written — per `topics/process-and-ideation.md` ("gate every stage"), which v1's single unbroken run ignored. *(Audit finding 5.)*
6. **Queens/Pips comparator rule added to the prior-art check,** per `topics/process-and-ideation.md` (2024–25 competitor notes): any unique-solution logic idea must state its one-sentence difference from LinkedIn's Queens and NYT's Pips, or be cut. *(New research, 2026-11-20.)*
7. **Stage 4 is relabelled honestly:** it is a lint check, not a playtest. The model's role-played players are the same model that designed the game; findings are hypotheses for the human paper test, not results.
8. **Earlier runs' ideas are now off-limits.** Same model + same KB + same lenses would regenerate Response 1's six. Stage 0 now builds an "already taken" list from every `prompt-response-*.md`; passes steer away from it while generating, and Stage 2 cuts any survivor that can't state a one-sentence difference from it. *(Review, 2026-11-20.)*
9. **Seed words come from outside the model.** A model asked for "random" words picks quirky ones (lighthouse, pickle, metronome) — that is not randomness. Words now come from a shell command, never from the model's own choice. *(Review, 2026-11-20.)*
10. **Stage 4's player narration must be shown, in full.** Response 1 merged Stages 3 and 4 and reduced the role-play to a two-line summary — the exact step the NYU paper says LLMs skip. Each card now goes draft → visible narration → revised card. *(Review, 2026-11-20.)*
11. **A "How to run this" block** spells out the session layout, what gets pasted where, and the output files. *(Review, 2026-11-20.)*
12. **Every one-liner carries a `verb · object · scoring twist` tag,** and Stage 2 dedupes on matching tags first — a checkable rule instead of "cluster near-duplicates" by feel. *(Review, 2026-11-20.)*
13. **Prior-art claims are marked `[searched]` or `[from memory]`.** Response 1's "closest shipped game" names were never checked. Use web search where the session has it. *(Review, 2026-11-20.)*
14. **The persona pass now includes non-designers** (players, not makers), and Stage 0 reads the team's own notes for tastes and vetoes. The Wharton paper found designer-style personas only slightly helped diversity; what matters is personas that really differ. *(Review, 2026-11-20.)*
15. **The evidence base was re-checked:** the quality finding is now credited to the right paper, the "~7×" figure is withdrawn as unconfirmed, and "pool across models" is marked as our extrapolation. *(Review, 2026-11-20.)*

---

## How to run this

1. **Get seed words (human, once per run):** in a terminal, run `shuf -n 16 /usr/share/dict/words` (macOS without `shuf`: `sort -R /usr/share/dict/words | head -16`). Paste the 16 words into the seed-pass session. If the model running the pass has a shell, it may run the command itself — but it must not choose, swap, or "improve" any word.
2. **Pass sessions (4 per model, at least 2 models → 8+ sessions):** each fresh session gets: the intro paragraph + Stage 0 + **only its own pass** from Stage 1 (+ the 16 seed words for the seed pass). Each session outputs only its block, in this format, so the pooling session can parse it:
   ```
   ## <Pass name> — <model>
   Day-30 chain of thought: …
   1. [<pass>/<model>] <one-liner> — `<verb> · <object> · <scoring twist>`
   … (exactly 8)
   ```
3. **Pooling session (1, fresh, any model):** gets the intro paragraph + Stage 0 + the Stage 1 spec-check + Stage 2 + the human gate, with every pass block pasted below. It runs the spec-check first (sending a pass back for a redo if it fails), then Stage 2, then stops at ⛔.
4. **Human gate:** the humans write their approved 6 (and anything they swapped in or cut) into the response file under `## Human gate decision`, with names and date.
5. **Card session (same or fresh):** Stages 3–5 on the approved 6.
6. **Output files** (in `our-notes/avery/`): `prompt-response-N.md` — everything, all stages in order, including the pasted pass blocks and the gate decision; `prompt-response-N-six-games.md` — the 6 revised cards + the Stage 5 summary only, for sharing. N = next unused number.

---

## The prompt

You are helping design an original daily casual web game. Work in the stages below, in order, and do not skip stages or merge them. One big generation pass is a known failure mode; the staged pipeline is the point. **Stop at every gate marked ⛔ and wait for a human before continuing.**

### Stage 0 — Load the knowledge base

Read these files from this repo before generating anything: `principles.md` (all 18), `topics/process-and-ideation.md`, `topics/content-pipelines.md`, `topics/sharing-and-virality.md`, `topics/scoring-and-game-theory.md`, `topics/retention-and-habits.md`, `topics/metrics-and-testing.md`, `topics/monetization.md`, `topics/onboarding-and-mobile-ux.md`, `topics/licensing-and-legal.md`, `topics/community-and-live-ops.md`, and `sources/papers/llm-connections-puzzle-generation.md`. When an idea leans on a principle or a source, cite the file. Treat the principles as hard constraints, in particular: one shared puzzle a day (or state explicitly why the card uses the Pips variant — one game, tiered daily difficulties) · 2–5 minute sessions · fun in 30 seconds with no tutorial · a spoiler-free, brag-worthy share card from day one · a real skill with a risk/reward choice · playable solo from a cold start · content that can be verified by code before it ships · a credible plan for 365 puzzles a year, **including ≤~30 minutes of human time per puzzle** (the side-team workload rule in `topics/community-and-live-ops.md`) · difficulty ramping through the week · no dark patterns (no fake urgency, no loot boxes, no paid streak rescue, no guilt notifications).

**Team notes.** Read everything in `our-notes/avery/`, `our-notes/chris/` and `our-notes/loten/` (other than earlier prompt files and responses, handled below). Write a short **"Team tastes and vetoes"** list: what each person has said they like, dislike, or ruled out, citing the file. If the folders hold nothing beyond READMEs, write "none recorded yet". Do not invent preferences.

**Already taken.** Then read every `our-notes/*/prompt-response-*.md` and write an **"Already taken" list**: one line per idea that reached Stage 2 survivors in any earlier run (name + one-liner). Treat every idea on it as shipped prior art. While generating, steer away from them exactly as you steer away from ideas earlier in your own pass: a new idea that the same sentence pattern could describe is a repeat, and must be replaced. Show the list before Stage 1 output.

### Stage 1 — Diverge (four independent passes — run each in a FRESH session)

**Session rule:** each pass below is run in its own fresh session/context, so no pass can see another pass or the framing of the others beyond this prompt. If the same human is running all four, they paste only that pass's instructions into each new session. **Model rule:** run the full Stage 1 in at least two different models where possible; label every idea with its pass *and* its model of origin, and pool all of them at Stage 2.

Each pass produces **exactly 8** raw one-liners (feeling first, one line each, no explanations yet), and begins with a short written chain of thought about what would make a player come back on day 30:

1. **The verb pass.** Start from verbs — guess, rank, sort, connect, bluff, predict, draw, trade, build, notice — and the team's own obsessions: sports, fantasy leagues, trivia, music, group-chat culture.
2. **The remix pass.** Take two mechanics from different shipped daily games (see `sources/` and `topics/`) and combine or flip one element: the scoring, the roles, who makes the puzzle.
3. **The persona pass.** Adopt four personas in turn, 2 ideas each, in character — 8 total. Two are makers: a newspaper puzzle editor and a party-game designer. Two are players who have never designed anything: a fantasy-league commissioner who runs a 12-person group chat, and a 60-year-old who has done the crossword every morning for 30 years and finds most apps exhausting. Before each persona's ideas, write one line on what that person wants from a daily 3 minutes and what makes them quit. If the team's notes (Stage 0) name tastes or vetoes, the player personas must respect them; the maker personas may challenge them, saying so.
4. **The seed pass.** Protocol, exactly: take the **16 externally generated words** (see "How to run this" — never choose words yourself) and split them in order into 4 sets of 4. For each set, write **one** two-sentence story using all 4 words, and derive 2 ideas from the story's situation — 8 total. Record the word sets and stories with the ideas. If a word is obscure, use it anyway (look up its meaning); obscure words are where the novelty comes from. If no external words were provided, stop and ask for them. (This is the NYU study's working fix for repetition; changing your "temperature" is not.)

Within each pass, every new idea must be steered away from the ideas already in that pass: if two could be described with the same sentence pattern, replace one.

**Tag every one-liner** with `verb · object · scoring twist` — the core action (one verb), what it's done to (one noun: songs, prices, athletes, words…), and how scoring works (e.g. closest-wins, rarity-wins, crowd-median, stake, fewest-guesses). Use plain, generic words so tags can match: "rank · athletes · closest-wins", not a clever paraphrase. Within a pass, no two ideas may share all three tag parts.

**Spec-check (required, mechanical, before Stage 2):** verify and report — each pass has exactly 8 ideas; each idea is one line with a three-part tag; no two ideas in a pass share a full tag or a sentence pattern; the persona pass shows 4 personas (2 makers, 2 players) with 2 ideas each; the seed pass shows 4 word sets that match the 16 provided words exactly, and 4 two-sentence stories; no idea repeats one on the "Already taken" list; every idea is labelled with pass + model. Fix any failure and re-report before continuing. Do not proceed on an unchecked pool.

### Stage 2 — Pool, dedupe, prior-art check, audit

Combine all pooled one-liners (32 per model; more if multiple models ran). **Dedupe in two steps.** First, mechanically: sort the pool by tag, and treat any ideas sharing all three tag parts as one cluster; list each cluster with its members. Then, by judgment: look at ideas sharing two of three tag parts and merge only those that would play the same way, saying why. Keep the strongest of each cluster and say what was merged. If the session has a code tool, do the first step in code. For every survivor, name the closest shipped game and the one-sentence difference; if you cannot state a real difference, cut it. **Mark every closest-game claim `[searched]` (you checked it with web search in this session: give the URL) or `[from memory]`.** Use web search if available. A `[from memory]` claim about a game's rules or existence is a hypothesis; the human gate should spot-check them. **Do the same against the "Already taken" list:** name the closest earlier-run idea and the one-sentence difference, or cut it. **Comparator rule:** for any unique-solution logic idea, the closest-game check must include LinkedIn's Queens and NYT's Pips specifically (`sources/articles/linkedin-games-2024-2025.md`, `sources/articles/nyt-pips-2025.md`) — no stated difference from both, no survival. You should end with 10–14 distinct ideas regardless of how many models ran — a bigger pool means a harsher cut, not a longer list.

**Principles audit (required):** present a table — every survivor × these checks, pass/fail with a one-line reason for any fail: (a) one shared puzzle a day, or the Pips variant stated; (b) playable in 2–5 minutes; (c) fun in 30 seconds, no tutorial; (d) spoiler-free share card is writable; (e) a real skill and a once-a-day risk/reward choice; (f) solo from a cold start; (g) content verifiable by code before it ships; (h) 365/year plan exists **and** needs ≤~30 min human time per puzzle; (i) difficulty can ramp through the week; (j) no dark patterns; (k) **legal/licensing check** per `topics/licensing-and-legal.md` (data-source terms allow the use; no unlicensed audio, lyrics, logos, or photos); (l) workload/community check per `topics/community-and-live-ops.md` (moderation load is designed to near-zero, or budgeted). Any survivor failing a check is cut or explicitly flagged as conditional — it may not silently become a finalist.

### ⛔ Human gate — finalist selection

The model now **proposes** 6 finalists from the audited survivors, stating the selection criteria it used (e.g. mechanics-family diversity, content-engine diversity, risk diversity) and what each proposed finalist beat out. **Then stop.** A human approves the 6, swaps any of them for another survivor, or cuts the list. Only the human-approved 6 go to Stage 3. If no human is available, the run ends here, with the audited survivor list as the output.

### Stage 3 — Converge (full cards for the human-approved 6)

Write each of the 6 as a one-page card in this repo's design-doc shape:

```
# <Name>
One-liner:
Target feeling (1 word) / MDA aesthetics (2–3):
Daily loop (2–5 min, minute by minute):
The risk/reward choice (once a day):
Scoring (why it's skill, not luck — and how a player could try to game it):
Share card (write the actual card text; no spoilers):
Why day 30 is different from day 1:
Content plan for 365 puzzles (where they come from, what code verifies, who picks, and the estimated human minutes per puzzle):
First audience:
Kill rule (what result in a 3-day paper test would end this idea):
```

### Stage 4 — Adversarial pass (a lint check, not a playtest)

Stage 3 and Stage 4 stay separate: write all 6 draft cards first, then run Stage 4 on each. LLMs are poor at modelling how a puzzle feels to solve, so do this explicitly for each card — and label every finding a **hypothesis for the human paper test**, not a result. For each card, output in this order, all visible (never summarise the narration):

1. **(a) Day-1 player** — first person, present tense, ~150 words, playing the actual day-1 puzzle you'd ship: where you hesitate, what you tap first, where you feel cheated.
2. **(b) Day-30 regular** — first person, ~150 words: what has gone stale, what you've "figured out" that flattens the game.
3. **(c) Competitive optimiser** — ~100 words: the dominant strategy you'd try, and whether the design survives it.
4. **Revised card** — the full card again, revised once in light of (a)–(c), ending with **What changed:** (one line per change) and **Known weakness:** (do not soften a flaw you found).

### Stage 5 — Stop. Present for a human pick.

Output: the 6 revised cards, plus a one-paragraph summary of what distinguishes them from each other (mechanics family, content engine, main risk). Do not rank them, score them, or recommend a winner — comparative judgment and taste are the humans' job, and the research says the model's picks are its weakest output. End by asking the humans for: their gut ranking, their top 3, and which one they'd paper-test first.
