/* The round flag at the top right of every page. It opens a small menu with three flags. */
const flagStar = (x, y, size, turn = 0) =>
  `<path fill="#ffde00" transform="translate(${x} ${y}) rotate(${turn}) scale(${size})" d="M0 -10L2.245 -3.090H9.511L3.633 1.180 5.878 8.090 0 3.820 -5.878 8.090 -3.633 1.180 -9.511 -3.090H-2.245Z"/>`;

/* Flags are shown in a circle, so the stars stand in the middle, a little closer together than on a real flag. */
const FLAGS = {
  en: '<path fill="#1f3a93" d="M0 0H60V40H0Z"/><path stroke="#fff" stroke-width="8" d="M0 0L60 40M60 0L0 40"/><path stroke="#d8293f" stroke-width="3" d="M0 0L60 40M60 0L0 40"/><path stroke="#fff" stroke-width="13" d="M30 0V40M0 20H60"/><path stroke="#d8293f" stroke-width="8" d="M30 0V40M0 20H60"/>',
  vi: `<path fill="#da251d" d="M0 0H60V40H0Z"/>${flagStar(30, 21, 1.25)}`,
  zh: `<path fill="#de2910" d="M0 0H60V40H0Z"/>${flagStar(25, 20.5, 0.95)}${flagStar(37, 9.5, 0.32, 20)}${flagStar(42.5, 16, 0.32, 45)}${flagStar(42.5, 24, 0.32, 0)}${flagStar(37, 30.5, 0.32, 20)}`,
};
const flagHtml = (id) =>
  `<svg class="flag" viewBox="0 0 60 40" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${FLAGS[id]}</svg>`;

const renderSwitcher = (isOpen = false) => {
  const choices = LANGUAGES.map(
    ({ id, tag, name }, index) =>
      `<button data-language="${index}" lang="${tag}" aria-pressed="${index === language.index}">${flagHtml(id)}<span>${name}</span></button>`,
  );
  $('#language').innerHTML =
    `<button class="language-button" aria-expanded="${isOpen}" aria-label="${say(UI.language)}">${flagHtml(LANGUAGES[language.index].id)}</button>
    <div class="language-menu"${isOpen ? '' : ' hidden'}>${choices.join('')}<p>${say(UI.pickHint)}</p></div>`;
};

const chooseLanguage = (index) => {
  const top = scrollY;
  language.choose(index);
  closeTranslation();
  renderSwitcher();
  renderAccountButton();
  renderPage();
  scrollTo(0, top);
};

document.addEventListener('click', ({ target }) => {
  const choice = target.closest('[data-language]');
  const button = target.closest('.language-button');
  if (choice) {
    chooseLanguage(Number(choice.dataset.language));
    $('.language-button').focus({ preventScroll: true });
  } else if (button) {
    renderSwitcher(button.getAttribute('aria-expanded') === 'false');
    $('.language-button').focus({ preventScroll: true });
  } else if (!target.closest('.language-menu') && !$('.language-menu').hidden) renderSwitcher();
});

document.addEventListener('keydown', ({ key }) => {
  if (key === 'Escape' && !$('.language-menu').hidden) renderSwitcher();
});
