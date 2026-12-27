/* Boards, calendars, clocks and signs. */
const board = (w, h, inside, colour = '#fffaf2', frame = '#c98d5e') =>
  `<rect x="0" y="0" width="${w}" height="${h}" rx="7" fill="${frame}"/><rect x="6" y="6" width="${w - 12}" height="${h - 12}" rx="3" fill="${colour}"/>${inside}`;

const calendar = (marks, title = 'THIS MONTH') =>
  board(
    170,
    130,
    `<path fill="#ff7f9d" d="M6 6H164V32H6Z"/>${word(85, 25, title, 15)}${Array.from({ length: 21 }, (_, i) => `<rect x="${14 + (i % 7) * 20.5}" y="${40 + Math.floor(i / 7) * 27}" width="17" height="22" rx="3" fill="#ffe9f0"/>${marks(i, 22.5 + (i % 7) * 20.5, 51 + Math.floor(i / 7) * 27) || ''}`).join('')}`,
  );

const clock = (text) =>
  `<circle r="30" fill="#fff6ee" stroke="#ff9fc6" stroke-width="6"/><path stroke="${DARK}" stroke-width="3.500" stroke-linecap="round" d="M0 0V-17M0 0L12 7"/>${text ? badge(0, 48, text) : ''}`;

const poster = (inside, colour = '#fff') => board(84, 104, inside, colour, '#fff6ee');

const signpost = (rows) =>
  `<path stroke="#a8643f" stroke-width="9" stroke-linecap="round" d="M0 0V-196"/>${rows
    .map(([text, side, colour], i) => {
      const w = textUnits(sceneWords(text)) * 8.6 + 26;
      const y = -188 + i * 38;
      return `<path fill="${colour}" d="${side > 0 ? `M-10 ${y}H${w}l13 14 -13 14H-10Z` : `M10 ${y}H${-w}l-13 14 13 14H10Z`}"/>${word(side > 0 ? w / 2 - 2 : -w / 2 + 2, y + 19, text, 15)}`;
    })
    .join('')}`;

const picture = (x, inside, colour) =>
  at(
    x,
    66,
    board(
      116,
      92,
      `<svg x="6" y="6" width="104" height="80" viewBox="0 0 104 80"><rect width="104" height="80" fill="${colour}"/>${inside}</svg>`,
      '#fff',
      '#e0b050',
    ),
  );

const eyeChart = poster(
  `${word(42, 34, 'E', 28, DARK)}${word(42, 56, 'F P', 18, DARK)}${word(42, 74, 'T O Z', 13, DARK)}${word(42, 90, 'L P E D', 9, DARK)}`,
);

const neonHeart = `<path fill="none" stroke="#ff4f98" stroke-width="13" opacity=".3" d="M0 44Q-62 4 -40 -26 -18 -46 0 -14 18 -46 40 -26 62 4 0 44Z"/><path fill="none" stroke="#ffe3ef" stroke-width="5" stroke-linejoin="round" d="M0 44Q-62 4 -40 -26 -18 -46 0 -14 18 -46 40 -26 62 4 0 44Z"/>`;
