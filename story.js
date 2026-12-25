/* The campaign: six sick parades, evenings, weekends with Ah Ma, and how it ends. */
let G;
const newGame=()=>({day:1,co:50,men:50,par:50,strikes:0,cash:100,mem:3,extra:0,bribes:[],log:[],flags:{},study:0,torn:0,bonus:0});
const add=(k,n)=>G[k]=Math.max(0,Math.min(100,G[k]+n)),addMem=n=>G.mem=Math.max(0,Math.min(5,G.mem+n));
const save=()=>{try{localStorage.setItem('reportsick',JSON.stringify(G))}catch(e){}};
const saved=()=>{try{return JSON.parse(localStorage.getItem('reportsick'))}catch(e){return null}};
const wipe=()=>{try{localStorage.removeItem('reportsick')}catch(e){}};
const got=id=>G.log.find(l=>l.id===id)||{};
const FZ='CPL Faizal (medic)',CO='LTC Goh (CO)',RV='CPT Ravi (OC Bravo)';

const DAYS=[null,
{when:'Monday, week 1',title:'Everybody Also Sick',list:['ong','vik','lim','har','teo1'],
 brief:()=>['fai','happy',['Morning, sir! New MO ah? The last one left his mug, and a locked drawer. Nobody has the key. Don\'t ask me.','Also, I found this in toilet cubicle 3. I put it on your desktop: THE KENG BIBLE.']],how:1,
 msgs:[[2,FZ,'Sir, five in the queue. One of them brought his own drip.'],[25,CO,'Good morning Doc. No pressure. Just letting you know that I am looking at the numbers.'],[50,RV,'DOC. My company or your company?? Give me back my boys can or not']],
 call:{at:14,who:'mdm',ex:'normal',line:()=>'Hello Doctor! This is Nicholas Tan mother. Ignore the curlers. My son got eat or not? Got wear jacket or not?',opts:[['"He eats a lot, aunty."',()=>add('par',7),'Thank you Doctor! God bless! I send you tarts!','happy'],['"Wrong number."',()=>add('par',-7),'Wrong number? You are wearing a stethoscope!','caught']],ignore:()=>add('par',-3)}},
{when:'Thursday, week 1',title:'I Know How It Looks',list:['sin','chu','tan','koh','teo'],
 brief:()=>['fai','normal',['Sir, word got out that you actually LOOK at people. So today the fakers practised more.','And the real ones also came. Don\'t mix them up, can?']],
 msgs:[[3,FZ,'One of them has an umbrella, sir. Indoors.'],[28,'Mdm Tan','Hello doctor my son is coming today. He never cough like that at home one. Pls give MC. God bless'],[52,CO,'Sick parade ends at 1000. Not 1000-ish.']],
 call:{at:18,who:'rav',ex:'caught',line:()=>'DOC! Half my company is in your corridor! You running a clinic or a KOPITIAM?!',opts:[['"Come and join the queue."',()=>{add('co',-4);add('men',4)},'I AM NOT SICK! ...Actually my shoulder a bit... NO. BYE.','pain'],['"I\'ll send them back fast."',()=>add('co',4),'GOOD MAN! ...Not too fast. If they die, I also die.','happy']],ignore:()=>add('co',-3)}},
{when:'Monday, week 2',title:'Fourth Edition',list:['lim2','zul','dec','pri'],
 brief:()=>['goh','normal',['Doc. Somebody in my camp is running a "Keng Bible". Fourth edition. It has ILLUSTRATIONS.','Find me the author.','*Behind him, Faizal is very interested in the ceiling.*']],tool:['loud','New on your tray: Encik Wong\'s loudhailer. He says it cures most things.'],
 msgs:[[3,FZ,'Fourth edition is quite well written, sir. I heard. From other people.'],[24,CO,'The choir will sing at my birthday tonight. I need ALL my tenors.'],[44,FZ,'Sir, 3SG Priya came by herself. She never comes by herself.']],
 call:{at:16,who:'goh',ex:'normal',line:()=>'Any progress on the Bible, Doc? I want a name.',opts:[['"I\'m on it, sir."',()=>add('co',4),'Good. I like a man who is on it.','normal'],['"Has anyone read the last page, sir?"',()=>{add('men',5);G.flags.last=1},'...There\'s a last page?','caught']],ignore:()=>add('co',-4)}},
{when:'Thursday, week 2',title:'It Worked For The Other Guy',list:['bal','lau','aun','goh'],
 brief:()=>['fai','hurt',{C:['Sir. Last night the CO went to Geylang for supper. He ordered hor fun. ...Desmond was the one who served him.','He\'s confined. No detention barracks, because your MC covered him. But the CO knows whose signature it was. <b>Two extras, sir. There goes your weekend.</b>'],BS:['Sir. Last night the CO went to Geylang for supper. Desmond served him. The CO read your MC three times. "Excuse Stay In."','Nobody can find a rule that Desmond broke. So they found one that you did. <b>Two extras, sir. There goes your weekend.</b>'],X:['Desmond is in detention barracks, sir. His sister quit poly. She is at the wok now.','I went to eat there. It\'s not as good. I told her it\'s very good.']}[G.flags.des]||['Desmond never came back to camp, sir. The military police found him at the stall. In his apron. His sister was there.','Detention barracks. She quit poly, she took over the wok. ...The CO says, "Good call, Doc."']],
 msgs:[[3,FZ,'Reservist week, sir. One uncle came on his own chair.'],[22,'Mdm Tan','Doctor what is this Exercise Steady Tiger. Is there really a tiger'],[42,FZ,'Sir. The CO is in the corridor. He\'s QUEUEING. Nobody knows what to do.']],
 call:{at:14,who:'ama',ex:'normal',line:()=>['Hello? Hello? I want to talk to my grandson. He is a doctor. ...Who are you?','Ah Boy ah? You eating or not? What day is today?','Ah Boy! I cooked your soup. You coming home today, right?'][G.mem<2?0:G.mem<4?1:2],opts:[['Talk to her (10 min)',()=>addMem(1),'...Okay okay, you busy. Wear jacket. Eat first, then save people.','happy',10],['"Ah Ma, I call you later."',()=>addMem(-1),'Oh. Okay. Later. ...*she doesn\'t hang up. She doesn\'t know how to*','hurt']],ignore:()=>addMem(-1)}},
{when:'Monday, week 3',title:'Ninety Percent Strength',list:['two','isa','jon','mum'],
 brief:()=>G.flags.goh==='R'?['rav','caught',['DOC! The CO is in hospital because of you! And I mean that NICELY! He is ALIVE!','So now I am acting CO. Exercise Steady Tiger is on Thursday. I need NINETY PERCENT STRENGTH and I am VERY STRESSED!']]:['goh','ill',['Exercise Steady Tiger is on Thursday, Doc. I need ninety percent strength.','Your letter is on my desk. *he holds the edge of your table for a second* ...It isn\'t signed yet.']],
 msgs:[[3,FZ,'Sir, there\'s a chicken in the queue. She was very polite.'],[22,FZ,'Sir, the next recruit smells like my auntie\'s house.'],[40,RV,'90 PERCENT DOC!!! NINE ZERO!!!']],
 call:{at:12,who:'rav',ex:'caught',line:()=>'DOC! If a man has ONE leg, is he still FIFTY PERCENT strength?!',opts:[['"I sign what I see, sir."',()=>{add('co',-5);add('men',5)},'...Fine. FINE. I respect that. I HATE it.','hurt'],['"I\'ll get you your ninety."',()=>{add('co',6);add('men',-4)},'YES! I will name my SON after you!','happy']],ignore:()=>add('co',-3)}},
{when:'Thursday, week 3',title:'Steady Tiger',list:['arj','que','lim3','fai'],
 brief:()=>['fai','normal',['Exercise day, sir. The trucks leave at 1000. It\'s 34 degrees already.','Lim is in the queue. *he doesn\'t laugh* ...He\'s not saying anything funny, sir.']],tool:['ice','New on your tray: an ice pack.'],
 msgs:[[2,RV,'TRUCKS LEAVE AT 1000 DOC'],[20,FZ,'Sir. Lim is sitting on the floor. He never sits. He always performs.'],[38,RV,'WHERE ARE MY MEN']],
 call:{at:9,who:'rav',ex:'pain',line:()=>'NOBODY ELSE GETS OUT TODAY! CLEAR?!',opts:[['"Clear, sir."',()=>{add('co',5);G.flags.clear=1},'CLEAR! ...Thank you, Doc. I didn\'t sleep.','normal'],['"Then don\'t ask me, sir."',()=>{add('co',-6);add('men',6)},'...*he looks at the men behind him* ...Just get it right, Doc.','hurt']],ignore:()=>add('co',-3)}}];

