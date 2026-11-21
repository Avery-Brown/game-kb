// The three paper-test rules, found with gen.js (see README). Glyph ints: shape = g % 3, colour = floor(g/3) % 3, fill = floor(g/9).
const DAYS = [
  { rule: "any:red", fewest: 1, reveal: "Any strip with something red in it.",
    examples: [{ yes: true, strip: [12, 0, 8] }, { yes: true, strip: [10] }, { yes: false, strip: [7, 16, 16] }, { yes: false, strip: [13] }],
    tests: [[0, 0], [8, 17, 8], [4, 9, 5], [3, 13], [6, 11, 15]] },
  { rule: "any:triangle&hollow", fewest: 2, reveal: "Any strip with a hollow triangle in it.",
    examples: [{ yes: true, strip: [10, 9] }, { yes: true, strip: [8, 13] }, { yes: false, strip: [8] }, { yes: false, strip: [1, 4, 14] }],
    tests: [[0, 1], [8, 12, 3], [2, 17], [16, 13], [11, 10, 15]] },
  { rule: "ends:colour", fewest: 3, reveal: "The first and last glyphs are the same colour. (A single glyph counts.)",
    examples: [{ yes: true, strip: [17, 15] }, { yes: true, strip: [1, 1] }, { yes: false, strip: [6, 9] }, { yes: false, strip: [0, 6, 13] }],
    tests: [[15, 11, 6], [2, 12], [9, 8], [4, 14, 0], [16, 7, 7]] },
];
if (typeof module !== "undefined") module.exports = DAYS;
