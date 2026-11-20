# Metrics and testing

**Bottom line:** track 5 numbers from the first playtest: D1, D7, completion rate, share rate, K-factor. For a casual puzzle game, ~35% D1 and ~12% D7 is good. Set a rule for when to keep going or stop *before* launch.

## Benchmarks (2025)
| Metric | Median mobile game | Casual puzzle | Top 10% |
| --- | --- | --- | --- |
| D1 | ~22% | 30–40% | ~40%+ |
| D7 | ~4% | 10–15% | ~12%+ |
| D30 | <1% | 3–7% | 10%+ (Royal Match ~14%) |

Sources: GameAnalytics 2025 via [GameDev Reports](https://gamedevreports.substack.com/p/gameanalytics-mobile-gaming-benchmarks), [Juego Studio](https://www.juegostudio.com/blog/how-to-increase-user-retention-and-increase-your-games-lifetime), [Segwise](https://segwise.ai/blog/mobile-gaming-app-user-retention-strategies.md). Vendors disagree, so treat these as ranges. These figures are for installed apps; a daily web game with a real habit should beat them.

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
