---
title: "Game Feel: A Game Designer's Guide to Virtual Sensation"
author: Steve Swink
type: book
url: http://www.game-feel.com/
access: partial
tags: [game-feel, polish, juice, feedback, responsiveness, haptics, reveal-design]
added: 2026-11-20
notes: Read from Avery's copy (2009 edition). Read in full ch. 1 (definition), ch. 2 (perception timings), ch. 17 (principles); ch. 9 (polish) in part; ch. 4 (Canvas Curse) and ch. 16 (sound) spot-checked against the full text 2026-11-20 during verification. Metrics chapters (5–8, 10–15) and remaining case studies skipped — real-time action focus, verified as low-transfer. Verification 2026-11-20 corrected the ownership chain, the timing claims, and one invented illustration (see below). Notes paraphrased, short quotes only.
---

## TL;DR
- Swink defines game feel as **real-time control** of objects in a **simulated space**, with interactions **emphasized by polish**. Turn-based and menu games (like a daily puzzle) sit outside "true" game feel. Swink gives such games a named category — **"naked polish"** (polish only; his examples are Civ 4 and Bejeweled) — so a daily puzzle isn't feel-less, it's polish-only feel. That is the book's most direct classification of our genre. Responsiveness and polish still shape how they feel, though: Civ 4 is his example.
- **Responsiveness has hard numbers:** a delay longer than ~100 ms before the player perceives *any* result feels sluggish; an action can last 10 s and still feel responsive if some obvious result lands within 70–100 ms (ch. 17). Ch. 2's machine-side ladder: input-to-display ≤240 ms ceiling; ~50 ms feels instantaneous, >100 ms noticeable-but-ignorable, ~200 ms sluggish; continuity needs a consistent cycle of ≤100 ms.
- **Polish changes perception without changing the rules.** In the student game De Blob, adding a squash-shader alone (reported via a Joost van Dongen post quoted in ch. 1) made the ball feel like paint instead of stone, with no physics change. "As far as the player is concerned, the perception is the reality."

## Key ideas
- **Human timing (ch. 2):** perceiving takes about 100 ms (range 50–200), deciding about 70 ms (30–100), and acting about 70 ms (25–170), so one full correction cycle is about 240 ms. This is Card, Moran & Newell's Model Human Processor (ch. 2). Fitts's Law is in the same chapter: target size and distance predict acquisition time — support for big, edge-anchored tap targets. Feedback slower than about 100 ms feels sluggish.
- **Types of polish (ch. 9):** animation, visual effects, sound, cinematic effects (camera shake), tactile effects (rumble/haptics). Polish is judged in fuzzy everyday words ("springy", "crunchy", "heavy"). Effects that clash undercut each other (Swink's own harmony examples are about a car that must look, sound, and move like a car — an earlier "giant" illustration in this file was ours, not his, and has been removed).
- **Principles of game feel (ch. 17):**
  1. **Predictable results:** the same input should always give the same response, so it can be learned. Three pitfalls make results feel random:
     - *control ambiguity*: two inputs that overlap
     - *state overwhelm*: too many modes the player can't see
     - *poor staging*: the result is too fast or buried to notice
  2. **Instantaneous response:** an obvious reaction within about 100 ms, even if the full effect then eases in slowly.
  3. **Easy but deep:** low floor, high ceiling. Two cheap ways to add depth:
     - *time the task*, so there's always a better time to chase
     - add *competition or leaderboards*, which make the skill ceiling effectively infinite
  4. **Novelty:** subtle variation *in response* — systems sensitive enough that no two inputs are quite identical; his remedies are new content, new mechanics, and physics sensitivity, not cosmetic variation.
  5. **Appealing response:** the interaction should be fun to fiddle with even with no goal. **Put effort into failure states**, since players spend most of their time there. A fun failure reduces frustration and pulls in people who are watching.
  6. **Organic motion:** curved, eased motion looks better than straight, linear motion.
  7. **Harmony:** visuals, sound, motion and rules should share one consistent level of abstraction. Iconic or cartoony styles make harmony far easier than realistic ones.
- **Ownership (ch. 17, corrected 2026-11-20):** mastery → a sensitive mechanic enables *improvisation* → self-expression → **ownership**; only then do artifacts (replays) become valued, producing identification, pride, and a desire to share. Note his artifacts are expressive performance replays (e.g. Tony Hawk "lines" uploaded as video) — a static results grid is our extrapolation, not his example.
- Swink also warns that players who don't feel successful and oriented within the first couple of minutes are lost.

## How this applies to our daily game
- **The reveal is our "game feel" moment.** Stage it as one idea at a time: reveal each answer or slot in sequence, never all at once.
- **Make wrong answers fun to see.** In a guessing game, being "off by 7" should be funny or satisfying to watch (a playful animation, a sound), not a dull red X. Players see their misses more often than their perfect scores.
- **Every tap acknowledged within 100 ms:** a button press, a haptic tick, a highlight. Then animate the slower reveal on top.
- **Avoid input ambiguity.** For slot placement, use one clear gesture: tap a slot, not tap-or-drag. Keep one mode per screen.
- **Depth for free:** show solve time (optional), add a friend leaderboard, and post percentiles.
- **Pick one art abstraction and stick to it.** Farout's submarine theme is a good example of a single consistent identity. Iconic beats realistic.
- **Use haptics and sound carefully:** haptic on lock-in and reveal; sound off by default but well designed (see topics/onboarding-and-mobile-ux.md).
- **Ownership:** the share card is the player's own creation, so make it look good. Pride drives sharing.
- **Small variety:** vary reveal animations and messages slightly ("Dead center!" vs "Bullseye!") so they don't get stale.

- **Ch. 4, Kirby: Canvas Curse** (spot-checked 2026-11-20): Swink analyses a pure tap mechanic — "one tap equals one input," no correction cycle, yet instantaneous response is what makes it feel good. The closest thing in the book to our input model.
- **Tiered feedback sounds (ch. 16, Raptor Safari):** collision sounds in intensity tiers, each tier drawn randomly from a variant pool to avoid ear fatigue. Transfers directly: graded near/miss/perfect feedback sounds, never one canned clip.
- **Extrapolation labels:** percentiles appear nowhere in the book (leaderboards do); "sound off by default" and haptic-on-lock-in are our UX choices, not Swink guidance.

## Disagreements / caveats
- Most of the book (input, response and context metrics, the Raptor Safari case study) is about continuous real-time control, which applies only indirectly to a tap-based daily game.
- The 2009 examples (Halo, Mario 64, Tony Hawk) are console-focused.

## Our notes
