// BEM (4AM) · Sequence 1: Landmarks and outstanding figures
// Sequences and grammar = Mrs Mina's BEM Magazine 4AM (no ministry 4AM file in MINA). Task types = her own BEM exams. Exercises are original.
window.UNIT = {
 id:'bem-1', lv:'bem', n:1, arena:false,
 title:'Landmarks & Outstanding Figures',
 theme:['المعالم والشخصيات البارزة','Monuments et personnages célèbres','Me and the World: Landmarks and Famous People'],

 lesson:{
  intro:'In this sequence you learn to talk and write about famous <b>landmarks</b> and <b>outstanding figures</b> in history, science and art.',
  ar:'في هذا المقطع نتعلّم الحديث والكتابة عن المعالم الشهيرة والشخصيات البارزة في التاريخ والعلوم والفن.',
  text:{
   title:'Maqam Echahid',
   body:[
    'Maqam Echahid, or the Martyrs\' Memorial, is one of the most famous <mark>landmarks</mark> in Algiers. It <mark>was built</mark> in 1982 to celebrate the 20th anniversary of Algeria\'s independence.',
    'The monument is 92 metres high. It has three big palm leaves, and under them there is an eternal flame. First, visitors climb the stairs; then, they visit the museum of the <mark>Mujahid</mark>; finally, they enjoy a wonderful view of the bay.',
    'Every year, thousands of tourists visit it because it reminds them of the heroes who <mark>fought</mark> for freedom.'
   ],
   ar:'مقام الشهيد من أشهر معالم الجزائر العاصمة، بُني سنة 1982 بمناسبة الذكرى العشرين للاستقلال. يزوره الآلاف لأنه يذكّرهم بأبطال الثورة.'
  },
  ideas:[
   ['A landmark: name, place, date of building, size, why it is famous.','وصف معلم'],
   ['An outstanding figure: birth, studies, achievements, death, why we remember him / her.','سيرة شخصية'],
   ['Useful tenses: past simple and the passive (was / were + past participle).','الأزمنة المفيدة']
  ],
  remember:['A <b>biography</b> in the BEM: born (when / where) → studies → achievements → death → why he / she is famous. Use the past simple and sequencers (first, then, after that, finally).','السيرة في شهادة التعليم المتوسط: الميلاد ← الدراسة ← الإنجازات ← الوفاة ← سبب الشهرة، بالماضي البسيط وأدوات الترتيب.'],
  write:{
   task:'Your school magazine is preparing a page about great Algerians. Write a short biography (8–10 lines) of Emir Abdelkader.',
   ar:'مجلة مدرستك تُعدّ صفحة عن عظماء الجزائر. اكتب سيرة قصيرة (8–10 أسطر) للأمير عبد القادر.',
   plan:['Born: 1808, near Mascara.','Studied the Quran, literature and horse riding.','1832: led the resistance against the French army.','Founded a modern state; known for his humanity.','Died: 1883, Damascus.']
  }
 },

 vocab:[
  ['landmark / monument','معلم','The Eiffel Tower is a famous landmark.'],
  ['outstanding figure','شخصية بارزة','Ibn Sina is an outstanding figure.'],
  ['to be born','يولد','He was born in 1808.'],
  ['to die','يموت / يتوفّى','She died in 1934.'],
  ['achievement','إنجاز','His greatest achievement was a book.'],
  ['to build (built)','يبني','The bridge was built in 1912.'],
  ['to discover / discovery','يكتشف / اكتشاف','Marie Curie discovered radium.'],
  ['to invent / invention','يخترع / اختراع','The telephone was invented in 1876.'],
  ['scientist','عالم','Ibn al-Haytham was a great scientist.'],
  ['brave / bravery','شجاع / شجاعة','The mujahid was very brave.'],
  ['independence','الاستقلال','Algeria got its independence in 1962.'],
  ['ancient','قديم / عتيق','Timgad is an ancient Roman city.'],
  ['tourist','سائح','Many tourists visit the Casbah.'],
  ['to remember','يتذكّر / يخلّد','We remember our martyrs.']
 ],
 morph:{
  title:'Irregular verbs to know',
  ar:'أفعال شاذة يجب حفظها',
  rows:[
   ['be → was / were · become → became','كان · أصبح'],['build → built · fight → fought','بنى · حارب'],
   ['write → wrote · teach → taught','كتب · درّس'],['go → went · leave → left','ذهب · غادر']
  ]
 },
 phon:{
  title:'Pronunciation: final "-ed"',
  rule:'/t/ work<b>ed</b>, help<b>ed</b> · /d/ stud<b>ied</b>, travel<b>led</b> · /ɪd/ visit<b>ed</b>, treat<b>ed</b> (after t or d).',
  ar:'تُنطق ‎-ed بثلاث طرق، و/ɪd/ تأتي بعد t وd فقط.'
 },

 grammar:[
  {id:'bem-past-simple', t:'Past simple',
   rule:'Finished actions in the past. Regular verbs: <b>verb + ed</b>. Irregular verbs: learn them (go → went).',
   ar:'للأحداث المنتهية في الماضي. الأفعال المنتظمة + ed، والشاذة نحفظها.',
   ex:'Ibn Battuta <mark>visited</mark> more than forty countries and <mark>wrote</mark> a famous book.',
   mistake:['He didn\'t visited Spain.',"He didn't visit Spain."]},
  {id:'bem-passive', t:'The passive voice (past simple)',
   rule:'<b>was / were + past participle (+ by …)</b>.',
   ar:'المبني للمجهول في الماضي: was/were + التصريف الثالث.',
   ex:'Maqam Echahid <mark>was built</mark> in 1982.',
   mistake:['The tower was build in 1889.','The tower was built in 1889.']},
  {id:'bem-sequencers', t:'Sequencers: first · then · after that · finally',
   rule:'Use them to put events in order in a biography or a visit.',
   ar:'أدوات الترتيب لتنظيم الأحداث.',
   ex:'<mark>First</mark>, visitors climb the stairs; <mark>then</mark>, they visit the museum.',
   mistake:['Finally, he was born in 1808.','First, he was born in 1808.']},
  {id:'bem-cause-effect', t:'Cause & effect: because · so',
   rule:'<b>because</b> + the cause · <b>so</b> + the result.',
   ar:'because قبل السبب، وso قبل النتيجة.',
   ex:'Tourists visit it <mark>because</mark> it is beautiful. · It is beautiful, <mark>so</mark> tourists visit it.',
   mistake:['It is beautiful, because tourists visit it.','It is beautiful, so tourists visit it.']},
  {id:'bem-comparatives', t:'Comparatives',
   rule:'Short adjectives: <b>-er than</b>. Long adjectives: <b>more … than</b>.',
   ar:'الصفات القصيرة ‎-er than، والطويلة more … than.',
   ex:'The Eiffel Tower is <mark>taller than</mark> Maqam Echahid.',
   mistake:['more tall than','taller than']},
  {id:'bem-qualifiers', t:'Qualifiers & strong adjectives',
   rule:'<b>very / really + adjective</b> (very big) · strong adjectives: huge, ancient, wonderful (not "very huge").',
   ar:'very قبل الصفة العادية، والصفات القوية مثل huge لا تأخذ very.',
   ex:'It is a <mark>really</mark> old city. · It is a <mark>huge</mark> monument.',
   mistake:['It is a very huge monument.','It is a huge (really big) monument.']}
 ],

 ex:[
  {t:'Put the verbs between brackets in the past simple.', ar:'ضع الأفعال بين قوسين في الماضي البسيط.', type:'vb', items:[
   ['Emir Abdelkader (to be) born near Mascara in 1808.','was'],
   ['He (to study) the Quran and literature.','studied'],
   ['In 1832, he (to lead) the resistance against the French army.','led'],
   ['He (to die) in Damascus in 1883.','died']
  ]},
  {t:'Put the verbs between brackets in the passive (past simple).', ar:'ضع الأفعال بين قوسين في المبني للمجهول (الماضي البسيط).', type:'vb', items:[
   ['The Martyrs\' Memorial (to build) in 1982.','was built'],
   ['The telephone (to invent) by Bell.','was invented'],
   ['Many books (to write) by Ibn Sina.','were written'],
   ['The Ketchaoua Mosque (to restore) in 2018.','was restored']
  ]},
  {t:'Classify the words according to the pronunciation of their final "-ed".', ar:'صنّف الكلمات حسب نطق ‎-ed.', type:'wd', items:[
   ['visited · worked · lived · treated · helped · travelled','/t/: worked, helped · /d/: lived, travelled · /ɪd/: visited, treated']
  ]},
  {t:'Ask questions on the underlined words.', ar:'اطرح أسئلة على الكلمات المسطّرة.', type:'wd', items:[
   ['Ibn Sina was born <u>in 980</u>.','When was Ibn Sina born?'],
   ['He wrote <u>more than 200 books</u>.','How many books did he write?'],
   ['He died <u>in Hamadan</u>.','Where did he die?'],
   ['He became a doctor <u>because he wanted to help people</u>.','Why did he become a doctor?']
  ]},
  {t:'Join the sentences with the word between brackets.', ar:'اربط الجملتين بالكلمة بين قوسين.', type:'jn', items:[
   ['The Casbah is very old. It is on the UNESCO list. (so)','The Casbah is very old, so it is on the UNESCO list.'],
   ['Many tourists visit Timgad. It is an ancient Roman city. (because)','Many tourists visit Timgad because it is an ancient Roman city.']
  ]}
 ],

 tests:[
  {f:'4AM_Figures_5_Exams_A5', t:['5 اختبارات: الشخصيات البارزة','5 examens : personnages célèbres','5 exams: outstanding figures'], note:['التصحيح في ملف "15 اختبارًا مع التصحيح"','Corrigé dans « 15 examens avec corrigé »','Answer key in "15 exams with answer keys"']},
  {f:'4AM_Monuments_5_Exams_A5', t:['5 اختبارات: المعالم','5 examens : monuments','5 exams: monuments'], note:['التصحيح في ملف "15 اختبارًا مع التصحيح"','Corrigé dans « 15 examens avec corrigé »','Answer key in "15 exams with answer keys"']},
  {f:'4AM_Figures_and_Monuments_5_Exams_A5', t:['5 اختبارات: الشخصيات والمعالم','5 examens : personnages et monuments','5 exams: figures & monuments'], note:['التصحيح في ملف "15 اختبارًا مع التصحيح"','Corrigé dans « 15 examens avec corrigé »','Answer key in "15 exams with answer keys"']},
  {f:'4AM_15_Exams_Answer_Keys_A5', t:['تصحيح الاختبارات الخمسة عشر','Corrigé des 15 examens','Answer keys for the 15 exams'], note:['للمراجعة بعد حلّ الاختبار','À voir après avoir fait l’examen','Check after you do the exam']}
 ],
 pdfs:[
  {f:'4AM_BEM_Build_Your_Paragraph_Mujahedeen', t:['ابنِ فقرتك: سيرة مجاهد','Construis ton paragraphe : biographie d’un moudjahid','Build your paragraph: a mujahid\'s biography']},
  {f:'4AM_Irregular_Verbs_BEM', t:['الأفعال الشاذة','Les verbes irréguliers','Irregular verbs']},
  {f:'BEM_4AM_20_Exercises_with_Keys', t:['20 تمرينًا مع الحل (كل المقاطع)','20 exercices avec corrigé (toutes les séquences)','20 exercises with keys (all sequences)']}
 ]
};
