/* What the people of Bling City say when you tap them. Every line is [English, Vietnamese].
   A mood has one answer from each friend, then three things you can say back:
   [what you say, what they answer, guide to read next]. */
const FRIENDS = {
  natalie: {
    name: 'Natalie',
    role: ['a friend who listens', 'người bạn luôn lắng nghe'],
    hello: [
      'Hey, come sit with me. How is your heart today?',
      'Hey, ngồi xuống đây với mình. Hôm nay lòng bạn thế nào?',
    ],
    stay: [
      'Then we just sit here. You do not have to explain anything. I am not going anywhere.',
      'Vậy mình cứ ngồi đây thôi. Bạn không cần giải thích gì hết. Mình không đi đâu cả.',
    ],
    glad: [
      'I am glad. Be as gentle with yourself as you would be with me.',
      'Mình mừng lắm. Hãy dịu dàng với bản thân như cách bạn vẫn dịu dàng với mình nhé.',
    ],
  },
  vilect: {
    name: 'Vilect',
    role: ['calm, one step at a time', 'điềm tĩnh, gỡ từng bước một'],
    hello: [
      'Hi. No rush. Tell me what is on your mind, and we will look at it together.',
      'Chào bạn. Không cần vội. Kể mình nghe chuyện gì đang ở trong đầu bạn, mình cùng xem nhé.',
    ],
    stay: [
      'Okay. No solutions, no advice. I will play something slow, and you just rest.',
      'Được. Không giải pháp, không lời khuyên. Mình đàn một bài thật chậm, bạn cứ nghỉ đi.',
    ],
    glad: ['Good. One small step is enough for today.', 'Tốt rồi. Hôm nay một bước nhỏ là đủ.'],
  },
  sherry: {
    name: 'Sherry',
    role: ['sunshine and honest words', 'vui vẻ và nói thật lòng'],
    hello: [
      'There you are! I saved you a seat. Good day, bad day, or a weird one?',
      'Bạn đây rồi! Mình giữ chỗ cho bạn nè. Hôm nay vui, buồn hay kỳ kỳ?',
    ],
    stay: [
      'Say no more. I brought snacks. We can be quiet together, I promise. I will try.',
      'Khỏi nói thêm. Mình mang đồ ăn vặt rồi. Mình ngồi im với nhau nha, hứa luôn. Mình sẽ cố.',
    ],
    glad: [
      'Yes! That is my girl. Now drink some water, please.',
      'Đó, phải vậy chứ! Giờ thì uống miếng nước giùm mình nha.',
    ],
  },
  cheryl: {
    name: 'Cheryl',
    role: ['a gentle dreamer with a notebook', 'cô bạn mơ mộng, luôn có cuốn sổ'],
    hello: [
      'Hi, you. I was just writing about good things. What should we write about you today?',
      'Chào bạn. Mình đang viết về những điều đẹp nè. Hôm nay mình viết gì về bạn đây?',
    ],
    stay: [
      'Then let us just look out of the window together. I will turn the pages quietly.',
      'Vậy mình cùng ngắm cửa sổ thôi nhé. Mình sẽ lật sách thật khẽ.',
    ],
    glad: [
      'That goes in my notebook, on the page of good things.',
      'Câu này mình ghi vào sổ, ở trang những điều đẹp.',
    ],
  },
  meow: {
    name: 'Meow',
    role: ['a cat, gives no advice', 'một chú mèo, không khuyên gì cả'],
    hello: [
      'Purr. (Meow moves over to make room for you.)',
      'Grừ. (Meow nhích qua một bên chừa chỗ cho bạn.)',
    ],
    stay: [
      '(Meow puts one warm paw on your hand and closes his eyes.)',
      '(Meow đặt một chân ấm lên tay bạn rồi nhắm mắt lại.)',
    ],
    glad: ['Prrr.', 'Grừ grừ.'],
  },
};

