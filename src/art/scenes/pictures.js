/* Puts a background, its people and their speech bubbles together. */
/* Who is in the picture: the drawing, the frame around it, and where
   the speech bubble of each person points */
const PEOPLE = {
  film: { html: filmGirl, box: '-60 -200 230 210', talk: { natalie: [80, -186], meow: [-28, -44] } },
  recital: { html: recital, box: '-6 -246 362 254', talk: { natalie: [50, -238], vilect: [125, -190] } },
  yoga: { html: yogaGirl, box: '-10 -204 180 214', talk: { natalie: [80, -188] } },
  date: { html: starryDate, box: '-10 -204 300 214', talk: { natalie: [76, -186], vilect: [200, -190] } },
  study: { html: studyGirl, box: '-4 -210 350 216', talk: { natalie: [170, -202] } },
  cafe: { html: cafeGirl, box: '-4 -190 268 196', talk: { natalie: [130, -174], meow: [24, -46] } },
  mirror: { html: mirrorGirl, box: '-4 -196 268 202', talk: { natalie: [130, -196] } },
  bike: { html: bikeGirl, box: '-8 -230 206 240', talk: { natalie: [104, -220] } },
  cooking: {
    html: cooking,
    box: '-70 -250 470 256',
    talk: { natalie: [84, -220], vilect: [226, -228], meow: [-36, -126] },
  },
  runners: { html: runners, box: '-20 -260 280 270', talk: { natalie: [62, -240], sherry: [200, -244] } },
};

/** People live in their own small picture, so that their movement stays cheap.
    x and y are the ground point in a scene of the given height, 1200 wide. */
const actorHtml = (name, x, y, scale, height) => {
  const { html, box, talk: heads } = PEOPLE[name];
  const [left, top, width, tall] = box.split(' ').map(Number);
  const below = (tall + top) * scale;
  const bubbles = Object.entries(heads).map(([who, [headX, headY]]) =>
    talkBubbleHtml(who, ((headX - left) / width) * 100, ((headY - top) / tall) * 100),
  );
  return `<div class="actor ${name}" style="left:${(x / 12).toFixed(2)}%;bottom:${(((height - y - below) / height) * 100).toFixed(2)}%;width:${((width * scale) / 12).toFixed(2)}%"><svg viewBox="${box}" aria-hidden="true">${html}</svg>${bubbles.join('')}</div>`;
};

/** back: () => string, cast: () => (string | {html, who, spot})[]. Friends get a speech bubble you can tap. */
const pictureHtml = (back, cast) => {
  const seen = new Set();
  const people = cast();
  const bubbles = people
    .filter(({ who }) => FRIENDS[who] && !seen.has(who) && seen.add(who))
    .map(({ who, spot: [x, y] }) => talkBubbleHtml(who, x / 12, (Math.max(y, 42) / PLACE_HEIGHT) * 100));
  return `<div class="street"><svg aria-hidden="true" viewBox="0 0 1200 ${PLACE_HEIGHT}">${back()}</svg><div class="actor story"><svg aria-hidden="true" viewBox="0 0 1200 ${PLACE_HEIGHT}">${people.map((one) => one.html || one).join('')}</svg>${bubbles.join('')}</div></div>`;
};
