/* Hands on the patient: tools you pick up, what each man does about it, and evidence you throw. */

/* hot: the business end of the picture, out of 64. def: where it goes for people without a mouse. */
const TOOLS={
 temp:{n:'Thermometer',c:2,hot:[6,58],def:'mouth'},
 pulse:{n:'Stethoscope',c:2,hot:[51,28],def:'chest'},
 look:{n:'Magnifier',c:1,hot:[26,26]},
 ham:{n:'Hammer',c:1,hot:[12,22],def:'legR'},
 puff:{n:'Curry puff',c:1,hot:[10,36],def:'mouth'},
 note:{n:'$2 note',c:1,hot:[32,33],def:'footL'},
 loud:{n:'Loudhailer',c:1,hot:[4,32],def:'ear',day:3},
 ice:{n:'Ice pack',c:1,hot:[32,34],def:'forehead',day:6},
 call:{n:'Call his bunk',c:5}};

const rx=p=>Object.assign({},DEF,p);
const PICK=a=>a[Math.floor(Math.random()*a.length)];
/* what anyone says when you do something silly */
const SILLY={
 hand:{nose:['Boop.','Sir. Why.','Is this medical, sir?'],eye:['Sir, that one my EYE.'],cheek:['Soft, right, sir?'],ear:['Hello? Hello?'],head:['Nice to rub, right, sir?'],forehead:['Sir, I\'m not a button.'],mouth:['Mmf.'],chest:['Sir, respectfully.'],armR:['I got gym one, sir.'],armL:['I got gym one, sir.'],legR:['Sir, buy me kopi first.'],legL:['Sir, buy me kopi first.'],footR:['Combat boot, sir.'],footL:['Combat boot, sir.'],bellyR:['*jiggle*'],bellyL:['*jiggle*']},
 ham:{head:['OW! SIR, THAT ONE SKULL!','AGAIN?!','I report you ah, sir.'],face:['SIR! MY FACE!','I still need that, sir!'],leg:['WAH! Leg got own mind, sir!'],other:['I\'m not a nail, sir!','Oof.']},
 temp:{nose:['Sir. Wrong hole.'],eye:['NO NO NO NO.'],other:['Sir, I am not a turkey.']},
 pulse:{mouth:['Testing, testing. One two three.'],nose:['Can hear my sinus?'],other:['That part got nothing to say, sir.']},
 puff:{other:['Mouth is up here, sir.']}};
const NO=['*it bounces off his face* Sir, for what?','*it bounces off his face* That one just a fact, sir.','*it bounces off his face* You slept enough or not, sir?'];

/* ---------- evidence cards ---------- */
function card(id,ic,label){if(!label||S.cards.some(c=>c.id===id))return;S.cards.push({id,ic,label});SND.play('note');cards(id)}
function cards(fresh){
 $('#cards').innerHTML=S.cards.map(c=>`<button class="card ${c.done?'done':''} ${c.id===fresh?'new':''}" data-c="${c.id}">${ico(c.ic)}<span>${c.label}</span></button>`).join('')||'<p>No evidence yet. Go and bother him.</p>';
 const l=$('#cards');l.scrollLeft=l.scrollWidth}
function tray(){
 $('#tray').innerHTML=Object.entries(TOOLS).filter(([k,t])=>(!t.day||t.day<=G.day)&&!(k==='puff'&&G.cut)).map(([k,t])=>`<button data-g="${k}" ${k==='call'&&S.used.call?'disabled':''}>${ico(k)}<b>${t.n}</b><small>${t.c} min</small></button>`).join('')+`<button data-g="kopi">${ico('kopi')}<b>Kopi</b><small>Free</small></button>`}

