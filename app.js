const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const categories=[
 {id:'general',name:'معلومات عامة',icon:'✧',desc:'معلومات من كل اتجاه'},
 {id:'science',name:'علوم واكتشافات',icon:'⚗',desc:'اسأل واكتشف'},
 {id:'history',name:'تاريخ وحضارات',icon:'⌛',desc:'رحلة عبر الزمن'},
 {id:'geo',name:'جغرافيا وعواصم',icon:'◎',desc:'اعرف العالم'},
 {id:'sports',name:'رياضة',icon:'⚽',desc:'منافسة وحماس'},
 {id:'islamic',name:'ثقافة إسلامية',icon:'☾',desc:'معرفة تثري فكرك'},
 {id:'puzzle',name:'ألغاز وذكاء',icon:'♧',desc:'فكر خارج الصندوق'}
];
const questions=[
['general','ما أكبر كوكب في المجموعة الشمسية؟',['الأرض','المشتري','زحل','المريخ'],1,'المشتري هو الأكبر حجمًا بين كواكب المجموعة الشمسية.'],
['general','كم عدد ألوان قوس قزح التقليدية؟',['خمسة','ستة','سبعة','ثمانية'],2,'تُقسم ألوان الطيف المرئي تقليديًا إلى سبعة ألوان.'],
['general','ما اللغة الأكثر تحدثًا من حيث عدد الناطقين الأصليين؟',['الإنجليزية','الإسبانية','العربية','الصينية المندرينية'],3,'الصينية المندرينية تتصدر من حيث عدد الناطقين الأصليين.'],
['general','ما الحيوان المعروف بسفينة الصحراء؟',['الحصان','الجمل','الفيل','الغزال'],1,'الجمل متكيف مع ظروف الصحراء القاسية.'],
['science','ما الغاز الذي تمتصه النباتات في عملية البناء الضوئي؟',['الأكسجين','النيتروجين','ثاني أكسيد الكربون','الهيدروجين'],2,'تمتص النباتات ثاني أكسيد الكربون وتستخدم ضوء الشمس لصنع الغذاء.'],
['science','ما وحدة قياس شدة التيار الكهربائي؟',['الفولت','الأمبير','الأوم','الواط'],1,'الأمبير هو وحدة قياس شدة التيار الكهربائي.'],
['science','أي جزء من الخلية يحتوي غالبًا على المادة الوراثية؟',['النواة','الغشاء','السيتوبلازم','الجدار'],0,'تحتوي نواة الخلية حقيقية النواة على معظم مادتها الوراثية.'],
['science','ما أقرب نجم إلى الأرض؟',['الشعرى اليمانية','الشمس','سهيل','النسر الواقع'],1,'الشمس هي أقرب نجم إلى كوكب الأرض.'],
['history','في أي قارة نشأت الحضارة المصرية القديمة؟',['آسيا','أوروبا','أفريقيا','أمريكا'],2,'نشأت الحضارة المصرية القديمة على ضفاف نهر النيل في أفريقيا.'],
['history','من القائد الذي ارتبط اسمه بفتح القسطنطينية عام 1453؟',['صلاح الدين الأيوبي','محمد الفاتح','سليمان القانوني','طارق بن زياد'],1,'فتح السلطان محمد الثاني، المعروف بمحمد الفاتح، القسطنطينية عام 1453.'],
['history','ما الكتابة التي اشتهر بها المصريون القدماء؟',['المسمارية','الهيروغليفية','اللاتينية','الفينيقية'],1,'الهيروغليفية من أشهر أنظمة الكتابة في مصر القديمة.'],
['history','أين قامت حضارة بلاد الرافدين؟',['بين دجلة والفرات','حول نهر النيل','في وادي السند','في شبه الجزيرة الإيبيرية'],0,'قامت حضارات بلاد الرافدين في المنطقة الواقعة بين نهري دجلة والفرات.'],
['geo','ما عاصمة اليابان؟',['كيوتو','أوساكا','طوكيو','ناغويا'],2,'طوكيو هي عاصمة اليابان.'],
['geo','ما أكبر محيط على سطح الأرض؟',['الأطلسي','الهندي','المتجمد الشمالي','الهادئ'],3,'المحيط الهادئ هو الأكبر مساحة.'],
['geo','في أي دولة تقع مدينة إسطنبول؟',['اليونان','تركيا','بلغاريا','أذربيجان'],1,'تقع إسطنبول في تركيا وتمتد على قارتي آسيا وأوروبا.'],
['geo','ما النهر الذي يمر بمدينة القاهرة؟',['الفرات','الأمازون','النيل','الدانوب'],2,'يمر نهر النيل بالقاهرة.'],
['sports','كم لاعبًا يشارك من كل فريق داخل ملعب كرة القدم؟',['9','10','11','12'],2,'يتكون كل فريق من 11 لاعبًا داخل الملعب.'],
['sports','في أي رياضة تُستخدم كرة صفراء صغيرة ومضرب؟',['التنس','كرة اليد','الرجبي','الهوكي'],0,'كرة التنس ومضربها من الأدوات الأساسية للعبة.'],
['sports','كم حلقة في الشعار الأولمبي؟',['أربع','خمس','ست','سبع'],1,'يتكون الشعار الأولمبي من خمس حلقات متداخلة.'],
['sports','ما الدولة التي استضافت كأس العالم لكرة القدم 2022؟',['البرازيل','روسيا','قطر','ألمانيا'],2,'استضافت قطر بطولة كأس العالم 2022.'],
['islamic','كم عدد أركان الإسلام؟',['أربعة','خمسة','ستة','سبعة'],1,'أركان الإسلام خمسة.'],
['islamic','ما الشهر الذي يصوم فيه المسلمون؟',['محرم','شعبان','رمضان','شوال'],2,'فرض صيام شهر رمضان على المسلمين.'],
['islamic','ما أطول سورة في القرآن الكريم؟',['آل عمران','النساء','البقرة','المائدة'],2,'سورة البقرة هي أطول سور القرآن الكريم.'],
['islamic','ما اسم الغار الذي نزل فيه الوحي أول مرة؟',['ثور','حراء','أحد','النور'],1,'نزل الوحي على النبي ﷺ في غار حراء.'],
['puzzle','شيء كلما أخذت منه كبر، فما هو؟',['البحر','الحفرة','العمر','الظل'],1,'الحفرة تكبر كلما أخذت منها ترابًا.'],
['puzzle','له أسنان ولا يعض، ما هو؟',['المشط','الكلب','المنشار','المفتاح'],0,'المشط له أسنان لكنه لا يعض.'],
['puzzle','ما الشيء الذي يكتب ولا يقرأ؟',['الكتاب','القلم','الورق','المداد'],1,'القلم يكتب لكنه لا يقرأ.'],
['puzzle','إذا كان اليوم هو الاثنين، فما اليوم بعد 10 أيام؟',['الأربعاء','الخميس','الجمعة','السبت'],1,'بعد أسبوع نصل إلى الاثنين، وبعد ثلاثة أيام إضافية نصل إلى الخميس.'],
['general','كم ضلعًا للمثلث؟',['اثنان','ثلاثة','أربعة','خمسة'],1,'للمثلث ثلاثة أضلاع وثلاث زوايا.'],
['science','ما المعدن السائل في درجة حرارة الغرفة؟',['الحديد','النحاس','الزئبق','الألومنيوم'],2,'الزئبق معدن يكون سائلًا في درجة حرارة الغرفة المعتادة.'],
['geo','ما عاصمة المغرب؟',['الدار البيضاء','مراكش','الرباط','فاس'],2,'الرباط هي العاصمة السياسية للمغرب.'],
['history','من بنى مدينة بغداد وجعلها عاصمة للدولة العباسية؟',['هارون الرشيد','أبو جعفر المنصور','المأمون','المعتصم'],1,'أسس الخليفة أبو جعفر المنصور مدينة بغداد واتخذها عاصمة.'],
['sports','كم عدد لاعبي فريق كرة السلة داخل الملعب؟',['خمسة','ستة','سبعة','ثمانية'],0,'يلعب خمسة لاعبين من كل فريق داخل الملعب.'],
['islamic','ما القبلة التي يتجه إليها المسلمون في الصلاة؟',['المسجد النبوي','المسجد الأقصى','الكعبة','غار حراء'],2,'يتجه المسلمون إلى الكعبة المشرفة في صلاتهم.'],
['puzzle','ما العدد التالي: 2، 4، 8، 16، ؟',['18','24','30','32'],3,'كل عدد يساوي ضعف العدد السابق؛ التالي 32.']
];
const modes=[
 {id:'quick',title:'اختبار سريع',desc:'جولة خفيفة من 5 أسئلة لقياس سرعة بديهتك.',icon:'⚡',count:5,seconds:20,category:'all',tag:'الأكثر شعبية'},
 {id:'daily',title:'تحدي اليوم',desc:'10 أسئلة متنوعة في جولة واحدة متكاملة.',icon:'☼',count:10,seconds:20,category:'all',tag:'يومي'},
 {id:'general',title:'معلومات عامة',desc:'أسئلة متنوعة توسّع حصيلتك المعرفية.',icon:'✧',count:7,seconds:20,category:'general',tag:'متنوع'},
 {id:'science',title:'عالم العلوم',desc:'اختبر فهمك للعلوم والاكتشافات.',icon:'⚗',count:7,seconds:20,category:'science',tag:'اكتشاف'},
 {id:'history',title:'رحلة التاريخ',desc:'محطات وشخصيات صنعت التاريخ.',icon:'⌛',count:7,seconds:20,category:'history',tag:'ثقافة'},
 {id:'geo',title:'حول العالم',desc:'عواصم وبلدان ومعالم جغرافية.',icon:'◎',count:7,seconds:20,category:'geo',tag:'جغرافيا'},
 {id:'sports',title:'تحدي الرياضة',desc:'معلومات رياضية من ألعاب مختلفة.',icon:'⚽',count:7,seconds:20,category:'sports',tag:'حماس'},
 {id:'islamic',title:'ثقافة إسلامية',desc:'أسئلة معرفية في الثقافة الإسلامية.',icon:'☾',count:7,seconds:20,category:'islamic',tag:'معرفة'},
 {id:'puzzle',title:'ألغاز وذكاء',desc:'شغّل تفكيرك وحل الألغاز.',icon:'♧',count:7,seconds:25,category:'puzzle',tag:'ذكاء'},
 {id:'marathon',title:'ماراثون المعرفة',desc:'10 أسئلة متتابعة مع وقت محسوب.',icon:'🏆',count:10,seconds:15,category:'all',tag:'تحدي خاص'}
];
const defaultState={name:'ضيف نبراس',xp:0,played:0,correct:0,total:0,rooms:[],history:[]};
let state={...defaultState,...JSON.parse(localStorage.getItem('nebras_state')||'{}')};
let quiz=null,timerId=null,filter='all',currentMode=null;
function save(){localStorage.setItem('nebras_state',JSON.stringify(state));updateStats()}
function level(){return Math.floor(state.xp/100)+1}
function updateStats(){ $('#pointsStat').textContent=state.xp;$('#levelStat').textContent=level();$('#playedStat').textContent=state.played;$('#accuracyStat').textContent=state.total?Math.round(state.correct/state.total*100):'—';$('#navName').textContent=state.name;$('#profileName').textContent=state.name;$('.level-mini').textContent='Lv.'+level();$('#profileLevel').textContent=`المستوى ${level()} • ${level()===1?'مستكشف':level()<5?'باحث':'خبير'}`;let progress=state.xp%100;$('#xpBar').style.width=progress+'%';$('#xpText').textContent=`${progress} / 100 XP للمستوى التالي}`}
function showPage(name){$$('.page').forEach(p=>p.classList.toggle('active',p.id==='page-'+name));$$('.nav-link').forEach(b=>b.classList.toggle('active',b.dataset.page===name));window.scrollTo({top:0,behavior:'smooth'});if(name==='leaderboard')renderLeaderboard();if(name==='profile')renderBadges()}
function toast(msg){let t=$('#toast');t.textContent=msg;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2300)}
function renderCategories(){$('#categoryGrid').innerHTML=categories.slice(0,4).map(c=>`<button class="category-card" data-cat="${c.id}"><span class="cat-icon">${c.icon}</span><b>${c.name}</b><small>${c.desc}</small></button>`).join('')}
function renderChallenges(){$('#filters').innerHTML=[['all','الكل'],...categories.map(c=>[c.id,c.name])].map(([id,n])=>`<button class="filter-chip ${filter===id?'active':''}" data-filter="${id}">${n}</button>`).join('');let list=modes.filter(m=>filter==='all'||m.category===filter);$('#challengeGrid').innerHTML=list.map(m=>`<article class="challenge-card"><div class="challenge-top"><span class="challenge-icon">${m.icon}</span><span class="tag">${m.tag}</span></div><h3>${m.title}</h3><p>${m.desc}</p><div class="challenge-meta"><span>☷ ${m.count} أسئلة</span><span>⏱ ${m.seconds} ثانية</span></div><button class="btn dark" data-mode="${m.id}">ابدأ الآن ←</button></article>`).join('')}
function startQuiz(modeId){currentMode=modes.find(m=>m.id===modeId)||modes[0];let pool=questions.filter(q=>currentMode.category==='all'||q[0]===currentMode.category);pool=[...pool].sort(()=>Math.random()-.5).slice(0,currentMode.count);quiz={list:pool,index:0,correct:0,score:0,answered:false,remaining:currentMode.seconds};showPage('quiz');$('#quizMode').textContent=currentMode.title;$('#quizCategory').textContent='ميدان التحدي';$('#quizPoints').textContent='0';showQuestion()}
function showQuestion(){clearInterval(timerId);let q=quiz.list[quiz.index];quiz.answered=false;quiz.remaining=currentMode.seconds;$('#quizCounter').textContent=`${quiz.index+1} / ${quiz.list.length}`;$('#questionNumber').textContent='السؤال '+String(quiz.index+1).padStart(2,'0');$('#questionText').textContent=q[1];$('#quizProgress').style.width=((quiz.index)/quiz.list.length*100)+'%';$('#timer').textContent=quiz.remaining;$('#feedback').textContent='';$('#feedback').className='feedback';$('#nextQuestion').disabled=true;$('#nextQuestion').textContent=quiz.index===quiz.list.length-1?'عرض النتيجة ←':'السؤال التالي ←';$('#answers').innerHTML=q[2].map((a,i)=>`<button class="answer" data-answer="${i}"><b>${['أ','ب','ج','د'][i]}.</b> ${a}</button>`).join('');timerId=setInterval(()=>{if(!quiz.answered){quiz.remaining--;$('#timer').textContent=quiz.remaining;if(quiz.remaining<=0)answer(-1)}},1000)}
function answer(index){if(quiz.answered)return;quiz.answered=true;clearInterval(timerId);let q=quiz.list[quiz.index],correct=index===q[3];if(correct){quiz.correct++;let gained=10+Math.ceil(quiz.remaining/4);quiz.score+=gained;$('#quizPoints').textContent=quiz.score}$$('.answer').forEach((b,i)=>{b.disabled=true;if(i===q[3])b.classList.add('correct');else if(i===index)b.classList.add('wrong')});$('#feedback').textContent=(correct?'إجابة صحيحة! أحسنت. ':'ليست الإجابة الصحيحة. ')+q[4];$('#feedback').className='feedback '+(correct?'good':'bad');$('#nextQuestion').disabled=false}
function nextQuestion(){if(!quiz.answered)return;if(quiz.index<quiz.list.length-1){quiz.index++;showQuestion()}else finishQuiz()}
function finishQuiz(){clearInterval(timerId);state.xp+=quiz.score;state.played++;state.correct+=quiz.correct;state.total+=quiz.list.length;state.history.unshift({date:new Date().toISOString(),score:quiz.score,correct:quiz.correct,total:quiz.list.length});save();$('#resultScore').textContent=quiz.score;$('#resultCorrect').textContent=quiz.correct;$('#resultTotal').textContent=quiz.list.length;$('#resultPercent').textContent=Math.round(quiz.correct/quiz.list.length*100)+'%';$('#resultTitle').textContent=quiz.correct===quiz.list.length?'علامة كاملة!':quiz.correct>=quiz.list.length*.7?'أداء رائع!':quiz.correct>=quiz.list.length*.4?'بداية جيدة!':'واصل المحاولة!';$('#resultMessage').textContent=quiz.correct===quiz.list.length?'أثبتّ أن المعرفة طريقك للقمة.':`أجبت إجابة صحيحة عن ${quiz.correct} من ${quiz.list.length}. كل جولة هتكون أفضل!`;showPage('result')}
function renderLeaderboard(){let rows=[{name:state.name,xp:state.xp,me:true},{name:'نور المعرفة',xp:680},{name:'عقل متفتح',xp:520},{name:'باحث صغير',xp:410},{name:'صائد المعلومات',xp:290}].sort((a,b)=>b.xp-a.xp);$('#leaderRows').innerHTML=rows.map((r,i)=>`<div class="leader-row"><span class="rank">${['🥇','🥈','🥉',4,5][i]}</span><span class="leader-user"><span class="leader-avatar">${r.name[0]}</span><b>${r.name}${r.me?' (أنت)':''}</b></span><span class="leader-score">${r.xp} XP</span></div>`).join('')}
function renderBadges(){let list=[['✧','أول خطوة','أكمل أول تحدٍ',state.played>=1],['⚡','سريع البديهة','أكمل 5 تحديات',state.played>=5],['🎯','عين الصقر','حقق 80% دقة',state.total>0&&state.correct/state.total>=.8],['🏅','جامع النقاط','اجمع 500 نقطة',state.xp>=500],['♛','المثابر','أكمل 10 تحديات',state.played>=10],['☼','نجم نبراس','اجمع 1000 نقطة',state.xp>=1000]];$('#badgesGrid').innerHTML=list.map(b=>`<div class="badge-card ${b[3]?'earned':''}"><span>${b[0]}</span><b>${b[1]}</b><small>${b[2]}</small></div>`).join('')}
function renderRooms(){$('#roomList').innerHTML=state.rooms.length?state.rooms.map(r=>`<div class="room-item"><span class="room-icon">♧</span><div><b>${r.name}</b><small>كود: ${r.code}</small></div><button data-copy="${r.code}">نسخ الكود</button></div>`).join(''):'<div class="panel" style="grid-column:1/-1;text-align:center;color:#9296a0;font-size:11px">لا توجد غرف حتى الآن. أنشئ أول غرفة وابدأ التحدي!</div>'}
function createRoom(){let name=$('#roomName').value.trim()||'غرفة نبراس';let code='NB'+Math.random().toString(36).slice(2,6).toUpperCase();state.rooms.push({name,code});save();renderRooms();$('#roomName').value='';toast('تم إنشاء الغرفة! كود الدعوة: '+code)}
$$('.nav-link').forEach(b=>b.addEventListener('click',()=>showPage(b.dataset.page)));
document.addEventListener('click',e=>{let go=e.target.closest('[data-go]');if(go)showPage(go.dataset.go);let cat=e.target.closest('[data-cat]');if(cat){filter=cat.dataset.cat;renderChallenges();showPage('challenges')}let mode=e.target.closest('[data-mode]');if(mode)startQuiz(mode.dataset.mode);let f=e.target.closest('[data-filter]');if(f){filter=f.dataset.filter;renderChallenges()}let ans=e.target.closest('[data-answer]');if(ans)answer(Number(ans.dataset.answer));let copy=e.target.closest('[data-copy]');if(copy){navigator.clipboard?.writeText(copy.dataset.copy);toast('تم نسخ كود الغرفة')}})
$('#dailyBtn').onclick=()=>startQuiz('daily');$('#nextQuestion').onclick=nextQuestion;$('#exitQuiz').onclick=()=>{if(confirm('هل تريد إنهاء التحدي والعودة؟')){clearInterval(timerId);showPage('challenges')}};$('#againBtn').onclick=()=>startQuiz(currentMode.id);$('#createRoom').onclick=createRoom;$('#joinRoom').onclick=()=>{let c=$('#roomCode').value.trim().toUpperCase();if(!c){toast('اكتب كود الغرفة أولًا');return}let room=state.rooms.find(r=>r.code===c);toast(room?'أهلًا بك في '+room.name:'لم يتم العثور على الغرفة في هذه النسخة التجريبية')};$('#profileBtn').onclick=()=>showPage('profile');$('#editName').onclick=()=>{let n=prompt('اكتب الاسم الذي تحب أن يظهر به حسابك:',state.name);if(n&&n.trim()){state.name=n.trim().slice(0,20);save();toast('تم تحديث اسمك')}};renderCategories();renderChallenges();renderRooms();updateStats();renderLeaderboard();
if('serviceWorker' in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
