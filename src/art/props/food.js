/* Food and drinks. */
const noodles = `<path fill="#ff8f7a" d="M-30 -20H30Q28 0 12 2H-12Q-28 0 -30 -20Z"/><path fill="none" stroke="#ffe08a" stroke-width="4" stroke-linecap="round" d="M-22 -22q6 -8 12 0t12 0 12 0"/><circle cx="12" cy="-24" r="6" fill="#fff"/><circle cx="12" cy="-24" r="3" fill="#ffb84d"/>${steam(-6, -34)}`;

const pizza =
  '<path fill="#fff0d9" d="M-36 -4H36V8H-36Z"/><path fill="#ffb84d" d="M-30 -4Q0 -22 30 -4Z"/><circle cx="-10" cy="-9" r="4" fill="#e8566f"/><circle cx="8" cy="-10" r="4" fill="#e8566f"/>';

const iceCream =
  '<path fill="#fff" d="M-14 -4H14L11 18H-11Z"/><path fill="#ff9fc6" d="M-14 4H14L13 10H-13Z"/><circle cx="-6" cy="-8" r="8" fill="#ffc3da"/><circle cx="7" cy="-8" r="8" fill="#fff0c9"/><path stroke="#c9c2d8" stroke-width="3" stroke-linecap="round" d="M6 -10L16 -30"/>';

const popcorn = `<g fill="#fff3c9"><circle cx="-10" cy="-20" r="6"/><circle cy="-24" r="7"/><circle cx="10" cy="-20" r="6"/></g><path fill="#d4526a" d="M-19 -19H19Q17 0 8 0H-8Q-17 0 -19 -19Z"/>`;

const plateOf = (colours) =>
  `<ellipse rx="42" ry="9" fill="#fff"/>${many(colours, (colour, i) => `<circle cx="${-22 + i * 15}" cy="-7" r="9" fill="${colour}"/>`)}`;

const birthdayCake = `<rect x="-46" y="-34" width="92" height="34" rx="6" fill="#ffc3da"/><rect x="-32" y="-60" width="64" height="28" rx="6" fill="#fff6ee"/><path fill="#ff7fa8" d="M-32 -54Q-24 -40 -16 -50 -8 -38 0 -50 8 -38 16 -50 24 -40 32 -54V-56Q32 -60 26 -60H-26Q-32 -60 -32 -56Z"/>${many([-16, 0, 16], (x) => `<rect x="${x - 2}" y="-78" width="4" height="18" fill="#8fd6ff"/><ellipse class="purr" cx="${x}" cy="-83" rx="3.500" ry="6" fill="#ffb84d"/>`)}`;

const stickyCake =
  '<rect x="-22" y="-30" width="44" height="30" rx="4" fill="#3f9f5c"/><path stroke="#e8f0c0" stroke-width="3" d="M-7 -30V0M7 -30V0M-22 -15H22"/>';

const mooncake =
  '<path fill="#d98a3e" d="M-18 0V-10Q-18 -16 0 -16 18 -16 18 -10V0Z"/><ellipse cy="-13" rx="14" ry="4" fill="#f0b060"/>';

const soupPot = `<path class="steam rising" stroke-width="3" d="M22 -52q-7 -9 0 -18t0 -18M40 -52q-7 -9 0 -18t0 -18"/><path fill="#e8566f" d="M2 -34H60V-8Q60 0 52 0H10Q2 0 2 -8Z"/><path fill="#ff8a98" d="M-2 -42H64V-34H-2Z"/><circle cx="31" cy="-45" r="4" fill="#ffd166"/><path stroke="#c23a56" stroke-width="5" stroke-linecap="round" d="M-6 -24H2M60 -24H68"/>`;