/* ---------- start ---------- */
const over=(html,cls='')=>{const d=$('#dlg');d.style.alignItems='flex-start';d.innerHTML=`<div class="page ${cls}">${html}</div>`;d.hidden=false;d.scrollTop=0;return d};
const talk=(id,ex,L)=>`<div class="talkrow">${portrait(PEOPLE[id],ex)}<div>${L.map(x=>`<p>${x.replace(/\*(.+?)\*/g,'<i>$1</i>')}</p>`).join('')}</div></div>`;
function boot(){
 const s=saved();G=newGame();fresh();S.i=-1;whoKey='';Object.keys(WIN).forEach(k=>$('#w-'+k).hidden=true);$('#asks').innerHTML='';$('#say').hidden=true;S.mood='clinic';tray();cards();task();scene();
 const cast=['lim','har','sin','pri','bal','jon','two','isa'];
 const d=over(`<div class="mugs">${cast.map((c,i)=>portrait(PEOPLE[c],['happy','normal','normal','caught','pain','happy','caught','act'][i])).join('')}</div><h1>REPORT SICK</h1><p class="tag">You are the only doctor in camp. Everybody in the queue says he is dying. One of them might be.</p>
 <div class="opts">${s&&s.day>1?`<button class="b98 go" id="cont">Continue: ${DAYS[s.day].when}</button>`:''}<button class="b98 ${s&&s.day>1?'':'go'}" id="new">New game</button></div>`,'title');
 $('#new').onclick=()=>{wipe();G=newGame();startDay()};if($('#cont'))$('#cont').onclick=()=>{G=Object.assign(newGame(),s);startDay()};d.querySelector('.go').focus()}
