/* Studying by the window. */
const atTable = ({
  hair = '',
  head,
  top,
  shade,
  detail,
  arms = 'M96 -84Q74 -62 90 -52M164 -84Q186 -62 170 -52',
}) =>
  `<g class="breathe">${at(130, -134, hair, HEAD)}<path fill="${FAIR}" d="M121 -116H139V-90H121Z"/><path fill="${top}" d="M90 -40L90 -78Q94 -98 118 -100L130 -94 142 -100Q166 -98 170 -78L170 -40Z"/>${detail}
  <path fill="none" stroke="${shade}" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" d="${arms}"/>${at(130, -134, head, HEAD)}</g>`;

/** Awake and studying: books, a notebook, a laptop and hot coffee under the lamp. 340 wide, 210 tall. */
const studyGirl = `${at(40, -16, atTable({ hair: looseHair, head: `<g transform="rotate(5)">${girlHead(studyFace)}</g>`, top: '#e3c9a4', shade: '#d0b188', detail: at(130, -99, hood('#e3c9a4', '#c4a276')), arms: 'M96 -84Q80 -66 84 -44M164 -84Q180 -66 176 -44' }))}
  <path fill="#6b3f35" d="M14 -26H34V2H20ZM306 -26H326L320 2H306Z"/><path fill="#c98d5e" d="M30 -66H310L340 -30H0Z"/><path fill="#a56c45" d="M0 -30H340V-19H0Z"/>
  <ellipse cx="96" cy="-46" rx="92" ry="17" fill="#ffe3a3" opacity=".35"/><path fill="#fff6ee" d="M124 -36L136 -58H168V-36ZM168 -58H202L214 -36H168Z"/><path fill="none" stroke="#b9a7c9" stroke-width="1.400" d="M140 -53H164M137 -48H164M134 -43H164M172 -53H184M172 -48H180"/><path stroke="#d9c6b8" stroke-width="1.600" d="M168 -58V-36"/>
  <path fill="#ffd166" d="M96 -36L100 -46H114L112 -36Z"/><path fill="#fff" d="M60 -34L66 -46H92L88 -34Z"/><path stroke="#b9a7c9" stroke-width="1.200" d="M69 -42H88M67 -38H86"/>
  <path fill="none" stroke="#d0b188" stroke-width="15" stroke-linecap="round" d="M124 -62L142 -52M216 -62L200 -53"/><circle cx="148" cy="-50" r="6.500" fill="${SKIN}"/><g class="write"><path stroke="#5f86d8" stroke-width="3.500" stroke-linecap="round" d="M184 -44L198 -68"/><circle cx="193" cy="-52" r="6.500" fill="${SKIN}"/></g>
  <rect x="34" y="-61" width="62" height="15" rx="2" fill="#6f86c9"/><path fill="#fff6ee" d="M91 -58.5H96V-48.5H91Z"/><text class="spine" x="62.5" y="-50">PHYSICS</text><rect x="38" y="-76" width="58" height="15" rx="2" fill="#d9805f"/><path fill="#fff6ee" d="M91 -73.5H96V-63.5H91Z"/><text class="spine" x="64.5" y="-65">LITERATURE</text><rect x="36" y="-91" width="56" height="15" rx="2" fill="#7fae7f"/><path fill="#fff6ee" d="M87 -88.5H92V-78.5H87Z"/><text class="spine" x="61.5" y="-80">NOTES</text>
  <path fill="#ffe9ae" opacity=".28" d="M34 -128L70 -140 176 -40H20Z"/><path fill="none" stroke="#7a4a3e" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M22 -58V-122L44 -148"/><path fill="#7a4a3e" d="M8 -56H36V-50H8Z"/><path fill="#ffb84d" d="M28 -130Q28 -154 48 -156 68 -156 74 -142Z"/><ellipse cx="51" cy="-136" rx="23" ry="5" fill="#fff3c4" transform="rotate(-14 51 -136)"/>
  <path fill="#d9d3ea" d="M262 -44H320L314 -54H264Z"/><path fill="#f3effb" d="M264 -54L270 -98Q271 -102 275 -102H322Q326 -102 325 -98L316 -54Z"/>${at(295, -78, `<path fill="#ff9fc6" d="${HEART_PATH}"/>`, 1.1)}
  <ellipse cx="240" cy="-33" rx="22" ry="4" fill="#7a4a3e" opacity=".45"/><path fill="none" stroke="#fff6ee" stroke-width="5" d="M255 -60Q270 -60 267 -48 264 -40 253 -41"/><path fill="#fff6ee" d="M222 -68H257V-40Q257 -32 249 -32H230Q222 -32 222 -40Z"/><ellipse cx="239.500" cy="-68" rx="17.500" ry="4.500" fill="#fff6ee"/><ellipse cx="239.500" cy="-68" rx="14.500" ry="3" fill="#6b3a2a"/><text class="spine mug" x="239.500" y="-51">STUDY</text><text class="spine mug" x="239.500" y="-42">HARD</text>
  <path class="steam rising" d="M232 -76q-6 -9 0 -18t0 -18M241 -78q-6 -9 0 -18t0 -18M250 -76q-6 -9 0 -18t0 -18"/>`;

