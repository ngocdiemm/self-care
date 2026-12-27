/* Tubes, jars, brushes and everything for the bathroom. */
const tube = (label, colour) =>
  `<path fill="${colour}" d="M-12 -24H12L10 14H-10Z"/><rect x="-7" y="14" width="14" height="9" rx="2" fill="#fff"/>${word(0, 0, label, textUnits(sceneWords(label)) > 3.8 ? 7.5 : 10)}`;

const creamJar =
  '<path fill="#ff9fc6" d="M-14 -6H14V8Q14 12 10 12H-10Q-14 12 -14 8Z"/><rect x="-16" y="-14" width="32" height="9" rx="3" fill="#fff"/>';

const perfume =
  '<rect x="-10" y="-10" width="20" height="24" rx="5" fill="#ffc3da"/><rect x="-4" y="-19" width="8" height="9" fill="#ffd166"/><g fill="#fff" opacity=".9"><circle cx="-16" cy="-20" r="2"/><circle cx="-23" cy="-26" r="2.500"/><circle cx="-24" cy="-16" r="2"/><circle cx="-31" cy="-21" r="2.500"/></g>';

const hairbrush =
  '<path stroke="#b0764f" stroke-width="6" stroke-linecap="round" d="M0 6L0 -8"/><rect x="-8" y="-34" width="16" height="28" rx="8" fill="#ff9fc6"/><path stroke="#fff" stroke-width="2" d="M-4 -28V-12M0 -30V-10M4 -28V-12"/>';

const cottonPad = '<circle r="11" fill="#fff"/><circle r="5" fill="#ffb8a8"/>';

const polish = (colour) =>
  `<rect x="-9" y="-20" width="18" height="20" rx="4" fill="${colour}"/><rect x="-5" y="-38" width="10" height="19" rx="2" fill="#3a2350"/>`;

const waterBag = `<rect x="-16" y="-14" width="32" height="34" rx="9" fill="#ff7f9d"/><rect x="-6" y="-23" width="12" height="10" rx="2" fill="#e8566f"/>${heart(0, 4, 0.9, '#fff')}`;

const counterBottles = many(
  [
    ['#ff9fc6', 38],
    ['#8fd0c0', 28],
    ['#ffd9a0', 44],
    ['#cdb4ff', 32],
  ],
  ([colour, h], i) =>
    `<rect x="${i * 24}" y="${-h}" width="18" height="${h}" rx="4" fill="${colour}"/><rect x="${i * 24 + 5}" y="${-h - 8}" width="8" height="9" rx="2" fill="#fff"/>`,
);

/* Her mirror: shelves of bottles, a neon heart and soft curtains */
const bottles = many(
  [0, 1, 2, 3, 4, 5],
  (i) =>
    `<rect class="g${i % 5}" x="${8 + i * 23}" y="${-20 - ((i * 11) % 17)}" width="15" height="${20 + ((i * 11) % 17)}" rx="4"/><rect x="${12 + i * 23}" y="${-27 - ((i * 11) % 17)}" width="7" height="8" rx="2" fill="#fff6ee"/>`,
);

const basin = `<path fill="#fff" d="M0 -100H190V-88Q184 -58 150 -56H40Q6 -58 0 -88Z"/><path fill="#8fd0c0" d="M10 -56H180V0H10Z"/><path stroke="#7ab9aa" stroke-width="3" d="M95 -56V0"/><path fill="none" stroke="#c9c2d8" stroke-width="7" stroke-linecap="round" d="M150 -100V-128Q150 -138 138 -138H130"/>`;

const row3 = (names) =>
  many(
    names,
    ([label, colour], i) =>
      `${at(i * 62, 0, tube(label, colour), 1.25)}${badge(i * 62, 46, `${i + 1}`, '#a13a7e', 13)}`,
  );

const humidifier = `<path fill="#fff" d="M-22 0Q-26 -46 0 -48 26 -46 22 0Z"/><circle cy="-18" r="5" fill="#8fd6ff"/>${at(0, -54, steam(0, 0), 1.6)}`;

const ribbon =
  '<path fill="none" stroke="#ff5f9d" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" d="M-14 24L8 -14Q0 -30 -8 -14L14 24"/>';
