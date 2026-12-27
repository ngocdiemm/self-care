/* Whole heads: Natalie, Sherry, Vilect and everybody else. */
/* parted in the middle, with a smooth curtain fringe that leaves the forehead free */
const partedHead = (face, extra = earrings) => `${oval(SKIN)}${face}${blush}
  <path class="hair" d="M1 -31Q-5 -16 -21 -9 -26 4 -26 22 -34 4 -29 -16 -22 -39 1 -39 24 -39 29 -16 34 4 26 22 26 4 21 -9 7 -16 1 -31Z"/>
  <path fill="none" stroke="#8a5a66" stroke-width="1.500" stroke-linecap="round" d="M-5 -33Q-19 -28 -25 -12M7 -33Q21 -28 25 -12"/>${extra}`;

/** Natalie. She takes her glasses off to sleep, to shower and at the bathroom mirror. */
const girlHead = (face, extra = earrings) => {
  const isBare = !extra || [spaBand, sheetMask, foam].some((thing) => extra.includes(thing));
  return partedHead(face, extra) + (isBare ? '' : girlGlasses);
};

const friendFace = (face, extra = earrings) => `${oval(FRIEND_SKIN)}${face}${blush}
  <path fill="#a5633f" d="M-11 -32Q-12 -17 -21 -8 -26 4 -26 21 -34 4 -29 -16 -22 -40 1 -40 24 -40 29 -16 34 4 26 21 26 5 21 -7 0 -12 -11 -32Z"/>
  <path fill="none" stroke="#cf8f63" stroke-width="1.600" stroke-linecap="round" d="M-5 -33Q6 -20 23 -14M-16 -32Q-23 -26 -25 -14"/><g transform="translate(20 -29) rotate(28)">${bow}</g>${extra}`;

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

const recolour = (html, skin, hair) =>
  html.replaceAll(SKIN, skin).replaceAll('class="hair"', `fill="${hair}"`).replaceAll(HAIR, hair);

/** A woman of any age. */
const womanHead = ({ skin = SKIN, hair = HAIR, face, extra = earrings }) =>
  recolour(partedHead(face, extra), skin, hair);

/** A man. mood: happy, soft or cross. */
const manHead = ({ skin = '#f5c49f', hair = '#3a2a30', mood = 'happy', extra = '' }) => {
  const isCross = mood === 'cross';
  return `<g fill="${darker(skin, 0.94)}"><circle cx="-24" cy="3" r="5.500"/><circle cx="24" cy="3" r="5.500"/></g><path fill="${skin}" d="M-23 -12Q-24 10 -15 21 -7 29 0 29 7 29 15 21 24 10 23 -12 18 -30 0 -30 -18 -30 -23 -12Z"/>
  <path fill="${hair}" d="M-25 0Q-30 -18 -26 -29 -20 -43 0 -44 24 -44 28 -27 30 -12 25 0L22 -12Q10 -22 -4 -22 -16 -20 -21 -11Z"/>${line(isCross ? 'M-18 -11L-6 -6M6 -6L18 -11' : 'M-18 -8Q-12 -11 -6 -8M6 -8Q12 -11 18 -8', hair, 3)}
  ${mood === 'happy' ? line('M-15 3Q-11 -1 -7 3M7 3Q11 -1 15 3') : eyes()}${isCross ? '<path fill="#7a2f45" d="M-9 21Q-6 11 0 11 6 11 9 21 0 17 -9 21Z"/>' : mood === 'happy' ? grin : softSmile}${extra}`;
};

/* who: [skin, drawing behind the head, head] */
const WHO = {
  natalie: ({ face, hair = 'loose', extra = hairClips }) => [
    SKIN,
    HAIRDOS[hair],
    girlHead(FACES[face], extra),
  ],
  sherry: ({ face, extra = '' }) => [FRIEND_SKIN, friendHair, friendFace(FACES[face]) + extra],
  cheryl: ({ face, extra }) => {
    const [skin, hair] = ['#f3c5a2', '#2f2129'];
    return [
      skin,
      recolour(straightHair, skin, hair),
      recolour(straightLocks, skin, hair) + womanHead({ skin, hair, face: FACES[face], extra }),
    ];
  },
  vilect: ({ face, extra = '' }) => ['#f5c49f', '', boyFace(face === 'happy' ? grin : softSmile) + extra],
  woman: ({ face, skin = '#e9b08a', tone = '#3b2630', hair = 'bob', extra }) => [
    skin,
    recolour(HAIRDOS[hair], skin, tone),
    womanHead({ skin, hair: tone, face: FACES[face], extra }),
  ],
  man: ({ face, skin = '#e3a981', tone = '#4a2f2a', extra }) => [
    skin,
    '',
    manHead({ skin, hair: tone, mood: face, extra }),
  ],
};
