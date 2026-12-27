/* Small signs: hearts, stars, ticks and crosses. */
const HEART_PATH = 'M0 6Q-9 -1 -5 -5 -2 -7 0 -3 2 -7 5 -5 9 -1 0 6Z';

const STAR_PATH = 'M10 0Q11 9 20 10 11 11 10 20 9 11 0 10 9 9 10 0Z';

const sparkle = (style = '') =>
  `<svg class="sparkle" viewBox="0 0 20 20" style="${style}" aria-hidden="true"><path d="${STAR_PATH}"/></svg>`;

const heart = (x, y, scale = 1, colour = '#ff7fa8') =>
  at(x, y, `<path fill="${colour}" d="${HEART_PATH}"/>`, scale);

const tick = (x, y, colour = '#3fae86') =>
  `<path fill="none" stroke="${colour}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" d="M${x - 5} ${y}L${x - 1} ${y + 4} ${x + 6} ${y - 5}"/>`;

const crossMark = (x, y, r = 5, colour = '#e8566f') =>
  `<path stroke="${colour}" stroke-width="3" stroke-linecap="round" d="M${x - r} ${y - r}L${x + r} ${y + r}M${x + r} ${y - r}L${x - r} ${y + r}"/>`;

const star = (x, y, r = 10, colour = '#ffd166') =>
  at(
    x,
    y,
    `<path fill="${colour}" d="M0 -10L3 -3 10 -3 4.500 2 6.500 9 0 5 -6.500 9 -4.500 2 -10 -3 -3 -3Z"/>`,
    r / 10,
  );

const line = (d, colour = DARK, width = 2.2) =>
  `<path fill="none" stroke="${colour}" stroke-width="${width}" stroke-linecap="round" d="${d}"/>`;

const lines = (x, y, w, n, gap = 9, colour = '#b9a7c9') =>
  `<path stroke="${colour}" stroke-width="2.200" stroke-linecap="round" d="${Array.from({ length: n }, (_, i) => `M${x} ${y + i * gap}H${x + w - (i % 2) * w * 0.3}`).join('')}"/>`;

const spots = (points, colour = '#e8566f', r = 2.6) =>
  many(points, ([x, y]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${colour}"/>`);

const starPatch = (x, y, colour = '#ffd166') => star(x, y, 5, colour);

const greenCross =
  '<rect x="-20" y="-20" width="40" height="40" rx="9" fill="#fff"/><path fill="#3fae86" d="M-5 -14H5V-5H14V5H5V14H-5V5H-14V-5H-5Z"/>';
