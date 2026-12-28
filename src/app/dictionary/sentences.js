/* Every text of the site exists in three languages, so the sentence around a word can be shown in the other two. */
const plain = (text) => text.replace(/\s+/g, ' ').trim();

/** Text in any language => the same text in all three. */
const textIndex = () => {
  if (textIndex.map) return textIndex.map;
  textIndex.map = new Map();
  const add = (texts) => texts.forEach((text) => textIndex.map.set(plain(text), texts));
  const collect = (value) => {
    if (Array.isArray(value) && value.length === 3 && value.every((item) => typeof item === 'string'))
      add(value);
    else if (value && typeof value === 'object') Object.values(value).forEach(collect);
  };
  collect([UI, JOURNAL, ACCOUNT, TALK, FRIENDS, PETS, MOODS, CHATS, GUIDE_TOPICS, CIRCLES]);
  for (const { title, sign, blurb, action, groups } of DISTRICTS)
    collect([
      title,
      sign,
      blurb,
      action,
      groups.map(({ title, parts = [] }) => [title, ...parts.map((part) => [part.title, part.hint])]),
    ]);
  for (const { texts } of GUIDES) {
    const versions = LANGUAGES.map(({ id }) => texts[id]);
    for (const field of ['title', 'why', 'say', 'tonight', 'care'])
      if (versions[0][field]) add(versions.map((words) => words[field]));
    versions[0].tips.forEach((_, i) =>
      [0, 1].forEach((part) => add(versions.map(({ tips }) => tips[i][part]))),
    );
  }
  return textIndex.map;
};

const sentencesOf = (text) => text.match(/[^.!?。！？…]+[.!?。！？…]*[”’"'）)]*\s*/g) || [text];

/** The sentences that hold the letters from..to, in all three languages. */
const sentencesAt = (texts, from, to) => {
  const parts = texts.map(sentencesOf);
  if (parts.some(({ length }) => length !== parts[0].length)) return texts;
  let end = 0;
  const picked = parts[language.index].map((sentence) => {
    const start = end;
    end += sentence.length;
    return start < to && end > from;
  });
  return parts.map((sentences) => plain(sentences.filter((_, i) => picked[i]).join('')));
};
