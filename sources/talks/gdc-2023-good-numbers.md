---
title: "\"Good Numbers\" in Game Design"
author: Alexander King
type: talk
url: https://www.gdcvault.com/play/1029146/-Good-Numbers-in-Game
access: partial
tags: [tuning, scoring, numbers, balance]
added: 2026-11-20
notes: Talk itself still unwatched (slides behind GDC Vault). Upgraded from stub 2026-11-20: King states on his talks page that the talk is a "live version" of his "Good Numbers" articles; Parts 1–2 of those articles were read in full, Part 3 partially (search extract). Basis is the articles, not the talk.
---

## TL;DR
- "Good" numbers are: **appropriate for context** (numbers shape the intended experience; you own the choice), **aesthetically chosen** (a starting HP of 912 is "appalling" — it signals an unexamined function output), and **easy to produce** (a reusable spreadsheet toolkit, not reinvented arithmetic).
- The real question is not "what numbers?" but "what *functions* produce good ascending progressions?" Each family has a distinct feel.

## Key ideas — progression families
- **Linear** — constant difference, rapidly shrinking proportional difference (1→2 is +100%, 9→10 is +11%). Flat, doesn't scale; good baseline. "Any numbers higher than 1,2,3 ought to justify themselves."
- **Polynomial** (x² etc.) — differences grow but proportionally fall off; an intrinsic negative-feedback loop. Examples: WoW XP ≈ 40x² + 360x; Elden Ring talismans 13%/17%/20%.
- **Exponential** — constant proportion; the next term can exceed the sum of all previous terms (2ˣ). Powerful, explodes fast.
- **Roots / logarithms** — the inverses: diminishing returns, never fully flattening. Good for benefits (vs. costs) so output can't break the game.
- **Figurate/triangular** — 1, 3, 6, 10, 15; board-game favourite, manually calculable.
- Friedemann Friese's point, quoted approvingly: a die's 1–6 is problematic because a 2 is *twice* a 1 but a 5 is basically a 6 — proportional falloff is the hidden property.
- Part 3 (partially verified): round for display only, keep raw values in calculations; consistent decimal places; unnecessary precision "looks busy and ugly."

## How this applies to our daily game
- Correction to our earlier framing: the talk is *not* mainly about scoring tiers that "feel good." It's about choosing *progressions* for prototyping — XP curves, prices, tier breakpoints.
- Applied to us: Krillion's 10/30/60/85/100 is a linear-ish set with growing gaps; King's framework asks which progression family it belongs to and whether the proportional gaps (×3, ×2, ×1.4, ×1.2) are intentional. Use that question on any tier set we design.

## Sources read
- GDC Vault session page (overview only): https://gdcvault.com/play/1029146/-Good-Numbers-in-Game
- King's talks page: https://www.literallyaking.com/talks
- "Good Numbers" Part 1 (full): https://www.literallyaking.com/blog/good-numbers-part1
- Part 2, "More Numbers" (full): https://www.literallyaking.com/blog/good-numbers-part2
- Part 3, "Good Rounding" (partial, search extract)

## Our notes
