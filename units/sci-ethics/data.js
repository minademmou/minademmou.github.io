// Bac · Scientific streams · Unit 1: Ill-Gotten Gains Never Prosper (Ethics in Business)
// Scope = ministry learning progressions SE3 (Sept 2022). English content, short Arabic help ("ar").
// Exercises are original (sources of ideas kept privately, not published).
window.UNIT = {
 id:'sci-ethics', lv:'bac', st:'sci', n:1,
 title:'Ill-Gotten Gains Never Prosper',
 theme:['أخلاقيات العمل','Éthique dans les affaires','Ethics in Business'],
 stream:['الشعب العلمية','Filières scientifiques','Scientific streams'],

 lesson:{
  intro:'In this unit you learn to talk and write about <b>honesty in business</b>: what corruption is, why it is harmful, and how we can fight it.',
  ar:'في هذه الوحدة نتعلّم الحديث والكتابة عن النزاهة في عالم الأعمال: ما هو الفساد، ولماذا يضرّ، وكيف نحاربه.',
  text:{
   title:'Why ethics matters',
   body:[
    'Ethics in business means doing business in an honest and fair way. An ethical company pays its taxes, respects its workers and tells its customers the truth about its products.',
    'Unfortunately, some people prefer easy money. They offer <mark>bribes</mark> to officials, <mark>embezzle</mark> public money or sell <mark>counterfeit</mark> goods. These practices are so harmful that they slow down the economy of a whole country.',
    'Corruption can be fought. Governments must punish dishonest officials, companies should publish their accounts, and citizens ought to report fraud. When everybody plays fair, investors trust the country, jobs are created and the whole society benefits.'
   ],
   ar:'أخلاقيات العمل تعني ممارسة التجارة والأعمال بنزاهة وعدل. بعض الناس يفضّلون الربح السهل بالرشوة والاختلاس والتقليد، وهذا يضرّ اقتصاد البلد كله. نحارب الفساد بالعقاب والشفافية والتبليغ.'
  },
  ideas:[
   ['Unethical practices: bribery, embezzlement, fraud, counterfeiting, tax evasion, money laundering.','الممارسات غير الأخلاقية'],
   ['Consequences: poverty, unemployment, loss of trust, weak economy.','النتائج'],
   ['Solutions: strict laws, transparency, social auditing, educating citizens.','الحلول']
  ],
  remember:['A Bac paragraph on this unit usually follows: <b>problem → causes → consequences → solutions</b>.','فقرة البكالوريا في هذه الوحدة تتبع غالبًا: المشكلة ← الأسباب ← النتائج ← الحلول.'],
  write:{
   task:'Write a short opinion article (about 10 lines) on how to fight corruption in your country.',
   ar:'اكتب مقال رأي قصيرًا (حوالي 10 أسطر) عن طرق محاربة الفساد في بلدك.',
   plan:['Introduction: define corruption.','Causes: greed, weak laws, lack of control.','Consequences: on the economy and on citizens.','Solutions + your opinion (use should, must, provided that).']
  }
 },

 vocab:[
  ['bribe / bribery','رشوة','He offered the official a bribe to win the contract.'],
  ['corruption','فساد','Corruption slows down development.'],
  ['fraud','احتيال','Tax fraud is a serious crime.'],
  ['to embezzle / embezzlement','يختلس / اختلاس','The manager embezzled the company\'s money.'],
  ['money laundering','تبييض الأموال','Money laundering hides where dirty money comes from.'],
  ['tax evasion','التهرّب الضريبي','Tax evasion deprives the state of income.'],
  ['counterfeit goods / counterfeiting','سلع مقلّدة / تقليد','Counterfeit medicines can kill.'],
  ['smuggling','تهريب','Smuggling hurts local producers.'],
  ['nepotism','محاباة الأقارب','Nepotism gives jobs to relatives, not to the best.'],
  ['transparency','شفافية','Transparency builds trust.'],
  ['integrity','نزاهة','A judge must act with integrity.'],
  ['accountability','مساءلة','Officials need accountability for their decisions.'],
  ['whistle-blower','مُبلِّغ عن الفساد','A whistle-blower reported the fraud.'],
  ['social auditing','التدقيق الاجتماعي','Social auditing checks how a company treats people.'],
  ['ethical investment fund','صندوق استثمار أخلاقي','An ethical fund avoids harmful companies.'],
  ['code of ethics','ميثاق أخلاقيات','Every employee signed the code of ethics.']
 ],
 morph:{
  title:'Word building',
  ar:'تكوين الكلمات',
  rows:[
   ['honest → honesty','-ty يحوّل الصفة إلى اسم'],
   ['responsible → responsibility','-ity'],
   ['legal → legality','-ity'],
   ['honest → dishonest','dis- للنفي'],
   ['loyal → disloyal','dis-'],
   ['legal → illegal','il- قبل الكلمات التي تبدأ بـ l'],
   ['logical → illogical','il-']
  ]
 },
 phon:{
  title:'Pronunciation: words ending in -ics',
  rule:'The stress falls on the syllable just <b>before -ics</b>: e<b>CO</b>nomics, sta<b>TIS</b>tics, e<b>LEC</b>tronics… but: <b>E</b>thics, <b>PO</b>litics, <b>A</b>rabic.',
  ar:'النبر يقع على المقطع الذي قبل ‎-ics مباشرة، مع استثناءات قليلة.'
 },

 // grammar: id = existing lesson page in lessons/<id>/
 grammar:[
  {id:'condition', t:'Condition: provided / providing that · as long as',
   rule:'Provided that, providing that and as long as mean "only if". The verb after them is in the <b>present simple</b>.',
   ar:'معناها "بشرط أن"، والفعل بعدها في المضارع البسيط وليس will.',
   ex:'Investors will support the project <mark>provided that</mark> it is ethical.',
   mistake:['…as long as you will respect the law.','…as long as you respect the law.']},
  {id:'wish-high-time', t:"Wish · It's high time",
   rule:'For a present wish or regret: <b>wish + past simple</b> (were for every person). <b>It\'s high time + subject + past simple</b> = it should happen now.',
   ar:'للتمنّي في الحاضر نستعمل الماضي البسيط بعد wish، وكذلك بعد It\'s high time.',
   ex:'I <mark>wish</mark> all officials <mark>were</mark> honest. · It\'s high time we <mark>stopped</mark> corruption.',
   mistake:["It's high time we stop corruption.","It's high time we stopped corruption."]},
  {id:'advice', t:'Advice: should · ought to · had better',
   rule:'should / ought to / had better + <b>base form</b> (no "to" after should and had better).',
   ar:'بعد should وhad better يأتي الفعل في صيغته الأصلية دون to.',
   ex:'Companies <mark>should publish</mark> their accounts. · You <mark>had better declare</mark> your income.',
   mistake:['You had better to declare your income.','You had better declare your income.']},
  {id:'passive', t:'Passive: present simple & continuous',
   rule:'Present simple: <b>am/is/are + past participle</b>. Present continuous: <b>am/is/are being + past participle</b>.',
   ar:'المبني للمجهول: is/are + التصريف الثالث، وفي المستمر is/are being + التصريف الثالث.',
   ex:'Fake goods <mark>are sold</mark> everywhere. · The case <mark>is being investigated</mark>.',
   mistake:['The case is investigating by the police.','The case is being investigated by the police.']},
  {id:'cause', t:'Cause: because · since · as',
   rule:'because / since / as + <b>clause</b> (subject + verb). because of / due to + <b>noun</b>.',
   ar:'because يتبعها جملة، أما because of فيتبعها اسم.',
   ex:'People buy fake products <mark>because</mark> they are cheap.',
   mistake:['because of they are cheap','because they are cheap']},
  {id:'result', t:'Result: so · as a result · thus · consequently',
   rule:'Cause first, then the result: <b>…, so …</b> / <b>…; as a result, …</b>',
   ar:'نذكر السبب أولًا ثم النتيجة بعد أداة النتيجة.',
   ex:'The company cheated its customers; <mark>as a result</mark>, it lost their trust.',
   mistake:['As a result the company cheated, it lost trust.','The company cheated; as a result, it lost trust.']},
  {id:'so-such-that', t:'So … that · such … that',
   rule:'<b>so + adjective + that</b> · <b>such + (a/an) + adjective + noun + that</b>.',
   ar:'so قبل الصفة وحدها، وsuch قبل اسم (مع صفة أو بدونها).',
   ex:'The scandal was <mark>so</mark> serious <mark>that</mark> the minister resigned. · It was <mark>such a</mark> serious scandal <mark>that</mark> the minister resigned.',
   mistake:['It was so a serious scandal that…','It was such a serious scandal that…']},
  {id:'obligation', t:'Obligation: must · have to',
   rule:'<b>must / have to + base form</b>. Past: <b>had to</b>. "mustn\'t" = it is forbidden.',
   ar:'must وhave to للإلزام، وفي الماضي had to. mustn\'t تعني المنع.',
   ex:'Companies <mark>must pay</mark> their taxes.',
   mistake:['Companies must to pay their taxes.','Companies must pay their taxes.']}
 ],

 // Bac task types. Rewrite: (b) gives only the subject + dots.
 ex:[
  {t:'Rewrite sentence (b) so that it means the same as sentence (a).', ar:'أعد كتابة الجملة (b) بحيث يكون لها نفس معنى الجملة (a).', type:'rw', items:[
   ['I am sorry that some officials accept bribes.','I ……………………','I wish some officials did not accept bribes.'],
   ['The police are investigating the company.','The company ……………………','The company is being investigated by the police.'],
   ['It is necessary for every company to pay its taxes.','Every company ……………………','Every company must (has to) pay its taxes.'],
   ['It would be a good idea for consumers to check the labels.','Consumers ……………………','Consumers should (ought to / had better) check the labels.'],
   ['The bribe was so big that nobody refused it.','It ……………………','It was such a big bribe that nobody refused it.'],
   ['Workers will stay loyal only if they are paid fairly.','Workers ……………………','Workers will stay loyal provided that (as long as) they are paid fairly.'],
   ['Governments must fight money laundering now.','It ……………………',"It's high time governments fought money laundering."]
  ]},
  {t:'Put the verbs between brackets in the right form.', ar:'ضع الأفعال بين قوسين في الشكل الصحيح.', type:'vb', items:[
   ["It's high time companies (to stop) cheating their customers.",'stopped'],
   ['I wish every official (to be) honest.','were'],
   ['Nowadays, counterfeit goods (to sell) in many markets.','are sold'],
   ['At the moment, the case (to examine) by the judge.','is being examined'],
   ['Customers will trust you provided that you (to tell) them the truth.','tell'],
   ['You had better (to declare) all your income.','declare']
  ]},
  {t:'Join each pair of sentences with the connector between brackets.', ar:'اربط كل جملتين بأداة الربط بين قوسين.', type:'jn', items:[
   ['The company bribed officials. It lost its licence. (as a result)','The company bribed officials; as a result, it lost its licence.'],
   ['Corruption is very dangerous. It destroys the economy. (so … that)','Corruption is so dangerous that it destroys the economy.'],
   ['It was a serious scandal. The minister resigned. (such … that)','It was such a serious scandal that the minister resigned.'],
   ['Investors will support the fund. It must be ethical. (provided that)','Investors will support the fund provided that it is ethical.'],
   ['Many people buy fake products. They are cheap. (because)','Many people buy fake products because they are cheap.'],
   ['You can sell your goods here. You must respect the law. (as long as)','You can sell your goods here as long as you respect the law.']
  ]},
  {t:'Give the opposite or the noun of each word.', ar:'هات ضدّ الكلمة أو الاسم منها.', type:'wd', items:[
   ['honest (opposite)','dishonest'],['legal (opposite)','illegal'],['loyal (opposite)','disloyal'],
   ['responsible (noun)','responsibility'],['honest (noun)','honesty']
  ]}
 ],

 tests:[
  {f:'Bac_3AS_Corruption_Ethics_2_Mock_Exams', t:['موضوعان تجريبيان للبكالوريا','Deux sujets blancs du Bac','Two Bac mock exams'], note:['حلّهما على الموقع مع التصحيح، أو حمّلهما PDF','Fais-les en ligne avec le corrigé, ou télécharge le PDF','Do them online with the answer key, or download the PDF'], web:[['../../exams/ethics-1/',['الموضوع 1 مع التصحيح','Sujet 1 avec corrigé','Exam 1 with key']],['../../exams/ethics-2/',['الموضوع 2 مع التصحيح','Sujet 2 avec corrigé','Exam 2 with key']]]}
 ],
 soon:[['خمسة اختبارات عن الأخلاق والفساد','Cinq examens sur l’éthique et la corruption','Five tests on ethics & corruption']],
 pdfs:[
  {f:'Bac_Training_Zone_SCI_Exercises', t:['منطقة التدريب · الشعب العلمية','Zone d’entraînement · filières scientifiques','Bac Training Zone · scientific streams']},
  {f:'Paragraph_Lab_SCI', t:['مخبر الفقرة · الشعب العلمية','Paragraph Lab · filières scientifiques','Paragraph Lab · scientific streams']}
 ]
};