/* ---------- results ---------- */
function first(k,c){if(S.used[k])return false;S.used[k]=1;spend(c);return true}
function say(l,f){const s=S;speak(full(P()),l,f);clearTimeout(say.t);if(f&&f!==S.base)say.t=setTimeout(()=>{if(S===s&&S.face===f){S.face=S.base;scene()}},2600)}
/* a thermometer, stethoscope or magnifier has rested long enough on z */
function settle(k,z){
 const p=P(),r=rx(p);
 if(k==='temp'){
  if(z==='mouth'){first('temp',2);SND.play('beep');card('temp','temp','Mouth: '+r.temp+'°C');return}
  if(z==='cool'){if(!r.cool)return;card('cool','temp','Then it fell to '+r.cool);say('...Eh.','caught');return}
  if(['forehead','ear','armR','armL'].includes(z)){first('fore',2);SND.play('beep');const v=r.cool||r.temp;card(r.cool?'fore':'temp','temp',(z==='forehead'?'Forehead: ':z==='ear'?'Ear: ':'Armpit: ')+v+'°C');return}
  return say(PICK((SILLY.temp[z]||SILLY.temp.other)))}
 if(k==='pulse'){
  if(z==='chest'){first('pulse',2);if(r.chest)speak('His chest',r.chest);card('pulse','pulse','Pulse: '+r.pulse+(r.pulse>110?', too fast':r.pulse<85?', calm':''));return}
  if(z==='head'||z==='forehead'){SND.play('look');return speak('You can hear him thinking',r.think)}
  if(z.startsWith('belly')){SND.play('growl');return speak('His stomach',r.belly)}
  return say(PICK(SILLY.pulse[z]||SILLY.pulse.other))}
 if(k==='look'){if(first('mark',1)){card('mark','look',r.mark[0]);say(r.mark[1],r.mark[2])}}}
/* a quick action on z */
function strike(k,z){
 const p=P(),r=rx(p),pain=r.pain&&r.pain[z];
 if(k==='hand'){if(!z)return;if(pain){ouch(pain,p);return}SND.play('boop');if(z.startsWith('belly'))act('jiggle',500);return say(PICK(SILLY.hand[z]))}
 if(k==='ham'){if(!z)return;first('ham'+z,1);SND.play('bonk2');
  if(z==='head'||z==='forehead'){S.bump=Math.min(3,S.bump+1);act('squash',400);return say(SILLY.ham.head[S.bump-1],'pain')}
  if(pain){ouch(pain,p);return}
  if(/leg|foot/.test(z)){act('kick'+z.slice(-1),600);return say(SILLY.ham.leg[0],'caught')}
  act('squash',400);return say(PICK(/nose|eye|mouth|cheek|ear/.test(z)?SILLY.ham.face:SILLY.ham.other),'pain')}
 if(k==='loud'){if(!z)return;first('loud',1);SND.play('horn');burst(r.shout||'CANTEEN GOT CHICKEN RICE!');const s=S,[l,c,f]=r.loud;setTimeout(()=>{if(S!==s||P()!==p)return;act('jump',500);say(l,f);card('loud','loud',c)},CALM?0:500);S.wait=0;return}
 if(k==='ice'){if(!z)return;first('ice',1);SND.play('slurp');if(p.id==='lim3'){say('...Cold. Shiok, sir. *his eyes focus, for a second*','hurt');card('ice','ice','Cooling him down');return}return say(PICK(['SHIOK! ...I mean, I\'m sick, sir.','Cold cold cold cold!','For my drink, sir?']),'caught')}
 if(k==='puff'){if(z!=='mouth'&&z!=='nose'&&z!=='cheek'){return z&&say(SILLY.puff.other[0])}
  first('puff',1);const [l,c,f]=r.puff;if(f==='happy')SND.play('crunch');else if(f==='ill')SND.play('growl');act(f==='ill'?'mv-sway':'jump',900);say(l,f);card('puff','puff',c);return}
 if(k==='note'){first('note',1);const [l,c,mv,f]=r.note;SND.play('page');
  const n=$('#floor');n.innerHTML=`<g transform="translate(330 484)"><g class="fall"><svg width="56" height="56" viewBox="0 0 64 64">${ICO.note}</svg></g></g>`;
  const s=S;setTimeout(()=>{if(S!==s)return;if(mv){act('mv-'+mv,1100);SND.play(mv==='dive'?'slam':'move');setTimeout(()=>n.innerHTML='',450)}say(l,f||(mv==='dive'?'happy':undefined));card('note','note',c)},CALM?0:480)}}
