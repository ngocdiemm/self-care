/* The size of the pictures and the helpers every drawing uses. */
/* Helpers for the scenes under the guides: 340 tall, with an indoor floor at 262 */
const PLACE_HEIGHT = 340;

const FLOOR = 262;

const BASE = 318;

const EDGE = 500; /* the city goes on beyond the picture, for wide screens */

const FULL = `x="${-EDGE}" width="${1200 + 2 * EDGE}"`;

/** Same "random" city on every visit. */
const seededRandom = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const at = (x, y, html, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${html}</g>`;

const many = (list, draw) => list.map(draw).join('');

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