function startDay(){
 save();const D=DAYS[G.day];fresh();hudKey='';whoKey='';$('#floor').innerHTML='';books();chat();cards();tray();task();scene();hud();$('#asks').innerHTML='';$('#say').hidden=true;
 if(G.day===4&&(G.flags.des==='C'||G.flags.des==='BS')){G.extra=2;add('co',-10)}
 const [id,ex,L]=D.brief();
 over(`<div class="when">${D.when}</div><h1>${D.title}</h1>${talk(id,ex,L)}${D.tool?`<p class="newtool">${ico(D.tool[0])} ${D.tool[1]}</p>`:''}
 ${D.how?'<ul><li><b>Grab a tool and use it on him.</b> Or poke him with your bare hand.</li><li><b>Throw evidence at his face</b> when it breaks his story.</li><li><b>Write his MC,</b> then slam the stamp.</li></ul><p>Anyone you don\'t see by 1000 goes back untreated, and you sign extra. <b>A man with a reason to lie may still be sick.</b></p>':''}<button class="b98 go" id="ok">Open the door</button>`,'brief');
 $('#ok').onclick=()=>{$('#dlg').hidden=true;$('#dlg').innerHTML='';next()};$('#ok').focus()}

/* ---------- what your stamps did ---------- */
function judge(l){const p=PEOPLE[l.id],c=l.c,t=p.truth,ok=(p.good||(t==='keng'?['A']:t==='sick'?['C','R']:t==='well'?['A']:[])).includes(c);
 if(t==='keng'){add('co',{A:4,B:-2,C:-6,R:-4,X:5,U:0}[l.k]);add('men',{A:0,B:1,C:1,R:0,X:-5,U:-1}[l.k])}
 else if(ok){add('men',6);add('par',4);if(l.k!=='A')add('co',-3)}
 else if(t!=='story'||l.k==='X'){add('men',-7);add('par',t==='sick'?-9:-4);if(t==='sick'){G.strikes++;l.strike=1}}
 if(l.id==='tan')add('par',l.k==='A'?-6:l.k==='X'?-15:6);
 if(l.id==='teo'){G.flags.des=c;add('co',{A:6,B:3,R:1,X:6}[l.k]||0)}
 if(l.id==='goh'){G.flags.goh=l.k==='R'?'R':'no';if(l.k==='R')G.co=55;else add('co',15)}
 if(l.id==='mum'&&l.k==='X')add('par',-25);if(l.id.startsWith('lim')&&l.k==='X')G.flags.limx=1}
