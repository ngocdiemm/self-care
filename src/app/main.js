/* Routes: #<district>, #saved, #<guide id>. Anything else shows the city. */
const routeOf = () => {
  const hash = decodeURIComponent(location.hash.slice(1));
  return {
    guide: GUIDES.find(({ id }) => id === hash),
    tab: (hash === SAVED || DISTRICTS.some(({ id }) => id === hash)) && hash,
  };
};

/** Draws the open page again, for example in another language. */
const renderPage = () => {
  const { guide } = routeOf();
  if (guide) showGuide(guide);
  else showHome();
};

const openRoute = () => {
  const { guide, tab } = routeOf();
  closeTranslation();
  if (guide) {
    home.tab = guide.district.id;
    home.groups[home.tab] = guide.group.index;
    if (guide.part) home.parts[guide.group.id] = guide.part.index;
  } else if (tab) home.tab = tab;
  renderPage();
  if (tab) $('.districts').scrollIntoView();
  else scrollTo(0, 0);
  if (guide) $('h1').focus({ preventScroll: true });
};

const selectTab = ({ group, tab }) => {
  const top = scrollY;
  if (group === 'group') home.groups[home.tab] = Number(tab);
  else if (group === 'part')
    home.parts[openGroup(DISTRICTS.find(({ id }) => id === home.tab)).id] = Number(tab);
  else {
    home.tab = tab;
    history.replaceState(null, '', `#${tab}`);
  }
  showHome();
  scrollTo(0, top);
  $(`[data-group="${group}"][data-tab="${tab}"]`).focus({ preventScroll: true });
};

document.addEventListener('click', (event) => {
  const tab = event.target.closest('[role="tab"]');
  const toggle = event.target.closest('[data-toggle]');
  const link = event.target.closest('a[href^="#"]');
  if (tab) selectTab(tab.dataset);
  if (toggle) toggleMark(toggle);
  if (link && !event.defaultPrevented && link.getAttribute('href') === location.hash) openRoute(); // same page again
});

/* Arrow keys move between the tabs of one row. */
document.addEventListener('keydown', (event) => {
  const step = { ArrowRight: 1, ArrowLeft: -1 }[event.key];
  const row = step && event.target.closest('[role="tablist"]');
  if (!row) return;
  event.preventDefault();
  const tabs = $$('[role="tab"]', row);
  selectTab(tabs[(tabs.indexOf(event.target) + step + tabs.length) % tabs.length].dataset);
});

addEventListener('hashchange', openRoute);
language.load();
memory.load();
renderSwitcher();
openRoute();
