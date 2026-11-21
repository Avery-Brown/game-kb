# Licensing and legal

*General information for planning, not legal advice. Get a lawyer before a commercial launch, any use of audio, or any name you intend to keep.*

**Bottom line:** raw facts — a player's season points total, a song's chart peak — are not copyrightable in the US, and US case law is unusually friendly to a stats game using player names with public statistics. The real risks are elsewhere: the *terms of the site you took the data from*, league trademarks and logos, UK/EU database rights on Premier League data, and music audio — a short clip needs two negotiated licences and there is no "few seconds is fine" rule. Game mechanics themselves are not copyrightable; their expression is.

## Sports statistics: facts vs expression

- Copyright protects original expression, not facts, ideas, or systems ([US Copyright Office FAQ](https://www.copyright.gov/help/faq/faq-protect.html)). Under *Feist v. Rural Telephone* (1991), sweat-of-the-brow earns nothing; only a creative selection/arrangement gets a thin copyright.
- *NBA v. Motorola*, 105 F.3d 841 (2d Cir. 1997): the games themselves are not copyrightable works; the *broadcast* is, but Motorola/STATS — who gathered scores independently from broadcasts — reproduced only facts, and the NBA's "hot news" misappropriation claim failed on these facts ([opinion](https://law.justia.com/cases/federal/appellate-courts/F3/105/841/598844/)). Caveat: the court left a narrow hot-news exception alive, and the case was about live scores, not bulk historical databases.
- A compilation can still be protected in its selection/arrangement, and a data provider's *own* advanced metrics, write-ups, and presentation are expression — don't copy those verbatim.

## Player names and the right of publicity

- *C.B.C. Distribution v. MLB Advanced Media*, 505 F.3d 818 (8th Cir. 2007) is the controlling-friendly precedent: a paid fantasy operator used MLB player names + public statistics without a licence. The court found the elements of a Missouri right-of-publicity claim *were* met, but held the First Amendment right to use publicly available information outweighed it ([opinion](https://law.justia.com/cases/federal/appellate-courts/ca8/06-3358/063357p-2011-02-25.html)). The Supreme Court declined review in 2008 — that is not a nationwide ruling on the merits, and publicity law is state-by-state, so treat this as "strong support, not a guarantee."
- What CBC does *not* cover: player photos, likenesses, autographs, or using a player to imply endorsement in advertising. A text-only stats game is the low-risk shape; photos and "presented by [player]" marketing are a different risk class.
- League and team names, logos, and uniforms are trademarks. Naming a stat ("NBA points") to describe a fact is nominative use; using league logos or branding the game as official is not. No logos, no "official," no league name in the game's own title without a licence.

## Getting the data is the actual gate

| Source | Practical position |
| --- | --- |
| Sports Reference (Basketball-/Pro-Football-/Baseball-Reference) | Its data-use page concedes facts aren't copyrightable and welcomes sharing individual pages, but its terms bar automated scraping without permission and bar building a database/service that competes with or substitutes for it. Bulk-scraping it to power our game is exactly the barred use — ask, license a data pull, or use another source. |
| stats.nba.com endpoints | Undocumented/internal endpoints, not a licensed public API. Fine for prototyping; no commercial rights, no stability. Do not ship on it. |
| Official feeds (Sportradar, Genius Sports) | Leagues license "official data" exclusively through these distributors — priced for sportsbooks/media, likely overkill at our scale. This is the legitimate commercial route. |
| Premier League / EPL | Extra caution: Football DataCo licenses Premier League/EFL fixture lists and statistics, and UK/EU law has database rights the US lacks. US "facts are free" reasoning does not travel. |

Rule of thumb: the *fact* is free, the *feed* is a contract. Verify each source's terms before building on it, and keep a record of where every dataset came from.

## Music: three very different risk tiers

| Use | Risk |
| --- | --- |
| Song titles, artist names, release years, chart positions | Low. Titles and names are not copyrightable; chart positions are facts. But "Billboard" and "Hot 100" are trademarks — describe a peak factually, don't brand the game with them. Billboard/Luminate sell chart data as a licensed product; whether bulk-reproducing whole charts is permissible is **uncertain** — no authoritative source we found grants it, so take individual facts, not wholesale chart copies. |
| Lyrics | High. Lyrics are protected composition text. A lyric line as a clue is copying expression; only very short fragments with a real fair-use argument are even arguable, and fair use is a defence, not a permission. Avoid as a core mechanic. |
| Audio clips | Highest — do not ship unlicensed. Every recording carries two copyrights: the composition (publisher) and the master recording (label). Using a clip in a game needs both a sync licence and a master-use licence, each separately negotiated, with no compulsory licence and no minimum-length exemption — "only 3 seconds" is not a rule. Credit does not substitute. Covers/MIDI re-creations still need the composition licence. |

A text-only music game (titles, artists, chart facts) is viable. An audio-clip music game is a licensing project first and a game project second.

## Our own mechanics and name

- Mechanics: copyright does not protect a game's idea, rules, or system — only its expression (art, text, code, specific look-and-feel). *Tetris Holding v. Xio* (D.N.J. 2012) shows the line: a clone copying Tetris's expressive elements lost, despite mechanics being free to copy. So: we may borrow a scoring idea; we may not copy a game's art, wording, or trade dress — and others may legally clone our mechanic.
- Name-clearance checklist (do all, in this order, before announcing):
  1. USPTO Trademark Search (tmsearch.uspto.gov — it replaced TESS in Nov 2023): exact name, sound-alikes, variant spellings, in Classes 9 (software), 41 (entertainment/games), 42 (SaaS). "Live" marks in related services are the blockers.
  2. Common-law search: web search the name + "game," plus state trademark registries — unregistered users still have rights where they operate.
  3. App Store + Google Play search for identical/similar game names.
  4. Domain (.com first, then .gg/.io/play- variants) and social handles.
  5. Write down what you searched, the date, and what you found. A dead registration does not automatically mean a name is free.
  6. If the name survives and you invest in it, a professional clearance search / attorney opinion (~hundreds of dollars) is the cheap stage to buy certainty.

## What this means for our concepts

- **Sports-stats game (Draft 3 shape):** proceed — text-only, historical facts, player names with stats, no logos/photos/endorsement framing. Remaining work is sourcing data on terms that allow it, and an extra check before using EPL data.
- **Music game:** proceed only in its text form (titles/artists/chart facts). Any version whose fun depends on hearing the song is blocked until sync + master licences are budgeted and negotiated.
