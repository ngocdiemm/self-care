/* English, Vietnamese and Chinese. A text is [English, Vietnamese, Chinese]; say() picks the open language. */
const LANGUAGES = [
  { id: 'en', tag: 'en', name: 'English' },
  { id: 'vi', tag: 'vi', name: 'Tiếng Việt' },
  { id: 'zh', tag: 'zh-Hans', name: '中文' },
];
const LANGUAGE_KEY = 'bling-city-language';

const language = {
  index: 0,

  /** The language of the last visit, or else the language of the browser. */
  load() {
    let wanted = navigator.language;
    try {
      wanted = localStorage.getItem(LANGUAGE_KEY) || wanted;
    } catch (error) {
      /* storage blocked: use the language of the browser */
    }
    this.index = Math.max(
      0,
      LANGUAGES.findIndex(({ id }) => wanted.startsWith(id)),
    );
    document.documentElement.lang = LANGUAGES[this.index].tag;
  },

  choose(index) {
    this.index = index;
    document.documentElement.lang = LANGUAGES[index].tag;
    try {
      localStorage.setItem(LANGUAGE_KEY, LANGUAGES[index].id);
    } catch (error) {
      /* private mode: the choice lasts until the page is closed */
    }
  },
};

const say = (text) => (Array.isArray(text) ? text[language.index] : text);

/** Puts numbers and names into a text: fill(['{lit} lit', ...], { lit: 3 }). */
const fill = (text, values) => say(text).replace(/\{(\w+)\}/g, (_, name) => values[name]);

/** The words of a guide in the open language. */
const textOf = (guide) => guide.texts[LANGUAGES[language.index].id];

/** How wide a text is, in Latin letters: a Chinese character takes the room of two. */
const textUnits = (text) => [...text].reduce((sum, letter) => sum + (letter > '\u2e7f' ? 1.9 : 1), 0);
