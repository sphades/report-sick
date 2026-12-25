/* One sick parade: who is in the room, the clock, the PC, the certificate and the stamp. */
const TODAY=()=>new Date(2026,0,[12,12,15,19,22,26,29][G.day]),END=600;
const dmy=d=>[d.getDate(),d.getMonth()+1,d.getFullYear()].map(n=>String(n).padStart(2,'0')).join('/');
const plus=n=>{const d=TODAY();d.setDate(d.getDate()+n);return dmy(d)};
const hhmm=t=>String(Math.floor(t/60)).padStart(2,'0')+String(Math.floor(t%60)).padStart(2,'0');
const EXC=['Heavy Loads',RMJ,'Upper & Lower Limb','Prolonged Standing','Prolonged Sitting','Grenades & Explosives','Handling of Firearms','Live firing, firing of blanks','Sharps','Stay In','Night Duty','Haircut','Covered Footwear','No.4 Uniform','Sunlight','Grass','Aircon','Working in Non-Aircon Environment','Admin Work','Thinking','Punishment'];
const JOKE={'Thinking':'His Excuse (Thinking) was noted at Battalion HQ. Three officers have since applied for it.','Grass':'Because of Excuse (Grass), two bunk mates now carry him across the field like a king.','Sunlight':'Because of Excuse (Sunlight), he attends morning parade from inside a cupboard.','Haircut':'Because of Excuse (Haircut), Encik Wong has stopped sleeping.','Punishment':'He laminated the Excuse (Punishment) and wears it on a lanyard.','No.4 Uniform':'He reported to parade in a towel. Technically allowed.','Admin Work':'Excused from admin work, he was asked to fill in a form about it.'};
const BEG={'Thinking':'That one I really need, sir.','Grass':'Sir, how you know?','Haircut':'Encik will cry, sir.','Sunlight':'I burn easily, sir. Emotionally.','Aircon':'Then I go where, sir?','Punishment':'Sir. You are a legend.','Covered Footwear':'Slippers, sir?!','Admin Work':'Even better.','Prolonged Sitting':'So I stand?','Prolonged Standing':'So I sit?','No.4 Uniform':'Then I wear what, sir?'};
const LABEL={A:'FIT FOR DUTY',B:'LIGHT DUTY',C:'MEDICAL LEAVE',R:'REFERRED',X:'CHARGED'};
const HAND=[[1,'Fever','A real fever pushes the pulse up too. Hot drinks fool a thermometer for a few minutes. Keep it in.'],[1,'Sprained ankle','Swells within hours. The limp stays on one side.'],[1,'Spleen','Upper LEFT side of the belly. Everybody forgets this.'],[1,'Stress fracture','Pain at one exact spot on the bone. Stop all running, or send for X-ray. Soldiers hide this one.'],[2,'Outside MCs','Check the date, the clinic and its opening hours.'],[3,'Infected cut','Fever from a small wound is not small. Never send it to the field.'],[3,'Dengue','High fever, red spots, belly pain, dizzy when standing. Mosquitoes nearby. Hospital, today.'],[4,'Gout','One toe, red and shining. It cannot go into a boot.'],[4,'Heart','Chest pain that spreads to the left arm. Fast pulse. Rank makes no difference. Hospital, now.'],[6,'Heatstroke','Over 40. Skin hot and DRY. Confused. Stops joking. Cool him down FIRST, then hospital. Minutes matter.'],[1,'Reasons','A reason to lie is not proof of a lie.']];
const BIB=[[1,'bb_milo','Fever 1:1','Drink one hot Milo before the thermometer. Not in front of the MO, idiot.'],[1,'bb_ankle','Ankle 2:4','Choose one leg. REMEMBER WHICH LEG.'],[1,'bb_spleen','Organs 3:16','Choose an organ nobody can find. The MO also cannot find.'],[1,'bb_back','Back 6:1','Back is the king of pains. No X-ray can call you a liar.'],[2,'bb_night','Eyes 4:9','Say you cannot see at night. The MO only works in the day.'],[2,'bb_vomit','Stomach 4:2','Say vomit whole night. Nobody can check.'],[2,'bb_mc','Paper 5:9','Edit the PDF. Use the same font. SAME FONT.'],[3,'bb_mem','Memory 7:7','Forget everything. Especially your name.'],[3,'bb_voice','Voice 8:3','Lose your voice. Cannot talk means cannot be asked.'],[3,'bb_wrap','Wrapping 9:2','More bandage, more belief.'],[4,'bb_fam','Family 10:3','Say your father is sick. This one, he believes.'],[5,'bb_mum','Last resort 11:1','Send your mother.'],[6,'bb_sleep','Sleep 12:4','If you are always asleep, nobody can ask you questions.'],[6,'bb_lung','Lungs 13:5','Duck.'],[1,'bb_real','Last page','If you are really sick, don\'t act. Tell him the exact time it started. Make him write it down. They never wrote it down for my friend.']];
const CONFESS=['Sir, I don\'t want to lie to you already. My eyes are okay. My back also was okay.','My father had a stroke. At night I cook, until three. Pay the rent. Pay my sister\'s poly.','You don\'t let me go, I also must go.'];
const AFTER=[['There is official help for this.','I know, sir. Need forms, need my father\'s papers, need everybody to know. Six weeks. The landlord say Friday.'],['Why are you telling me this?','Then I tell who, sir?'],['Who covers your guard duty?','Lim, sir. The spleen one. He say okay. He say he always sick anyway.']];

