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

const vanityHtml =
  () => `<rect ${FULL} y="${FLOOR}" height="90" fill="#c77bb0"/><path stroke="#b2669c" stroke-width="3" d="M${-EDGE} 284H${1200 + EDGE}M${-EDGE} 312H${1200 + EDGE}"/><rect ${FULL} y="${FLOOR - 8}" height="8" fill="#fff" opacity=".6"/>
  <ellipse cx="775" cy="308" rx="240" ry="21" fill="#fff0f6"/><ellipse cx="775" cy="308" rx="204" ry="14" fill="#ffd3e4"/>
  ${at(200, 46, nightWindow)}${at(1290, 46, nightWindow)}${at(-250, 46, nightWindow)}${many([84, 156], (y) => at(960, y, shelf) + at(500, y, shelf))}${at(775, 60, neonHeart, 0.85)}
  ${lightString(-420, 20, 200, 20, 40)}${lightString(200, 20, 775, 20, 46)}${lightString(775, 20, 1250, 20, 46)}${lightString(1250, 20, 1700, 20, 40)}
  ${at(560, FLOOR + 34, pottedPlant)}${at(1060, FLOOR + 20, pottedPlant, 1.15)}`;