/** A quiet corner under the lamp: a big cushion with an open book, a pile of books and a candle. */
const readingCorner = at(
  150,
  286,
  `<path fill="#6f5fc0" d="M-46 -4Q-56 -34 -26 -42 4 -50 34 -42 62 -34 52 -4 4 8 -46 -4Z"/><path fill="#8b7bd8" d="M-38 -26Q-30 -40 4 -42 38 -40 44 -26 4 -16 -38 -26Z"/><circle cx="4" cy="-31" r="3" fill="#ffd9a0"/>
  <g transform="rotate(-5)"><path fill="#c9407f" d="M-22 -40L6 -36 32 -40V-32L6 -28 -22 -32Z"/><path fill="#fff6ee" d="M-19 -43Q-6 -46 6 -39 18 -46 29 -43V-35Q18 -38 6 -31 -6 -38 -19 -35Z"/><path stroke="#d9c6b8" stroke-width="1.500" d="M6 -39V-31"/></g>
  <rect x="66" y="-8" width="40" height="9" rx="2" fill="#5fae9a"/><rect x="69" y="-17" width="36" height="9" rx="2" fill="#d9805f"/><rect x="67" y="-26" width="34" height="9" rx="2" fill="#f3d27a"/><rect x="78" y="-42" width="13" height="16" rx="2" fill="#fff6ee"/><path fill="#ffb84d" d="M84.500 -56Q91 -47 84.500 -43 78 -47 84.500 -56Z"/><circle cx="84.500" cy="-49" r="16" fill="#ffd9a0" opacity=".25"/>`,
);

const roomHtml = () =>
  `${at(530, 0, bayWindow())}${at(-160, 0, bayWindow())}${at(1330, 0, bayWindow())}${floorBoards('#573543', { top: 254, x: 800 })}
  <path fill="#ffc98a" opacity=".13" d="M560 254H1120L1210 346H470Z"/><path fill="#8a5a78" d="M508 0H556Q560 130 540 258H504ZM1130 0H1176L1184 258H1146Q1124 130 1130 0Z"/>
  ${at(300, 262, bookcase, 0.94)}${at(-400, 262, bookcase, 0.94)}
  <g class="fairy">${lightString(546, 12, 840, 12, 20)}${lightString(840, 12, 1140, 12, 20)}${lightString(290, 12, 546, 12, 26)}${lightString(552, 14, 540, 246, 0)}${lightString(1134, 14, 1146, 246, 0)}${lightString(540, 250, 1146, 250, 8)}</g>
  ${rugAt(150, 288, 130, '#6f86c9')}${readingCorner}${at(52, 280, `<path fill="none" stroke="#c98d5e" stroke-width="6" d="M0 0V-170M-20 0H20"/><path fill="#ffd9a0" d="M-34 -170L-20 -214H20L34 -170Z"/><circle cy="-176" r="80" fill="#ffd9a0" opacity=".14"/>`, 0.8)}
  ${rugAt(800, 318, 340, '#a56c72')}${at(1010, 284, armchair, 0.86)}${at(572, 296, tulipVase(), 1.2)}${at(1190, 280, pottedPlant, 0.95)}

  ${at(1320, 380, pottedPlant, 2.3)}`;
