/* The places of the city, one for every topic. Each has its sky, its people and what floats in the air.
   scene: the drawing, actor: [who, x, ground, scale] or cast: people from cast.js, drift: what floats.
   The colours are in theme.css. */
const PLACES = {
  room: { scene: roomHtml, actor: ['study', 628, 326, 1.08], drift: 'glow' },
  sea: { scene: seaHtml, actor: ['recital', 652, 312, 1], drift: 'note' },
  kitchen: { scene: kitchenHtml, actor: ['cooking', 566, 324, 1], drift: 'love' },
  cinema: { scene: cinemaHtml, actor: ['film', 598, 246, 0.92], drift: 'glow' },
  vanity: { scene: vanityHtml, actor: ['mirror', 640, 308, 1.02], drift: 'bubble' },
  winter: { scene: winterHtml, actor: ['cafe', 610, 318, 1.02], drift: 'snow' },
  studio: { scene: studioHtml, actor: ['yoga', 690, 302, 1.05], drift: 'glow' },
  park: { scene: parkHtml, actor: ['runners', 664, 322, 1], drift: 'balloon' },
  roof: { scene: roofHtml, actor: ['date', 648, 308, 1], drift: 'glow' },
  picnic: { scene: picnicHtml, cast: picnicCast, drift: 'petal' },
  office: { scene: officeHtml, cast: officeCast, drift: 'glow' },
  family: { scene: familyHtml, cast: familyCast, drift: 'love' },
  square: { scene: squareHtml, cast: squareCast, drift: 'snow' },
  ride: { scene: rideHtml, actor: ['bike', 700, 318, 1.05], drift: 'petal' },
};

/* No place is used twice. */
const PLACE_OF_TAB = {
  mental: ['room', 'picnic', 'sea', 'office', 'family'],
  skin: ['cinema', 'vanity'],
  body: ['winter', 'studio'],
  physical: ['park', 'roof'],
  days: ['square', 'kitchen'],
  saved: ['ride'],
};
const placeOf = (tab, group = 0) => PLACE_OF_TAB[tab][group];

const placeHtml = (place) => {
  const { scene, actor, cast } = PLACES[place];
  if (cast) return pictureHtml(scene, cast);
  const [name, x, y, scale] = actor;
  return `<div class="street"><svg aria-hidden="true" viewBox="0 0 1200 ${PLACE_HEIGHT}">${scene()}</svg>${actorHtml(name, x, y, scale, PLACE_HEIGHT)}</div>`;
};

const DRIFT = {
  glow: '<circle cx="10" cy="10" r="4"/><circle cx="10" cy="10" r="9" opacity=".3"/>',
  petal: '<path d="M10 1Q19 8 10 19 1 8 10 1Z"/>',
  snow: '<circle cx="10" cy="10" r="5"/><circle cx="3" cy="3" r="2"/>',
  bubble:
    '<circle cx="10" cy="10" r="8" fill-opacity=".25" stroke="#fff" stroke-width="1.4"/><path fill="none" stroke="#fff" stroke-width="1.6" d="M6 8Q7 5 10 5"/>',
  balloon:
    '<path d="M10 1Q17 1 17 7 17 12 10 15 3 12 3 7 3 1 10 1Z"/><path fill="none" stroke="#fff" stroke-width=".7" d="M10 15Q8 17 10 20"/>',
  love: '<path d="M10 17Q1 10 4 5 7 2 10 6 13 2 16 5 19 10 10 17Z"/>',
  note: '<path d="M7 3L17 1V14A3.2 2.6 0 1 1 15 12V5L9 6.2V16A3.2 2.6 0 1 1 7 14Z"/>',
};

/** Small things floating through the air of a place. */
const driftHtml = (place, count) => {
  const { drift } = PLACES[place];
  const random = seededRandom(41);
  return `<div class="drift ${drift}" aria-hidden="true">${Array.from(
    { length: drift === 'snow' ? count * 3 : count },
    (_, i) => {
      const seconds = 11 + random() * 10;
      return `<i style="left:${(random() * 98).toFixed(1)}%;animation-duration:${seconds.toFixed(1)}s;animation-delay:-${(random() * seconds).toFixed(1)}s"><svg class="g${i % 5}" viewBox="0 0 20 20" width="${(16 + random() * 16).toFixed()}">${DRIFT[drift]}</svg></i>`;
    },
  ).join('')}</div>`;
};

/** Soft out-of-focus lights behind the text. */
const bokehHtml = (count) => {
  const random = seededRandom(19);
  return `<div class="bokeh" aria-hidden="true">${Array.from({ length: count }, (_, i) => {
    const size = 24 + random() * 90;
    return `<i class="g${i % 5}" style="left:${(random() * 100).toFixed(1)}%;top:${(random() * 90).toFixed(1)}%;width:${size.toFixed()}px"></i>`;
  }).join('')}</div>`;
};