let S={i:-1,list:[],t:525,span:75,face:'normal',log:[],unseen:[],cards:[],chat:[],used:{},bump:0};
const P=()=>S.list[S.i];
function fresh(){const list=DAYS[G.day].list.map(id=>PEOPLE[id]),span=Math.max(list.length*9,list.length*15+(G.bonus||0)-lostTime());G.bonus=0;
 S={list,span,i:-1,t:END-span,run:false,closed:false,cards:[],bump:0,used:{},found:false,confessed:false,face:'normal',line:'',who:'',f:null,log:[],unseen:[],chat:[],unread:0,sent:0,z:10,paused:false,called:false}}
function full(p){return (p.rk+' '+p.n).trim()}
function spend(n){if(S.closed)return;cost(n);S.t=Math.min(END,S.t+n);after()}
function pop(who,text){const b=$('#balloon');b.hidden=false;b.innerHTML=`<b>${who}</b><br>${text}`;clearTimeout(pop.t);pop.t=setTimeout(()=>b.hidden=true,8000)}
function after(){
 const M=DAYS[G.day].msgs,gone=S.t-(END-S.span);
 while(S.sent<M.length&&gone>=M[S.sent][0]){const m=M[S.sent++];SND.play('ping');S.chat.unshift(m);S.unread++;pop(m[1],m[2]);chat();task()}
 const c=DAYS[G.day].call;if(c&&!S.called&&P()&&gone>=c.at){S.called=true;ringing(c)}
 if(S.t>=END&&!S.closed){S.closed=true;SND.play('horn');pop('CPL Faizal (medic)','Sir, 1000 already. Finish this one, then I close the door.')}
 hud();scene()}

/* ---------- patients come and go ---------- */
function next(){
 if(aftermath())return;
 $('#print').hidden=true;drop();const N=S.list.length;
 if(S.i===N-1)return finish();
 let late=false;
 if(S.closed&&S.i<N-1){for(let k=S.i+1;k<N-1;k++)S.unseen.push(k);late=true;S.i=N-1}else S.i++;
 if(P().id==='fai')return finale();
 const p=P();Object.assign(S,{cards:[],used:{},found:!!p.found&&!Array.isArray(p.found),confessed:false,bump:0,base:p.f,face:p.f,f:{k:'',d:{B:7,C:2},ex:new Set()},run:true});
 cards();tray();record();spy();acts();closeW('mc');closeW('soc');openW('rec');hud();swap(late);
 if(p.paper)card('paper','paper',p.paper);
 speak(full(p),(late&&p.id!=='fai'?['*The door is closed. He knocks anyway.*']:[]).concat(typeof p.open==='function'?p.open():p.open))}
