# Prompt Response 2: full staged output (stopped at the ⛔ gate)

Date: 2026-11-20
Prompt: `prompt-generate-game-ideas-v2.md`, run per its "How to run this" block.
Run by: Claude Code (Opus 5.5) as the pooling session. Stage 1 ran in 8 fresh subagent sessions, one per pass per model (`opus`, `sonnet`). Each session got the intro paragraph, Stage 0, the shared Stage 1 rules and only its own pass, copied word for word from the prompt file by a script (not retyped), plus the 16 seed words for the seed pass.
Status: **Human gate passed 2026-11-20. 2 finalists approved (Contain the Spread, Rule Probe).** Stages 3–5 have not started. 7 of 8 pass blocks were pooled; verb/sonnet was stopped by safeguards (see Run log).

*An earlier attempt at Response 2 (different seed words, both seed passes stopped by safeguards) was never committed. It was moved out of the repo before this run so the new pass sessions couldn't read it as an "earlier run". It reached no Stage 2 survivors, so it adds nothing to the "Already taken" list.*

---

## Run log

| Pass | opus | sonnet |
| --- | --- | --- |
| Verb | returned → spec-check fail (#3 Already-taken repeat) → redo passed | **stopped by safeguards** (req_011ChFC9MtjTxREsv3r1XdNq); not re-run, no output |
| Remix | returned, passed | returned, passed |
| Persona | returned → spec-check fail (format) → redo passed | returned, passed |
| Seed | returned, passed | returned → spec-check fail (one-sentence stories) → redo passed |

Each redo went back to the same pass session, with only the failure named. The pooling session didn't write or edit any idea itself. The pool is therefore 56 ideas (32 opus + 24 sonnet), not 64, and the verb pass has only one model's view.

## Seed words (provided by Avery)

Phytomastigoda · infrigidation · stowbordman · skelgoose · alcoholysis · derust · dividually · statuesque · Dirian · ethnobotanical · invertile · overturner · unrun · Hollander · sandweed · snabble

## Stage 0 (pooling session)

**Team tastes and vetoes:** none recorded yet. `our-notes/chris/` and `our-notes/loten/` hold only READMEs, and `our-notes/avery/` holds a README plus the prompt and response files. All 7 returned passes agree.

**Already taken** (the Stage 2 survivors in `our-notes/avery/prompt-response-1.md`):
1. Deep Cut Daily: one prompt a day. Declare Safe or Rare, then give an answer scored by rarity.
2. Chrono Five: order five events in time, with one self-chosen Anchor that scores double either way.
3. Imposter: find the single word that a solver proves fits none of the groups.
4. Draft 3, Clear the Bar: draft three players to beat a historical stat line revealed after you lock.
5. Median Mind: guess a price, scored against the crowd's median guess.
6. Stat Line Bluff: spot the one fabricated stat line.
7. Certainty Bet: one binary question a day, where the stake is the skill.
8. Receipt: reconstruct a person's errand order from a fixed item set.
9. Anachronism: spot the one object in a dated text scene that post-dates the year.
10. Headline Fix: exactly one word is wrong, so find the single-word fix.
11. Sample Group: Connections-style groups defined by a shared audio sample.
12. Takes Feed: sort claims by verifiability.

---

## Stage 1: pass blocks (final versions as returned, after redos)

## The verb pass — opus
Day-30 chain of thought: **Team tastes and vetoes:** none recorded yet. our-notes/avery/, chris/ and loten/ hold only READMEs, apart from Avery's prompt files and responses. **Already taken** (Stage 2 survivors in our-notes/avery/prompt-response-1.md): Deep Cut Daily (one prompt, rarest answer, you call Safe or Rare first) · Chrono Five (put five events in time order, double-or-lose Anchor) · Imposter (find the one word a solver proves fits no group) · Draft 3, Clear the Bar (draft players to beat a historical stat line) · Median Mind (guess the price, scored against the crowd's median) · Stat Line Bluff (spot the one fake stat line) · Certainty Bet (one binary question, the stake is the skill) · Receipt (rebuild someone's errand order from their receipt) · Anachronism (spot the object that's too new for the scene) · Headline Fix (change the one wrong word in a headline) · Sample Group (group songs by a shared sample) · Takes Feed (sort claims by whether they can be checked). On day 30, a player comes back because their skill shows up as a number they can beat (par, hints, clues used), and because the group chat argues over it. The content comes from the team's own obsessions (sports and music facts), which never run out and aren't copyrightable as raw facts (topics/licensing-and-legal.md). Every board below can be built and checked by a solver or a lookup table, so human time stays under 30 minutes per puzzle (topics/community-and-live-ops.md, principles.md #17). Name answers go through the alias and fuzzy-match pipeline (topics/scoring-and-game-theory.md). Difficulty ramps through the week by changing the gap to par, not the rules. Each idea uses a different verb, so no two cards share the same "aha" pattern (principles.md #7). No audio, no live sports needed, and every result can be shared without spoilers as a score (principles.md #4).
1. [verb/opus] Start with a bench-warmer's card and trade your way to today's superstar, one shared stat per trade, in as few trades as you can — `trade · athletes · fewest-moves`
2. [verb/opus] Climb the chart: build a 5-song stack where each song peaked higher than the last, and every rung you skip doubles your points but one miss drops you to zero — `build · songs · push-your-luck`
3. [verb/opus] Name a famous team's starting five from just their initials and jersey numbers; bank your points after any correct name, or keep going and lose the lot on one miss — `recall · rosters · bank-or-bust`
4. [verb/opus] One clue at a time reveals a year in sports and music; lock your guess early to score more, or wait for another clue — `guess · years · fewest-clues`
5. [verb/opus] Split ten classic songs into Side A and Side B so the two runtimes come as close to even as you can, scored against the solver's best — `split · songs · closest-to-optimal`
6. [verb/opus] A fake group-chat thread where every team name is an emoji; crack the code with as few wrong guesses as you can — `decode · team-names · fewest-guesses`
7. [verb/opus] Draw one line through a scatter of 30 players (height against assists) to separate the guards from the centers; fewer players on the wrong side wins — `draw · athletes · fewest-errors`
8. [verb/opus] Fit six song titles into a small crossing grid where every shared letter has to match, using as few hints as you can — `fit · song-titles · fewest-hints`

## The remix pass — opus
Day-30 chain of thought: **Team tastes and vetoes:** none recorded yet. our-notes/avery/, chris/ and loten/ hold only READMEs besides the earlier prompt and response files. **Already taken** (Stage 2 survivors, our-notes/avery/prompt-response-1.md): Deep Cut Daily (one prompt, declare Safe/Rare, rarest valid answer wins) · Chrono Five (five events on a timeline, double-or-lose Anchor) · Imposter (find the one word a solver proves fits no group) · Draft 3, Clear the Bar (draft 3 players to clear a historical stat line) · Median Mind (score against the crowd's median price guess, not the true price) · Stat Line Bluff (spot the one fabricated stat line) · Certainty Bet (one binary question, stake is the skill) · Receipt (reconstruct an errand order from receipt items, solver-verified) · Anachronism (one object in a dated text scene post-dates the year) · Headline Fix (one wrong word, one single-word fix) · Sample Group (group songs by shared sample, audio-risk) · Takes Feed (sort claims by verifiability). I treated all of these as shipped prior art and avoided crowd-rarity, crowd-median, stat-draft and binary-bet sentence patterns. **Day 30:** a remix keeps players only if the flipped element creates a *new skill that deepens*. A reskin goes stale once players "figure it out" (principles.md #7, sources/books/theory-of-fun-koster.md). The most promising flip is "who makes the puzzle": the player constructs and a solver judges. That gives a fresh pattern every day for nearly zero editor time, which fits the ≤30 min/puzzle rule (topics/community-and-live-ops.md), the Clues by Sam solver model (sources/articles/clues-by-sam.md) and principles.md #17. Scoring flips come second: push-your-luck (sources/talks/gdc-2023-cards-dice-rngs.md), hidden targets in the Wordle shape, and stakes. These give the risk/reward choice and a brag number that can be shared without spoilers (topics/sharing-and-virality.md). Each idea is checked against Queens/Pips in one sentence (topics/process-and-ideation.md comparator rule). All are single shared puzzle, solo, closed answer space (no moderation), and verifiable by code. For #2, the decoy's "fool power" can be pre-scored by embedding similarity (>~0.5 fooled players, per sources/papers/llm-connections-puzzle-generation.md), so it scores on a cold start before any crowd data exists.
1. [remix/opus] The smug thrill of a bare board: Tango/Pips flipped so you erase as many givens as you dare from today's solved grid, and the solver confirms it still has one solution — `remove · clues · fewest-wins`
2. [remix/opus] Be the puzzle-setter for a day: Connections flipped so you get the four finished groups and plant one decoy word from a bank, scored by how many players (seeded panel first) it fools — `plant · words · crowd-fooled`
3. [remix/opus] Hot-and-cold arithmetic: Digits meets Wordle, with the target hidden and every expression you build answered only "higher/lower, by how much" — `combine · numbers · fewest-guesses`
4. [remix/opus] One more clue or bank it: Pinpoint crossed with push-your-luck, where each revealed clue lowers your ceiling and one wrong category guess busts the day — `guess · categories · push-your-luck`
5. [remix/opus] Every word you dig up testifies: Strands meets Clues by Sam, where each theme word you trace in the letter grid becomes a true clue that clears or convicts a suspect — `find · words · fewest-hints`
6. [remix/opus] One unbroken stroke through a word ladder: Zip meets Crossclimb, with a single path that fills the grid and changes exactly one letter per step — `trace · words · fastest-time`
7. [remix/opus] Queens that spell: one letter tile per row, column and colour region, and every row must read as a real word — `place · letters · fewest-errors`
8. [remix/opus] Fill it without the crossings: a Mini Crossword where you can lock any answer before its crossers for double, and a wrong lock blacks out a square — `fill · crossword · stake`

## The remix pass — sonnet
Day-30 chain of thought: Team tastes and vetoes: none recorded yet (our-notes/avery, chris and loten hold only READMEs plus Avery's earlier prompt and response files). Already taken (12 Stage 2 survivors from prompt-response-1.md): Deep Cut Daily (declare Safe/Rare, name the answer nobody else will); Chrono Five (order five events, double-or-lose-double Anchor); Imposter (find the one word a solver proves fits none); Draft 3, Clear the Bar (draft three players to beat a hidden stat bar); Median Mind (score against the crowd's median guess); Stat Line Bluff (spot the fabricated stat line); Certainty Bet (one yes/no question, stake 10/30/60); Receipt (reconstruct an errand order from items); Anachronism (find the object that post-dates the scene); Headline Fix (one wrong word in a headline); Sample Group (group by shared audio sample); Takes Feed (sort claims by verifiability). Day 30 works when the crowd or a solver keeps making each day's puzzle differ in structure, not just content, so a player's skill is reading the board, not memorising categories (principles.md #7, #17). Each remix keeps the borrowed game's habit-forming shared grid, flips roles, scoring or who makes the puzzle, and stays solver-verified with a low human cost (topics/content-pipelines.md, topics/community-and-live-ops.md). It also avoids the taken pattern of "name or guess one rare or median answer".
1. [remix/sonnet] Wordle × Queens: place trial queens on a hidden board and each try only tells you how many sit in a correct cell, solve it in the fewest tries. — `deduce · queens boards · fewest-guesses`
2. [remix/sonnet] Spelling Bee flipped so you are the host: choose seven letters from today's twelve to build the hive whose solver-counted word total lands closest to the day's target. — `choose · letters · closest-wins`
3. [remix/sonnet] Digits × Krillion: hit the target number from six tiles, and the less common your sequence of operations among solver-enumerated routes, the higher you score. — `combine · numbers · rarity-wins`
4. [remix/sonnet] Strands × Heardle: a letter grid hides a theme, and you name the theme as early as you can while each new found word is revealed one at a time. — `infer · themes · fewest-hints`
5. [remix/sonnet] Connections where yesterday's most common wrong groupings, harvested automatically, become today's decoys, so the crowd writes the red herrings. — `group · words · fewest-mistakes`
6. [remix/sonnet] Clues by Sam flipped so you are the puzzle-setter: from a solved suspect grid, pick the fewest clue cards from a deck of ten that a solver proves still force a unique solution. — `select · clues · fewest-clues`
7. [remix/sonnet] Zip × Pips tiers: one number-path grid in three tiers with 3, 2 or 1 checkpoints shown, so you draw the single path through every cell and bank the hardest tier you clear (Pips variant: one game, tiered daily difficulties). — `draw · paths · tier-cleared`
8. [remix/sonnet] Connections × Digits: sort sixteen numbers into four arithmetic groups (primes, squares, multiples) where one number fits two and a solver proves a single valid split, against the clock. — `group · numbers · fastest-time`

## Persona pass — opus
Day-30 chain of thought: **Team tastes and vetoes:** none recorded yet. our-notes/avery/, our-notes/chris/ and our-notes/loten/ hold only READMEs apart from the prompt files and responses, so the maker personas had nothing to challenge. **Already taken** (Stage 2 survivors in our-notes/avery/prompt-response-1.md):
- Deep Cut Daily: rarest valid answer to one prompt, after declaring Safe or Rare.
- Chrono Five: order five events, with one doubled Anchor.
- Imposter: find the word a solver proves fits no group.
- Draft 3, Clear the Bar: draft players to beat a historical stat line.
- Median Mind: guess scored against the crowd's median, not the truth.
- Stat Line Bluff: spot the fabricated stat line.
- Certainty Bet: a binary answer plus a stake on certainty.
- Receipt: reconstruct an errand order from receipt items.
- Anachronism: the object that post-dates the scene.
- Headline Fix: the one wrong word in a headline.
- Sample Group: group songs by a shared sample.
- Takes Feed: sort claims by how verifiable they are.

Everything below steers away from those patterns, including "pick a side plus a stake" and "guess the crowd's number". Day 30 comes down to whether the ritual still asks a fresh question of a skill the player can feel growing (principles.md #7). It also needs a result that is worth one line in a chat (topics/sharing-and-virality.md) and content a generator plus a solver can make in 30 minutes or less per puzzle (topics/community-and-live-ops.md). Each persona below guards a different way of failing on day 30.

Newspaper editor: wants one fair aha with a Monday-to-Sunday ramp (principles.md #17); quits over ambiguous answers or a puzzle that can be googled.
1. [persona/opus] One hidden word links six left-hand words to six right-hand words in compound phrases. Find it in as few guesses as you can. — `guess · words · fewest-guesses`
2. [persona/opus] A five-word mini crossword where each letter you reveal costs from a 10-point purse, and whatever is left is your score. — `solve · crosswords · budget`

Party-game designer: wants something the chat yells about; quits when there is no table talk or the game needs a partner online, which goes against the solo-first stance in topics/sharing-and-virality.md.
3. [persona/opus] Alphabet Run: name something in today's category for each letter from A to Z. Bank whenever you like, but one invalid answer wipes out the unbanked streak. — `name · items · bank-or-bust`
4. [persona/opus] Solo Taboo: describe today's word in as few words as you dare. A fixed guesser bot has to get it, or you score zero. — `describe · words · fewest-words`

Fantasy commissioner (12-person chat): wants a standings table and trash-talk ammo with zero admin (friend leagues per topics/scoring-and-game-theory.md); quits when the outcome feels like luck or setup takes effort.
5. [persona/opus] Breakout Call: six anonymous historical season stat lines. Make one pick for whose next season jumped most, and the league table shows who called it. — `pick · athletes · one-pick`
6. [persona/opus] Trade Court: a lopsided historical trade shown only as stat totals. Rule which side won and by how much, and the closest margin wins. — `judge · trades · closest-wins`

60-year-old crossword solver: wants a calm, finished feeling with coffee, with no timers, no flashing and nothing new to learn (topics/onboarding-and-mobile-ux.md); quits over countdowns, nags, ads and clutter (topics/retention-and-habits.md ethics line).
7. [persona/opus] A word ladder where you choose your own target from three of rising distance. A longer climb is worth more, and there is never a clock. — `climb · words · choose-difficulty`
8. [persona/opus] A familiar public-domain saying with all its vowels removed. Restore it at your own pace, and score by how few hints you used. — `restore · sayings · fewest-hints`

## Persona pass — sonnet
Day-30 chain of thought: Team tastes and vetoes: none recorded yet (our-notes/avery, chris and loten hold only READMEs, so the player personas have no veto list to respect and the makers have nothing to challenge). Already taken (the 12 Stage 2 survivors of prompt-response-1): Deep Cut Daily (declare Safe or Rare, then name a rare valid answer) · Chrono Five (order five events, double-or-lose Anchor) · Imposter (find the one word that fits no group) · Draft 3, Clear the Bar (draft against a hidden historical stat line) · Median Mind (guess scored against the crowd median) · Stat Line Bluff (spot the fabricated stat line) · Certainty Bet (answer yes/no, then stake points) · Receipt (reconstruct an errand order, solver-verified) · Anachronism (spot the post-dated object in a scene) · Headline Fix (find the one wrong word in a headline) · Sample Group (group by audio sample source) · Takes Feed (sort claims by verifiability). On day 30 a player returns only if the puzzle keeps teaching a new pattern (principle 7) and gives a result worth sending to the chat (principle 4). That means a solver-verified, one-solution puzzle with a skill ceiling, such as chain length or fewest moves, that a player can beat their own number on. It also means a small risk choice and a share card that can be compared. Each persona below is steered away from the taken list and from each other.

Editor, newspaper puzzle editor: wants one elegant, provably unique solution with an aha moment, and quits when an answer is ambiguous or needs an appeal to taste.
1. [persona/sonnet] Shave a long word down one letter at a time, keeping every step a real word, and chase the longest staircase. — `shrink · words · longest-chain`
2. [persona/sonnet] Draw one straight cut through a grid of numbers so both halves add to the same total. — `divide · numbers · fewest-moves`

Party-game designer: wants a moment the whole table can laugh at and show off, and quits when it feels like solo homework.
3. [persona/sonnet] A hidden rule sorts ten test items into two bins, so probe the sorter and name the rule in as few tests as you can. — `probe · rules · fewest-probes`
4. [persona/sonnet] Join two unrelated start and end words with the shortest chain of "that makes me think of" links, scored against the crowd's most common bridge. — `bridge · word pairs · crowd-median`

Fantasy-league commissioner (12-person group chat): wants trash-talk fuel and a clean way to compare with friends, and quits when one person always wins or there is nothing to argue about.
5. [persona/sonnet] Two season-long bundles of real athletes sit on the table, so call which side wins the trade and by how much. — `judge · trades · closest-wins`
6. [persona/sonnet] Climb a ladder of five rising stat thresholds and cash out the moment you think the next rung is false, because a fall wipes your pot. — `climb · statistics · cash-out`

60-year-old daily crosswordist: wants a quiet, finishable, pencil-and-paper feel with big readable type, and quits at timers, nagging notifications, streak guilt and tiny tap targets.
7. [persona/sonnet] Slide the scrambled words of one plain sentence back into place, and finish with a satisfying click. — `restore · sentences · fewest-moves`
8. [persona/sonnet] Crack a one-line substitution cipher where three free letters are yours to spend and every extra hint costs a mark. — `decode · ciphers · fewest-hints`

## Seed pass — opus
Day-30 chain of thought: **Team tastes and vetoes:** none recorded yet. `our-notes/chris/` and `our-notes/loten/` hold only READMEs, and `our-notes/avery/` holds only a README plus the earlier prompt and response files. **Already taken** (Stage 2 survivors, `our-notes/avery/prompt-response-1.md`):
- Deep Cut Daily: rarest valid answer, declared Safe/Rare first.
- Chrono Five: order five events in time, double-or-nothing Anchor.
- Imposter: find the one word that fits two groups but belongs to neither.
- Draft 3, Clear the Bar: draft three players to beat a hidden historical stat bar.
- Median Mind: guess a price, scored against the crowd's median.
- Stat Line Bluff: spot the one fabricated stat line.
- Certainty Bet: one yes/no question, stake 10/30/60.
- Receipt: rebuild a stranger's errand order from an item set.
- Anachronism: find the object that post-dates the scene's year.
- Headline Fix: change one word to make a headline true.
- Sample Group: group songs by a shared sample.
- Takes Feed: sort claims by verifiability.

Most of those are trivia, crowd or ordering games, so this pass leans toward solver-checkable spatial and physical puzzles with no trivia. What brings a player back on day 30 is a puzzle whose rules stay fixed but whose board looks new every day (principles.md #7). A generator plus a solver gives a "par" and a "you vs optimal" number that is personal and spoiler-free on the card (principles #4, #5, #17). It also keeps human time to curation only (≤~30 min per puzzle, topics/community-and-live-ops.md). The weekly ramp comes from board size or par tightness set when the puzzle is generated (topics/content-pipelines.md). Each idea needs one visible risk choice per day, or it is just a solver exercise (topics/scoring-and-game-theory.md).

Words looked up via web search: Phytomastigoda (plant-like flagellates such as Euglena, some bioluminescent); infrigidation (chilling); stowbord/stowbordman (a mine heading where waste is stowed); skelgoose (likely skeel-goose, Orkney Scots for sheldrake); invertile (cannot be turned or inverted); Dirian (Diriá, a people of SW Nicaragua); snabble (obsolete: to plunder, gobble up); Hollander (a Dutch person, also a paper-pulp beater).

Set 1 (Phytomastigoda · infrigidation · stowbordman · skelgoose). Story: Down in the infrigidation shaft, the stowbordman found a glowing bloom of Phytomastigoda spreading across the waste he had stowed. Every night a skelgoose flew down and ate only the patches still glowing, so he raced to chill the bloom's edges before it reached the good rock.
1. [seed/opus] Watch a glow creep across the grid, and drop chill tiles to wall it off before it reaches the edge, in fewer tiles than par. — `contain · grid · fewest-moves`
2. [seed/opus] Stow today's lumpy rubble pieces into one mine shaft with no gaps, or bank one awkward piece for a double-or-nothing finish. — `pack · shapes · stake`

Set 2 (alcoholysis · derust · dividually · statuesque). Story: The restorer derusted the statuesque bronze dividually, one limb at a time, while the alcoholysis vat bubbled behind her. Clean the wrong arm first and the fumes re-tarnished its neighbours, so the order was everything.
3. [seed/opus] Clean a rusted statue one part at a time, where each scrub splashes rust onto its neighbours, and find the order that finishes at par. — `order · steps · par-score`
4. [seed/opus] Cut one lumpy silhouette into four equal-area pieces with three straight swipes, scored on how close your pieces come to exactly equal. — `cut · shapes · closest-wins`

Set 3 (Dirian · ethnobotanical · invertile · overturner). Story: A Dirian healer kept an ethnobotanical ledger that marked which plant mixtures could be undone and which were invertile, final once stirred. A careless overturner knocked it open, and now she had to work out each lost recipe from the remedies alone. (Plants in the game are invented, not real traditional knowledge.)
5. [seed/opus] One stir, no undo: pick three of nine invented herbs whose mixed colour lands as close as you can to today's target swatch. — `mix · colours · closest-wins`
6. [seed/opus] A finished remedy shows its effects. Test-brew small mixes to work out which three hidden herbs made it, in the fewest brews. — `deduce · ingredients · fewest-guesses`

Set 4 (unrun · Hollander · sandweed · snabble). Story: The Hollander's race was still unrun when sandweed crept over the dune track overnight. By dawn the gulls had snabbled half the marker flags, and the runners had to rebuild the course from the flags that were left.
7. [seed/opus] Redraw a lost race course through the surviving flags in one unbroken line, aiming to come in under the solver's shortest route. — `route · markers · par-score`
8. [seed/opus] Snatch items off a dune before the sand buries them, where each grab buries its neighbours deeper, and stop whenever you dare. — `grab · items · push-your-luck`

## The seed pass — sonnet
Day-30 chain of thought: Team tastes and vetoes: none recorded yet (our-notes/avery, chris and loten hold only READMEs plus Avery's earlier prompt and response files, which are excluded). Already taken (12 Stage 2 survivors from our-notes/avery/prompt-response-1.md): Deep Cut Daily (one prompt, declare Safe or Rare, name the valid answer nobody else will); Chrono Five (order five events in time, pick one Anchor to double); Imposter (find the one word that fits two groups and belongs to neither); Draft 3, Clear the Bar (draft three players to beat a hidden historical stat bar); Median Mind (guess a price, scored against the crowd median); Stat Line Bluff (spot the fabricated stat line); Certainty Bet (one yes/no question, stake on your confidence); Receipt (reconstruct an errand order from a fixed item set); Anachronism (find the object that post-dates a scene); Headline Fix (one wrong word in a true headline); Sample Group (groups defined by shared audio samples); Takes Feed (sort claims by verifiability). Day 30: a player returns only if the daily puzzle comes from a fresh generated situation, not a fresh fact, so most of these ideas are seeded-by-code instances (ice routes, rust spreads, offer streams, letter trays) that a solver verifies and that cost almost no human time. Each also has one irreversible commitment (an ice budget, a net width, when to stop, whether to submit a pair), which gives the shareable "I gambled and it paid off" feeling. By day 30 the player has built a personal sense of risk that no single day's content can spoil.
Seed words: Set 1 = Phytomastigoda, infrigidation, stowbordman, skelgoose. Set 2 = alcoholysis, derust, dividually, statuesque. Set 3 = Dirian, ethnobotanical, invertile, overturner. Set 4 = unrun, Hollander, sandweed, snabble.
Story 1: A stowbordman kept the hold cold by infrigidation, packing the last of the ice around the cargo. Meanwhile a skelgoose paddled through a pond thick with Phytomastigoda. Situation: spending a scarce cooling resource on a trip, and judging the scale of the very small.
Story 2: The statuesque conservator derusted the iron gate, working slowly so the decay would not spread. Afterward alcoholysis dividually split each old joint in the casting into two clean halves. Situation: containing a slow decay with limited protection, and splitting one thing into two valid parts.
Story 3: The Dirian ethnobotanical surveyor was an overturner of stones and received wisdom. He noted which plants were invertile and refused to be flipped for their roots, and which would flip into medicine. Situation: turning things around to test them, and favorites being overturned.
Story 4: A hungry Hollander snabbled one lot from a descending Dutch auction of sandweed. The rest of the lots went unrun, passing by as the price kept falling. Situation: seeing offers go by one at a time and deciding when to grab.
1. [seed/sonnet] Cold Chain: five stops warm the cargo by known amounts, you commit two ice charges to stops before the trip, and unused ice scores. — `ration · ice · fewest-used`
2. [seed/sonnet] Pond Scale: cast a net across a log-size ruler to catch a mystery organism's size, where a narrow net pays big if it holds and nothing if it misses. — `place · organisms · interval-width stake`
3. [seed/sonnet] Derust: rust creeps across a metal grid on a fixed rule, you place three zinc guards before it spreads, and your score is the share of plates saved against the solver's best. — `protect · plates · percent-of-optimal`
4. [seed/sonnet] Cleave: one long run of letters has exactly one cut that makes two real words, and fewer wrong cuts means a higher tier. — `split · words · fewest-guesses`
5. [seed/sonnet] Turnabout: from a tray of twelve letters, submit words that read as a different word backwards, with each valid pair banking its length and each dud costing you. — `reverse · words · longest-wins`
6. [seed/sonnet] Upset Meter: pick the winner of six historical matchups with their pre-event odds shown, and each correct underdog pays more than each correct favorite. — `pick · underdogs · odds-weighted`
7. [seed/sonnet] Dutch Clock: eight offers pass one at a time as the price drops, you take one or pass forever, and you are ranked on how good your pick was among all eight. — `stop · offers · best-rank`
8. [seed/sonnet] Forage: on a shoreline grid where every tile is logically deducible, uncover sandweed to bank points, and stop whenever you like before a poisoned tile wipes the bank. — `uncover · beach-tiles · push-your-luck`


## The verb pass — sonnet

*No output. The session was stopped by safeguards (req_011ChFC9MtjTxREsv3r1XdNq) and was not re-run.*

---

## Stage 1 spec-check

The count, tag-shape and full-tag-duplicate checks ran in code (a Python regex over each block). The other checks were done by judgment.

**Round 1 (as first returned):**

| Check | Result |
| --- | --- |
| Each pass has exactly 8 ideas | Pass (7/7 returned). verb/sonnet: no output |
| Each idea is one line with a three-part tag | Pass (7/7) |
| No two ideas in a pass share a full tag | Pass (7/7) |
| No two ideas in a pass share a sentence pattern | Pass (7/7) |
| Persona pass: 4 personas (2 makers, 2 players), 2 ideas each, one line before each persona's ideas | sonnet **pass**. opus **fail on format**: it put all four persona lines in the preamble rather than one before each pair |
| Seed pass: 4 word sets match the 16 words exactly, and 4 two-sentence stories | opus **pass**. sonnet: word sets pass, but stories **fail**, because each of the four was one sentence |
| No idea repeats one on the "Already taken" list | **Fail, 1 idea.** verb/opus #3 ("Two box scores look identical, but three numbers were changed … find them in as few taps as you can") follows the "spot the altered item in real data" pattern of Stat Line Bluff, Headline Fix and Anachronism |
| Every idea labelled with pass + model | Pass (7/7) |

**Redos:** each failing session was sent back the specific failure.
- verb/opus replaced #3 with "Name a famous team's starting five from initials and jersey numbers, bank-or-bust" (`recall · rosters · bank-or-bust`). It's not on the Already-taken list and has no full-tag or sentence-pattern clash.
- persona/opus moved each persona line above its pair, with ideas unchanged.
- seed/sonnet rewrote each story as two sentences using all 4 words, with ideas unchanged.

**Round 2:** all checks pass for all 7 blocks. Not fixable: verb/sonnet is missing.

---

## Stage 2: pool, dedupe, prior-art check, audit

### Step 1: mechanical dedupe (in code: 56 ideas sorted by tag)

- **Full-tag clusters (all three parts match):** one. `judge · trades · closest-wins` covers persona/opus#6 (Trade Court) and persona/sonnet#5. Merged.
- **Two-of-three matches:** three, and none plays the same way, so none was merged on tags alone.
  - persona/opus#1 ~ seed/sonnet#4 (compound-link word vs. split a letter run)
  - remix/opus#3 ~ remix/sonnet#3 (hidden-target Digits vs. rare-route Digits; both were later cut as the Digits family)
  - remix/sonnet#1 ~ seed/opus#6 (both Mastermind-style; merged by judgment below)

### Step 2: judgment merges (tags differ, but play is the same)

- **Containment:** seed/opus#1 + seed/sonnet#3. Both place blockers against a rule-driven spread and score against the solver. Kept seed/opus's turn-by-turn version, because a pre-placed static version is enclose.horse (see below).
- **Setter flip, fewest clues:** remix/opus#1 + remix/sonnet#6. Both take a solved puzzle and strip clues while a solver confirms there is still one solution.
- **Ladder push-your-luck on chart/stat facts:** verb/opus#2 + persona/sonnet#6. Kept verb/opus's skip-a-rung multiplier.
- **Mini crossword with a scoring twist:** remix/opus#8 + persona/opus#2. Kept the lock-for-double version.
- **Pick the hidden historical outcome:** persona/opus#5 + seed/sonnet#6. Kept the anonymised version, because Upset Meter's named matchups can be googled.
- **Mastermind family:** remix/sonnet#1 + seed/opus#6 + remix/opus#3. All three are "probe, get feedback, deduce the hidden set". Cut as a family (below).
- **Word ladders:** persona/opus#7 + remix/opus#6 (+ persona/sonnet#1, a deletion ladder). Cut as a family (below).
- **Text restoration:** persona/opus#8 + persona/sonnet#8 + persona/sonnet#7. Cut as a family (below).
- **Equal division:** seed/opus#4 + persona/sonnet#2. Cut (below).

### Cuts (with reason)

- **Fair Cut** (seed/opus#4, persona/sonnet#2): Halvsies already ships the same daily, with five straight cuts scored by closeness to 50/50 [searched](https://apps.apple.com/us/app/halvsies/id6779514490). Four pieces instead of two isn't a real difference.
- **Solo Taboo** (persona/opus#4): Language1 is a daily reverse-Taboo with an LLM guesser [searched](https://www.producthunt.com/posts/1167934), and Promptle scores fewest words [searched](https://dev.to/badgptofficial/i-built-an-ai-word-game-where-you-trick-the-ai-into-saying-a-target-word-lk).
- **Word ladders** (persona/opus#7, remix/opus#6, persona/sonnet#1): this is Weaver [searched](https://progameguides.com/wordle/how-to-play-weaver-word-game-spin-off/). Choose-your-distance, a Zip path or deletion steps are tweaks, not differences, and none has a risk choice.
- **Mastermind family** (remix/sonnet#1, seed/opus#6, remix/opus#3): Mastermind and Wordle feedback loops [from memory]. A daily potion-deduction search found only non-daily titles, such as Miriam's Potion Journal on Steam [searched]. The difference is only the object being deduced.
- **Colour mix** (seed/opus#5): Colorfle is a daily mix-to-match-the-target game [searched](https://colorfle.app/blog/colorMixingPuzzle). "One stir, no undo" is not a real difference.
- **Pond Scale** (seed/sonnet#2): an interval estimate with a width stake is Median Mind's estimate plus Certainty Bet's stake, both Already taken.
- **Digits family** (remix/sonnet#3, remix/opus#3) and **numeric Connections** (remix/sonnet#8): NYT retired Digits after its beta (`sources/articles/nyt-digits-beta-retired-2023.md`). A route-rarity score or a hidden target doesn't fix a retired core. Numeric Connections "against the clock" has no risk choice.
- **Other push-your-luck ideas:**
  - Alphabet Run (persona/opus#3) has open-text answers on 26 letters, a heavy validation and moderation load per `topics/community-and-live-ops.md`.
  - Starting Five (verb/opus#3 redo) is roster-recall trivia whose object is close to Draft 3's.
  - Pinpoint push (remix/opus#4) is LinkedIn's Pinpoint with only a bust rule added (`sources/articles/linkedin-games-2024-2025.md`).
  - Dune Grab (seed/opus#8) has no deduction, so the outcome is mostly luck.
  - The family's strongest two, Chart Ladder and Forage, survive.
- **Text restoration** (persona/opus#8 vowel-less sayings, persona/sonnet#8 cipher, persona/sonnet#7 sentence unscramble): cryptoquotes and vowel-less puzzles are newspaper staples [from memory].
- **Crowd-written red herrings** (remix/sonnet#5): the change is in the backend only, and it plays as Connections.
- **Strands remixes** (remix/sonnet#4 theme-early, remix/opus#5 Strands × Clues by Sam): the first is Strands with a Heardle reveal. The second stacks two content pipelines (word grid + logic grid), and the human time is likely >30 min.
- **Zip × Pips tiers** (remix/sonnet#7): Zip itself (`sources/articles/linkedin-games-2024-2025.md`). Tiered checkpoints only change the difficulty.
- **Thin or no risk choice:**
  - Compound-link word (persona/opus#1, "hidden word" puzzles [from memory])
  - Cleave (seed/sonnet#4)
  - Turnabout (seed/sonnet#5: the reversible-word pool is too small for 365 a year)
  - Side A/B split (verb/opus#5)
  - Cold Chain (seed/sonnet#1: trivial allocation)
  - Statue scrub order (seed/opus#3, Lights Out family [from memory])
  - Rubble packing (seed/opus#2, polyomino-packing dailies [from memory])
  - Course route (seed/opus#7, close to Zip's one-line path)
  - Shared-stat trade chain (verb/opus#1, six-degrees link games [from memory])
  - Emoji team names (verb/opus#6, emoji rebus quizzes [from memory])
  - Scatter line (verb/opus#7: fun in 30 s is doubtful)
  - Song-title fill-in (verb/opus#8, fill-in puzzles [from memory])
  - Year guess (verb/opus#4: year-guessing dailies [from memory], and its time axis is close to Chrono Five)
  - Word bridge vs. crowd median (persona/sonnet#4: open-text association chains need a validation pipeline, and the crowd-median scoring is Median Mind's)

### Survivors (12): closest shipped game, closest earlier-run idea, comparator

`[searched]` = checked by web search in this session (URL given). `[from memory]` = a hypothesis for the human gate to spot-check.

1. **Contain the Spread** (seed/opus#1 + seed/sonnet#3). A glow creeps one cell per turn by a visible rule, and you drop one chill wall per turn to seal it off in fewer walls than par.
   - **Closest game:** enclose.horse, a daily with a wall budget where you enclose a stationary horse for maximum area in one submission [searched](https://enclose.horse/). **Difference:** the threat moves while you build, so the skill is timing and triage, not drawing one final shape.
   - Flockdown (grid virus containment) isn't a daily [searched](https://rawg.io/games/flockdown).
   - **Earlier run:** nothing spatial. Closest is Receipt, solver-verified but a reconstruction, not containment.
   - **Comparator:** Queens and Pips are both static placements with one unique answer. Here the board changes every turn and the score is against an optimum.
   - **Thin:** if playtests push it toward pre-placing all walls, it becomes enclose.horse and should be cut.
2. **Bare Board** (remix/opus#1 + remix/sonnet#6). You get today's *solved* logic grid and erase as many givens as you dare. The solver confirms one solution remains, and an erase that breaks uniqueness ends your run.
   - **Closest game:** no daily player-as-setter game found [searched]. The task is the "Fewest Clues Problem" (Demaine et al., FUN 2016) [searched](https://erikdemaine.org/papers/FewestClues_FUN2016/), and it's what Griductive's generator does internally [searched](https://dev.to/_a80b26c075279295b18e9/what-is-griductive-and-how-the-puzzles-are-made-24f5).
   - **Earlier run:** Imposter (a solver proves the answer). Difference: you make the puzzle instead of solving it.
   - **Comparator:** Queens hands you a puzzle to solve, while this hands you the solution and you build the hardest valid puzzle. Pips does the same as Queens, with three tiers, while everyone here strips the same board.
3. **Dutch Clock** (seed/sonnet#7). Eight offers pass one at a time as the price drops. Take one or pass forever, then you're ranked on how good your pick was among all eight.
   - **Closest:** the secretary problem, first published as Gardner's "Googol" game (Scientific American, Feb 1960) [searched](https://en.wikipedia.org/wiki/Secretary_problem). No daily web game found [searched].
   - **Earlier run:** Median Mind (prices). Difference: you never estimate a number, you only decide when to stop.
   - **Comparator:** n/a (not a unique-solution logic idea).
4. **Rule Probe** (persona/sonnet#3). A hidden rule sorts items into two bins. Test items to probe it, then prove you've cracked it by sorting 5 fresh items, with fewer probes scoring higher.
   - **Closest:** Zendo (Looney Labs), a multiplayer inductive rule game [searched](https://www.looneylabs.com/sites/default/files/rules/Zendo.pdf). No daily solo version found [searched].
   - **Earlier run:** Takes Feed (sort claims). Difference: you discover the sorting rule rather than apply a known one.
   - **Comparator:** Queens and Pips are deductions from shown constraints. This is induction: the constraint itself is hidden.
5. **Trade Court** (persona/opus#6 + persona/sonnet#5). A lopsided real historical trade is shown only as anonymised stat totals. Rule which side won and by how much, and the closest margin wins.
   - **Closest:** Sporcle user-made trade quizzes [searched](https://www.sporcle.com/games/ABarrett1124/NBAtrades). The NBA app's six daily games have no trade game [searched](https://www.nba.com/news/nba-play-how-to-play-and-faqs).
   - **Earlier run:** Draft 3 (beat a stat bar). Difference: you judge a given deal rather than build a roster, and you score a margin rather than pass/fail.
6. **Chart Ladder** (verb/opus#2 + persona/sonnet#6). Build a 5-song stack where each song peaked higher than the last. Skipping rungs doubles your points, but one miss drops you to zero, and you can bank at any time.
   - **Closest:** The Higher or Lower Game and playhigherlower.com's shared daily challenge [searched](https://playhigherlower.com/how-to-play). Difference: you choose the gap at each step (a self-set stake), not just a yes/no streak.
   - **Earlier run:** Certainty Bet (one binary question plus a stake). Difference: a sequence where you reset the risk at every rung. Chrono Five is a different game: there you sort given items, here you choose items from a pool.
7. **Forage** (seed/sonnet#8). A no-guess shoreline grid, where every safe tile is logically deducible. Uncover sandweed to bank points and stop whenever you like; one wrong reveal wipes the bank.
   - **Closest:** Mineswifter, a daily no-guess Minesweeper scored on time and "perfect" boards [searched](https://apps.apple.com/us/app/id1521190195). Difference: the bank-or-bust stop, so the risk is trusting your own deduction.
   - **Earlier run:** none close.
   - **Comparator:** Queens and Pips must be solved in full to win. Forage never has to be finished, and the score is how far you trust your logic.
8. **Hive Setter** (remix/sonnet#2). Choose 7 of today's 12 letters to build the hive whose solver-counted word total lands closest to the day's target.
   - **Closest:** NYT Spelling Bee, where an editor sets the letters [searched](https://en.wikipedia.org/wiki/The_New_York_Times_Spelling_Bee). No pick-your-letters variant found [searched]. Difference: the skill is *estimating* how many words letters make, not finding them.
   - **Earlier run:** Deep Cut Daily (word knowledge, rarity). Difference: there is no answer to type, only a construction.
9. **Plant the Decoy** (remix/opus#2). You get a finished Connections board and plant one decoy from a word bank, scored by how many solvers it fools. At cold start that's a seeded embedding panel, then real players.
   - **Closest:** Red Herring (Blue Ox Family Games), where you solve against built-in decoys [searched](https://apps.apple.com/us/app/-/id663596265), and custom-Connections makers [searched](https://ohiomathteacher.github.io/Connections/). Neither scores you on fooling others.
   - **Earlier run:** Imposter (find the one word that fits no group). Difference: the reverse role, since you plant the trap.
10. **Queens that Spell** (remix/opus#7). One letter tile per row, column and colour region, and every row must read as a real word.
    - **Closest:** Queens (`sources/articles/linkedin-games-2024-2025.md`), plus letter-grid games like Waffle [searched](https://www.arkadium.com/games/waffle) and Quintumble [searched](https://quintumble.com). No letters-on-Queens variant found [searched].
    - **Comparator:** vs. Queens, vocabulary becomes a second constraint system that prunes the grid. vs. Pips, there are no dominoes or sum regions.
    - **Earlier run:** none close.
11. **Lock-in Mini** (remix/opus#8 + persona/opus#2). A mini crossword where you can lock any answer before its crossers for double points, and a wrong lock blacks out a square.
    - **Closest:** NYT The Mini, scored on solve time with private friend leaderboards [searched](https://thenewyorktimeshelpcenter.helpjuice.com/360025912452-The-Mini-Crossword). Difference: the score comes from stakes, not speed, which removes the clock that the 60-year-old persona quits over.
    - **Earlier run:** Headline Fix (word fill). Difference: a full crossing grid, not one word.
12. **Breakout Call** (persona/opus#5 + seed/sonnet#6). Six anonymised historical season stat lines; make one pick for whose *next* season jumped most.
    - **Closest:** fantasy "sleeper" pick'em contests [from memory].
    - **Earlier run:** Draft 3 and Stat Line Bluff use the same stat-line object. Difference: you forecast a hidden next season rather than beat a bar or spot a fake, and anonymisation blocks googling.

### Principles audit

P = pass · **C** = conditional (it survives, but the flag must be carried into any card) · F = fail

| # | Survivor | a one/day | b 2–5 min | c 30 s | d share | e skill+risk | f cold start | g code-verified | h 365 & ≤30 min | i weekly ramp | j no dark patterns | k legal | l workload |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| 1 | Contain the Spread | P | P | P | P | P | P | P | P | P | P | P | P |
| 2 | Bare Board | P | P | **C** | P | P | P | P | P | P | P | P | P |
| 3 | Dutch Clock | P | P | P | P | **C** | P | P | P | P | P | P | P |
| 4 | Rule Probe | P | P | **C** | P | P | P | P | **C** | P | P | P | P |
| 5 | Trade Court | P | P | P | P | P | P | P | P | P | P | **C** | P |
| 6 | Chart Ladder | P | P | P | P | P | P | P | P | P | P | **C** | P |
| 7 | Forage | P | P | P | P | P | P | P | P | P | **C** | P | P |
| 8 | Hive Setter | P | P | **C** | P | P | P | P | P | P | P | P | P |
| 9 | Plant the Decoy | P | P | P | P | P | **C** | **C** | P | P | P | P | P |
| 10 | Queens that Spell | P | P | P | P | **C** | P | P | P | P | P | P | P |
| 11 | Lock-in Mini | P | P | P | P | P | P | P | **C** | P | P | P | P |
| 12 | Breakout Call | P | P | P | P | **C** | P | P | P | P | P | **C** | P |

Conditionals, one line each:
- **2c:** "make the puzzle harder by removing clues" is a role reversal, so the first screen must show one erase-and-check in under 30 s, or it needs a tutorial.
- **3e:** the 37%-rule is a known dominant strategy (`topics/scoring-and-game-theory.md`, "dominant strategies"). Offers must carry judgeable value (real-world prices or quantities) so skill beats the formula. That then brings in a data source to check under (k).
- **4c:** inductive rule-finding can stall a new player. Day 1 needs a rule obvious within 2–3 probes.
- **4h:** each day needs a new rule, coded as a predicate with an item generator. That's 365 distinct rules a year, an estimated 10–20 min each to author and check [estimate, untested].
- **5k and 12k:** sports stats are facts, but the feed is a contract. Sports Reference bars scraping, and stats.nba.com has no commercial rights (`topics/licensing-and-legal.md`). A licensed or permissive source must be found, and EPL data needs an extra check.
- **6k:** chart peaks are facts, but whether bulk-reproducing Billboard charts is permitted is "uncertain" per `topics/licensing-and-legal.md`. Use individual facts, avoid the "Billboard"/"Hot 100" names, and use no audio.
- **7j:** bank-or-bust tile reveals look like the casino "Mines" game [from memory]. Keep the art and words far from gambling (no chips, no multipliers in gold).
- **8c:** choosing letters toward a word-count target is abstract on first view, so it needs a live counter as letters are picked.
- **9f and 9g:** the score depends on fooling other solvers. Until real traffic exists, "fooled" means an embedding-similarity panel (per `sources/papers/llm-connections-puzzle-generation.md`), which is a proxy, not a measurement. Validity (the decoy fits only one group) is code-checkable against the word bank.
- **10e:** it has no once-a-day risk/reward choice as written (scoring is fewest errors only). It needs one added, such as a locked-letter double.
- **11h:** the grid fill is generated and verified by code, but clues need writing. AI-drafted clues plus a human edit are estimated at ~15–25 min per mini [estimate, untested], which is close to the 30-min line.
- **12e:** a next-season jump depends partly on injuries and team context, so skill vs. luck must be shown on a spreadsheet before a card is written (principles.md #10).

No survivor fails a check outright.

---

## ⛔ Human gate: proposed finalists (not yet approved)

**Selection criteria used:**
1. **Mechanics-family diversity:** no two from the same family (setter-flip, induction, push-your-luck, estimation, judgment, word-construction).
2. **Content-engine diversity:** a mix of pure solver/generator, word corpus, sports data and music facts, with at most two data-licence conditionals.
3. **Risk diversity:** each carries a different main risk.
4. **Team obsessions:** at least one sports and one music idea, per the verb-pass brief.

**Proposed 6:**
1. **Bare Board** (setter-flip logic, solver engine). It beat Queens that Spell and Contain the Spread for the logic slot. Queens that Spell has no risk choice yet (10e), and Contain the Spread's difference from enclose.horse is thin. *Main risk:* the 30-second onboarding (2c).
2. **Rule Probe** (induction, rule-predicate generator). It beat Dutch Clock for the "pure reasoning, no trivia" slot, because Dutch Clock has a known dominant strategy (3e). *Main risk:* authoring 365 rules (4h).
3. **Plant the Decoy** (player-as-setter word game, crowd-scored). It beat Lock-in Mini for the word slot: Lock-in Mini needs human clue writing close to the 30-min line (11h). *Main risk:* the cold-start proxy (9f/9g).
4. **Hive Setter** (estimation over a word corpus, fully generated). It beat nothing directly; it is the only estimation-family survivor. *Main risk:* the abstract first screen (8c).
5. **Chart Ladder** (push-your-luck on music facts). It beat Forage for the push-your-luck slot, because it covers the music obsession and Forage sits closer to a shipped daily (Mineswifter). *Main risk:* chart-data terms (6k).
6. **Trade Court** (judgment on sports data). It beat Breakout Call for the sports slot. Breakout Call has the luck problem (12e) on top of the same data condition. *Main risk:* data-source terms (5k).

**Not proposed, still available to swap in:** Contain the Spread, Dutch Clock, Forage, Queens that Spell, Lock-in Mini, Breakout Call.

**Spot-checks for the humans before approving:**
- The `[from memory]` claims: Mastermind/Wordle family, cryptoquotes, Lights Out, polyomino dailies, six-degrees games, emoji rebus, fill-in puzzles, year-guess dailies, fantasy sleeper pick'em, and casino "Mines".
- Whether verb/sonnet should be re-run before cards are written. The verb pass has only opus's view.

**Run stops here.** Waiting for a human to approve, swap or cut the 6, recorded under `## Human gate decision` with names and date. Stages 3–5 have not started.

## Human gate decision

Date: 2026-11-20 · Decided by: Avery (in the Claude Code session)

**Approved for Stage 3 (2):**
1. **Contain the Spread**: swapped in. It wasn't among the model's proposed 6.
2. **Rule Probe**: from the proposed 6.

**Cut at the gate:** the other 5 proposed finalists (Bare Board, Trade Court, Chart Ladder, Hive Setter, Plant the Decoy) and the other 5 survivors (Dutch Clock, Forage, Queens that Spell, Lock-in Mini, Breakout Call).

**Carry into Stage 3 (conditionals from the audit):**
- **Contain the Spread:** the card must state its difference from enclose.horse. The spread moves while you build, so if walls end up pre-placed it's enclose.horse and should be cut.
- **Rule Probe:** (c) day 1 needs a rule visible within 2–3 probes. (h) the card's content plan needs 365 coded rules a year at ≤30 min of human time each.

The approved list is 2, not 6, so Stage 3 writes 2 cards.

## Stages 3–5

Stages 3–5 are in [prompt-response-2-cards.md](prompt-response-2-cards.md): the 2 draft cards, the Stage 4 narration for each (day-1 player, day-30 regular, competitive optimiser), the revised cards, and the Stage 5 summary. They were moved out of this file to keep it under the ~300-line limit (CLAUDE.md). The revised cards and summary alone are in [prompt-response-2-finalists.md](prompt-response-2-finalists.md). The Status line at the top of this file predates Stages 3–5. Stage 5 is now done, and the run is waiting for the humans' gut ranking and their pick for the first paper test.
