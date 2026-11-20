---
title: "Far Out (Krillion-style trivia) v1.3: static teardown of the Android app"
author: Codestellar (app); teardown by Claude with REA 6.10.1 + JADX
type: app-teardown
url: https://play.google.com/store/apps/details?id=com.codestellar.farout
access: full (static decompile of the shipped APK; app never run, servers never contacted)
tags: [rarity-scoring, answer-validation, share-card, streaks, monetization, content-pipeline, theme, competitor]
added: 2026-11-20
sources_read:
  - Far Out 1.3 (versionCode 10301502) XAPK from APKPure; base APK sha256 845816ba…c8d0
  - Full technical notes, evidence and clean-room prototype: ~/re/farout/ (REPORT.md, evidence/, prototype/)
---

## TL;DR
- **Rarity isn't live.** Every accepted answer ships with a `priorShare` (an estimated % of players who'd say it). The app's own help text says rarity "uses popularity estimates supplied with each question, not live player counts". The code can blend in crowd counts, but that data source is an empty stub in 1.3.
- **The format is exactly Krillion's:** 7 prompts, 30 s each, 5 rarity tiers worth **10 / 25 / 50 / 75 / 100** (max 700). Krillion uses 10/30/60/85/100 with 25 s (topics/scoring-and-game-theory.md).
- **The whole question bank ships inside the app** as one encrypted file (11.7 MB, AES-GCM + deflate). Updates come from a static JSON index on Firebase Hosting. There's no game backend: one shared daily set, keyed to the **America/New_York** date.
- **Money:** a free daily game plus "Plus" (RevenueCat subscription) for 10 genres, a 60-day archive, practice, a second theme ("Deep Space"), streak restore, and no ads. AdMob runs for free players.

## Core loop (from the code)
- **Round clock:** 30 s per prompt. A 3-2-1 countdown before prompt 1 (2-1 later). A wrong answer gives back **2 s, up to twice per round** ("rejectionFreezeSeconds"). After 0:00 there's a **3 s grace** in which an answer that's already typed can still be sent. Timeout = 0 pts, shown as ▫️.
- **Wrong answers don't end the round.** Rejections are labelled `blocked` (a specific "nice try" answer with a reason, e.g. naming the category itself), `not_in_set`, or `ambiguous` (matches several answers), and you keep typing.
- **"via_suggestion"** is logged per round, so there's some type-ahead / suggestion UI.

## Answer matching (worth copying)
1. Normalize: strip accents, lowercase, `&` → "and", drop a leading *the/a/an*, and drop a trailing **-s** if the word is longer than 4 letters and doesn't end in -ss.
2. Blocklist check first (it returns the reason text).
3. Exact match against the canonical answer or an alias. A match through an alias is flagged `corrected`.
4. **Typo budget by length:** under 5 letters must be exact, 5–8 letters allow 1 edit, 9+ allow 2. The word count must also match.
5. **Partial / distinctive-word match:** one 4+ letter word that isn't a stopword can match a longer answer ("Hanks" → Tom Hanks). If several answers match, the result is `ambiguous`. The stopword lists include geography filler ("lake, mount, river, island, national, fc, jr…") and Roman numerals.

## Rarity → tier → points
- `share = (300 × priorShare + count) / (total + 300)`. That's a Bayesian blend where the prior counts as **300 pseudo-players**. A share is flagged "estimated" while there are fewer than 500 real answers. In 1.3 `count` and `total` are always 0, so share = priorShare.
- Tiers: **Surface** ≥ 12% (10) · **Twilight** ≥ 3% (25) · **Midnight** ≥ 0.7% (50) · **Abyss** ≥ 0.15% (75) · **Far Out** < 0.15% (100).
- Accepted answers can be shown "most common first", with estimated shares. A results screen lists every accepted answer.

