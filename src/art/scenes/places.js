/* The places of the city, one for every topic. */
const PLACES = {
  room: { scene: roomHtml, actor: ['study', 628, 326, 1.08], drift: 'glow' },
  sea: { scene: seaHtml, actor: ['recital', 652, 312, 1], drift: 'note' },
  kitchen: { scene: kitchenHtml, actor: ['cooking', 566, 324, 1], drift: 'love' },
  cinema: { scene: cinemaHtml, actor: ['film', 598, 246, 0.92], drift: 'glow' },
  vanity: { scene: vanityHtml, actor: ['mirror', 640, 308, 1.02], drift: 'bubble' },
  winter: { scene: winterHtml, actor: ['cafe', 686, 317, 1.03], drift: 'snow' },
  studio: { scene: studioHtml, actor: ['yoga', 690, 302, 1.05], drift: 'glow' },
  park: { scene: parkHtml, actor: ['runners', 664, 322, 1], drift: 'balloon' },
  roof: { scene: roofHtml, actor: ['date', 648, 308, 1], drift: 'glow' },
  picnic: { scene: picnicHtml, cast: picnicCast, drift: 'petal' },
  office: { drift: 'glow' }, // only the sky of the guides about work
  family: { scene: familyHtml, cast: familyCast, drift: 'love' },
  square: { scene: squareHtml, cast: squareCast, drift: 'snow' },
  closet: { scene: closetHtml, cast: closetCast, drift: 'glow' },
  gym: { scene: gymHtml, cast: gymCast, drift: 'glow' },
  dining: { scene: diningHtml, cast: diningCast, drift: 'glow' },
  library: { scene: libraryHtml, cast: libraryCast, drift: 'note' },
  savings: { scene: savingsHtml, cast: savingsCast, drift: 'glow' },
  guangzhou: { scene: pearlRiver, cast: guangzhouCast, drift: 'glow' },
  japan: { scene: shrine, cast: japanCast, drift: 'petal' },
  ride: { scene: rideHtml, actor: ['bike', 700, 318, 1.05], drift: 'petal' },
};

/* No place is used twice. */
const PLACE_OF_TAB = {
  mental: ['room', 'picnic', 'sea', 'library', 'family'],
  money: ['savings'],
  skin: ['cinema', 'vanity'],
  body: ['winter', 'studio', 'closet'],
  physical: ['park', 'gym', 'roof', 'dining'],
  days: ['square', 'kitchen', 'guangzhou'],
  saved: ['ride'],
};

/** A trip has its own place, with the same id as the part. */
const placeOf = (tab, group = 0, part) => (PLACES[part] ? part : PLACE_OF_TAB[tab][group]);

/** part: the open step of a group with parts, the gym shows the exercises of that step. */
const placeHtml = (place, part) => {
  const { scene, actor, cast } = PLACES[place];
  if (cast) return pictureHtml(scene, () => cast(part));
  const [name, x, y, scale] = actor;
  return `<div class="street"><svg aria-hidden="true" viewBox="0 0 1200 ${PLACE_HEIGHT}">${scene()}</svg>${actorHtml(name, x, y, scale, PLACE_HEIGHT)}</div>`;
};