function ouch(x,p){SND.play(p.truth==='sick'?'growl':'yelp');act('squash',400);say(x[0],p.truth==='sick'?'ill':/Hehe|jiggle/.test(x[0])?'happy':/^\.\.\.Oh|^Ow[. ,]/.test(x[0])?'act':p.id==='aun'?'hurt':'pain');card('pain','hand',x[1])}
function throwCard(id){
 const p=P(),r=rx(p),c=S.cards.find(x=>x.id===id);if(!c)return;
 burst();const soft=r.soft&&r.soft[id];
 if(r.hit.includes(id)){S.found=true;S.base=r.mood||(r.confess?'hurt':'normal');c.done=true;SND.play(r.confess||r.mood==='hurt'?'sad':'sting');if(r.confess)confess();else say(r.say,r.mood||'caught')}
 else if(soft){c.done=true;if(soft[2])S.found=true;SND.play('sad');say(soft[0],soft[1])}
 else if(r.yes&&r.yes.includes(id)){c.done=true;if(Array.isArray(r.found)&&r.found.includes(id))S.found=true;SND.play('sad');say(r.yesay||'Ya, sir. That one is what I\'m saying.',p.truth==='sick'?'ill':'hurt')}
 else{setTimeout(()=>SND.play('bonk'),450);act('squash',350);spend(1);say(PICK(NO))}
 cards();if(!$('#w-mc').hidden)mc();spend(1)}
function callBunk(){if(!first('call',5))return;if(G.quiet){SND.play('ring');S.wait=CALM?0:900;speak('On the phone','...Don\'t know, sir. *click*');return tray()}const r=rx(P());SND.play('ring');S.wait=CALM?0:900;speak('On the phone',r.call[0]);card('call','call',r.call[1]);tray()}
let sips=0;
function kopi(){SND.play('slurp');sips++;speak('CPL Faizal (medic)',['Sir, that one my kopi.','Sir.','...You enjoy, sir.','I buy another one, sir. You pay.'][Math.min(3,sips-1)])}

/* ---------- your hand ---------- */
let H=null;/* what you hold: {k, el, from, moved, z, t0, stage} */
const pt=(x,y)=>{const m=$('#spot').getScreenCTM().inverse();return{x:m.a*x+m.c*y+m.e,y:m.b*x+m.d*y+m.f}};
function grab(k,e){
 drop();const isCard=k.startsWith('card:'),el=$('#held');
 el.innerHTML=isCard?S.cards.filter(c=>c.id===k.slice(5)).map(c=>`<div class="card">${ico(c.ic)}<span>${c.label}</span></div>`)[0]:ico(k)+(k==='temp'?'<output></output>':k==='pulse'?'<output></output>':'');
 el.className=isCard?'c':k;el.hidden=false;H={k,el,x0:e.clientX,y0:e.clientY,moved:false,z:'',t0:0,stage:0,hot:isCard?[50,30]:TOOLS[k].hot};move(e);document.body.classList.add('holding')}
function drop(){if(!H)return;H.el.hidden=true;H=null;drop.t=performance.now();document.body.classList.remove('holding');const m=$('#lensmark');if(m)m.style.opacity=0;$('#who')&&$('#who').classList.remove('scared')}
function move(e){
 const svg=$('#spot');if(!svg)return;const q=pt(e.clientX,e.clientY);
 /* his eyes follow you */
 const dx=Math.max(-1,Math.min(1,(q.x-160)/150)),dy=Math.max(-1,Math.min(1,(q.y-150)/170));document.querySelectorAll('#who .pup').forEach(x=>x.setAttribute('transform',`translate(${dx*x.dataset.r} ${dy*x.dataset.r})`));
 if(!H)return;
 const sc=H.k.startsWith('card:')?1:84/64;H.el.style.transform=`translate(${e.clientX-H.hot[0]*sc}px,${e.clientY-H.hot[1]*sc}px)`;
 if(Math.hypot(e.clientX-H.x0,e.clientY-H.y0)>10)H.moved=true;
 if(!P()||S.leaving)return;
 const z=zone(P(),q.x,q.y);if(z!==H.z){H.z=z;H.t0=performance.now();H.stage=0;const o=H.el.querySelector('output');if(o)o.textContent=''}
 $('#who').classList.toggle('scared',H.k==='ham'&&q.y<250&&Math.abs(q.x-160)<170);
 if(H.k==='look'){const m=spots(P())[P().mark[3]],near=Math.hypot(q.x-160-m[0],q.y-m[1])<44;$('#lensmark').style.opacity=near?1:0;if(near){if(!H.near)H.near=performance.now()}else H.near=0}}
