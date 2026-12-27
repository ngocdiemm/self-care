/* Finds words in the little dictionary, in any of the three languages. Everything happens in the browser. */
const MAX_WORDS = 6; // a longer selection is a sentence, not a word
const MAX_ENTRIES = 3;
const [EN, VI, ZH] = [0, 1, 2];

/** 'yên tĩnh; im lặng (note)' => ['yên tĩnh', 'im lặng'] */
const meaningsOf = (text) =>
  text
    .replace(/\([^)]*\)|（[^）]*）/g, '')
    .split(/[;；]/)
    .map((meaning) => meaning.trim().toLowerCase())
    .filter(Boolean);

/** For each language: word => entries, the entries that name it first come first. */
const wordIndex = () => {
  wordIndex.maps ??= [EN, VI, ZH].map((column) => {
    const places = new Map();
    for (const entry of DICTIONARY)
      meaningsOf(entry[column]).forEach((meaning, place) =>
        places.set(meaning, [...(places.get(meaning) || []), { entry, place }]),
      );
    for (const [meaning, list] of places)
      places.set(
        meaning,
        list.sort((a, b) => a.place - b.place).map(({ entry }) => entry),
      );
    return places;
  });
  return wordIndex.maps;
};

/** The forms an English word may have in the dictionary: tries => try, planning => plan. */
const ENGLISH_ENDINGS = [
  [/['’]s$/, ''],
  [/ies$/, 'y'],
  [/ied$/, 'y'],
  [/ier$/, 'y'],
  [/iest$/, 'y'],
  [/ily$/, 'y'],
  [/es$/, ''],
  [/s$/, ''],
  [/(.)\1(ing|ed|er|est)$/, '$1'],
  [/(ing|ed|er|est)$/, ''],
  [/(ing|ed|er|est)$/, 'e'],
  [/ly$/, ''],
];
const englishForms = (word) => [
  word,
  ...ENGLISH_ENDINGS.filter(([ending]) => ending.test(word)).map(([ending, base]) =>
    word.replace(ending, base),
  ),
];

const TOKENS = [/[\p{L}\p{M}\p{N}]+(?:['’-][\p{L}\p{M}\p{N}]+)*/gu, /[\p{L}\p{M}\p{N}]+/gu, /\p{L}|\p{N}+/gu];
const tokensOf = (text, column) =>
  [...text.matchAll(TOKENS[column])].map((match) => ({
    text: match[0].toLowerCase().replaceAll('’', "'"),
    from: match.index,
    to: match.index + match[0].length,
  }));

const entriesFor = (words, column) => {
  const index = wordIndex()[column];
  if (column !== EN) return index.get(words.join(column === VI ? ' ' : ''));
  const last = words.at(-1);
  const forms = [words, ...englishForms(last).map((form) => [...words.slice(0, -1), form])];
  if (words.length > 1) forms.push(...englishForms(words[0]).map((form) => [form, ...words.slice(1)]));
  return forms.map((form) => index.get(form.join(' '))).find(Boolean);
};

/** Of several entries, the one whose English word stands in the English sentence. */
const bestEntry = (entries, englishSentence) => {
  const words = tokensOf(englishSentence, EN).flatMap(({ text }) => englishForms(text));
  const fits = ([english]) =>
    english
      .toLowerCase()
      .split(' ')
      .every((part) => words.includes(part));
  return entries.find(fits) || entries[0];
};

/**
 * The dictionary entries for the letters from..to of a text.
 * Looks for the longest expressions first; half a word (one syllable, one character) finds the whole word around it.
 * @returns {{ text: string, entry: string[] }[]}
 */
const findWords = (text, from, to, column, englishSentence) => {
  const tokens = tokensOf(text, column);
  const picked = tokens.map((token, i) => i).filter((i) => tokens[i].from < to && tokens[i].to > from);
  if (!picked.length || picked.length > MAX_WORDS) return [];
  const first = picked[0];
  const last = picked.at(-1);
  const read = (start, end) => {
    if (start < 0 || end >= tokens.length) return null;
    const gap = text.slice(tokens[start].from, tokens[end].to);
    if (/[,.;:!?，。；：！？、“”]/.test(gap)) return null;
    const entries = entriesFor(
      tokens.slice(start, end + 1).map((token) => token.text),
      column,
    );
    return entries && { text: gap, end, entry: bestEntry(entries, englishSentence) };
  };
  const around = () => {
    for (let length = 4; length > picked.length; length--)
      for (let start = last - length + 1; start <= first; start++) {
        const found = read(start, start + length - 1);
        if (found) return found;
      }
    return null;
  };

  const whole = read(first, last);
  const wider = column === EN && whole ? null : around();
  if (wider) return [wider];
  if (whole) return [whole];
  const found = [];
  for (let start = first; start <= last; start++) {
    let match = null;
    for (let end = last; end >= start && !match; end--) match = read(start, end);
    if (!match) continue;
    found.push(match);
    start = match.end;
  }
  return found.slice(0, MAX_ENTRIES);
};
