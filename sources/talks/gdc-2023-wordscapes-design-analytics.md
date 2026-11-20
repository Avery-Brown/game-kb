---
title: "'Wordscapes': How Design and Analytics Keep a Blockbuster Game Growing"
author: Demmie Apte (Sr. Director of Analytics), Ted McCormick (Lead Game Designer), PeopleFun
type: talk
url: https://www.gdcvault.com/play/1029426/-Wordscapes-How-Design-and
access: full-text-read
tags: [word-game, analytics, ab-testing, live-ops, monetization, player-feedback, metagame]
added: 2026-11-20
notes: Read from the slide deck PDF Avery downloaded (~/Downloads/Wordscapes+How+Design_Apte_Demmie.pdf). Slides only, without the spoken track.
---

## TL;DR
- Designers and analysts should work **together from the start** of every feature. "Data over design" is safe but uncreative; "design over data" is creative but risky. Combining past results with intuition gives innovation worth having.
- They pre-register every feature: *why do we think this works* (similar features in our game and others, projected effect on key metrics) and *how will we know* (an A/B test plan, what to measure, monitoring after launch).
- Three case studies: a one-day event beat its projected impact on lifetime value by 450%, fixing a collection feature doubled its purchase lift, and data saved a feature that the community's complaints nearly killed.

## Wordscapes context
- A "zen-like relaxing word puzzle", described as "Boggle meets a crossword". Players form words on a letter wheel, and the crossword grid acts as a progressive clue.
- Reasons to finish puzzles: a high score (Brilliance), new backgrounds (Scapes), collectibles, tournaments and events.
- Stats at the time of the talk (2023): #1 word game on mobile, $235M annual revenue, 4M+ daily players, 213M installs, 4.9★, 6th year live.

## Case 1: Lost Treasure (a one-day event)
- **Goal:** more play on Mondays. Collect keys while playing levels, with prizes along a ramp.
- **Why they expected it to work:** similar weekly events were stable and profitable. They projected +5–10% ad revenue per daily player. Players had long asked for more ways to earn hints and coins.
- **Test:** 4 variants plus a control. Long (80 levels) vs short (50) prize ramps, crossed with currency prizes vs new "Crown Token" prizes.
- **Twist:** the feature was shelved for a year. Meanwhile, data from another event showed the top 5% of players played **80–120+ levels a day**, so the ramps were stretched (short went to 80, long to 120). Early milestones stayed reachable for casual players.
- **Result:** every variant beat the control on levels played and ad revenue. New and existing players valued different prizes. Purchase revenue rose 9% for existing and 16% for new players, with many **first-time buyers**, credited to goodwill from letting players earn items in an otherwise stingy economy.

## Case 2: Wordscapes Wildlife (a collection feature)
- Players collect animals that do timed activities and then sleep, with no passive energy regeneration and no paid skip.
- **First test:** ads +4%, purchases +7%. That looked like success, but analysts saw a **"sleep plateau"**: players used their animals so much that all of them were asleep within 24 hours, so they stopped investing.
- **Fix:** never let all animals sleep at once, raise energy and shorten sleep, and give players high-energy animals early. **Second test: purchase lift doubled to +14%.**
- **Lesson:** "protect the payer experience". Look past the headline metric at whether players *keep* investing over time.

## Case 3: Star Rush (a streak feature)
- Beat levels in under 3 minutes to build a streak worth extra stars. Losing the streak costs coins to keep it.
- It was profitable in testing, but negative community feedback was **far above normal**, and stakeholders got nervous.
- **Data dig:** tournament participation held steady, casual players actually played more levels, and players only paid at the best-value tier. The feature stayed and was still performing 6 months later.
- **Lesson:** data and player feedback can tell different stories. Feedback is one data point among many, not something to ignore.

## Studio practices they recommend
- Use A/B testing tools that can test on a small audience before wide release.
- Collect events through a flexible framework, so data can answer questions you didn't know to ask yet.
- At minimum, track daily players plus some measure of progression. "Some data for a short period of time is better than no data!"
- Keep re-checking features after launch.

## How this applies to our daily game
- For every feature, write down *why we think it works* and *how we'll know* before building it. This is our feature spec template.
- Expect power users to blow past our assumptions. Design reward tiers so casual players reach the early ones and heavy players keep going.
- Generous earning creates goodwill and conversions. Stingy economies don't.
- Watch for plateaus. A positive average can hide a cohort that quietly stopped.
- **Caution:** Star Rush (pay coins to keep a streak) is exactly the "money-only streak rescue" our ethics line rules out. It worked financially for them, but players hated it. Take the measurement lesson, not the mechanic.
- Track the minimum from day one: daily players plus progression.

## Disagreements / caveats
- Wordscapes is a free-to-play game with In-App Purchases and ads, at a scale (4M daily players) far beyond ours. Their A/B testing assumes big samples.
- These are slides only. The spoken explanation of the charts is missing.

## Our notes