const nice=k=>k==='U'?'Not seen':LABEL[k][0]+LABEL[k].slice(1).toLowerCase();
const row=(l,i,o)=>{const p=PEOPLE[l.id];return `<div class="row turn" style="animation-delay:${.3+i*.5}s">${portrait(p,l.strike?'ill':l.k==='X'?'caught':l.k==='C'?'happy':'normal')}<div class="who"><b>${full(p)}</b><em>${p.opts&&p.opts[l.k]?p.opts[l.k]:nice(l.k)}${l.x?', '+l.x+(l.x===1?' excuse':' excuses'):''}</em></div><div>${o||l.o}</div></div>`};
function finish(){
 S.run=false;S.mood='book';$('#say').hidden=true;
 const un=S.unseen.map(i=>({id:S.list[i].id,i,k:'U',c:'U',o:S.list[i].out.U,x:0})),L=[...S.log,...un].sort((a,b)=>a.i-b.i);
 L.forEach(judge);if(un.length){G.extra+=un.length>1?2:1;add('co',-6)}G.log.push(...L);
 const out=L.filter(l=>l.k==='C'||l.k==='R').length,boss=G.day===4&&G.flags.goh==='R'||G.flags.goh==='R'?'CPT Ravi':'The CO';
 const co=un.length?`"${un.length===1?'One of my men':un.length+' of my men'} stood outside your door, Doc, and nobody saw ${un.length===1?'him':'them'}. You sign ${un.length>1?'two extras':'one extra'}."`:out>=3?'"Queue cleared. So is my battalion."':'"Queue cleared. Good." It is the nicest thing he has ever said.';
 over(`<h1>The black book</h1><div class="when">${DAYS[G.day].when}, and what came after</div>${L.map((l,i)=>row(l,i)).join('')}<p><b>${boss}.</b> ${co}</p><button class="b98 go" id="ok">Evening</button>`,'book');
 if(!CALM)L.forEach((r,i)=>setTimeout(()=>{if($('.page.book'))SND.play('page')},300+i*500));$('#ok').onclick=evening}

