/* Heads, hair and faces. Every face is centred on (0, 0) and about 50 wide. */
const SKIN = '#f9cfb1';
const FRIEND_SKIN = '#f0c09a';
const DARK = '#3a2350';
const HAIR = '#5a3540';
const LIPS = '#e5607c';
/* girls in their twenties: a little smaller than life-size dolls, on long legs */
const HEAD = 0.88;

const HEART_PATH = 'M0 6Q-9 -1 -5 -5 -2 -7 0 -3 2 -7 5 -5 9 -1 0 6Z';
const brows =
  '<path fill="none" stroke="#6b4450" stroke-width="1.800" stroke-linecap="round" d="M-17 -5Q-11 -9 -5 -6M5 -6Q11 -9 17 -5"/>';
const calmFace = `${brows}<path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-18 1Q-11 7 -5 3M5 3Q11 7 18 1"/><path fill="${LIPS}" d="M-6 15Q-2 12.500 0 14 2 12.500 6 15 0 20 -6 15Z"/>`;
/* eyes open, looking to her right */
const watchFace = `${brows}<path fill="#fff" d="M-17 3Q-11 -4 -5 3 -11 8 -17 3ZM5 3Q11 -4 17 3 11 8 5 3Z"/><circle cx="-9" cy="2.500" r="3.200" fill="${DARK}"/><circle cx="13" cy="2.500" r="3.200" fill="${DARK}"/><path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-19 2Q-11 -5 -5 2M5 2Q11 -5 19 2"/><path fill="${LIPS}" d="M-7 13Q0 16 7 13 4 20 0 20 -4 20 -7 13Z"/>`;
/* awake, looking down at what she writes */
const studyFace = `${brows}<path fill="#fff" d="M-17 4Q-11 -1 -5 4 -6 9 -11 9.500 -16 9 -17 4ZM5 4Q11 -1 17 4 16 9 11 9.500 6 9 5 4Z"/><circle cx="-10.500" cy="6" r="3.300" fill="${DARK}"/><circle cx="11.500" cy="6" r="3.300" fill="${DARK}"/><path fill="none" stroke="${DARK}" stroke-width="2.600" stroke-linecap="round" d="M-19 5Q-11 -2 -4 4M4 4Q11 -2 19 5"/><path fill="none" stroke="${LIPS}" stroke-width="2.400" stroke-linecap="round" d="M-5 16Q0 20 5 16"/>`;
/* awake and listening, with a small smile */
const softFace = `${brows}<g fill="${DARK}"><ellipse cx="-11" cy="3" rx="3.400" ry="4.400"/><ellipse cx="11" cy="3" rx="3.400" ry="4.400"/></g><g fill="#fff"><circle cx="-10" cy="1.500" r="1.300"/><circle cx="12" cy="1.500" r="1.300"/></g><path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-18 0Q-11 -5 -5 0M5 0Q11 -5 18 0"/><path fill="none" stroke="${LIPS}" stroke-width="2.400" stroke-linecap="round" d="M-6 14Q0 19 6 14"/>`;
const happyFace = `${brows}<path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-18 4Q-11 -3 -5 3M5 3Q11 -3 18 4"/><path fill="#fff" stroke="${LIPS}" stroke-width="2.200" stroke-linejoin="round" d="M-8 12Q0 15 8 12 6 20 0 20 -6 20 -8 12Z"/>`;
const blush =
  '<ellipse cx="-15" cy="10" rx="5" ry="3.500" fill="#ff8f9f" opacity=".5"/><ellipse cx="15" cy="10" rx="5" ry="3.500" fill="#ff8f9f" opacity=".5"/>';
const oval = (skin) =>
  `<path fill="${skin}" d="M-22 -8Q-23 8 -13 19 -6 26 0 26 6 26 13 19 23 8 22 -8 18 -28 0 -28 -18 -28 -22 -8Z"/>`;

/* What she wears on her head */
const earrings =
  '<circle cx="-22" cy="13" r="2.600" fill="#ffd166"/><circle cx="22" cy="13" r="2.600" fill="#ffd166"/>';
const hairClips = `${earrings}<path stroke="#ffd166" stroke-width="3.500" stroke-linecap="round" d="M17 -21L25 -13M20 -26L28 -18"/>`;
const earmuffs =
  '<path fill="none" stroke="#ff9fc6" stroke-width="5" d="M-27 -4Q-31 -41 0 -41 31 -41 27 -4"/><circle cx="-27" cy="2" r="10.500" fill="#fff"/><circle cx="27" cy="2" r="10.500" fill="#fff"/><circle cx="-27" cy="2" r="6" fill="#ffe3ee"/><circle cx="27" cy="2" r="6" fill="#ffe3ee"/>';
const spaBand =
  '<path fill="#ff9fc6" d="M-29 -10Q-27 -36 0 -37 27 -36 29 -10 24 -14 21 -13 16 -26 0 -26 -16 -26 -21 -13 -24 -14 -29 -10Z"/><path fill="#ff7fb2" d="M0 -32L-15 -45V-24ZM0 -32L15 -45V-24Z"/><circle cy="-33" r="4.500" fill="#ffc3da"/>';

