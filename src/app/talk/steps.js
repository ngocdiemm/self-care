/* The conversation. Every step returns what the friend says, and optionally: the visitor's last words,
   a face, a guide, something extra, something to run, and the answers as [text, next step]. */
const talk = { who: 'natalie', step: null, pets: 0, timer: 0 };

const ENDINGS = [
  [TALK.breathe, ['breathe']],
  [TALK.again, ['start']],
  [TALK.bye, ['bye']],
];

const steps = {
  start: () => ({
    text: FRIENDS[talk.who].hello,
    face: 'happy',
    note: TALK.honest,
    answers:
      talk.who === 'meow'
        ? [
            [TALK.pet, ['pet']],
            [TALK.tell, ['tell']],
            [TALK.stay, ['stay']],
            [TALK.breathe, ['breathe']],
            [TALK.heavy, ['care']],
          ]
        : [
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
