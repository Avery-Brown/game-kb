---
title: "MDA: A Formal Approach to Game Design and Game Research"
author: Robin Hunicke, Marc LeBlanc, Robert Zubek
type: paper
url: https://users.cs.northwestern.edu/~hunicke/MDA.pdf
access: full-text-read
tags: [design-framework, aesthetics, dynamics, tuning, feedback-loops]
added: 2026-11-20
---

## TL;DR
- Games run as a chain: **Mechanics** (rules and code) → **Dynamics** (behavior during play) → **Aesthetics** (the emotions players feel). Designers build from the M end, while players experience the game from the A end.
- Replace the vague word "fun" with 8 named aesthetics, then design dynamics and mechanics that produce the ones you chose.
- Tune by iterating: model dynamics such as probabilities and feedback loops, playtest, then adjust mechanics.

## Key ideas
- It was taught at the GDC Game Design and Tuning Workshop, 2001–2004. The paper argues games are closer to *artifacts* than media: a game's content is its behavior.
- **Mechanics** are the components at the level of data and algorithms. **Dynamics** are how those mechanics behave at run time in response to player input. **Aesthetics** are the emotional responses the game produces in the player.
- **Two perspectives:** the designer sees M→D→A, while the player meets A first and discovers the mechanics last. The paper argues that thinking from the player's side leads to *experience-driven* rather than feature-driven design.
- **The 8 aesthetics ("kinds of fun"):**
  1. Sensation: game as sense-pleasure
  2. Fantasy: game as make-believe
  3. Narrative: game as drama
  4. Challenge: game as obstacle course
  5. Fellowship: game as social framework
  6. Discovery: game as uncharted territory
  7. Expression: game as self-discovery
  8. Submission: game as pastime
- **Dynamics that produce aesthetics:** challenge comes from time pressure and opponents. Fellowship comes from shared information and goals that are hard to reach alone. Expression comes from leaving a personal mark. Dramatic tension needs rising action, release and denouement.
- **Feedback loops:** a Monopoly leader gets richer and punishes the others more, so the gap widens and trailing players lose interest. The fixes are either to help trailing players (subsidies, taxes on leaders) or to speed the game up.
- **Tuning:** iterate on values like penalties and thresholds through playtests. Avoid tuning that adds complex math, because players stop tracking their own progress.

## Concrete examples it gives
- Charades: Fellowship, Expression, Challenge.
- Quake: Challenge, Sensation, Competition, Fantasy.
- The Sims: Discovery, Fantasy, Expression, Narrative.
- Final Fantasy: Fantasy, Narrative, Expression, Discovery, Challenge, Submission.
- Competitive games need adversaries and clear feedback on who is winning. Without them, the game gets dull.
- A 2d6 probability model predicts how long it takes to get around a Monopoly board.
- A babysitter "tag" game designed three times for three audiences. Changing the target aesthetic changes the mechanics and the AI at every level.

## How this applies to our daily game
- Choose 2–3 aesthetics on purpose. A Krillion-like game is roughly **Challenge + Expression** (your rare answer is *you*) **+ Fellowship** (comparing in the group chat). Wordle is **Challenge + Submission** (a calm daily ritual) **+ Fellowship**.
- Check every proposed feature against which aesthetic it serves. If it serves none, cut it.
- Watch for runaway leaders on leaderboards (the Monopoly problem). Daily resets, friend leagues and percentile ranks keep players who are behind still invested.
- Model the dynamics on a spreadsheet before building, e.g. the score distribution under rarity scoring.

## Disagreements / caveats
- "Competition" appears in the example lists but not in the 8-item taxonomy. The paper says the list "includes but is not limited to" these 8.
- It's a 2004 framework aimed at AI and systems design. It contains no data on retention or monetization.

## Our notes
