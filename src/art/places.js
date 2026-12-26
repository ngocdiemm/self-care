/* Five places in the city. Each tab opens one: its sky, its light, its people and what floats in the air. */
const PLACE_HEIGHT = 340;
const FLOOR = 262;

const flowers = [0, 14, 28, 42, 56]
  .map(
    (x, i) =>
      `<path stroke="#57c9a0" stroke-width="3" d="M${x} 0V-14"/><circle class="g${i % 5}" cx="${x}" cy="-18" r="6"/>`,
  )
  .join('');

const cafe = `<path fill="url(#wall-skin)" d="M0 0V-150H230V0Z"/><path class="marquee b0" d="M0 0V-150H230V0"/><path class="marquee b1" stroke-dashoffset="6" d="M0 0V-150H230V0"/>
  <rect x="18" y="-92" width="120" height="66" rx="6" fill="#ffe3a3"/><rect x="156" y="-96" width="54" height="96" rx="6" fill="#ffd07f"/>
  <path fill="#7a3a6b" d="M34 -26V-50H48V-26ZM104 -26V-58Q112 -66 120 -58V-26ZM18 -30H138V-24H18Z"/><circle cx="76" cy="-78" r="9" fill="#fff"/><path stroke="#7a3a6b" stroke-width="2" d="M76 -92V-86"/>
  ${[0, 1, 2, 3, 4, 5, 6].map((i) => `<path fill="${i % 2 ? '#fff6ee' : '#ff7fb2'}" d="M${i * 34 - 4} -112H${i * 34 + 30}V-96Q${i * 34 + 13} -84 ${i * 34 - 4} -96Z"/>`).join('')}
  <text class="sign gold-sign" x="115" y="-124">SLOW CAFE</text>`;

const many = (list, draw) => list.map(draw).join('');
const lampRow = (xs, y, height) =>
  many(
    xs,
    (x, i) =>
      (xs[i + 1] ? lightString(x, y - height + 6, xs[i + 1], y - height + 6, 30) : '') +
      at(x, y, lamp(height)),
  );

const bookshelf = `<rect x="0" y="-190" width="130" height="190" rx="6" fill="#6d3f96"/>${many([-134, -78, -22], (y) => `<rect x="8" y="${y - 48}" width="114" height="48" fill="#4c2a78"/>${many([0, 1, 2, 3, 4, 5, 6], (i) => `<rect class="g${(i - y) % 5}" x="${14 + i * 14}" y="${y - 28 - ((i * 7) % 14)}" width="10" height="${28 + ((i * 7) % 14)}" rx="2"/>`)}`)}`;
const hangingPlant = `<path stroke="#fff6ee" stroke-width="2" d="M0 0V54"/><path fill="#ff9a76" d="M-16 54H16L10 76H-10Z"/><path fill="none" stroke="#57c9a0" stroke-width="6" stroke-linecap="round" d="M-10 56Q-28 70 -24 100M0 56Q-4 84 2 112M10 56Q28 70 22 94"/>`;

const palm = `<path fill="none" stroke="#7a4a7e" stroke-width="13" stroke-linecap="round" d="M0 0Q18 -70 4 -150"/><g fill="none" stroke="#2fa59a" stroke-width="13" stroke-linecap="round"><path d="M4 -152Q-34 -186 -66 -150M4 -152Q-30 -150 -48 -112M4 -152Q44 -190 78 -150M4 -152Q38 -148 54 -108M4 -152Q4 -186 30 -200"/></g>`;
const boat = `<path fill="#fff6ee" d="M0 -10H70L58 6H12Z"/><path fill="#ff9fc6" d="M34 -14V-70L64 -14Z"/><path fill="#ffdf9e" d="M30 -14V-60L6 -14Z"/>`;
const hill = (color, y, wave) => {
  let d = `M${-EDGE} 340V${y}`;
  for (let x = -EDGE; x < 1200 + EDGE; x += 340) d += `q170 ${-wave} 340 0`;
  return `<path fill="${color}" d="${d}V340Z"/>`;
};
const picnic = `<path fill="#ff7fb2" d="M0 0L22 -20H132L154 0Z"/><path fill="#fff" opacity=".45" d="M36 0L52 -20H66L54 0ZM88 0L90 -20H104L106 0Z"/><path fill="#d98a4e" d="M50 -10V-34H92V-10Z"/><path fill="none" stroke="#d98a4e" stroke-width="4" d="M56 -34Q71 -58 86 -34"/><circle cx="112" cy="-16" r="8" fill="#ff6f6f"/>`;
const curtain = (flip) =>
  `<g transform="scale(${flip} 1)"><path fill="#d6407f" d="M0 0H120Q100 120 40 160 60 200 50 262H0Z"/><path fill="none" stroke="#a82a66" stroke-width="5" d="M24 0Q24 100 14 160V262M56 0Q52 100 28 158 38 200 34 262M90 0Q78 100 38 156"/><path fill="#ffd166" d="M0 152H48V164H0Z"/></g>`;

