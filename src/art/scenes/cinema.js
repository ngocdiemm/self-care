/* A film by the fire. */
/** Film night in a lilac hoodie, with the cat. */
const filmGirl =
  at(-52, 0, cat) +
  sitting({
    hair: looseHair,
    head: `<g transform="rotate(5)">${girlHead(watchFace, hairClips)}</g>`,
    top: '#cdb4ff',
    shade: '#b597f5',
    legs: '#f3e9e4',
    crease: '#d5c3c0',
    detail: at(80, -110, hood('#cdb4ff', '#a98aec')),
  });

const cinemaHtml =
  () => `<rect ${FULL} y="${FLOOR}" height="90" fill="#6b3b56"/><path stroke="#5a2f4a" stroke-width="3" d="M${-EDGE} 284H${1200 + EDGE}M${-EDGE} 312H${1200 + EDGE}"/><rect ${FULL} y="${FLOOR - 8}" height="8" fill="#fff0e4" opacity=".55"/>
  ${at(180, 46, nightWindow)}${at(-230, 46, nightWindow)}${at(1290, 46, nightWindow)}${lightString(-440, 22, 160, 22, 26)}${lightString(160, 22, 560, 22, 30)}${lightString(1160, 22, 1700, 22, 34)}
  <ellipse cx="800" cy="312" rx="330" ry="20" fill="#f3d9c6"/><ellipse cx="800" cy="312" rx="290" ry="14" fill="#fff0e4"/>
  ${at(1010, FLOOR + 8, fireplace)}${at(900, 14, film)}
  <path fill="#fff6d8" opacity=".13" d="M508 152L900 14V132Z"/><path fill="#7a4636" d="M452 184H516V192H452ZM460 192H468V${FLOOR + 22}H460ZM500 192H508V${FLOOR + 22}H500Z"/><rect x="458" y="140" width="50" height="44" rx="8" fill="#fff6ee"/><circle cx="502" cy="154" r="8" fill="#ffe3a3"/>
  ${at(556, 236, sofa)}${at(822, 240, popcorn)}`;
