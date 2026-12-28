/* What every friend talks about in every topic of the city. The files next to this one fill it. */
const CHATS = {};

/**
 * @param {string} topic the id of a group, or 'saved' or 'journal'
 * @param {Object<string, {hello, topics: [question, answer, guideId?][], glad?}>} friends
 * Texts are [en, vi, zh]. No two topics share a line.
 */
const defineChats = (topic, friends) => (CHATS[topic] = friends);

/* On the page of a guide the friends talk about that guide. {title} is its title. */
const GUIDE_HELLO = {
  natalie: [
    'I was just reading “{title}” too. Shall we go through it together?',
    'Mình cũng đang đọc “{title}” nè. Mình cùng xem với nhau nhé?',
    '我也正在看“{title}”。我们一起看好吗？',
  ],
  vilect: [
    '“{title}” looks like a lot at first. We only need one step from it.',
    '“{title}” mới nhìn thì thấy nhiều. Mình chỉ cần lấy ra một bước thôi.',
    '“{title}”刚看起来内容很多。我们只需要从里面选一步。',
  ],
  sherry: [
    'Ooh, “{title}”! I have a favourite part. Want to hear it?',
    'Ồ, “{title}”! Mình có một đoạn thích nhất luôn. Muốn nghe không?',
    '哦，“{title}”！我有最喜欢的一段。想听吗？',
  ],
  cheryl: [
    'I copied a few lines from “{title}” into my notebook. Ask me about them.',
    'Mình có chép vài dòng từ “{title}” vào sổ. Bạn hỏi mình đi.',
    '我从“{title}”里抄了几行到笔记本上。问问我吧。',
  ],
  meow: [
    '(Meow is lying on “{title}”. You will have to read around him.)',
    '(Meow đang nằm đè lên “{title}”. Bạn đành đọc vòng quanh chú thôi.)',
    '（Meow 正躺在“{title}”上面。你只好绕着它读了。）',
  ],
};

/* Which parts of a guide a friend picks: [question, (words of the guide) => answer] */
const tipOf = (index) => (words) => words.tips[index % words.tips.length].join(': ');
const GUIDE_TOPICS = {
  natalie: [
    [['Where do I start?', 'Mình bắt đầu từ đâu?', '我从哪里开始？'], tipOf(0)],
    [['Give me a sentence to keep', 'Cho mình một câu để giữ', '给我一句可以记住的话'], (words) => words.say],
  ],
  vilect: [
    [['What is one small step?', 'Một bước nhỏ là gì?', '一小步是什么？'], (words) => words.tonight],
    [['What do people forget?', 'Người ta hay quên điều gì?', '大家常忘记什么？'], tipOf(1)],
  ],
  sherry: [[['Tell me your favourite part', 'Kể đoạn bạn thích nhất đi', '说说你最喜欢的一段'], tipOf(2)]],
  cheryl: [
    [['Why does it matter?', 'Vì sao chuyện này quan trọng?', '这为什么重要？'], (words) => words.why],
    [['Read me your notes', 'Đọc sổ của bạn cho mình nghe', '把你的笔记读给我听'], tipOf(3)],
  ],
  meow: [],
};
