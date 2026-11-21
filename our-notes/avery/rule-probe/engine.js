// Rule Probe: glyphs, the rule grammar, and the "fewest probes" solver.
// A glyph is an int 0..17: shape = g % 3, colour = floor(g / 3) % 3, fill = floor(g / 9).
// A strip is an array of 1-4 glyphs.

const SHAPES = ["circle", "triangle", "square"];
const COLOURS = ["red", "blue", "yellow"];
const FILLS = ["solid", "hollow"];
const ATTRS = [
  { key: "shape", vals: SHAPES, of: g => g % 3 },
  { key: "colour", vals: COLOURS, of: g => ((g / 3) | 0) % 3 },
  { key: "fill", vals: FILLS, of: g => (g / 9) | 0 },
];
const glyph = (shape, colour, fill) => SHAPES.indexOf(shape) + 3 * COLOURS.indexOf(colour) + 9 * FILLS.indexOf(fill);
const describe = g => `${FILLS[(g / 9) | 0]} ${COLOURS[((g / 3) | 0) % 3]} ${SHAPES[g % 3]}`;

// Every value as a test: {a: attr index, v: value index, word}
const VALUES = [];
ATTRS.forEach((A, a) => A.vals.forEach((w, v) => VALUES.push({ a, v, word: w })));
const is = (g, x) => ATTRS[x.a].of(g) === x.v;
const noun = x => x.a === 0 ? x.word : x.a === 1 ? `${x.word} glyph` : `${x.word} glyph`;
const plural = { circle: "circles", triangle: "triangles", square: "squares" };

// The rule grammar. Each rule: {id, text (plain words), f(strip) -> bool}
function buildRules() {
  const R = [];
  const add = (id, text, f) => R.push({ id, text, f });
  for (const x of VALUES) {
    add(`any:${x.word}`, `Has a ${noun(x)}`, s => s.some(g => is(g, x)));
    add(`all:${x.word}`, x.a === 0 ? `Only ${plural[x.word]}` : `Every glyph is ${x.word}`, s => s.every(g => is(g, x)));
    add(`none:${x.word}`, `No ${x.a === 0 ? plural[x.word] : x.word + " glyphs"}`, s => !s.some(g => is(g, x)));
    add(`first:${x.word}`, `The first glyph is ${x.a === 0 ? "a " + x.word : x.word}`, s => is(s[0], x));
    add(`last:${x.word}`, `The last glyph is ${x.a === 0 ? "a " + x.word : x.word}`, s => is(s[s.length - 1], x));
    for (const n of [1, 2]) add(`count:${x.word}=${n}`, `Exactly ${n === 1 ? "one" : "two"} ${x.a === 0 ? (n === 1 ? x.word : plural[x.word]) : x.word} ${x.a === 0 ? "" : n === 1 ? "glyph" : "glyphs"}`.replace(/\s+/g, " ").trim(), s => s.filter(g => is(g, x)).length === n);
  }
  // two-attribute "has a ..." (e.g. a hollow triangle, a red square)
  for (const x of VALUES) for (const y of VALUES) if (x.a < y.a) {
    const words = [x, y].sort((p, q) => [2, 1, 0].indexOf(p.a) - [2, 1, 0].indexOf(q.a)).map(z => z.word); // fill, colour, shape order
    add(`any:${x.word}&${y.word}`, `Has a ${words.join(" ")}${x.a !== 0 && y.a !== 0 ? " glyph" : ""}`, s => s.some(g => is(g, x) && is(g, y)));
  }
  for (const n of [1, 2, 3, 4]) add(`len=${n}`, `Exactly ${["", "one glyph", "two glyphs", "three glyphs", "four glyphs"][n]}`, s => s.length === n);
  for (const n of [2, 3]) add(`len>=${n}`, `At least ${n === 2 ? "two" : "three"} glyphs`, s => s.length >= n);
  ATTRS.forEach((A, a) => {
    add(`same:${A.key}`, `All glyphs share a ${A.key}`, s => s.every(g => A.of(g) === A.of(s[0])));
    add(`diff:${A.key}`, `No two glyphs share a ${A.key}`, s => new Set(s.map(A.of)).size === s.length);
    add(`ends:${A.key}`, `First and last share a ${A.key}`, s => A.of(s[0]) === A.of(s[s.length - 1]));
    add(`adj:${A.key}`, `Two neighbours share a ${A.key}`, s => s.some((g, i) => i > 0 && A.of(g) === A.of(s[i - 1])));
    A.vals.forEach((w1, v1) => A.vals.forEach((w2, v2) => { if (v1 !== v2)
      add(`more:${w1}>${w2}`, `More ${a === 0 ? plural[w1] : w1} than ${a === 0 ? plural[w2] : w2}`, s => s.filter(g => A.of(g) === v1).length > s.filter(g => A.of(g) === v2).length); }));
  });
  return R;
}

// Deterministic random strips for truth tables and probe candidates.
function rng(seed) { return () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 2 ** 32; }; }
function sampleStrips(n, seed) {
  const r = rng(seed), out = [];
  for (let g = 0; g < 18; g++) out.push([g]);
  for (let g = 0; g < 18; g++) for (let h = 0; h < 18; h++) out.push([g, h]);
  while (out.length < n) { const len = 3 + (r() < 0.5 ? 0 : 1); out.push(Array.from({ length: len }, () => (r() * 18) | 0)); }
  return out;
}

// Rules consistent with the examples, merged when they agree on every sample strip.
function rivals(rules, examples, sample) {
  const ok = rules.filter(R => examples.every(e => R.f(e.strip) === e.yes));
  const seen = new Map();
  for (const R of ok) { const key = sample.map(s => R.f(s) ? 1 : 0).join(""); if (!seen.has(key)) seen.set(key, R); }
  return [...seen.values()];
}

// Fewest probes that are always enough to pin the rule down (worst case), via iterative deepening.
function fewestProbes(V, queries, maxDepth = 6) {
  // Distinct ways a probe can split the rival set, as bitmasks (rival i says YES -> bit i).
  const masks = new Set();
  for (const q of queries) { let m = 0; V.forEach((R, i) => { if (R.f(q)) m |= 1 << i; }); masks.add(m); }
  const M = [...masks];
  const pop = m => { let c = 0; while (m) { m &= m - 1; c++; } return c; };
  const memo = new Map();
  function can(set, d) {
    const n = pop(set);
    if (n <= 1) return true;
    if (d === 0 || n > 2 ** d) return false;
    const key = set * 8 + d;
    if (memo.has(key)) return memo.get(key);
    let res = false;
    const seen = new Set();
    for (const m of M) {
      const y = set & m, no = set & ~m;
      if (!y || !no || seen.has(y)) continue; seen.add(y);
      if (Math.max(pop(y), pop(no)) > 2 ** (d - 1)) continue;
      if (can(y, d - 1) && can(no, d - 1)) { res = true; break; }
    }
    memo.set(key, res);
    return res;
  }
  const all = (1 << V.length) - 1;
  for (let d = 0; d <= maxDepth; d++) if (can(all, d)) return d;
  return Infinity;
}

if (typeof module !== "undefined") module.exports = { SHAPES, COLOURS, FILLS, ATTRS, glyph, describe, buildRules, sampleStrips, rivals, fewestProbes, rng };
