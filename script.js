/* What happens in the cutscenes. bg scene, a actors, w who speaks, t the line, x sound, cam camera, m music. */
const T_=(t,o)=>Object.assign({t},o),W_=(w,t,o)=>Object.assign({w,t},o);
const LIMBAD=c=>!['R','RI'].includes(c);
const SC={
intro:()=>[
 {bg:'black',t:'Eight weeks before you.',m:'silent'},
 {bg:'clinic',open:1,a:[act_('haf','ill',330)],w:'haf',t:'Morning, sir. ...A bit giddy only.',x:'tick'},
 {bg:'clock',t:'The doctor looks at the clock. Then at the queue. There are fourteen people behind him.',x:['tick','tick','tick','tick'],cam:'in'},
 {bg:'stamp',note:'"a bit giddy"',t:'Eleven seconds.',x:'stamp',shake:1,cam:'out'},
 {bg:'square',a:[act_('haf','ill',250,{c:'sway'})],w:'haf',t:'Thank you, sir.',cam:'out'},
 T_('They always say thank you.'),
 {bg:'mug',t:'Nobody in camp talks about it. They just give you his mug.',m:'sad'}],

haris:c=>c==='BR'||c==='R'?[
 {bg:'bunk',a:[act_('har','hurt',320)],t:'Monday, 0500. The others leave for selection.',m:'sad'},
 T_('He listens to the truck until he can\'t hear it any more.'),W_('har','...July.')]:c==='X'?[]:[
 {bg:'road',rain:1,a:[act_('har','hurt',300,{c:'limpw'})],t:'Ranger selection. The last night. Kilometre 31.',x:'rain',m:'sad'},
 {bg:'road',rain:1,still:1,a:[act_('har','pain',330,{c:'down'})],t:'He hears the bone before he feels it.',x:['slam','yelp'],shake:1},
 {bg:'road',rain:1,still:1,a:[act_('har','hurt',330,{c:'crawlw'})],w:'har',t:'I\'m okay. I\'m okay. I\'m okay.',x:'rain'},
 T_('He crawled four hundred metres before anyone could make him stop.')],

chua:c=>c==='C'||c==='R'?[
 {bg:c==='R'?'ward':'bunk',lit:1,day:1,a:[act_('chu',c==='R'?'normal':'happy',320,{y:c==='R'?356:326})],w:'chu',t:'Sir? ...You came to see me?',m:'sad'},
 W_('chu','The last one said I was wasting his time.'),
 T_('He has a list. Everything he never told anyone, with dates. It takes an hour. You write it all down.')]:[
 c==='X'?{bg:'bunk',a:[act_('chu','ill',320,{c:'sway'})],t:'The holding room is quiet. He has stopped asking for water.',m:'sad'}:{bg:'road',a:[...men(3,90,90,322,.4),act_('chu','ill',430,{c:'sway',s:.42})],t:'Kilometre 9. He doesn\'t say anything. He already said it, to you.',x:'march',m:'sad'},
 {bg:c==='X'?'bunk':'road',still:1,a:[act_('chu','ill',330,{c:'down'})],t:'"MAN DOWN!"',x:'slam',shake:1},
 {bg:'ward',a:[act_('chu','sleep',320,{y:356})],t:'His mother asks the nurse for the name of the doctor.',x:'mon'},
 T_('The nurse writes it down for her. She folds the paper very carefully, and says thank you.')],

desNight:c=>c==='X'?[
 {bg:'stall',a:[act_('sis','hurt',400,{y:300})],t:'1 am. Geylang. She has never held a wok before.',x:'sizzle',m:'sad'},
 W_('sis','Sorry ah. Sorry, coming. My brother usually... sorry.')]:[
 c==='C'||c==='BS'?null:{bg:'fence',night:1,a:[act_('teo1','hurt',320)],t:'He waits until the bunk lights go off. Then he waits a bit more, in case you change your mind.',x:'cricket',m:'sad'},
 {bg:'stall',a:[act_('teo1','normal',420,{y:300,prop:'apron'}),act_('sis','normal',222,{s:.42,y:318})],t:'1 am. Geylang.',x:'sizzle',m:'sad'},
 W_('sis','Kor, what is the derivative of this?'),W_('teo1','Don\'t know. Eat first.'),
 {bg:'stall',a:[act_('teo1','sleep',420,{y:300,prop:'apron'}),act_('sis','hurt',222,{s:.42,y:318})],t:'He sleeps standing up, for exactly as long as the oil takes to heat. She doesn\'t wake him. She never tells him that he does it.',cam:'in'}],

desCaught:c=>c==='X'?[
 {bg:'stall',a:[act_('sis','normal',420,{y:300})],t:'Week two. She doesn\'t apologise to the customers any more. She has stopped going to class.',x:'sizzle',m:'sad'}]:c==='C'||c==='BS'?[
 {bg:'stall',a:[act_('goh','normal',215,{s:.46,y:322}),act_('teo1','normal',430,{y:300,prop:'apron'})],w:'goh',t:'One hor fun, please.',x:'sizzle',m:'sad'},
 {bg:'stall',a:[act_('goh','normal',215,{s:.46,y:322}),act_('teo1','caught',430,{y:300,prop:'apron'})],w:'goh',t:'...You\'re from my Charlie Company.',m:'silent',cam:'in'},
 T_('The CO eats the whole plate. He pays. He says it is very good. Then he walks to his car, and makes one phone call.'),
 {bg:'stall',a:[act_('teo1','hurt',420,{y:300,prop:'apron'}),act_('sis','hurt',300,{s:.45,y:306})],w:'teo1',t:'Finish your homework. I settle this. ...I settle this, okay?',m:'sad'}]:[
 {bg:'stall',car:1,a:[act_('teo1','caught',420,{y:300,prop:'apron'}),act_('sis','caught',300,{s:.45,y:306})],t:'Headlights.',x:'whistle',m:'silent',shake:1},
 {bg:'stall',car:1,a:[act_('rp1','normal',90,{s:.5,prop:'shades'}),act_('rp2','normal',200,{s:.46,prop:'shades'}),act_('teo1','hurt',420,{y:300,prop:'apron'})],t:'They let him finish the order. Table six. Two hor fun, one less salt.',x:'sizzle',m:'sad'},
 {bg:'stall',car:1,a:[act_('teo1','hurt',340,{y:304}),act_('sis','hurt',440,{s:.46,y:300,prop:'apron'})],w:'teo1',t:'Low fire first. Then high. Don\'t cry into it, later too salty.'},
 {bg:'stall',a:[act_('sis','hurt',430,{y:300,prop:'apron'})],t:'She watches the car until it turns. Then she turns up the fire. There are people waiting.',x:'sizzle'}],

priya:c=>c==='R'?[
 {bg:'square',a:[...men(6,60,62,318,.36),act_('pri','ill',520,{s:.46})],w:'pri',t:'WHO TOLD YOU TO STOP?!',x:'siren',m:'sad'},
 {bg:'square',a:men(8,60,74,320,.38,'hurt','pushw'),t:'Forty people do push-ups until the ambulance is out of sight. Then they do ten more.',x:'march'}]:[
 {bg:'square',a:[...men(4,60,70,318,.36,'normal','pushw'),act_('pri','ill',480,{c:'sway'})],w:'pri',t:'Twenty-eight. Twenty-nine. ...Twenty-eight.',m:'sad'},
 T_('She has never lost count before.'),
 {bg:'square',a:[...men(4,60,70,318,.36,'caught',''),act_('pri','ill',440,{c:'down'})],t:'Forty people have wished for a year that she would stop shouting.',x:'slam',shake:1,m:'silent'},T_('Nobody moves.')],

aung:c=>['BS','R','X'].includes(c)?[
 {bg:'bunk',lit:1,a:[act_('aun','happy',320),act_('jon','happy',200,{s:.46}),act_('tan','happy',445,{s:.46})],t:'Tuesday, 2130. Somebody has saved him a seat.',m:'sad'},T_('He keeps touching the back of the chair, to check that it\'s still there.')]:[
 {bg:'stairs',a:[act_('aun','hurt',150,{s:.36,y:300})],t:'Tuesday, 2130. The sergeant has gone home.',m:'sad'},
 T_('You can hear them laughing from the bottom of the stairs. So can he.'),
 {bg:'stairs',a:[act_('aun','hurt',440,{s:.36,y:180,c:'walkup'})],t:'He goes up.',m:'silent',cam:'in'},{bg:'black',t:'Somebody turns off the light.',x:'click'}],

goh:c=>c==='R'?[
 {bg:'ward',a:[act_('goh','ill',320,{y:356})],w:'goh',t:'My daughter starts work in March, Doc. I told her I would walk her there.',x:'mon',m:'sad'},
 T_('He holds on to your sleeve the whole way to the operating theatre. He doesn\'t seem to know that he\'s doing it.')]:[
 {bg:'office',a:[act_('goh','normal',420,{s:.46,y:318})],t:'2300. He is writing your letter. He rewrites the last line twice. He wants it to be fair.',m:'sad'},
 {bg:'office',a:[act_('goh','pain',420,{s:.46,y:318})],w:'goh',t:'...Just wind.',x:'heart',cam:'in'},T_('He signs it with the other hand.')],

mum:c=>c==='A'||c==='B'?[
 {bg:'gate',a:[act_('vik','happy',150,{s:.42,c:'bobm'}),act_('ong','normal',250,{s:.42,c:'bobm'}),act_('tan','happy',340,{s:.44,c:'bobm'}),act_('jon','happy',430,{s:.42,c:'bobm'}),act_('two','normal',520,{s:.4,c:'bobm'})],t:'They march out at noon. He is in the middle, where they always put him. He is laughing at something.',x:'march',m:'sad'},
 {bg:'fence',a:[act_('mdm','hurt',320)],t:'She had practised what she would shout. She doesn\'t shout it.',cam:'in'},
 {bg:'gate',a:[act_('tan','normal',320,{s:.6,y:340,prop:'jacket'})],t:'It\'s 34 degrees. He is wearing the jacket.',cam:'in'}]:c==='C'?[
 {bg:'gate',a:[...men(4,60,80,322,.4,'normal',''),act_('tan','hurt',480,{prop:'jacket'})],t:'"Recruit Tan. Off the truck."',m:'sad'},
 {bg:'gate',a:[act_('tan','hurt',220,{prop:'jacket'}),act_('mdm','hurt',420)],w:'mdm',t:'Boy? Boy, I was only...'},
 {bg:'bus',a:[act_('mdm','hurt',220,{s:.42,y:318}),act_('tan','hurt',400,{s:.42,y:318})],t:'It is a forty-minute ride home. He sits two rows in front of her.',x:'rain'}]:c==='X'?[
 {bg:'fence',a:[act_('mdm','hurt',320,{prop:'handbag'})],t:'She asks the policeman if someone can bring her son his umbrella.',m:'sad'}]:[],

lim:c=>LIMBAD(c)?[
 c==='RX'?{bg:'square',a:[act_('med1','normal',150,{c:'runw'}),act_('lim3','sleep',300,{c:'carried',s:.44}),act_('med2','normal',450,{c:'runw'})],t:'You sent him. That was right. Nobody put ice on him. That was the part that mattered.',x:'siren',m:'silent'}:c==='X'?null:c==='B'?{bg:'bunk',a:[act_('lim3','ill',320,{c:'sway'})],t:'The storeroom has no window. He counts nine blankets. Then he counts nine blankets.',m:'silent'}:c==='C'?{bg:'bunk',a:[act_('lim3','ill',320,{c:'sway'})],t:'He is holding the MC with both hands. His first real one. He wanted to show someone.',m:'silent'}:c==='U'?{bg:'clinic',a:[act_('lim3','ill',330,{c:'sway'})],t:'The door closed at 1000. He said, "Never mind, sir is busy." He sat down behind the clinic to wait.',m:'silent'}:{bg:'road',day:1,a:[...men(3,80,90,322,.4),act_('lim3','ill',440,{c:'sway',s:.44})],t:'Three kilometres in. 34 degrees. The man behind him waits for the joke.',x:'march',m:'silent'},
 {bg:c==='A'?'road':'square',day:1,still:1,a:[act_('lim3','ill',330,{c:'down'})],t:'There isn\'t one.',x:'slam',shake:1,m:'silent',rx:1},
 {bg:'square',a:[act_('har','pain',150,{c:'runw'}),act_('vik','pain',290,{c:'runw'}),act_('fai','pain',430,{c:'runw',prop:'bag'})],w:'fai',t:'LIM! LIM! SOMEBODY CALL... SIR!',x:['siren','march'],cam:'shakey',rx:1},
 {bg:'ward',a:[act_('lim3','sleep',320,{y:356})],t:'His body was over forty degrees for almost an hour. The kidneys go first.',x:'mon',m:'sad'},
 {bg:'ward',day:1,a:[act_('lim3','ill',320,{y:356})],w:'you',t:'Lim. Which side is the spleen?',x:'mon'},
 W_('lim3','...'),W_('lim3','Sorry, sir. Not today.'),nights()]:[
 {bg:'square',a:[act_('har','pain',150,{c:'runw'}),act_('lim3','sleep',300,{c:'carried',s:.44}),act_('vik','pain',450,{c:'runw'})],t:'They run with him. Nobody gave the order.',x:['siren','march'],m:'sad',cam:'shakey'},
 {bg:'ward',a:[act_('lim3','sleep',320,{y:356})],t:c==='RI'?'"Who put the ice on him?" the hospital doctor asks. "That\'s why he still has kidneys."':'"Another ten minutes," the hospital doctor says. He doesn\'t finish the sentence.',x:'mon'},
 {bg:'ward',day:1,a:[act_('lim3','normal',320,{y:356})],w:'lim3',t:'Sir. ...The nurse say the spleen is on the LEFT.',x:'mon'},
 {bg:'ward',day:1,a:[act_('lim3','happy',320,{y:356})],w:'lim3',t:'Two years, sir. I been lying on the wrong side.',cam:'in'}],

faizal:c=>[
 {bg:'clinic',a:[act_('fai','hurt',330,{prop:'bag'})],t:'The queue is finished. Faizal locks the clinic door. You have never seen him lock it.',x:'click',m:'silent'},
 LIMBAD(c)?W_('fai','Sir. ...It\'s the same as Hafiz.'):W_('fai','Sir. You looked at him. You really looked. ...Nobody looked at Hafiz.'),
 W_('fai','I have the key to the drawer. I always had it.'),
 {bg:'desk',t:'"Seen 0914:02. Out 0914:13."',x:'page',cam:'in',m:'silent'},
 {bg:'clinic',open:1,grey:.25,a:[act_('omo','normal',480),act_('haf','ill',250)],w:'fai',t:'He asked for water. I was standing right there, sir. I told him, "Faster lah bro, got people behind you."',m:'sad'},
 {bg:'chairs',one:1,a:[act_('haf','normal',150,{y:352})],w:'fai',t:'Three times a week, four hours. He is twenty. He still says thank you to the machine.',x:'mon'},
 {bg:'clinic',a:[act_('fai','hurt',330,{s:.62,y:352})],w:'fai',t:'The Keng Bible. I wrote it, sir. So that the next one will know how to make you listen.',cam:'in'},
 W_('fai','The funny parts is only so that people will keep it.')],
faiEnd:{
 A:()=>[{bg:'clinic',a:[act_('fai','hurt',330)],w:'fai',t:'...Same time tomorrow, sir?',m:'sad'},T_('He unlocks the door. Neither of you ever mentions it again. He puts the key in your mug.')],
 B:()=>[{bg:'door',t:'You take the last page, and make it the first thing anyone reads.',x:'page',m:'sad'},{bg:'door',a:[act_('vik','normal',90,{s:.42}),act_('aun','normal',185,{s:.4}),act_('fai','happy',480),act_('ong','normal',575,{s:.42})],w:'fai',t:'Hafiz will say the font is ugly.'}],
 C:()=>[{bg:'chairs',one:1,a:[act_('haf','normal',150,{y:352}),act_('fai','hurt',330)],w:'haf',t:'Wah. Two months. You die already or what?',m:'sad'},W_('fai','...Got queue, bro.'),{bg:'chairs',one:1,a:[act_('haf','happy',150,{y:352}),act_('fai','hurt',300)],w:'haf',t:'Faster lah. Got people behind you.',cam:'in'},T_('Faizal laughs so hard that he has to sit down. It takes a while before it sounds like laughing.')],
 X:()=>[{bg:'clinic',a:[act_('fai','hurt',330,{prop:'bag'})],w:'fai',t:'The kopi machine, sir. You must hit it on the left side.',m:'sad'},{bg:'clinic',open:1,a:[act_('fai','hurt',88,{s:.4,y:290})],t:'At the door he stops, from habit, to check if anyone is waiting.',cam:'in'}]},

bus:()=>[
 {bg:'bus',a:[act_('ama','normal',310,{s:.44,y:320})],t:'The bus stop opposite your camp. She has been here since the morning.',x:'rain',m:'sad'},
 W_('ama','My grandson is coming out today. He is a doctor. Very busy one.'),
 {bg:'bus',grey:.4,a:[act_('ama','hurt',310,{s:.44,y:320})],t:'Four buses stop. She stands up for each one.',x:'rain'},
 T_('The soup is still warm. She keeps checking.')],
free:()=>[]};