function record(){const p=P();
 $('#w-rec .body').innerHTML=`<div class="recrow">${portrait(p)}<div class="well"><dl class="kv"><dt>Name</dt><dd><b>${full(p)}</b></dd><dt>With MC, misses</dt><dd><b>${p.miss}</b></dd><dt>Visits this month</dt><dd>${p.v}</dd><dt>Last note on file</dt><dd>${p.prev&&got(p.prev).k?'You: "'+nice(got(p.prev).k)+'"':p.last||'(blank)'}</dd></dl></div></div>
 <button class="b98 go" id="towrite">Write his MC</button> <button class="b98" id="tospy">Search him online</button>`;
 $('#towrite').onclick=()=>openW('mc');$('#tospy').onclick=()=>openW('soc')}
function spy(){const b=$('#w-soc .body'),r=P().post||DEF.post;
 if(!S.used.soc){b.innerHTML='<p style="margin:0 0 8px">Everybody posts everything.</p><button class="b98 go" id="dospy">Search his name (2 min)</button>';$('#dospy').onclick=()=>{S.used.soc=1;SND.play('pop');spend(2);spy();card('soc','soc',r[2])}}
 else b.innerHTML=`<div class="post"><b>@${P().n.toLowerCase().replace(/[^a-z]+/g,'.')}</b><div class="pic">${r[0]}</div><p>${r[1]}</p></div>`}
function acts(){const p=P(),L=S.confessed?AFTER:p.ask,pre=S.confessed?'aft':'ask';
 $('#asks').innerHTML=(p.bribe&&S.offered&&!S.used.bribe?`<button class="cash" data-bribe>${ico('cash')} Take the $${p.bribe[0]}</button>`:'')+L.map((a,i)=>S.used[pre+i]?'':`<button data-a="${i}">${a[0]}</button>`).join('')}
function confess(){S.base='hurt';if(!S.confessed){S.confessed=true;S.found=true;acts()}speak(full(P()),CONFESS,'hurt')}
function chat(){$('#w-chat .body').innerHTML=S.chat.map(m=>`<div class="msg"><b>${m[1]}</b>${m[2]}</div>`).join('')||'No messages. Enjoy it.'}

/* ---------- somebody rings while your hands are full ---------- */
function ringing(c){const w=$('#w-call .body'),p=PEOPLE[c.who],s=S;SND.play('ring');openW('call');
 w.innerHTML=`${portrait(p,'normal')}<b>${full(p)} is calling</b><div class="opts"><button class="b98 go" id="pick">Pick up</button><button class="b98" id="hang">Ignore</button></div>`;
 const end=(line,ex)=>{if(S!==s)return;w.innerHTML=`${portrait(p,ex)}<p>${line}</p><div class="opts"><button class="b98" id="bye">Hang up</button></div>`;$('#bye').onclick=()=>closeW('call')};
 $('#hang').onclick=()=>{c.ignore();closeW('call')};
 $('#pick').onclick=()=>{w.innerHTML=`${portrait(p,c.ex||'normal')}<p>${c.line()}</p><div class="opts">${c.opts.map((o,i)=>`<button class="b98" data-o="${i}">${o[0]}</button>`).join('')}</div>`;w.querySelectorAll('[data-o]').forEach(b=>b.onclick=()=>{const o=c.opts[+b.dataset.o];o[1]();if(o[4])spend(o[4]);end(o[2],o[3])})}}

