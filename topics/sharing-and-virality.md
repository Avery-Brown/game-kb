# Sharing and virality

**Bottom line:** group chats are the distribution channel. A spoiler-free, brag-worthy share card is the growth engine. Build it into the first prototype.

## Evidence
- **Wordle:** a player in New Zealand invented the spoiler-free emoji grid by hand, and Wardle coded it in. Growth went from ~90 daily players (Nov 2021) to ~300K (end of Dec) to 10M+ in Jan 2022 (TIME). → [wardle-time-interview-2022](../sources/articles/wardle-time-interview-2022.md)
  - Another count: ~300K in early Jan to 2M+ by the end of Jan 2022 (NYT figures via Wikipedia). The two probably measure different things.
- **One shared puzzle:** Wardle said a different random word for each player wouldn't have spread, because everyone solving the same puzzle is what makes it a conversation.
- **Krillion → Farout:** within weeks of Krillion getting popular, a mobile copy was #2 in App Store Trivia and answer sites were publishing daily answers.
- **Clues by Sam (2025):** a solo indie daily logic puzzle that reports 50K+ daily players (self-reported on LinkedIn), with optional paid puzzle packs.

## Share card checklist
- [ ] No spoilers. Shows *how* you did, not *what* the answer was.
- [ ] Shows something personal (rarity tier, an emoji per answer, rank) so it's worth bragging about.
- [ ] Includes a link straight into today's puzzle.
- [ ] Short enough for a group chat preview, and it renders in plain text.
- [ ] Watch how players share by hand, because they may invent the better format.

## K-factor
- Formula: K = shares per player × % of share recipients who become players. Example: 1.5 × 20% = 0.3.
- K > 1 is rare and short-lived for games. Measure it per cohort over time.
- Source: [Playio](https://blog.playio.co/viral-coefficient-organic-uplift-mobile-games), First Round glossary.

## Defending against clones
- Register the native app name and listing once there's traction (Farout took the App Store spot first). Apple removed many Wordle clones in Jan 2022 after a public backlash, but don't count on that happening for us.
- What clones can't copy quickly: personality and art, community and friend leagues, the editor's taste in puzzles, our speed of shipping improvements.

## Survivorship warning (added 2026-11-20)
- Wordle's share grid is one draw from a distribution that includes Heardle, dozens of dead *-dles*, and the Jan 2022 clone purge. A share card is necessary, not sufficient. → sources/articles/heardle-spotify-shutdown-2023.md
- Clone defence worked for Wordle partly by *platform enforcement + trademark* (Apple removed most App Store clones 11–12 Jan 2022 after backlash), not by the moat alone — qualify principles.md #13 accordingly.
- Viral loops that depend on the other player (Draw Something's async turns, QuizUp's 1v1) decay when the partner churns — a solo daily puzzle with an asynchronous share card degrades more gracefully. This supports the KB's solo-first stance.
- K-factor spikes decay fast: Heardle lost ~40% of peak visits in the ~4 months before it was even acquired. Model K as a decaying launch spike plus a retained core, never as a steady state.

## Distribution beyond group chats (added 2026-11-20)
**Bottom line:** group chats are still the engine, but four other channels have documented results: syndication/bundle funnels, Reddit, third-party press/newsletter features, and the answer/hint SEO ecosystem — which mostly benefits other sites, not you.
- **Syndication is the proven scale move for a small team.** Puzzmo (Zach Gage) ran a waitlist that drew 100,000 sign-ups and over 1M puzzle attempts in one month (Oct–Nov 2023), then Hearst acquired it and rolled it out across 50+ newspaper brands — distribution bought by portfolio fit, not ads.
- **The NYT funnel is the ceiling case:** 10M+ daily players and 11.1B plays in 2024, 1M+ games-only subscribers, and multi-product/bundle subscribers retain significantly better. Lesson is structural: a second game or a partner's audience retains better than any single title.
- **Reddit works two ways.** Organic: Actorle launched via r/WebGames, then spiked when a newsletter featured it; creator-reported ~10K DAU and 45% D30 years later (secondary case study, figures unverified). Paid: the Clues by Sam creator reports one simple Reddit ad targeting puzzle subreddits at ~$0.15/click US, small budget — "the majority of growth is still organic, but ads do help" (creator self-report).
- **Answer/hint SEO is real traffic — captured by third parties.** Parade, Forbes and others publish a fresh "hints and answers today" page per game per day. Expect hint sites to intercept searches for *your* game too; publish your own canonical daily page/archive for brand searches, but don't budget answer-SEO as an acquisition channel.
- **Short-form video: no documented case** of an indie daily game growing primarily from its own TikTok/Shorts account was found. Treat as an experiment, not a channel. Product Hunt and newsletter swaps: no documented daily-game launch results found — do not plan around them.
- Community mechanics (where these players gather, spoiler etiquette, moderation) live in topics/community-and-live-ops.md.
