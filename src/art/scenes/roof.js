/* A date under the stars. */
/** Tea for two under the stars. 270 wide. */
const starryDate = `${at(118, 0, sitting({ head: boyHead, size: 0.9, skin: '#f5c49f', top: '#2f6b52', shade: '#285c47', legs: '#4a5a8c', crease: '#35426e', detail: at(80, -110, hood('#2f6b52', '#1f4c3a')) }))}
  <g transform="rotate(4 80 0)">${sitting({ hair: looseHair, head: `<g transform="rotate(7)">${girlHead(happyFace, hairClips)}</g>`, top: '#fff0d9', shade: '#f2d9b4', legs: '#8fb4ec', crease: '#6a90cf', detail: '<path fill="#ff9fc6" d="M64 -118Q80 -110 96 -118L99 -102Q80 -92 61 -102ZM62 -104L56 -70H70L74 -100Z"/>' })}</g>
  <path fill="#ff8fa8" d="M4 6Q0 -26 34 -28 130 -16 236 -28 274 -26 272 6Z"/><path fill="none" stroke="#fff" stroke-width="3" opacity=".6" d="M4 -4Q130 6 272 -4M60 -26L56 6M130 -22V6M206 -25L212 6"/>`;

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
