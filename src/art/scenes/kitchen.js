/* Pancakes for two. */
const cooking = `<path fill="#b0764f" d="M-62 -66H-8V-58H-62ZM-56 -58H-50L-54 0H-60ZM-20 -58H-14L-10 0H-16Z"/><path stroke="#b0764f" stroke-width="4" d="M-56 -28H-13"/>
  ${at(-58, -66, `${cat}<path fill="#fff" d="M11 -37Q4 -52 14 -53 21 -62 29 -53 39 -52 32 -37Z"/><path stroke="#e3d7ee" stroke-width="2" d="M12 -40H31"/><path fill="none" stroke="#7dbb86" stroke-width="5" stroke-linecap="round" d="M10 -17Q22 -10 35 -17"/>`)}
  ${at(
    -40,
    -48,
    atTable({
      hair: ponytail,
      head: `<g transform="rotate(5)">${girlHead(happyFace)}<ellipse cx="17" cy="13" rx="5" ry="3" fill="#fff"/></g>`,
      top: '#fff3c9',
      shade: '#ffe3a0',
      arms: 'M96 -84Q72 -60 100 -62M164 -84Q186 -64 150 -80',
      detail: `${at(130, -99, neckline(SKIN))}${apron('#ff9fc6', '#fff')}`,
    }),
  )}
  ${at(
    96,
    -54,
    atTable({
      head: `<g transform="rotate(-5)">${boyHead}</g>`,
      top: '#f7f4fd',
      shade: '#dfd8ef',
      arms: 'M96 -84Q76 -58 96 -56M164 -84Q184 -58 194 -64',
      detail: `<path fill="#f5c49f" d="M121 -104H139L130 -90Z"/><path fill="#fff" stroke="#cfc6e2" stroke-width="1" d="M120 -103L130 -90 118 -84 110 -98ZM140 -103L130 -90 142 -84 150 -98Z"/>${apron('#6cae78', '#fff')}`,
    }),
  )}
  <path fill="#fff6ee" d="M-4 -96H394V-86H-4Z"/><path fill="#ff9a8a" d="M6 -86H384V0H6Z"/><g fill="none" stroke="#ffc3b4" stroke-width="3"><rect x="18" y="-76" width="110" height="64" rx="5"/><rect x="140" y="-76" width="110" height="64" rx="5"/><rect x="262" y="-76" width="110" height="64" rx="5"/></g><path stroke="#fff6ee" stroke-width="4" stroke-linecap="round" d="M62 -66H84M184 -66H206M306 -66H328"/>
  <circle cx="60" cy="-110" r="6.500" fill="${SKIN}"/><path fill="#8feae2" d="M58 -124H122Q120 -96 102 -96H78Q60 -96 58 -124Z"/><path fill="#fff3c9" d="M62 -124H118L116 -119H64Z"/><g class="write"><path fill="none" stroke="#d9d3ea" stroke-width="2.500" d="M108 -132L98 -120M108 -132Q92 -126 94 -118M108 -132Q108 -120 100 -117"/><path stroke="#8d4f9e" stroke-width="5" stroke-linecap="round" d="M108 -132L117 -146"/><circle cx="112" cy="-138" r="6.500" fill="${SKIN}"/></g>
  <path fill="#fff" d="M140 -96V-126L144 -132V-140H156V-132L160 -126V-96Z"/><path fill="#8fb4ec" d="M140 -120H160V-106H140ZM143 -143H157V-138H143Z"/><ellipse cx="172" cy="-102" rx="6" ry="7" fill="#ffdcbc"/><ellipse cx="184" cy="-101" rx="6" ry="6" fill="#fff0e0"/>
  <circle cx="192" cy="-110" r="6.500" fill="#f5c49f"/><path stroke="#b0764f" stroke-width="4" stroke-linecap="round" d="M190 -108L212 -132"/><path fill="#b0764f" d="M208 -130L220 -146 226 -140 214 -126Z"/>
  <path fill="#5b4a72" d="M318 -108H374V-96H318Z"/><g fill="#ffb84d"><path d="M328 -108l4 -7 4 7ZM342 -108l4 -8 4 8ZM356 -108l4 -7 4 7Z"/></g><path fill="#2f2a48" d="M310 -128H380L372 -115H318Z"/><path stroke="#2f2a48" stroke-width="6" stroke-linecap="round" d="M314 -125L286 -119"/><circle cx="290" cy="-119" r="6.500" fill="#f5c49f"/>
  <g class="flip"><ellipse cx="345" cy="-131" rx="24" ry="5.500" fill="#e8a552"/><ellipse cx="345" cy="-133" rx="22" ry="4" fill="#ffd894"/></g>
  <path fill="#fff" d="M226 -96H278L272 -101H232Z"/><g fill="#e8a552" stroke="#ffd894" stroke-width="2"><rect x="234" y="-108" width="36" height="7" rx="3.500"/><rect x="236" y="-115" width="33" height="7" rx="3.500"/></g><circle cx="252" cy="-119" r="4.500" fill="#e8566f"/>
  <g class="rising" fill="#ff7fa8">${at(156, -196, `<path d="${HEART_PATH}"/>`, 1.3)}${at(174, -216, `<path d="${HEART_PATH}"/>`, 0.8)}</g>`;

const kitchenHtml =
  () => `<rect ${FULL} y="112" height="80" fill="#fff0e4"/><path stroke="#f3d3c4" stroke-width="2" d="M${-EDGE} 138H${1200 + EDGE}M${-EDGE} 164H${1200 + EDGE}${many(
    Array.from({ length: 53 }, (_, i) => i * 40 - 450),
    (x) => `M${x} 112V192`,
  )}"/>
  <rect ${FULL} y="198" height="66" fill="#7cc7b8"/>${many(
    Array.from({ length: 24 }, (_, i) => i * 88 - 450),
    (x) =>
      `<rect x="${x + 5}" y="205" width="78" height="52" rx="4" fill="#94d8ca"/><path stroke="#fff6ee" stroke-width="4" stroke-linecap="round" d="M${x + 36} 214H${x + 52}"/>`,
  )}<rect ${FULL} y="190" height="10" fill="#c98d5e"/>
  <rect ${FULL} y="${FLOOR}" height="90" fill="#d98f7a"/><path stroke="#c67a66" stroke-width="3" d="M${-EDGE} 286H${1200 + EDGE}M${-EDGE} 314H${1200 + EDGE}"/>
  ${at(742, 8, nightWindow, 0.86)}${at(-220, 8, nightWindow, 0.86)}${many(
    [
      [548, jars],
      [352, plates],
      [80, jars],
      [1300, plates],
      [-420, plates],
    ],
    ([x, things]) => at(x, 88, kitchenShelf(things)),
  )}
  ${at(200, 190, soupPot, 0.9)}${at(580, 190, soupPot, 0.9)}${at(420, 190, smallPlant, 1.2)}${at(1010, 190, smallPlant, 1.2)}${at(1250, 190, soupPot, 0.9)}${at(1062, FLOOR + 14, fridge)}${at(-20, FLOOR + 14, fridge)}
  <ellipse cx="826" cy="322" rx="262" ry="15" fill="#fff0e4"/><ellipse cx="826" cy="322" rx="232" ry="10" fill="#ffd3c0"/>
  ${lightString(-420, 14, 160, 14, 26)}${lightString(160, 14, 700, 14, 26)}${lightString(980, 14, 1560, 14, 26)}${many([300, 668, 1006, 1400, -120], (x) => at(x, 0, pendantLamp(30)))}`;