/* Three ways to wear her long hair, drawn behind the head */
const looseHair =
  '<path class="hair" d="M-28 -8Q-32 -38 0 -39 32 -38 28 -8 29 10 37 24 45 40 36 54 46 68 33 82 22 88 14 78L-14 78Q-22 88 -33 82 -46 68 -36 54 -45 40 -37 24 -29 10 -28 -8Z"/>';
const ponytail =
  '<path class="hair" d="M-25 2Q-34 -38 0 -39 34 -38 25 2ZM6 -36Q28 -60 42 -36 52 -14 42 10 40 28 48 38 28 34 28 8 32 -18 18 -26Z"/><circle cx="17" cy="-37" r="6" fill="#ff9fc6"/>';
const bun =
  '<path class="hair" d="M-25 2Q-34 -38 0 -39 34 -38 25 2Z"/><circle class="hair" cy="-47" r="15"/>';

/* parted in the middle, with a smooth curtain fringe that leaves the forehead free */
const girlHead = (face, extra = earrings) => `${oval(SKIN)}${face}${blush}
  <path class="hair" d="M1 -31Q-5 -16 -21 -9 -26 4 -26 22 -34 4 -29 -16 -22 -39 1 -39 24 -39 29 -16 34 4 26 22 26 4 21 -9 7 -16 1 -31Z"/>
  <path fill="none" stroke="#8a5a66" stroke-width="1.500" stroke-linecap="round" d="M-5 -33Q-19 -28 -25 -12M7 -33Q21 -28 25 -12"/>${extra}`;

/* Sherry: caramel hair to the shoulders, swept to one side, with a pink bow */
const friendHair =
  '<path fill="#a5633f" d="M-28 -8Q-33 -40 0 -41 33 -40 28 -8 29 8 36 19 43 34 32 42 20 48 11 39L-11 39Q-20 48 -32 42 -43 34 -36 19 -29 8 -28 -8Z"/>';
const bow =
  '<path fill="#ff7fa8" d="M0 0Q-13 -11 -14 -1 -13 9 0 0 13 -11 14 -1 13 9 0 0Z"/><circle r="3" fill="#ffc3da"/>';
const friendFace = (face, extra = earrings) => `${oval(FRIEND_SKIN)}${face}${blush}
  <path fill="#a5633f" d="M-11 -32Q-12 -17 -21 -8 -26 4 -26 21 -34 4 -29 -16 -22 -40 1 -40 24 -40 29 -16 34 4 26 21 26 5 21 -7 0 -12 -11 -32Z"/>
  <path fill="none" stroke="#cf8f63" stroke-width="1.600" stroke-linecap="round" d="M-5 -33Q6 -20 23 -14M-16 -32Q-23 -26 -25 -14"/><g transform="translate(20 -29) rotate(28)">${bow}</g>${extra}`;

/* short black hair brushed up to one side, rectangular glasses, a big smile */
const grin =
  '<path fill="#fff" stroke="#b5574f" stroke-width="1.800" stroke-linejoin="round" d="M-10 14Q0 17 10 14 7 23 0 23 -7 23 -10 14Z"/>';
const softSmile =
  '<path fill="none" stroke="#b5574f" stroke-width="2.400" stroke-linecap="round" d="M-8 16Q0 21 8 16"/>';
const boyFace = (
  mouth,
) => `<circle cx="-24" cy="3" r="5.500" fill="#e9b48c"/><circle cx="24" cy="3" r="5.500" fill="#e9b48c"/><path fill="#f5c49f" d="M-23 -12Q-24 10 -15 21 -7 29 0 29 7 29 15 21 24 10 23 -12 18 -30 0 -30 -18 -30 -23 -12Z"/>
  <path fill="#1d1a24" d="M-25 0Q-30 -18 -26 -29 -20 -45 0 -47 25 -47 29 -27 30 -12 25 0L22 -13Q20 -19 13 -20 0 -19 -9 -25 -18 -22 -21 -13Z"/>
  <path fill="none" stroke="#4a4558" stroke-width="1.800" stroke-linecap="round" d="M-18 -31Q-10 -41 4 -41M-8 -30Q2 -38 15 -36M6 -27Q15 -31 22 -27"/>
  <path fill="none" stroke="#1d1a24" stroke-width="3" stroke-linecap="round" d="M-18 -9Q-12 -12 -6 -9M6 -9Q12 -12 18 -9"/>
  <path fill="none" stroke="${DARK}" stroke-width="2.200" stroke-linecap="round" d="M-15 3Q-11 -1 -7 3M7 3Q11 -1 15 3"/>
  <g fill="#fff" fill-opacity=".22" stroke="#15121c" stroke-width="2.800"><rect x="-21" y="-5" width="18" height="12" rx="2.500"/><rect x="3" y="-5" width="18" height="12" rx="2.500"/></g><path stroke="#15121c" stroke-width="2.800" d="M-3 -1H3M-21 -2H-25M21 -2H25"/>
  <path fill="none" stroke="#dc9f78" stroke-width="1.800" stroke-linecap="round" d="M-3 9Q0 11 3 9"/>
  ${mouth}`;
const boyHead = boyFace(grin);
