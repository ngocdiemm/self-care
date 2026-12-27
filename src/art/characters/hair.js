/* Hair drawn behind the head. */
/* Three ways to wear her long hair, drawn behind the head */
const looseHair =
  '<path class="hair" d="M-28 -8Q-32 -38 0 -39 32 -38 28 -8 29 10 37 24 45 40 36 54 46 68 33 82 22 88 14 78L-14 78Q-22 88 -33 82 -46 68 -36 54 -45 40 -37 24 -29 10 -28 -8Z"/>';

const ponytail =
  '<path class="hair" d="M-25 2Q-34 -38 0 -39 34 -38 25 2ZM6 -36Q28 -60 42 -36 52 -14 42 10 40 28 48 38 28 34 28 8 32 -18 18 -26Z"/><circle cx="17" cy="-37" r="6" fill="#ff9fc6"/>';

const bun =
  '<path class="hair" d="M-25 2Q-34 -38 0 -39 34 -38 25 2Z"/><circle class="hair" cy="-47" r="15"/>';

const bobHair =
  '<path class="hair" d="M-28 -6Q-32 -39 0 -40 32 -39 28 -6L32 28Q24 36 12 32L-12 32Q-24 36 -32 28Z"/>';

/* Cheryl: long, dark and perfectly straight */
const straightHair =
  '<path class="hair" d="M-28 -8Q-32 -39 0 -40 32 -39 28 -8L35 96Q24 101 13 99L10 40H-10L-13 99Q-24 101 -35 96Z"/><path fill="none" stroke="#5c4350" stroke-width="1.600" stroke-linecap="round" d="M-27 30L-29 88M-20 40L-21 90M27 30L29 88M20 40L21 90"/>';

/* the part that falls over her shoulders, drawn in front of the body */
const straightLocks =
  '<path class="hair" d="M-28 -8L-25 -6Q-24 8 -22 18L-17 84Q-26 88 -34 85ZM28 -8L25 -6Q24 8 22 18L17 84Q26 88 34 85Z"/><path fill="none" stroke="#5c4350" stroke-width="1.500" stroke-linecap="round" d="M-27 24L-28 74M27 24L28 74"/>';

const curls = `<g class="hair"><circle cy="-5" r="29"/>${[
  [-24, -14, 15],
  [-14, -32, 16],
  [6, -36, 17],
  [23, -20, 15],
  [-30, 6, 13],
  [30, 6, 13],
  [-26, 24, 12],
  [27, 24, 12],
]
  .map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`)
  .join('')}</g>`;

/* Sherry: caramel hair to the shoulders, swept to one side, with a pink bow */
const friendHair =
  '<path fill="#a5633f" d="M-28 -8Q-33 -40 0 -41 33 -40 28 -8 29 8 36 19 43 34 32 42 20 48 11 39L-11 39Q-20 48 -32 42 -43 34 -36 19 -29 8 -28 -8Z"/>';

const HAIRDOS = { loose: looseHair, pony: ponytail, bun, bob: bobHair, curls };
