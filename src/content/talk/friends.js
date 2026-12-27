/* The people you can talk to. Every line is [English, Vietnamese, Chinese]. */
const FRIENDS = {
  natalie: {
    name: 'Natalie',
    role: ['a friend who listens', 'người bạn luôn lắng nghe', '愿意倾听的朋友'],
    hello: [
      'Hey, come sit with me. How is your heart today?',
      'Hey, ngồi xuống đây với mình. Hôm nay lòng bạn thế nào?',
      '嘿，过来和我坐坐。今天你的心情怎么样？',
    ],
    stay: [
      'Then we just sit here. You do not have to explain anything. I am not going anywhere.',
      'Vậy mình cứ ngồi đây thôi. Bạn không cần giải thích gì hết. Mình không đi đâu cả.',
      '那我们就坐在这里。你什么都不用解释。我哪儿也不去。',
    ],
    glad: [
      'I am glad. Be as gentle with yourself as you would be with me.',
      'Mình mừng lắm. Hãy dịu dàng với bản thân như cách bạn vẫn dịu dàng với mình nhé.',
      '真好。请像对我一样，温柔地对待自己。',
    ],
  },
  vilect: {
    name: 'Vilect',
    role: ['calm, one step at a time', 'điềm tĩnh, gỡ từng bước một', '冷静，一步一步来'],
    hello: [
      'Hi. No rush. Tell me what is on your mind, and we will look at it together.',
      'Chào bạn. Không cần vội. Kể mình nghe chuyện gì đang ở trong đầu bạn, mình cùng xem nhé.',
      '你好。不着急。告诉我你在想什么，我们一起看看。',
    ],
    stay: [
      'Okay. No solutions, no advice. I will play something slow, and you just rest.',
      'Được. Không giải pháp, không lời khuyên. Mình đàn một bài thật chậm, bạn cứ nghỉ đi.',
      '好。没有办法，也没有建议。我弹一首慢慢的曲子，你好好休息。',
    ],
    glad: [
      'Good. One small step is enough for today.',
      'Tốt rồi. Hôm nay một bước nhỏ là đủ.',
      '很好。今天走一小步就够了。',
    ],
  },
  sherry: {
    name: 'Sherry',
    role: ['sunshine and honest words', 'vui vẻ và nói thật lòng', '像阳光一样，说真心话'],
    hello: [
      'There you are! I saved you a seat. Good day, bad day, or a weird one?',
      'Bạn đây rồi! Mình giữ chỗ cho bạn nè. Hôm nay vui, buồn hay kỳ kỳ?',
      '你来啦！我给你留了位子。今天是好日子、坏日子，还是怪怪的日子？',
    ],
    stay: [
      'Say no more. I brought snacks. We can be quiet together, I promise. I will try.',
      'Khỏi nói thêm. Mình mang đồ ăn vặt rồi. Mình ngồi im với nhau nha, hứa luôn. Mình sẽ cố.',
      '不用多说。我带了零食。我们可以一起安静待着，我保证。我尽量。',
    ],
    glad: [
      'Yes! That is my girl. Now drink some water, please.',
      'Đó! Phải vậy chứ! Giờ thì uống miếng nước giùm mình nha.',
      '对！这才是我的好姐妹。现在请喝点水。',
    ],
  },
  cheryl: {
    name: 'Cheryl',
    role: ['a gentle dreamer with a notebook', 'cô bạn mơ mộng, luôn có cuốn sổ', '带着笔记本的温柔梦想家'],
    hello: [
      'Hi, you. I was just writing about good things. What should we write about you today?',
      'Chào bạn. Mình đang viết về những điều đẹp nè. Hôm nay mình viết gì về bạn đây?',
      '嗨，你来了。我正在写美好的事情。今天我们写点关于你的什么呢？',
    ],
    stay: [
      'Then let us just look out of the window together. I will turn the pages quietly.',
      'Vậy mình cùng ngắm cửa sổ thôi nhé. Mình sẽ lật sách thật khẽ.',
      '那我们就一起看看窗外吧。我会轻轻地翻书。',
    ],
    glad: [
      'That goes in my notebook, on the page of good things.',
      'Câu này mình ghi vào sổ, ở trang những điều đẹp.',
      '这句话我要记在笔记本里，写在美好的那一页。',
    ],
  },
  meow: {
    name: 'Meow',
    role: ['a cat, gives no advice', 'một chú mèo, không khuyên gì cả', '一只猫，不给建议'],
    hello: [
      'Purr. (Meow moves over to make room for you.)',
      'Grừ. (Meow nhích qua một bên chừa chỗ cho bạn.)',
      '呼噜。（Meow 挪了挪，给你让出位子。）',
    ],
    stay: [
      '(Meow puts one warm paw on your hand and closes his eyes.)',
      '(Meow đặt một chân ấm lên tay bạn rồi nhắm mắt lại.)',
      '（Meow 把一只暖暖的爪子放在你手上，闭上了眼睛。）',
    ],
    glad: ['Prrr.', 'Grừ grừ.', '呼噜噜。'],
  },
};

const PETS = [
  [
    'Prrr. (He leans into your hand.)',
    'Grừ grừ. (Chú dụi đầu vào tay bạn.)',
    '呼噜噜。（它把头靠进你的手心。）',
  ],
  [
    'Prrrrr. (He rolls over. This is a great honour.)',
    'Grừừừ. (Chú lăn ra ngửa bụng. Vinh dự lắm đó.)',
    '呼噜噜噜。（它翻了个身。这可是极大的荣幸。）',
  ],
  [
    'Purr. (He pretends that he does not like it. He likes it.)',
    'Grừ. (Chú giả vờ không thích. Thật ra thích lắm.)',
    '呼噜。（它假装不喜欢。其实很喜欢。）',
  ],
  [
    '(He falls asleep on your sleeve. You cannot move now. Those are the rules.)',
    '(Chú ngủ quên trên tay áo bạn. Giờ bạn không được cử động. Luật là vậy.)',
    '（它在你的袖子上睡着了。你现在不能动。这是规矩。）',
  ],
];
