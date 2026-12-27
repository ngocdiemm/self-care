/* A piano recital by the sea. */
/** He plays the grand piano in a suit; she stands beside him in red silk, clapping. 350 wide, 240 tall. */
const redSilk = `${at(50, -200, looseHair, HEAD)}<path fill="#c9223f" d="M34 -6H46V2H43L41 -2 26 2Q24 -2 34 -6ZM54 -6H66Q76 -2 74 2L59 -2 57 2H54Z"/><path fill="${SKIN}" d="M43 -186H57V-160H43Z"/>${torso(SKIN)}
  <path fill="#d92b47" d="M34 -152Q42 -138 50 -141 58 -138 66 -152L65 -122Q78 -76 86 -10 68 -2 52 -7 34 -1 16 -10 24 -76 35 -122Z"/><path fill="none" stroke="#d92b47" stroke-width="2.600" d="M35 -151L39 -168M65 -151L61 -168"/>
  <path fill="#b01d3a" opacity=".55" d="M58 -118Q72 -70 74 -8 66 -4 58 -6 62 -66 58 -118Z"/><path fill="none" stroke="#ff8a98" stroke-width="3" stroke-linecap="round" opacity=".85" d="M42 -116Q30 -70 28 -20M50 -100Q44 -60 45 -22M38 -146Q50 -130 62 -146"/>
  <path fill="none" stroke="#ffd166" stroke-width="1.600" d="M42 -168Q50 -152 58 -168"/><circle cx="50" cy="-159" r="2.200" fill="#ffd166"/>
  <g class="clap"><path fill="none" stroke="#f3bd9c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" d="M32 -157Q14 -124 46 -132"/><ellipse cx="50" cy="-137" rx="5" ry="9" fill="${SKIN}" transform="rotate(12 50 -137)"/></g>
  <g class="clap other"><path fill="none" stroke="#f3bd9c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" d="M68 -157Q88 -124 62 -132"/><ellipse cx="59" cy="-137" rx="5" ry="9" fill="${SKIN}" transform="rotate(-12 59 -137)"/></g>
  <g transform="rotate(5 50 -180)">${at(50, -200, girlHead(happyFace, hairClips), HEAD)}</g>`;

const grandPiano = `<path fill="#e8c27a" d="M212 -100L330 -186Q346 -178 342 -160L340 -98Z"/><path fill="#fffaf2" d="M206 -102L330 -192Q350 -186 348 -164L342 -162Q344 -178 330 -184L214 -100Z"/><path stroke="#c99a50" stroke-width="1.400" d="M236 -102L326 -170M256 -102L332 -158M278 -102L336 -144M300 -102L338 -130"/><path stroke="#5b4a72" stroke-width="3" d="M304 -98L316 -174"/>
  <path fill="#fffaf2" d="M176 -70V-78H204V-104H330Q350 -104 350 -86V-62H176Z"/><path fill="#e2d4e6" d="M176 -66H350V-60H176Z"/><path fill="none" stroke="#ffd166" stroke-width="2.500" d="M206 -96H344"/><path fill="#fff" stroke="#c9b9d6" stroke-width="1" d="M174 -84H204V-77H174Z"/><path stroke="${DARK}" stroke-width="3" stroke-dasharray="3 3" d="M178 -85H204"/>
  <path fill="#fff" d="M208 -106L214 -136 240 -138 238 -106Z"/><path stroke="#a78bd0" stroke-width="1.600" d="M217 -128L236 -130M216 -121L236 -122M215 -114L235 -114"/>
  <path fill="#f3e8ee" d="M198 -60H212L208 -4H202ZM326 -60H340L336 -4H330ZM262 -60H274L271 -4H265Z"/><g fill="#ffd166"><circle cx="205" cy="-1" r="4"/><circle cx="268" cy="-1" r="4"/><circle cx="333" cy="-1" r="4"/></g><path stroke="#ffd166" stroke-width="3" d="M234 -60V-8M228 -7H240"/>
  <path fill="#d92b47" d="M296 -108Q288 -118 296 -124 304 -130 310 -122 318 -118 312 -110Z"/><path fill="#ff8a98" d="M301 -114Q300 -121 306 -120 309 -116 304 -112Z"/><path fill="none" stroke="#3f9f7c" stroke-width="3" stroke-linecap="round" d="M298 -110Q280 -108 268 -106"/>`;

