/* Windows, the fireplace and the kitchen. */
const bayWindow = () => {
  const random = seededRandom(64);
  const lights = Array.from({ length: 130 }, () => {
    const x = 250 + random() * 370;
    const y = Math.max(158 + random() * 84, 250 - (x - 232) * 0.9);
    return `<circle class="g${Math.floor(random() * 5)}" cx="${x.toFixed()}" cy="${y.toFixed()}" r="${(0.9 + random() * 1.5).toFixed(1)}"/>`;
  });
  return `<rect width="620" height="248" fill="url(#dusk)"/><circle cx="150" cy="142" r="22" fill="#fff1b8"/><circle cx="150" cy="142" r="44" fill="#ffd08a" opacity=".35"/>
  <g fill="#7a5cae" opacity=".75"><path d="M20 52Q60 34 110 48 160 34 220 54 160 64 110 60 60 66 20 52ZM330 34Q380 16 440 30 500 18 580 38 500 50 440 44 380 52 330 34ZM250 88Q310 74 370 86 430 78 480 92 400 100 350 97 300 100 250 88Z"/></g><path fill="#ff9fb0" opacity=".7" d="M60 100Q130 88 220 102 130 112 60 100ZM380 114Q450 104 540 116 450 124 380 114Z"/>
  <rect y="142" width="620" height="106" fill="#5a5fb5"/><path fill="#ffc98a" opacity=".6" d="M118 142H182L210 248H86Z"/>${many(
    [
      [96, 156, 50],
      [150, 168, 60],
      [40, 180, 44],
      [120, 196, 80],
      [190, 184, 34],
      [60, 216, 70],
    ],
    ([x, y, w]) => `<rect x="${x}" y="${y}" width="${w}" height="2.500" rx="1" fill="#ffe3c0" opacity=".7"/>`,
  )}
  <path fill="#4b3f8f" d="M300 146Q360 116 420 126 480 104 540 118 590 110 620 116V160H300Z"/><path fill="#2f2a6b" d="M232 248Q240 176 330 158 460 146 620 152V248Z"/>
  ${many(
    [
      [330, 190, 34, 58],
      [380, 206, 44, 42],
      [440, 180, 38, 68],
      [494, 200, 46, 48],
      [556, 184, 44, 64],
    ],
    ([x, y, w, h]) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="#3d3784"/>`,
  )}${lights.join('')}
  <path fill="none" stroke="#4a2f3e" stroke-width="10" d="M0 0H620V248H0ZM310 0V248"/><path fill="#4a2f3e" d="M-12 244H632V256H-12Z"/>`;
};

const nightWindow = `<rect width="230" height="170" rx="6" fill="#2a2360"/>${many([0, 1, 2, 3, 4, 5], (i) => `<rect x="${i * 38 + 2}" y="${92 - ((i * 37) % 50)}" width="36" height="${78 + ((i * 37) % 50)}" fill="#4a3a92"/><rect class="g${i % 5}" x="${i * 38 + 10}" y="${108 - ((i * 37) % 50)}" width="7" height="9"/><rect class="g${(i + 2) % 5}" x="${i * 38 + 22}" y="${130 - ((i * 37) % 50)}" width="7" height="9"/>`)}
  <circle cx="176" cy="34" r="13" fill="#fff1b8"/><path fill="none" stroke="#fff0e4" stroke-width="8" d="M0 0H230V170H0ZM115 0V170"/><path fill="#d98a9c" d="M-34 -14H30Q28 90 6 186H-34ZM264 -14H200Q202 90 224 186H264Z"/><path stroke="#ffd166" stroke-width="5" stroke-linecap="round" d="M-46 -14H276"/>`;

const sunriseWindow = `<path fill="#ffe0b8" d="M0 200V90Q0 0 90 0 180 0 180 90V200Z"/><circle cx="112" cy="112" r="28" fill="#ff9a76"/><path fill="#a58be0" d="M0 150Q50 104 100 146 140 116 180 140V200H0Z"/><path fill="#5cbfae" d="M0 176Q60 146 180 172V200H0Z"/><path fill="none" stroke="#fff6ee" stroke-width="9" d="M0 200V90Q0 0 90 0 180 0 180 90V200ZM90 0V200M0 98H180"/>`;

const dayWindow = `<rect width="230" height="170" rx="6" fill="#bfe6ff"/><circle cx="176" cy="42" r="19" fill="#ffe08a"/><g fill="#fff"><circle cx="48" cy="52" r="15"/><circle cx="68" cy="44" r="19"/><circle cx="90" cy="54" r="14"/></g><path fill="#8fd6a8" d="M0 134Q60 104 120 130 176 104 230 126V170H0Z"/><path fill="none" stroke="#fff6ee" stroke-width="8" d="M0 0H230V170H0ZM115 0V170"/><path fill="#ffd9a0" d="M-34 -14H26Q24 90 4 186H-34ZM264 -14H204Q206 90 226 186H264Z"/><path stroke="#d9a066" stroke-width="5" stroke-linecap="round" d="M-46 -14H276"/>`;

const snowyWindow = `<rect width="230" height="170" rx="6" fill="#7f9ce0"/><g fill="#fff">${many(
  Array.from({ length: 24 }, (_, i) => i),
  (i) => `<circle cx="${10 + ((i * 97) % 212)}" cy="${10 + ((i * 37) % 130)}" r="${2 + (i % 3)}"/>`,
)}<path d="M0 170V146Q60 122 120 142 180 124 230 142V170Z"/></g><path fill="none" stroke="#fff6ee" stroke-width="8" d="M0 0H230V170H0ZM115 0V170"/>`;

const cityWindow = `<rect width="250" height="180" rx="6" fill="#bfe0ff"/><g fill="#8fa8e0"><path d="M10 180V90H54V180ZM64 180V50H104V180ZM150 180V74H190V180ZM200 180V110H240V180Z"/></g><g fill="#fff" opacity=".8">${many(
  [
    [20, 104],
    [36, 104],
    [20, 124],
    [74, 66],
    [88, 66],
    [74, 86],
    [88, 106],
    [160, 90],
    [174, 90],
    [160, 112],
    [210, 124],
    [224, 140],
  ],
  ([x, y]) => `<rect x="${x}" y="${y}" width="8" height="10"/>`,
)}</g><path fill="none" stroke="#fff6ee" stroke-width="8" d="M0 0H250V180H0ZM125 0V180"/>`;

const rainyWindow = `<rect width="230" height="170" rx="6" fill="#6f86c0"/><g fill="#8f9fd0"><path d="M0 170V110H50V170ZM60 170V80H104V170ZM140 170V96H190V170Z"/></g>${many(
  Array.from({ length: 28 }, (_, i) => i),
  (i) =>
    `<path stroke="#dcecff" stroke-width="2.500" stroke-linecap="round" d="M${12 + ((i * 83) % 208)} ${10 + ((i * 47) % 136)}l-4 14"/>`,
)}<path fill="none" stroke="#fff6ee" stroke-width="8" d="M0 0H230V170H0ZM115 0V170"/>`;

/* A film night at home: the film above the fire, the sofa in front of them */
const film = `<rect x="-6" y="-8" width="232" height="134" rx="5" fill="#fff6ee"/><svg width="220" height="118" viewBox="0 0 220 118">
  <rect width="220" height="118" fill="#2b2f7a"/><rect y="50" width="220" height="68" fill="#e8788a"/><rect y="34" width="220" height="26" fill="#7d4a9c"/><circle cx="158" cy="54" r="20" fill="#ffe3a3"/>
  <g class="pan"><path fill="#4b3a8c" d="M0 84Q55 50 110 84T220 84 330 84 440 84V118H0Z"/></g><path fill="#231c4a" d="M0 98H220V118H0Z"/>
  <g fill="#231c4a"><circle cx="93" cy="62" r="7"/><path d="M83 100L85 76Q93 68 101 76L103 100Z"/><circle cx="112" cy="58" r="7"/><path d="M103 100L104 72Q112 64 121 72L122 100Z"/></g></svg>`;

const fire = `<g class="fire"><path fill="#ff7a3d" d="M-34 0Q-46 -26 -26 -44 -24 -30 -16 -30 -18 -54 2 -68 2 -46 14 -38 20 -44 20 -52 42 -28 32 0Z"/></g>
  <g class="fire late"><path fill="#ffc34d" d="M-20 0Q-28 -18 -12 -30 -8 -18 -2 -22 -2 -36 6 -44 8 -28 18 -20 24 -10 18 0Z"/></g><path fill="#fff1b8" d="M-9 0Q-12 -10 0 -20 12 -10 9 0Z"/>`;

const fireplace = `<ellipse class="warmth" cy="-30" rx="230" ry="150" fill="url(#warm-glow)"/><path fill="#fff0e4" d="M-96 0V-104H96V0Z"/><path fill="#f0d3c4" d="M-96 -92H96V-86H-96Z"/><path fill="#fffaf4" d="M-108 -116H108V-102H-108Z"/>
  <path fill="#3a1f3c" d="M-60 0V-58Q-60 -80 -36 -80H36Q60 -80 60 -58V0Z"/>${at(0, -8, fire)}<path stroke="#7a4636" stroke-width="10" stroke-linecap="round" d="M-34 -7L30 -4M-28 -3L36 -9"/><path fill="#d9b6a8" d="M-112 -2H112V8H-112Z"/>`;

/* The kitchen in the evening: shelves, warm lamps, something good on the stove */
const pendantLamp = (length) =>
  `<path stroke="#5b3a56" stroke-width="3" d="M0 -20V${length}"/><ellipse cy="${length + 20}" rx="70" ry="42" fill="url(#warm-glow)" opacity=".7"/><path fill="#ffd166" d="M-24 ${length + 20}Q-22 ${length - 4} 0 ${length - 4} 22 ${length - 4} 24 ${length + 20}Z"/><ellipse cy="${length + 20}" rx="24" ry="4" fill="#fff3c4"/>`;

const plates = `${many([0, 26, 52], (x) => `<circle cx="${x + 14}" cy="-17" r="17" fill="#fff"/><circle cx="${x + 14}" cy="-17" r="10" fill="${x === 26 ? '#ffc3da' : '#bfeee4'}"/>`)}<path fill="#ff8fbd" d="M92 -22H114V-4Q114 0 110 0H96Q92 0 92 -4Z"/><path fill="none" stroke="#ff8fbd" stroke-width="4" d="M114 -17q9 0 7 7 -2 4 -7 4"/><path fill="#ffd166" d="M124 -20H144V-3Q144 0 140 0H128Q124 0 124 -3Z"/>`;

const jars = many(
  [0, 1, 2, 3, 4],
  (i) =>
    `<rect x="${4 + i * 29}" y="${-28 - (i % 2) * 8}" width="22" height="${28 + (i % 2) * 8}" rx="4" fill="#fff" opacity=".85"/><rect class="g${i}" x="${6 + i * 29}" y="${-17 - (i % 2) * 6}" width="18" height="${15 + (i % 2) * 6}" rx="2"/><rect x="${3 + i * 29}" y="${-34 - (i % 2) * 8}" width="24" height="7" rx="2" fill="#b0764f"/>`,
);

const kitchenShelf = (things) =>
  `${things}<path fill="#b0764f" d="M-6 0H156V8H-6ZM8 8H14V20H8ZM136 8H142V20H136Z"/>`;

const fridge = `<rect x="0" y="-216" width="104" height="216" rx="14" fill="#a8ecd8"/><path stroke="#7fd0ba" stroke-width="4" d="M0 -140H104"/><path stroke="#fff" stroke-width="6" stroke-linecap="round" d="M14 -186V-158M14 -124V-86"/><path fill="#fff" d="M46 -122H80V-88H46Z"/>${at(63, -104, `<path fill="#ff7fa8" d="${HEART_PATH}"/>`, 1.3)}<circle cx="63" cy="-122" r="3.500" fill="#e8566f"/><path fill="#ffe08a" d="M40 -196H62V-174H40Z"/>`;

const tilesHtml = (colour) =>
  `<rect ${FULL} y="60" height="202" fill="${colour}"/><path stroke="#fff" stroke-width="2" opacity=".55" d="${many([60, 100, 140, 180, 220], (y) => `M${-EDGE} ${y}H${1200 + EDGE}`)}${many(
    Array.from({ length: 53 }, (_, i) => i * 40 - 450),
    (x) => `M${x} 60V262`,
  )}"/>`;
