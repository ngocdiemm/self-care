/* Yoga at sunrise. */
/** Breathing out on a yoga mat. */
const yogaGirl = sitting({
  hair: ponytail,
  head: girlHead(calmFace),
  top: '#ff9a8a',
  shade: '#f58573',
  legs: '#4d4a7c',
  crease: '#35325e',
  detail: at(80, -108, neckline(SKIN)),
  arms: resting,
});

/* The others in the class breathe out too */
const yogaFriend = (i, mat) =>
  `<path fill="${mat}" d="M-118 14L-84 -20H92L126 14Z"/>${sit(0, { ...someone(i), face: 'calm', arms: resting, bottom: darker(mat, 0.6) }, 1, 4).html}`;

const studioHtml = () =>
  `${many([-340, -110, 120, 350, 580, 810, 1040, 1270, 1500], (x) => at(x, 32, sunriseWindow))}<rect ${FULL} y="230" height="8" fill="#fff6ee"/>${floorBoards('#e9b288', { x: 775 })}
  ${many([-250, -20, 210, 440, 670, 900, 1130, 1360], (x) => `<path fill="#fff3c4" opacity=".26" d="M${x - 80} 238H${x + 80}L${(775 + (x + 80 - 775) * 1.85).toFixed()} 346H${(775 + (x - 80 - 775) * 1.85).toFixed()}Z"/>`)}
  ${byRoomDepth([
    [104, 246, pottedPlant, 1.3],
    [336, 244, pottedPlant, 1.3],
    [566, 244, pottedPlant, 1.2],
    [1026, 244, pottedPlant, 1.3],
    [226, 258, yogaFriend(1, '#8fd0f0'), 0.92],
    [452, 258, yogaFriend(0, '#ffc3da'), 0.92],
    [972, 258, yogaFriend(2, '#ffe08a'), 0.92],
    [1130, 260, yogaFriend(4, '#8fe0c8'), 0.92],
    [70, 282, yogaFriend(5, '#ffb8a0'), 0.9],
    [350, 284, yogaFriend(3, '#c9a7ff'), 0.9],
    [1240, 284, yogaFriend(5, '#ffb8a0'), 0.9],
  ])}
  <path fill="#7a6be0" d="M610 324L668 276H882L940 324Z"/><path fill="none" stroke="#fff" stroke-width="2.500" opacity=".6" d="M630 317L676 281H874L920 317Z"/>
  <path fill="#5fd0c0" d="M960 322V302Q960 294 968 294H1010V322Z"/><circle cx="1010" cy="308" r="14" fill="#8feae2"/><circle cx="1010" cy="308" r="7" fill="#5fd0c0"/>${many([588, 602], (x, i) => `<path fill="#fff6ee" d="M${x - 5} 322V${306 + i * 5}H${x + 5}V322Z"/>` + at(x, 305 + i * 5, '<path class="fire" fill="#ffd166" d="M0 -13Q6 -5 0 -1 -6 -5 0 -13Z"/>'))}
  ${at(-150, 384, pottedPlant, 2.2)}${at(1350, 380, pottedPlant, 2.3)}`;
