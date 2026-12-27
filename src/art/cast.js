/* Everybody who can appear in the picture of a guide: Natalie, Vilect, Sherry, the cat and the people they meet.
   stand(), behind(), sit(), lie() and pet() each return { html, who, spot }: the drawing, and where a speech bubble goes. */
const BASE = 318;

const darker = (colour, by = 0.87) => {
  const hex = colour.length === 4 ? colour.replace(/[0-9a-f]/gi, '$&$&') : colour;
  return `#${[1, 3, 5]
    .map((i) =>
      Math.min(255, Math.round(parseInt(hex.slice(i, i + 2), 16) * by))
        .toString(16)
        .padStart(2, '0'),
    )
    .join('')}`;
};
const recolour = (html, skin, hair) =>
  html.replaceAll(SKIN, skin).replaceAll('class="hair"', `fill="${hair}"`).replaceAll(HAIR, hair);

/* ---- Faces that are not happy ---- */
const line = (d, colour = DARK, width = 2.2) =>
  `<path fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" d="${d}"/>`;
const eyes = (y = 3) =>
  `<g fill="${DARK}"><ellipse cx="-11" cy="${y}" rx="3.400" ry="4.200"/><ellipse cx="11" cy="${y}" rx="3.400" ry="4.200"/></g><g fill="#fff"><circle cx="-10" cy="${y - 1.5}" r="1.300"/><circle cx="12" cy="${y - 1.5}" r="1.300"/></g>`;
const FACES = {
  happy: happyFace,
  calm: calmFace,
  soft: softFace,
  study: studyFace,
  watch: watchFace,
  sad: `${line('M-18 -5Q-11 -10 -5 -10M5 -10Q11 -10 18 -5', '#6b4450')}${eyes(4)}${line('M-6 18Q0 13 6 18', LIPS, 2.4)}<path fill="#a9e4ff" d="M-14 10q5 7 0 9 -5 -2 0 -9Z"/>`,
  worry: `${line('M-18 -5Q-11 -10 -5 -10M5 -10Q11 -10 18 -5', '#6b4450')}${eyes()}${line('M-7 16q3.500 -4 7 0t7 0', LIPS, 2.4)}`,
  cross: `${line('M-18 -10L-5 -5M5 -5L18 -10', '#6b4450', 2.6)}${eyes()}<path fill="#7a2f45" d="M-8 19Q-6 11 0 11 6 11 8 19 0 16 -8 19Z"/>`,
  wow: `${line('M-18 -9Q-11 -14 -5 -10M5 -10Q11 -14 18 -9', '#6b4450')}${eyes()}<ellipse cy="16" rx="4.500" ry="5.500" fill="#b8435c"/>`,
};

/* ---- Heads ---- */
const bobHair =
  '<path class="hair" d="M-28 -6Q-32 -39 0 -40 32 -39 28 -6L32 28Q24 36 12 32L-12 32Q-24 36 -32 28Z"/>';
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
const HAIRDOS = { loose: looseHair, pony: ponytail, bun, bob: bobHair, curls };

/** A woman of any age. */
const womanHead = ({ skin = SKIN, hair = HAIR, face, extra = earrings }) =>
  recolour(girlHead(face, extra), skin, hair);

/** A man. mood: happy, soft or cross. */
const manHead = ({ skin = '#f5c49f', hair = '#3a2a30', mood = 'happy', extra = '' }) => {
  const isCross = mood === 'cross';
  return `<g fill="${darker(skin, 0.94)}"><circle cx="-24" cy="3" r="5.500"/><circle cx="24" cy="3" r="5.500"/></g><path fill="${skin}" d="M-23 -12Q-24 10 -15 21 -7 29 0 29 7 29 15 21 24 10 23 -12 18 -30 0 -30 -18 -30 -23 -12Z"/>
  <path fill="${hair}" d="M-25 0Q-30 -18 -26 -29 -20 -43 0 -44 24 -44 28 -27 30 -12 25 0L22 -12Q10 -22 -4 -22 -16 -20 -21 -11Z"/>${line(isCross ? 'M-18 -11L-6 -6M6 -6L18 -11' : 'M-18 -8Q-12 -11 -6 -8M6 -8Q12 -11 18 -8', hair, 3)}
  ${mood === 'happy' ? line('M-15 3Q-11 -1 -7 3M7 3Q11 -1 15 3') : eyes()}${isCross ? '<path fill="#7a2f45" d="M-9 21Q-6 11 0 11 6 11 9 21 0 17 -9 21Z"/>' : mood === 'happy' ? grin : softSmile}${extra}`;
};
const roundGlasses =
  '<g fill="#fff" fill-opacity=".2" stroke="#5b4a72" stroke-width="2.200"><circle cx="-11" cy="3" r="9"/><circle cx="11" cy="3" r="9"/></g><path stroke="#5b4a72" stroke-width="2.200" d="M-2 2H2"/>';
