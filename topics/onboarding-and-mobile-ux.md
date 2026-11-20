# Onboarding and mobile UX

**Bottom line:** launch on the web first (a link that opens straight into the game). New players should get it in 30 seconds with no tutorial. Add a native app once retention proves the game works or clones appear in the app stores.

## Platform choice
| Option | Pros | Cons | When |
| --- | --- | --- | --- |
| Mobile-first website | One link, no install, instant updates, no store fee | No push notifications without install, no store discovery | Prototype through ~10K players |
| Installable web app (PWA) | Home-screen icon; iOS 16.4+ push | iOS push only after the player adds it to the home screen, which few do; plain notifications on iOS | Once there are daily regulars |
| Native app or Capacitor wrapper | Store discovery, reliable push, In-App Purchases | 15–30% store fee, app review | When clones appear in stores or push becomes key |

Sources: [MagicBell](https://www.magicbell.com/blog/pwa-vs-native-app-when-to-build-installable-progressive-web-app), [MobiLoud](https://www.mobiloud.com/blog/pwa-push-notifications) (vendor blogs). Our stack (Next.js on Vercel) already suits this.

## Onboarding
- Teach through the first puzzle, which should be impossible to fail. Show, don't tell.
- Lens of the Toy: the core interaction should be fun even without a score. → [art-of-game-design-schell](../sources/books/art-of-game-design-schell.md)
- Plan the interest curve: hook (today's prompt) → tension (timer or guesses) → climax (reveal) → release (share).

## Mobile checklist
- Portrait, one-handed, controls in the bottom third (thumb zone).
- Tap targets 44pt+. The keyboard never covers the input or timer.
- Sound off by default, haptics on.
- Don't rely on color alone (Wordle added a high-contrast mode); readable type; a reduced-motion setting.
- Loads in under 2s on cellular.
- At most one opt-in daily reminder, sent around the time each player usually plays.

## Game feel
- The reveal is our "feel" moment: animate the tier landing, add haptics, build a little anticipation. → [game-feel-swink](../sources/books/game-feel-swink.md)
- Instant feedback on every tap. No lag after submitting.
