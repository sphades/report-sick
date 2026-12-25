/* What a wrong stamp costs: slips and fines, men who come back on the floor, copycats tomorrow, and Lim's guard duty. */
const okFor=p=>p.good||(p.truth==='keng'?['A','X']:p.truth==='sick'?['C','R']:p.truth==='well'?['A']:[]);
/* loose: a faker got rest. over: a healthy man got rest. charged: an honest man was charged. missed: someone who needed you didn't get it. */
function wrongKind(l){const p=PEOPLE[l.id],good=okFor(p).includes(l.c);
 if(p.truth==='keng')return 'BCR'.includes(l.k)?'loose':'';
 if(good||['teo','teo1','mum','fai'].includes(l.id))return '';
 if(l.k==='X')return 'charged';
 if(p.truth==='well')return 'CR'.includes(l.k)?'over':'';
 return p.truth==='sick'||p.truth==='hide'?'missed':''}
const she=id=>['pri','mum'].includes(id),He=id=>she(id)?'She':'He',he=id=>she(id)?'she':'he',him=id=>she(id)?'her':'him';

/* the next morning: everyone who heard that it works */
const COPY={ong:'Four recruits with brown tongues.',vik:'Two men sharing one crutch.',lim:'Three men arguing about which side the spleen is on.',sin:'Nine umbrellas.',koh:'Six edited MCs. One is dated the year 2206.',lim2:'Two men who have forgotten each other.',zul:'A whole row of men holding up signs.',lau:'Five fathers with strokes. One of them is somebody\'s mother.',two:'One extremely wide man.',jon:'Somebody from "Norway". It is Yishun.',arj:'A bed. There may be someone in it.',que:'Ducks.'};
/* what you hear if you send the wrong man away */
const HINT_={har:'Sir, 3SG Haris is holding on to the wall. I just saying.',chu:'Sir, PTE Chua is sitting on the stairs. He says he\'s only resting.',dec:'Sir, the toilet paper man is shaking. I don\'t think it\'s the draught.',pri:'Sir. 3SG Priya is standing very still.',aun:'Sir, the boy is still at the bottom of the stairs.',goh:'Sir, the CO\'s car hasn\'t moved.',bal:'Sir, Uncle Bala is trying to put on the boot. There is screaming.',lim3:'Sir... Lim walked into the door.'};
/* who comes back on the floor */
const DOWN={
 chu:{t:'He got as far as the stairs. There is vomit, and he is apologising for it.',x:'The guardroom is on the phone. He is on their floor. He is apologising.',L:'Collapsed on the clinic stairs. You left the queue and ran. The hospital says an hour earlier and it would have been a drip and a nap. He was in for six days.',N:'Collapsed on the clinic stairs. You finished the queue first. He is in the ICU. His mother has asked for your full name, and what you were doing.'},
 pri:{t:'She is on the parade square, in front of forty people. She isn\'t shouting.',x:'She fell in the guardroom, in the middle of telling them off.',L:'Collapsed on the parade square. You got there before the ambulance and told them "dengue". That word saved her two days. She lost a lot of blood anyway.',N:'Collapsed on the parade square. She lay there for as long as your queue took. Dengue, and a lot of blood. She doesn\'t run any more.'},
 dec:{t:'He is on the corridor floor. His hand has gone dark, and the toilet paper is soaked through.',x:'The policemen have unwrapped him, and gone very quiet. His hand is dark.',L:'Blood poisoning, from a sardine can. You held his hand up the whole way there. He kept all his fingers. Just.',N:'Blood poisoning, from a sardine can. He waited until your queue was done. He lost two fingers. He used to play the guitar.'}};

let slipT;
function slip(head,body,pen){const d=$('#slip');d.innerHTML=`<b>${head}</b><p>${body}</p><em>${pen}</em>`;d.hidden=false;d.style.animation='none';void d.offsetWidth;d.style.animation='';SND.play('print');clearTimeout(slipT);slipT=setTimeout(()=>d.hidden=true,7500);d.onclick=()=>d.hidden=true}
const bill=t=>(S.costs=S.costs||[]).push(t);
function fine(n){const f=Math.min(G.cash,n);G.cash-=f;return f}

