// BEM (4AM) · Sequence 3: Me, my community and citizenship
// Grammar = Mrs Mina's BEM Magazine 4AM. Exercises are original, in her BEM exam task types.
window.UNIT = {
 id:'bem-3', lv:'bem', n:3, arena:false,
 title:'Community & Citizenship',
 theme:['مجتمعي والمواطنة','Communauté et citoyenneté','Me, my Community and Citizenship'],

 lesson:{
  intro:'In this sequence you learn to talk about <b>good citizenship</b>: helping others, protecting the environment, volunteering and respecting rules.',
  ar:'في هذا المقطع نتعلّم الحديث عن المواطنة الصالحة: مساعدة الآخرين، وحماية البيئة، والتطوّع، واحترام القوانين.',
  text:{
   title:'A clean neighbourhood',
   body:[
    'Last month, the pupils of our school organised a <mark>clean-up campaign</mark> in our neighbourhood. Everybody enjoyed working together.',
    'A good <mark>citizen</mark> should respect public places. Don\'t throw litter in the street, and <mark>recycle</mark> plastic bottles. We must also help old people and <mark>volunteer</mark> for charities.',
    'If everybody does a small action, our town will become cleaner and more beautiful. In my opinion, citizenship starts at home.'
   ],
   ar:'نظّم تلاميذ مدرستنا حملة تنظيف في الحي. المواطن الصالح يحترم الأماكن العامة ويعيد التدوير ويساعد الآخرين. إذا قام كل واحد بعمل صغير، تصبح مدينتنا أنظف.'
  },
  ideas:[
   ['Good citizens: respect rules, help others, volunteer, protect the environment.','المواطن الصالح'],
   ['Bad habits: littering, wasting water, damaging public places.','العادات السيئة'],
   ['Giving advice and opinions: should, must, In my opinion, I think…','النصيحة والرأي']
  ],
  remember:['A <b>poster / charter</b> of good citizenship: a title → 5–6 rules in the imperative or with should / must → a slogan.','ملصق أو ميثاق المواطنة: عنوان ← 5 أو 6 قواعد بصيغة الأمر أو should/must ← شعار.'],
  write:{
   task:'Your school is organising a "Clean Town Day". Write a short article (8–10 lines) to encourage your schoolmates to take part.',
   ar:'مدرستك تنظّم "يوم المدينة النظيفة". اكتب مقالًا قصيرًا (8–10 أسطر) تشجّع فيه زملاءك على المشاركة.',
   plan:['Present the event (when, where).','Say why it is important (because…).','Give instructions and advice (Bring…, You should…).','Conclude with your opinion and a slogan.']
  }
 },

 vocab:[
  ['citizen / citizenship','مواطن / مواطنة','A good citizen respects the law.'],
  ['community','مجتمع / جماعة','Our community is very united.'],
  ['neighbourhood','حيّ','Our neighbourhood is clean.'],
  ['to volunteer / volunteer','يتطوّع / متطوّع','She volunteers at the Red Crescent.'],
  ['charity','جمعية خيرية','He gives money to charity.'],
  ['litter / to litter','نفايات / يرمي النفايات','Don\'t litter in the park.'],
  ['to recycle','يعيد التدوير','We recycle paper and plastic.'],
  ['to waste','يبذّر','Don\'t waste water.'],
  ['public places','الأماكن العامة','Respect public places.'],
  ['campaign','حملة','They started a clean-up campaign.'],
  ['rights & duties','الحقوق والواجبات','Every citizen has rights and duties.'],
  ['to vote','يصوّت','Adults vote in elections.'],
  ['solidarity','التضامن','Solidarity is part of our culture.'],
  ['to take part in','يشارك في','I took part in a campaign.']
 ],
 morph:{
  title:'Word building',
  ar:'تكوين الكلمات',
  rows:[
   ['citizen → citizenship','-ship اسم'],['volunteer → voluntary','صفة'],['use → useful · useless','-ful / -less'],['pollute → pollution','-ion اسم'],['respect → respectful','-ful']
  ]
 },
 phon:{
  title:'Pronunciation: final "-s"',
  rule:'/s/ park<b>s</b>, street<b>s</b> · /z/ citizen<b>s</b>, bottle<b>s</b> · /ɪz/ plac<b>es</b>, bus<b>es</b>.',
  ar:'تُنطق ‎-s ثلاث طرق: /s/ و/z/ و/ɪz/.'
 },

 grammar:[
  {id:'bem-imperative', t:'The imperative',
   rule:'Instructions and rules: <b>base form</b> (Recycle…) · negative: <b>Don\'t + verb</b>.',
   ar:'صيغة الأمر: الفعل في صيغته الأصلية، والنهي Don\'t + الفعل.',
   ex:'<mark>Recycle</mark> plastic bottles. <mark>Don\'t throw</mark> litter.',
   mistake:['Not throw litter.',"Don't throw litter."]},
  {id:'bem-modals', t:'should · must · have to',
   rule:'<b>should</b> = advice · <b>must / have to</b> = obligation · <b>mustn\'t</b> = it is forbidden. + base form.',
   ar:'should للنصيحة، وmust/have to للإلزام، وmustn\'t للمنع.',
   ex:'You <mark>should help</mark> old people. We <mark>mustn\'t waste</mark> water.',
   mistake:['You should to help them.','You should help them.']},
  {id:'bem-first-conditional', t:'The first conditional',
   rule:'<b>If + present simple, will + verb</b>.',
   ar:'الشرط الأول: if + المضارع البسيط، ثم will + الفعل.',
   ex:'<mark>If</mark> everybody <mark>helps</mark>, our town <mark>will be</mark> cleaner.',
   mistake:['If everybody will help, …','If everybody helps, …']},
  {id:'bem-likes-ving', t:'Likes & dislikes + V-ing',
   rule:'<b>like / love / enjoy / hate / don\'t mind + verb-ing</b>.',
   ar:'بعد أفعال الحب والكره يأتي الفعل بـ ‎-ing.',
   ex:'Everybody <mark>enjoyed working</mark> together.',
   mistake:['I enjoy to help people.','I enjoy helping people.']},
  {id:'bem-arguments', t:'Arguments & opinions',
   rule:'Give your opinion: <b>In my opinion, I think, I believe</b> · add arguments: <b>first, moreover, finally</b>.',
   ar:'للتعبير عن الرأي: In my opinion وI think، ولإضافة الحجج: first وmoreover وfinally.',
   ex:'<mark>In my opinion</mark>, citizenship starts at home. <mark>Moreover</mark>, it is taught at school.',
   mistake:['In my opinion, I think that…','In my opinion, …']}
 ],

 ex:[
  {t:'Put the verbs between brackets in the right form.', ar:'ضع الأفعال بين قوسين في الشكل الصحيح.', type:'vb', items:[
   ['If we (to plant) trees, the air (to be) cleaner.','plant · will be'],
   ['My sister enjoys (to volunteer) at the hospital.','volunteering'],
   ['You should (to respect) public places.','respect'],
   ['(not / to waste) water!',"Don't waste"]
  ]},
  {t:'Write the rules with should, must or mustn\'t.', ar:'اكتب القواعد باستعمال should أو must أو mustn\'t.', type:'wd', items:[
   ['It is forbidden to throw litter in the street.',"You mustn't throw litter in the street."],
   ['It is a good idea to help your neighbours.','You should help your neighbours.'],
   ['It is obligatory to respect the traffic lights.','You must respect the traffic lights.']
  ]},
  {t:'Classify the words according to the pronunciation of their final "-s".', ar:'صنّف الكلمات حسب نطق ‎-s.', type:'wd', items:[
   ['parks · citizens · places · streets · bottles · buses','/s/: parks, streets · /z/: citizens, bottles · /ɪz/: places, buses']
  ]},
  {t:'Fill in the gaps with: volunteers · recycle · litter · citizen', ar:'املأ الفراغات بـ: volunteers · recycle · litter · citizen', type:'wd', items:[
   ['A good …… respects the law.','citizen'],
   ['We should …… paper and plastic.','recycle'],
   ['Don\'t throw …… on the beach.','litter'],
   ['My cousin …… at the Red Crescent every weekend.','volunteers']
  ]}
 ],

 soon:[['اختبارات المقطع مع التصحيح','Examens de la séquence avec corrigé','Sequence tests with answer keys']],
 pdfs:[
  {f:'BEM_4AM_20_Exercises_with_Keys', t:['20 تمرينًا مع الحل (كل المقاطع)','20 exercices avec corrigé (toutes les séquences)','20 exercises with keys (all sequences)']}
 ]
};
