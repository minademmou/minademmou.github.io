// Question bank of the daily challenge (written for this site, 23 Dec 2026). One line = one question.
// c|rule|sentence with ___|right|wrong|wrong      choose the word
// o|rule|Right order.//Other right order.         put the words in order
// P|title  then 5 lines  rule|sentence with {wrong>right|wrong 2}     Mistake Hunt (each line is also a daily question)
// rule = a key of MD_RULES, or @lesson-id (then the lesson itself is the explanation)
window.MD_RULES = {
 be:['مع I نستعمل am، ومع he / she / it نستعمل is، ومع we / you / they نستعمل are.','I am, he / she / it is, we / you / they are.','I am, he / she / it is, we / you / they are.'],
 age:['العمر في الإنجليزية بالفعل be لا have: I am twelve.','L’âge se dit avec be, pas have : I am twelve.','Say your age with be, not have: I am twelve.'],
 have:['مع he / she / it نقول has، ومع الباقي have.','He / she / it has, les autres : have.','He / she / it has; all the others have.'],
 s3:['في الحاضر البسيط نضيف s للفعل مع he / she / it فقط.','Au présent simple, on ajoute s seulement avec he / she / it.','In the present simple, add s only with he / she / it.'],
 neg:['للنفي: don’t أو doesn’t (مع he / she / it) ثم الفعل دون s.','Négation : don’t, ou doesn’t (he / she / it), puis le verbe sans s.','Negative: don’t, or doesn’t (he / she / it), then the verb without s.'],
 qdo:['نبدأ السؤال بـ Do، أو Does مع he / she / it، ويبقى الفعل دون s.','La question commence par Do, ou Does avec he / she / it, et le verbe reste sans s.','Start the question with Do, or Does with he / she / it; the verb takes no s.'],
 poss:['his لما يخص رجلًا، وher لما يخص امرأة، حسب المالك لا حسب الشيء.','His si le possesseur est un homme, her si c’est une femme.','Use his when the owner is male and her when the owner is female.'],
 poss2:['mine / yours / hers تأتي وحدها دون اسم بعدها، أما my / your / her فيتبعها اسم.','Mine / yours / hers sans nom après ; my / your / her avec un nom.','Mine / yours / hers stand alone; my / your / her need a noun.'],
 art:['a قبل صوت ساكن وan قبل صوت متحرك، وكلاهما مع المفرد فقط.','A devant un son consonne, an devant un son voyelle, au singulier seulement.','A before a consonant sound, an before a vowel sound, only with singular nouns.'],
 prept:['at للساعة، وon لليوم، وin لجزء من اليوم أو الشهر أو السنة.','At + heure, on + jour, in + moment de la journée, mois ou année.','At + clock time, on + day, in + part of the day, month or year.'],
 prepp:['on فوق السطح، وin داخل الشيء، وunder تحته، وnear قربه.','On = sur, in = dans, under = sous, near = près de.','On a surface, in a place, under it, near it.'],
 cont:['لما يحدث الآن: am / is / are + فعل مع ing.','Action en cours : am / is / are + verbe en -ing.','Happening now: am / is / are + verb-ing.'],
 wh:['Where للمكان، وWho للشخص، وWhat للشيء، وWhen للوقت، وWhat time للساعة.','Where = lieu, who = personne, what = chose, when = moment, what time = heure.','Where = place, who = person, what = thing, when = time, what time = the hour.'],
 plur:['بعد العدد أكثر من واحد نضيف s للاسم. وبعد s, x, ch, sh, ss نضيف es.','Après un nombre supérieur à un, le nom prend s (es après s, x, ch, sh).','After a number above one the noun takes s (es after s, x, ch, sh).'],
 cap:['الجنسيات واللغات والأيام تُكتب بحرف كبير، والجنسية غير اسم البلد: Algeria / Algerian.','Nationalités, langues et jours prennent une majuscule. Pays et nationalité diffèrent : Algeria / Algerian.','Nationalities, languages and days take a capital. Country and nationality differ: Algeria / Algerian.'],
 adj:['الصفة تأتي قبل الاسم ولا تأخذ s أبدًا.','L’adjectif se place avant le nom et ne prend jamais de s.','The adjective comes before the noun and never takes s.'],
 can:['بعد can و can’t يأتي الفعل مجردًا: دون to ودون s ودون ing.','Après can / can’t : verbe à la base, sans to, sans s, sans -ing.','After can / can’t use the base verb: no to, no s, no -ing.'],
 because:['because تعطي السبب، وso تعطي النتيجة.','Because donne la cause, so donne la conséquence.','Because gives the reason; so gives the result.'],
 many:['many مع ما يُعدّ (eggs)، وmuch مع ما لا يُعدّ (sugar, money).','Many avec le dénombrable (eggs), much avec l’indénombrable (sugar, money).','Many with countable nouns (eggs), much with uncountable nouns (sugar, money).'],
 someany:['some في الإثبات، وany في النفي ومعظم الأسئلة.','Some à la forme affirmative, any à la forme négative et dans la plupart des questions.','Some in positive sentences, any in negatives and most questions.'],
 must:['must للإلزام وmustn’t للمنع، ثم الفعل مجردًا دون to.','Must = obligation, mustn’t = interdiction, puis verbe sans to.','Must = obligation, mustn’t = it is forbidden, then the verb without to.'],
 should:['should و shouldn’t للنصيحة، ثم الفعل مجردًا دون to.','Should / shouldn’t pour conseiller, puis verbe sans to.','Should / shouldn’t give advice; then the verb without to.'],
 ought:['ought يتبعها to ثم الفعل مجردًا: ought to save.','Ought est suivi de to + verbe : ought to save.','Ought takes to + base verb: ought to save.'],
 haveto:['have to للواجب، ومع he / she / it نقول has to، وفي الماضي had to، ثم الفعل مجردًا.','Have to (he / she / it has to, passé had to) + verbe à la base.','Have to (he / she / it has to, past had to) + base verb.'],
 imper:['الأمر بالفعل المجرد، والنهي بـ Don’t + الفعل المجرد.','Impératif : verbe à la base ; négatif : Don’t + verbe.','Imperative: base verb; negative: Don’t + base verb.'],
 will:['للتنبؤ أو الرأي عن المستقبل: will + الفعل مجردًا.','Prévision ou opinion sur le futur : will + verbe à la base.','Prediction or opinion about the future: will + base verb.'],
 goingto:['للخطة أو لما نرى علاماته: am / is / are + going to + الفعل مجردًا.','Projet ou signe visible : am / is / are + going to + verbe à la base.','Plan or visible sign: am / is / are + going to + base verb.'],
 past:['مع yesterday / last / in 1928 نستعمل الماضي: ed للمنتظم، ونحفظ الشاذ: go → went.','Avec yesterday / last / in 1928 : prétérit, -ed ou verbe irrégulier (go → went).','With yesterday / last / in 1928 use the past simple: -ed or an irregular form (go → went).'],
 pastneg:['نفي الماضي: didn’t + الفعل مجردًا. الماضي في didn’t وحدها.','Négation au passé : didn’t + verbe à la base.','Past negative: didn’t + base verb. Only didn’t carries the past.'],
 dem:['this / that للمفرد، وthese / those للجمع. القريب: this, these، والبعيد: that, those.','This / that au singulier, these / those au pluriel.','This / that with singular nouns, these / those with plural nouns.'],
 ord:['للترتيب نستعمل first, second, third لا one, two, three.','Pour l’ordre : first, second, third, pas one, two, three.','For order use first, second, third, not one, two, three.'],
 freq:['always / never / often قبل الفعل العادي وبعد be. وللسؤال عن التكرار: How often.','Always / never / often avant le verbe, mais après be. Question : How often.','Always / never / often go before the verb but after be. Question: How often.'],
 used:['عادة قديمة انتهت: used to + الفعل. وبعد did / didn’t نكتب use to.','Habitude passée : used to + verbe. Après did / didn’t : use to.','Past habit: used to + verb. After did / didn’t write use to.'],
 pcont:['فعل كان مستمرًا في الماضي: was / were + فعل مع ing. were مع we / you / they.','Action en cours dans le passé : was / were + -ing.','Action in progress in the past: was / were + verb-ing.'],
 while:['while تربط فعلين في الوقت نفسه وبعدها جملة، أما during فبعدها اسم.','While + phrase (deux actions en même temps) ; during + nom.','While + a clause (two actions at the same time); during + a noun.'],
 rel:['who للأشخاص وwhich للأشياء، وwhom لشخص يقع عليه الفعل.','Who pour les personnes, which pour les choses, whom pour une personne complément.','Who for people, which for things, whom for a person who is the object.'],
 perf:['المضارع التام: have / has + التصريف الثالث للفعل.','Present perfect : have / has + participe passé.','Present perfect: have / has + past participle.'],
 forsince:['for + مدة (five years)، وsince + نقطة بداية (2019).','For + durée (five years), since + point de départ (2019).','For + a length of time (five years), since + a starting point (2019).'],
 comp:['صفة قصيرة: er + than. صفة طويلة: more + الصفة + than. لا نجمع بينهما. والنقص: less.','Adjectif court : -er + than ; long : more … than. Jamais les deux. Infériorité : less.','Short adjective: -er + than; long: more … than. Never both. For the opposite: less.'],
 equal:['للمساواة: as + الصفة كما هي + as.','Égalité : as + adjectif simple + as.','Equality: as + plain adjective + as.'],
 sup:['صفة قصيرة: the + est. صفة طويلة: the most + الصفة.','Superlatif : the + -est (court), the most + adjectif (long).','Superlative: the + -est (short), the most + adjective (long).'],
 so:['so تأتي قبل النتيجة، وbecause قبل السبب.','So introduit la conséquence, because la cause.','So comes before the result, because before the cause.'],
 suffix:['انظر إلى مكان الكلمة: اسم أم صفة؟ ful = مليء، less = دون، ous = صفة، tion = اسم.','Nom ou adjectif ? -ful = plein de, -less = sans, -ous = adjectif, -tion = nom.','Noun or adjective? -ful = full of, -less = without, -ous = adjective, -tion = noun.'],
 prefix:['لكل صفة بادئتها للنفي: impossible, irresponsible, dishonest. احفظها مع الكلمة.','Chaque adjectif a son préfixe : impossible, irresponsible, dishonest.','Each adjective has its own prefix: impossible, irresponsible, dishonest.'],
 likes:['بعد like / enjoy / hate نستعمل الفعل مع ing.','Après like / enjoy / hate : verbe en -ing.','After like / enjoy / hate use verb-ing.'],
 gerund:['بعد حرف الجر (for, of, about) نستعمل الفعل مع ing.','Après une préposition (for, of, about) : verbe en -ing.','After a preposition (for, of, about) use verb-ing.'],
 simil:['like + اسم للتشابه، وunlike + اسم للاختلاف، وwhereas بعدها جملة كاملة.','Like + nom = ressemblance, unlike + nom = différence, whereas + phrase.','Like + noun = similar, unlike + noun = different, whereas + a full clause.'],
 passive:['المبني للمجهول: be في الزمن المناسب + التصريف الثالث. وبعد can / must / should نقول be + التصريف الثالث.','Passif : be au bon temps + participe passé. Après un modal : be + participe passé.','Passive: be in the right tense + past participle. After a modal: be + past participle.'],
 passpast:['المجهول في الماضي: was / were + التصريف الثالث.','Passif au passé : was / were + participe passé.','Past passive: was / were + past participle.'],
 cond0:['حقيقة دائمة: If + حاضر، ثم حاضر.','Vérité générale : If + présent, présent.','Always true: If + present, present.'],
 cond1:['ممكن في المستقبل: If / unless / provided that + حاضر، ثم will + الفعل. لا نضع will بعد If.','Possible : If / unless / provided that + présent, will + verbe. Pas de will après If.','Possible future: If / unless / provided that + present, will + verb. No will after If.'],
 cond2:['خيال في الحاضر: If + ماضٍ بسيط، ثم would + الفعل.','Imaginaire au présent : If + prétérit, would + verbe.','Imaginary now: If + past simple, would + verb.'],
 cond3:['خيال في الماضي: If + had + التصريف الثالث، ثم would have + التصريف الثالث.','Imaginaire au passé : If + had + participe passé, would have + participe passé.','Imaginary past: If + had + past participle, would have + past participle.'],
 wish:['أمنية عن الحاضر: wish + ماضٍ بسيط. وعن الماضي: wish + had + التصريف الثالث.','Wish + prétérit (présent) ; wish + had + participe passé (passé).','Wish + past simple (about now); wish + had + past participle (about the past).'],
 hightime:['بعد It is high time + الفاعل نستعمل الماضي البسيط، والمعنى الآن.','Après It is high time + sujet : prétérit, avec un sens présent.','After It is high time + subject use the past simple; the meaning is now.'],
 reported:['في الكلام المنقول يرجع الزمن خطوة إلى الماضي، والسؤال يصير بترتيب عادي مع if أو أداة السؤال، والأمر: told + شخص + to / not to.','Discours indirect : le temps recule, la question reprend l’ordre normal (if ou mot interrogatif), ordre : told + personne + to / not to.','Reported speech: the tense moves back, questions take normal word order (if or a wh- word), orders: told + person + to / not to.'],
 purpose:['الهدف: to أو in order to أو so as (not) to + الفعل مجردًا، وليس for + الفعل.','But : to / in order to / so as (not) to + verbe, jamais for + verbe.','Purpose: to / in order to / so as (not) to + base verb, never for + verb.'],
 reflex:['إذا كان الفاعل والمفعول الشخص نفسه: myself, himself, herself.','Sujet et objet identiques : myself, himself, herself.','Same person as subject and object: myself, himself, herself.'],
 advm:['لوصف الفعل نستعمل الظرف: clear → clearly، وgood → well.','Pour décrire le verbe : adverbe, clear → clearly, good → well.','To describe a verb use an adverb: clear → clearly, good → well.'],
 result:['النتيجة: as a result / so + جملة. السبب: because + جملة، وbecause of / owing to + اسم.','Conséquence : as a result / so + phrase. Cause : because + phrase, because of / owing to + nom.','Result: as a result / so + clause. Cause: because + clause, because of / owing to + noun.'],
 although:['although + جملة، أما despite / in spite of فبعدها اسم.','Although + phrase ; despite / in spite of + nom.','Although + clause; despite / in spite of + noun.'],
 sosuch:['so + صفة + that، وsuch (a) + صفة + اسم + that.','So + adjectif + that ; such (a) + adjectif + nom + that.','So + adjective + that; such (a) + adjective + noun + that.'],
 modal:['بعد may / might / should / will يأتي الفعل مجردًا، ولا نجمع فعلين من هذا النوع.','Après may / might / should / will : verbe à la base, et jamais deux modaux ensemble.','After may / might / should / will use the base verb, and never two modals together.'],
 modalp:['should have + التصريف الثالث: كان يجب أن يحدث ولم يحدث.','Should have + participe passé : c’était conseillé mais cela n’a pas été fait.','Should have + past participle: it was the right thing but it did not happen.'],
 able:['للقدرة في المستقبل: will be able to، لأن will و can لا يجتمعان.','Capacité future : will be able to, jamais will can.','Future ability: will be able to, never will can.'],
 pperf:['فعل حدث قبل فعل آخر في الماضي: had + التصريف الثالث.','Action avant une autre dans le passé : had + participe passé.','An action before another past action: had + past participle.'],
 advice:['had better + الفعل مجردًا دون to.','Had better + verbe à la base, sans to.','Had better + base verb, without to.']
};
window.MD_DAILY = {
'1am':`
c|be|My name ___ Lina.|is|are|am
c|be|Lina and Yanis ___ my friends.|are|is|am
c|age|I ___ twelve years old.|am|have|has
c|have|My brother ___ two cats.|has|have|is
c|s3|My father ___ in a hospital.|works|work|working
c|neg|She ___ like fish.|doesn't|don't|isn't
c|qdo|___ you live in Oran?|Do|Does|Are
c|qdo|___ your sister play tennis?|Does|Do|Is
c|poss|This is Karim. ___ school is big.|His|Her|He
c|poss|My mother is a nurse. ___ name is Salima.|Her|His|She
c|art|He eats ___ apple every day.|an|a|two
c|art|My uncle is ___ engineer.|an|a|some
c|prept|I get up ___ seven o'clock.|at|on|in
c|prept|We have English ___ Monday.|on|at|in
c|prept|I do my homework ___ the evening.|in|at|on
c|prepp|The book is ___ the table.|on|to|of
c|cont|Look! The children ___ football now.|are playing|play|plays
c|wh|___ do you live? In Setif.|Where|What|Who
c|wh|___ is your best friend? Yacine.|Who|Where|When
c|plur|There are three ___ in my bag.|books|book|bookes
c|cap|Lina is from Algeria. She is ___.|Algerian|Algeria|algeria
o|be|My friend is from Algeria.
o|s3|My mother cooks every evening.//Every evening my mother cooks.
o|poss|Her brother is a doctor.
o|qdo|Do you like English?
o|neg|I don't play football.
o|wh|What time do you get up?
o|cont|She is reading a story.
o|have|I have two little sisters.
P|My new friend
be|Hello! My name {are>is|am} Yacine.
age|I {have>am|is} eleven years old.
s3|My father {work>works|working} in a bank.
have|My sister {have>has|is} a small cat.
poss|My mother is a teacher and {his>her|she} school is near our house.
P|My day
s3|My brother {get>gets|getting} up at six o'clock.
prept|I go to school {in>at|on} eight o'clock.
neg|I {doesn't>don't|isn't} like milk.
prept|We have sport {at>on|in} Tuesday.
art|In the evening, I eat {a>an|two} orange and I sleep.
P|My school
adj|I like my school. It is a {school big>big school|bigs school}.
plur|There are twenty {classroom>classrooms|classroomes} in it.
cont|Today, we are {learn>learning|learns} new words.
cap|My English teacher is {algerian>Algerian|Algeria}.
qdo|My friend asks me: {Does>Do|Are} you like this school?
`,
'2am':`
c|can|My little brother can ___ very fast.|run|runs|running
c|can|I can't ___ this bag. It is too heavy.|carry|to carry|carries
c|poss2|This pen is not yours. It is ___.|mine|my|me
c|because|She stays at home ___ she is ill.|because|so|but
c|many|How ___ sugar do you want?|much|many|any
c|many|How ___ eggs are there in the fridge?|many|much|some
c|someany|There isn't ___ milk in the bottle.|any|some|many
c|someany|I need ___ tomatoes for the salad.|some|any|much
c|must|You must ___ your hands before lunch.|wash|to wash|washing
c|should|You look tired. You should ___ early.|sleep|to sleep|slept
c|should|You ___ eat too many sweets. They are bad for your teeth.|shouldn't|should|must
c|haveto|My sister ___ take her medicine every morning.|has to|have to|having to
c|imper|___ your bike on this road! It is dangerous.|Don't ride|Not ride|Doesn't ride
c|will|I think it ___ tomorrow.|will rain|rained|will rains
c|goingto|Next summer, we ___ visit Tlemcen.|are going to|going to|is going to
c|past|Last week, we ___ to Ghardaia.|went|go|gone
c|past|My uncle ___ us a postcard yesterday.|sent|send|sended
c|pastneg|I ___ see the match last night.|didn't|don't|wasn't
c|dem|Look at ___ shoes over there!|those|that|this
c|ord|Turn left at the ___ street.|second|two|twice
o|can|My cousin can swim very well.
o|many|How much does this shirt cost?
o|must|You must cross the road carefully.//You must carefully cross the road.
o|past|We visited the museum last Friday.//Last Friday we visited the museum.
o|should|You should eat more vegetables.
o|goingto|We are going to visit Oran.
o|imper|Don't drink cold water.
o|dem|These shoes are very expensive.
P|At the market
many|How {many>much|any} money do you have?
dem|I like {this>these|that} oranges. They are fresh.
someany|We don't need {some>any|much} eggs today.
can|My mother can {to make>make|making} a great salad.
adj|She always buys {apples red>red apples|reds apples}.
P|Stay healthy
should|You should {to drink>drink|drinking} a lot of water.
must|We must {brushing>brush|to brush} our teeth every day.
haveto|My brother {have to>has to|having to} stop eating fast food.
many|He eats too {much>many|any} sweets.
imper|{Not forget>Don't forget|Doesn't forget} your breakfast!
P|My last holiday
past|Last summer, my family {go>went|gone} to Bejaia.
past|One evening, we {eated>ate|eat} fish near the sea.
pastneg|I {don't>didn't|wasn't} swim on the first day because the water was cold.
past|My father {taked>took|taken} many photos.
goingto|Next year, we are going {to visited>to visit|visiting} Annaba.
`,
'3am':`
c|freq|Karim ___ his homework before dinner.|always does|does always|always do
c|freq|How ___ do you play chess? Twice a week.|often|many|much
c|can|Omar ___ speak three languages. He is talented.|can|cans|can to
c|used|My grandfather ___ ride a horse when he was young.|used to|use to|is used
c|used|Did people ___ travel by camel?|use to|used to|using to
c|past|Alexander Fleming ___ penicillin in 1928.|discovered|discovers|has discovered
c|past|Who ___ the telephone?|invented|did invented|invent
c|pcont|I ___ when the phone rang.|was sleeping|were sleeping|am sleeping
c|pcont|They ___ football while I was studying.|were playing|was playing|are playing
c|while|My sister was reading ___ I was drawing.|while|because of|during
c|rel|Edison is the man ___ invented many machines.|who|which|whose
c|rel|This is the machine ___ changed our life.|which|who|where
c|must|You ___ throw rubbish in the forest. It is forbidden.|mustn't|must|mustn't to
c|perf|We ___ ten trees this year.|have planted|has planted|have plant
c|forsince|She has lived here ___ 2019.|since|for|during
c|forsince|They have worked in this zoo ___ five years.|for|since|while
c|comp|A lion is ___ than a cat.|bigger|more big|big
c|comp|Plastic is ___ for the sea than paper.|more dangerous|dangerouser|most dangerous
c|so|There is a lot of smoke in the city, ___ people cough.|so|because|while
c|suffix|My friend helps everybody. He is very ___.|helpful|helpless|help
o|used|My grandmother used to make bread.
o|pcont|What were you doing at six?
o|perf|We have cleaned the beach.
o|comp|Trains are faster than buses.//Buses are faster than trains.
o|rel|This is the boy who won.
o|must|We must protect wild animals.
o|freq|She is always kind to animals.
o|forsince|How long have you lived here?
P|My grandmother's childhood
used|My grandmother {use to>used to|is used to} live in a small village.
past|She {walks>walked|walking} to school in the 1960s.
pastneg|Her family didn't {had>have|has} a television.
comp|Food was {more cheap>cheaper|cheapest} than today.
past|Her brothers {goed>went|gone} fishing in summer.
P|A great invention
past|Johannes Gutenberg {invents>invented|has invented} a printing press in the 15th century.
rel|He was a man {which>who|where} loved books.
pcont|While he {were working>was working|is working}, he tried many ideas.
past|His first books {was>were|are} beautiful.
comp|Printed books were {more cheap>cheaper|cheapest} than handwritten books.
P|Save our beach
perf|People {has thrown>have thrown|have throw} a lot of plastic on our beach.
forsince|The water has been dirty {since>for|while} three months.
must|We mustn't {to leave>leave|leaving} our rubbish on the sand.
comp|A clean beach is {beautifuler>more beautiful|most beautiful} than a dirty one.
should|We should {cleaning>clean|to clean} it together next weekend.
`,
'bem':`
c|@bem-past-simple|The revolution started ___ 1st November 1954.|on|in|at
c|@bem-past-simple|___ you see the Casbah last year?|Did|Do|Were
c|@bem-passive|The Colosseum ___ by the Romans.|was built|built|were built
c|@bem-passive|The Statue of Liberty ___ to the USA by France.|was given|gave|were given
c|@bem-past-continuous|I was sleeping ___ the phone rang.|when|while|because
c|@bem-past-continuous|While dad ___ , a cat crossed the road.|was driving|drove|were driving
c|@bem-present-perfect|___ you ever climbed a mountain?|Have|Did|Has
c|@bem-present-perfect|Look! The bus ___ arrived.|has just|just|have just
c|@bem-imperative|___ late to school!|Don't be|Not be|You don't be
c|@bem-imperative|___ plant trees in our street.|Let's|Let's to|We let
c|@bem-modals|You ___ use your phone in the exam room.|mustn't|don't have to|should
c|@bem-modals|Pupils ___ bring food; the canteen is open.|don't have to|mustn't|must
c|@bem-first-conditional|If you ___ the rest home, the old people will feel less lonely.|visit|will visit|visited
c|@bem-first-conditional|We ___ money if we organise a charity fair.|will raise|raise|raised
c|@bem-likes-ving|He finished ___ the beach at 6 p.m.|cleaning|clean|to clean
c|@bem-likes-ving|I prefer reading ___ watching TV.|to|than|that
c|@bem-phrasal-verbs|The plane ___ at noon.|took off|put on|gave up
c|@bem-phrasal-verbs|I'm ___ my keys. Have you seen them?|looking for|looking after|getting up
c|@bem-sequencers|First, we visited Djemila. ___, we took the road to Constantine.|Then|Finally|First
c|@bem-cause-effect|He didn't visit Petra ___ he had no visa.|because|so|therefore
c|@bem-cause-effect|The road was closed. ___, we took another way.|Therefore|Because|Since
c|@bem-comparatives|Oran is not as ___ Algiers.|big as|bigger as|big than
c|@bem-comparatives|Ahmed Bey Palace is ___ many European palaces.|more beautiful than|beautifuller than|as beautiful than
c|@bem-superlative|Who is ___ patient person in your family?|the most|more|most
c|@bem-superlative|It was ___ experience of my life.|the worst|the baddest|worse
c|@bem-similarities|___ my cousin, I love sports. (similar)|Like|Unlike|Whereas
c|@bem-similarities|I am calm ___ my brother is nervous.|whereas|like|unlike
c|@bem-arguments|___, I think that every pupil should join a club.|In my opinion|However|Although
c|@bem-arguments|Some teenagers say they have no time. ___, everybody can give one hour a week.|However|Firstly|Because
c|@bem-qualifiers|The Roman ruins of Djemila are ___ stunning.|really|a little|quite a bit
c|@bem-qualifiers|I was ___ tired, so I went to bed early.|extremely|absolutely|a fairly
c|@bem-prefixes-suffixes|mature ≠ ___|immature|unmature|dismature
c|passive|The Casbah of Algiers ___ by many tourists every year.|is visited|visits|visited
c|passpast|The monument ___ in 1982.|was built|built|is built
c|perf|I ___ to Timgad twice.|have been|have be|am been
c|cond1|If we plant trees, the air ___ cleaner.|will be|would be|was
c|sup|Ahaggar is one of ___ parks in Algeria.|the largest|larger|the most large
c|likes|She enjoys ___ the volunteers.|helping|help|to help
c|simil|He is calm, ___ his brother, who is noisy.|unlike|whereas|like
c|prefix|It is ___ to throw rubbish in the street.|irresponsible|unresponsible|disresponsible
c|pcont|While they ___ the beach, it started to rain.|were cleaning|was cleaning|are cleaning
c|cond1|You will pass your exam if you ___ hard.|work|will work|worked
c|equal|Algiers is not as ___ as the desert.|hot|hotter|hottest
c|perf|Have you ever ___ a cleaning campaign?|joined|join|joining
o|passpast|The bridge was built in 1912.//In 1912 the bridge was built.
o|cond1|We will win if we work together.//If we work together we will win.
o|perf|Have you ever visited Timgad?
o|sup|She is the kindest girl in class.
o|likes|I enjoy reading historical stories.
o|passpast|The letter was written by hand.
o|equal|My sister is as brave as me.
o|should|We should respect old people.
P|Timgad, a famous place
passpast|Timgad {built>was built|was build} by the Romans around the year 100.
passive|Today, it {visits>is visited|is visit} by many tourists.
sup|It is one of the {famousest>most famous|more famous} Roman cities in Algeria.
perf|I {have visit>have visited|has visited} it twice.
cond1|If you go there, you {would love>will love|loved} it.
P|My best quality
s3|My best friend {say>says|saying} that I am generous.
likes|I enjoy {help>helping|helped} my neighbours.
comp|I am more patient {that>than|as} my brother.
prefix|I never tell lies because I hate {unhonest>dishonest|inhonest} people.
perf|I have {learn>learned|learning} a lot from my grandfather.
P|Good citizens
cond1|If everybody {will help>helps|helped}, our town will be clean.
should|We should {respects>respect|to respect} the rules.
pcont|Last Saturday, while we {was painting>were painting|are painting} the school wall, the neighbours brought us water.
passpast|Fifty trees {was planted>were planted|were plant} that day.
imper|So, {doesn't wait>don't wait|not wait}: join us!
`,
'1as':`
c|imper|First, ___ the computer.|switch on|switches on|switching on
c|purpose|She went to the library ___ borrow a dictionary.|to|for|so
c|purpose|He saved his file ___ lose his work.|so as not to|for not|so that not
c|reflex|I taught ___ how to use this program.|myself|me|mine
c|comp|An e-mail is ___ expensive than a phone call.|less|least|fewer
c|haveto|When I was ten, I ___ walk to school because there was no bus.|had to|must|have to
c|reported|She said that she ___ busy.|was|am|be
c|reported|He asked me where I ___.|lived|did live|living
c|reported|The doctor told me ___ smoking.|to stop|stop|stopping
c|advm|She speaks English very ___.|well|good|goodly
c|advm|He drives ___. He has a lot of accidents.|carelessly|careless|carefully
c|suffix|This road is full of danger. It is ___.|dangerous|dangerful|dangerless
c|cond0|If you heat ice, it ___.|melts|melted|melting
c|cond1|If we recycle paper, we ___ trees.|will save|would save|saved
c|cond2|If I ___ rich, I would build a hospital.|were|am|will be
c|result|It rained heavily. ___, the streets were flooded.|As a result|However|Because
c|although|___ he was tired, he finished the work.|Although|However|Despite
c|sosuch|The phone is ___ small that I can put it in my pocket.|so|such|too
c|rel|The scientist ___ I met works in Oran.|whom|which|whose
c|pcont|While I ___ home, I saw an accident.|was walking|were walking|am walking
c|prefix|You can't do it. It is ___.|impossible|unpossible|inpossible
o|cond2|If I had time I would help you.//I would help you if I had time.
o|reported|She told me to be quiet.
o|sosuch|It was so cold that we stayed inside.
o|purpose|He studies hard to pass his exams.//To pass his exams he studies hard.
o|reflex|She introduced herself to the class.
o|comp|This laptop is less expensive than mine.//Mine is less expensive than this laptop.
o|rel|The man who called is my uncle.//My uncle is the man who called.
o|result|He was late because of the traffic.//Because of the traffic he was late.
P|An e-mail to a pen friend
cont|I am {write>writing|writes} to tell you about my school.
comp|My new school is {more big>bigger|biggest} than the old one.
haveto|Every day, I have {get>to get|getting} up at six.
advm|My English teacher explains everything {clear>clearly|clearness}.
purpose|I use the Internet {for learn>to learn|to learning} new words.
P|Our planet
s3|Every year, this factory {produce>produces|producing} tons of waste.
cond1|If we do nothing, the climate {would get>will get|got} hotter.
result|Many forests were burnt; {however>as a result|because}, animals lost their homes.
suffix|Pollution is {harmless>harmful|harm} to our health.
cond2|If I were the mayor, I {will plant>would plant|planted} trees in every street.
P|The day I met a scientist
pcont|I {were waiting>was waiting|am waiting} for the bus when I saw her.
rel|She was the woman {which>who|whose} won a prize last year.
reported|I asked her what {was her job>her job was|her job were}.
although|{Despite>Although|However} she was in a hurry, she answered me.
sosuch|She was {such>so|very} kind that I wrote her a letter.
`,
'2as':`
c|used|People ___ write letters; now they send messages.|used to|are used to|use to
c|goingto|Look at those clouds! It ___ rain.|is going to|goes to|going to
c|modal|Take an umbrella. It ___ rain later.|may|may to|mays
c|able|One day, we ___ travel to Mars.|will be able to|will can|can to
c|passive|Paper ___ from wood.|is made|makes|is making
c|passive|New dams ___ soon.|will be built|will build|will be build
c|passive|Water should not ___.|be wasted|wasted|be waste
c|passpast|The treaty ___ last week.|was signed|signed|is signed
c|cond1|Unless we save water, we ___ enough of it.|won't have|wouldn't had|had
c|cond2|If people shared more, there ___ less hunger.|would be|will be|is
c|cond3|If they had built a wall, the water ___ the village.|would not have destroyed|will not destroy|does not destroy
c|wish|I wish I ___ the answer now.|knew|know|have known
c|reported|The reporter said that the storm ___ ten houses.|had destroyed|destroying|has destroy
c|reported|"Are you hurt?" He asked me ___ I was hurt.|if|that|what
c|rel|A seismologist is a person ___ studies earthquakes.|who|which|whose
c|pperf|When the rescuers arrived, the fire ___ already started.|had|has|was
c|reported|She advised us ___ the building.|to leave|leave|left
c|gerund|Thank you for ___ money to the charity.|giving|give|to give
c|suffix|The ___ of the river is a serious problem.|pollution|pollute|polluted
c|result|The factory closed ___ the crisis.|because of|because|so
o|able|We will be able to live longer.
o|passive|Waste can be recycled easily.//Waste can easily be recycled.//Waste can be easily recycled.
o|cond3|If you had listened you would have understood.//You would have understood if you had listened.
o|reported|She asked me where I lived.
o|wish|I wish I could speak Chinese.
o|passpast|The wounded were taken to hospital.
o|rel|This is the charity that helps orphans.
o|pperf|The train had left before we arrived.//Before we arrived the train had left.//We arrived before the train had left.
P|Yesterday and tomorrow
used|My grandparents {didn't used to>didn't use to|don't used to} watch television.
past|Long ago, they {spended>spent|spend} their evenings telling stories.
cont|Nowadays, we are {spend>spending|spent} hours on our phones.
able|In 2050, we {will can>will be able to|will able to} talk to our houses.
modal|Robots may {does>do|doing} our homework!
P|Water is life
passive|In many homes, a lot of water {is waste>is wasted|wastes} every day.
cond1|If we {will not change>do not change|not change} our habits, we will run out of water.
passive|Sea water can {be treat>be treated|treated}.
comp|Tap water is {more cheap>cheaper|cheapest} than bottled water.
ought|We ought {save>to save|saving} every drop.
P|The earthquake
pcont|We {was having>were having|are having} dinner when the ground shook.
past|Everybody {runned>ran|running} outside.
reported|A neighbour told us {don't go>not to go|no go} back inside.
pperf|When we came back, the old wall {has fallen>had fallen|had fell}.
cond3|If the house had been weak, it {will collapse>would have collapsed|would collapsed}.
`,
'bac':`
c|@present-simple|Children ___ sweet adverts on TV.|love|loves|is loving
c|@present-simple|___ your mother cook every day?|Does|Do|Is
c|@past-simple-past-perfect|By the time the Spanish arrived, the Mayan cities ___ empty.|had become|become|have become
c|@past-simple-past-perfect|The Greeks ___ the Olympic Games.|started|had start|starts
c|@passive|The suspect ___ by the judge right now.|is being questioned|is questioned|questions
c|@passive|Taxes ___ by every citizen.|are paid|is paid|are paying
c|@reported-speech|"I can help you." → She said that she ___ help me.|could|can|will
c|@reported-speech|"Where do you live?" → He asked me where ___.|I lived|did I live|do I live
c|@conditional-1-2|If it rains tomorrow, we ___ at home.|will stay|would stay|stayed
c|@conditional-1-2|If I ___ you, I would revise more.|were|am|will be
c|@wish-high-time|It's about time you ___ to bed.|went|go|will go
c|@wish-high-time|I wish I ___ taller.|were|am|will be
c|@advice|Students ___ revise every day.|should|should to|ought
c|@advice|___, I would accept the job.|If I were you|If I was you|If I am you
c|@obligation|Yesterday I ___ stay at home.|had to|must|have to
c|@obligation|Doctors ___ respect patients' secrets.|must|mustn't|don't have to
c|@gerund|We finished ___ the project.|writing|write|to writing
c|@gerund|Thank you for ___ me.|helping|help|to help
c|@rather-prefer|I'd rather ___ a letter than call him.|write|to write|writing
c|@rather-prefer|We'd prefer ___ at home.|to stay|stay|than stay
c|@condition|___ prices stay low, people will keep buying.|As long as|Unless|Although
c|@condition|Provided that he ___ the truth, they will forgive him.|tells|will tell|told
c|@unless|Unless he ___ the truth, nobody will trust him.|tells|will tell|doesn't tell
c|@unless|You can't enter the exam room ___ you have your ID card.|unless|if|when
c|@cause|The road was closed ___ the heavy snow.|due to|because|since
c|@cause|___ he was tired, he went to bed early.|As|Owing to|Because of
c|@result|It rained heavily; ___, the match was cancelled.|therefore|because|since
c|@result|He didn't revise, ___ he failed the test.|so|due to|as
c|@so-such-that|The product was ___ cheap that everybody bought it.|so|such|such a
c|@so-such-that|It was ___ terrible weather that we stayed in.|such|so|such a
c|@concession|___ her illness, she passed the Bac.|Despite|Although|However
c|@concession|Mars is cold. ___, scientists want to live there.|However|Although|Despite
c|@similarities-differences|___ the Sun, the Moon doesn't produce light.|Unlike|Like|Whereas
c|@similarities-differences|Some schools are public, ___ others are private.|while|unlike|like
c|wish|I wish the company ___ its workers fairly last year.|had treated|treats|has treated
c|hightime|It's high time the government ___ against corruption.|acted|acts|will act
c|although|___ the risks, he denounced the fraud.|Despite|Although|However
c|cond1|He will be released ___ he returns the money.|provided that|despite|because of
c|passive|The suspects ___ at the moment.|are being questioned|are questioning|have questioned
c|reported|He asked me whether I ___ the label.|had checked|have check|did checked
c|sosuch|It was ___ a big scandal that the minister resigned.|such|so|too
c|cond3|If the firm had paid its taxes, it ___ fined.|would not have been|will not be|had not been
c|advice|You'd better ___ the ingredients before buying.|check|to check|checking
c|suffix|Counterfeiting is a ___ to consumers' health.|threat|threaten|threatening
c|result|He lost his job ___ his dishonesty.|owing to|so|therefore
c|comp|Mars is ___ than Jupiter.|smaller|more small|smallest
o|wish|I wish people respected the law.
o|hightime|It is high time we stopped bribery.
o|passive|Corruption must be fought by everyone.
o|cond3|He would have succeeded if he had tried.//If he had tried he would have succeeded.
o|reported|She asked him why he had lied.
o|although|He refused the bribe despite his poverty.//Despite his poverty he refused the bribe.
o|sosuch|The evidence was so clear that he confessed.
o|advice|You had better read the label.
P|An honest company
passive|Every year, a lot of money {is losing>is lost|is lose} because of corruption.
wish|Many citizens wish their leaders {are>were|be} more honest.
hightime|It is high time we {act>acted|will act} together.
although|{Although>Despite|However} the new laws, some officials still take bribes.
cond1|Companies will be trusted provided that they {respected>respect|will respect} the rules.
P|Safe products
advice|Consumers had better {to read>read|reading} labels carefully.
passive|Some toys have {banned>been banned|be banned} because they were dangerous.
sosuch|The advert was {such>so|too} attractive that children wanted the product.
cond2|If adverts were honest, parents {will not complain>would not complain|do not complain}.
reported|The expert told parents {don't buy>not to buy|not buying} fake products.
P|A journey into space
comp|Jupiter is much {more bigger>bigger|biggest} than the Earth.
cond2|If there were no Sun, life {will be>would be|is} impossible on Earth.
s3|The Moon {turn>turns|turning} around our planet.
pperf|By 1970, men had already {walk>walked|walking} on the Moon.
result|{Because>Because of|So} its distance from the Sun, Neptune is very cold.
`
};