/* ---------- evening: pick one thing ---------- */
const HINT={1:'"One tomorrow is really sick, sir. He will tell you a story that sounds fake."',2:'"The fourth edition is out. If a man says he forgot who he is, drop some money near him."',3:'"There\'s a boy who only comes on Tuesdays. Look at his back, sir."',4:'"Monday, count the arms on the tall one, sir."',5:'"If Lim ever stops joking, sir, don\'t wait. Cool him first. Then call the ambulance."'};
function evening(){
 const L=G.log.slice(-S.list.length),st=L.filter(l=>l.strike),post=[];
 st.forEach(l=>post.push(`<b>Medical Council:</b> "We are writing about ${full(PEOPLE[l.id])}. This is letter ${G.strikes} of 3."`));
 if(G.par<30)post.push('<b>Hotline:</b> "Doctor, you have eleven new complaints. One of them is a poem."');else if(G.par>62)post.push('<b>Mdm Tan:</b> "Pineapple tarts at guardroom. Don\'t share with the CO."');
 if(G.men>62)post.push('Someone has left a packet drink on your desk. Then you see that there are nine.');else if(G.men<35)post.push('The canteen goes quiet when you sit down.');
 if(G.bribes.length===1)post.push('An unknown number: "Nice doing business with you doctor 👍"');else if(G.bribes.length>1)post.push('An unknown number: a photo of your hand, taking an envelope. No message.');
 if(G.strikes>=3)return ending('struck');if(G.bribes.length>1&&G.day>=5||G.par<=8)return ending('viral');if(G.co<=12)return ending('machine');
 const O=[['sleep','Sleep early','You start tomorrow with 10 extra minutes.'],['study','Study for the specialist exam',['The book is 1,400 pages.','Page 212. You dreamt about page 211.','You understand page 300. You tell nobody.'][Math.min(2,G.study)]],['kopi','Kopi with Faizal','He always knows who is coming.'],['ama','Call Ah Ma','She is always awake.']];
 if(G.day===5&&G.torn>=4)O.push(['keng','Read the Keng Bible again','You practise in the mirror. Just to see.']);
 over(`<div class="when">Evening</div><h1>You have time for one thing</h1>${post.map(x=>`<p class="post2">${x}</p>`).join('')}<p class="purse">${ico('note')} $${G.cash} &nbsp; Extra duties this week: <b>${G.extra}</b></p><div class="choices">${O.map(o=>`<button data-e="${o[0]}"><b>${o[1]}</b><span>${o[2]}</span></button>`).join('')}</div>`,'brief');
 S.mood='book';document.querySelectorAll('[data-e]').forEach(b=>b.onclick=()=>{const e=b.dataset.e;let r;
  if(e==='keng')return ending('keng');
  if(e==='sleep'){G.bonus=10;r=talk('you','sleep',['You sleep. You dream of a queue, but everyone in it is healthy, and they only want to say hello.'])}
  if(e==='study'){G.study++;r=talk('you','normal',['You study until the words move. The exam doesn\'t care how your day was. It\'s almost relaxing.'])}
  if(e==='kopi'){add('men',2);r=talk('fai','happy',[HINT[G.day]||'"Tomorrow is tomorrow, sir. Drink."','He pays. He always pays.'])}
  if(e==='ama'){addMem(1);r=talk('ama','happy',[G.mem>2?'"Ah Boy! You eat already? What you eat? That one is not food!"':'"Who is this? ...Ah. Ah Boy. I knew. I was testing you."','You talk about nothing for forty minutes. It\'s the best part of the day.'])}
  over(`${r}<button class="b98 go" id="ok">${G.day%2?'Next sick parade':'Weekend'}</button>`,'brief');$('#ok').onclick=()=>{if(G.day%2)advance();else weekend()};$('#ok').focus()})}
function advance(){if(G.day>=6)return ending();G.day++;startDay()}