/* runs once, as soon as he has left the room. True: it takes over, and calls next() later */
function aftermath(){
 const l=S.log[S.log.length-1];
 if(l&&!l.done){l.done=1;const p=PEOPLE[l.id],w=wrongKind(l),n0=G.wrong;if(w&&!['lim3','goh'].includes(l.id))G.wrong+=w==='charged'?2:1;const left=STEPS[Math.min(2,G.rank)]-G.wrong,warn=G.wrong===n0?'':left>0?` ${left} more and you ${G.rank<2?'lose a rank':'go to detention barracks'}.`:` That was one too many. HQ will see you tonight.`;
  if(w==='loose'||w==='over'){
   if(w==='loose'){G.loose++;G.copy.push(l.id)}G.slips++;const n=G.slips===1?0:Math.min(60,G.slips*10),f=n?fine(n):0;
   slip('WRONG ISSUE',`${full(p)}, ${LABEL[l.k].toLowerCase()}. Seen just now: ${w==='over'?'perfectly healthy. He told you so himself.':winOf(p,l.k).replace('Through the window: ','')}`,n?`Fine: $${f}. You have $${G.cash} left.${warn}`:'First warning. After this, you pay.'+warn);
   if(f)bill(`<b>-$${f}</b> Fine for ${full(p)}'s ${l.k==='B'?'light duty':l.k==='C'?'MC':'ambulance'}.`)}
  if(w==='charged'){G.extra++;const f=fine(50);slip('REDRESS OF WRONG',`${full(p)} was telling the truth.`,`One extra duty. $${f} from your pay.${warn}`);bill(`<b>1 extra duty, -$${f}</b> You charged ${full(p)}, who wasn't lying.`)}
  if((w==='missed'||w==='charged')&&HINT_[l.id]){if(w==='missed')setTimeout(()=>pop('CPL Faizal (medic)',HINT_[l.id]),900);if(DOWN[l.id])(S.down=S.down||[]).push({l,at:S.i})}
  if(l.id==='teo'&&(l.c==='C'||l.c==='BS'))G.loose++}
 /* somebody you sent away comes back, one patient later or at the end */
 const last=S.i===S.list.length-1||S.closed,k=(S.down||[]).findIndex(d=>last||S.i>d.at);if(k<0)return false;
 manDown(S.down.splice(k,1)[0].l);return true}

function manDown(l){
 const p=PEOPLE[l.id],D=DOWN[l.id],s=S,late=S.closed||S.t>=END-12||S.i===S.list.length-1;S.run=false;$('#slip').hidden=true;$('#balloon').hidden=true;$('#asks').innerHTML='';$('#say').hidden=true;$('#print').hidden=true;
 burst('MAN DOWN!');SND.play('siren');
 setTimeout(()=>{if(S!==s)return;S.mood='sad';
  over(`<div class="when">Somebody is shouting in the corridor</div><h1>MAN DOWN</h1><div class="talkrow">${portrait(p,'ill')}<div><p><b>${full(p)}.</b> You stamped ${him(l.id)} "${nice(l.k)}".</p><p>${l.k==='X'?D.x:D.t}</p></div></div>
  <div class="choices"><button data-m="L"><b>Drop everything and run</b><span>${late?'You go with the ambulance. You sign an extra for leaving your post.':'It costs 12 minutes. The queue waits.'}</span></button><button data-m="N"><b>Finish the queue first</b><span>"Tell ${him(l.id)} to wait."</span></button></div>`,'brief down');
  document.querySelectorAll('[data-m]').forEach(b=>b.onclick=()=>{const k=b.dataset.m;l.c=k;l.o=D[k];S.mood='';$('#dlg').hidden=true;$('#dlg').innerHTML='';
   if(k==='L'){if(late){G.extra++;bill(`<b>1 extra duty</b> You left your post to save ${full(p)}.`)}else{spend(12);bill(`<b>-12 minutes</b> You ran to ${full(p)}.`)}SND.play('march')}
   else{G.wrong++;SND.play('sad');bill(`<b>${full(p)}</b> waited on the floor while you finished.`)}
   S.run=true;next()})},CALM?0:1050)}

/* the morning after */
function morning(){
 const L=[],n=G.copy.length*4;if(G.copy.length){L.push(`<b>${n} minutes gone before you start.</b> Word got out about who you let off. In the queue today: ${G.copy.map(id=>COPY[id]).join(' ')}`)}
 G.cut=G.co<36;if(G.cut)L.push('<b>No curry puffs.</b> The CO has cut your budget, "until the numbers improve".');
 G.quiet=G.men<36;if(G.quiet)L.push('<b>The bunks have stopped picking up your calls.</b> They have heard what happens to people who talk to you.');
 if(G.day===6){const t=Math.max(4,3+G.loose);PEOPLE.lim3.call=[`He did guard duty ${t} nights in three weeks, sir. He say don't tell you.`,`${t} nights of guard duty`]}
 G.copy=[];return L}
const lostTime=()=>G.copy.length*4;
