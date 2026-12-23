// Bac · Unit 4 (all streams): We Are a Family (Feelings and Emotions)
// Same content for both stream sets in the ministry progressions (Sept 2022), minus the points she dropped
// (articles, quantifiers, each other / one another). Pages sci-family / lit-family set UNIT_OVERRIDE.
window.UNIT = {
 id:'family', lv:'bac', n:4,
 title:'We Are a Family',
 theme:['المشاعر والعواطف','Sentiments et émotions','Feelings and Emotions'],
 arena:false,

 lesson:{
  intro:'In this unit you learn to talk about <b>feelings</b> and <b>emotions</b>: love, friendship, generosity, happiness and humour.',
  ar:'في هذه الوحدة نتعلّم الحديث عن المشاعر والعواطف: الحب والصداقة والكرم والسعادة والدعابة.',
  text:{
   title:'A friend in need',
   body:[
    'When Sara moved to a new school, she felt lonely and sad. She had left all her friends in her old town. One day, a girl called Amel <mark>cheered her up</mark> with a funny story, and they laughed together.',
    'Since then, they have <mark>shared</mark> everything. They <mark>get on well</mark> because both girls are honest and loyal: Sara can <mark>trust</mark> Amel with any secret. Sara says that real <mark>friendship</mark> is like a family: it makes you stronger.',
    'Psychologists say that expressing our feelings is good for our health. Some cultures show emotions openly, whereas others prefer to hide them.'
   ],
   ar:'سارة شعرت بالوحدة في مدرستها الجديدة، ثم أصبحت أمل صديقتها لأنها أضحكتها. الصداقة الحقيقية تقوّينا، والتعبير عن المشاعر مفيد لصحتنا.'
  },
  ideas:[
   ['Positive feelings: love, joy, kindness, generosity, gratitude.','المشاعر الإيجابية'],
   ['Negative feelings: anger, jealousy, sadness, fear, loneliness.','المشاعر السلبية'],
   ['Humour and friendship help us live better together.','الدعابة والصداقة']
  ],
  remember:['Describing a person: <b>who he/she is → physical look → personality (adjectives) → an example of what he/she did → why he/she matters to you</b>.','لوصف شخص: من هو ← مظهره ← صفاته ← مثال عمّا فعله ← لماذا هو مهم لك.'],
  write:{
   task:'Your friend feels sad because he fell out with his best friend. Write him a short letter of advice.',
   ar:'صديقك حزين لأنه تخاصم مع أعزّ أصدقائه. اكتب له رسالة قصيرة فيها نصائح.',
   plan:['Dear …, show that you understand his feelings.','Give 3 pieces of advice (should, ought to, If I were you…).','Explain why (because…).','End with kind words.']
  }
 },

 vocab:[
  ['feelings / emotions','مشاعر / عواطف','Don\'t hide your feelings.'],
  ['friendship','صداقة','Their friendship lasted forever.'],
  ['generosity / generous','كرم / كريم','Her generosity touched everyone.'],
  ['kindness / kind','لطف / لطيف','Kindness costs nothing.'],
  ['happiness / happy','سعادة / سعيد','Money doesn\'t buy happiness.'],
  ['jealousy / jealous','غيرة / غيور','Jealousy can destroy a friendship.'],
  ['anger / angry','غضب / غاضب','Try to control your anger.'],
  ['loneliness / lonely','وحدة / وحيد','Old people often suffer from loneliness.'],
  ['humour','الدعابة / روح النكتة','He has a great sense of humour.'],
  ['trust / to trust','ثقة / يثق','I trust my sister completely.'],
  ['to cheer up','يرفع المعنويات','Her joke cheered me up.'],
  ['to get on well with','يتفاهم مع','I get on well with my cousins.'],
  ['to fall out with','يتخاصم مع','He fell out with his brother.'],
  ['to share','يتقاسم / يشارك','Good friends share good and bad times.']
 ],
 morph:{
  title:'Word building',
  ar:'تكوين الكلمات',
  rows:[
   ['joy → joyful · care → careful','-ful صفة'],['hero → heroic','-ic صفة'],['danger → dangerous','-ous صفة'],
   ['kind → kindness · sad → sadness','-ness اسم'],['cruel → cruelty','-ty اسم'],
   ['sad → sadden · short → shorten','-en فعل'],['self + confident → self-confident','self- مركّبة']
  ]
 },
 phon:{
  title:'Pronunciation: final "-ed" and silent letters',
  rule:'-ed: help<b>ed</b> /t/ · lov<b>ed</b> /d/ · shout<b>ed</b> /ɪd/. Silent letters: <b>w</b>rite, ca<b>l</b>m, <b>h</b>our, i<b>s</b>land.',
  ar:'تُنطق ‎-ed بثلاث طرق، وبعض الحروف لا تُنطق مثل l في calm وh في hour.'
 },

 grammar:[
  {id:'present-simple', t:'Present simple',
   rule:'For facts, habits and feelings in general. <b>he / she / it + verb-s</b>.',
   ar:'للحقائق والعادات، ونضيف ‎-s مع he/she/it.',
   ex:'A true friend <mark>helps</mark> you when you are in trouble.',
   mistake:['A true friend help you.','A true friend helps you.']},
  {id:'past-simple-past-perfect', t:'Past simple & past perfect',
   rule:'The earlier action: <b>had + past participle</b>. The later action: <b>past simple</b>.',
   ar:'الحدث الأسبق: had + التصريف الثالث، والحدث اللاحق: الماضي البسيط.',
   ex:'When he arrived, everybody <mark>had left</mark>.',
   mistake:['After she lost his trust, she had felt sad.','After she had lost his trust, she felt sad.']},
  {id:'gerund', t:'Enjoy · like · dislike + -ing',
   rule:'<b>enjoy / like / love / dislike / hate + verb-ing</b>.',
   ar:'بعد هذه الأفعال يأتي الفعل مضافًا إليه ‎-ing.',
   ex:'My father <mark>enjoys telling</mark> funny stories.',
   mistake:['He enjoys to tell stories.','He enjoys telling stories.']},
  {id:'rather-prefer', t:"I'd rather · I'd prefer",
   rule:"<b>I'd rather + base form + than + base form</b> · <b>I prefer + -ing + to + -ing</b>.",
   ar:"I'd rather يتبعها الفعل دون to، وI prefer … to … يتبعها الفعل بـ ‎-ing.",
   ex:"I<mark>'d rather stay</mark> with my family <mark>than travel</mark> alone.",
   mistake:["I'd rather to stay at home.","I'd rather stay at home."]},
  {id:'advice', t:'Advice: should · ought to · If I were you',
   rule:'<b>should / ought to + base form</b> · <b>If I were you, I would + verb</b>.',
   ar:'للنصيحة: should أو ought to + الفعل، أو If I were you, I would + الفعل.',
   ex:'<mark>If I were you</mark>, I <mark>would apologise</mark> to her.',
   mistake:['If I was you, I will apologise.','If I were you, I would apologise.']}
 ],

 ex:[
  {t:'Rewrite sentence (b) so that it means the same as sentence (a).', ar:'أعد كتابة الجملة (b) بحيث يكون لها نفس معنى الجملة (a).', type:'rw', items:[
   ['I prefer staying at home to going out.','I ……………………',"I'd rather stay at home than go out."],
   ['My advice to you is to talk to your friend.','You ……………………','You should (ought to) talk to your friend.'],
   ['She finished her homework, then she called her friend.','She ……………………','She called her friend after she had finished her homework.'],
   ['My brother would prefer to watch a film rather than read.','My brother ……………………','My brother would rather watch a film than read.']
  ]},
  {t:'Put the verbs between brackets in the right form.', ar:'ضع الأفعال بين قوسين في الشكل الصحيح.', type:'vb', items:[
   ['A true friend always (to help) you when you are in trouble.','helps'],
   ['She (to feel) sad after she (to lose) her best friend\'s trust.','felt · had lost'],
   ['My father enjoys (to tell) funny stories.','telling'],
   ["I'd rather (to stay) with my family than (to travel) alone.",'stay · travel'],
   ['If I were you, I (to apologise) to her.','would apologise'],
   ['Before he (to meet) Ali, he (never / to have) a close friend.','met · had never had']
  ]},
  {t:'Join each pair of sentences with the connector between brackets.', ar:'اربط كل جملتين بأداة الربط بين قوسين.', type:'jn', items:[
   ['They had quarrelled. They became friends again. (after)','They became friends again after they had quarrelled.'],
   ['He arrived at the party. Everybody had left. (when)','When he arrived at the party, everybody had left.'],
   ["I like reading. I don't like watching TV. (prefer … to)",'I prefer reading to watching TV.']
  ]},
  {t:'Give the word asked for.', ar:'هات الكلمة المطلوبة.', type:'wd', items:[
   ['joy (adjective)','joyful'],['danger (adjective)','dangerous'],['kind (noun)','kindness'],['sad (verb)','sadden'],['self + confidence','self-confidence']
  ]}
 ],

 soon:[['اختبارات الوحدة مع التصحيح','Examens de l’unité avec corrigé','Unit tests with answer keys']]
};