/* ---------- weekend: Ah Ma's flat ---------- */
const AMA=['"You are the doctor? Sit, sit. I am waiting for my grandson. He is also a doctor."','"Ah Huat? You came back from the ship already?" Ah Huat is your uncle. He died in 1998.','"You are... Ah Boy. Right? Ah Boy." She looks pleased to get it.','"Ah Boy! So thin! The army never feed you?"','"Ah Boy! I heard the lift. I know your walk."','"Ah Boy! Captain! I told the whole block. The uncle at the lift is scared of you."'];
const DO={cook:['Cook with her',['She corrects how you cut spring onion. "Like that also can be a doctor?"','She makes your soup without tasting it. It is perfect. Her hands remember everything.','She salts the soup twice. You drink all of it.']],photo:['Look at the photos',['A photo of you at five, in a toy stethoscope. "This one is a naughty boy. Always checking my heart."','She names everyone in the wedding photo. All forty of them. She stops at you.','She points at a photo of you. "He\'s very handsome. Is he married?"']],walk:['Walk to the market',['She introduces you to the fish uncle as "my grandson, the general".','She holds your arm crossing the road. You\'re not sure who is helping who.','She walks to the old block by habit. It was torn down in 2009. You both stand there for a while.']]};
function weekend(){
 S.mood='home';const w=G.day/2,miss=Math.min(2,G.extra);let free=2-miss,done=[];G.cash+=100;addMem(-1);
 const page=(txt,btns,ex)=>{over(`<div class="flat">${flat(G.mem,ex)}</div><div class="when">Weekend ${w} of 3. Pay day: you have $${G.cash}</div>${txt}<div class="choices">${btns}</div>`,'home')};
 const leave=()=>{G.extra=0;over(`<div class="flat">${flat(G.mem)}</div><h1>${G.day>=6?'Sunday night':'Back to camp'}</h1><p>${G.mem>=4?'She packs you enough food for a platoon.':G.mem>=2?'At the door she says your name, slowly, like a password.':'At the door she says, "Tell my grandson to come home early."'}</p><button class="b98 go" id="ok">${G.day>=6?'One last thing':'Book in'}</button>`,'home');$('#ok').onclick=advance;$('#ok').focus()};
 const visit=()=>{if(!free)return leave();const day=free===2?'Saturday':miss?'Sunday':'Sunday';
  page(`<h1>${day}</h1><p>${AMA[G.mem]}</p>`,Object.entries(DO).filter(([k])=>!done.includes(k)).map(([k,v])=>`<button data-d="${k}"><b>${v[0]}</b></button>`).join(''));
  document.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{const k=b.dataset.d;done.push(k);free--;addMem(1);SND.play('note');page(`<h1>${day}</h1><p>${DO[k][1][w-1]}</p>`,'<button id="go"><b>'+(free?'Stay the night':'Say goodbye')+'</b></button>','happy');$('#go').onclick=visit})};
 if(!miss)return visit();
 const fee=miss*80;page(`<h1>You signed ${miss===2?'two extras':'an extra'}</h1><p>${miss===2?'No going home this weekend.':'You lose Saturday.'} Someone has to be with her.</p>`,`${G.cash>=fee?`<button data-p="1"><b>Pay a carer, $${fee}</b><span>She'll be safe. She'll ask the carer where you are.</span></button>`:`<button disabled><b>Pay a carer, $${fee}</b><span>You have $${G.cash}.</span></button>`}<button data-p="0"><b>Hope that she'll be fine</b><span>It's only ${miss===2?'two days':'one day'}.</span></button>`,'normal');
 document.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>{const pay=b.dataset.p==='1';if(pay)G.cash-=fee;else addMem(-miss-1);SND.play(pay?'page':'sad');
  page(pay?'<h1>The carer calls</h1><p>"She\'s fine, Doctor. She set a place for you at dinner. Both days. I didn\'t know what to say, so I ate it."</p>':'<h1>A neighbour calls</h1><p>Ah Ma is at the bus stop opposite your camp. She has an umbrella, and soup in a flask. She has been there since the morning, waiting for you to book out. She is wearing your old school jacket.</p>','<button id="go"><b>Go on</b></button>',pay?'normal':'hurt');$('#go').onclick=visit})}