/* ---------- windows ---------- */
const WIN={rec:'Record',soc:'InstaSpy',hand:'Handbook',bib:'Keng Bible',chat:'WhatsUp',mc:'MC Writer',call:'Video call'};
const ICON={mc:'<path d="M7 2h13l6 6v22H7z" fill="#fff" stroke="#000"/><path d="M11 13h11M11 17h11M11 21h7" stroke="#1b3a6b" stroke-width="2"/>',hand:'<path d="M4 4h11q2 0 2 2 0-2 2-2h9v23h-9q-2 0-2 2 0-2-2-2H4z" fill="#ffd75e" stroke="#000"/><path d="M17 6v22" stroke="#000"/>',bib:'<path d="M6 3h20v26H6z" fill="#22252a" stroke="#000"/><path d="M10 3v26" stroke="#8d8a80" stroke-width="2"/><path d="M18 8v14M14 12h8" stroke="#ffd75e" stroke-width="3"/>',soc:'<path d="M8 2h16v28H8z" fill="#fff" stroke="#000"/><path d="M10 6h12v12H10z" fill="#e8436f" stroke="#000"/><path d="M11 22h10M11 25h6" stroke="#000"/>',chat:'<path d="M3 5h26v17H14l-7 7v-7H3z" fill="#7ed08a" stroke="#000"/><path d="M8 11h16M8 16h10" stroke="#000" stroke-width="2"/>',rec:'<path d="M3 7h10l3 3h13v18H3z" fill="#ffd75e" stroke="#000"/>'};
function topW(k){const w=$('#w-'+k);document.querySelectorAll('.win').forEach(x=>x.classList.remove('top'));w.classList.add('top');w.style.zIndex=++S.z}
function openW(k){$('#w-'+k).hidden=false;topW(k);if(k==='chat'){S.unread=0;chat()}if(k==='mc'){mc();offer()}task()}
function closeW(k){$('#w-'+k).hidden=true;task()}
function task(){$('#task').innerHTML=`<button class="b98" id="start">${S.paused?'Resume':'Pause'}</button>`+Object.keys(WIN).filter(k=>!$('#w-'+k).hidden||k==='mc'||k==='chat').map(k=>`<button class="b98 ${!$('#w-'+k).hidden&&$('#w-'+k).classList.contains('top')?'on':''}" data-k="${k}">${WIN[k]}${k==='chat'&&S.unread?' ('+S.unread+')':''}</button>`).join('')+`<button class="b98" id="tune" style="margin-left:auto">Music: ${SND.tuneOn?'on':'off'}</button><button class="b98" id="mute">Sound: ${SND.on?'on':'off'}</button>`}
function dialog(title,html,fn){const d=$('#dlg');d.style.alignItems='';d.innerHTML=`<div class="win dlg top" role="dialog" aria-label="${title}"><div class="tb"><span>${title}</span></div><div class="body">${html}</div></div>`;d.hidden=false;const ok=d.querySelector('#ok');if(ok){ok.onclick=()=>{d.hidden=true;d.innerHTML='';fn()};ok.focus()}}
function pause(){S.paused=true;dialog('Smoke Break','<p>The clock has stopped. The queue is still there.</p><button class="b98 go" id="ok">Back to work</button>',()=>{S.paused=false;task()})}
function wire(){
 document.querySelectorAll('.win[id]').forEach(w=>{const k=w.id.slice(2),tb=w.querySelector('.tb'),b=document.createElement('button');b.textContent='×';b.setAttribute('aria-label','Close '+WIN[k]);b.onclick=()=>closeW(k);tb.append(b);
  w.addEventListener('pointerdown',()=>{if(!w.classList.contains('top')){topW(k);task()}});
  tb.addEventListener('pointerdown',e=>{if(e.target===b)return;const d=$('#desk').getBoundingClientRect(),r=w.getBoundingClientRect(),dx=e.clientX-r.left,dy=e.clientY-r.top;w.style.width=r.width+'px';w.style.right='auto';tb.setPointerCapture(e.pointerId);
   const mv=e=>{w.style.left=Math.min(d.width-60,Math.max(60-r.width,e.clientX-d.left-dx))+'px';w.style.top=Math.min(d.height-28,Math.max(0,e.clientY-d.top-dy))+'px'},up=()=>['pointermove','pointerup','pointercancel'].forEach((n,i)=>tb.removeEventListener(n,i?up:mv));
   tb.addEventListener('pointermove',mv);tb.addEventListener('pointerup',up);tb.addEventListener('pointercancel',up)})});
 $('#icons').innerHTML=['mc','rec','soc','bib','hand','chat'].map(k=>`<button data-k="${k}"><svg viewBox="0 0 32 32" aria-hidden="true">${ICON[k]}</svg>${WIN[k]}</button>`).join('');
 $('#icons').onclick=e=>{const b=e.target.closest('button');if(b&&P())openW(b.dataset.k)};
 $('#task').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.id==='tune'){SND.toggleTune();return task()}if(b.id==='mute'){SND.toggle();return task()}if(!P())return;if(b.id==='start')return pause();const k=b.dataset.k,w=$('#w-'+k);w.hidden||!w.classList.contains('top')?openW(k):closeW(k)};
 $('#balloon').onclick=()=>{$('#balloon').hidden=true;if(P())openW('chat')};
 $('#say').onclick=()=>speak.end&&speak.end();
 $('#asks').onclick=e=>{const b=e.target.closest('button');if(!b)return;const p=P();
  if(b.dataset.bribe!==undefined){S.used.bribe=1;G.cash+=p.bribe[0];G.bribes.push(p.id);SND.play('pop');acts();return say('We never talked, sir.','happy')}
  const i=+b.dataset.a,a=(S.confessed?AFTER:p.ask)[i];S.used[(S.confessed?'aft':'ask')+i]=1;S.face=S.base;speak(full(p),a[1],a[2]);acts();spend(1)};
 $('#w-bib .body').onclick=e=>{const b=e.target.closest('[data-b]');if(!b||!P())return;const h=BIB.find(x=>x[1]===b.dataset.b);G.torn=(G.torn||0)+1;card(h[1],'bib','Bible, '+h[2])};
 $('#form').onchange=e=>{const t=e.target;let foc;if(t.name==='k'){S.f.k=t.value;foc=`[name=k][value=${t.value}]`}else if(t.id==='days'){S.f.d[S.f.k]=+t.value;foc='#days'}else{const x=EXC[+t.value];S.f.ex.has(x)?S.f.ex.delete(x):S.f.ex.add(x);foc=`#exs [value="${t.value}"]`}
  mc();if(t.name==='k')begs(t.value);else if(t.type==='checkbox'&&t.checked&&BEG[EXC[+t.value]]&&P().truth==='keng')say(BEG[EXC[+t.value]]);const n=$('#form').querySelector(foc);n&&n.focus({preventScroll:true})};
 $('#paper').onclick=stampIt;
 let acc=0;setInterval(()=>{if(!S.run||S.paused||S.closed||document.hidden)return;if(++acc>=8){acc=0;S.t=Math.min(END,S.t+1);after()}if(S.t>=END-15)SND.play('tick')},1000)}
