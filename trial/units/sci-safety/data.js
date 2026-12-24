// Bac · Scientific streams · Unit 2: Safety First (Advertising, Consumers and Safety)
// Scope = ministry learning progressions SE3 (Sept 2022), minus the points she dropped. Exercises are original.
window.UNIT = {
 id:'sci-safety', lv:'bac', st:'sci', n:2,
 title:'Safety First',
 theme:['الإشهار والمستهلك والسلامة','Publicité, consommateurs et sécurité','Advertising, Consumers and Safety'],
 stream:['الشعب العلمية','Filières scientifiques','Scientific streams'],

 lesson:{
  intro:'In this unit you learn how <b>adverts</b> try to persuade us, how to be a <b>careful consumer</b>, and how to stay safe with food and products.',
  ar:'في هذه الوحدة نتعلّم كيف يحاول الإشهار إقناعنا، وكيف نكون مستهلكين واعين، وكيف نحمي أنفسنا من الأغذية والمنتجات الخطيرة.',
  text:{
   title:'Read the label!',
   body:[
    'Adverts are everywhere: on TV, in the street and on our phones. They use <mark>slogans</mark>, bright colours and famous people to <mark>persuade</mark> us to buy. Some adverts are honest, but others are <mark>misleading</mark>.',
    'A careful consumer does not believe everything. Before buying food, he reads the <mark>label</mark> and checks the <mark>expiry date</mark>. Some products may contain harmful <mark>additives</mark>, and fake goods might put our health at risk.',
    'If a product is <mark>faulty</mark>, the consumer has the right to complain and ask for a <mark>refund</mark>. Consumer associations help people know their rights and stay safe.'
   ],
   ar:'الإشهار في كل مكان ويحاول إقناعنا بالشراء، وبعضه مضلِّل. المستهلك الواعي يقرأ الملصق وتاريخ انتهاء الصلاحية، ومن حقه أن يشتكي ويسترجع ماله إذا كان المنتج معيبًا.'
  },
  ideas:[
   ['Advertising techniques: slogans, celebrities, special offers, persuasive language.','تقنيات الإشهار'],
   ['Dangers: misleading adverts, counterfeit products, food additives, expired food.','الأخطار'],
   ['A safe consumer: reads labels, compares prices, keeps the receipt, complains when necessary.','المستهلك الواعي']
  ],
  remember:['A <b>letter of complaint</b>: greeting → what you bought and when → the problem → what you want (refund / exchange) → polite closing.','رسالة الشكوى: التحية ← ماذا اشتريت ومتى ← المشكلة ← ما تطلبه (استرجاع المال / استبدال) ← خاتمة مهذّبة.'],
  write:{
   task:'You bought a mobile phone and it stopped working after two days. Write a letter of complaint to the shop.',
   ar:'اشتريت هاتفًا نقالًا وتوقّف عن العمل بعد يومين. اكتب رسالة شكوى إلى المتجر.',
   plan:['Dear Sir / Madam,','Say what you bought, when and where.','Explain the problem (use because, so, as a result).','Ask for a refund or an exchange.','Yours faithfully, + your name.']
  }
 },

 vocab:[
  ['advert / advertisement','إشهار / إعلان','This advert uses a famous footballer.'],
  ['slogan','شعار','"Just do it" is a famous slogan.'],
  ['to persuade','يُقنِع','Adverts try to persuade children.'],
  ['misleading','مُضلِّل','A misleading advert hides the truth.'],
  ['consumer','مستهلك','Consumers must know their rights.'],
  ['brand','علامة تجارية','This brand is very popular.'],
  ['label','ملصق (بيانات المنتج)','Read the label before you buy.'],
  ['expiry date','تاريخ انتهاء الصلاحية','Check the expiry date.'],
  ['additives / preservatives','مواد مضافة / مواد حافظة','Some additives may be harmful.'],
  ['faulty','معيب','The charger was faulty.'],
  ['refund','استرجاع المال','She asked for a refund.'],
  ['complaint / to complain','شكوى / يشتكي','He wrote a letter of complaint.'],
  ['harmful ≠ harmless','ضارّ ≠ غير ضارّ','Smoking is harmful.'],
  ['safe ≠ unsafe','آمن ≠ غير آمن','This toy is unsafe for babies.']
 ],
 morph:{
  title:'Word building: adjectives with -y',
  ar:'تكوين الصفات بإضافة ‎-y',
  rows:[
   ['health → healthy','صحة ← صحي'],['salt → salty','ملح ← مالح'],['risk → risky','خطر ← محفوف بالخطر'],
   ['taste → tasty','طعم ← لذيذ (نحذف e)'],['fat → fatty','دهن ← دسم (نضاعف t)']
  ]
 },
 phon:{
  title:'Pronunciation: silent letters',
  rule:'Some letters are written but not pronounced: <b>k</b>now, lis<b>t</b>en, ha<b>l</b>f, <b>h</b>onest, forei<b>g</b>n, dou<b>b</b>t.',
  ar:'بعض الحروف تُكتب ولا تُنطق، مثل k في know وt في listen.'
 },

 grammar:[
  {id:'hypotheses', t:'Hypotheses: may · might · could · can',
   rule:'<b>may / might / could + base form</b> = it is possible (not sure). <b>can</b> = it is generally possible.',
   ar:'نستعمل may وmight وcould للاحتمال، ويأتي بعدها الفعل في صيغته الأصلية.',
   ex:'This product <mark>may contain</mark> harmful additives.',
   mistake:['This product may contains additives.','This product may contain additives.']},
  {id:'present-simple', t:'Present simple',
   rule:'For facts and habits. Add <b>-s / -es</b> with he / she / it.',
   ar:'للحقائق والعادات، ونضيف ‎-s مع he/she/it.',
   ex:'Advertisers <mark>use</mark> famous people. · A careful consumer <mark>reads</mark> the label.',
   mistake:['A careful consumer read the label.','A careful consumer reads the label.']},
  {id:'gerund', t:'Gerund: enjoy · like · dislike + -ing',
   rule:'After <b>enjoy, like, love, dislike, hate, avoid</b> we use <b>verb + -ing</b>.',
   ar:'بعد هذه الأفعال يأتي الفعل مضافًا إليه ‎-ing.',
   ex:'Many teenagers <mark>enjoy watching</mark> adverts.',
   mistake:['She avoids to buy fake goods.','She avoids buying fake goods.']},
  {id:'cause', t:'Cause: because · since · as · because of · owing to',
   rule:'because / since / as + <b>clause</b>. because of / owing to / due to + <b>noun</b>.',
   ar:'because يتبعها جملة، وbecause of وowing to يتبعها اسم.',
   ex:'The product was removed <mark>because of</mark> its harmful additives.',
   mistake:['because of it was dangerous','because it was dangerous']},
  {id:'result', t:'Result: as a result · consequently · therefore',
   rule:'Cause first, then the result: <b>…; as a result, …</b>',
   ar:'السبب أولًا ثم النتيجة بعد الأداة.',
   ex:'The label was not clear; <mark>consequently</mark>, many consumers were confused.',
   mistake:['Consequently the label was not clear, consumers were confused.','The label was not clear; consequently, consumers were confused.']},
  {id:'reported-speech', t:'Reported speech: statements, requests, orders',
   rule:'Statement: <b>said (that) + one tense back</b>. Request / order: <b>asked / told + someone + (not) to + verb</b>.',
   ar:'في الكلام المنقول نرجع بالزمن خطوة إلى الوراء، والأمر يصبح told + شخص + to + فعل.',
   ex:'"Keep the receipt," he said. → He told me <mark>to keep</mark> the receipt.',
   mistake:['He told me keep the receipt.','He told me to keep the receipt.']},
  {id:'concession', t:'Concession: although · despite · however',
   rule:'<b>although + clause</b> · <b>despite / in spite of + noun or -ing</b> · <b>…; however, …</b>',
   ar:'although يتبعها جملة، وdespite يتبعها اسم أو فعل بـ ‎-ing.',
   ex:'<mark>Despite</mark> the attractive advert, nobody bought the product.',
   mistake:['Despite the advert was attractive…','Although the advert was attractive…']},
  {id:'conditional-1-2', t:'Conditional type 1 + unless',
   rule:'<b>If + present simple, will + verb</b>. <b>Unless</b> = if … not.',
   ar:'الشرط الأول: if + المضارع البسيط، ثم will + الفعل. وunless تعني "إلّا إذا".',
   ex:'<mark>If</mark> you <mark>eat</mark> expired food, you <mark>will get</mark> ill.',
   mistake:['If you will eat expired food, you will get ill.','If you eat expired food, you will get ill.']},
  {id:'imperative', t:'Imperative',
   rule:'Base form for instructions: <b>Read…</b> · negative: <b>Don\'t + verb</b>.',
   ar:'صيغة الأمر هي الفعل في صيغته الأصلية، والنهي Don\'t + الفعل.',
   ex:'<mark>Check</mark> the expiry date. <mark>Don\'t buy</mark> fake medicines.',
   mistake:['Not buy fake medicines.',"Don't buy fake medicines."]}
 ],

 ex:[
  {t:'Rewrite sentence (b) so that it means the same as sentence (a).', ar:'أعد كتابة الجملة (b) بحيث يكون لها نفس معنى الجملة (a).', type:'rw', items:[
   ['It is possible that this product contains harmful additives.','This product ……………………','This product may (might / could) contain harmful additives.'],
   ['"Buy our new phone now!" the seller said to us.','The seller ……………………','The seller told us to buy their new phone then.'],
   ['"I can\'t refund your money," the shop assistant said to me.','The shop assistant ……………………',"The shop assistant told me (that) he couldn't refund my money."],
   ['The advert was attractive, but nobody bought the product.','Nobody ……………………','Nobody bought the product despite (in spite of) the attractive advert.'],
   ['The product was dangerous, so it was removed from the market.','The product ……………………','The product was removed from the market because (since / as) it was dangerous.'],
   ['If you don\'t read the label, you will make a mistake.','You ……………………','You will make a mistake unless you read the label.']
  ]},
  {t:'Put the verbs between brackets in the right form.', ar:'ضع الأفعال بين قوسين في الشكل الصحيح.', type:'vb', items:[
   ['Many people enjoy (to watch) adverts on TV.','watching'],
   ['If you (to buy) fake goods, you will put your health at risk.','buy'],
   ['The manager said that the products (to be) safe.','were'],
   ['Advertisers usually (to use) famous people to sell their products.','use'],
   ['(not / to eat) food after its expiry date.',"Don't eat"],
   ['She asked me if I (can) help her.','could']
  ]},
  {t:'Join each pair of sentences with the connector between brackets.', ar:'اربط كل جملتين بأداة الربط بين قوسين.', type:'jn', items:[
   ['The label was not clear. Many consumers were confused. (as a result)','The label was not clear; as a result, many consumers were confused.'],
   ['People buy this brand. It is cheap. (since)','People buy this brand since it is cheap.'],
   ['The advert was misleading. Many people believed it. (however)','The advert was misleading; however, many people believed it.'],
   ['You don\'t keep the receipt. You will not get a refund. (unless)','Unless you keep the receipt, you will not get a refund.'],
   ['The food contained preservatives. It was dangerous for children. (owing to)','Owing to its preservatives, the food was dangerous for children.']
  ]},
  {t:'Form adjectives with -y.', ar:'كوّن صفات بإضافة ‎-y.', type:'wd', items:[
   ['health','healthy'],['salt','salty'],['risk','risky'],['taste','tasty'],['fat','fatty']
  ]}
 ],

 soon:[['اختبارات الوحدة مع التصحيح','Examens de l’unité avec corrigé','Unit tests with answer keys']],
 pdfs:[
  {f:'Bac_Training_Zone_SCI_Exercises', t:['منطقة التدريب · الشعب العلمية','Zone d’entraînement · filières scientifiques','Bac Training Zone · scientific streams']},
  {f:'Paragraph_Lab_SCI', t:['مخبر الفقرة · الشعب العلمية','Paragraph Lab · filières scientifiques','Paragraph Lab · scientific streams']}
 ]
};
