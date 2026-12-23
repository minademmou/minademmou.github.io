// Bac · Letters & Philosophy / Foreign Languages · Unit 1: Ancient Civilizations (Exploring the Past)
// Scope = ministry learning progressions SE3 (Sept 2022), minus articles and quantifiers (she dropped them). Exercises are original.
window.UNIT = {
 id:'lit-ancient', lv:'bac', st:'lit', n:1,
 title:'Ancient Civilizations',
 theme:['الحضارات القديمة','Civilisations anciennes','Exploring the Past'],
 stream:['آداب وفلسفة · لغات أجنبية','Lettres et philosophie · Langues étrangères','Letters & Philosophy · Foreign Languages'],

 lesson:{
  intro:'In this unit you learn to talk about the <b>rise and fall</b> of ancient civilizations, people\'s past habits and their <b>achievements</b>.',
  ar:'في هذه الوحدة نتعلّم الحديث عن ازدهار الحضارات القديمة وانهيارها، وعن عادات الناس في الماضي وإنجازاتهم.',
  text:{
   title:'The rise and fall of a civilization',
   body:[
    'About 5,000 years ago, the Sumerians <mark>founded</mark> cities in Mesopotamia. They invented writing, and they were able to build huge temples. In North Africa, the Numidians and the Phoenicians <mark>flourished</mark> later and left impressive <mark>remains</mark>.',
    'People used to believe in many gods, and slaves had to work very hard. As soon as a civilization became rich, it attracted invaders.',
    'Although many empires were powerful, they <mark>collapsed</mark> one day. Wars, bad rulers and natural disasters often caused their <mark>decline</mark>. Today, their <mark>heritage</mark> reminds us of their great achievements.'
   ],
   ar:'ازدهرت حضارات قديمة كثيرة مثل السومريين والنوميديين، وتركت آثارًا وإنجازات. لكن الحروب والحكّام السيئين والكوارث أدّت إلى انهيارها، وبقي تراثها شاهدًا عليها.'
  },
  ideas:[
   ['Rise: good rulers, trade, agriculture, inventions.','أسباب الازدهار'],
   ['Fall: wars, invasions, corruption, natural disasters.','أسباب الانهيار'],
   ['Heritage: monuments, writing, laws, sciences, arts.','التراث والإنجازات']
  ],
  remember:['A historical account: <b>when and where → who founded it → achievements → why it declined → what it left us</b>. Use the past simple, past perfect and time conjunctions.','السرد التاريخي: متى وأين ← من أسّسها ← إنجازاتها ← أسباب انهيارها ← ما تركته لنا، باستعمال الماضي البسيط والماضي التام وأدوات الزمن.'],
  write:{
   task:'Write a short historical account about an ancient civilization of your choice (e.g. the Numidians).',
   ar:'اكتب سردًا تاريخيًا قصيرًا عن حضارة قديمة من اختيارك (مثل النوميديين).',
   plan:['When and where it appeared.','Its main achievements (were able to, used to).','The causes of its fall (after, as soon as, had + past participle).','What we can learn from it.']
  }
 },

 vocab:[
  ['civilization','حضارة','Egypt is one of the oldest civilizations.'],
  ['empire','إمبراطورية','The Roman Empire was huge.'],
  ['to rise / the rise','يزدهر / الازدهار','The rise of Carthage was fast.'],
  ['to decline / the decline','يتراجع / الأفول','Corruption led to its decline.'],
  ['to flourish','يزدهر','Trade flourished in the Mediterranean.'],
  ['to collapse','ينهار','The empire collapsed in 476.'],
  ['invasion / to invade','غزو / يغزو','The city fell after the invasion.'],
  ['to found','يؤسّس','The Phoenicians founded Carthage.'],
  ['heritage','تراث','Timgad is part of world heritage.'],
  ['remains / ruins','آثار / أطلال','We visited the Roman ruins of Djemila.'],
  ['achievement','إنجاز','Writing was a great achievement.'],
  ['archaeologist','عالم آثار','Archaeologists found an old statue.'],
  ['ancestor','سَلَف / جدّ','Our ancestors lived in villages.'],
  ['dynasty','سلالة حاكمة','The dynasty ruled for 300 years.']
 ],
 morph:{
  title:'Word building',
  ar:'تكوين الكلمات',
  rows:[
   ['appear → disappear · agree → disagree','dis- للضد'],['value → devalue · forest → deforest','de- للعكس'],
   ['history → historic','-ic'],['achieve → achievement','-ment'],['rely → reliable','-able'],
   ['well + known → well-known · well + preserved → well-preserved','well + التصريف الثالث = صفة']
  ]
 },
 phon:{
  title:'Pronunciation: "ch", final "-ed" and stress shift',
  rule:'"ch" = /tʃ/ <b>ch</b>urch · /k/ ar<b>ch</b>itecture · /ʃ/ ma<b>ch</b>ine. Stress shift: a <b>RE</b>cord (noun) / to re<b>CORD</b> (verb).',
  ar:'"ch" تُنطق بثلاث طرق، والنبر ينتقل في بعض الكلمات بين الاسم (المقطع الأول) والفعل (المقطع الثاني).'
 },

 grammar:[
  {id:'past-simple-past-perfect', t:'Past simple & past perfect',
   rule:'The earlier action: <b>had + past participle</b>. The later action: <b>past simple</b>.',
   ar:'الحدث الأسبق في الماضي التام، والحدث اللاحق في الماضي البسيط.',
   ex:'The empire collapsed after the barbarians <mark>had invaded</mark> it.',
   mistake:['When the Romans arrived, the Carthaginians already left.','When the Romans arrived, the Carthaginians had already left.']},
  {id:'time-conjunctions', t:'Time conjunctions: when · as soon as · after · before · until',
   rule:'Join two past actions in order. With <b>after</b>, the first action is often in the past perfect.',
   ar:'أدوات الزمن تربط حدثين في الماضي حسب ترتيبهما.',
   ex:'<mark>As soon as</mark> the king died, his sons fought for power.',
   mistake:['As soon as the king had died, his sons had fought.','As soon as the king died, his sons fought.']},
  {id:'used-to-had-to', t:'Used to · had to · was / were able to',
   rule:'<b>used to + verb</b> = past habit · <b>had to + verb</b> = past obligation · <b>was / were able to + verb</b> = past ability.',
   ar:'used to للعادة في الماضي، وhad to للإلزام في الماضي، وwas able to للقدرة في الماضي.',
   ex:'People <mark>used to travel</mark> on horseback. The Egyptians <mark>were able to build</mark> pyramids.',
   mistake:['People used to travelled on horseback.','People used to travel on horseback.']},
  {id:'comparatives', t:'Comparatives & superlatives',
   rule:'Short adjectives: <b>-er than / the -est</b>. Long adjectives: <b>more … than / the most …</b>',
   ar:'الصفات القصيرة: ‎-er و‎-est، والطويلة: more وthe most.',
   ex:'Rome was <mark>bigger than</mark> Carthage. The pyramids are <mark>the most famous</mark> ancient monuments.',
   mistake:['Rome was more big than Carthage.','Rome was bigger than Carthage.']},
  {id:'concession', t:'Concession: though · in spite of · but · however',
   rule:'<b>though / although + clause</b> · <b>in spite of / despite + noun or -ing</b> · <b>…; however, …</b>',
   ar:'although يتبعها جملة، وin spite of يتبعها اسم أو فعل بـ ‎-ing.',
   ex:'<mark>In spite of</mark> its wealth, the empire collapsed.',
   mistake:['In spite of it was rich, it collapsed.','In spite of being rich, it collapsed.']}
 ],

 ex:[
  {t:'Rewrite sentence (b) so that it means the same as sentence (a).', ar:'أعد كتابة الجملة (b) بحيث يكون لها نفس معنى الجملة (a).', type:'rw', items:[
   ['In the past, people travelled on horseback. Now they don\'t.','People ……………………','People used to travel on horseback.'],
   ['The Egyptians managed to build huge pyramids.','The Egyptians ……………………','The Egyptians were able to build huge pyramids.'],
   ['It was necessary for the slaves to work in the fields.','The slaves ……………………','The slaves had to work in the fields.'],
   ['Although the Numidians were brave, they lost the war.','The Numidians ……………………','The Numidians lost the war in spite of (despite) their bravery / being brave.'],
   ['No ancient monument is as famous as the pyramids.','The pyramids ……………………','The pyramids are the most famous ancient monument(s).']
  ]},
  {t:'Put the verbs between brackets in the right form.', ar:'ضع الأفعال بين قوسين في الشكل الصحيح.', type:'vb', items:[
   ['When the Romans arrived, the Carthaginians (already / to leave) the city.','had already left'],
   ['The Sumerians (to invent) writing about 5,000 years ago.','invented'],
   ['People used to (to believe) in many gods.','believe'],
   ['The empire collapsed after the barbarians (to invade) it.','had invaded'],
   ['Rome was (big) than Carthage.','bigger'],
   ['As soon as the king died, his sons (to fight) for power.','fought']
  ]},
  {t:'Join each pair of sentences with the connector between brackets.', ar:'اربط كل جملتين بأداة الربط بين قوسين.', type:'jn', items:[
   ['The army reached the city. The people opened the gates. (as soon as)','As soon as the army reached the city, the people opened the gates.'],
   ['The empire was rich. It collapsed. (in spite of)','In spite of its wealth (being rich), the empire collapsed.'],
   ['They built the temple. Then they celebrated. (after)','They celebrated after they had built the temple.'],
   ['The workers finished the pyramid. Then the pharaoh died. (before)','The workers finished the pyramid before the pharaoh died.'],
   ['Carthage was powerful. Rome destroyed it. (however)','Carthage was powerful; however, Rome destroyed it.']
  ]},
  {t:'Give the word asked for.', ar:'هات الكلمة المطلوبة.', type:'wd', items:[
   ['appear (opposite)','disappear'],['achieve (noun)','achievement'],['history (adjective)','historic'],['well + know (adjective)','well-known'],['rely (adjective)','reliable']
  ]}
 ],

 soon:[['اختبارات الوحدة مع التصحيح','Examens de l’unité avec corrigé','Unit tests with answer keys']],
 pdfs:[
  {f:'Bac_Training_Zone_LIT_Exercises', t:['منطقة التدريب · آداب ولغات','Zone d’entraînement · lettres et langues','Bac Training Zone · letters & languages']},
  {f:'Paragraph_Lab_LIT', t:['مخبر الفقرة · آداب ولغات','Paragraph Lab · lettres et langues','Paragraph Lab · letters & languages']}
 ]
};
