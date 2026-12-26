/* Scenes outside: the Slow Cafe, the beach, the park, a roof under the stars and the river road. */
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
  ${at(562, 206, terrace, 1.1)}`;

const palm = `<path fill="none" stroke="#7a4a7e" stroke-width="13" stroke-linecap="round" d="M0 0Q18 -70 4 -150"/><g fill="none" stroke="#2fa59a" stroke-width="13" stroke-linecap="round"><path d="M4 -152Q-34 -186 -66 -150M4 -152Q-30 -150 -48 -112M4 -152Q44 -190 78 -150M4 -152Q38 -148 54 -108M4 -152Q4 -186 30 -200"/></g>`;
const boat = `<path fill="#fff6ee" d="M0 -10H70L58 6H12Z"/><path fill="#ff9fc6" d="M34 -14V-70L64 -14Z"/><path fill="#ffdf9e" d="M30 -14V-60L6 -14Z"/>`;
const hill = (color, y, wave) => {
  let d = `M${-EDGE} 340V${y}`;
  for (let x = -EDGE; x < 1200 + EDGE; x += 340) d += `q170 ${-wave} 340 0`;
  return `<path fill="${color}" d="${d}V340Z"/>`;
};
const picnic = `<path fill="#ff7fb2" d="M0 0L22 -20H132L154 0Z"/><path fill="#fff" opacity=".45" d="M36 0L52 -20H66L54 0ZM88 0L90 -20H104L106 0Z"/><path fill="#d98a4e" d="M50 -10V-34H92V-10Z"/><path fill="none" stroke="#d98a4e" stroke-width="4" d="M56 -34Q71 -58 86 -34"/><circle cx="112" cy="-16" r="8" fill="#ff6f6f"/>`;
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
  <path fill="#8feae2" d="M610 312L640 284H890L920 312Z"/><path fill="#fff" opacity=".5" d="M680 312L696 284H716L704 312ZM810 312L804 284H824L834 312Z"/>${at(850, 308, picnic, 0.8)}`;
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

/* A roof high above the city, with a telescope */
const telescope = `<path fill="none" stroke="#fff6ee" stroke-width="5" stroke-linecap="round" d="M0 -60L-24 0M0 -60V0M0 -60L24 0"/><g transform="rotate(-32 0 -64)"><rect x="-34" y="-74" width="62" height="19" rx="5" fill="#ff9fc6"/><rect x="26" y="-78" width="22" height="27" rx="5" fill="#ffd166"/><rect x="-46" y="-70" width="14" height="11" rx="3" fill="#8feae2"/></g>`;
const skyStars = () => {
  const random = seededRandom(77);
  return Array.from(
    { length: 60 },
    () =>
      `<circle cx="${(random() * 2100 - 450).toFixed()}" cy="${(random() * 130).toFixed()}" r="${(0.8 + random() * 1.8).toFixed(1)}" fill="#fff"/>`,
  ).join('');
};
const roofHtml =
  () => `${skyStars()}<path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" d="M930 30L1000 8"/><circle cx="930" cy="30" r="4" fill="#fff"/><circle cx="600" cy="54" r="26" fill="#fff1b8"/><circle cx="600" cy="54" r="46" fill="#fff1b8" opacity=".18"/>
  ${farBuildings(61, FLOOR, 30, 110, 'far-2')}${farBuildings(13, FLOOR, 14, 66, 'far-1')}
  <path class="rail" d="M${-EDGE} 212H${1200 + EDGE}M${-EDGE} 236H${1200 + EDGE}${many(
    Array.from({ length: 36 }, (_, i) => i * 60 - 450),
    (x) => `M${x} 212V${FLOOR}`,
  )}"/>
  <rect ${FULL} y="${FLOOR}" height="90" fill="#4a3a8c"/><path stroke="#5d4ca6" stroke-width="3" d="M${-EDGE} 286H${1200 + EDGE}M${-EDGE} 314H${1200 + EDGE}"/>
  ${lampRow([-260, 40, 540, 1060, 1420], FLOOR + 6, 170)}<ellipse cx="790" cy="312" rx="230" ry="20" fill="#ffb8a0"/><ellipse cx="790" cy="312" rx="196" ry="14" fill="#ffd9c6"/>
  ${at(1000, 306, telescope)}${at(320, 300, telescope)}${many([590, 180, 1180], (x) => at(x, 318, flowers))}${at(100, 304, cat)}`;

/* The river road at sunset, under the blossom trees */
const rideHtml = () => {
  const random = seededRandom(37);
  const glints = Array.from(
    { length: 40 },
    (_, i) =>
      `<rect class="ripple g${i % 5}" x="${(random() * 2100 - 450).toFixed()}" y="${(186 + random() * 46).toFixed()}" width="${(14 + random() * 44).toFixed()}" height="2.5" rx="1"/>`,
  );
  return `${farBuildings(71, 180, 24, 110, 'far-2')}${farBuildings(5, 180, 12, 60, 'far-1')}<rect ${FULL} y="178" height="70" fill="#5a63c8"/>${glints.join('')}
  <path fill="none" stroke="#fff0f6" stroke-width="6" d="M${-EDGE} 178H${1200 + EDGE}M160 178Q340 40 520 178M520 178Q700 40 880 178M880 178Q1060 40 1240 178"/>
  <rect ${FULL} y="240" height="110" fill="#57c9a0"/>${many([-330, -90, 150, 390, 610, 1030, 1270, 1510], (x, i) => at(x, 262, tree(i % 3 ? 'pink' : 'violet'), 1.35))}
  <rect class="pavement" ${FULL} y="272" height="70"/><path class="lane-marks moving" d="M${-EDGE} 322H${1200 + EDGE}"/>${many([40, 260, 500, 1080, 1290], (x) => at(x, 270, flowers))}`;
};
