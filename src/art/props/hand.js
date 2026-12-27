/* Things that fit in a hand, centred on (0, 0). */
const phone = `<rect x="-9" y="-17" width="18" height="32" rx="4" fill="#2f2a48"/><rect x="-7" y="-14" width="14" height="25" rx="1.500" fill="#a9e4ff"/>${heart(0, -2, 0.6)}`;

const paper = `<path fill="#fff" d="M-15 -20H15V20H-15Z"/>${lines(-10, -12, 20, 4, 8)}`;

const pen = '<path stroke="#5f86d8" stroke-width="4" stroke-linecap="round" d="M-3 6L8 -14"/>';

const openBook =
  '<path fill="#d9405c" d="M-30 14V-18H30V14Z"/><path fill="#fff" d="M-27 10V-20Q-12 -24 0 -17 12 -24 27 -20V10Q12 6 0 12 -12 6 -27 10Z"/><path stroke="#d9c6d8" stroke-width="1.600" d="M0 -16V11M-22 -13H-6M-22 -7H-6M-22 -1H-8M6 -13H22M6 -7H22M6 -1H20"/>';

const mug = `<path fill="#ff8f9f" d="M-10 -12H10V6Q10 12 4 12H-4Q-10 12 -10 6Z"/><path fill="none" stroke="#ff8f9f" stroke-width="3.500" d="M10 -7q8 0 6 7 -2 4 -6 4"/>${steam(-4, -16)}`;

const bottle =
  '<rect x="-8" y="-20" width="16" height="36" rx="5" fill="#bfeaff"/><rect x="-8" y="-4" width="16" height="20" rx="5" fill="#5fb8f0"/><rect x="-5" y="-27" width="10" height="8" rx="2" fill="#ff7f9d"/>';

const posy = `<path fill="none" stroke="#3f9f7c" stroke-width="3" d="M0 14L-9 -8M0 14V-12M0 14L10 -8"/><circle cx="-11" cy="-12" r="9" fill="#ff8fbd"/><circle cx="1" cy="-18" r="10" fill="#ffd166"/><circle cx="13" cy="-11" r="9" fill="#fff"/><path fill="#c9a7ff" d="M-11 2H12L3 20H-3Z"/>`;

const dumbbell =
  '<path stroke="#5b4a72" stroke-width="5" d="M-20 0H20"/><rect x="-28" y="-12" width="11" height="24" rx="4" fill="#ff7f9d"/><rect x="17" y="-12" width="11" height="24" rx="4" fill="#ff7f9d"/>';

const shoppingBag = (colour = '#ff9fc6') =>
  `<path fill="none" stroke="#5b4a72" stroke-width="2.500" d="M-8 6Q-8 -6 0 -6 8 -6 8 6"/><path fill="${colour}" d="M-17 6H17L20 46H-20Z"/>${heart(0, 28, 1.1, '#fff')}`;

const clipboard = `<rect x="-17" y="-24" width="34" height="44" rx="4" fill="#c98d5e"/><rect x="-13" y="-19" width="26" height="35" fill="#fff"/><rect x="-7" y="-28" width="14" height="8" rx="3" fill="#8a8592"/>${tick(-6, -10)}${tick(-6, 2)}<path stroke="#b9a7c9" stroke-width="2" d="M3 -9H10M3 3H10"/>`;

const magnifier =
  '<path stroke="#5b4a72" stroke-width="6" stroke-linecap="round" d="M0 4V-10"/><circle cy="-26" r="17" fill="#dff4ff" fill-opacity=".6" stroke="#ffd166" stroke-width="5"/>';

const wateringCan =
  '<path fill="#8feae2" d="M-14 -10H14L11 16H-11Z"/><path fill="none" stroke="#8feae2" stroke-width="5" d="M12 6L32 -10M-12 -8Q-28 -2 -12 12"/><path stroke="#5fb8f0" stroke-width="2.500" stroke-linecap="round" d="M34 -4V4M40 0V9M34 12V20"/>';

const umbrella = (colour = '#ff7fa8') =>
  `<path stroke="#5b4a72" stroke-width="4" stroke-linecap="round" d="M0 6V-66"/><path fill="${colour}" d="M-86 -52Q-76 -104 0 -108 76 -104 86 -52 72 -62 58 -52 44 -62 29 -52 14 -62 0 -52 -14 -62 -29 -52 -44 -62 -58 -52 -72 -62 -86 -52Z"/><path fill="none" stroke="#fff" stroke-width="2" opacity=".6" d="M0 -108Q-28 -84 -29 -54M0 -108Q28 -84 29 -54"/>`;

const hammer =
  '<path stroke="#b0764f" stroke-width="5" stroke-linecap="round" d="M0 8V-24"/><path fill="#8a8592" d="M-13 -34H9L15 -27 9 -22H-13Z"/>';

const microphone =
  '<path stroke="#2f2a48" stroke-width="6" stroke-linecap="round" d="M0 8V-8"/><circle cy="-15" r="8" fill="#8a8592"/>';

const envelope =
  '<rect x="-9" y="-15" width="18" height="28" rx="3" fill="#e8384f"/><circle cy="-2" r="5" fill="#ffd166"/>';

const glass =
  '<path fill="#ffe9a8" d="M-8 -26H8L4 -8H-4Z"/><path stroke="#fff" stroke-width="2.500" d="M0 -8V8M-7 8H7"/>';

const medal =
  '<path fill="#ff7f9d" d="M-10 -30H-2L4 -8H-4ZM10 -30H2L-4 -8H4Z"/><circle r="11" fill="#ffd166"/><path fill="#fff" d="M0 -7L2 -2 7 -2 3 1.500 4.500 6 0 3 -4.500 6 -3 1.500 -7 -2 -2 -2Z"/>';