const roomHtml =
  () => `${farBuildings(53, FLOOR, 60, 190, 'far-2')}${farBuildings(91, FLOOR, 24, 110, 'far-1')}
  <g class="frame"><path d="M${-EDGE} 40H${1200 + EDGE}M${-EDGE} 120H${1200 + EDGE}${many([-440, -240, -40, 160, 360, 560, 760, 960, 1160, 1360, 1560], (x) => `M${x} 40V${FLOOR}`)}"/></g>
  ${many([-440, -40, 360, 760, 1160], (x, i, all) => (all[i + 1] ? lightString(x, 44, all[i + 1], 44, 44) : ''))}
  <rect ${FULL} y="${FLOOR}" height="90" fill="#7d4a94"/><path stroke="#6a3b83" stroke-width="3" d="M${-EDGE} 282H${1200 + EDGE}M${-EDGE} 308H${1200 + EDGE}"/>
  <ellipse cx="780" cy="306" rx="230" ry="20" fill="#ff9fc6"/><ellipse cx="780" cy="306" rx="190" ry="14" fill="#ffc3da"/>
  ${at(200, FLOOR + 8, bookshelf)}${at(985, FLOOR + 8, bookshelf)}${at(-240, FLOOR + 8, bookshelf)}${at(1400, FLOOR + 8, bookshelf)}${many([460, 900, 60, 1260], (x) => at(x, 40, hangingPlant))}
  ${at(560, FLOOR + 40, lamp(170))}${at(500, FLOOR + 34, cat, 1.1)}`;

const cafeHtml = () => `${farBuildings(53, 236, 60, 170, 'far-2')}${farBuildings(91, 236, 24, 100, 'far-1')}
  ${many(
    [
      [60, 'violet'],
      [250, 'pink'],
      [430, 'gold'],
      [1160, 'pink'],
      [1340, 'violet'],
      [-150, 'pink'],
    ],
    ([x, tone]) => at(x, 240, tree(tone), 1.25),
  )}
  ${at(884, 240, cafe)}${lampRow([-320, -40, 340, 560, 850, 1240, 1500], 240, 134)}${road(236)}
  <path fill="#ffb3cf" d="M596 242V214H834V242Z"/><path fill="#ff8fbd" d="M568 206H842V216H568Z"/>${at(792, 208, flowers, 0.7)}`;

const seaHtml = () => {
  const random = seededRandom(31);
  const waves = Array.from({ length: 70 }, (_, i) => {
    const y = 168 + random() * 84;
    return `<rect class="ripple g${i % 5}" x="${(random() * 2100 - 450).toFixed()}" y="${y.toFixed()}" width="${(12 + (y - 160) * random()).toFixed()}" height="2.5" rx="1"/>`;
  });
  return `${farBuildings(17, 166, 14, 62, 'far-1')}<rect ${FULL} y="164" height="180" fill="#2a56a8"/><path fill="#fff3da" opacity=".35" d="M690 164H730L790 262H630Z"/>${waves.join('')}
  ${at(420, 200, boat, 0.8)}${at(960, 190, boat, 0.6)}
  <path fill="#ffc9a3" d="M${-EDGE} 340V262Q100 226 500 250T1200 246 1700 250V340Z"/><path fill="none" stroke="#fff" stroke-width="5" opacity=".7" d="M${-EDGE} 260Q100 224 500 248T1200 244 1700 248"/>
  ${at(300, 290, palm, 1.1)}${at(1080, 288, palm, 1.15)}${at(-120, 290, palm, 1.2)}${at(1420, 290, palm)}
  ${lightString(312, 128, 570, 160, 40)}${lightString(570, 160, 1084, 120, 60)}${at(570, 296, lamp(140))}
  <path fill="#8feae2" d="M610 312L640 284H890L920 312Z"/><path fill="#fff" opacity=".5" d="M680 312L696 284H716L704 312ZM810 312L804 284H824L834 312Z"/>${at(860, 306, picnic, 0.8)}`;
};