## Data model (field names recovered from the code)
- `ContentBundle{version, generatedAt, launchDate, prompts[], schedule[], promptsSha256, nonRepeatingFrom}`
- `Prompt{id, text, rule, category, difficulty, answers[], blocklist[], practiceOnly}`
- `Answer{canonical, aliases[], priorShare, …}` · `BlockedAnswer{text, reason}`
- `RoundRecord{promptId, typed, canonical, tier, points, share, …}` · `DayRecord{day, dayNumber, rounds, …}`
- `StreakState{current, best, lastPlayedDay, freezes, lost, lastRestoreDay}`
- `RoundClockConfig{roundSeconds=30, rejectionFreezeSeconds=2, graceSeconds=3}`

## Theme and feel
- **One number, two skins.** Points become distance on a journey. "Launch" (space) has milestones at the ISS 400 km, GPS 20,200 km, geostationary orbit, halfway to the Moon, and the Moon, where **700 pts = the Moon**. "Descent" (ocean) runs from the scuba limit and the Titanic down to the Challenger Deep, where 700 = the Challenger Deep. The tier names also follow the ocean depth zones.
- Copy for each skin is a single "Voice" object (title, tagline, start button, miss line, "farther/deeper than your average", "your farthest yet"), so the theme is just data.
- There's a logbook with a "taller = rarer" chart and comparisons with your own average and personal best (no global leaderboard).

## Share card (exact format)
```
Far Out #<day> · <pts> pts
🟨🟦🟪⬛✨▫️▫️        (one square per prompt; probably Surface→Far Out, ▫️ = miss)
Rarest answer: 1 in 1,500 players   (only if rarest ≤ 1/3; rounded to 1/5/50/500)
<store link>                         (a toggle in settings)
```
The share sheet's title is the distance, e.g. "… from Earth" or "… down".

## Retention and streaks
- The day rolls over at New York midnight. A streak survives a 1-day gap only if you have a **freeze**.
- **Streak restore (Plus):** a lost streak of 3+ days can be restored **once per calendar month**, within 2–7 days of losing it. Days you missed aren't added back. It's behind a remote-config flag (`streak_restore_enabled`).
- Notifications: one reminder around the time you usually play, plus an evening heads-up before a streak ends, and **never on a day you've already played**.
- Practice, archive and genre games all say they **don't touch the streak**. Archive days keep their original questions, and the daily game always uses fresh ones. If fewer than 7 fresh questions are left, it reuses some and tells you.

## Tech and SDKs (for reference)
Kotlin + Jetpack Compose, R8-obfuscated. Firebase (Analytics, Crashlytics, Remote Config, Hosting for content), RevenueCat, AdMob + UMP consent, Play Review, WorkManager reminders. Analytics events: `day_start`, `round_result` (tier, corrected, via_suggestion, rejections), `answer_rejected` (reason), `day_complete`, `share_tap`. It's the same app as on iOS (the share text includes the App Store link).

## Our notes
- **Cold start, solved cheaply:** the rarity estimates are made in advance and stored with each answer, and the 300-pseudo-vote blend is ready to switch to live counts later. That's the "seed tiers with an AI reference pool" idea from our-notes/ideas-2026-11-20.md, already shipping in a competitor. We can copy the *pattern* (prior + crowd blend), and it maps directly onto Call Your Shot and the Mid/Dead Center scoring.
- **The validation pipeline matches what we planned** in topics/scoring-and-game-theory.md, plus two details we hadn't thought of: (a) a **blocklist with a reason**, which turns a wrong answer into a joke, and (b) **typo tolerance that scales with length**. The rest of our pipeline idea (AI judge + caching rejected answers) is missing; they rely on a "Report a missing answer" button instead.
- **A wrong answer gives time back instead of costing time.** That's a gentle failure state (game-feel-swink.md: make failure fun).
- **Without a backend there's no social layer:** no friends, no live stats, no "you were 1 of 12". That's our opening (principle 18, show the crowd's data back to players).
- **Theming as data** (one Voice object per skin) is a cheap way to add variety (principle 7) and is a Plus feature.
- Clean-room JS of the matcher, tiers and share card: `~/re/farout/prototype/rarity-core.mjs` (`node check.mjs`). We built it from behavior and didn't copy their code or questions.