const PETS = [
  ['Prrr. (He leans into your hand.)', 'Grừ grừ. (Chú dụi đầu vào tay bạn.)'],
  ['Prrrrr. (He rolls over. This is a great honour.)', 'Grừừừ. (Chú lăn ra ngửa bụng. Vinh dự lắm đó.)'],
  [
    'Purr. (He pretends that he does not like it. He likes it.)',
    'Grừ. (Chú giả vờ không thích. Thật ra thích lắm.)',
  ],
  [
    '(He falls asleep on your sleeve. You cannot move now. Those are the rules.)',
    '(Chú ngủ quên trên tay áo bạn. Giờ bạn không được cử động. Luật là vậy.)',
  ],
];

const MOODS = [
  {
    label: ['I feel sad', 'Mình buồn'],
    natalie: [
      'I am sorry it hurts. You can be sad here, you do not have to hide it. What does it feel like?',
      'Thương bạn. Ở đây bạn được buồn, không cần giấu đâu. Nỗi buồn đó giống như thế nào?',
    ],
    vilect: [
      'Thank you for telling me. Sadness is heavy, so let us put it down for a minute. Where does it come from?',
      'Cảm ơn bạn đã nói với mình. Nỗi buồn nặng lắm, mình đặt nó xuống một chút nhé. Nó đến từ đâu?',
    ],
    sherry: [
      'Oh no. Come here, big hug. I will not say “cheer up”. Tell me what happened?',
      'Trời ơi. Lại đây ôm cái nào. Mình sẽ không nói “vui lên đi” đâu. Có chuyện gì vậy?',
    ],
    cheryl: [
      'Sad days are allowed here. I will make tea, you talk. What happened?',
      'Ở đây được phép buồn. Mình pha trà, bạn kể nhé. Có chuyện gì vậy?',
    ],
    options: [
      [
        ['I do not know why', 'Mình không biết vì sao'],
        [
          'You do not need a reason. Sometimes the body is tired before the mind knows it. Have you slept, eaten and been outside today? Start with the easiest one.',
          'Buồn không cần lý do. Đôi khi cơ thể mệt trước khi mình kịp nhận ra. Hôm nay bạn đã ngủ, đã ăn, đã ra ngoài chưa? Bắt đầu từ việc dễ nhất nhé.',
        ],
        'be-kind-to-yourself',
      ],
      [
        ['Something bad happened', 'Có chuyện không vui xảy ra'],
        [
          'That sounds hard, and it makes sense that you feel this way. You do not have to fix it tonight. Write down what happened, then what you need now.',
          'Nghe khó khăn thật, bạn thấy vậy là phải thôi. Tối nay chưa cần giải quyết. Hãy viết ra chuyện đã xảy ra, rồi viết điều bạn cần lúc này.',
        ],
        'build-emotional-strength',
      ],
      [
        ['I want to cry', 'Mình muốn khóc'],
        [
          'Then cry. It is not weakness, it is how a full heart makes room. Wash your face with warm water after that, and go to bed early.',
          'Vậy thì khóc đi. Khóc không phải là yếu đuối, đó là cách trái tim đầy quá tự dọn chỗ. Xong rồi rửa mặt bằng nước ấm và ngủ sớm nhé.',
        ],
        'build-journal',
      ],
    ],
  },
  {
    label: ['I feel anxious', 'Mình lo lắng'],
    natalie: [
      'Your alarm is ringing loudly today. You are safe in this minute. What is it about?',
      'Hôm nay chuông báo động trong bạn kêu to quá. Ngay phút này bạn vẫn an toàn. Bạn đang lo chuyện gì?',
    ],
    vilect: [
      'Let us slow it down. First your shoulders, then the problem. What is the loudest thought?',
      'Mình cho nó chậm lại nhé. Thả lỏng vai trước, rồi mới tới chuyện kia. Suy nghĩ nào đang to nhất?',
    ],
    sherry: [
      'Ugh, the brain at full speed. I know that one. What is it shouting at you?',
      'Ôi, cái não chạy hết tốc lực. Mình biết cảm giác đó. Nó đang la gì với bạn vậy?',
    ],
    cheryl: [
      'Let us write the worries down and look at them one by one. Which one is the loudest?',
      'Mình viết từng nỗi lo ra giấy rồi xem từng cái nhé. Cái nào đang ồn ào nhất?',
    ],
    options: [
      [
        ['What if everything goes wrong?', 'Lỡ mọi thứ hỏng hết thì sao?'],
        [
          'Then ask one more question: what if it goes okay? A worry is a guess, not news. Choose one small thing you can do in ten minutes and let the rest wait.',
          'Vậy hỏi thêm một câu nữa: lỡ mọi chuyện ổn thì sao? Lo lắng chỉ là phỏng đoán, không phải tin tức. Chọn một việc nhỏ làm được trong mười phút, phần còn lại để sau.',
        ],
        'deal-anxiety',
      ],
      [
        ['I cannot stop thinking', 'Mình không ngừng nghĩ được'],
        [
          'Put the thoughts on paper, all of them, even the silly ones. The mind repeats things because it is afraid to forget them. Paper remembers for you.',
          'Trút hết suy nghĩ ra giấy, kể cả những điều ngớ ngẩn. Đầu óc lặp đi lặp lại vì sợ quên. Để tờ giấy nhớ giùm bạn.',
        ],
        'deal-overthinking',
      ],
      [
        ['Work or school scares me', 'Mình sợ chuyện học, chuyện làm'],
        [
          'Cut it into pieces until one piece looks boring. Do that one first. You do not need to feel ready to begin.',
          'Cắt việc đó ra thật nhỏ, tới khi có một mẩu trông chán phèo. Làm mẩu đó trước. Không cần thấy sẵn sàng mới được bắt đầu.',
        ],
        'be-disciplined',
      ],
      [
        ['I lose focus all the time', 'Mình hay bị mất tập trung'],
        [
          'That is not a character flaw. Put the phone in another room, write down one task and try ten minutes. If your mind runs off, just bring it back. Coming back is the whole skill.',
          'Đó không phải là tật xấu của bạn. Để điện thoại sang phòng khác, viết ra đúng một việc rồi thử mười phút. Đầu óc có chạy đi thì cứ dắt nó về. Biết quay lại chính là kỹ năng.',
        ],
        'be-focused',
      ],
    ],
  },
  {
    label: ['I am exhausted', 'Mình kiệt sức'],
    natalie: [
      'You have carried a lot. Being tired does not mean you are weak. What kind of tired is it?',
      'Bạn đã gánh nhiều quá rồi. Mệt không có nghĩa là yếu. Bạn đang mệt kiểu nào?',
    ],
    vilect: [
      'Then we do not add anything today, we only remove. What takes the most from you?',
      'Vậy hôm nay mình không thêm gì cả, chỉ bớt đi thôi. Điều gì đang lấy của bạn nhiều sức nhất?',
    ],
    sherry: [
      'Shoes off. Phone down. You are officially off duty. What wore you out?',
      'Cởi giày ra. Bỏ điện thoại xuống. Bạn chính thức hết ca. Cái gì làm bạn mệt vậy?',
    ],
    cheryl: [
      'Even flowers close at night. What has been taking your energy?',
      'Hoa còn khép lại lúc đêm về mà. Điều gì đang rút hết sức của bạn?',
    ],
    options: [
      [
        ['Too much work', 'Quá nhiều việc'],
        [
          'Not everything on your list is really yours, and not everything is for today. Cross out one, move one, and say no to one.',
          'Không phải việc nào trong danh sách cũng là của bạn, và không phải việc nào cũng của hôm nay. Gạch một việc, dời một việc, từ chối một việc.',
        ],
        'deal-burnout',
      ],
      [
        ['I sleep badly', 'Mình ngủ không ngon'],
        [
          'Tonight, make it easy: dim light, cool room, phone far away. If sleep does not come, rest is still rest.',
          'Tối nay làm mọi thứ dễ thôi: đèn dịu, phòng mát, điện thoại để xa. Nếu chưa ngủ được thì nằm nghỉ cũng là nghỉ.',
        ],
        'rest-sleep',
      ],
      [
        ['I care for everybody else', 'Mình lo cho tất cả mọi người'],
        [
          'And who cares for you? You are allowed to be on your own list. Rest is not something you must earn.',
          'Vậy ai lo cho bạn? Bạn cũng được có tên trong danh sách của mình. Nghỉ ngơi không phải là thứ phải kiếm mới có.',
        ],
        'build-boundaries',
      ],
    ],
  },
  {
    label: ['I feel lonely', 'Mình cô đơn'],
    natalie: [
      'I am happy you came. Many people feel this way and almost nobody says it. When is it strongest?',
      'Mình vui vì bạn ghé qua. Rất nhiều người thấy vậy mà hầu như chẳng ai nói ra. Lúc nào bạn thấy cô đơn nhất?',
    ],
    vilect: [
      'Loneliness is like hunger: it only says that you need something. What do you miss?',
      'Cô đơn giống như đói bụng: nó chỉ báo là bạn đang cần điều gì đó. Bạn đang thiếu điều gì?',
    ],
    sherry: [
      'Well, now you have me and a cat. That is a start. What is it like lately?',
      'Giờ bạn có mình với một con mèo rồi nè. Khởi đầu vậy cũng được. Dạo này sao rồi?',
    ],
    cheryl: [
      'Come sit beside me. You can share my book and my blanket. When do you feel it most?',
      'Ngồi cạnh mình nè, chung sách chung chăn luôn. Lúc nào bạn thấy vậy nhất?',
    ],
    options: [
      [
        ['I have nobody to talk to', 'Mình không có ai để nói chuyện'],
        [
          'Send one small message today, even “I saw this and thought of you”. Friendship grows from many tiny hellos, not from one perfect talk.',
          'Hôm nay nhắn một tin nho nhỏ thôi, kiểu “thấy cái này tự nhiên nhớ bạn”. Tình bạn lớn lên từ nhiều lời chào bé xíu, không phải từ một cuộc nói chuyện hoàn hảo.',
        ],
        'deal-loneliness',
      ],
      [
        ['I am far from home', 'Mình ở xa nhà'],
        [
          'Being far away is hard work that nobody sees. Cook one dish from home this week, and find one place where people start to know your face.',
          'Sống xa nhà cực lắm mà chẳng ai thấy. Tuần này nấu một món quê mình, rồi tìm một nơi mà người ta dần quen mặt bạn.',
        ],
        'build-new-beginning',
      ],
      [
        ['I am with people, but still alone', 'Ở giữa mọi người mà vẫn thấy một mình'],
        [
          'Maybe they know what you do, but not how you are. Choose one safe person and tell them one true thing.',
          'Có lẽ họ biết bạn làm gì, nhưng không biết bạn đang thế nào. Chọn một người bạn thấy an tâm và nói với họ một điều thật lòng.',
        ],
        'be-a-good-friend',
      ],
    ],
  },
  {
    label: ['I am angry', 'Mình tức giận'],
    natalie: [
      'Good that you say it. Anger often stands guard in front of something soft. What happened?',
      'Nói ra được là tốt. Cơn giận thường đứng canh cho một chỗ mềm yếu nào đó. Có chuyện gì vậy?',
    ],
    vilect: [
      'Fair enough. Do not send any messages yet. Tell me first. What was it?',
      'Cũng phải thôi. Khoan hãy nhắn tin cho ai nhé. Kể mình trước đã. Chuyện gì thế?',
    ],
    sherry: [
      'Ooh, who do we not like today? Tell me everything.',
      'Ủa, hôm nay mình không ưa ai? Kể hết cho mình nghe.',
    ],
    cheryl: [
      'Anger often guards something important. What was it guarding this time?',
      'Cơn giận thường đang bảo vệ một điều quan trọng. Lần này nó bảo vệ điều gì?',
    ],
    options: [
      [
        ['Somebody crossed a line', 'Có người vượt quá giới hạn'],
        [
          'Then your anger is doing its job: it shows you where the line is. Wait until you are calm and say one clear sentence: “That is not okay for me.”',
          'Vậy cơn giận đang làm đúng việc của nó: chỉ cho bạn thấy ranh giới ở đâu. Đợi bình tĩnh rồi nói một câu rõ ràng: “Mình thấy như vậy không ổn.”',
        ],
        'build-boundaries',
      ],
      [
        ['My family does not understand me', 'Gia đình không hiểu mình'],
        [
          'You can love them and still disagree. You do not need to win the talk. You may also leave the room and come back later.',
          'Bạn có thể thương họ mà vẫn không đồng ý. Không cần phải thắng cuộc nói chuyện đó. Bạn cũng có thể ra ngoài một lúc rồi quay lại sau.',
        ],
        'deal-family-pressure',
      ],
      [
        ['I am angry at myself', 'Mình giận chính mình'],
        [
          'You did what you could with what you knew that day. Say what you will do differently, once. Then stop the trial.',
          'Hôm đó bạn đã làm hết sức với những gì mình biết. Nói một lần thôi: lần sau mình sẽ làm khác thế nào. Rồi kết thúc phiên toà.',
        ],
        'be-kind-to-yourself',
      ],
    ],
  },
  {
    label: ['My heart is broken', 'Mình đau lòng vì yêu'],
    natalie: [
      'Oh, love. That pain is real, even your body feels it. Where are you in it?',
      'Thương quá. Nỗi đau đó có thật, cả cơ thể cũng thấy đau. Giờ bạn đang ở đoạn nào rồi?',
    ],
    vilect: [
      'I am sorry. It takes as long as it takes. What is the hardest part right now?',
      'Mình rất tiếc. Cần bao lâu thì cứ bấy lâu. Lúc này điều gì khó nhất?',
    ],
    sherry: [
      'Their loss, and I mean it. But I know it hurts. What is going on?',
      'Người đó mất bạn mới là thiệt, mình nói thật. Nhưng mình biết là đau. Chuyện sao rồi?',
    ],
    cheryl: [
      'I am so sorry. A broken heart is proof that you loved bravely. Where are you now?',
      'Mình thương bạn lắm. Đau lòng nghĩa là bạn đã yêu rất can đảm. Giờ bạn đang thế nào?',
    ],
    options: [
      [
        ['I miss them so much', 'Mình nhớ người đó quá'],
        [
          'Missing someone does not mean you must go back. Mute their page for thirty days. You are not being cold, you are letting the wound close.',
          'Nhớ không có nghĩa là phải quay lại. Tắt thông báo trang của người ta ba mươi ngày nhé. Bạn không lạnh lùng, bạn chỉ để vết thương kịp lành.',
        ],
        'deal-heartbreak',
      ],
      [
        ['They did not choose me', 'Người ta không chọn mình'],
        [
          'That tells you about the fit, not about your worth. You were not too much, and you were not too little.',
          'Điều đó nói về sự phù hợp, không nói về giá trị của bạn. Bạn không quá nhiều, cũng không quá ít.',
        ],
        'deal-rejection',
      ],
      [
        ['Should I leave?', 'Mình có nên rời đi không?'],
        [
          'I cannot decide that for you. But ask: am I more myself with this person, or less? And if you are ever afraid of them, please tell someone you trust today.',
          'Mình không quyết định thay bạn được. Nhưng hãy tự hỏi: ở bên người này, mình được là mình nhiều hơn hay ít đi? Và nếu có lúc nào bạn sợ người đó, hãy nói với một người bạn tin ngay hôm nay.',
        ],
        'build-dating-standards',
      ],
    ],
  },
  {
    label: ['I am not good enough', 'Mình thấy mình không đủ tốt'],
    natalie: [
      'Who told you that? I see somebody who keeps trying. When does that voice get loud?',
      'Ai nói với bạn vậy? Mình thấy một người vẫn luôn cố gắng. Khi nào giọng nói đó to nhất?',
    ],
    vilect: [
      'That is a feeling, not a measurement. Let us check it. What started it?',
      'Đó là cảm giác, không phải phép đo. Mình cùng kiểm tra lại nhé. Nó bắt đầu từ đâu?',
    ],
    sherry: [
      'Excuse me? I will argue with that voice personally. What did it say?',
      'Gì cơ? Để mình cãi tay đôi với cái giọng đó. Nó nói gì với bạn?',
    ],
    cheryl: [
      'I keep a list of things I admire in my friends. Yours is long. What makes you doubt it?',
      'Mình có một danh sách những điều mình quý ở bạn bè. Của bạn dài lắm. Điều gì làm bạn nghi ngờ?',
    ],
    options: [
      [
        ['Everyone is ahead of me', 'Ai cũng đi trước mình'],
        [
          'You see their best photo and compare it with your whole day. Compare yourself with you, one year ago. What can you do now that she could not?',
          'Bạn đang lấy tấm hình đẹp nhất của họ so với cả một ngày của mình. Hãy so với chính bạn một năm trước. Giờ bạn làm được gì mà cô ấy chưa làm được?',
        ],
        'deal-comparison',
      ],
      [
        ['I do not like how I look', 'Mình không thích ngoại hình của mình'],
        [
          'Your body is not a project with a deadline. It carried you through every hard day so far. Say thank you to one part of it tonight.',
          'Cơ thể bạn không phải một dự án có hạn chót. Nó đã đưa bạn qua mọi ngày khó khăn tới giờ. Tối nay cảm ơn một phần của nó nhé.',
        ],
        'body-love',
      ],
      [
        ['Somebody criticised me', 'Có người chê mình'],
        [
          'Keep the useful part, if there is one, and give the rest back. One opinion is not a mirror.',
          'Giữ lại phần có ích, nếu có, phần còn lại trả về cho họ. Ý kiến của một người không phải là tấm gương.',
        ],
        'deal-criticism',
      ],
    ],
  },
  {
    label: ['I am happy today', 'Hôm nay mình vui'],
    natalie: [
      'Oh, I love this! Stay in it for a moment. What made it good?',
      'Ôi thích quá! Ở lại trong niềm vui này thêm chút nhé. Điều gì làm hôm nay vui vậy?',
    ],
    vilect: [
      'That is good to hear. Let us remember how we got here. What happened?',
      'Nghe vui thật. Mình nhớ lại xem vì sao được vậy nhé. Có chuyện gì thế?',
    ],
    sherry: [
      'Yesss! Dance first, details after. Okay, now the details!',
      'Yeahhh! Nhảy trước, kể sau. Rồi, giờ kể đi!',
    ],
    cheryl: [
      'Let us keep this day like a pressed flower. What made it good?',
      'Mình ép ngày hôm nay lại như ép một bông hoa nhé. Điều gì làm nó đẹp vậy?',
    ],
    options: [
      [
        ['I did something hard', 'Mình làm được một việc khó'],
        [
          'And you did it yourself. Write it down with the date. On a grey day you will need the proof.',
          'Và chính bạn đã làm được. Viết lại kèm ngày tháng nhé. Vào một ngày xám xịt, bạn sẽ cần bằng chứng này.',
        ],
        'be-confident',
      ],
      [
        ['I had a lovely day with someone', 'Mình có một ngày dễ thương với ai đó'],
        [
          'Tell them. “I had a good time today” is a tiny sentence that people keep for years.',
          'Nói cho người đó biết nhé. “Hôm nay vui quá” là một câu bé xíu mà người ta giữ được nhiều năm.',
        ],
        'be-a-good-friend',
      ],
      [
        ['Nothing special, just peaceful', 'Không có gì đặc biệt, chỉ thấy yên bình'],
        [
          'That is the best kind. Peace is not boring, it is what everybody is looking for.',
          'Đó là kiểu vui tuyệt nhất. Bình yên không hề chán, đó là thứ ai cũng đang đi tìm.',
        ],
        'be-present',
      ],
    ],
  },
];

