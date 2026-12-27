/* The top of the city page: the skyline and today's note. */

/** One guide a day, the same all day long. */
const guideOfTheDay = () => {
  const now = new Date();
  const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000);
  return GUIDES[(day * 7) % GUIDES.length];
};

const heroHtml = (place) => {
  const lit = countLit(GUIDES);
  const today = guideOfTheDay();
  return `<header class="hero">${skyHtml(34)}${cityHtml(place)}${driftHtml(place, 9)}<div class="wrap hero-text">
    <h1 class="logo">Bling City${sparkle()}${sparkle()}</h1>
    <p class="lead">${say(UI.lead)}</p>
    <a class="today" href="#${today.id}"><small>${say(UI.today)}</small><q>${textOf(today).say}</q></a>
    <p class="count">${fill(lit ? UI.glowing : UI.waiting, { lit, all: GUIDES.length })}</p>
  </div></header>`;
};