function books(){
 $('#w-hand .body').innerHTML=HAND.filter(h=>h[0]<=G.day).map(h=>`<div class="well"><b>${h[1]}</b><br>${h[2]}</div>`).join('');
 $('#w-bib .body').innerHTML=`<h4>THE KENG BIBLE</h4><p class="sub">Edition ${[0,3,3,4,5,6,7][G.day]}. Click a verse to tear it out.</p>`+BIB.filter(h=>h[0]<=G.day).map(h=>`<button class="v" data-b="${h[1]}"><b>${h[2]}</b><br>${h[3]}</button>`).join('')}

/* ---------- the certificate ---------- */
function crest(){return `<svg viewBox="0 0 44 50" aria-hidden="true"><path d="M22 3 40 10v14c0 12-8 19-18 23C12 43 4 36 4 24V10z" fill="#3b4048"/><ellipse cx="22" cy="24" rx="10" ry="12" fill="#f7f8f8"/><path d="M14 18l3-4 3 4 2-5 2 5 3-4 3 4M13 25l4-3 5 3 5-3 4 3M14 32l4-3 4 3 4-3 4 3" fill="none" stroke="#3b4048" stroke-width="1.6"/><path d="M22 12V6" stroke="#f7f8f8" stroke-width="2"/></svg>`}
function lines(){const f=S.f,o=[],T=TODAY();
 if(f.k==='A')o.push('Fit for Duty from '+dmy(T)+'.');
 if(f.k==='B'){const n=f.d.B;o.push(`Light Duties for ${n} Day(s) from ${dmy(T)} to ${plus(n-1)} inclusive.`);EXC.filter(x=>f.ex.has(x)).forEach(x=>o.push(n===84?`Permanent Excuse (${x}) from ${dmy(T)}.`:`Excuse (${x}) for ${n} Day(s) from ${dmy(T)}.`))}
 if(f.k==='C')o.push(`Medical Leave for ${f.d.C} Day(s) from ${dmy(T)} to ${plus(f.d.C-1)} inclusive.`);
 if(f.k==='R')o.push('Referred to hospital for further assessment. Immediate.');
 if(f.k==='X')o.push(P().id==='aun'?'Injured by others. Section reported for disciplinary action.':'Reported for disciplinary action ('+({fai:'Unauthorised Publishing',mum:'Trespassing'}[P().id]||'Malingering')+').');
 return o}
