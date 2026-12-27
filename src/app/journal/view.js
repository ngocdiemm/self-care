/* The journal page: a page to write on, and the pages you have written. Both are drawn again on their own. */
const isJournalOpen = () => Boolean($('.journal'));

const dateOf = (time) =>
  new Intl.DateTimeFormat(LANGUAGES[language.index].tag, { dateStyle: 'medium', timeStyle: 'short' }).format(
    time,
  );

const moodHtml = ([face, name], index) =>
  `<button type="button" data-mood="${index}" aria-pressed="${journal.draft.mood === index}"><i aria-hidden="true">${face}</i>${say(name)}</button>`;

const drawForm = () => {
  if (!isJournalOpen()) return;
  const { draft, message, isSaving, prompt } = journal;
  const { selectionStart: start, selectionEnd: end } = $('.write-page textarea') || {};
  const hadFocus = document.activeElement === $('.write-page textarea');
  $('.write-page').innerHTML = `<p class="date">${dateOf(draft.at || Date.now())}</p>
    <div class="moods" role="group" aria-label="${say(JOURNAL.mood)}">${JOURNAL.moods.map(moodHtml).join('')}</div>
    <div class="question"><label for="words">${say(JOURNAL.prompts[prompt])}</label><button type="button" data-journal="another">${say(JOURNAL.another)}</button></div>
    <textarea id="words" maxlength="10000" placeholder="${say(JOURNAL.hint)}">${escapeHtml(draft.text)}</textarea>
    <div class="save-row"><button class="save" type="submit"${isSaving || !draft.text.trim() ? ' disabled' : ''}>${say(draft.id ? JOURNAL.update : JOURNAL.save)}</button>
    ${draft.id ? `<button type="button" class="plain" data-journal="cancel">${say(JOURNAL.cancel)}</button>` : ''}<p role="status">${message ? say(message) : ''}</p></div>`;
  if (!hadFocus) return;
  $('.write-page textarea').focus({ preventScroll: true });
  $('.write-page textarea').setSelectionRange(start, end);
};

const pageHtml = ({ id, at, mood, text }) => {
  const [face, name] = JOURNAL.moods[mood] || [];
  const safe = escapeHtml(text);
  return `<li data-note="${escapeHtml(id)}"><details><summary><small>${face ? `<i role="img" aria-label="${say(name)}">${face}</i>` : ''}${dateOf(at)}</small><b>${safe}</b></summary>
    <p>${safe}</p><div class="page-tools"><button data-journal="edit">${say(JOURNAL.edit)}</button><button data-journal="remove">${say(JOURNAL.remove)}</button></div></details></li>`;
};

const pagesHtml = () => {
  const { state, notes, shown, waiting } = journal;
  if (state === 'loading') return `<p>${say(JOURNAL.loading)}</p>`;
  if (state === 'failed')
    return `<p>${say(JOURNAL.notLoaded)}</p><button class="plain" data-journal="retry">${say(JOURNAL.retry)}</button>`;
  const banner = waiting
    ? `<div class="waiting"><p>${fill(JOURNAL.waiting, { count: waiting })}</p><button class="plain" data-journal="move">${say(JOURNAL.move)}</button></div>`
    : '';
  if (!notes.length) return `${banner}<p>${say(JOURNAL.empty)}</p>`;
  const more =
    notes.length > shown
      ? `<button class="plain" data-journal="more">${say(JOURNAL.more)} (${notes.length - shown})</button>`
      : '';
  return `${banner}<ul>${notes.slice(0, shown).map(pageHtml).join('')}</ul>${more}`;
};

const drawPages = () => {
  if (isJournalOpen()) $('.pages').innerHTML = `<h2>${say(JOURNAL.pages)}</h2>${pagesHtml()}`;
};

const drawJournalHead = () => {
  $('.journal .why').innerHTML = account.user
    ? fill(JOURNAL.keptInAccount, { name: nameOfUser() })
    : say(JOURNAL.keptHere);
};

/** isNew: the page was just opened, so the pages are read again. */
const showJournal = (isNew) => {
  document.title = `${say(JOURNAL.title)} | Bling City`;
  $('#page').className = 'reading mental at-room';
  $('#page').innerHTML =
    `${bokehHtml(18)}${skyHtml(24)}${driftHtml('room', 8)}<main class="wrap guide journal">
    <a class="back" href="#${home.tab}" aria-label="${fill(UI.back, { place: 'Bling City' })}">${ARROW}</a>
    <h1 tabindex="-1">${say(JOURNAL.title)}</h1><p class="why"></p>
    <div class="desk"><form class="write-page"></form><section class="pages"></section></div></main>${placeHtml('room')}`;
  drawJournalHead();
  drawForm();
  if (isNew) journal.load();
  else drawPages();
};