const kite = `<path fill="#ff7fb2" d="M0 -30L22 0 0 34 -22 0Z"/><path fill="#ffdf9e" d="M0 -30L22 0H0ZM0 34L-22 0H0Z"/><path fill="none" stroke="#fff" stroke-width="2" d="M0 34Q-16 70 10 100T0 160"/>`;
const swing = `<path fill="none" stroke="#fff6ee" stroke-width="7" stroke-linecap="round" d="M0 0L22 -130H130L152 0"/><path fill="none" stroke="#fff6ee" stroke-width="2.5" d="M56 -130V-34M96 -130V-34"/><rect x="48" y="-36" width="56" height="7" rx="3" fill="#ffd166"/>`;
const parkHtml =
  () => `${farBuildings(23, 200, 30, 120, 'far-2')}${hill('#6b6fd6', 210, 70)}${hill('#3fa8a6', 244, 46)}${hill('#57c9a0', 276, 26)}
  ${many(
    [
      [90, 'pink'],
      [300, 'gold'],
      [560, 'violet'],
      [1130, 'pink'],
      [1330, 'gold'],
      [-130, 'violet'],
      [1530, 'pink'],
      [-330, 'gold'],
    ],
    ([x, tone]) => at(x, 268, tree(tone), 1.3),
  )}
  ${at(960, 284, swing)}${at(400, 306, picnic)}${many([600, 900, 1040, 220, 40, 1220], (x, i) => at(x, 312 + (i % 2) * 14, flowers))}
  ${lightString(560, 170, 1130, 166, 60)}${lightString(90, 166, 560, 170, 60)}${at(620, 70, kite, 0.8)}${at(1050, 60, kite, 0.7)}`;

const stageHtml =
  () => `${farBuildings(53, FLOOR, 60, 170, 'far-2')}${farBuildings(91, FLOOR, 24, 100, 'far-1')}
  ${many(
    [
      [60, 'violet'],
      [260, 'pink'],
      [1340, 'pink'],
      [-150, 'gold'],
      [1500, 'violet'],
    ],
    ([x, tone]) => at(x, FLOOR + 4, tree(tone), 1.25),
  )}
  ${lampRow([-320, -40, 160, 400], FLOOR + 4, 134)}${lampRow([1290, 1440, 1660], FLOOR + 4, 134)}
  <rect class="pavement" ${FULL} y="${FLOOR}" height="90"/><path fill="#5a2a80" d="M480 0H1190V${FLOOR}H480Z"/>
  <path fill="#fff1b8" opacity=".2" d="M760 0H860L980 ${FLOOR}H640Z"/>${many([0, 1, 2, 3, 4, 5, 6, 7, 8, 9], (i) => `<path fill="${i % 2 ? '#d6407f' : '#ff6fa8'}" d="M${480 + i * 71} 0h71v30q-35 26 -71 0Z"/>`)}
  ${at(480, 0, curtain(1))}${at(1190, 0, curtain(-1))}${lightString(500, 40, 835, 40, 60)}${lightString(835, 40, 1170, 40, 60)}
  <path fill="#ffb27a" d="M450 ${FLOOR}H1220V${FLOOR + 40}H450Z"/><path fill="#e08a5c" d="M450 ${FLOOR + 40}H1220V${FLOOR + 62}H450Z"/><path class="marquee b1" d="M460 ${FLOOR + 51}H1212"/><path class="marquee b0" stroke-dashoffset="6" d="M460 ${FLOOR + 51}H1212"/>
  ${at(610, FLOOR + 30, flowers)}${at(1010, FLOOR + 30, flowers)}`;

