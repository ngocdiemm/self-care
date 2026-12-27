/* Whole people: stand(), behind(), sit(), lie(), pet() and child(). Each returns { html, who, spot }: the drawing, and where a speech bubble goes. */
const sitting = ({
  hair = '',
  head,
  size = HEAD,
  skin = FAIR,
  top,
  shade,
  legs,
  crease,
  detail = '',
  arms = hugging,
}) =>
  `<g class="breathe">${at(80, -146, hair, HEAD)}<path fill="${skin}" d="M71 -128H89V-100H71Z"/></g>
  <path fill="${legs}" d="M16 -10Q8 -36 46 -44H114Q152 -36 144 -10 112 4 80 -8 48 4 16 -10Z"/><path fill="none" stroke="${crease}" stroke-width="3" stroke-linecap="round" d="M38 -26Q72 -18 104 -6M122 -26Q104 -18 92 -13"/>
  <path fill="#fff" d="M22 -12Q38 -16 52 -6 50 2 26 0 18 -2 22 -12ZM138 -12Q122 -16 108 -6 110 2 134 0 142 -2 138 -12Z"/>
  <g class="breathe"><path fill="${top}" d="M48 -38L46 -88Q48 -108 68 -111L80 -104 92 -111Q112 -108 114 -88L112 -38Q80 -28 48 -38Z"/>${detail}${arms(shade, skin)}${at(80, -146, head, size)}</g>`;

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

const child = (x, look, scale = 0.62) =>
  stand(x, { who: 'woman', skin: '#f3c3a0', tone: '#4a2f2a', hair: 'pony', isShort: true, ...look }, scale);

const womanDoctor = (x, r, extra = {}) => stand(x, { ...doctor, face: 'happy', l: ['down'], r, ...extra });