const moustache = '<path fill="#8a8592" d="M0 10Q-8 6 -14 14 -6 17 0 13 6 17 14 14 8 6 0 10Z"/>';

/* who: [skin, drawing behind the head, head] */
const WHO = {
  natalie: ({ face, hair = 'loose', extra = hairClips }) => [
    SKIN,
    HAIRDOS[hair],
    girlHead(FACES[face], extra),
  ],
  sherry: ({ face, extra = '' }) => [FRIEND_SKIN, friendHair, friendFace(FACES[face]) + extra],
  cheryl: ({ face, extra }) => {
    const [skin, hair] = ['#dba47c', '#74402f'];
    return [skin, recolour(curls, skin, hair), womanHead({ skin, hair, face: FACES[face], extra })];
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
const mum = { who: 'woman', skin: '#f3c3a0', tone: '#7b6470', hair: 'bun' };
const dad = { who: 'man', skin: '#eab792', tone: '#8a8592', extra: moustache };
const grandma = { who: 'woman', skin: '#f3cbb0', tone: '#e4deec', hair: 'bun', extra: roundGlasses };
const doctor = {
  who: 'woman',
  skin: '#c98d62',
  tone: '#2a1c22',
  hair: 'bun',
  top: ['coat', '#fff'],
  bottom: ['trousers', '#7fc7bd'],
};

/* ---- Arms of a standing person: the left one is drawn, the right one mirrored ---- */
const ARMS = {
  down: ['M33 -158Q19 -134 21 -108', 21, -101],
  hip: ['M33 -158L8 -134 30 -116', 34, -114],
  up: ['M33 -158Q12 -170 6 -200', 5, -208],
  hold: ['M33 -158Q10 -128 36 -126', 42, -127],
  heart: ['M33 -158Q8 -132 40 -143', 46, -145],
  out: ['M33 -158Q12 -150 -10 -149', -17, -149],
  give: ['M33 -158Q17 -130 -8 -130', -15, -131],
  face: ['M33 -158Q2 -146 20 -178', 24, -184],
  crossed: ['M33 -158Q12 -126 60 -133', 62, -133],
  back: ['M33 -158Q20 -136 34 -122'],
};
const armHtml = ([pose, thing = '', className = ''], isRight, { colour, skin, isShort }) => {
  const [path, x, y] = ARMS[pose];
  const flip = isRight ? 'translate(100 0) scale(-1 1)' : '';
  const hand = x === undefined ? '' : `<circle cx="${x}" cy="${y}" r="6" fill="${skin}"/>`;
  const sleeve = isShort ? `<circle cx="33" cy="-155" r="8.500" fill="${colour}"/>` : '';
  const held = thing && at(isRight ? 100 - x : x, y, thing);
  return `<g class="${className}"${className ? ` style="transform-origin:${isRight ? 67 : 33}px -158px"` : ''}>${held}<g transform="${flip}"><path fill="none" stroke="${isShort ? skin : colour}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" d="${path}"/>${sleeve}${hand}</g></g>`;
};

/* ---- Clothes ---- */
const mirrored = (html) => `${html}<g transform="translate(100 0) scale(-1 1)">${html}</g>`;
const TOPS = {
  tee: (colour, skin) => at(50, -168, neckline(skin)),
  knit: (colour) =>
    `<path fill="${darker(colour)}" d="M40 -173Q50 -168 60 -173L62 -162Q50 -156 38 -162Z"/><path stroke="${darker(colour)}" stroke-width="4" d="M36 -114H64"/>`,
  hoodie: (colour) => at(50, -168, hood(colour, darker(colour)), 0.85),
  shirt: (colour) =>
    `<path fill="#fff" stroke="${darker(colour)}" stroke-width="1" d="M42 -171L50 -156 38 -152 33 -166ZM58 -171L50 -156 62 -152 67 -166Z"/><path stroke="${darker(colour)}" stroke-width="1.600" d="M50 -156V-113"/>`,
  blazer: (colour, skin) =>
    `<path fill="#fff" d="M42 -169L50 -122 58 -169Z"/>${at(50, -168, neckline(skin))}${mirrored(`<path fill="${colour}" d="M43 -169Q31 -168 28 -158L34 -136 30 -100H46L49 -136Z"/><path fill="${darker(colour)}" d="M42 -169L49 -136 36 -151Z"/>`)}`,
  coat: (colour) =>
    `<path fill="#bfe8e2" d="M42 -169L50 -122 58 -169Z"/>${mirrored('<path fill="#fff" d="M43 -169Q31 -168 28 -158L34 -136 25 -66H48L49 -136Z"/><path fill="#e6e0f0" d="M42 -169L49 -136 36 -151Z"/><path stroke="#d9d0e8" stroke-width="2" d="M32 -104H42"/>')}`,
  robe: (colour) =>
    `<path fill="${colour}" d="M34 -120L22 -62H78L66 -120Z"/><path fill="none" stroke="#fff" stroke-width="5" d="M40 -169L56 -124M60 -169L47 -140"/><path stroke="${darker(colour, 0.78)}" stroke-width="6" d="M35 -122H65"/>`,
};
const legs = (colour, wide, shoes) =>
  mirrored(
    `<path fill="${shoes}" d="M20 -11H43V-1H14Q12 -8 20 -11Z"/><path fill="#fff" d="M14 -2H43V3H14Z"/><path fill="${colour}" d="M33 -116H52L47 -6H${wide ? 16 : 26}Z"/>`,
  );
const bareLegs = (skin, shoes) =>
  mirrored(
    `<path stroke="${skin}" stroke-width="10" d="M41 -90L36 -8"/><path fill="${shoes}" d="M20 -11H43V-1H14Q12 -8 20 -11Z"/><path fill="#fff" d="M14 -2H43V3H14Z"/>`,
  );
const BOTTOMS = {
  jeans: (colour, skin, shoes) => legs(colour, true, shoes),
  trousers: (colour, skin, shoes) => legs(colour, false, shoes),
  skirt: (colour, skin, shoes) =>
    `${bareLegs(skin, shoes)}<path fill="${colour}" d="M34 -122H66Q74 -98 78 -46 50 -38 22 -46 26 -98 34 -122Z"/>`,
  dress: (colour, skin, shoes) =>
    `${bareLegs(skin, shoes)}<path fill="${colour}" d="M35 -124H65Q78 -92 86 -34 50 -24 14 -34 22 -92 35 -124Z"/><path fill="none" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".5" d="M40 -108Q30 -72 28 -42M58 -104Q64 -72 66 -46"/>`,
  aodai: (colour, skin, shoes) =>
    `${legs('#fff', true, shoes)}<path fill="${colour}" d="M34 -122H66Q71 -70 78 -20 50 -12 22 -20 29 -70 34 -122Z"/><g fill="#ffd166"><circle cx="42" cy="-44" r="4"/><circle cx="54" cy="-34" r="5"/><circle cx="62" cy="-50" r="3.500"/><circle cx="50" cy="-58" r="3"/></g>`,
  shorts: (colour, skin, shoes) =>
    `${bareLegs(skin, shoes)}<path fill="${colour}" d="M34 -120H66L75 -78H53L50 -92 47 -78H25Z"/>`,
};

/** A standing person. x is the middle, y the ground. l and r are the arms: [pose, thing in the hand, class]. */
const stand = (x, look, scale = 1, y = BASE) => {
  const {
    who = 'natalie',
    top = ['tee', '#ffb8d2'],
    bottom = ['jeans', '#8fb4ec'],
    shoes = '#fff',
    l = ['down'],
    r = ['down'],
    over = '',
    tilt = 0,
    isShort,
    bust,
  } = look;
  const [skin, back, head] = WHO[who]({ face: 'happy', ...look });
  const [kind, colour] = top;
  const sleeves = { colour: darker(kind === 'coat' ? '#f4f0fa' : colour, 0.93), skin, isShort };
  const html = `${bust ? '' : `<ellipse cx="50" cy="2" rx="40" ry="5" fill="${DARK}" opacity=".22"/>`}<g class="breathe" style="animation-delay:-${((x * 7) % 40) / 10}s">${at(50, -200, back, HEAD)}</g>
    ${bust ? '' : BOTTOMS[bottom[0]](bottom[1], skin, shoes)}<g class="breathe" style="animation-delay:-${((x * 7) % 40) / 10}s"><path fill="${skin}" d="M43 -186H57V-160H43Z"/>${torso(colour)}${TOPS[kind](colour, skin)}
    <g transform="rotate(${tilt} 50 -180)">${at(50, -200, head, HEAD)}</g>${over}${armHtml(l, false, sleeves)}${armHtml(r, true, sleeves)}</g>`;
  return { html: at(x - 50 * scale, y, html, scale), who, spot: [x, y - 244 * scale] };
};

/** Somebody behind a table: only the upper half. */
const behind = (x, look, y = BASE + 6) => stand(x, { ...look, bust: true }, 1, y);

/** Sitting cross-legged. x is the middle, y the seat. */
const holding = (thing) => (colour, skin) =>
  `<path fill="none" stroke="${colour}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round" d="M54 -94Q38 -56 62 -56M106 -94Q122 -56 98 -56"/>${at(80, -58, thing)}<circle cx="64" cy="-56" r="6.500" fill="${skin}"/><circle cx="96" cy="-56" r="6.500" fill="${skin}"/>`;
const onHeart = (colour, skin) =>
  `<path fill="none" stroke="${colour}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" d="M54 -94Q38 -60 74 -58M106 -94Q122 -66 90 -82"/><circle cx="78" cy="-58" r="6.500" fill="${skin}"/><circle cx="85" cy="-84" r="6.500" fill="${skin}"/>`;
const sit = (x, look, scale = 0.95, y = BASE - 6) => {
  const { who = 'natalie', top = ['knit', '#ffd9b8'], bottom = '#8fb4ec', arms = hugging, tilt = 0 } = look;
  const [skin, hair, head] = WHO[who]({ face: 'happy', ...look });
  const [kind, colour] = top;
  const detail =
    kind === 'hoodie'
      ? at(80, -110, hood(colour, darker(colour)))
      : kind === 'knit'
        ? `<path fill="${darker(colour)}" d="M69 -119Q80 -115 91 -119L93 -105Q80 -100 67 -105Z"/>`
        : at(80, -109, neckline(skin));
  const html = sitting({
    hair,
    head: `<g transform="rotate(${tilt})">${head}</g>`,
    skin,
    top: colour,
    shade: darker(colour),
    legs: bottom,
    crease: darker(bottom, 0.8),
    detail,
    arms,
  });
  return { html: at(x - 80 * scale, y, html, scale), who, spot: [x, y - 190 * scale] };
};

/** A bed, 330 wide, with the pillow at the left. */
const bed = (blanket, sleeper = '') =>
  `<ellipse cx="165" cy="2" rx="180" ry="7" fill="${DARK}" opacity=".25"/><path fill="#a8708c" d="M-6 0V-128Q-6 -142 8 -142 22 -142 22 -128V0ZM312 0V-76Q312 -86 322 -86 332 -86 332 -76V0Z"/><path fill="#8d5a78" d="M10 -40H322V-14H10Z"/><path fill="#fff6ee" d="M14 -68H320V-36H14Z"/>
  <path fill="#fff" d="M22 -96Q20 -112 40 -110L104 -106Q118 -104 114 -72 70 -62 26 -70Z"/>${sleeper}
  <g class="breathe"><path fill="${blanket}" d="M88 -62Q100 -92 142 -92 200 -110 250 -92 312 -92 318 -66V-24H88Z"/><path fill="${darker(blanket, 0.9)}" d="M88 -62Q100 -92 120 -90 108 -66 112 -24H88Z"/><g fill="#fff" opacity=".7">${[
    [150, -70],
    [190, -52],
    [230, -74],
    [272, -50],
    [296, -72],
    [142, -40],
  ]
    .map(([a, b]) => `<circle cx="${a}" cy="${b}" r="4"/>`)
    .join('')}</g></g>`;

/** Natalie in bed. x is the left edge of the bed. */
const lie = (x, face, blanket) => ({
  html: at(
    x,
    BASE,
    bed(
      blanket,
      `<path class="hair" d="M40 -80Q36 -116 70 -118 96 -116 98 -86 104 -72 90 -66 60 -64 40 -80Z"/><g transform="translate(74 -90) rotate(-14) scale(.86)">${girlHead(FACES[face], '')}</g>`,
    ),
  ),
  who: 'natalie',
  spot: [x + 74, BASE - 142],
});

/** Meow. extra is drawn on top of him. */
const pet = (x, y = BASE, scale = 1.1, extra = '') => ({
  html: at(x - 24 * scale, y, `<g class="purr">${cat}${extra}</g>`, scale),
  who: 'meow',
  spot: [x, y - 46 * scale],
});