const pianist = `<path fill="#5b3a56" d="M84 -46H164V-36H84ZM92 -36H100V0H92ZM148 -36H156V0H148Z"/>
  <path fill="none" stroke="#1c1a2c" stroke-width="20" stroke-linecap="round" stroke-linejoin="round" d="M116 -50H158L166 -14M112 -52H146L150 -14"/><path fill="#0f0d1a" d="M140 -9H160Q170 -6 168 2H140ZM156 -9H178Q188 -6 186 2H156Z"/><path stroke="#fff" stroke-width="1.600" opacity=".5" d="M164 -5H176"/>
  <g class="lean-in"><path fill="none" stroke="#1a1828" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" d="M104 -98Q120 -64 160 -80"/><g class="type-2"><circle cx="176" cy="-88" r="6.500" fill="#f5c49f"/></g>
  <path fill="#26243a" d="M90 -44L89 -92Q91 -114 112 -117L121 -110 130 -117Q151 -114 153 -92L152 -44Z"/><path fill="#fff" d="M111 -118L121 -66 131 -118Z"/><path fill="#3a3756" d="M110 -118L121 -64 102 -92 108 -98 101 -104ZM132 -118L121 -64 140 -92 134 -98 141 -104Z"/><path fill="#f5c49f" d="M112 -124H130L121 -108Z"/>
  <path fill="#d92b47" d="M121 -106L109 -113V-99ZM121 -106L133 -113V-99Z"/><circle cx="121" cy="-106" r="3" fill="#b01d3a"/><path fill="#d92b47" d="M137 -84L140 -91 143 -86 147 -90 148 -83Z"/><circle cx="121" cy="-58" r="2" fill="#6a6790"/>
  <path fill="none" stroke="#2f2c47" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" d="M144 -98Q142 -62 172 -78"/><path stroke="#fff" stroke-width="13" d="M172 -78L177 -81"/><g class="type-1"><circle cx="186" cy="-86" r="6.500" fill="#f5c49f"/></g>
  <g transform="rotate(4 121 -140)">${at(121, -148, boyHead, 0.88)}</g></g>`;

const recital = `<ellipse cx="50" cy="0" rx="44" ry="5" fill="${DARK}" opacity=".25"/><ellipse cx="230" cy="0" rx="130" ry="6" fill="${DARK}" opacity=".25"/>${redSilk}${grandPiano}${pianist}`;

const seaHtml = () => {
  const random = seededRandom(31);
  const waves = Array.from({ length: 70 }, (_, i) => {
    const y = 168 + random() * 84;
    return `<rect class="ripple g${i % 5}" x="${(random() * 2100 - 450).toFixed()}" y="${y.toFixed()}" width="${(12 + (y - 160) * random()).toFixed()}" height="2.5" rx="1"/>`;
  });
  return `${farBuildings(17, 166, 14, 62, 'far-1')}<rect ${FULL} y="164" height="180" fill="#2a56a8"/><circle cx="905" cy="66" r="30" fill="#fff1b8"/><circle cx="905" cy="66" r="54" fill="#fff1b8" opacity=".18"/><path fill="#fff3da" opacity=".35" d="M885 164H925L985 262H825Z"/>${waves.join('')}
  ${at(420, 200, boat, 0.8)}${at(170, 190, boat, 0.6)}
  <path fill="#ffc9a3" d="M${-EDGE} 340V262Q100 226 500 250T1200 246 1700 250V340Z"/><path fill="none" stroke="#fff" stroke-width="5" opacity=".7" d="M${-EDGE} 260Q100 224 500 248T1200 244 1700 248"/>
  ${at(300, 290, palm, 1.1)}${at(1130, 292, palm, 1.15)}${at(-120, 290, palm, 1.2)}${at(1420, 290, palm)}
  ${lightString(312, 128, 570, 160, 40)}${lightString(570, 160, 1134, 124, 60)}${at(570, 296, lamp(140))}
  <path fill="#d9976a" d="M606 284H1062L1096 328H572Z"/><path stroke="#c07f55" stroke-width="2" d="M599 293H1069M592 302H1076M584 312H1084"/><path fill="#a8643f" d="M572 328H1096V336H572Z"/><path class="marquee b1" d="M578 332H1092"/>
  ${many([590, 612, 1044, 1066, 1086], (x, i) => at(x, 316 + (i % 2) * 6, beachCandle, 1 + (i % 2) * 0.3))}${at(500, 318, roses)}${at(1140, 320, roses)}${at(220, 316, roses)}`;
};
