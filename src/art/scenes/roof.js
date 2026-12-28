/* A date under the stars. */
/** Tea for two under the stars. 270 wide. */
const starryDate = `${at(118, 0, sitting({ head: boyHead, size: 0.9, skin: '#f5c49f', top: '#2f6b52', shade: '#285c47', legs: '#4a5a8c', crease: '#35426e', detail: at(80, -110, hood('#2f6b52', '#1f4c3a')) }))}
  <g transform="rotate(4 80 0)">${sitting({ hair: looseHair, head: `<g transform="rotate(7)">${girlHead(happyFace, hairClips)}</g>`, top: '#fff0d9', shade: '#f2d9b4', legs: '#8fb4ec', crease: '#6a90cf', detail: '<path fill="#ff9fc6" d="M64 -118Q80 -110 96 -118L99 -102Q80 -92 61 -102ZM62 -104L56 -70H70L74 -100Z"/>' })}</g>
  <path fill="#ff8fa8" d="M4 6Q0 -26 34 -28 130 -16 236 -28 274 -26 272 6Z"/><path fill="none" stroke="#fff" stroke-width="3" opacity=".6" d="M4 -4Q130 6 272 -4M60 -26L56 6M130 -22V6M206 -25L212 6"/>`;

const roofHtml =
  () => `${skyStars()}<path fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" d="M930 30L1000 8"/><circle cx="930" cy="30" r="4" fill="#fff"/><circle cx="600" cy="54" r="26" fill="#fff1b8"/><circle cx="600" cy="54" r="46" fill="#fff1b8" opacity=".18"/>
  ${farBuildings(61, 236, 30, 110, 'far-2')}${farBuildings(13, 240, 14, 62, 'far-1')}
  ${floorBoards('#4a3a8c', { top: 240, x: 780, gap: 40 })}<path class="rail" d="M${-EDGE} 200H${1200 + EDGE}M${-EDGE} 220H${1200 + EDGE}${many(everyFrom(-480, 1680, 48), (x) => `M${x} 200V242`)}"/>
  ${lightString(-200, 60, 100, 78, 34)}${lightString(100, 78, 470, 130, 36)}${lightString(470, 130, 1070, 130, 60)}${lightString(1070, 130, 1290, 64, 34)}
  ${byRoomDepth([
    [470, 248, lamp(170), 1.05],
    [1070, 248, lamp(170), 1.05],
    [390, 250, chatting(4, 3), 0.92],
    [560, 252, pottedPlant, 1.05],
    [1130, 254, stand(0, someone(5, { l: ['out'], r: ['up'] }), 1, 0).html, 0.92],
    [1184, 252, telescope, 1.2],
    [190, 272, tableForTwo(0, 1, '#8f7fe0'), 0.92],
    [20, 262, pottedPlant, 1.3],
  ])}
  ${rugAt(790, 314, 260, '#ffd9c6')}${at(1010, 312, telescope, 1.1)}${at(390, 322, cat, 1.1)}${at(600, 312, `<g transform="rotate(-68)">${tulipBouquet()}</g>`, 0.85)}${at(-40, 386, pottedPlant, 2.2)}${at(1290, 380, pottedPlant, 2.3)}`;
