/* The five districts of the city. Each one is a building in the skyline, each group a tab. */
defineDistrict({
  id: 'mental',
  title: ['Mental care', 'Chăm sóc tâm hồn', '心灵呵护'],
  sign: ['MIND', 'TÂM', '心灵'],
  blurb: [
    'Feel good with yourself and with the people in your life.',
    'Thấy nhẹ lòng với chính mình và với những người quanh bạn.',
    '与自己、与身边的人好好相处。',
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
    { id: 'full-body', title: ['Full body', 'Toàn thân', '全身训练'], isExercise: true },
    { id: 'rest', title: ['Eat, sleep, rest', 'Ăn, ngủ, nghỉ', '吃、睡、休息'] },
  ],
});
defineDistrict({
  id: 'days',
  title: ['Special days', 'Ngày đặc biệt', '特别的日子'],
  sign: ['JOY', 'VUI', '快乐'],
  blurb: [
    'Things to do on holidays, birthdays and slow Sundays.',
    'Những điều nên làm vào ngày lễ, sinh nhật và Chủ nhật thong thả.',
    '节日、生日和悠闲的星期天可以做的事。',
  ],
  action: ['Start with this', 'Bắt đầu từ đây', '从这件事开始'],
  groups: [
    { id: 'holidays', title: ['Holidays', 'Ngày lễ', '节日'] },
    { id: 'celebrations', title: ['Little celebrations', 'Niềm vui nhỏ', '小小庆祝'] },
  ],
});
