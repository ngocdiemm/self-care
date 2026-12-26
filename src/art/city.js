/* The skyline: four buildings by a river at dusk. Every guide is a window, lit when it has been read. */
const GROUND = 432;
const EDGE = 500; /* the city goes on beyond the picture, for wide screens */

/** Same "random" city on every visit. */
const seededRandom = (seed) => () => (seed = (seed * 16807) % 2147483647) / 2147483647;

const farBuildings = (seed, minHeight, maxHeight, className) => {
  const random = seededRandom(seed);
  let html = '';
  for (let x = -EDGE; x < 1200 + EDGE;) {
    const width = 38 + random() * 52;
    const height = minHeight + random() * (maxHeight - minHeight);
    const top = GROUND - height;
    html += `<rect x="${x.toFixed()}" y="${top.toFixed()}" width="${width.toFixed()}" height="${height.toFixed()}"/>`;
    for (let wx = x + 8; wx < x + width - 9; wx += 11)
      for (let wy = top + 10; wy < GROUND - 14; wy += 15)
        if (random() > 0.72)
          html += `<rect class="dot" x="${wx.toFixed()}" y="${wy.toFixed()}" width="4" height="6"/>`;
    x += width + random() * 8;
  }
  return `<g class="${className}">${html}</g>`;
};

/* x, width and height of each building, columns of windows, and its roof (drawn from the top left corner) */
const BUILDINGS = {
  skin: { x: 556, width: 112, height: 196, columns: 2, roof: 'M0 0a56 46 0 0 1 112 0Z', signY: -58 },
  mental: {
    x: 688,
    width: 154,
    height: 318,
    columns: 5,
    roof: 'M22 0V-16H50V-30H72L77 -66L82 -30H104V-16H132V0Z',
    signY: -72,
  },
  body: {
    x: 862,
    width: 112,
    height: 236,
    columns: 2,
    roof: 'M14 0V-14H98V0ZM30 -14V-26H82V-14Z',
    signY: -36,
  },
  physical: { x: 994, width: 118, height: 172, columns: 2, roof: 'M0 0V-12L118 -44V0Z', signY: -52 },
};

const windowsOf = (district, { width, height, columns }) => {
  const guides = guidesOf(district);
  const rows = guides.length / columns;
  const stepX = (width - 16) / columns;
  const stepY = (height - 40) / rows;
  return guides
    .map((guide, i) => {
      const x = 8 + (i % columns) * stepX + stepX * 0.16;
      const y = 14 + Math.floor(i / columns) * stepY;
      return `<rect class="window${isLit(guide) ? ' lit' : ''}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(stepX * 0.68).toFixed(1)}" height="${(stepY * 0.62).toFixed(1)}" rx="3"/>`;
    })
    .join('');
};

const buildingHtml = (district) => {
  const { id, title, sign } = district;
  const shape = BUILDINGS[id];
  const guides = guidesOf(district);
  return `<a class="building ${id}" href="#${id}" aria-label="${title}: ${countLit(guides)} of ${guides.length} windows lit">
    <g transform="translate(${shape.x} ${GROUND - shape.height})">
      <path class="wall" d="${shape.roof}"/><rect class="wall" width="${shape.width}" height="${shape.height}"/>
      ${windowsOf(district, shape)}
      <text class="sign" x="${shape.width / 2}" y="${shape.signY}">${sign}</text>
    </g></a>`;
};

const tram = `<g class="tram"><rect width="150" height="24" rx="9"/>${[10, 32, 54, 76, 98, 120]
  .map((x) => `<rect class="tram-window" x="${x}" y="6" width="17" height="10" rx="3"/>`)
  .join('')}</g>`;

const ripples = () => {
  const random = seededRandom(77);
  return Array.from({ length: 34 }, (_, i) => {
    const width = 20 + random() * 80;
    return `<rect class="ripple r${i % 4}" x="${(random() * 1180).toFixed()}" y="${(452 + random() * 100).toFixed()}" width="${width.toFixed()}" height="2.5" rx="1"/>`;
  }).join('');
};

const cityHtml = () => `<svg class="city" viewBox="0 0 1200 560" role="group" aria-label="Bling City skyline">
  <circle class="moon-glow" cx="506" cy="84" r="58"/><circle class="moon" cx="506" cy="84" r="27"/>
  ${farBuildings(11, 90, 230, 'far-2')}${farBuildings(29, 50, 150, 'far-1')}
  <g id="towers">${DISTRICTS.map(buildingHtml).join('')}</g>
  <rect class="water" x="${-EDGE}" y="${GROUND}" width="${1200 + 2 * EDGE}" height="${560 - GROUND}"/>
  <svg y="${GROUND}" width="1200" height="${560 - GROUND}" viewBox="0 ${GROUND} 1200 ${560 - GROUND}" aria-hidden="true"><use class="reflection" href="#towers" transform="translate(0 ${GROUND * 2}) scale(1 -1)"/>${ripples()}</svg>
  <rect class="quay" x="${-EDGE}" y="${GROUND - 4}" width="${1200 + 2 * EDGE}" height="12"/>
  <g transform="translate(0 ${GROUND - 28})" aria-hidden="true">${tram}</g></svg>`;
