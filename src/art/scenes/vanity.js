/* Skin care at the mirror. */
/** Evening skin care at her mirror, in mint pyjamas. 260 wide. */
const mirrorGirl = `${atTable({
  hair: bun,
  head: `${girlHead(calmFace, spaBand)}<g fill="#fff"><circle cx="-15" cy="11" r="4"/><circle cx="15" cy="11" r="4"/><circle cy="-15" r="3.500"/><circle cy="7" r="2.500"/></g>`,
  top: '#a8ecd8',
  shade: '#8bdcc5',
  arms: 'M96 -84Q74 -62 90 -52M164 -84Q194 -84 160 -112',
  detail: `${at(130, -99, neckline(SKIN))}<path fill="#fff" d="M117 -101L130 -80 118 -72 106 -92ZM143 -101L130 -80 142 -72 154 -92Z"/><g fill="#fff"><circle cx="130" cy="-68" r="2.500"/><circle cx="130" cy="-56" r="2.500"/></g>`,
})}<circle class="type-1" cx="155" cy="-119" r="7" fill="${SKIN}"/>
  <path fill="#ff9fc6" d="M84 -60H108V-46H84Z"/><path fill="#fff" d="M82 -66H110V-59H82Z"/><circle cx="82" cy="-54" r="7" fill="${SKIN}"/>
  <path stroke="#ffd166" stroke-width="6" d="M220 -46V-70"/><circle cx="220" cy="-102" r="36" fill="#ffd166"/><circle cx="220" cy="-102" r="29" fill="#e4f4ff"/><path stroke="#fff" stroke-width="5" stroke-linecap="round" d="M206 -96L226 -118M214 -88L234 -110"/>
  <path fill="#cdb4ff" d="M18 -46V-76H34V-46Z"/><path fill="#fff" d="M21 -84H31V-76H21Z"/><path fill="#ffd9a0" d="M40 -46V-66H56V-46Z"/><path fill="#8d4f9e" d="M44 -76H52V-66H44Z"/><path fill="#ff8fbd" d="M60 -46V-58H76V-46Z"/>
  <rect x="0" y="-46" width="260" height="9" rx="4" fill="#fff6ee"/><path fill="#ffc3da" d="M8 -37H252V-8H8Z"/><path fill="#fff6ee" d="M14 -8H26L22 2H16ZM234 -8H246L244 2H238Z"/><path fill="none" stroke="#fff" stroke-width="2.500" d="M90 -37V-8M170 -37V-8"/><g fill="#ffd166"><circle cx="49" cy="-22" r="4"/><circle cx="130" cy="-22" r="4"/><circle cx="211" cy="-22" r="4"/></g>`;

const vanityHtml = () => {
  const left = sideWall(150);
  return `${at(200, 34, nightWindow)}<rect ${FULL} y="${BACK_WALL - 9}" height="9" fill="#fff" opacity=".6"/>${floorBoards('#c77bb0')}${left.html}${openDoor(left)}${sideWall(1238).html}
  ${many([84, 150], (y) => at(960, y, shelf) + at(500, y, shelf))}${at(775, 60, neonHeart, 0.85)}
  ${lightString(-420, -14, 150, 20, 40)}${lightString(150, 20, 775, 20, 46)}${lightString(775, 20, 1238, 20, 46)}${lightString(1238, 20, 1700, -14, 40)}
  ${rugAt(330, 286, 150, '#e0ccff')}${byRoomDepth([
    [210, 272, bed('#cdb4ff'), 0.92],
    [172, 252, pottedPlant, 1.1],
    [540, 252, pottedPlant, 1.25],
    [1080, 250, `${table(120, '#ffc3da', 70)}${at(34, -69, tulipVase('#e4d6ff'), 1.05)}`, 1.05],
    [1190, 254, pottedPlant, 1.3],
  ])}${rugAt(775, 312, 260, '#fff0f6')}${at(-140, 380, pottedPlant, 2.2)}${at(1290, 376, pottedPlant, 2.3)}`;
};