/* every faker you let off had a duty that night. Somebody did it. */
const nights=()=>G.loose>0?{bg:'gate',night:1,a:[act_('lim','sleep',320,{prop:''})],t:`He did ${Math.max(4,3+G.loose)} nights of guard duty in three weeks. ${G.loose===1?'One of them belonged':G.loose+' of them belonged'} to ${G.loose===1?'a man':'men'} you let off.`,x:'cricket',m:'silent',cam:'in'}:null;
SC.late=l=>{const id=l.id,H=He(id),h=he(id),hm=him(id);return l.c==='L'?[
 {bg:'ward',day:1,a:[act_(id,'normal',320,{y:356})],t:`"An hour earlier," the hospital doctor says, "and it's a drip and a nap." He isn't angry. That's worse.`,x:'mon',m:'sad'},W_(id,'...You came back, sir.')]:[
 {bg:'clinic',open:1,a:[act_(id,'ill',88,{s:.4,y:290,c:'sway'})],t:`${H} sits on the floor outside your door, close to the wall, so that ${h} won't block the queue.`,x:'tick',m:'silent'},
 {bg:'clock',t:`The men step over ${hm} to come in. You see every one of them.`,x:['tick','tick','tick']},
 {bg:'ward',a:[act_(id,'sleep',320,{y:356})],t:`When you open the door for ${hm}, ${h} has stopped answering.`,x:'mon',m:'sad'}]};
