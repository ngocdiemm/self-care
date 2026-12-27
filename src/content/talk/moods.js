/* How the visitor feels. A mood has one answer from each friend, then a few things you can say back:
   [what you say, what they answer, guide to read next]. */
const MOODS = [
  {
    label: ['I feel sad', 'Mình buồn', '我很难过'],
    natalie: [
      'I am sorry it hurts. You can be sad here, you do not have to hide it. What does it feel like?',
      'Thương bạn. Ở đây bạn được buồn, không cần giấu đâu. Nỗi buồn đó giống như thế nào?',
      '你这么痛，我很心疼。在这里可以难过，不用藏起来。那是什么样的感觉？',
    ],
    vilect: [
      'Thank you for telling me. Sadness is heavy, so let us put it down for a minute. Where does it come from?',
      'Cảm ơn bạn đã nói với mình. Nỗi buồn nặng lắm, mình đặt nó xuống một chút nhé. Nó đến từ đâu?',
      '谢谢你告诉我。悲伤很重，我们先把它放下一会儿吧。它从哪里来？',
    ],
    sherry: [
      'Oh no. Come here, big hug. I will not say “cheer up”. Tell me what happened?',
      'Trời ơi. Lại đây ôm cái nào. Mình sẽ không nói “vui lên đi” đâu. Có chuyện gì vậy?',
      '哎呀。过来，大大地抱一下。我不会说“开心点”。告诉我发生了什么？',
    ],
    cheryl: [
      'Sad days are allowed here. I will make tea, you talk. What happened?',
      'Ở đây được phép buồn. Mình pha trà, bạn kể nhé. Có chuyện gì vậy?',
      '在这里可以难过。我来泡茶，你来说。发生了什么事？',
    ],
    options: [
      [
        ['I do not know why', 'Mình không biết vì sao', '我不知道为什么'],
        [
          'You do not need a reason. Sometimes the body is tired before the mind knows it. Have you slept, eaten and been outside today? Start with the easiest one.',
          'Buồn không cần lý do. Đôi khi cơ thể mệt trước khi mình kịp nhận ra. Hôm nay bạn đã ngủ, đã ăn, đã ra ngoài chưa? Bắt đầu từ việc dễ nhất nhé.',
          '你不需要理由。有时候身体先累了，心里才知道。今天你睡了吗，吃了吗，出门了吗？从最容易的那件开始。',
        ],
        'be-kind-to-yourself',
      ],
      [
        ['Something bad happened', 'Có chuyện không vui xảy ra', '发生了不好的事'],
        [
          'That sounds hard, and it makes sense that you feel this way. You do not have to fix it tonight. Write down what happened, then what you need now.',
          'Nghe khó khăn thật, bạn thấy vậy là phải thôi. Tối nay chưa cần giải quyết. Hãy viết ra chuyện đã xảy ra, rồi viết điều bạn cần lúc này.',
          '听起来很难，你有这样的感受很正常。今晚不必解决它。写下发生了什么，再写下你现在需要什么。',
        ],
        'build-emotional-strength',
      ],
      [
        ['I want to cry', 'Mình muốn khóc', '我想哭'],
        [
          'Then cry. It is not weakness, it is how a full heart makes room. Wash your face with warm water after that, and go to bed early.',
          'Vậy thì khóc đi. Khóc không phải là yếu đuối, đó là cách trái tim đầy quá tự dọn chỗ. Xong rồi rửa mặt bằng nước ấm và ngủ sớm nhé.',
          '那就哭吧。这不是软弱，是装满的心在腾出空间。哭完用温水洗洗脸，早点睡。',
        ],
        'build-journal',
      ],
    ],
  },
  {
    label: ['I feel anxious', 'Mình lo lắng', '我很焦虑'],
    natalie: [
      'Your alarm is ringing loudly today. You are safe in this minute. What is it about?',
      'Hôm nay chuông báo động trong bạn kêu to quá. Ngay phút này bạn vẫn an toàn. Bạn đang lo chuyện gì?',
      '今天你心里的警报响得很大声。这一刻你是安全的。是关于什么的？',
    ],
    vilect: [
      'Let us slow it down. First your shoulders, then the problem. What is the loudest thought?',
      'Mình cho nó chậm lại nhé. Thả lỏng vai trước, rồi mới tới chuyện kia. Suy nghĩ nào đang to nhất?',
      '我们慢下来。先放松肩膀，再看问题。最吵的那个念头是什么？',
    ],
    sherry: [
      'Ugh, the brain at full speed. I know that one. What is it shouting at you?',
      'Ôi, cái não chạy hết tốc lực. Mình biết cảm giác đó. Nó đang la gì với bạn vậy?',
      '唉，大脑全速运转。我懂这种感觉。它在对你喊什么？',
    ],
    cheryl: [
      'Let us write the worries down and look at them one by one. Which one is the loudest?',
      'Mình viết từng nỗi lo ra giấy rồi xem từng cái nhé. Cái nào đang ồn ào nhất?',
      '我们把担心写下来，一个一个看。哪一个最吵？',
    ],
    options: [
      [
        ['What if everything goes wrong?', 'Lỡ mọi thứ hỏng hết thì sao?', '要是一切都搞砸了怎么办？'],
        [
          'Then ask one more question: what if it goes okay? A worry is a guess, not news. Choose one small thing you can do in ten minutes and let the rest wait.',
          'Vậy hỏi thêm một câu nữa: lỡ mọi chuyện ổn thì sao? Lo lắng chỉ là phỏng đoán, không phải tin tức. Chọn một việc nhỏ làm được trong mười phút, phần còn lại để sau.',
          '那就再问一个问题：要是一切顺利呢？担心只是猜测，不是新闻。选一件十分钟能做完的小事，其余的先等等。',
        ],
        'deal-anxiety',
      ],
      [
        ['I cannot stop thinking', 'Mình không ngừng nghĩ được', '我停不下来地想'],
        [
          'Put the thoughts on paper, all of them, even the silly ones. The mind repeats things because it is afraid to forget them. Paper remembers for you.',
          'Trút hết suy nghĩ ra giấy, kể cả những điều ngớ ngẩn. Đầu óc lặp đi lặp lại vì sợ quên. Để tờ giấy nhớ giùm bạn.',
          '把想法都写在纸上，全部写，傻的也写。大脑反复想，是因为怕忘记。纸会替你记住。',
        ],
        'deal-overthinking',
      ],
      [
        ['Work or school scares me', 'Mình sợ chuyện học, chuyện làm', '工作或学习让我害怕'],
        [
          'Cut it into pieces until one piece looks boring. Do that one first. You do not need to feel ready to begin.',
          'Cắt việc đó ra thật nhỏ, tới khi có một mẩu trông chán phèo. Làm mẩu đó trước. Không cần thấy sẵn sàng mới được bắt đầu.',
          '把它切成小块，直到有一块看起来很无聊。先做那一块。不用等到准备好才开始。',
        ],
        'be-disciplined',
      ],
      [
        ['I am afraid to speak to my professor', 'Mình sợ nói ý mình với giáo sư', '我不敢向教授说出想法'],
        [
          'Knowing less is not the same as having nothing to say. Write one line: “I think this, because of that.” Say only that line. The rest is a conversation, not an exam.',
          'Biết ít hơn không có nghĩa là không có gì để nói. Viết một dòng thôi: “Em nghĩ thế này, vì thế kia.” Chỉ cần nói dòng đó. Phần còn lại là trò chuyện, không phải kỳ thi.',
          '懂得少，不等于没有话可说。只写一句：“我这样想，因为那个原因。”只说这一句就好。剩下的是交流，不是考试。',
        ],
        'be-heard-by-experts',
      ],
      [
        ['I lose focus all the time', 'Mình hay bị mất tập trung', '我总是无法专心'],
        [
          'That is not a character flaw. Put the phone in another room, write down one task and try ten minutes. If your mind runs off, just bring it back. Coming back is the whole skill.',
          'Đó không phải là tật xấu của bạn. Để điện thoại sang phòng khác, viết ra đúng một việc rồi thử mười phút. Đầu óc có chạy đi thì cứ dắt nó về. Biết quay lại chính là kỹ năng.',
          '这不是你的性格缺陷。把手机放到另一个房间，写下一件事，试十分钟。如果心跑开了，把它带回来就好。会回来，就是全部的本领。',
        ],
        'be-focused',
      ],
    ],
  },
  {
    label: ['I am exhausted', 'Mình kiệt sức', '我累坏了'],
    natalie: [
      'You have carried a lot. Being tired does not mean you are weak. What kind of tired is it?',
      'Bạn đã gánh nhiều quá rồi. Mệt không có nghĩa là yếu. Bạn đang mệt kiểu nào?',
      '你扛了很多。累不代表你软弱。你是哪一种累？',
    ],
    vilect: [
      'Then we do not add anything today, we only remove. What takes the most from you?',
      'Vậy hôm nay mình không thêm gì cả, chỉ bớt đi thôi. Điều gì đang lấy của bạn nhiều sức nhất?',
      '那今天我们什么都不加，只减少。什么最消耗你？',
    ],
    sherry: [
      'Shoes off. Phone down. You are officially off duty. What wore you out?',
      'Cởi giày ra. Bỏ điện thoại xuống. Bạn chính thức hết ca. Cái gì làm bạn mệt vậy?',
      '鞋子脱掉。手机放下。你正式下班了。是什么把你累坏了？',
    ],
    cheryl: [
      'Even flowers close at night. What has been taking your energy?',
      'Hoa còn khép lại lúc đêm về mà. Điều gì đang rút hết sức của bạn?',
      '花儿晚上也会合上。最近是什么带走了你的力气？',
    ],
    options: [
      [
        ['Too much work', 'Quá nhiều việc', '工作太多'],
        [
          'Not everything on your list is really yours, and not everything is for today. Cross out one, move one, and say no to one.',
          'Không phải việc nào trong danh sách cũng là của bạn, và không phải việc nào cũng của hôm nay. Gạch một việc, dời một việc, từ chối một việc.',
          '清单上的事不全是你的，也不全是今天的。划掉一件，推迟一件，拒绝一件。',
        ],
        'deal-burnout',
      ],
      [
        ['I sleep badly', 'Mình ngủ không ngon', '我睡不好'],
        [
          'Tonight, make it easy: dim light, cool room, phone far away. If sleep does not come, rest is still rest.',
          'Tối nay làm mọi thứ dễ thôi: đèn dịu, phòng mát, điện thoại để xa. Nếu chưa ngủ được thì nằm nghỉ cũng là nghỉ.',
          '今晚简单一点：灯光暗些，房间凉些，手机放远些。就算睡不着，躺着休息也是休息。',
        ],
        'rest-sleep',
      ],
      [
        ['I care for everybody else', 'Mình lo cho tất cả mọi người', '我照顾所有人'],
        [
          'And who cares for you? You are allowed to be on your own list. Rest is not something you must earn.',
          'Vậy ai lo cho bạn? Bạn cũng được có tên trong danh sách của mình. Nghỉ ngơi không phải là thứ phải kiếm mới có.',
          '那谁来照顾你？你也可以出现在自己的清单上。休息不是需要赚来的东西。',
        ],
        'build-boundaries',
      ],
    ],
  },
  {
    label: ['I feel lonely', 'Mình cô đơn', '我觉得孤单'],
    natalie: [
      'I am happy you came. Many people feel this way and almost nobody says it. When is it strongest?',
      'Mình vui vì bạn ghé qua. Rất nhiều người thấy vậy mà hầu như chẳng ai nói ra. Lúc nào bạn thấy cô đơn nhất?',
      '你来了我很高兴。很多人都有这种感觉，却几乎没有人说出来。什么时候最强烈？',
    ],
    vilect: [
      'Loneliness is like hunger: it only says that you need something. What do you miss?',
      'Cô đơn giống như đói bụng: nó chỉ báo là bạn đang cần điều gì đó. Bạn đang thiếu điều gì?',
      '孤单就像饥饿：它只是说你需要些什么。你想念什么？',
    ],
    sherry: [
      'Well, now you have me and a cat. That is a start. What is it like lately?',
      'Giờ bạn có mình với một con mèo rồi nè. Khởi đầu vậy cũng được. Dạo này sao rồi?',
      '好啦，现在你有我和一只猫了。这是个开始。最近怎么样？',
    ],
    cheryl: [
      'Come sit beside me. You can share my book and my blanket. When do you feel it most?',
      'Ngồi cạnh mình nè. Chung sách chung chăn luôn. Lúc nào bạn thấy vậy nhất?',
      '来坐在我旁边。我的书和毯子分你一半。你什么时候感觉最强烈？',
    ],
    options: [
      [
        ['I have nobody to talk to', 'Mình không có ai để nói chuyện', '我没有人可以说话'],
        [
          'Send one small message today, even “I saw this and thought of you”. Friendship grows from many tiny hellos, not from one perfect talk.',
          'Hôm nay nhắn một tin nho nhỏ thôi, kiểu “thấy cái này tự nhiên nhớ bạn”. Tình bạn lớn lên từ nhiều lời chào bé xíu, không phải từ một cuộc nói chuyện hoàn hảo.',
          '今天发一条小小的消息吧，哪怕是“看到这个，我想起了你”。友情来自许多小小的问候，而不是一次完美的谈话。',
        ],
        'deal-loneliness',
      ],
      [
        ['I am far from home', 'Mình ở xa nhà', '我离家很远'],
        [
          'Being far away is hard work that nobody sees. Cook one dish from home this week, and find one place where people start to know your face.',
          'Sống xa nhà cực lắm mà chẳng ai thấy. Tuần này nấu một món quê mình, rồi tìm một nơi mà người ta dần quen mặt bạn.',
          '离家在外很辛苦，却没有人看见。这周做一道家乡菜，再找一个别人慢慢认识你的地方。',
        ],
        'build-new-beginning',
      ],
      [
        [
          'I am with people, but still alone',
          'Ở giữa mọi người mà vẫn thấy một mình',
          '我身边有人，却还是孤单',
        ],
        [
          'Maybe they know what you do, but not how you are. Choose one safe person and tell them one true thing.',
          'Có lẽ họ biết bạn làm gì, nhưng không biết bạn đang thế nào. Chọn một người bạn thấy an tâm và nói với họ một điều thật lòng.',
          '也许他们知道你做什么，却不知道你好不好。选一个让你安心的人，对他说一件真心的事。',
        ],
        'be-a-good-friend',
      ],
    ],
  },
  {
    label: ['I am angry', 'Mình tức giận', '我很生气'],
    natalie: [
      'Good that you say it. Anger often stands guard in front of something soft. What happened?',
      'Nói ra được là tốt. Cơn giận thường đứng canh cho một chỗ mềm yếu nào đó. Có chuyện gì vậy?',
      '说出来很好。愤怒常常站在柔软的东西前面守着。发生了什么？',
    ],
    vilect: [
      'Fair enough. Do not send any messages yet. Tell me first. What was it?',
      'Cũng phải thôi. Khoan hãy nhắn tin cho ai nhé. Kể mình trước đã. Chuyện gì thế?',
      '可以理解。先别发任何消息。先告诉我。是什么事？',
    ],
    sherry: [
      'Ooh, who do we not like today? Tell me everything.',
      'Ủa, hôm nay mình không ưa ai? Kể hết cho mình nghe.',
      '哦，今天我们不喜欢谁？全都告诉我。',
    ],
    cheryl: [
      'Anger often guards something important. What was it guarding this time?',
      'Cơn giận thường đang bảo vệ một điều quan trọng. Lần này nó bảo vệ điều gì?',
      '愤怒常常在保护重要的东西。这一次它在保护什么？',
    ],
    options: [
      [
        ['Somebody crossed a line', 'Có người vượt quá giới hạn', '有人越界了'],
        [
          'Then your anger is doing its job: it shows you where the line is. Wait until you are calm and say one clear sentence: “That is not okay for me.”',
          'Vậy cơn giận đang làm đúng việc của nó: chỉ cho bạn thấy ranh giới ở đâu. Đợi bình tĩnh rồi nói một câu rõ ràng: “Mình thấy như vậy không ổn.”',
          '那你的愤怒正在做它的工作：它告诉你界线在哪里。等你平静了，说一句清楚的话：“这样对我不行。”',
        ],
        'build-boundaries',
      ],
      [
        ['My family does not understand me', 'Gia đình không hiểu mình', '家人不理解我'],
        [
          'You can love them and still disagree. You do not need to win the talk. You may also leave the room and come back later.',
          'Bạn có thể thương họ mà vẫn không đồng ý. Không cần phải thắng cuộc nói chuyện đó. Bạn cũng có thể ra ngoài một lúc rồi quay lại sau.',
          '你可以爱他们，同时不同意他们。你不需要赢得这场谈话。你也可以先离开房间，晚点再回来。',
        ],
        'deal-family-pressure',
      ],
      [
        ['I am angry at myself', 'Mình giận chính mình', '我生自己的气'],
        [
          'You did what you could with what you knew that day. Say what you will do differently, once. Then stop the trial.',
          'Hôm đó bạn đã làm hết sức với những gì mình biết. Nói một lần thôi: lần sau mình sẽ làm khác thế nào. Rồi kết thúc phiên toà.',
          '那天你已经用你所知道的尽力了。说一次下次你会怎么做。然后停止审判自己。',
        ],
        'be-kind-to-yourself',
      ],
    ],
  },
  {
    label: ['My heart is broken', 'Mình đau lòng vì yêu', '我的心碎了'],
    natalie: [
      'Oh, love. That pain is real, even your body feels it. Where are you in it?',
      'Thương quá. Nỗi đau đó có thật, cả cơ thể cũng thấy đau. Giờ bạn đang ở đoạn nào rồi?',
      '哦，亲爱的。这种痛是真的，连身体都感觉得到。你现在走到哪一步了？',
    ],
    vilect: [
      'I am sorry. It takes as long as it takes. What is the hardest part right now?',
      'Mình rất tiếc. Cần bao lâu thì cứ bấy lâu. Lúc này điều gì khó nhất?',
      '我很难过听到这个。需要多久就多久。现在最难的是什么？',
    ],
    sherry: [
      'Their loss, and I mean it. But I know it hurts. What is going on?',
      'Người đó mất bạn mới là thiệt, mình nói thật. Nhưng mình biết là đau. Chuyện sao rồi?',
      '是对方的损失，我说真的。但我知道这很痛。发生了什么？',
    ],
    cheryl: [
      'I am so sorry. A broken heart is proof that you loved bravely. Where are you now?',
      'Mình thương bạn lắm. Đau lòng nghĩa là bạn đã yêu rất can đảm. Giờ bạn đang thế nào?',
      '我真的很心疼你。心碎证明你曾勇敢地爱过。你现在怎么样？',
    ],
    options: [
      [
        ['I miss them so much', 'Mình nhớ người đó quá', '我好想念那个人'],
        [
          'Missing someone does not mean you must go back. Mute their page for thirty days. You are not being cold, you are letting the wound close.',
          'Nhớ không có nghĩa là phải quay lại. Tắt thông báo trang của người ta ba mươi ngày nhé. Bạn không lạnh lùng, bạn chỉ để vết thương kịp lành.',
          '想念一个人，不代表你必须回去。把对方的主页屏蔽三十天。这不是冷漠，是让伤口愈合。',
        ],
        'deal-heartbreak',
      ],
      [
        ['They did not choose me', 'Người ta không chọn mình', '对方没有选择我'],
        [
          'That tells you about the fit, not about your worth. You were not too much, and you were not too little.',
          'Điều đó nói về sự phù hợp, không nói về giá trị của bạn. Bạn không quá nhiều, cũng không quá ít.',
          '这说明的是合不合适，不是你的价值。你没有太多，也没有太少。',
        ],
        'deal-rejection',
      ],
      [
        ['Should I leave?', 'Mình có nên rời đi không?', '我该离开吗？'],
        [
          'I cannot decide that for you. But ask: am I more myself with this person, or less? And if you are ever afraid of them, please tell someone you trust today.',
          'Mình không quyết định thay bạn được. Nhưng hãy tự hỏi: ở bên người này, mình được là mình nhiều hơn hay ít đi? Và nếu có lúc nào bạn sợ người đó, hãy nói với một người bạn tin ngay hôm nay.',
          '我不能替你决定。但问问自己：和这个人在一起，我更像自己，还是更不像？如果你曾经害怕对方，请今天就告诉一个你信任的人。',
        ],
        'build-dating-standards',
      ],
    ],
  },
  {
    label: ['I am not good enough', 'Mình thấy mình không đủ tốt', '我不够好'],
    natalie: [
      'Who told you that? I see somebody who keeps trying. When does that voice get loud?',
      'Ai nói với bạn vậy? Mình thấy một người vẫn luôn cố gắng. Khi nào giọng nói đó to nhất?',
      '谁跟你说的？我看到的是一个一直在努力的人。那个声音什么时候最大？',
    ],
    vilect: [
      'That is a feeling, not a measurement. Let us check it. What started it?',
      'Đó là cảm giác, không phải phép đo. Mình cùng kiểm tra lại nhé. Nó bắt đầu từ đâu?',
      '那是一种感觉，不是测量结果。我们来检查一下。是什么引起的？',
    ],
    sherry: [
      'Excuse me? I will argue with that voice personally. What did it say?',
      'Gì cơ? Để mình cãi tay đôi với cái giọng đó. Nó nói gì với bạn?',
      '你说什么？我要亲自和那个声音吵一架。它说了什么？',
    ],
    cheryl: [
      'I keep a list of things I admire in my friends. Yours is long. What makes you doubt it?',
      'Mình có một danh sách những điều mình quý ở bạn bè. Của bạn dài lắm. Điều gì làm bạn nghi ngờ?',
      '我有一张清单，写着我欣赏朋友的地方。你的那张很长。是什么让你怀疑呢？',
    ],
    options: [
      [
        ['I do not know what to wear', 'Mình không biết mặc gì', '我不知道穿什么'],
        [
          'The clothes are the problem, not your body. Start with trousers that feel good on your thighs, then show your waist. Two good pieces are already an outfit.',
          'Vấn đề nằm ở quần áo, không phải ở cơ thể bạn. Bắt đầu từ chiếc quần làm đùi bạn thoải mái, rồi khoe vòng eo. Hai món đẹp đã là một bộ.',
          '问题在衣服，不在你的身体。先选一条大腿舒服的裤子，再露出腰线。两件好看的单品就是一套了。',
        ],
        'wear-shape',
      ],
      [
        ['Everyone is ahead of me', 'Ai cũng đi trước mình', '所有人都走在我前面'],
        [
          'You see their best photo and compare it with your whole day. Compare yourself with you, one year ago. What can you do now that she could not?',
          'Bạn đang lấy tấm hình đẹp nhất của họ so với cả một ngày của mình. Hãy so với chính bạn một năm trước. Giờ bạn làm được gì mà cô ấy chưa làm được?',
          '你看到的是别人最好的照片，却拿它和自己的一整天比。和一年前的自己比吧。有什么是现在的你能做到，而那时的她做不到的？',
        ],
        'deal-comparison',
      ],
      [
        ['I do not like how I look', 'Mình không thích ngoại hình của mình', '我不喜欢自己的样子'],
        [
          'Your body is not a project with a deadline. It carried you through every hard day so far. Say thank you to one part of it tonight.',
          'Cơ thể bạn không phải một dự án có hạn chót. Nó đã đưa bạn qua mọi ngày khó khăn tới giờ. Tối nay cảm ơn một phần của nó nhé.',
          '你的身体不是有截止日期的项目。它陪你走过了到今天为止的每一个难关。今晚对它的一个部分说声谢谢吧。',
        ],
        'body-love',
      ],
      [
        ['Somebody criticised me', 'Có người chê mình', '有人批评了我'],
        [
          'Keep the useful part, if there is one, and give the rest back. One opinion is not a mirror.',
          'Giữ lại phần có ích, nếu có, phần còn lại trả về cho họ. Ý kiến của một người không phải là tấm gương.',
          '如果有有用的部分，就留下，其余的还回去。一个人的看法不是镜子。',
        ],
        'deal-criticism',
      ],
    ],
  },
  {
    label: ['I am happy today', 'Hôm nay mình vui', '我今天很开心'],
    natalie: [
      'Oh, I love this! Stay in it for a moment. What made it good?',
      'Ôi thích quá! Ở lại trong niềm vui này thêm chút nhé. Điều gì làm hôm nay vui vậy?',
      '哦，我太喜欢了！在这份开心里多待一会儿。是什么让今天这么好？',
    ],
    vilect: [
      'That is good to hear. Let us remember how we got here. What happened?',
      'Nghe vui thật. Mình nhớ lại xem vì sao được vậy nhé. Có chuyện gì thế?',
      '听到这个真好。我们来记住是怎么走到这里的。发生了什么？',
    ],
    sherry: [
      'Yesss! Dance first, details after. Okay, now the details!',
      'Yeahhh! Nhảy trước, kể sau. Rồi, giờ kể đi!',
      '耶！先跳舞，再说细节。好了，现在说细节吧！',
    ],
    cheryl: [
      'Let us keep this day like a pressed flower. What made it good?',
      'Mình ép ngày hôm nay lại như ép một bông hoa nhé. Điều gì làm nó đẹp vậy?',
      '我们把今天像压花一样收藏起来吧。是什么让它这么美好？',
    ],
    options: [
      [
        ['I did something hard', 'Mình làm được một việc khó', '我做到了一件很难的事'],
        [
          'And you did it yourself. Write it down with the date. On a grey day you will need the proof.',
          'Và chính bạn đã làm được. Viết lại kèm ngày tháng nhé. Vào một ngày xám xịt, bạn sẽ cần bằng chứng này.',
          '而且是你自己做到的。写下来，加上日期。在灰暗的日子里，你会需要这份证明。',
        ],
        'be-confident',
      ],
      [
        [
          'I had a lovely day with someone',
          'Mình có một ngày dễ thương với ai đó',
          '我和一个人度过了美好的一天',
        ],
        [
          'Tell them. “I had a good time today” is a tiny sentence that people keep for years.',
          'Nói cho người đó biết nhé. “Hôm nay vui quá” là một câu bé xíu mà người ta giữ được nhiều năm.',
          '告诉对方吧。“今天我很开心”是一句小小的话，却能被人记住很多年。',
        ],
        'be-a-good-friend',
      ],
      [
        [
          'Nothing special, just peaceful',
          'Không có gì đặc biệt, chỉ thấy yên bình',
          '没什么特别的，只是很平静',
        ],
        [
          'That is the best kind. Peace is not boring, it is what everybody is looking for.',
          'Đó là kiểu vui tuyệt nhất. Bình yên không hề chán, đó là thứ ai cũng đang đi tìm.',
          '这是最好的一种。平静不是无聊，是每个人都在寻找的东西。',
        ],
        'be-present',
      ],
    ],
  },
];
