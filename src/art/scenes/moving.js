/* Arms and legs that run, and drops of sweat. */
/* A leg that runs: the knee bends inside the swing of the hip. Hip at (0, 0), facing right. */
const runningLeg = (order, skin, shorts, shoe) =>
  `<g class="thigh ${order}"><path stroke="${skin}" stroke-width="15" stroke-linecap="round" d="M0 0V48"/><g transform="translate(0 48)"><g class="shin ${order}"><path stroke="${skin}" stroke-width="12" stroke-linecap="round" d="M0 0V44"/><path stroke="#fff" stroke-width="13" d="M0 32V46"/><path fill="${shoe}" d="M-9 43H8Q12 50 23 52V57H-9Z"/><path fill="#fff" d="M-10 56H24V60H-10Z"/></g></g><path stroke="${shorts}" stroke-width="23" stroke-linecap="round" d="M0 0V17"/></g>`;

const runningArm = (order, skin) =>
  `<g class="swing ${order}"><path fill="none" stroke="${skin}" stroke-width="11" stroke-linecap="round" stroke-linejoin="round" d="M0 0L-7 28 17 36"/><circle cx="19" cy="36" r="6.500" fill="${skin}"/></g>`;

const sweat = (x, y) => `<path class="sweat" fill="#a9e4ff" d="M${x} ${y}q5 7 0 9 -5 -2 0 -9Z"/>`;

const wheel = (x) =>
  `<circle cx="${x}" cy="-31" r="29" fill="none" stroke="${DARK}" stroke-width="5"/><path class="spin" stroke="#fff" stroke-width="1.600" opacity=".8" d="M${x - 26} -31H${x + 26}M${x} -57V-5M${x - 18} -49L${x + 18} -13M${x + 18} -49L${x - 18} -13"/>`;
