/* The river, the bridge of lights and the promenade. */
const bridge = () => {
  const pillars = [-330, 20, 370];
  const spans = pillars.slice(1).map((x, i) => lightString(pillars[i], 318, x, 318, 150));
  return `<g class="bridge">${spans.join('')}${lightString(370, 318, 556, 424, 30)}
    ${pillars.map((x) => `<path d="M${x - 9} 446V312H${x + 9}V446Z"/>`).join('')}<rect x="${-EDGE}" y="420" width="1060" height="9"/></g>`;
};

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
    ${many([-330, -120, 86, 232, 326, 420, 556, 640, 776, 860, 996, 1080, 1206, 1420], (x) => at(x, STREET + 5, flowers, 0.62))}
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
