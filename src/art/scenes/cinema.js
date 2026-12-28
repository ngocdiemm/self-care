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

const cinemaHtml = () => {
  const left = sideWall(150);
  return `${at(200, 40, nightWindow)}<rect ${FULL} y="${BACK_WALL - 9}" height="9" fill="#fff0e4" opacity=".55"/>${floorBoards('#6b3b56')}${left.html}${openDoor(left)}${sideWall(1238).html}
  <path fill="#ffb84d" opacity=".12" d="M930 262H1090L1230 346H690Z"/>${lightString(-440, -14, 150, 22, 26)}${lightString(150, 22, 560, 20, 30)}${lightString(1130, 20, 1700, -10, 34)}
  ${byRoomDepth([
    [178, 250, pottedPlant, 1.2],
    [1160, 254, pottedPlant, 1.3],
    [330, 262, `${table(190, '#a8646f', 60)}${at(20, -60, openBook, 0.9)}${at(120, -72, mug)}${at(84, -59, tulipVase('#ffd9c6'), 0.75)}`, 1],
  ])}
  ${rugAt(800, 314, 340, '#f3d9c6')}
  ${at(1010, 266, fireplace, 0.98)}${at(900, 14, film)}
  <path fill="#fff6d8" opacity=".13" d="M508 152L900 14V132Z"/><path fill="#7a4636" d="M452 184H516V192H452ZM460 192H468V276H460ZM500 192H508V276H500Z"/><rect x="458" y="140" width="50" height="44" rx="8" fill="#fff6ee"/><circle cx="502" cy="154" r="8" fill="#ffe3a3"/>
  ${at(556, 236, sofa)}${at(822, 240, popcorn)}${at(-150, 382, pottedPlant, 2.2)}${at(1330, 380, pottedPlant, 2.3)}`;
};
