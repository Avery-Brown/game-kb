// Contain the Spread: rules engine + solver. Shared by the page and the Node board checker.
// Board text: '.' open, '#' rock, 'G' glow source, '*' lantern (open, can't be walled).
// A turn: place one wall on an open cell, then the glow takes every open 4-neighbour.
// The game ends when the glow has no open neighbour. Score = glow cells (+4 if it took the lantern).

const LANTERN_PENALTY = 4;

function parseBoard(text) {
  const rows = text.trim().split("\n").map(r => r.replace(/\s+/g, ""));
  const h = rows.length, w = rows[0].length;
  const rock = new Uint8Array(w * h);
  let source = -1, lantern = -1;
  rows.forEach((r, y) => [...r].forEach((ch, x) => {
    const i = y * w + x;
    if (ch === "#") rock[i] = 1;
    else if (ch === "G") source = i;
    else if (ch === "*") lantern = i;
  }));
  const nbr = [];
  for (let i = 0; i < w * h; i++) {
    const x = i % w, y = (i / w) | 0, n = [];
    if (y > 0) n.push(i - w);
    if (y < h - 1) n.push(i + w);
    if (x > 0) n.push(i - 1);
    if (x < w - 1) n.push(i + 1);
    nbr.push(n.filter(j => !rock[j]));
  }
  return { w, h, rock, source, lantern, nbr, size: w * h };
}

function newState(b) {
  const glow = new Uint8Array(b.size); glow[b.source] = 1;
  return { glow, wall: new Uint8Array(b.size), turn: 0, moves: [] };
}

function isOpen(b, s, i) { return !b.rock[i] && !s.wall[i] && !s.glow[i]; }
function canWall(b, s, i) { return isOpen(b, s, i) && i !== b.lantern; }

// Cells the glow takes on its next step (the ghost preview).
function frontier(b, s) {
  const out = [];
  const seen = new Uint8Array(b.size);
  for (let i = 0; i < b.size; i++) if (s.glow[i])
    for (const j of b.nbr[i]) if (!seen[j] && isOpen(b, s, j)) { seen[j] = 1; out.push(j); }
  return out;
}

function cloneState(s) {
  return { glow: s.glow.slice(), wall: s.wall.slice(), turn: s.turn, moves: s.moves.slice() };
}

// Place a wall, then spread. Returns the new state (does not mutate).
function play(b, s, i) {
  if (!canWall(b, s, i)) throw new Error("bad wall " + i);
  const t = cloneState(s);
  t.wall[i] = 1; t.moves.push(i); t.turn++;
  for (const j of frontier(b, t)) t.glow[j] = 1;
  return t;
}

function isSealed(b, s) { return frontier(b, s).length === 0; }
function glowCount(s) { let n = 0; for (const v of s.glow) n += v; return n; }
function lanternLost(b, s) { return b.lantern >= 0 && s.glow[b.lantern] === 1; }
function score(b, s) { return glowCount(s) + (lanternLost(b, s) ? LANTERN_PENALTY : 0); }

// Open cells the glow could still reach (walls only matter inside this region).
function reachable(b, s) {
  const out = new Uint8Array(b.size), q = [];
  for (let i = 0; i < b.size; i++) if (s.glow[i]) { out[i] = 1; q.push(i); }
  while (q.length) { const i = q.pop(); for (const j of b.nbr[i]) if (!out[j] && !s.wall[j]) { out[j] = 1; q.push(j); } }
  return out;
}

// Steps from the glow to each cell through open cells (for the static-fence check).
function distances(b, s) {
  const d = new Int16Array(b.size).fill(-1), q = [];
  for (let i = 0; i < b.size; i++) if (s.glow[i]) { d[i] = 0; q.push(i); }
  for (let k = 0; k < q.length; k++) { const i = q[k]; for (const j of b.nbr[i]) if (d[j] < 0 && !s.wall[j]) { d[j] = d[i] + 1; q.push(j); } }
  return d;
}

// Best final score from state s. opts.minDist: only allow walls at least this many steps from the glow
// (minDist 2 = "static fence": you only ever build ahead of the glow, never on its front).
function solve(b, s0, opts = {}) {
  const minDist = opts.minDist || 0;
  let best = Infinity, bestLine = null;
  const memo = new Map();
  function rec(s) {
    const f = frontier(b, s);
    const cur = glowCount(s) + (lanternLost(b, s) ? LANTERN_PENALTY : 0);
    if (!f.length) { if (cur < best) { best = cur; bestLine = s.moves.slice(); } return; }
    // Lower bound: this turn's spread happens minus at most one walled cell.
    const lb = glowCount(s) + f.length - 1 + (lanternLost(b, s) ? LANTERN_PENALTY : 0);
    if (lb >= best) return;
    const key = s.glow.join("") + "|" + s.wall.join("");
    const seen = memo.get(key);
    if (seen !== undefined && seen <= s.turn) return;
    memo.set(key, s.turn);
    const reach = reachable(b, s);
    const d = distances(b, s);
    const cand = [];
    for (let i = 0; i < b.size; i++) if (reach[i] && canWall(b, s, i) && (minDist === 0 || d[i] >= minDist)) cand.push(i);
    cand.sort((a, c) => d[a] - d[c]);
    if (!cand.length) { // no legal wall: the glow just spreads
      const t = cloneState(s); t.turn++; for (const j of f) t.glow[j] = 1; rec(t); return;
    }
    for (const i of cand) rec(play(b, s, i));
  }
  rec(s0);
  return { best, line: bestLine };
}

if (typeof module !== "undefined") module.exports = { LANTERN_PENALTY, parseBoard, newState, play, frontier, isSealed, glowCount, lanternLost, score, solve, canWall, distances };
