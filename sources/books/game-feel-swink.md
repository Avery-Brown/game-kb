---
title: "Game Feel: A Game Designer's Guide to Virtual Sensation"
author: Steve Swink
type: book
url: http://www.game-feel.com/
access: partial
tags: [game-feel, polish, juice, feedback, responsiveness, haptics, reveal-design]
added: 2026-11-20
notes: Read from Avery's copy (2009 edition). Read in full ch. 1 (definition), ch. 2 (perception timings), ch. 17 (principles); ch. 9 (polish) in part. Skipped the input/response/context metrics chapters (aimed at real-time action control) and the game case studies. Notes paraphrased, short quotes only.
---

## TL;DR
- Swink defines game feel as **real-time control** of objects in a **simulated space**, with interactions **emphasized by polish**. Turn-based and menu games (like a daily puzzle) sit outside "true" game feel. Responsiveness and polish still shape how they feel, though: Civ 4 is his example.
- **Responsiveness has a hard number:** a response has to *start* within roughly **70–100 ms** to feel instant. The full animation can take much longer, as long as something visible happens right away.
- **Polish changes perception without changing the rules.** In the student game De Blob, adding a squash effect alone made the ball feel like paint instead of stone. "As far as the player is concerned, the perception is the reality."

## Key ideas
- **Human timing (ch. 2):** perceiving takes about 100 ms (range 50–200), deciding about 70 ms, and acting about 70 ms, so one full correction cycle is about 240 ms. Feedback slower than about 100 ms feels sluggish.
- **Types of polish (ch. 9):** animation, visual effects, sound, cinematic effects (camera shake), tactile effects (rumble/haptics). Polish is judged in fuzzy everyday words ("springy", "crunchy", "heavy"). Effects that clash undercut each other, like a giant that sounds huge but animates light.
- **Principles of game feel (ch. 17):**
  1. **Predictable results:** the same input should always give the same response, so it can be learned. Three pitfalls make results feel random:
     - *control ambiguity*: two inputs that overlap
     - *state overwhelm*: too many modes the player can't see
     - *poor staging*: the result is too fast or buried to notice
  2. **Instantaneous response:** an obvious reaction within about 100 ms, even if the full effect then eases in slowly.
  3. **Easy but deep:** low floor, high ceiling. Two cheap ways to add depth:
     - *time the task*, so there's always a better time to chase
     - add *competition or leaderboards*, which make the skill ceiling effectively infinite
  4. **Novelty:** small variation keeps repeated actions fresh. Identical canned animations wear thin.
  5. **Appealing response:** the interaction should be fun to fiddle with even with no goal. **Put effort into failure states**, since players spend most of their time there. A fun failure reduces frustration and pulls in people who are watching.
  6. **Organic motion:** curved, eased motion looks better than straight, linear motion.
  7. **Harmony:** visuals, sound, motion and rules should share one consistent level of abstraction. Iconic or cartoony styles make harmony far easier than realistic ones.
- **Ownership:** mastery leads to self-expression, then pride, then a desire to share. Anything a player creates (replays, results) becomes something they value.
- Swink also warns that players who don't feel successful and oriented within the first couple of minutes are lost.

## How this applies to our daily game
- **The reveal is our "game feel" moment.** Stage it as one idea at a time: reveal each answer or slot in sequence, never all at once.
- **Make wrong answers fun to see.** In Dead Center or Blind Six, being "off by 7" should be funny or satisfying to watch (a playful animation, a sound), not a dull red X. Players see their misses more often than their perfect scores.
- **Every tap acknowledged within 100 ms:** a button press, a haptic tick, a highlight. Then animate the slower reveal on top.
- **Avoid input ambiguity.** For Blind Six's slot placement, use one clear gesture: tap a slot, not tap-or-drag. Keep one mode per screen.
- **Depth for free:** show solve time (optional), add a friend leaderboard, and post percentiles.
- **Pick one art abstraction and stick to it.** Farout's submarine theme is a good example of a single consistent identity. Iconic beats realistic.
- **Use haptics and sound carefully:** haptic on lock-in and reveal; sound off by default but well designed (see topics/onboarding-and-mobile-ux.md).
- **Ownership:** the share card is the player's own creation, so make it look good. Pride drives sharing.
- **Small variety:** vary reveal animations and messages slightly ("Dead center!" vs "Bullseye!") so they don't get stale.

## Disagreements / caveats
- Most of the book (input, response and context metrics, the Raptor Safari case study) is about continuous real-time control, which applies only indirectly to a tap-based daily game.
- The 2009 examples (Halo, Mario 64, Tony Hawk) are console-focused.

## Our notes
