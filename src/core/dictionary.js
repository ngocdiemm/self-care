/* The little dictionary. Files in src/content/dictionary fill it: [English, Vietnamese, Chinese (pinyin)]. */
const DICTIONARY = [];
const defineWords = (entries) => DICTIONARY.push(...entries);