/* scene: the drawing, actor: [who, x, ground, scale], drift: what floats, and which way */
const PLACES = {
  room: { scene: roomHtml, actor: ['working', 640, 306, 1], hero: ['working', 366, 0.62], drift: 'glow' },
  cafe: {
    scene: cafeHtml,
    actor: ['chill', 585, 210, 0.92],
    hero: ['chill', 340, 0.62],
    drift: 'petal',
    traffic: true,
  },
  sea: { scene: seaHtml, actor: ['chill', 640, 304, 1], hero: ['chill', 340, 0.62], drift: 'bubble' },
  park: { scene: parkHtml, actor: ['friends', 670, 318, 1], hero: ['friends', 370, 0.62], drift: 'balloon' },
  stage: { scene: stageHtml, actor: ['piano', 680, 296, 1.05], hero: ['piano', 352, 0.62], drift: 'note' },
};

/* Every tab has its own place; the topics inside a tab change it again. */
const PLACE_OF_TAB = {
  mental: ['room', 'sea', 'stage'],
  skin: ['cafe', 'room'],
  body: ['sea', 'stage'],
  physical: ['park', 'cafe'],
  saved: ['stage'],
};
const placeOf = (tab, group = 0) => PLACE_OF_TAB[tab][group];

const placeHtml = (place) => {
  const { scene, actor, traffic } = PLACES[place];
  const [name, x, y, scale] = actor;
  return `<div class="street" aria-hidden="true"><svg viewBox="0 0 1200 ${PLACE_HEIGHT}">${scene()}</svg>${actorHtml(name, x, y, scale, PLACE_HEIGHT)}${traffic ? trafficHtml(9) : ''}</div>`;
};

const DRIFT = {
  glow: '<circle cx="10" cy="10" r="4"/><circle cx="10" cy="10" r="9" opacity=".3"/>',
  petal: '<path d="M10 1Q19 8 10 19 1 8 10 1Z"/>',
  bubble:
    '<circle cx="10" cy="10" r="8" fill-opacity=".25" stroke="#fff" stroke-width="1.4"/><path fill="none" stroke="#fff" stroke-width="1.6" d="M6 8Q7 5 10 5"/>',
  balloon:
    '<path d="M10 1Q17 1 17 7 17 12 10 15 3 12 3 7 3 1 10 1Z"/><path fill="none" stroke="#fff" stroke-width=".7" d="M10 15Q8 17 10 20"/>',
  note: '<path d="M7 3L17 1V14A3.2 2.6 0 1 1 15 12V5L9 6.2V16A3.2 2.6 0 1 1 7 14Z"/>',
};

/** Small things floating through the air of a place. */
const driftHtml = (place, count) => {
  const { drift } = PLACES[place];
  const random = seededRandom(41);
  return `<div class="drift ${drift}" aria-hidden="true">${Array.from({ length: count }, (_, i) => {
    const seconds = 11 + random() * 10;
    return `<i style="left:${(random() * 98).toFixed(1)}%;animation-duration:${seconds.toFixed(1)}s;animation-delay:-${(random() * seconds).toFixed(1)}s"><svg class="g${i % 5}" viewBox="0 0 20 20" width="${(16 + random() * 16).toFixed()}">${DRIFT[drift]}</svg></i>`;
  }).join('')}</div>`;
};

/** Soft out-of-focus lights behind the text. */
const bokehHtml = (count) => {
  const random = seededRandom(19);
  return `<div class="bokeh" aria-hidden="true">${Array.from({ length: count }, (_, i) => {
    const size = 24 + random() * 90;
    return `<i class="g${i % 5}" style="left:${(random() * 100).toFixed(1)}%;top:${(random() * 90).toFixed(1)}%;width:${size.toFixed()}px"></i>`;
  }).join('')}</div>`;
};
