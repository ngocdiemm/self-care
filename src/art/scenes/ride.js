/* A bicycle ride. */
/** Riding home with flowers in the basket. 200 wide, 230 tall. */
const bikeGirl = `<ellipse cx="96" cy="2" rx="100" ry="6" fill="${DARK}" opacity=".25"/>${wheel(36)}${wheel(158)}<g class="ride-bob">
  <path fill="none" stroke="#6a90cf" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" d="M70 -98L104 -70 100 -24"/><path fill="#fff" d="M92 -26H112Q120 -22 118 -14H92Z"/>
  <path fill="none" stroke="#5fd0c0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" d="M36 -31L64 -80 88 -31H36M64 -80H138L88 -31M134 -96L158 -31"/><path fill="none" stroke="#fff6ee" stroke-width="5" stroke-linecap="round" d="M124 -100H138L134 -92"/><path stroke="${DARK}" stroke-width="8" stroke-linecap="round" d="M52 -90H76"/><circle cx="88" cy="-31" r="7" fill="#ffd166"/>
  <path fill="#e0a468" d="M146 -100H184L178 -72H152Z"/><path stroke="#b97d45" stroke-width="2" d="M150 -91H182M151 -82H180"/><g fill="#57c9a0"><circle cx="156" cy="-103" r="7"/><circle cx="174" cy="-103" r="7"/></g><circle cx="152" cy="-110" r="7" fill="#ff8fbd"/><circle cx="166" cy="-114" r="8" fill="#ffd166"/><circle cx="179" cy="-109" r="7" fill="#fff"/>
  <path class="hair" d="M106 -214Q70 -222 66 -184 60 -160 34 -156 22 -154 12 -160 20 -134 48 -136 78 -138 92 -164Z"/>
  <path fill="${FAIR}" d="M88 -166H104V-142H88Z"/><path fill="#ffe08a" d="M56 -94L70 -134Q76 -152 92 -152 110 -152 110 -134L96 -90Q74 -84 56 -94Z"/>
  <path fill="none" stroke="#8fb4ec" stroke-width="19" stroke-linecap="round" stroke-linejoin="round" d="M70 -94L112 -84 92 -36"/><path fill="#fff" d="M82 -34H104Q113 -30 110 -21H82Z"/>
  <path fill="none" stroke="#f7c95c" stroke-width="13" stroke-linecap="round" stroke-linejoin="round" d="M92 -138Q98 -108 124 -104"/><circle cx="130" cy="-103" r="6.500" fill="${SKIN}"/>
  <path fill="#fff" d="M46 -112Q44 -88 62 -88 78 -90 74 -112Z"/><path fill="none" stroke="#fff" stroke-width="2.500" d="M48 -112L98 -148"/><path fill="${LIPS}" d="M60 -96Q54 -101 57 -104 59 -105 60 -103 61 -105 63 -104 66 -101 60 -96Z"/>
  ${at(100, -184, `<g transform="rotate(4)">${girlHead(happyFace, hairClips)}</g>`, HEAD)}</g>`;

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
