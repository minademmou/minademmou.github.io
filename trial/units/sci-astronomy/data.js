// Bac · Scientific streams · Unit 3: It's a Giant Leap for Mankind (Astronomy and the Solar System)
// Scope = ministry learning progressions SE3 (Sept 2022). Exercises are original.
window.UNIT = {
 id:'sci-astronomy', lv:'bac', st:'sci', n:3,
 title:"It's a Giant Leap for Mankind",
 theme:['علم الفلك والمجموعة الشمسية','Astronomie et système solaire','Astronomy and the Solar System'],
 stream:['الشعب العلمية','Filières scientifiques','Scientific streams'],

 lesson:{
  intro:'In this unit you learn to describe the <b>Solar System</b>, talk about <b>satellites</b> and space exploration, compare planets and make suppositions.',
  ar:'في هذه الوحدة نتعلّم وصف المجموعة الشمسية، والحديث عن الأقمار الصناعية واستكشاف الفضاء، والمقارنة بين الكواكب، ووضع الافتراضات.',
  text:{
   title:'Our place in space',
   body:[
    'The Solar System is made of the Sun and eight <mark>planets</mark> that move around it in <mark>orbits</mark>. Mercury is the closest planet to the Sun, whereas Neptune is the farthest. Like the Earth, Mars has seasons, but unlike the Earth, it has a very thin <mark>atmosphere</mark>.',
    'Today, thousands of <mark>satellites</mark> turn around the Earth. They help us watch television, use the internet, find our way with GPS and predict the weather.',
    'Although space exploration is very expensive, it is useful for humanity. Suppose scientists found water on Mars: one day, people could live there!'
   ],
   ar:'المجموعة الشمسية تتكوّن من الشمس وثمانية كواكب تدور حولها. الأقمار الصناعية تساعدنا في الاتصال والملاحة والأرصاد الجوية. استكشاف الفضاء مكلف لكنه مفيد للبشرية.'
  },
  ideas:[
   ['The Solar System: the Sun, 8 planets, moons, asteroids, comets.','المجموعة الشمسية'],
   ['Satellites: communication, GPS, weather forecast, studying the Earth.','فوائد الأقمار الصناعية'],
   ['Space exploration: costly but useful (science, technology, future homes for humans).','استكشاف الفضاء']
  ],
  remember:['To <b>compare</b>: like, unlike, whereas, while. To <b>suppose</b>: if + past simple, would + verb / suppose / what if.','للمقارنة نستعمل like وunlike وwhereas، وللافتراض if + الماضي، would + الفعل، أو suppose / what if.'],
  write:{
   task:'Some people say that space exploration is a waste of money. Write a short article to defend the opposite opinion.',
   ar:'يقول بعض الناس إن استكشاف الفضاء تبذير للمال. اكتب مقالًا قصيرًا تدافع فيه عن الرأي المعاكس.',
   plan:['Introduce the opinion you disagree with.','Concede: "Although space exploration is expensive, …"','Give 2–3 benefits with examples (satellites, medicine, technology).','Conclude with your opinion.']
  }
 },

 vocab:[
  ['Solar System','المجموعة الشمسية','There are eight planets in the Solar System.'],
  ['planet','كوكب','Jupiter is the biggest planet.'],
  ['orbit / to orbit','مدار / يدور حول','The Moon orbits the Earth.'],
  ['satellite','قمر صناعي / تابع','Satellites send TV signals.'],
  ['gravity','الجاذبية','Gravity keeps us on the ground.'],
  ['galaxy','مجرّة','Our galaxy is the Milky Way.'],
  ['telescope','مِقراب (تلسكوب)','He watched the stars with a telescope.'],
  ['astronaut','رائد فضاء','The astronaut walked on the Moon.'],
  ['spacecraft','مركبة فضائية','The spacecraft landed on Mars.'],
  ['to launch','يُطلق','Algeria launched its satellite in 2017.'],
  ['atmosphere','الغلاف الجوي','Mars has a thin atmosphere.'],
  ['surface','سطح','The surface of Venus is very hot.'],
  ['diameter','قُطر','The Earth\'s diameter is about 12,742 km.'],
  ['light-year','سنة ضوئية','The nearest star is 4 light-years away.'],
  ['weightlessness','انعدام الوزن','Astronauts float because of weightlessness.']
 ],
 morph:{
  title:'Word building: plurals and word families',
  ar:'الجمع وعائلات الكلمات',
  rows:[
   ['galaxy → galaxies','y ← ies'],['phenomenon → phenomena','جمع شاذ'],['radius → radii','جمع شاذ'],['nucleus → nuclei','جمع شاذ'],
   ['explore → exploration → explorer','فعل ← اسم ← فاعل'],['discover → discovery → discoverer','فعل ← اسم ← فاعل']
  ]
 },
 phon:{
  title:'Pronunciation: final "-ed"',
  rule:'/t/ after voiceless sounds: launch<b>ed</b>, look<b>ed</b> · /d/ after voiced sounds: discover<b>ed</b>, travel<b>ed</b> · /ɪd/ after t or d: orbit<b>ed</b>, land<b>ed</b>.',
  ar:'تُنطق ‎-ed ثلاثة أنواع: /t/ و/d/ و/ɪd/، والأخيرة بعد t وd فقط.'
 },

 grammar:[
  {id:'conditional-1-2', t:'Supposition: conditional type 2',
   rule:'<b>If + past simple, would + base form</b> for an imaginary situation. Use <b>were</b> for every person.',
   ar:'الشرط الثاني لوضع غير حقيقي: if + الماضي البسيط، ثم would + الفعل.',
   ex:'<mark>If</mark> we <mark>lived</mark> on Mars, we <mark>would need</mark> oxygen.',
   mistake:['If we would live on Mars, we would need oxygen.','If we lived on Mars, we would need oxygen.']},
  {id:'suppose-what-if', t:'Suppose · what if',
   rule:'<b>Suppose / What if + past simple</b>, … would + verb?',
   ar:'بعد suppose وwhat if نستعمل الماضي البسيط للافتراض.',
   ex:'<mark>What if</mark> a meteorite <mark>hit</mark> the Earth?',
   mistake:['Suppose humans find water on Mars, they would live there.','Suppose humans found water on Mars, they would live there.']},
  {id:'concession', t:'Concession: although · even though · however',
   rule:'<b>although / even though + clause</b> · <b>…; however, …</b> · <b>despite + noun / -ing</b>.',
   ar:'although وeven though يتبعهما جملة، وhowever بين جملتين مع فاصلة منقوطة.',
   ex:'<mark>Although</mark> space exploration is expensive, it is useful.',
   mistake:['Although it is expensive, but it is useful.','Although it is expensive, it is useful.']},
  {id:'similarities-differences', t:'Similarities & differences: like · unlike · whereas · while',
   rule:'<b>like / unlike + noun</b> · <b>whereas / while + clause</b>.',
   ar:'like وunlike يتبعهما اسم، وwhereas وwhile يتبعهما جملة.',
   ex:'<mark>Unlike</mark> Venus, Mars is cold. · The Earth has one moon, <mark>whereas</mark> Jupiter has many.',
   mistake:['Unlike Venus is hot, Mars is cold.','Unlike Venus, Mars is cold.']},
  {id:'state-action-verbs', t:'State & action verbs',
   rule:'State verbs (<b>know, believe, belong, contain, seem…</b>) are not used in the continuous form.',
   ar:'أفعال الحالة مثل know وbelong لا تُستعمل في الزمن المستمر.',
   ex:'This telescope <mark>belongs</mark> to the observatory. · Look! A satellite <mark>is moving</mark> across the sky.',
   mistake:['Scientists are believing there is life on Mars.','Scientists believe there is life on Mars.']}
 ],

 ex:[
  {t:'Rewrite sentence (b) so that it means the same as sentence (a).', ar:'أعد كتابة الجملة (b) بحيث يكون لها نفس معنى الجملة (a).', type:'rw', items:[
   ['We don\'t have enough money, so we can\'t build a space station.','We ……………………','We could (would) build a space station if we had enough money.'],
   ['Venus is not the closest planet to the Sun. However, it is the hottest.','Venus ……………………','Venus is the hottest planet although (even though) it is not the closest to the Sun.'],
   ['The Earth has one moon, but Jupiter has many moons.','The Earth ……………………','The Earth has one moon whereas (while) Jupiter has many moons.'],
   ['Mars is a rocky planet. The Earth is a rocky planet too.','Mars ……………………','Mars, like the Earth, is a rocky planet.'],
   ['Space travel is dangerous, but astronauts love it.','Astronauts ……………………','Astronauts love space travel despite (in spite of) its danger.']
  ]},
  {t:'Put the verbs between brackets in the right form.', ar:'ضع الأفعال بين قوسين في الشكل الصحيح.', type:'vb', items:[
   ['If we (to live) on Mars, we would need oxygen tanks.','lived'],
   ['Suppose a meteorite (to hit) the Earth, what would happen?','hit'],
   ['Astronomers (to believe) that there are billions of galaxies.','believe'],
   ['Look! The satellite (to move) across the sky.','is moving'],
   ['This telescope (to belong) to the observatory.','belongs'],
   ['What if humans (to find) water on Mars?','found']
  ]},
  {t:'Join each pair of sentences with the connector between brackets.', ar:'اربط كل جملتين بأداة الربط بين قوسين.', type:'jn', items:[
   ['The Moon has no atmosphere. The Earth has an atmosphere. (whereas)','The Moon has no atmosphere, whereas the Earth has one.'],
   ['Space exploration is expensive. It is useful for humanity. (although)','Although space exploration is expensive, it is useful for humanity.'],
   ['Jupiter is a giant planet. Saturn is a giant planet. (like)','Like Jupiter, Saturn is a giant planet.'],
   ['Venus is very hot. Mars is cold. (unlike)','Unlike Venus, Mars is cold.'],
   ['Satellites are costly. They help us predict the weather. (however)','Satellites are costly; however, they help us predict the weather.']
  ]},
  {t:'Give the plural of each word.', ar:'هات جمع كل كلمة.', type:'wd', items:[
   ['galaxy','galaxies'],['phenomenon','phenomena'],['radius','radii'],['nucleus','nuclei']
  ]}
 ],

 soon:[['اختبارات الوحدة مع التصحيح','Examens de l’unité avec corrigé','Unit tests with answer keys']],
 pdfs:[
  {f:'Bac_Training_Zone_SCI_Exercises', t:['منطقة التدريب · الشعب العلمية','Zone d’entraînement · filières scientifiques','Bac Training Zone · scientific streams']},
  {f:'Paragraph_Lab_SCI', t:['مخبر الفقرة · الشعب العلمية','Paragraph Lab · filières scientifiques','Paragraph Lab · scientific streams']}
 ]
};
