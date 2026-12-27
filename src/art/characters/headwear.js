/* What people wear on the head or the face. */
/* What she wears on her head */
const earrings =
  '<circle cx="-22" cy="13" r="2.600" fill="#ffd166"/><circle cx="22" cy="13" r="2.600" fill="#ffd166"/>';

const hairClips = `${earrings}<path stroke="#ffd166" stroke-width="3.500" stroke-linecap="round" d="M17 -21L25 -13M20 -26L28 -18"/>`;

const earmuffs =
  '<path fill="none" stroke="#ff9fc6" stroke-width="5" d="M-27 -4Q-31 -41 0 -41 31 -41 27 -4"/><circle cx="-27" cy="2" r="10.500" fill="#fff"/><circle cx="27" cy="2" r="10.500" fill="#fff"/><circle cx="-27" cy="2" r="6" fill="#ffe3ee"/><circle cx="27" cy="2" r="6" fill="#ffe3ee"/>';

const spaBand =
  '<path fill="#ff9fc6" d="M-29 -10Q-27 -36 0 -37 27 -36 29 -10 24 -14 21 -13 16 -26 0 -26 -16 -26 -21 -13 -24 -14 -29 -10Z"/><path fill="#ff7fb2" d="M0 -32L-15 -45V-24ZM0 -32L15 -45V-24Z"/><circle cy="-33" r="4.500" fill="#ffc3da"/>';

const bow =
  '<path fill="#ff7fa8" d="M0 0Q-13 -11 -14 -1 -13 9 0 0 13 -11 14 -1 13 9 0 0Z"/><circle r="3" fill="#ffc3da"/>';

const sweatband = (color) =>
  `<path fill="${color}" d="M-26 -17Q0 -28 26 -17L27 -10Q0 -21 -27 -10Z"/>${earrings}`;

const santaHat =
  '<path fill="#e8384f" d="M-28 -18Q-24 -56 12 -58 34 -54 40 -30 26 -42 20 -36L27 -18Z"/><rect x="-32" y="-24" width="64" height="12" rx="6" fill="#fff"/><circle cx="40" cy="-26" r="8" fill="#fff"/>';

const partyHat =
  '<path fill="#8f7ff0" d="M-16 -30L0 -68 16 -30Q0 -22 -16 -30Z"/><path stroke="#ffd166" stroke-width="4" d="M-10 -43L11 -38M-5 -55L6 -52"/><circle cy="-69" r="6" fill="#ff7fa8"/>';

const sunHat =
  '<path fill="#ffe3a0" d="M-54 -14Q-30 -26 -26 -28 -24 -54 0 -54 24 -54 26 -28 30 -26 54 -14 0 0 -54 -14Z"/><path fill="#ff7fa8" d="M-27 -26Q0 -16 27 -26V-33Q0 -24 -27 -33Z"/>';

const hardHat =
  '<path fill="#ffc93c" d="M-30 -14Q-28 -46 0 -46 28 -46 30 -14L38 -10H-38Z"/><path fill="#ffdf7a" d="M-6 -46H6V-14H-6Z"/>';

const crown =
  '<path fill="#ffd166" d="M-18 0L-22 -22 -10 -12 0 -28 10 -12 22 -22 18 0Z"/><circle cy="-6" r="3" fill="#ff7fa8"/>';

const roundGlasses =
  '<g fill="#fff" fill-opacity=".2" stroke="#5b4a72" stroke-width="2.200"><circle cx="-11" cy="3" r="9"/><circle cx="11" cy="3" r="9"/></g><path stroke="#5b4a72" stroke-width="2.200" d="M-2 2H2"/>';

/* Natalie's glasses: big, round and thin */
const girlGlasses =
  '<g fill="#fff" fill-opacity=".16" stroke="#4a2c3c" stroke-width="2"><circle cx="-11.500" cy="3.500" r="10"/><circle cx="11.500" cy="3.500" r="10"/></g><path fill="none" stroke="#4a2c3c" stroke-width="2" stroke-linecap="round" d="M-1.800 2Q0 .5 1.800 2M-21.500 2L-25 0M21.500 2L25 0"/>';

const moustache = '<path fill="#8a8592" d="M0 10Q-8 6 -14 14 -6 17 0 13 6 17 14 14 8 6 0 10Z"/>';

const sheetMask =
  '<path fill="#fff" fill-opacity=".85" fill-rule="evenodd" d="M-22 -14Q0 -22 22 -14 25 12 12 25 0 31 -12 25 -25 12 -22 -14ZM-17 3a6 5 0 1 0 12 0a6 5 0 1 0 -12 0ZM5 3a6 5 0 1 0 12 0a6 5 0 1 0 -12 0ZM-8 17a8 4 0 1 0 16 0a8 4 0 1 0 -16 0Z"/>';

const foam =
  '<g fill="#fff"><circle cx="-16" cy="12" r="8"/><circle cx="-7" cy="19" r="8"/><circle cx="5" cy="20" r="8"/><circle cx="15" cy="13" r="8"/><circle cx="-20" cy="3" r="5"/><circle cx="20" cy="4" r="5"/></g>';
