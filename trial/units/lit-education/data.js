// Bac · Letters & Philosophy / Foreign Languages · Unit 3: Schools: Different and Alike (Education in the World)
// Scope = ministry learning progressions SE3 (Sept 2022). Exercises are original.
window.UNIT = {
 id:'lit-education', lv:'bac', st:'lit', n:3,
 title:'Schools: Different and Alike',
 theme:['التعليم في العالم','L’éducation dans le monde','Education in the World'],
 stream:['آداب وفلسفة · لغات أجنبية','Lettres et philosophie · Langues étrangères','Letters & Philosophy · Foreign Languages'],

 lesson:{
  intro:'In this unit you learn to compare <b>educational systems</b>, talk about ways to improve school, and write about <b>exam stress</b>.',
  ar:'في هذه الوحدة نتعلّم المقارنة بين الأنظمة التعليمية، والحديث عن طرق تحسين المدرسة، والكتابة عن ضغط الامتحانات.',
  text:{
   title:'One goal, many schools',
   body:[
    'All over the world, schools want the same thing: to prepare young people for life. However, educational systems are very different. In Finland, pupils have short school days and little homework, whereas pupils in Japan study long hours.',
    'In Algeria, education is free and <mark>compulsory</mark> until the age of 16. In many countries, families have to pay <mark>tuition fees</mark>, and only some students get a <mark>scholarship</mark>.',
    'Everywhere, exams cause <mark>stress</mark>. If students organised their time better, they would feel more relaxed. Teachers say that students should sleep well and revise regularly.'
   ],
   ar:'كل المدارس تهدف إلى إعداد الشباب للحياة، لكن الأنظمة تختلف: في فنلندا الدوام قصير، وفي اليابان طويل. التعليم في الجزائر مجاني وإلزامي حتى 16 سنة. ضغط الامتحانات موجود في كل مكان، وتنظيم الوقت يخفّفه.'
  },
  ideas:[
   ['Differences: school hours, homework, fees, uniforms, number of pupils per class.','الاختلافات'],
   ['Things in common: the goal of education, exams, basic subjects.','القواسم المشتركة'],
   ['Exam stress: causes (pressure, bad organisation) → effects → solutions.','ضغط الامتحانات']
  ],
  remember:['A <b>comparison</b> paragraph: introduce the two systems → similarities (like, both) → differences (unlike, whereas) → your opinion.','فقرة المقارنة: تقديم النظامين ← أوجه التشابه (like, both) ← أوجه الاختلاف (unlike, whereas) ← رأيك.'],
  write:{
   task:'Write an expository article about the causes and effects of exam stress on students, and suggest solutions.',
   ar:'اكتب مقالًا تفسيريًا عن أسباب ضغط الامتحانات ونتائجه على التلاميذ، واقترح حلولًا.',
   plan:['Introduction: exam stress is a common problem.','Causes (because, since).','Effects on health and results.','Solutions with should / ought to / If I were you.']
  }
 },

 vocab:[
  ['educational system','نظام تعليمي','Every country has its own educational system.'],
  ['curriculum / syllabus','منهاج / برنامج','The curriculum is too heavy.'],
  ['compulsory','إلزامي','Primary education is compulsory.'],
  ['tuition fees','رسوم الدراسة','Tuition fees are very high in the USA.'],
  ['scholarship','منحة دراسية','She won a scholarship to study abroad.'],
  ['to enrol','يسجّل (في مؤسسة)','He enrolled in a language school.'],
  ['to graduate','يتخرّج','She graduated from university in 2025.'],
  ['degree','شهادة جامعية','He has a degree in law.'],
  ['higher education','التعليم العالي','Higher education opens many doors.'],
  ['state school ≠ private school','مدرسة عمومية ≠ خاصة','Most Algerians go to state schools.'],
  ['boarding school','مدرسة داخلية','Pupils sleep at a boarding school.'],
  ['distance learning','التعليم عن بُعد','Distance learning grew during the pandemic.'],
  ['exam stress','ضغط الامتحانات','Exam stress can cause insomnia.'],
  ['to cheat','يغشّ','Cheating in exams is forbidden.'],
  ['illiteracy','الأمّية','Algeria fought illiteracy after independence.']
 ],
 morph:{
  title:'Word building and collocations',
  ar:'تكوين الكلمات والمتلازمات',
  rows:[
   ['educate → educational · nation → national','-al'],['act → active · attract → attractive','-ive'],
   ['attend / leave / start school','متلازمات مع school'],['free / higher / compulsory education','متلازمات مع education']
  ]
 },
 phon:{
  title:'Pronunciation: final "-s"',
  rule:'/s/ after voiceless sounds: book<b>s</b>, student<b>s</b> · /z/ after voiced sounds: school<b>s</b>, exam<b>s</b> · /ɪz/ after s, z, sh, ch, ge: class<b>es</b>, college<b>s</b>.',
  ar:'تُنطق ‎-s ثلاث طرق: /s/ و/z/ و/ɪz/.'
 },

 grammar:[
  {id:'conditional-1-2', t:'Conditional types 1 & 2',
   rule:'Type 1: <b>If + present, will + verb</b> (real). Type 2: <b>If + past, would + verb</b> (imaginary).',
   ar:'الشرط الأول لوضع ممكن، والثاني لوضع خيالي.',
   ex:'<mark>If</mark> I <mark>were</mark> the minister, I <mark>would reduce</mark> the curriculum.',
   mistake:['If I would be the minister…','If I were the minister…']},
  {id:'conditional-3', t:'Conditional type 3',
   rule:'<b>If + had + past participle, would have + past participle</b> (an imaginary past).',
   ar:'الشرط الثالث للماضي غير الحقيقي (ندم).',
   ex:'<mark>If</mark> she <mark>had studied</mark> harder, she <mark>would have passed</mark>.',
   mistake:['If she would have studied, she would have passed.','If she had studied, she would have passed.']},
  {id:'unless', t:'Warning with unless',
   rule:'<b>Unless</b> = if … not. The verb after it is <b>affirmative</b>.',
   ar:'unless تعني "إلّا إذا"، والفعل بعدها مُثبت.',
   ex:'<mark>Unless</mark> you revise regularly, you will feel stressed.',
   mistake:["Unless you don't revise, you will fail.",'Unless you revise, you will fail.']},
  {id:'wish-high-time', t:'Wish: I wish I were / I had',
   rule:'Present wish: <b>wish + past simple</b> (were for every person).',
   ar:'للتمنّي في الحاضر: wish + الماضي البسيط.',
   ex:'I <mark>wish</mark> I <mark>had</mark> a scholarship.',
   mistake:['I wish I have more time.','I wish I had more time.']},
  {id:'advice', t:'Advice: should · ought to · If I were you',
   rule:'<b>should / ought to + base form</b> · <b>If I were you, I would…</b>',
   ar:'للنصيحة نستعمل should أو ought to أو If I were you.',
   ex:'You <mark>ought to sleep</mark> well before the exam.',
   mistake:['You ought sleep well.','You ought to sleep well.']},
  {id:'obligation', t:'Obligation: must · have to',
   rule:'<b>must / have to + base form</b>. Past: <b>had to</b>.',
   ar:'للإلزام must أو have to، وفي الماضي had to.',
   ex:'Pupils <mark>have to wear</mark> a uniform in Britain.',
   mistake:['Pupils must to wear a uniform.','Pupils must wear a uniform.']},
  {id:'similarities-differences', t:'Similarities & differences: like · unlike · whereas',
   rule:'<b>like / unlike + noun</b> · <b>whereas / while + clause</b>.',
   ar:'like وunlike يتبعهما اسم، وwhereas يتبعها جملة.',
   ex:'Education is free in Algeria, <mark>whereas</mark> it is expensive in the USA.',
   mistake:['Unlike Algeria is free…','Unlike Algeria, the USA has high fees.']},
  {id:'comparatives', t:'Comparatives',
   rule:'<b>-er than / more … than / less … than / as … as</b>.',
   ar:'المقارنة بـ ‎-er أو more أو less أو as … as.',
   ex:'Japanese pupils have <mark>more</mark> homework <mark>than</mark> Finnish pupils.',
   mistake:['more longer than','longer than']},
  {id:'reported-speech', t:'Reported speech',
   rule:'<b>said (that) + one tense back</b> · <b>told + someone + to + verb</b>.',
   ar:'نرجع بالزمن خطوة إلى الوراء، والأمر يصبح told + شخص + to.',
   ex:'The teacher said that the exam <mark>was</mark> easy.',
   mistake:['The teacher said that the exam is easy yesterday.','The teacher said that the exam was easy.']}
 ],

 ex:[
  {t:'Rewrite sentence (b) so that it means the same as sentence (a).', ar:'أعد كتابة الجملة (b) بحيث يكون لها نفس معنى الجملة (a).', type:'rw', items:[
   ["He didn't revise, so he failed the exam.",'He ……………………',"He wouldn't have failed the exam if he had revised."],
   ["If you don't work hard, you won't succeed.",'You ……………………',"You won't succeed unless you work hard."],
   ["I'm sorry I don't have a scholarship.",'I ……………………','I wish I had a scholarship.'],
   ['"You must wear a uniform," the headmaster said to the pupils.','The headmaster ……………………','The headmaster told the pupils (that) they had to wear a uniform.'],
   ['Finnish pupils have less homework than Japanese pupils.','Japanese pupils ……………………','Japanese pupils have more homework than Finnish pupils.'],
   ['It is necessary for students to attend all classes.','Students ……………………','Students must (have to) attend all classes.']
  ]},
  {t:'Put the verbs between brackets in the right form.', ar:'ضع الأفعال بين قوسين في الشكل الصحيح.', type:'vb', items:[
   ['If I (to be) the minister of education, I would reduce the curriculum.','were'],
   ['If she had studied harder, she (to pass) the Bac.','would have passed'],
   ['Unless you (to revise) regularly, you will feel stressed.','revise'],
   ['I wish I (to have) more time to read.','had'],
   ['The teacher said that the exam (to be) easy.','was'],
   ['You ought to (to sleep) well before the exam.','sleep']
  ]},
  {t:'Join each pair of sentences with the connector between brackets.', ar:'اربط كل جملتين بأداة الربط بين قوسين.', type:'jn', items:[
   ['Education is free in Algeria. It is expensive in many countries. (whereas)','Education is free in Algeria, whereas it is expensive in many countries.'],
   ["You don't work hard. You will not pass. (unless)",'Unless you work hard, you will not pass.'],
   ["Pupils in Japan clean their classrooms. Pupils in Algeria don't. (unlike)",'Unlike pupils in Algeria, pupils in Japan clean their classrooms.'],
   ["He didn't attend the lessons. He failed. (if)","If he had attended the lessons, he wouldn't have failed."]
  ]},
  {t:'Form adjectives with -al or -ive.', ar:'كوّن صفات بإضافة ‎-al أو ‎-ive.', type:'wd', items:[
   ['educate','educational'],['nation','national'],['act','active'],['attract','attractive']
  ]}
 ],

 soon:[['اختبارات الوحدة مع التصحيح','Examens de l’unité avec corrigé','Unit tests with answer keys']],
 pdfs:[
  {f:'Bac_Training_Zone_LIT_Exercises', t:['منطقة التدريب · آداب ولغات','Zone d’entraînement · lettres et langues','Bac Training Zone · letters & languages']},
  {f:'Paragraph_Lab_LIT', t:['مخبر الفقرة · آداب ولغات','Paragraph Lab · lettres et langues','Paragraph Lab · letters & languages']}
 ]
};
