/* The six districts of the city. Each one is a building in the skyline, each group a tab. */
defineDistrict({
  id: 'mental',
  title: ['Mental care', 'Chăm sóc tâm hồn', '心灵呵护'],
  sign: ['MIND', 'TÂM', '心灵'],
  blurb: [
    'Feel good with yourself, with the people in your life and at work.',
    'Thấy nhẹ lòng với chính mình, với những người quanh bạn và với công việc.',
    '与自己、与身边的人、与工作好好相处。',
  ],
  groups: [
    { id: 'yourself', title: ['Yourself', 'Bản thân', '自己'] },
    { id: 'friendship', title: ['Friendship', 'Tình bạn', '友情'] },
    { id: 'love', title: ['Love', 'Tình yêu', '爱情'] },
    { id: 'work', title: ['Work', 'Công việc', '工作'] },
    { id: 'family', title: ['Family', 'Gia đình', '家庭'] },
  ],
});
defineDistrict({
  id: 'money',
  title: ['Money', 'Tiền bạc', '金钱'],
  sign: ['MONEY', 'TIỀN', '金钱'],
  blurb: [
    'Look after your own money, calmly and one step at a time.',
    'Tự lo tiền của mình, bình tĩnh và từng bước một.',
    '从容地、一步一步地照顾好自己的钱。',
  ],
  groups: [{ id: 'money', title: ['Money', 'Tiền bạc', '金钱'] }],
});
defineDistrict({
  id: 'skin',
  title: ['Skin care', 'Chăm sóc da', '皮肤护理'],
  sign: ['SKIN', 'DA', '护肤'],
  blurb: [
    'A short routine you can keep, for the skin you really have.',
    'Các bước ngắn gọn, dễ duy trì, cho đúng làn da của bạn.',
    '简短、能坚持的步骤，适合你真实的皮肤。',
  ],
  groups: [
    { id: 'everyday', title: ['Everyday skin', 'Da mỗi ngày', '日常护肤'] },
    { id: 'worries', title: ['Skin worries', 'Vấn đề về da', '皮肤烦恼'] },
  ],
});
defineDistrict({
  id: 'body',
  title: ['Body care', 'Chăm sóc cơ thể', '身体护理'],
  sign: ['BODY', 'THÂN', '身体'],
  blurb: [
    'Small habits that help you feel fresh, soft and at home in your body.',
    'Những thói quen nhỏ giúp bạn thơm tho, mềm mại và thoải mái trong cơ thể mình.',
    '一些小习惯，让你清爽、柔软，在自己的身体里感到自在。',
  ],
  groups: [
    { id: 'fresh', title: ['Fresh and soft', 'Thơm tho, mềm mại', '清爽柔软'] },
    { id: 'at-home', title: ['At home in your body', 'Yêu cơ thể mình', '自在地做自己'] },
    { id: 'fashion', title: ['Fashion', 'Thời trang', '穿搭'] },
  ],
});
defineDistrict({
  id: 'physical',
  title: ['Physical care', 'Chăm sóc thể chất', '体能养护'],
  sign: ['MOVE', 'KHỎE', '运动'],
  blurb: [
    'Move, eat, sleep and rest, so you have energy for your own life.',
    'Vận động, ăn, ngủ và nghỉ ngơi để có sức cho cuộc sống của chính bạn.',
    '运动、吃饭、睡觉、休息，为自己的生活积蓄能量。',
  ],
  groups: [
    { id: 'move', title: ['Move', 'Vận động', '动起来'] },
    {
      id: 'full-body',
      title: ['Full body', 'Toàn thân', '全身训练'],
      isExercise: true,
      /* one session, in this order */
      parts: [
        {
          id: 'warm-up',
          title: ['Warm up', 'Khởi động', '热身'],
          hint: [
            'Three to five minutes, until you feel warm.',
            'Ba đến năm phút, tới khi thấy ấm người.',
            '三到五分钟，直到身体发热。',
          ],
        },
        {
          id: 'legs',
          title: ['Thighs, legs', 'Đùi, chân', '大腿、小腿'],
          hint: [
            'The biggest muscles go first. Choose one or two, 8 to 10 times each.',
            'Nhóm cơ lớn nhất tập trước. Chọn một hoặc hai bài, mỗi bài 8 đến 10 lần.',
            '先练最大的肌肉。选一到两个动作，每个 8 到 10 次。',
          ],
        },
        {
          id: 'glutes',
          title: ['Glutes', 'Mông', '臀部'],
          hint: [
            'Slow and controlled. Choose one or two, 10 times each.',
            'Tập chậm và có kiểm soát. Chọn một hoặc hai bài, mỗi bài 10 lần.',
            '慢而有控制。选一到两个动作，每个 10 次。',
          ],
        },
        {
          id: 'arms',
          title: ['Arms, back', 'Tay, lưng', '手臂、背部'],
          hint: [
            'One push and one pull, 8 to 10 times each. Water bottles are fine.',
            'Một bài đẩy và một bài kéo, mỗi bài 8 đến 10 lần. Dùng chai nước cũng được.',
            '一个推，一个拉，每个 8 到 10 次。用水瓶也可以。',
          ],
        },
        {
          id: 'belly',
          title: ['Belly', 'Bụng', '腹部'],
          hint: [
            'Near the end, so your middle is fresh for the big moves. Choose one or two.',
            'Để gần cuối, vì phần giữa người cần khỏe cho các bài lớn. Chọn một hoặc hai bài.',
            '放在后面，让核心有力气完成前面的大动作。选一到两个。',
          ],
        },
        {
          id: 'cool-down',
          title: ['Cool down', 'Thả lỏng', '放松'],
          hint: [
            'Two quiet minutes, and you are done.',
            'Hai phút yên tĩnh là xong buổi tập.',
            '安静的两分钟，训练就完成了。',
          ],
        },
      ],
    },
    { id: 'rest', title: ['Eat, sleep, rest', 'Ăn, ngủ, nghỉ', '吃、睡、休息'] },
    { id: 'eating', title: ['Ways of eating', 'Các kiểu ăn', '饮食方式'] },
  ],
});
defineDistrict({
  id: 'days',
  title: ['Special days', 'Ngày đặc biệt', '特别的日子'],
  sign: ['JOY', 'VUI', '快乐'],
  blurb: [
    'Things to do on holidays, birthdays, slow Sundays and trips.',
    'Những điều nên làm vào ngày lễ, sinh nhật, Chủ nhật thong thả và khi đi xa.',
    '节日、生日、悠闲的星期天和旅行时可以做的事。',
  ],
  action: ['Start with this', 'Bắt đầu từ đây', '从这件事开始'],
  groups: [
    { id: 'holidays', title: ['Holidays', 'Ngày lễ', '节日'] },
    { id: 'celebrations', title: ['Little celebrations', 'Niềm vui nhỏ', '小小庆祝'] },
    {
      id: 'trips',
      title: ['Trips', 'Du lịch', '旅行'],
      parts: [
        {
          id: 'guangzhou',
          title: ['Guangzhou', 'Quảng Châu', '广州'],
          hint: [
            'Morning tea, old streets and a river full of lights.',
            'Trà sáng, phố cổ và dòng sông đầy ánh đèn.',
            '早茶、老街，还有灯光满满的江面。',
          ],
        },
        {
          id: 'japan',
          title: ['Japan', 'Nhật Bản', '日本'],
          hint: [
            'Quiet trains, warm noodles and hot springs.',
            'Những chuyến tàu yên tĩnh, tô mì ấm và suối nước nóng.',
            '安静的列车、热乎的面条和温泉。',
          ],
        },
      ],
    },
  ],
});
