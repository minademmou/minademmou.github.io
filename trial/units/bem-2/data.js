// BEM (4AM) · Sequence 2: Me, my personality and life experiences
// Grammar = Mrs Mina's BEM Magazine 4AM. Exercises are original, in her BEM exam task types.
window.UNIT = {
 id:'bem-2', lv:'bem', n:2, arena:false,
 title:'Personality & Experiences',
 theme:['شخصيتي وتجاربي','Personnalité et expériences','Me, my Personality and Life Experiences'],

 lesson:{
  intro:'In this sequence you learn to describe <b>personality</b>, compare people, and tell about your <b>life experiences</b>.',
  ar:'في هذا المقطع نتعلّم وصف الشخصية، والمقارنة بين الأشخاص، والحديث عن تجاربنا في الحياة.',
  text:{
   title:'My best experience',
   body:[
    'My name is Yasmine. I am <mark>sociable</mark> and <mark>hard-working</mark>, but sometimes I am a bit <mark>shy</mark>. My brother is the opposite: he is the funniest person in our family!',
    'Last summer, I had an unforgettable experience. While I was walking on the beach, I saw a little boy who was crying. He had lost his parents. I took his hand and we looked for them together. Finally, we found them near the café.',
    'I have <mark>never</mark> felt so proud. Have you <mark>ever</mark> helped a stranger?'
   ],
   ar:'ياسمين اجتماعية ومجتهدة لكنها خجولة أحيانًا. في الصيف الماضي ساعدت طفلًا تائهًا على إيجاد والديه، وكانت فخورة جدًا بذلك.'
  },
  ideas:[
   ['Personality adjectives: kind, sociable, shy, honest, lazy, generous, selfish.','صفات الشخصية'],
   ['Telling an experience: when → where → what was happening → what happened → how you felt.','سرد تجربة'],
   ['Comparing people: like, unlike, both, -er than, the -est.','المقارنة']
  ],
  remember:['To tell an experience: <b>past continuous</b> for the background (I was walking…) + <b>past simple</b> for the event (…when I saw…).','لسرد تجربة: الماضي المستمر للخلفية، والماضي البسيط للحدث المفاجئ.'],
  write:{
   task:'Write a short paragraph (8–10 lines) about an unforgettable experience in your life.',
   ar:'اكتب فقرة قصيرة (8–10 أسطر) عن تجربة لا تُنسى في حياتك.',
   plan:['When and where it happened.','What you were doing (past continuous).','What happened (past simple + while / when).','How you felt and what you learnt.']
  }
 },

 vocab:[
  ['personality','شخصية','She has a strong personality.'],
  ['sociable','اجتماعي','He is sociable: he has many friends.'],
  ['shy','خجول','I was shy when I was a child.'],
  ['hard-working ≠ lazy','مجتهد ≠ كسول','Hard-working pupils succeed.'],
  ['honest ≠ dishonest','صادق ≠ غير صادق','An honest person never lies.'],
  ['generous ≠ selfish','كريم ≠ أناني','My uncle is very generous.'],
  ['patient ≠ impatient','صبور ≠ غير صبور','A teacher must be patient.'],
  ['reliable','يُعتمد عليه','My best friend is reliable.'],
  ['experience','تجربة','It was a great experience.'],
  ['unforgettable','لا يُنسى','We had an unforgettable trip.'],
  ['proud','فخور','I am proud of my parents.'],
  ['to grow up','يكبر / ينشأ','I grew up in Oran.'],
  ['to look after','يعتني بـ','She looks after her grandmother.'],
  ['to get on with','يتفاهم مع','I get on well with my sister.']
 ],
 morph:{
  title:'Prefixes & suffixes',
  ar:'السوابق واللواحق',
  rows:[
   ['honest → dishonest · patient → impatient','dis- / im- للضد'],['polite → impolite · happy → unhappy','im- / un-'],
   ['help → helpful · care → careful','-ful'],['care → careless · hope → hopeless','-less'],['kind → kindness','-ness اسم']
  ]
 },
 phon:{
  title:'Pronunciation: silent letters',
  rule:'<b>w</b>rite, <b>k</b>now, <b>h</b>onest, lis<b>t</b>en, ca<b>l</b>m, i<b>s</b>land.',
  ar:'بعض الحروف تُكتب ولا تُنطق.'
 },

 grammar:[
  {id:'bem-past-continuous', t:'Past simple & past continuous',
   rule:'Background action: <b>was / were + verb-ing</b>. Short action that interrupts: <b>past simple</b>. <b>while</b> + past continuous · <b>when</b> + past simple.',
   ar:'الماضي المستمر للحدث الطويل، والماضي البسيط للحدث القصير الذي يقطعه.',
   ex:'<mark>While</mark> I <mark>was walking</mark> on the beach, I <mark>saw</mark> a little boy.',
   mistake:['While I walked, I was seeing a boy.','While I was walking, I saw a boy.']},
  {id:'bem-present-perfect', t:'Present perfect: ever · never · just',
   rule:'<b>have / has + past participle</b> for experiences (ever, never) and very recent actions (just).',
   ar:'المضارع التام للتجارب (ever/never) وللحدث القريب جدًا (just).',
   ex:'Have you <mark>ever</mark> <mark>visited</mark> Tamanrasset? · I have <mark>just finished</mark> my homework.',
   mistake:['I have never went to Djanet.','I have never been to Djanet.']},
  {id:'bem-phrasal-verbs', t:'Phrasal verbs',
   rule:'Verb + small word = new meaning: <b>grow up, look after, get on with, give up</b>.',
   ar:'فعل + حرف صغير = معنى جديد.',
   ex:'She <mark>looks after</mark> her little brother.',
   mistake:['She looks her brother after.','She looks after her brother.']},
  {id:'bem-superlative', t:'The superlative',
   rule:'Short adjectives: <b>the -est</b>. Long adjectives: <b>the most …</b>. good → the best.',
   ar:'التفضيل: the -est للصفات القصيرة، وthe most للطويلة.',
   ex:'My brother is <mark>the funniest</mark> person in our family.',
   mistake:['the most funny','the funniest']},
  {id:'bem-similarities', t:'Similarities & differences',
   rule:'<b>like / both … and / too</b> for similarities · <b>unlike / but</b> for differences.',
   ar:'like وboth للتشابه، وunlike وbut للاختلاف.',
   ex:'<mark>Like</mark> me, my cousin is sociable. <mark>Unlike</mark> me, he is not shy.',
   mistake:['Unlike me is shy, he is not.','Unlike me, he is not shy.']},
  {id:'bem-prefixes-suffixes', t:'Prefixes & suffixes',
   rule:'Prefixes change the meaning (<b>un-, dis-, im-</b>). Suffixes change the word class (<b>-ful, -less, -ness</b>).',
   ar:'السوابق تغيّر المعنى، واللواحق تغيّر نوع الكلمة.',
   ex:'kind → <mark>un</mark>kind → kind<mark>ness</mark>',
   mistake:['unhonest','dishonest']}
 ],

 ex:[
  {t:'Put the verbs between brackets in the past simple or the past continuous.', ar:'ضع الأفعال بين قوسين في الماضي البسيط أو الماضي المستمر.', type:'vb', items:[
   ['While I (to walk) on the beach, I (to see) a little boy.','was walking · saw'],
   ['We (to watch) TV when the lights (to go) out.','were watching · went'],
   ['When she (to arrive), her friends (to wait) for her.','arrived · were waiting']
  ]},
  {t:'Put the verbs between brackets in the present perfect.', ar:'ضع الأفعال بين قوسين في المضارع التام.', type:'vb', items:[
   ['I (never / to travel) by plane.','have never travelled'],
   ['(you / ever / to visit) the Sahara?','Have you ever visited'],
   ['She (just / to finish) her project.','has just finished']
  ]},
  {t:'Give the opposite of each adjective.', ar:'هات ضدّ كل صفة.', type:'wd', items:[
   ['honest','dishonest'],['patient','impatient'],['happy','unhappy'],['polite','impolite'],['careful','careless']
  ]},
  {t:'Write the right form of the adjective (comparative or superlative).', ar:'اكتب الصيغة الصحيحة للصفة (مقارنة أو تفضيل).', type:'vb', items:[
   ['Sara is (tall) than her sister.','taller'],
   ['He is (funny) person in our class.','the funniest'],
   ['This was (good) day of my life.','the best'],
   ['My father is (patient) than my mother.','more patient']
  ]},
  {t:'Fill in the gaps with: grew up · look after · get on · gave up', ar:'املأ الفراغات بـ: grew up · look after · get on · gave up', type:'wd', items:[
   ['I …… in a small village near Béjaïa.','grew up'],
   ['My sister and I …… well together.','get on'],
   ['My grandfather …… smoking ten years ago.','gave up'],
   ['Nurses …… sick people.','look after']
  ]}
 ],

 soon:[['اختبارات المقطع مع التصحيح','Examens de la séquence avec corrigé','Sequence tests with answer keys']],
 pdfs:[
  {f:'BEM_4AM_20_Exercises_with_Keys', t:['20 تمرينًا مع الحل (كل المقاطع)','20 exercices avec corrigé (toutes les séquences)','20 exercises with keys (all sequences)']}
 ]
};