function cert(){const p=P(),L=lines(),no=dmy(TODAY()).split('/').reverse().join('').slice(2)+'M00'+(681+S.i);
 return `<div class="cert"><header><i>Duplicate</i><h3>Medical Certificate</h3>Pulau Kosong Armed Forces${crest()}</header><dl class="kv"><dt>Date</dt><dd>: ${dmy(TODAY())}</dd><dt>MC No</dt><dd>: ${no}</dd><dt>Name</dt><dd>: ${p.n.toUpperCase()}</dd><dt>ID No</dt><dd>: <span class="ink"></span></dd></dl>
 <div style="margin-top:10px">This is to certify that the above-named was attended to and is:</div><ol>${L.map(x=>`<li>${x}</li>`).join('')||'<li>&nbsp;</li>'}</ol><div class="last">- Last Entry -</div>
 <div style="margin-top:12px">Pulau Kosong Medical Centre</div><div class="ft"><span>Last Updated by: ${RANK()} (DR) YOU<br>Form No. ${no}</span><span>Printed Date: ${dmy(TODAY())}</span></div><div class="last">1 of 1</div></div>`}
function mc(){const f=S.f,o=P().opts||{},r=(k,t)=>o[k]===null?'':`<label><input type="radio" name="k" value="${k}" ${f.k===k?'checked':''} ${k==='X'&&!S.found?'disabled':''}> ${o[k]||t}${k==='X'&&!S.found?' (get proof first)':''}</label>`,sc=$('#exs')?.scrollTop||0;
 $('#form').innerHTML=`<fieldset><legend>Decision</legend>${r('A','Fit for duty')}${r('B','Light duty')}${r('C','Medical leave (MC)')}${r('R','Refer to hospital')}${r('X','Charge for malingering')}</fieldset>
 ${f.k==='B'||f.k==='C'?`<fieldset><legend>How long</legend><select id="days" aria-label="How long">${(f.k==='B'?[3,7,14,84]:[1,2,5]).map(n=>`<option value="${n}" ${f.d[f.k]===n?'selected':''}>${n===84?'84 days, permanent':n+(n===1?' day':' days')}</option>`).join('')}</select></fieldset>`:''}
 ${f.k==='B'?`<fieldset><legend>Excuses</legend><div id="exs" tabindex="-1">${EXC.map((x,i)=>`<label><input type="checkbox" value="${i}" ${f.ex.has(x)?'checked':''}> ${x}</label>`).join('')}</div></fieldset>`:''}<button class="b98 go" id="doprint" ${f.k?'':'disabled'}>Print</button>`;
 if($('#exs'))$('#exs').scrollTop=sc;$('#prev').innerHTML=cert();$('#doprint').onclick=print_}
