/* The round flag at the corner of every page. It opens a small menu with three flags. */
const FLAGS = {
  en: '<path fill="#1f3a93" d="M0 0H60V40H0Z"/><path stroke="#fff" stroke-width="8" d="M0 0L60 40M60 0L0 40"/><path stroke="#d8293f" stroke-width="3" d="M0 0L60 40M60 0L0 40"/><path stroke="#fff" stroke-width="13" d="M30 0V40M0 20H60"/><path stroke="#d8293f" stroke-width="8" d="M30 0V40M0 20H60"/>',
  vi: '<path fill="#da251d" d="M0 0H60V40H0Z"/><path fill="#ffdf3f" d="M30 7L33 16H42.500L35 21.500 37.800 31 30 25.200 22.200 31 25 21.500 17.500 16H27Z"/>',
  zh: '<path fill="#de2910" d="M0 0H60V40H0Z"/><path fill="#ffde00" d="M13 6L15 12H21L16 15.700 18 22 13 18.200 8 22 10 15.700 5 12H11Z"/><g fill="#ffde00"><circle cx="26" cy="6" r="2"/><circle cx="30" cy="11" r="2"/><circle cx="30" cy="17" r="2"/><circle cx="26" cy="22" r="2"/></g>',
};
const flagHtml = (id) =>
  `<svg class="flag" viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FLAGS[id]}</svg>`;

/** Three flags with their names; also used at the top of the talk box. */
const languageButtonsHtml = (withNames) =>
  LANGUAGES.map(
    ({ id, tag, name }, index) =>
      `<button data-language="${index}" lang="${tag}" aria-pressed="${index === language.index}" ${withNames ? '' : `aria-label="${name}"`}>${flagHtml(id)}${withNames ? `<span>${name}</span>` : ''}</button>`,
  ).join('');

const renderSwitcher = (isOpen = false) => {
  $('#language').innerHTML =
    `<div class="language-menu"${isOpen ? '' : ' hidden'}>${languageButtonsHtml(true)}<p>${say(UI.pickHint)}</p></div>
    <button class="language-button" aria-expanded="${isOpen}" aria-label="${say(UI.language)}">${flagHtml(LANGUAGES[language.index].id)}</button>`;
};

const chooseLanguage = (index) => {
  const top = scrollY;
  language.choose(index);
  closeTranslation();
  renderSwitcher();
  renderPage();
  scrollTo(0, top);
  if ($('#talk').open) redrawTalk();
};

document.addEventListener('click', ({ target }) => {
  const choice = target.closest('[data-language]');
  const button = target.closest('.language-button');
  if (choice) {
    chooseLanguage(Number(choice.dataset.language));
    if (!$('#talk').open) $('.language-button').focus({ preventScroll: true });
  } else if (button) {
    renderSwitcher(button.getAttribute('aria-expanded') === 'false');
    $('.language-button').focus({ preventScroll: true });
  } else if (!target.closest('.language-menu') && !$('.language-menu').hidden) renderSwitcher();
});

document.addEventListener('keydown', ({ key }) => {
  if (key === 'Escape' && !$('.language-menu').hidden) renderSwitcher();
});
