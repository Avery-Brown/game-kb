// Finds starting examples + 5 test strips for a target rule and a target "fewest probes".
// Usage: node gen.js <ruleId> <targetFewest> [seed]
const E = require("./engine.js");
const R = E.buildRules(), S = E.sampleStrips(3000, 7), Q = E.sampleStrips(700, 3);
const [ruleId, target, seed] = [process.argv[2], Number(process.argv[3]), Number(process.argv[4] || 1)];
const rule = R.find(r => r.id === ruleId); if (!rule) throw new Error("no rule " + ruleId);
const r = E.rng(seed);
const MIN = Number(process.env.MINLEN || 1);
const randStrip = () => Array.from({ length: MIN + ((r() * (4 - MIN)) | 0) }, () => (r() * 18) | 0);
const fmt = s => "[" + s.map(E.describe).join(", ") + "]";
let found = null;
for (let n = 0; n < 6000 && !found; n++) {
  const yes = [], no = [];
  while (yes.length < 2 || no.length < 2) { const s = randStrip(); const v = rule.f(s); if (v && yes.length < 2) yes.push(s); else if (!v && no.length < 2) no.push(s); }
  const ex = [...yes.map(strip => ({ strip, yes: true })), ...no.map(strip => ({ strip, yes: false }))];
  const V = E.rivals(R, ex, S);
  if (V.length < 2 || V.length > 12) continue;
  const f = E.fewestProbes(V, Q, target + 1);
  if (f === target) found = { ex, V, f };
}
if (!found) { console.log("none found"); process.exit(1); }
// 5 test strips: greedy cover of the rivals (each must be told apart from the real rule), varied glyphs, then random fill.
const others = found.V.filter(v => v.id !== rule.id);
const tests = [], covered = new Set();
const used = new Set();
const cand = Q.filter(s => s.length <= 3 && s.length >= MIN);
while (covered.size < others.length && tests.length < 3) {
  let best = null, bv = -1;
  for (const s of cand) {
    const gain = others.filter(o => !covered.has(o.id) && o.f(s) !== rule.f(s)).length;
    const overlap = s.filter(g => used.has(g)).length;
    const v = gain * 10 - overlap * 3 - s.length;
    if (gain > 0 && v > bv) { bv = v; best = s; }
  }
  if (!best) break;
  tests.push(best); best.forEach(g => used.add(g));
  for (const o of others) if (o.f(best) !== rule.f(best)) covered.add(o.id);
}
for (let k = 0; tests.length < 5 && k < 5000; k++) {
  const s = randStrip(); if (s.some(g => used.has(g)) && k < 4000) continue;
  const yesN = tests.filter(t => rule.f(t)).length + (rule.f(s) ? 1 : 0);
  const left = 5 - tests.length - 1;
  if (yesN > 3 || yesN + left < 2) continue;
  tests.push(s); s.forEach(g => used.add(g));
}
console.log(JSON.stringify({ rule: rule.id, text: rule.text, fewest: found.f, rivals: found.V.map(v => v.text),
  examples: found.ex.map(e => ({ yes: e.yes, strip: e.strip })), tests: tests.map(t => ({ yes: rule.f(t), strip: t })),
  testsSeparateAll: covered.size === others.length, testYes: tests.filter(t=>rule.f(t)).length }));
for (const e of found.ex) console.error((e.yes ? "YES " : "NO  ") + fmt(e.strip));
for (const t of tests) console.error("test " + (rule.f(t) ? "YES " : "NO  ") + fmt(t));