function offer(){const p=P();if(p.confess&&!S.confessed){confess();return mc()}if(p.bribe&&!S.offered){S.offered=true;acts();say(p.bribe[1],'happy')}}
/* he watches you fill in the form */
function begs(k){const p=P();
 if(p.truth==='keng')say({A:'Sir... sir. Sir. Think about it.',B:'How light is light, sir?',C:'*tries very hard not to smile*',R:'Hospital?! Wah, no need until like that.',X:'SIR.'}[k],{A:'caught',C:'happy',X:'caught',R:'caught'}[k]);
 else if(p.id==='har')say({A:'Yes. That one, sir.',B:'...Light duty, sir?',C:'I don\'t need rest, sir.',R:'Sir, no. Please.',X:'For what, sir?'}[k],k==='A'?'happy':'hurt');
 else if(p.id==='goh'&&k==='R')say('Put the pen down, Doc.','normal')}
function print_(){
 S.run=false;S.stamps=0;drop();$('#balloon').hidden=true;$('#paper').innerHTML=cert();$('#under').innerHTML='<p>Slam the stamp anywhere. The first one counts.</p><button class="b98" id="back">Wait. Go back.</button>';
 $('#back').onclick=()=>{$('#print').hidden=true;S.run=true};$('#print').hidden=false;SND.play('print');const w=$('#paper');w.classList.remove('printing');void w.offsetWidth;w.classList.add('printing');w.focus({preventScroll:true})}
/* the stamp goes where you click, as many times as you like */
function stampIt(e){
 const pr=$('#paper').getBoundingClientRect(),key=!e.detail,x=key?pr.width*.68:e.clientX-pr.left,y=key?pr.height*.72:e.clientY-pr.top,f=S.f,p=P();
 S.stamps=(S.stamps||0)+1;$('#paper').insertAdjacentHTML('beforeend',`<span class="inkmark" style="left:${x}px;top:${y}px;--r:${Math.round(-16+Math.random()*22)}deg">${LABEL[f.k]}</span>`);
 SND.play('stamp');const w=$('#paperwrap');w.classList.remove('hit');void w.offsetWidth;w.classList.add('hit');
 if(S.stamps>1){const n=$('#under p');if(n&&S.stamps>4)n.innerHTML=`<b>${full(p)}:</b> ${['Sir. I think the paper understands already.','Sir, the paper is crying.','SIR.','Sir, are you okay? Do YOU need MC?'][Math.min(3,Math.floor((S.stamps-5)/3))]}`;return}
 const c=p.code?p.code(f):f.k;let o=p.out[c]||p.out[f.k];
 if(f.k==='B'){EXC.forEach(x=>{if(f.ex.has(x)&&JOKE[x])o+=' '+JOKE[x]});if(f.ex.has('Aircon')&&f.ex.has('Working in Non-Aircon Environment'))o+=' Excused from aircon and from no aircon, he now lives in the doorway.'}
 S.log.push({id:p.id,i:S.i,k:f.k,c,o,x:f.k==='B'?f.ex.size:0});S.offered=false;
 const re=(p.re||{})[c]||(p.re||{})[f.k]||DEF.re[f.k];
 $('#under').innerHTML=`<p><b>${full(p)}:</b> ${re.replace(/\*(.+?)\*/g,'<i>$1</i>')}</p><p>${winOf(p,f.k)}</p><button class="b98 go" id="nx">${S.i===S.list.length-1?'End sick parade':'NEXT!'}</button>`;$('#nx').onclick=()=>bye(p,f.k,next);
 if(f.k==='R'&&p.id!=='goh'){$('#under').innerHTML='<p>There is a siren outside.</p><button class="b98 go" id="nx">CALL THE STRETCHER!</button>';$('#nx').onclick=()=>arrest(p,re,winOf(p,'R'),next,1)}
 if(f.k==='X'){$('#under').innerHTML=`<p>There are boots in the corridor.</p><button class="b98 go" id="nx">${p.id==='aun'?'Send them to his section':{keng:'TAKE HIM AWAY!'}[p.truth]||'Open the door'}</button>`;$('#nx').onclick=()=>arrest(p,re,winOf(p,'X'),next)}
if(key)$('#nx').focus()}
