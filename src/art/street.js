/* The quiet corner under every page: a café, a girl with her cup, and the evening traffic. */
const CORNER = 236;

const cafe = `<path fill="url(#wall-skin)" d="M0 0V-150H230V0Z"/><path class="marquee b0" d="M0 0V-150H230V0"/><path class="marquee b1" stroke-dashoffset="6" d="M0 0V-150H230V0"/>
  <rect x="18" y="-92" width="120" height="66" rx="6" fill="#ffe3a3"/><rect x="156" y="-96" width="54" height="96" rx="6" fill="#ffd07f"/>
  <path fill="#7a3a6b" d="M34 -26V-50H48V-26ZM104 -26V-58Q112 -66 120 -58V-26ZM18 -30H138V-24H18Z"/><circle cx="76" cy="-78" r="9" fill="#fff"/><path stroke="#7a3a6b" stroke-width="2" d="M76 -92V-86"/>
  ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path fill="${i % 2 ? '#fff6ee' : '#ff7fb2'}" d="M${i * 34 - 4} -112H${i * 34 + 30}V-96Q${i * 34 + 13} -84 ${i * 34 - 4} -96Z"/>`).join('')}
  <text class="sign skin" x="115" y="-124">SLOW CAFE</text>`;

const flowers = [0, 14, 28, 42, 56]
  .map(
    (x, i) =>
      `<path stroke="#57c9a0" stroke-width="3" d="M${x} 0V-14"/><circle class="g${i % 5}" cx="${x}" cy="-18" r="6"/>`,
  )
  .join('');

const streetHtml = () => `<div class="street" aria-hidden="true"><svg viewBox="0 0 1200 340">
  ${farBuildings(53, CORNER, 60, 170, 'far-2')}${farBuildings(91, CORNER, 24, 100, 'far-1')}
  ${[
    [60, 'violet'],
    [250, 'pink'],
    [430, 'gold'],
    [1160, 'pink'],
    [1340, 'violet'],
    [-150, 'pink'],
  ]
    .map(([x, tone]) => at(x, CORNER + 4, tree(tone), 1.25))
    .join('')}
  ${at(884, CORNER + 4, cafe)}
  ${[-320, -40, 340, 560, 850, 1240, 1500].map((x, i, all) => (all[i + 1] ? lightString(x, CORNER - 128, all[i + 1], CORNER - 128, 30) : '') + at(x, CORNER + 4, lamp(134))).join('')}
  ${road(CORNER)}
  <path fill="#ffb3cf" d="M596 ${CORNER + 6}V${CORNER - 22}H834V${CORNER + 6}Z"/><path fill="#ff8fbd" d="M588 ${CORNER - 30}H842V${CORNER - 20}H588Z"/>
  ${at(640, CORNER - 26, chillGirl, 0.92)}${at(598, CORNER - 30, cat, 0.95)}${at(792, CORNER - 28, flowers, 0.7)}
  </svg>${trafficHtml(9)}</div>`;

/** Soft out-of-focus lights behind the text. */
const bokehHtml = (count) => {
  const random = seededRandom(19);
  return `<div class="bokeh" aria-hidden="true">${Array.from({ length: count }, (_, i) => {
    const size = 24 + random() * 90;
    return `<i class="g${i % 5}" style="left:${(random() * 100).toFixed(1)}%;top:${(random() * 90).toFixed(1)}%;width:${size.toFixed()}px"></i>`;
  }).join('')}</div>`;
};
