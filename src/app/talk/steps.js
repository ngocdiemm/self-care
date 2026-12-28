/* The conversation. Every step returns what the friend says, and optionally: the visitor's last words,
   a face, a guide, something extra, something to run, and the answers as [text, next step]. */
const talk = { who: 'natalie', step: null, pets: 0, timer: 0, told: new Set() };

const ENDINGS = [
  [TALK.breathe, ['breathe']],
  [TALK.again, ['start']],
  [TALK.bye, ['bye']],
];

/** What the friends talk about in a group: each trip is a topic of its own, the steps of an exercise are not. */
const topicOf = (group, part) => (part && CHATS[part.id] ? part.id : group.id);

/** The topic of the open page: a group of guides, a trip, the saved guides or the journal. */
const topicOfPage = () => {
  const { guide, isJournal } = routeOf();
  if (isJournal) return 'journal';
  if (guide) return topicOf(guide.group, guide.part);
  const district = DISTRICTS.find(({ id }) => id === home.tab);
  if (!district) return SAVED;
  const group = openGroup(district);
  return topicOf(group, openPart(group));
};

/** The same thing in every language, made from the words of a guide. */
const fromGuide = (guide, write) => LANGUAGES.map(({ id }, i) => write(guide.texts[id], i));

/** What the open friend says on the open page: { hello, topics, glad }. */
const chatOfPage = () => {
  const { guide } = routeOf();
  const chat = CHATS[topicOfPage()][talk.who];
  if (!guide) return chat;
  const { guides } = guide.group;
  return {
    ...chat,
    hello: fromGuide(guide, ({ title }, i) => GUIDE_HELLO[talk.who][i].replace('{title}', title)),
    topics: [
      ...GUIDE_TOPICS[talk.who].map(([question, pick]) => [question, fromGuide(guide, pick)]),
      chat.topics[guides.indexOf(guide) % chat.topics.length],
    ],
  };
};

/** The questions that were not asked yet. */
const topicAnswers = () =>
  chatOfPage()
    .topics.map(([question], index) => [question, ['topic', index]])
    .filter(([, [, index]]) => !talk.told.has(index));

const steps = {
  start: () => ({
    text: chatOfPage().hello,
    face: 'happy',
    note: TALK.honest,
    answers:
      talk.who === 'meow'
        ? [
            ...topicAnswers(),
            [TALK.pet, ['pet']],
            [TALK.tell, ['tell']],
            [TALK.stay, ['stay']],
            [TALK.breathe, ['breathe']],
            [TALK.heavy, ['care']],
          ]
        : [
            ...topicAnswers(),
            [TALK.mood, ['moods']],
            [TALK.stay, ['stay']],
            [TALK.breathe, ['breathe']],
            [TALK.heavy, ['care']],
          ],
  }),

  topic: (index) => {
    const [you, text, guide] = chatOfPage().topics[index];
    talk.told.add(index);
    return {
      you,
      text,
      guide: guide === routeOf().guide?.id ? null : guide,
      face: 'happy',
      answers: [
        ...topicAnswers(),
        ...(talk.who === 'meow' ? [[TALK.pet, ['pet']]] : [[TALK.helps, ['thanks']]]),
        [TALK.again, ['start']],
        [TALK.heavy, ['care']],
      ],
    };
  },

  thanks: () => ({ you: TALK.helps, text: chatOfPage().glad, face: 'happy', answers: ENDINGS }),

  moods: () => ({
    you: TALK.mood,
    text: FRIENDS[talk.who].hello,
    face: 'soft',
    answers: [
      ...MOODS.map(({ label }, mood) => [label, ['mood', mood]]),
      [TALK.heavy, ['care']],
      [TALK.breathe, ['breathe']],
    ],
  }),

  mood: (mood) => ({
    you: MOODS[mood].label,
    text: MOODS[mood][talk.who],
    face: MOODS[mood].label === MOODS.at(-1).label ? 'happy' : 'soft',
    answers: [
      ...MOODS[mood].options.map(([words], option) => [words, ['answer', mood, option]]),
      [TALK.stay, ['stay']],
    ],
  }),

  answer: (mood, option) => {
    const [you, text, guide] = MOODS[mood].options[option];
    return {
      you,
      text,
      guide,
      face: 'soft',
      answers: [
        [TALK.helps, ['glad']],
        [TALK.again, ['start']],
        [TALK.heavy, ['care']],
      ],
    };
  },

  glad: () => ({ you: TALK.helps, text: FRIENDS[talk.who].glad, face: 'happy', answers: ENDINGS }),
  stay: () => ({ you: TALK.stay, text: FRIENDS[talk.who].stay, face: 'soft', answers: ENDINGS }),
  rested: () => ({ text: TALK.breatheDone, face: 'happy', answers: ENDINGS }),
  pet: () => ({ text: PETS[talk.pets++ % PETS.length], answers: [[TALK.pet, ['pet']], ...ENDINGS.slice(1)] }),
  told: () => ({ text: TALK.told, answers: ENDINGS }),

  care: () => ({
    you: TALK.heavy,
    text: TALK.care,
    face: 'soft',
    extra: `<a class="help" href="https://findahelpline.com" target="_blank" rel="noopener noreferrer">${say(TALK.helpline)}</a>`,
    answers: ENDINGS,
  }),

  tell: () => ({
    text: TALK.tellIntro,
    extra: `<form class="secret"><textarea rows="4" aria-label="${say(TALK.tellLabel)}"></textarea><button class="answer">${say(TALK.tellGive)}</button></form>`,
    answers: [[TALK.again, ['start']]],
  }),

  breathe: () => ({
    text: TALK.breatheIntro,
    face: 'soft',
    extra: '<div class="breath"><i></i><b></b></div>',
    answers: [[TALK.again, ['start']]],
    run: breatheTogether,
  }),
};
