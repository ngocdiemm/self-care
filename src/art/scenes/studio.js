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

const studioHtml =
  () => `<rect ${FULL} y="${FLOOR}" height="90" fill="#e9b288"/><path stroke="#d59a70" stroke-width="3" d="M${-EDGE} 284H${1200 + EDGE}M${-EDGE} 312H${1200 + EDGE}"/>
  ${many([-340, -110, 120, 350, 580, 810, 1040, 1270, 1500], (x) => at(x, 40, sunriseWindow))}<rect ${FULL} y="${FLOOR - 8}" height="8" fill="#fff6ee"/>
  ${many([-130, 330, 560, 1016, 1480], (x, i) => at(x, FLOOR + 18, pottedPlant, 1.1 + (i % 2) * 0.2))}
  <path fill="#7a6be0" d="M626 316L668 276H900L942 316Z"/><path fill="none" stroke="#fff" stroke-width="2.500" opacity=".6" d="M642 310L676 281H892L926 310Z"/>
  <path fill="#5fd0c0" d="M960 316V296Q960 288 968 288H1010V316Z"/><circle cx="1010" cy="302" r="14" fill="#8feae2"/><circle cx="1010" cy="302" r="7" fill="#5fd0c0"/>${many([598, 612], (x, i) => `<path fill="#fff6ee" d="M${x - 5} 314V${298 + i * 5}H${x + 5}V314Z"/>` + at(x, 297 + i * 5, '<path class="fire" fill="#ffd166" d="M0 -13Q6 -5 0 -1 -6 -5 0 -13Z"/>'))}`;