/* ---------- endings ---------- */
const END_={
struck:['Struck Off','you','hurt',['Three letters. A room of very calm people. They read out three names, slowly, and you remember every face.','A new MO arrives on Monday. Somebody hands her a mug that isn\'t hers. You watch them lock your drawer.']],
viral:['Trending','mdm','caught',['It is on every phone in the country by lunch. "ARMY DOCTOR: HOW MUCH FOR YOUR SON?"','You explain yourself to a panel. Halfway through, you realise that you agree with them.']],
machine:['MC Machine','rav','pain',['There is nobody left to train. The Exercise is cancelled for lack of an Exercise. You are posted to a store, to count blankets.','The blankets have already been counted. You sent nine men to do it. There\'s a chat sticker of your face. It says "2 DAYS CAN?"']],
keng:['Keng King','you','act',['You wake up on Thursday and don\'t get up. You drink a hot Milo. You choose a leg. You remember which leg.','The queue is long. The door opens. There is a new MO at your desk, tired already, looking at the clock.','<b>"Yes?" she says. "What\'s wrong with you?"</b>','You open your mouth. For the first time, you don\'t know if you\'re lying.']],
best:['Steady Lah, Doc','lim','happy',['There is no letter. There is no specialist place, not this year.','On your last day you walk to the gate, and the whole battalion is standing along the road. Nobody ordered it.','Lim has reported sick to skip the parade. He is right at the front, in a wheelchair, on a drip. It says 100Minus.']],
fav:['CO\'s Favourite','you','sleep',['The letter is glowing. You get the specialist place. Everyone shakes your hand.','On your last morning you open the clinic door and there is no queue. "Healthy battalion, Doc," someone says.','They aren\'t healthy. They have just stopped coming.']],
book:['Book Out','ama','happy',['The reports call you average. The letter is two lines long. One of them is your name.','It\'s Saturday. You buy kaya toast on the way home. You take the stairs, because she likes to listen for your walk.','<b>"Ah Boy," she says, before you even knock.</b>']],
next:['Next!','fai','normal',['You didn\'t save everyone. You didn\'t break. There will be a Monday, and a queue, and someone with a duck.','The black book is nearly full. Faizal has already bought you a new one.']]};
const LATER={
 teo:c=>({C:'He finished his confinement. The rent got paid and his sister stayed in school. When he booked out for the last time he left a packet of hor fun on your table, and a ladle.',BS:'For two weeks he was home every night, legally, because of two words you wrote. The rent got paid. His sister stayed in school. She\'s studying law.',X:'Detention barracks. His release date was pushed back. His sister still has the wok. She has his forearms now.'}[c]||'Detention barracks. His release date was pushed back. His sister never went back to poly. The stall has a good review. It says, "Ask for the girl."'),
 goh:c=>c==='R'?'Two blocked arteries, cleared in time. He retired early. He walked his daughter to her first day of work, slowly, and sent you the photo without a caption.':'He went down on the parade square, in the middle of the opening speech for Exercise Steady Tiger. Faizal did the CPR. It took eleven minutes. He is alive. He doesn\'t say much. You never told anyone.'};
function ending(force){
 wipe();S.mood='book';const lim=got('lim3').c,safe=lim==='R'||lim==='RI';
 const e=force||(safe&&G.men>=58&&G.flags.goh==='R'?'best':G.co>=62&&(!safe||G.men<50)?'fav':G.bribes.length>1?'viral':G.mem>=4?'book':'next'),[t,id,ex,L]=END_[e];
 SND.play(e==='best'||e==='book'?'horn':'sad');
 over(`<div class="when">Ending</div><h1>${t}</h1>${talk(id,ex,L)}<button class="b98 go" id="ok">Open the black book</button>`,'brief');
 $('#ok').onclick=()=>{
  const des=G.log.find(l=>l.id==='teo');
  over(`<h1>The black book</h1><div class="when">Everyone you stamped, and what became of them</div>${G.log.filter(l=>l.id!=='teo1').map((l,i)=>row(l,Math.min(i,3)*.4,LATER[l.id]&&LATER[l.id](l.c))).join('')}
  <p><b>Ah Ma.</b> ${AMA[G.mem]}</p>${G.study>2&&e!=='struck'&&e!=='viral'?'<p><b>The exam.</b> You passed. Page 212 came out.</p>':''}
  ${des?'<div class="q">PTE Desmond Teo. Would you sign the same again?</div><button class="b98 go" data-y>Yes</button> <button class="b98 go" data-y>No</button>':'<button class="b98 go" data-y>Close the book</button>'}`,'book');
  document.querySelectorAll('[data-y]').forEach(b=>b.onclick=()=>{over('<div class="when">Monday</div><h1>0845</h1><p>The queue is already outside.</p><button class="b98 go" id="ok">Report for duty</button>','brief');$('#ok').onclick=boot})}}