/* the scenes that close each day */
function dayScenes(L){const c=id=>{const x=(L.find(l=>l.id===id)||{}).c;return x==='L'||x==='N'?undefined:x},q=[];L.filter(l=>l.c==='L'||l.c==='N').forEach(l=>q.push(...SC.late(l)));if(G.day<6)q.push(...badScenes(L));const put=(id,f)=>{if(c(id)&&!(c(id)==='X'&&['haris'].includes(f)))q.push(...SC[f](c(id)).filter(Boolean))};
 put('har','haris');put('chu','chua');if(c('teo'))q.push(...SC.desNight(c('teo')).filter(Boolean));put('pri','priya');put('aun','aung');put('goh','goh');put('mum','mum');return q}

/* ---------- Faizal, alone, at the end ---------- */
function finale(){
 S.run=false;$('#asks').innerHTML='';$('#say').hidden=true;closeW('rec');const l=S.log.find(x=>x.id==='lim3'),c=l?l.c:'U',p=PEOPLE.fai;
 play([...badScenes(S.log.filter(x=>x.id!=='lim3')),...SC.lim(c).filter(q=>q&&!(c==='RX'&&q.rx)),...SC.faizal(c)],()=>{
  over(`<div class="when">One more</div><h1>What do you do?</h1>${talk('fai','hurt',['"You can report me, sir. I already packed."'])}<div class="choices">${[['A','Say nothing','"I didn\'t hear that."'],['B','Rewrite the rules with him','Start with the last page.'],['C','Send him to see Hafiz','He hasn\'t been in two months.'],['X','Report him','He wrote it. You know what the rules say.']].map(o=>`<button data-f="${o[0]}"><b>${o[1]}</b><span>${o[2]}</span></button>`).join('')}</div>`,'brief');
  document.querySelectorAll('[data-f]').forEach(b=>b.onclick=()=>{const k=b.dataset.f;S.log.push({id:'fai',i:S.i,k,c:k,o:p.out[k],x:0});G.flags.fai=k;$('#dlg').hidden=true;$('#dlg').innerHTML='';play(SC.faiEnd[k](),finish)})})}

