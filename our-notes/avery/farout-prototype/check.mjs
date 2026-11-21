import assert from "node:assert/strict";
import { normalize, judge, estimatedShare, tierFor, shareCard } from "./rarity-core.mjs";

const prompt = {
  answers: [
    { canonical: "Tom Hanks", aliases: [], priorShare: 0.31 },
    { canonical: "Meryl Streep", aliases: [], priorShare: 0.08 },
    { canonical: "Frances McDormand", aliases: ["McDormand"], priorShare: 0.012 },
    { canonical: "Mahershala Ali", aliases: [], priorShare: 0.004 },
    { canonical: "Jessica Lange", aliases: [], priorShare: 0.0008 },
  ],
  blocklist: [{ text: "Oscar", reason: "That's the award, not a winner" }],
};

// Normalization rules seen in the app
assert.equal(normalize("The Beatles"), "beatle");
assert.equal(normalize("Café & Bar"), "cafe and bar");
assert.equal(normalize("Glass"), "glass"); // -ss kept

// Matching
assert.equal(judge("tom hanks", prompt).kind, "accepted");
assert.equal(judge("Meryl Streap", prompt).corrected, true); // 1 typo, 11 letters
assert.equal(judge("hanks", prompt).answer.canonical, "Tom Hanks"); // distinctive word
assert.equal(judge("oscar", prompt).kind, "blocked");
assert.equal(judge("tom", prompt).kind, "not_in_set");

// Tier thresholds and points from the app: 12% / 3% / 0.7% / 0.15%
const pts = prompt.answers.map((a) => tierFor(estimatedShare(a.priorShare))[2]);
assert.deepEqual(pts, [10, 25, 50, 75, 100]);

// Crowd counts pull the estimate once real data arrives
assert.ok(estimatedShare(0.31, 2, 1000) < 0.1);

const rounds = prompt.answers.map((a) => {
  const share = estimatedShare(a.priorShare);
  const tier = tierFor(share);
  return { share, tier, points: tier[2] };
});
rounds.push({}, {}); // two timeouts
console.log(shareCard(42, rounds));
console.log("all checks passed");
