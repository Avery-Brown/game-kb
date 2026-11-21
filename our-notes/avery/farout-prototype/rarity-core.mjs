// Clean-room reimplementation of the Far Out v1.3 round rules, written from
// observed behavior (see sources/apps/farout-teardown-2026-11-20.md).
// No decompiled code copied. Prompts below are made up.

const LEADING = ["the ", "a ", "an "];
const STOP = new Set(["the", "of", "and", "a", "an", "de", "la", "le", "el", "del", "da", "di", "von", "van"]);

export function normalize(s) {
  let t = s.normalize("NFKD").replace(/[̀-ͯ]/g, "") // strip accents
    .toLowerCase().replace(/&/g, " and ").replace(/[^a-z0-9 ]+/g, " ")
    .replace(/\s+/g, " ").trim();
  for (const p of LEADING) if (t.startsWith(p)) t = t.slice(p.length);
  if (t.replace(/ /g, "").length > 4 && t.endsWith("s") && !t.endsWith("ss")) t = t.slice(0, -1);
  return t;
}

function lev(a, b) {
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++)
    for (let j = 1; j <= b.length; j++)
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}

// Typo budget scales with length: <5 letters exact, 5-8 one edit, 9+ two edits.
const typoBudget = (n) => (n >= 9 ? 2 : n >= 5 ? 1 : 0);

export function judge(input, prompt) {
  const q = normalize(input);
  if (!q) return { kind: "empty" };
  const blocked = prompt.blocklist.find((b) => normalize(b.text) === q);
  if (blocked) return { kind: "blocked", reason: blocked.reason };
  for (const a of prompt.answers)
    for (const form of [a.canonical, ...(a.aliases ?? [])])
      if (normalize(form) === q) return { kind: "accepted", answer: a, corrected: normalize(a.canonical) !== q };
  const budget = typoBudget(q.replace(/ /g, "").length);
  if (budget > 0) {
    let best = null, bestD = Infinity;
    for (const a of prompt.answers)
      for (const form of [a.canonical, ...(a.aliases ?? [])]) {
        const f = normalize(form);
        if (f.split(" ").length !== q.split(" ").length) continue;
        const d = lev(q, f);
        if (d <= budget && d < bestD) { best = a; bestD = d; }
      }
    if (best) return { kind: "accepted", answer: best, corrected: true };
  }
  // Partial: a single distinctive word (4+ letters, not a stopword) that
  // uniquely identifies one answer, e.g. "hanks" -> "Tom Hanks".
  const words = q.split(" ").filter((w) => !STOP.has(w) && w.length >= 4);
  if (words.length) {
    const hits = prompt.answers.filter((a) => words.every((w) => normalize(a.canonical).split(" ").includes(w)));
    if (hits.length === 1) return { kind: "accepted", answer: hits[0], corrected: true };
    if (hits.length > 1) return { kind: "ambiguous", count: hits.length };
  }
  return { kind: "not_in_set" };
}

export const TIERS = [ // [name, minShare, points, emoji]
  ["Surface", 0.12, 10, "🟨"], ["Twilight", 0.03, 25, "🟦"],
  ["Midnight", 0.007, 50, "🟪"], ["Abyss", 0.0015, 75, "⬛"], ["Far Out", 0, 100, "✨"],
];

// Bayesian blend: the bundled prior is worth 300 pseudo-votes against live counts.
export function estimatedShare(prior, count = 0, total = 0, priorWeight = 300) {
  const p = Math.min(1, Math.max(0, prior));
  return total + priorWeight > 0 ? (priorWeight * p + Math.min(count, total)) / (total + priorWeight) : p;
}

export function tierFor(share) {
  return TIERS.find(([, min]) => share >= min);
}

export function shareCard(day, rounds) {
  const pts = rounds.reduce((s, r) => s + (r.points ?? 0), 0);
  const row = rounds.map((r) => r.tier?.[3] ?? "▫️").join("");
  const rarest = Math.min(...rounds.filter((r) => r.share != null).map((r) => r.share));
  const lines = [`Game #${day} · ${pts} pts`, row];
  if (rarest <= 1 / 3) {
    if (rarest === 0) lines.push("Rarest answer: fewer than 1 in 1,000 players");
    else {
      const inv = 1 / rarest, step = inv < 20 ? 1 : inv < 100 ? 5 : inv < 1000 ? 50 : 500;
      lines.push(`Rarest answer: 1 in ${(Math.round(inv / step) * step).toLocaleString("en-US")} players`);
    }
  }
  return lines.join("\n");
}