/* tools that need holding still */
setInterval(()=>{
 if(!H||!P()||S.leaving||!$('#print').hidden)return;const now=performance.now(),ms=now-H.t0,r=rx(P()),o=H.el.querySelector('output');
 if(H.k==='look'){if(H.near&&now-H.near>380)settle('look');return}
 if(!H.z)return;
 if(H.k==='temp'){const ok=['mouth','forehead','ear','armR','armL'].includes(H.z),goal=H.z==='mouth'?r.temp:(r.cool||r.temp);
  if(ok){let v=35+(goal-35)*Math.min(1,ms/1100);if(H.z==='mouth'&&r.cool&&ms>1900)v=goal-(goal-r.cool)*Math.min(1,(ms-1900)/1100);o.textContent=v.toFixed(1);if(H.stage===0&&ms>300&&H.z==='mouth'&&!H.mmf){H.mmf=1;say('Mmmf, hhir.')}}
  if(H.stage===0&&ms>(ok?1150:450)){H.stage=1;settle('temp',H.z)}
  if(H.stage===1&&H.z==='mouth'&&r.cool&&ms>3050){H.stage=2;settle('temp','cool')}}
 if(H.k==='pulse'){const chest=H.z==='chest';if(chest){const g=60000/r.pulse;if(now-(H.beat||0)>g){H.beat=now;SND.play('lub');o.textContent='♥ '+(ms>900?r.pulse:'--');H.el.classList.remove('thump');void H.el.offsetWidth;H.el.classList.add('thump')}}
  if(H.stage===0&&ms>(chest?1500:450)){H.stage=1;settle('pulse',H.z)}}},50);

function apply(e){/* use what you hold at the pointer */
 const q=pt(e.clientX,e.clientY),z=zone(P(),q.x,q.y),k=H.k;
 if(k.startsWith('card:')){if(z){const id=k.slice(5);drop();fly(id,e)}return}
 if(k==='ham'&&z){H.el.classList.remove('swing');void H.el.offsetWidth;H.el.classList.add('swing');strike(k,z)}
 else if((k==='loud'||k==='ice')&&(z||Math.abs(q.x-160)<210)){drop();strike(k,z||'ear')}
 else if(k==='puff'&&z){strike(k,z);if(z==='mouth')drop()}
 else if(k==='note'&&(z||q.y>300)){drop();strike(k,z)}}
function fly(id,e){
 if(CALM)return throwCard(id);
 const c=S.cards.find(x=>x.id===id),b=$('#spot').getScreenCTM(),tx=b.a*160+b.e,ty=b.d*170+b.f,el=document.createElement('div'),s=S;
 el.className='card flying';el.innerHTML=ico(c.ic);document.body.append(el);SND.play('whoosh');
 const x=e.clientX||tx,y=e.clientY||innerHeight;el.animate([{transform:`translate(${x-40}px,${y-30}px) rotate(0)`},{transform:`translate(${tx-40}px,${ty-30}px) rotate(540deg) scale(.7)`}],{duration:190,easing:'ease-in'});
 setTimeout(()=>{el.remove();if(S===s)throwCard(id)},190)}