const TALK = {
  invite: ['Talk to', 'Nói chuyện với'],
  close: ['Close', 'Đóng'],
  language: ['Tiếng Việt', 'English'],
  you: ['You', 'Bạn'],
  read: ['A guide for this', 'Bài đọc cho chuyện này'],
  heavy: ['It is too heavy for me', 'Chuyện này quá sức mình'],
  stay: ['Just stay with me', 'Chỉ cần ngồi với mình thôi'],
  helps: ['That helps a little', 'Mình thấy đỡ hơn chút'],
  again: ['Talk about something else', 'Nói chuyện khác'],
  bye: ['Bye for now', 'Tạm biệt nhé'],
  breathe: ['Breathe with me', 'Thở cùng mình'],
  breatheIntro: ['Follow the circle. Five slow breaths.', 'Nhìn theo vòng tròn nhé. Năm hơi thở thật chậm.'],
  breatheIn: ['Breathe in', 'Hít vào'],
  breatheOut: ['Breathe out', 'Thở ra'],
  breatheDone: [
    'Well done. Feel your shoulders. Are they a little lower now?',
    'Giỏi lắm. Để ý vai bạn xem. Đã thả xuống được chút nào chưa?',
  ],
  pet: ['Pet Meow', 'Vuốt ve Meow'],
  tell: ['Tell Meow a secret', 'Kể Meow nghe một bí mật'],
  tellIntro: [
    '(Meow turns one ear towards you.) Write anything. It is not sent or saved, and it disappears when you give it to him.',
    '(Meow vểnh một tai về phía bạn.) Viết gì cũng được. Không gửi đi đâu, không lưu lại, và sẽ biến mất khi bạn đưa cho chú.',
  ],
  tellLabel: ['Your secret', 'Bí mật của bạn'],
  tellGive: ['Give it to Meow', 'Đưa cho Meow'],
  told: [
    '(Meow sits on your secret. Nobody will ever get it from him.) Prrr.',
    '(Meow ngồi đè lên bí mật của bạn. Không ai lấy được từ chú đâu.) Grừ grừ.',
  ],
  care: [
    'I am really glad you said it. This is too big to carry alone, and I am only a drawing in a small web city. Please call or message somebody you trust now. If you are in danger or might hurt yourself, call your local emergency number. You deserve real help.',
    'Mình rất mừng vì bạn đã nói ra. Chuyện này quá lớn để gánh một mình, mà mình chỉ là một hình vẽ trong thành phố nhỏ trên web. Hãy gọi hoặc nhắn cho một người bạn tin tưởng ngay bây giờ. Nếu bạn đang gặp nguy hiểm hoặc có thể làm đau chính mình, hãy gọi số khẩn cấp nơi bạn sống. Bạn xứng đáng được giúp đỡ thật sự.',
  ],
  helpline: ['Find a helpline in your country', 'Tìm đường dây hỗ trợ ở nước bạn'],
  honest: [
    'These chats are written in advance. Nothing you choose or write leaves this page.',
    'Lời thoại được soạn sẵn. Những gì bạn chọn hay viết không rời khỏi trang này.',
  ],
};
