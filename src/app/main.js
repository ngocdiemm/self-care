/* Routes: #<district>, #saved, #<guide id>. Anything else shows the city. */
const openRoute = () => {
  const hash = decodeURIComponent(location.hash.slice(1));
  const guide = GUIDES.find(({ id }) => id === hash);
  if (guide) {
    home.tab = guide.district.id;
    home.groups[home.tab] = guide.group.index;
    showGuide(guide);
    return;
  }
  const isTab = hash === SAVED || DISTRICTS.some(({ id }) => id === hash);
  if (isTab) home.tab = hash;
  showHome();
  if (isTab) $('.districts').scrollIntoView();
  else scrollTo(0, 0);
};

const selectTab = ({ group, tab }) => {
  const top = scrollY;
  if (group === 'group') home.groups[home.tab] = Number(tab);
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
  if (link && link.getAttribute('href') === location.hash) openRoute(); // same page again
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
memory.load();
openRoute();