/* pick up: press and drag, or click once to carry and click again to use */
document.addEventListener('pointerdown',e=>{
 const b=e.target.closest('[data-g],[data-c]');
 if(b&&!b.disabled&&P()&&!S.leaving){const k=b.dataset.g||'card:'+b.dataset.c;if(k==='call'||k==='kopi')return;e.preventDefault();SND.play('click');if(H&&H.k===k)return drop();grab(k,e);H.fresh=true;return}
 if(!H)return;
 if(!e.target.closest('#scene')||e.target.closest('#asks'))return drop();
 H.using=true;apply(e)});
document.addEventListener('pointermove',move);
document.addEventListener('pointerup',e=>{if(!H)return;if(H.using){H.using=false;return}if(H.fresh){H.fresh=false;if(H.moved){const k=H.k;apply(e);if(H&&H.k===k)drop()}}});
document.addEventListener('pointercancel',drop);
addEventListener('keydown',e=>{if(e.key==='Escape')drop()});
/* keyboard: Enter on a tool uses it in the usual place */
document.addEventListener('click',e=>{
 const b=e.target.closest('[data-g],[data-c]');if(!b||b.disabled||!P()||S.leaving)return;const k=b.dataset.g;
 if(k==='call')return callBunk();if(k==='kopi')return kopi();if(e.detail!==0)return;
 if(b.dataset.c)return fly(b.dataset.c,{});
 if(k==='temp'){settle(k,'mouth');if(rx(P()).cool)setTimeout(()=>settle(k,'cool'),1800)}else if(k==='pulse'||k==='look')settle(k,TOOLS[k].def);else strike(k,TOOLS[k].def)});
/* bare hands: poke him, or the lizard */
document.addEventListener('click',e=>{
 if(!e.target.closest('#scene')||!P()||S.leaving||H||e.target.closest('button,#say')||performance.now()-(drop.t||0)<400)return;
 if(e.target.closest('#cicak'))return lizard(e);
 const q=pt(e.clientX,e.clientY),z=zone(P(),q.x,q.y);if(z)strike('hand',z)});

/* ---------- the clinic lizard: wanders, drops its tail when poked, grows it back ---------- */
const LZ={x:470,y:340,a:-30,busy:0,n:0};
function lizTo(x,y,ms){const l=$('#cicak .liz');if(!l)return;const a=Math.atan2(y-LZ.y,x-LZ.x)*180/Math.PI;let d=(a-LZ.a)%360;if(d>180)d-=360;if(d<-180)d+=360;LZ.a+=d;LZ.x=x;LZ.y=y;l.style.transition=CALM?'none':`transform ${ms}ms linear`;l.style.transform=`translate(${x}px,${y}px) rotate(${LZ.a}deg)`;l.classList.add('run');clearTimeout(LZ.t);LZ.t=setTimeout(()=>l.classList.remove('run'),ms)}
const lizSpot=()=>[420+Math.random()*125,292+Math.random()*92];
setInterval(()=>{if(CALM||document.hidden||Date.now()<LZ.busy||Math.random()<.45)return;lizTo(...lizSpot(),1700)},3200);
function lizard(){
 const c=$('#cicak'),l=$('#cicak .liz');if(Date.now()<LZ.busy)return;LZ.busy=Date.now()+1500;LZ.n++;SND.play('yelp');
 if(!c.classList.contains('notail')){c.classList.add('notail');
  $('#lizfall').innerHTML=`<g transform="translate(${LZ.x} ${LZ.y})"><g class="dropped"><path d="M-22 0q11-9 22 0t22 0" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path d="M-22 0q11-9 22 0t22 0" fill="none" stroke="#d9b36a" stroke-width="5" stroke-linecap="round"/></g></g>`;
  setTimeout(()=>{$('#lizfall').innerHTML=''},3600);clearTimeout(LZ.g);LZ.g=setTimeout(()=>c.classList.remove('notail'),16000)}
 let s=lizSpot();while(Math.hypot(s[0]-LZ.x,s[1]-LZ.y)<60)s=lizSpot();lizTo(...s,260);
 pop('CPL Faizal (medic)',['Sir, please. The lizard has been here longer than you.','Sir. He has a name. It\'s Staff Sergeant.','Sir, there is a queue.','He is the only one here who never reports sick, sir.'][Math.min(3,LZ.n-1)])}
