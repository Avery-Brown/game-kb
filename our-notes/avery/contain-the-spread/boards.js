// The three paper-test boards. '.' open, '#' rock, 'G' glow, '*' lantern.
const BOARDS = [
`. . . . . . .
. # # . # # .
. # . . * # .
. # . . . . .
. # G . . # .
. # # # # # .
. . . . . . .`,
`. . . . . . .
. . . . . . .
# # # # . # .
# . . . * # .
. . . . . # .
. G . . . # .
# # # # # # .`,
`. . . . . . .
. # # # # # .
. # . . . # .
. # . . * . .
. . G . . # .
. # # . # # .
. . . . . . .`,
];
if (typeof module !== "undefined") module.exports = BOARDS;
