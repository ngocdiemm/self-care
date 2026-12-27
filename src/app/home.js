/* The city page: skyline, district tabs, and the guides of one group. */
const SAVED = 'saved';
const home = { tab: 'mental', groups: {} };

const HEART =
  '<svg class="heart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5C5 15.5 3 12 3 8.8A4.8 4.8 0 0 1 12 6.5 4.8 4.8 0 0 1 21 8.8C21 12 19 15.5 12 20.5Z"/></svg>';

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
    <p class="lead">Self-care for the woman you are becoming. Read a guide, light a window.</p>
    <a class="today" href="#${today.id}"><small>Today’s note</small><q>${today.say}</q></a>
    <div class="count-row"><p class="count">${lit ? `${lit} of ${GUIDES.length} windows are glowing` : `${GUIDES.length} windows are waiting for your light`}</p><button class="talk-link" data-talk="natalie">${say(TALK.invite)} Natalie</button></div>
  </div></header>`;
};

const tabHtml = (group, id, selected, label) =>
  `<button role="tab" data-group="${group}" data-tab="${id}" aria-selected="${selected}" tabindex="${selected ? 0 : -1}">${label}</button>`;

const navHtml = () => {
  const tabs = DISTRICTS.map((district) => {
    const guides = guidesOf(district);
    return tabHtml(
      'district',
      district.id,
      home.tab === district.id,
      `<b>${district.title}</b><small>${countLit(guides)}/${guides.length} lit</small>`,
    );
  });
  const saved = tabHtml(
    SAVED,
    SAVED,
    home.tab === SAVED,
    `<b>Saved</b><small>${GUIDES.filter(isSaved).length} kept</small>`,
  );
  return `<nav class="districts"><div class="wrap" role="tablist" aria-label="Districts">${tabs.join('')}${saved}</div></nav>`;
};

const cardHtml = (guide, i) =>
  `<li><a class="card g${i % 5}${isLit(guide) ? ' lit' : ''}" href="#${guide.id}"><b>${guide.title}</b>
    <span class="marks">${isSaved(guide) ? HEART : ''}<span class="pane" role="img" aria-label="${isLit(guide) ? 'Window lit' : 'Window dark'}"></span></span></a></li>`;

const cardsHtml = (guides) => `<ul class="cards">${guides.map(cardHtml).join('')}</ul>`;

const districtHtml = (district) => {
  const open = district.groups[home.groups[district.id] || 0];
  const tabs = district.groups.map((group) => tabHtml('group', group.index, group === open, group.title));
  return `<div class="panel-head"><div><h2>${district.title}</h2><p>${district.blurb}</p></div>
      <div class="groups" role="tablist" aria-label="Topics">${tabs.join('')}</div></div>
    ${cardsHtml(open.guides)}`;
};

const savedHtml = () => {
  const guides = GUIDES.filter(isSaved);
  return `<div class="panel-head"><div><h2>Saved</h2><p>The guides you want to come back to. They stay in this browser only.</p></div></div>
    ${guides.length ? cardsHtml(guides) : `<p class="empty">Nothing here yet. Open a guide and tap “Save” to keep it close.</p>`}`;
};

const showHome = () => {
  const district = DISTRICTS.find(({ id }) => id === home.tab);
  document.title = 'Bling City: self-care for modern women';
  const place = placeOf(home.tab, home.groups[home.tab]);
  $('#page').className = `${home.tab} at-${place}`;
  $('#page').innerHTML =
    `${heroHtml(place)}${navHtml()}<div class="evening">${bokehHtml(26)}${skyHtml(22)}${driftHtml(place, 12)}<main class="wrap panel">${district ? districtHtml(district) : savedHtml()}</main>${placeHtml(place)}</div>`;
};
