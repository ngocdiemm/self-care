/* The skyline: five towers by a river, a bridge of lights and a busy street.
   Every guide is a window of its tower, lit when it has been read. */
const GROUND = 432;
const STREET = 494;
const EDGE = 500; /* the city goes on beyond the picture, for wide screens */
const FULL = `x="${-EDGE}" width="${1200 + 2 * EDGE}"`;

const farBuildings = (seed, ground, minHeight, maxHeight, className) => {
  const random = seededRandom(seed);
  let html = '';
  for (let x = -EDGE; x < 1200 + EDGE;) {
    const width = 38 + random() * 52;
    const height = minHeight + random() * (maxHeight - minHeight);
    const top = ground - height;
    html += `<rect class="tone${Math.floor(random() * 4)}" x="${x.toFixed()}" y="${top.toFixed()}" width="${width.toFixed()}" height="${height.toFixed()}" rx="3"/>`;
    if (random() > 0.7)
      html += `<path class="antenna" d="M${(x + width / 2).toFixed()} ${top.toFixed()}v-22"/>`;
    for (let wx = x + 8; wx < x + width - 9; wx += 11)
      for (let wy = top + 10; wy < ground - 14; wy += 15)
        if (random() > 0.55)
          html += `<rect class="dot g${Math.floor(random() * 5)}" x="${wx.toFixed()}" y="${wy.toFixed()}" width="5" height="7"/>`;
    x += width + random() * 8;
  }
  return `<g class="${className}">${html}</g>`;
};

/* x, width and height of each tower, columns of windows, and its roof (drawn from the top left corner) */
const TOWERS = {
  skin: { x: 554, width: 94, height: 196, columns: 2, roof: 'M0 0a47 42 0 0 1 94 0Z', signY: -54 },
  mental: {
    x: 660,
    width: 138,
    height: 318,
    columns: 5,
    roof: 'M18 0V-16H44V-30H64L69 -66L74 -30H94V-16H120V0Z',
    signY: -72,
  },
  body: {
    x: 810,
    width: 94,
    height: 236,
    columns: 2,
    roof: 'M12 0V-14H82V0ZM26 -14V-26H68V-14Z',
    signY: -36,
  },
  days: {
    x: 916,
    width: 92,
    height: 194,
    columns: 2,
    roof: 'M-9 0Q12 -4 18 -20H74Q80 -4 101 0ZM10 -20Q28 -24 34 -40H58Q64 -24 82 -20Z',
    signY: -50,
  },
  physical: { x: 1020, width: 94, height: 158, columns: 2, roof: 'M0 0V-12L94 -40V0Z', signY: -48 },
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
  return `<a class="tower ${id}" href="#${id}" aria-label="${title}: ${countLit(guides)} of ${guides.length} windows lit">
    <g transform="translate(${x} ${GROUND - height})">
      <path class="wall" fill="url(#wall-${id})" d="${roof}"/><rect class="wall" fill="url(#wall-${id})" width="${width}" height="${height}"/>
      <path class="marquee b0" d="M0 ${height}V0H${width}V${height}"/><path class="marquee b1" stroke-dashoffset="6" d="M0 ${height}V0H${width}V${height}"/>
      ${windowsOf(district, shape)}
      <text class="sign" x="${width / 2}" y="${signY}">${sign}</text>
    </g></a>`;
};

const bridge = () => {
  const pillars = [-330, 20, 370];
  const spans = pillars.slice(1).map((x, i) => lightString(pillars[i], 318, x, 318, 150));
  return `<g class="bridge">${spans.join('')}${lightString(370, 318, 556, 424, 30)}
    ${pillars.map((x) => `<path d="M${x - 9} 446V312H${x + 9}V446Z"/>`).join('')}<rect x="${-EDGE}" y="420" width="1060" height="9"/></g>`;
};

const cloud = (x, y, scale) =>
  at(x, y, '<path d="M0 0Q2 -20 24 -18 32 -40 58 -34 78 -44 90 -22 116 -24 118 0Z"/>', scale);

const river = () => {
  const random = seededRandom(77);
  const ripples = Array.from({ length: 60 }, (_, i) => {
    const width = 16 + random() * 70;
    return `<rect class="ripple g${i % 5}" x="${(random() * 1900 - 350).toFixed()}" y="${(GROUND + 8 + random() * 50).toFixed()}" width="${width.toFixed()}" height="2.4" rx="1"/>`;
  });
  return `<rect class="water" ${FULL} y="${GROUND}" height="66"/><use class="reflection" href="#towers" transform="translate(0 ${GROUND * 2}) scale(1 -1)"/>${ripples.join('')}`;
};

