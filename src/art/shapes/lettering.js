/* Words inside the pictures: plain, in bubbles, in thoughts and on badges. */
/** One line of text. Words of a scene are written in English and translated in content/words/scenes.js;
    a longer translation gets a little smaller, so that it still fits on its sign. */
const word = (x, y, text, size = 14, colour = '#fff', more = '') => {
  const words = sceneWords(text);
  const fit = Math.min(1, (textUnits(text) * 1.25 + 1) / textUnits(words));
  return `<text class="word" x="${x}" y="${y}" font-size="${(size * fit).toFixed(1)}" fill="${colour}" ${more}>${words}</text>`;
};
const FROM_LEFT = 'style="text-anchor:start"';

/** A speech bubble with its middle at (x, y). The tail points to (tx, ty). */
const speech = (x, y, w, h, inside, tx, ty, colour = '#fff') =>
  `<path fill="${colour}" d="M${x - 8} ${y}L${tx} ${ty} ${x + 8} ${y}Z"/><rect x="${x - w / 2}" y="${y - h / 2}" width="${w}" height="${h}" rx="${Math.min(16, h / 2)}" fill="${colour}"/>${at(x, y, inside)}`;

const says = (x, y, text, tx, ty, size = 15, colour = '#3a2350') => {
  const rows = sceneWords(text).split('|');
  const w = Math.max(...rows.map((row) => textUnits(row))) * size * 0.52 + 26;
  return speech(
    x,
    y,
    w,
    rows.length * size * 1.15 + 14,
    rows
      .map((row, i) => word(0, size * 0.35 + (i - (rows.length - 1) / 2) * size * 1.15, row, size, colour))
      .join(''),
    tx,
    ty,
  );
};

const thinks = (x, y, inside, tx, ty, colour = '#fff', scale = 1) =>
  `<g fill="${colour}"><circle cx="${tx}" cy="${ty}" r="4"/><circle cx="${(tx * 2 + x) / 3}" cy="${(ty * 2 + y + 20) / 3}" r="6.500"/></g>${at(x, y, `<g fill="${colour}"><circle cx="-26" cy="4" r="20"/><circle cx="-8" cy="-12" r="22"/><circle cx="18" cy="-8" r="21"/><circle cx="32" cy="8" r="17"/><rect x="-32" y="-4" width="66" height="28" rx="14"/></g>${inside}`, scale)}`;

const badge = (x, y, english, colour = '#5b3fa8', size = 14) => {
  const text = sceneWords(english);
  const w = textUnits(text) * size * 0.56 + 22;
  return `<rect x="${x - w / 2}" y="${y - size}" width="${w}" height="${size * 1.75}" rx="${size * 0.85}" fill="${colour}"/>${word(x, y + size * 0.27, text, size)}`;
};