/* ---------- endings ---------- */
const good_=1;
const ENDS={
best:{t:'Steady Lah, Doc',g:1,s:()=>[{bg:'gate',a:[act_('you','normal',320)],t:'There is no letter. There is no specialist place, not this year.',m:'sad'},
 {bg:'gate',a:[...men(4,50,62,322,.4,'happy',''),act_('you','caught',330,{s:.48}),act_('chu','happy',420,{s:.4}),act_('har','happy',500,{s:.4}),act_('pri','happy',590,{s:.42})],t:'On your last day the whole battalion is standing along the road. Nobody ordered it.',x:'horn'},
 {bg:'gate',a:[act_('lim','happy',320,{s:.62,y:350,prop:'drip'})],t:'Lim has reported sick to skip the parade. He is right at the front, on a drip.',cam:'in'},W_('lim','Sir! Today is SPLEEN!')]},
book:{t:'Book Out',g:1,s:()=>[{bg:'gate',a:[act_('you','sleep',320)],t:'The reports call you average. The letter is two lines long. One of them is your name.',m:'sad'},{bg:'home',a:[act_('ama','normal',430,{s:.52})],t:'It\'s Saturday. You take the stairs. She likes to listen for your walk.'},{bg:'home',a:[act_('ama','happy',400,{s:.62,y:346}),act_('you','happy',220,{s:.5})],w:'ama',t:'Ah Boy.',cam:'in'}]},
next:{t:'Next!',g:1,s:()=>[{bg:'clinic',a:[act_('you','normal',330)],t:'You didn\'t save everyone. You didn\'t break.',m:'sad'},{bg:'clinic',open:1,a:[act_('fai','happy',240),act_('que','act',430,{prop:'snorkel'})],t:'There is a Monday, and a queue, and someone with a duck. You put his mug away, and buy your own.'}]},
chairs:{t:'Two Chairs',s:()=>[{bg:'chairs',a:[act_('haf','normal',150,{y:352}),act_('lim3','normal',430,{y:352})],t:'Monday, Wednesday, Friday. Four hours. They always get the same two chairs.',x:'mon',m:'sad'},W_('haf','So what did you say to him? The doctor.'),W_('lim3','I said, "a bit giddy only."'),{bg:'chairs',a:[act_('haf','hurt',150,{y:352}),act_('lim3','hurt',430,{y:352})],w:'haf',t:'...Same.',m:'silent',cam:'in'},T_('You visit once. You stand outside for eleven seconds. Then you look at your watch, and go.')]},
drawer:{t:'Eleven Seconds',s:()=>[{bg:'clinic',a:[act_('you','sleep',330)],t:'The new medic is very efficient. You see forty men a day now. You are very good with the clock.',x:['tick','tick','tick'],m:'silent'},{bg:'stamp',t:'You stop reading the names.',x:'stamp',shake:1},{bg:'mug',t:'In March they post you out. Nobody says why. Someone locks your drawer.',m:'sad'},{bg:'clinic',open:1,a:[act_('nmo','normal',330)],w:'nmo',t:'Morning. I\'m the new MO. ...Whose mug is this?',cam:'in'}]},
half:{t:'Half-Mast',s:()=>[{bg:'square',a:[...men(4,50,62,320,.36,'normal',''),act_('goh','normal',470,{s:.52})],w:'goh',t:'Exercise Steady Tiger is only possible because every man here is...',m:'silent'},{bg:'square',a:[...men(4,50,62,320,.36,'caught',''),act_('goh','pain',440,{c:'down',s:.52})],t:'He doesn\'t finish the sentence.',x:'slam',shake:1},{bg:'square',a:[act_('fai','pain',300,{s:.5,prop:'bag'})],t:'Faizal does the compressions for thirty-one minutes. He doesn\'t stop when they tell him to.',x:'heart'},{bg:'office',t:'They find your letter on his desk. It is glowing. The signature is very shaky.',m:'sad'},{bg:'gate',a:[act_('sis','hurt',330,{art:{wear:'#22252a',hair:'bun',skin:'#dfae80'}})],t:'His daughter asks if anyone had noticed anything. Everyone looks at the ground. So do you.',cam:'in'}]},
visit:{t:'Visiting Hours',s:()=>[{bg:'nurse',grey:.35,a:[act_('ama','normal',320,{s:.54,y:340})],t:'The home is clean, and bright, and smells of nothing. She has a window.',m:'sad'},{bg:'nurse',grey:.35,a:[act_('ama','happy',320,{s:.54,y:340}),act_('you','normal',500)],w:'ama',t:'Nurse! This doctor is very kind. He comes every week to see me.'},W_('ama','Not like my grandson. So busy. Never come even once.'),{bg:'nurse',grey:.1,a:[act_('ama','normal',320,{s:.54,y:340}),act_('you','hurt',500)],w:'you',t:'...I\'m sure he wants to, Ah Ma.',cam:'in'}]},
nobody:{t:'Nobody Came',s:()=>[{bg:'clinic',open:1,a:[act_('you','normal',330)],t:'0845. You open the door. There is no queue. You wait.',x:'tick',m:'silent'},{bg:'clock',t:'Word has gone round. "Don\'t bother. He won\'t believe you."',x:['tick','tick','tick']},{bg:'bunk',a:[act_('ong','ill',320,{c:'sway'})],w:'ong',t:'I\'m okay. No need. He\'ll just say I drank Milo.',m:'sad'},{bg:'bunk',a:[act_('ong','sleep',330,{c:'down'})],t:'It was his appendix. They found him at dinner time, when he didn\'t come for dinner.',x:'slam'},T_('It was the first time he had not been lying.')]},
struck:{t:'Struck Off',s:()=>[{bg:'office',a:[act_('nmo','normal',430,{s:.46,y:318})],t:'Three letters. A room of very calm people. They read out the names slowly.',m:'silent'},...G.log.filter(l=>l.strike).slice(0,3).map(l=>({bg:'ward',a:[act_(l.id,'sleep',320,{y:356})],t:full(PEOPLE[l.id])+'.',x:'mon',m:'sad'})),{bg:'gate',a:[act_('you','hurt',320)],t:'You remember every one of their faces. That was never the problem. The problem was the clock.',cam:'out'}]},
viral:{t:'Trending',s:()=>[{bg:'black',t:'"ARMY DOCTOR: HOW MUCH FOR YOUR SON?"',x:['ping','ping','ping','ping'],m:'silent'},{bg:'fence',a:[act_('mdm','pain',200),act_('you','caught',430)],t:'It is on every phone in the country by lunch.',x:'ring',shake:1},{bg:'home',a:[act_('ama','happy',400,{s:.56})],w:'ama',t:'Ah Boy! You are on TV! I told the whole block!',m:'sad'},T_('She doesn\'t have her glasses on. You don\'t tell her.')]},
machine:{t:'MC Machine',s:()=>[{bg:'square',t:'0800. Exercise Steady Tiger. This is everybody.',x:'cricket',m:'silent'},{bg:'square',a:[act_('rav','pain',320)],w:'rav',t:'WHERE IS MY COMPANY?!',shake:1,x:'horn'},{bg:'bunk',lit:1,a:[act_('you','sleep',320)],t:'They post you to a store, to count blankets. The blankets are already counted. You sent nine men to do it.',m:'sad'},T_('One of the MCs you gave out was for someone who asked for help. You said "two days". You never asked what was wrong.')]},
fav:{t:'CO\'s Favourite',s:()=>[{bg:'office',a:[act_('you','happy',420,{s:.46,y:318})],t:'The letter is glowing. You get the specialist place. Everyone shakes your hand.',m:'sad'},{bg:'clinic',open:1,a:[act_('you','normal',330)],t:'On your last morning, there is no queue at all.',m:'silent'},{bg:'stairs',a:[act_('chu','ill',170,{s:.36,y:300})],t:'"Healthy battalion, Doc." They aren\'t healthy. They have just stopped coming.',cam:'in'}]},
keng:{t:'Keng King',s:()=>[{bg:'bunk',a:[act_('you','sleep',320)],t:'Thursday. You don\'t get up. You drink a hot Milo. You choose a leg. You remember which leg.',m:'sad'},{bg:'clinic',open:1,a:[act_('nmo','normal',330,{s:.6,y:348})],t:'The queue is long. There is a new MO at your desk, tired already. She is looking at the clock.',x:['tick','tick']},W_('nmo','Yes? What\'s wrong with you?'),{bg:'black',t:'You open your mouth. For the first time, you don\'t know if you\'re lying.',m:'silent'}]}};
const found_=()=>{try{return JSON.parse(localStorage.getItem('reportsick_endings'))||[]}catch(e){return []}};