/** Pavement and road; lane marks sit between the two lanes of traffic. */
const road = (top) =>
  `<rect class="pavement" ${FULL} y="${top}" height="14"/><rect class="road" ${FULL} y="${top + 14}" height="140"/><path class="lane-marks" d="M${-EDGE} ${top + 60}H${1200 + EDGE}"/>`;

const promenade = () => {
  const lamps = [-380, -160, 60, 280, 500, 720, 940, 1160, 1380, 1600];
  return `<g class="front">${lamps
    .slice(1)
    .map((x, i) => lightString(lamps[i], STREET - 78, x, STREET - 78, 20))
    .join('')}
    ${lamps.map((x) => at(x, STREET + 4, lamp(84))).join('')}
    ${[
      [-270, 'pink'],
      [-50, 'gold'],
      [170, 'pink'],
      [1270, 'violet'],
      [1490, 'pink'],
    ]
      .map(([x, tone]) => at(x, STREET + 4, tree(tone), 0.8))
      .join('')}</g>`;
};

/* What hangs in the sky of each place */
const balloon = (x, y, scale) =>
  at(
    x,
    y,
    '<path fill="#ff7fb2" d="M0 0Q-42 -34 -42 -62A42 42 0 0 1 42 -62Q42 -34 0 0Z"/><path fill="#ffdf9e" d="M0 0Q-18 -34 -18 -62A18 42 0 0 1 18 -62Q18 -34 0 0Z"/><path fill="none" stroke="#fff6ee" stroke-width="2" d="M-8 -6L-7 14M8 -6L7 14"/><path fill="#a8643f" d="M-10 14H10L8 28H-8Z"/>',
    scale,
  );
const firework = (x, y, r) =>
  at(
    x,
    y,
    `<g class="b${Math.round(x) % 3}">${Array.from({ length: 12 }, (_, i) => {
      const [dx, dy] = [Math.cos((i * Math.PI) / 6), Math.sin((i * Math.PI) / 6)];
      const colour = ['#ffdf9e', '#ff9fc6', '#8feae2'][i % 3];
      return `<path stroke="${colour}" stroke-width="4" stroke-linecap="round" d="M${(dx * r * 0.4).toFixed(1)} ${(dy * r * 0.4).toFixed(1)}L${(dx * r * 0.8).toFixed(1)} ${(dy * r * 0.8).toFixed(1)}"/><circle cx="${(dx * r).toFixed(1)}" cy="${(dy * r).toFixed(1)}" r="3.500" fill="${colour}"/>`;
    }).join('')}</g>`,
  );
const disc = (className, y, r) =>
  `<circle class="${className}-glow" cx="506" cy="${y}" r="${r * 2}"/><circle class="${className}" cx="506" cy="${y}" r="${r}"/>`;
const HEAVENS = {
  room: disc('moon', 84, 27),
  cinema: disc('sun', 150, 40),
  vanity: disc('moon', 70, 32),
  winter: disc('moon', 84, 32),
  studio: disc('sun', 120, 36),
  roof: disc('moon', 70, 36),
  ride: disc('sun', 170, 44),
  sea: '<circle class="moon-glow" cx="506" cy="84" r="52"/><path class="moon" d="M514 54A31 31 0 1 0 536 98 27 27 0 0 1 514 54Z"/>',
  park: disc('sun', 96, 30) + balloon(590, 130, 0.55) + balloon(1150, 120, 0.7),
  kitchen: disc('moon', 84, 27),
  picnic: disc('sun', 110, 34) + balloon(590, 130, 0.55),
  office: disc('sun', 150, 34),
  family: disc('moon', 84, 30),
  square: disc('moon', 80, 30) + firework(420, 130, 46) + firework(612, 70, 34) + firework(1090, 110, 50),
};

const cityHtml = (place) => `<div class="city"><div class="beam one"></div><div class="beam two"></div>
  <svg viewBox="0 0 1200 600" role="group" aria-label="Bling City skyline">
  <g class="heaven">${HEAVENS[place]}</g>
  <g class="clouds">${cloud(330, 250, 1)}${cloud(980, 150, 0.9)}${cloud(-180, 170, 1.2)}${cloud(1240, 230, 1.3)}${cloud(560, 190, 0.6)}</g>
  ${farBuildings(11, GROUND, 90, 230, 'far-2')}${farBuildings(29, GROUND, 50, 150, 'far-1')}
  <g id="towers">${DISTRICTS.map(towerHtml).join('')}</g>
  <svg ${FULL} y="${GROUND}" height="66" viewBox="${-EDGE} ${GROUND} ${1200 + 2 * EDGE} 66" aria-hidden="true">${river()}</svg>
  ${bridge()}${road(STREET)}${promenade()}</svg>${trafficHtml()}</div>`;
