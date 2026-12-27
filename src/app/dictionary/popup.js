/* Select a word anywhere, and a small card shows it in the other two languages. */
const card = document.createElement('div');
card.className = 'translation';
card.setAttribute('role', 'status');

const closeTranslation = () => card.remove();

/** What is selected: the words, the text they stand in, and that text in three languages if the site knows it. */
const readSelection = () => {
  const selection = getSelection();
  if (!selection.rangeCount || selection.isCollapsed || !selection.toString().trim()) return null;
  const range = selection.getRangeAt(0);
  const node = range.startContainer;
  let element = node.nodeType === Node.TEXT_NODE ? node.parentElement : node;
  if (
    !element ||
    element.closest('.translation, svg, textarea, .pages li') ||
    document.activeElement?.matches('textarea')
  )
    return null;
  let known = element;
  while (known && !textIndex().has(plain(known.textContent))) known = known.parentElement;
  element = known || element;
  const text = element.textContent;
  const before = document.createRange();
  before.selectNodeContents(element);
  before.setEnd(range.startContainer, range.startOffset);
  let from = before.toString().length;
  let to = Math.min(text.length, from + range.toString().length);
  while (from < to && /\s/.test(text[from])) from++;
  while (to > from && /\s/.test(text[to - 1])) to--;
  return { text, from, to, texts: textIndex().get(plain(text)), rect: range.getBoundingClientRect() };
};

const rowHtml = (index, text) =>
  `<p lang="${LANGUAGES[index].tag}">${flagHtml(LANGUAGES[index].id)}<span>${text}</span></p>`;
const othersHtml = (texts) =>
  texts.map((text, index) => (index === language.index ? '' : rowHtml(index, text))).join('');

const translationHtml = ({ text, from, to, texts }) => {
  const sentence = texts && sentencesAt(texts, from, to);
  const words = findWords(text, from, to, language.index, sentence ? sentence[EN] : '');
  if (!words.length && !sentence) return '';
  const isShort = tokensOf(text.slice(from, to), language.index).length <= MAX_WORDS;
  const isWholeText = sentence && plain(text.slice(from, to)) === sentence[language.index];
  return `<button class="close" aria-label="${say(UI.close)}">${CROSS}</button>
    ${words.map((word) => `<div class="meaning"><b>${word.text}</b>${othersHtml(word.entry)}</div>`).join('')}
    ${!words.length && isShort && !isWholeText ? `<small>${say(UI.noWord)}</small>` : ''}
    ${sentence ? `<div class="sentence">${words.length ? `<small>${say(UI.inSentence)}</small>` : ''}${othersHtml(sentence)}</div>` : ''}`;
};

/** Below the selected words, or above them when there is no room. Phones show the card at the bottom, see the CSS. */
const placeCard = ({ left, top, bottom, width }) => {
  const gap = 10;
  const { offsetWidth: w, offsetHeight: h } = card;
  const x = Math.min(Math.max(gap, left + width / 2 - w / 2), innerWidth - w - gap);
  const below = bottom + gap;
  const y = below + h < innerHeight - gap ? below : Math.max(gap, top - h - gap);
  card.style.left = `${x}px`;
  card.style.top = `${y}px`;
};

const showTranslation = () => {
  const selected = readSelection();
  const html = selected && translationHtml(selected);
  if (!html) return closeTranslation();
  card.innerHTML = html;
  ($('#talk').open ? $('#talk') : document.body).append(card);
  placeCard(selected.rect);
};

/* A mouse shows the card when the button is released, a finger or the keyboard when the selection rests. */
const picking = { isDown: false, timer: 0 };
const showSoon = () => {
  clearTimeout(picking.timer);
  if (!picking.isDown) picking.timer = setTimeout(showTranslation, 180);
};
const isInCard = ({ target }) => target instanceof Element && target.closest('.translation');

document.addEventListener('pointerdown', (event) => {
  if (isInCard(event)) return;
  picking.isDown = event.pointerType === 'mouse';
  closeTranslation();
});
for (const name of ['pointerup', 'pointercancel'])
  document.addEventListener(name, (event) => {
    if (!picking.isDown || isInCard(event)) return;
    picking.isDown = false;
    showSoon();
  });
document.addEventListener('selectionchange', () => {
  if (!card.contains(getSelection().anchorNode)) showSoon();
});
addEventListener('scroll', () => card.isConnected && closeTranslation(), { passive: true });
document.addEventListener('keydown', ({ key }) => {
  if (key === 'Escape') closeTranslation();
});

/* Selecting words inside a link or a button must not also press it. */
document.addEventListener(
  'click',
  (event) => {
    if (event.target.closest('.translation .close')) {
      getSelection().removeAllRanges();
      closeTranslation();
      return;
    }
    const pressed = event.detail && event.target.closest('a, button');
    const selection = getSelection();
    if (!pressed || selection.isCollapsed || !pressed.contains(selection.anchorNode)) return;
    event.preventDefault();
    event.stopPropagation();
  },
  true,
);
