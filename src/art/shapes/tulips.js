/* Tulips with soft, bending stems: growing, in a vase or in a bouquet. */
const TULIP = { pink: '#ff8fb8', blush: '#ffc4d6', cream: '#fff1e6', coral: '#ff8a78', lilac: '#c9a7ff', butter: '#ffd98a' };

/** One flower, its base at 0 0: two petals behind, two at the sides with tips that open a little, one in front. */
const tulipBloom = (colour) =>
  `<path fill="${darker(colour, 0.8)}" d="M-5 -6C-9 -16 -6 -24 -3 -29 0 -25 0 -22 0 -20 0 -22 1 -25 4 -28 7 -23 9 -15 5 -6Z"/><path fill="${darker(colour, 0.9)}" d="M0 0C-9 0 -13 -8 -10 -17 -9 -21 -10 -24 -12 -27 -5 -26 0 -16 0 0ZM0 0C9 0 13 -8 10 -17 9 -21 10 -24 12 -27 5 -26 0 -16 0 0Z"/><path fill="${colour}" d="M0 0C-7 0 -10 -8 -6 -16 -4 -20 -1 -22 0 -25 1 -22 4 -20 6 -16 10 -8 7 0 0 0Z"/>`;

/** A flower on a stem from 0 0 up to height, leaning over by bend. The leaf falls to the other side. */
const tulip = (colour, height = 44, bend = 10, hasLeaf = true) => {
  const side = bend < 0 ? -1 : 1;
  const turn = (Math.atan2(bend, height * 0.45) * 180) / Math.PI;
  const leaf = `<path fill="#3f9f7c" d="M0 0C${-7 * side} ${-height * 0.2} ${-6 * side} ${-height * 0.55} ${-17 * side} ${-height * 0.74} ${-19 * side} ${-height * 0.4} ${-12 * side} ${-height * 0.08} 0 0Z"/>`;
  return `${hasLeaf ? leaf : ''}<path fill="none" stroke="#2f8a6a" stroke-width="2.8" stroke-linecap="round" d="M0 0Q0 ${(-height * 0.55).toFixed(1)} ${bend} ${-height}"/><g transform="translate(${bend} ${-height}) rotate(${turn.toFixed(1)})">${tulipBloom(colour)}</g>`;
};

/** [colour, height, bend] of every stem, from back to front. */
const tulipStems = (stems, hasLeaf) => many(stems, ([colour, height, bend]) => tulip(TULIP[colour], height, bend, hasLeaf));

/** A few that grow together in the grass, 70 wide. */
const tulipsInGrass = `${at(12, 0, tulip(TULIP.blush, 36, -9))}${at(48, -1, tulip(TULIP.coral, 34, 12))}${at(28, 1, tulip(TULIP.pink, 46, 7))}`;

/** A glass vase, 34 tall, its foot at 0 0. */
const tulipVase = (glass = '#cfeaff') =>
  `${at(0, -24, tulipStems([['lilac', 46, -6], ['blush', 40, 17], ['cream', 38, -21], ['pink', 48, 7], ['coral', 27, 27], ['pink', 25, -29]], false))}
  <path fill="#3f9f7c" d="M-3 -28C-14 -34 -20 -44 -31 -44 -28 -32 -16 -26 -3 -24ZM4 -28C10 -38 22 -46 32 -42 26 -30 14 -26 4 -24Z"/>
  <path fill="${glass}" d="M-10 -36H10C8 -26 16 -20 15 -10 15 -3 10 0 6 0H-6C-10 0 -15 -3 -15 -10 -16 -20 -8 -26 -10 -36Z"/><path fill="#fff" opacity=".55" d="M-10 -14C-10 -20 -5 -24 -5 -31 -2 -24 -7 -18 -6 -8Z"/>`;

/** A bouquet in paper, tied at 0 0. */
const tulipBouquet = (paper = '#fff3ea', ribbon = '#e8608f') =>
  `<path fill="none" stroke="#2f8a6a" stroke-width="2.800" stroke-linecap="round" d="M0 0Q-3 10 -9 19M0 0V21M0 0Q3 10 9 18"/><path fill="${darker(paper, 0.9)}" d="M0 2C-12 -14 -22 -28 -31 -43 -12 -52 14 -52 31 -42 22 -28 12 -14 0 2Z"/>
  ${tulipStems([['cream', 60, -8], ['lilac', 58, 13], ['blush', 50, -23], ['coral', 47, 26], ['pink', 50, 2]], false)}
  <path fill="${paper}" d="M0 4C-14 -8 -26 -22 -31 -42 -18 -30 -8 -26 2 -27 14 -28 24 -32 31 -42 26 -22 14 -8 0 4Z"/><path fill="none" stroke="${darker(paper, 0.86)}" stroke-width="1.600" d="M-16 -24Q-6 -12 0 2M17 -25Q8 -12 0 2"/>
  <path fill="${ribbon}" d="M0 2C-8 -6 -15 -5 -14 1 -13 7 -6 6 0 2 8 -6 15 -5 14 1 13 7 6 6 0 2ZM-1 3L-9 16 -4 15 0 5 5 15 9 15 2 3Z"/>`;

