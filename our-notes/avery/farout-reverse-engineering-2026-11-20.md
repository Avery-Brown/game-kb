# Far Out 1.3 reverse engineering (technical notes)

*Avery, 2026-11-20. The design findings (rules, scoring, share card, streaks, money) are in [sources/apps/farout-teardown-2026-11-20.md](../../sources/apps/farout-teardown-2026-11-20.md). This note covers the technical side: how it was done, where each rule lives in the app, and the rebuilt prototype. The raw workspace (APK, decompile, evidence dumps) stays local in `~/re/farout/` and isn't in this repo.*

## Method
- Static only. The APK was never installed or run, and nothing was sent to their servers.
- Far Out 1.3 (`com.codestellar.farout`, versionCode 10301502), XAPK from APKPure.
- Tools: `rea-agents@6.10.1` (`inspect-android-package`, `search-android-classes`) with the JADX headless provider 0.7.1 on JDK 21, then a full jadx decompile and a DEX string dump. 141 methods failed to decompile; none were in the core paths below.

## Package
- XAPK = base APK (23.7 MB) + splits `config.armeabi_v7a`, `config.en`, `config.mdpi`. No OBB.
- minSdk 26, targetSdk 36. 10,661 classes. The app's own code is the obfuscated package `j6` (~353 classes). Only `FarOutApplication`, `MainActivity` and `ReminderReceiver` keep their names.
- Kotlin + Jetpack Compose. No game engine. Native libs are AndroidX only.

## Where each rule lives
| Concern | Class | Notes |
| --- | --- | --- |
| Round/game engine | `j6/g5` | state machine, clock, submit, scoring, analytics |
| Answer matcher | `j6/l0` | normalize, fuzzy match, partial match, stopword sets |
| Tier enum | `j6/se` | Surface / Twilight / Midnight / Abyss / Far Out + tagline |
| Clock config | `j6/qc` | defaults 30 s round, 2 s rejection freeze, 3 s grace |
| Prompt / Answer / Bundle | `j6/da`, `j6/b0`, `j6/t2` | data model in the teardown |
| Content loader | `j6/a3` (opens `assets/content.bin`), `j6/k2` (decrypt), `j6/k3` (remote updates) | |
| Crowd counts | `j6/a4` → `j6/q3` | returns an empty map in 1.3 (stub) |
| Streaks | `j6/je`, `j6/ee`, `j6/me` | New York day keys, freezes, monthly restore |
| Share card | `j6/r7`, `j6/t9` case 16 | text + emoji row |
| Themes | `j6/mf`, `j6/lf` | ocean/space milestones + Voice copy |

## Content format (described, not decrypted)
- `assets/content.bin` (11.7 MB): magic `FOC1`, 12-byte nonce, AES-256-GCM ciphertext (128-bit tag), then raw DEFLATE, then a JSON `ContentBundle`.
- The key is embedded in the app. **It was deliberately not extracted and the question bank was not decrypted**, so there are no question counts or answer lists here.
- Updates come from a static index on Firebase Hosting (`far-out-game.web.app/content/v1/index.json`, not fetched), checked against `promptsSha256`.

## Network
Only Firebase, RevenueCat, AdMob/UMP, Play services, and the privacy/terms pages. There's no custom game API, so there's no backend to learn from.

## Prototype
[farout-prototype/](farout-prototype/) is a clean-room JS version of normalize → match → tier → points → share card. It was written from the observed rules, without copying their code or questions (the test prompt is made up).

```
node our-notes/avery/farout-prototype/check.mjs
```
prints, and passes:
```
Game #42 · 260 pts
🟨🟦🟪⬛✨▫️▫️
Rarest answer: 1 in 1,500 players
all checks passed
```
What it covers: `normalize()`, `judge()` (blocklist, exact/alias, length-scaled typo budget, distinctive-word partial match, ambiguous), `estimatedShare()` (300-pseudo-vote prior blend), `tierFor()`, `shareCard()`. It has no dependencies, so it can be dropped into a web prototype as-is.

## Open questions / limits
- The points → km/m distance curve wasn't traced. Only the endpoints are known (700 = the Moon / the Challenger Deep).
- Tier → emoji goes through a switch table (`zd`). The order Surface → Far Out = 🟨🟦🟪⬛✨ is inferred.
- Not traced: how `schedule[]` / `nonRepeatingFrom` pick each day's 7 prompts, and how freezes are earned.
- Static reading only, so runtime remote-config values (e.g. whether `streak_restore_enabled` is on) are unknown.
