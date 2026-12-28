/* The towers: every guide is a window, lit when it has been read. */
/* The towers stand close together: all of them are drawn a little smaller. */
const TOWER_SIZE = 0.88;
/* x, width and height of each tower, columns of windows, and its roof (drawn from the top left corner) */
const TOWERS = {
  skin: { x: 552, width: 94, height: 196, columns: 2, roof: 'M0 0a47 42 0 0 1 94 0Z', signY: -54 },
  mental: {
    x: 640,
    width: 138,
    height: 346,
    columns: 5,
    roof: 'M18 0V-16H44V-30H64L69 -66L74 -30H94V-16H120V0Z',
    signY: -72,
  },
  money: {
    x: 767,
    width: 92,
    height: 176,
    columns: 2,
    roof: 'M8 0V-12H84V0ZM20 -12L46 -46 72 -12Z',
    signY: -56,
  },
  body: {
    x: 854,
    width: 94,
    height: 236,
    columns: 2,
    roof: 'M12 0V-14H82V0ZM26 -14V-26H68V-14Z',
    signY: -36,
  },
  days: {
    x: 947,
    width: 92,
    height: 194,
    columns: 2,
    roof: 'M-9 0Q12 -4 18 -20H74Q80 -4 101 0ZM10 -20Q28 -24 34 -40H58Q64 -24 82 -20Z',
    signY: -50,
  },
  physical: { x: 1038, width: 94, height: 158, columns: 2, roof: 'M0 0V-12L94 -40V0Z', signY: -48 },
};

const windowsOf = (district, { width, height, columns }) => {
  const guides = guidesOf(district);
  const rows = guides.length / columns;
  const stepX = (width - 20) / columns;
  const stepY = (height - 40) / rows;
  return guides
    .map((guide, i) => {
      const x = 10 + (i % columns) * stepX + stepX * 0.16;
      const y = 14 + Math.floor(i / columns) * stepY;
      return `<rect class="window${isLit(guide) ? ' lit' : ''}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(stepX * 0.68).toFixed(1)}" height="${(stepY * 0.62).toFixed(1)}" rx="3"/>`;
    })
    .join('');
};

const towerHtml = (district) => {
  const { id, title, sign } = district;
  const shape = TOWERS[id];
  const { x, width, height, roof, signY } = shape;
  const guides = guidesOf(district);
  return `<a class="tower ${id}" href="#${id}" aria-label="${say(title)}: ${fill(UI.windowsLit, { lit: countLit(guides), all: guides.length })}">
    <g transform="translate(${x} ${GROUND - height * TOWER_SIZE}) scale(${TOWER_SIZE})">
      <path class="wall" fill="url(#wall-${id})" d="${roof}"/><rect class="wall" fill="url(#wall-${id})" width="${width}" height="${height}"/>
      <path class="marquee b0" d="M0 ${height}V0H${width}V${height}"/><path class="marquee b1" stroke-dashoffset="6" d="M0 ${height}V0H${width}V${height}"/>
      ${windowsOf(district, shape)}
      <text class="sign" x="${width / 2}" y="${signY}">${say(sign)}</text>
    </g></a>`;
};
