# Scoring and game theory

**Bottom line:** formal game theory matters where your score depends on what *other players* do (rarity scoring, predicting the crowd). Our scoring formula is a gameplay decision, so prototype it on a spreadsheet first.

## Krillion's mechanics (reference)
- 7 open-ended prompts a day ("name a pasta dish"), 25 seconds each.
- Rarity tiers: Plankton 10 → Schooler 30 → Rare 60 → Deep Cut 85 → One in a Krillion 100. Invalid answers score 0.
- **Farout (the App Store/Play copy), from its code:** 30 s rounds, tiers 10/25/50/75/100 at ≥12% / 3% / 0.7% / 0.15% estimated share. Rarity comes from per-answer priors bundled with the questions (not live), blended with crowd counts at 300 pseudo-votes. Typo budget 0/1/2 edits by length; a blocklist with reasons. → [farout-teardown](../sources/apps/farout-teardown-2026-11-20.md)
- Accepts aliases it doesn't publish. Sources: [answer site](https://www.thewordfinder.com/misc-solvers/krillion-answers/), [guide](https://aiidelist.com/blog/krillion-game-guide-how-to-play-rare-answers.md). One guide says rarity isn't simply the % of players who gave an answer.

## Concepts
- **Keynesian beauty contest:** win by predicting what others will pick. In lab games ("guess 2/3 of the average") real players reason only 1–2 levels deep. **Rarity games flip it:** you win by predicting what others *won't* say.
- **Focal (Schelling) points:** without coordinating, people converge on the obvious answer. Family Feud rewards hitting it, while Krillion and *Pointless* reward avoiding it. Which direction to score is a design knob.
- **Small rule changes, big effects:** scoring against the mean, median or max changes how much extreme guesses matter (Duffy & Nagel).
- **Feedback loops:** runaway leaders kill interest (MDA's Monopoly example). Daily resets and percentile ranks help. → [mda-framework](../sources/papers/mda-framework.md)
- **"Good numbers":** choose the *progression family* behind your tier values on purpose (linear / polynomial / exponential / diminishing), and check the proportional gaps between tiers — e.g. Krillion's 10/30/60/85/100 is ×3, ×2, ×1.4, ×1.2. → [gdc-2023-good-numbers](../sources/talks/gdc-2023-good-numbers.md)

## Making scoring hard to game
- **Self-referential rarity:** the earliest players set rarity for everyone, so early scores are noisy. Options: score against a seeded reference pool, lock scores at end of day, or show "provisional".
- **Invalid or nonsense answers:** a validity check (dictionary, category list, AI judge with cached rulings) is required, or junk becomes the dominant strategy.
- **Answer sites:** publishing answers kills a daily game's integrity. Use large answer spaces and short timers.
- **Dominant strategies:** playtest specifically for one approach that always wins.
- **Leaderboards:** a global top 100 demotivates 99% of players. Prefer friend leagues and percentile bands.

## Answer validation pipeline
1. Normalize: case, accents, plurals, "the".
2. Alias table ("NYC" = "New York City").
3. Fuzzy match (edit distance 1–2 for long words).
4. AI judge for edge cases → cache each ruling.
5. Log rejected answers and review them weekly.
