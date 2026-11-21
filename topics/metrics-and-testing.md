# Metrics and testing

**Bottom line:** track 5 numbers from the first playtest: D1, D7, completion rate, share rate, K-factor. No honest web-specific benchmark exists publicly (see below) — our gate is D7 ≥ 10% in our own friends beta, borrowed from the mobile-puzzle median. Set a rule for when to keep going or stop *before* launch.

## Benchmarks (2026, web-first — read the caveats)

**No one publishes cohort D1/D7/D30 for a standalone daily web game.** The table we used before was mobile-app vendor data; it is kept in this file's history as a floor, not a target.

| Evidence | Number | How solid |
| --- | --- | --- |
| LinkedIn Games return rate (Oct 2024, company-reported) | 80% next day, 76% a week later (84/80 by Mar 2025, 86/82 by Aug 2025) | Primary source, method undefined; measured on *existing* players inside a logged-in platform — a ceiling, not a benchmark |
| AppLixir casual web games (2024–26, 150+ titles) | D1 40–50%, D7 15–25%, D30 5–10% | Vendor selling ads on these numbers; no cohort definition. Use the low end as a sanity range only |
| Mobile casual puzzle (GameAnalytics etc.) | D1 30–40%, D7 10–15%, D30 3–7% | Borrowed; installed apps, different funnel |
| NYT Games | 11.1B plays 2024, 11.2B 2025; no retention % published | Volume only. NYT judges new games on *playing every day for 7 days, and for 30 days* |
| Clues by Sam (standalone web daily) | 50K+ daily players by early 2026, organic | Scale proof, no retention data |

## Our gates (from our own beta, per the validation ladder)
- **Paper/prototype:** players ask for tomorrow's puzzle (no number).
- **Friends beta (~200 players): D7 ≥ 10%** of the new-player cohort, after 3 iterations, or move on. This is the mobile-puzzle median, deliberately — a web daily with a real habit should clear the borrowed floor, and we have no honest web number to replace it with yet.
- **Habit metrics (NYT-style), reported alongside D7:** % of completers who return within 48h; % of weekly actives playing 3+ days; 7-day and 30-day daily-play streak counts. The Times (London) found a 9-point subscriber-retention gap between playing once a week and playing two consecutive days in a week — consecutive-day play is the signal, so measure it.
- **Stickiness:** DAU/MAU 20%+ is good generally; a daily-habit game should aim for 40%+. Do not compare our DAU/MAU to LinkedIn's return rates — different denominators.
- Revisit these gates after our first 1,000-player cohort and replace the borrowed numbers with our own.

## Definitions
- **D1/D7/D30:** % of new players returning on that day.
- **DAU/MAU (stickiness):** 20%+ is good generally. A daily-habit game should aim for 40%+.
- **Completion rate:** finished ÷ started. If it's low, the puzzle is too hard or too long.
- **Share rate:** % of players who finish and then share.
- **K-factor:** shares per player × % of share recipients who become players.

## Validation ladder (cheapest first)
1. Run it by hand in a group chat. Did people ask for tomorrow's puzzle?
2. Wizard of Oz: a Google Form, scored by hand.
3. Ugly AI-built prototype played by 20 friends.
4. Fake-door test: a "Plus" button that says "coming soon", and measure clicks.

## Playtests
- Decide what question each test answers. Watch, don't explain. What players do matters more than what they say (Schell). → [art-of-game-design-schell](../sources/books/art-of-game-design-schell.md)
- Watch for the "I've figured it out" moment, which signals boredom (Koster).

## A/B testing
- Under ~1,000 daily players, A/B tests can't detect small differences. Until then, use qualitative playtests (5 players, observed). Only A/B test big swings: the scoring formula, the share card.

## Tools
- [PostHog](https://posthog.com/pricing): 1M events/month free, retention and funnel charts built in, plus feature flags for A/B tests.
- Vercel Analytics (already on our stack). Plausible (paid, simple).
- Minimum events: `puzzle_start`, `puzzle_complete`, `share_click`, `arrived_from_share`, `return_visit`.
## Lessons from Wordscapes (GDC 2023) → [gdc-2023-wordscapes-design-analytics](../sources/talks/gdc-2023-wordscapes-design-analytics.md)
- Write a "why we think it works / how we'll know" plan before building any feature.
- Power users blow past assumptions (the top 5% played 80–120+ levels a day). Design reward tiers for both casual and heavy players.
- Look past a positive average for plateaus where a cohort quietly stopped (the "sleep plateau").
- Player complaints and data can disagree, so check both.
- At minimum: daily players + a progression measure. "Some data for a short period of time is better than no data!"

## Example kill rule
If D7 < 10% after 200 players and 3 iterations, move to the next idea.
