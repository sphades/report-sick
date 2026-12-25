/* What moves: the queue board, speech bubbles, patients walking in and out, which music plays. */
const $=s=>document.querySelector(s);
const CALM=matchMedia('(prefers-reduced-motion: reduce)').matches;
addEventListener('pointerdown',()=>SND.start(),true);
addEventListener('keydown',()=>SND.start(),true);
addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled&&!b.closest('#paper,#tray,#cards'))SND.play('click')},true);

/* ---------- queue board: time, who is being served, how long is left ---------- */
const SEG=['abcdef','bc','abged','abgcd','fgbc','afgcd','afgedc','abc','abcdefg','abcdfg'];
function led(str){
 const B={a:'M3 0h18l-6 6H9z',b:'M21 1v17l-6-3V7z',c:'M21 20v17l-6-6V23z',d:'M3 38h18l-6-6H9z',e:'M3 20v17l6-6V23z',f:'M3 1v17l6-3V7z',g:'M5 19l4-3h6l4 3-4 3H9z'};
 return `<svg viewBox="0 0 ${str.length*26} 38" aria-hidden="true">${[...str].map((c,i)=>`<g transform="translate(${i*26} 0)">${Object.keys(B).map(k=>`<path d="${B[k]}" class="${SEG[+c].includes(k)?'lit':'dim'}"/>`).join('')}</g>`).join('')}</svg>`}
let hudKey='';
function hud(){
 const left=Math.max(0,Math.ceil(END-S.t)),key=[Math.floor(S.t),S.i,S.closed,S.log.length,G&&G.wrong,G&&G.rank].join();if(key===hudKey)return;hudKey=key;
 $('#h-time').innerHTML=led(hhmm(S.t));$('#h-time').setAttribute('aria-label','Time '+hhmm(S.t));
 $('#h-left').textContent=S.closed?'CLOSED':left+' MIN LEFT';$('#h-bar').style.width=Math.min(100,left/S.span*100)+'%';
 $('#h-pips').innerHTML=S.list.map((p,i)=>`<i class="${S.unseen.includes(i)?'miss':i<S.i||S.log.some(l=>l.i===i)?'done':i===S.i?'now':''}">${i+1}</i>`).join('');
 if(G){const n=STEPS[Math.min(2,G.rank)],b=G.rank?STEPS[G.rank-1]:0;$('#h-rank').innerHTML=`<b>${RANK()}</b><span>${Array.from({length:n-b},(_,i)=>`<i class="${i<G.wrong-b?'x':''}"></i>`).join('')}</span><small>${G.rank<2?'to demotion':'to DB'}</small>`}
 $('#hud').classList.toggle('late',S.t>=END-15)}
function cost(n){const f=document.createElement('span');f.className='cost';f.textContent='-'+n+' MIN';$('#h-clock').append(f);setTimeout(()=>f.remove(),1100)}

/* ---------- the room ---------- */
let whoKey='';
function scene(){
 if(!$('#who')){$('#roomart').innerHTML=room();whoKey=''}
 const left=Math.min(4,Math.max(0,S.list.length-1-S.i)),q=$('#queue');
 if(q.dataset.n!==String(left)){q.dataset.n=left;let h='';for(let k=0;k<left;k++)h+=`<g transform="translate(${42+k*19} ${k%2*6})"><g class="qm" style="animation-delay:${-k*.6}s"><circle cy="256" r="11"/><path d="M-13 424v-140q0-15 13-15t13 15v140z"/></g></g>`;q.innerHTML=h}
 if(S.leaving)return;
 const p=P(),k=p?p.id+S.face+S.bump:'';if(k===whoKey)return;whoKey=k;
 $('#who').innerHTML=p?face(p,S.face,S.bump):'';$('#roomart svg').setAttribute('aria-label',p?full(p)+', looking '+S.face:'The clinic')}
function act(c,ms){const m=$('#mover');m.setAttribute('class','');void m.getBoundingClientRect();m.setAttribute('class',c);clearTimeout(act.t);act.t=setTimeout(()=>m.setAttribute('class',''),ms)}
/* the last man walks out, then the next one walks in */
function swap(late){
 const s=S,had=!!whoKey,gap=had&&!CALM?520:0;S.wait=CALM?0:gap+660;$('#floor').innerHTML='';
 if(gap){S.leaving=true;act('leave',gap+50);SND.play('walk')}
 setTimeout(()=>{if(S!==s)return;S.leaving=false;scene();act('enter',660);SND.play(late?'knock':'walk')},gap)}
function burst(t='EH, EXPLAIN.'){const b=$('#burst');b.textContent=t;b.style.fontSize=t.length>14?'clamp(20px,2.7vw,42px)':'';b.className='';void b.offsetWidth;b.className='go';$('#room').classList.remove('shake');void $('#room').offsetWidth;$('#room').classList.add('shake');SND.play('slam');S.wait=CALM?0:650}

/* ---------- speech bubbles, typed out with a little voice. A list of lines plays one after another. ---------- */
function speak(who,line,f,more){
 if(Array.isArray(line))return speak(who,line[0],f,line.slice(1));
 const s=S;S.who=who;S.line=line;if(f)S.face=f;scene();if(f==='caught')act('jump',500);
 const p=P(),mine=p&&who===full(p),sign=mine&&p.mute&&!S.found,pitch=mine?(sign?0:p.voice||320):who.startsWith('CPL Faizal')?300:0,slow=mine&&S.face==='hurt';
 $('#live').textContent=who+': '+line.replace(/\*/g,'');
 let em=false,html='';for(const t of line.split(/(\*)/)){if(t==='*')em=!em;else for(const c of t)html+=c===' '?' ':`<span class="${em?'em':''}">${c}</span>`}
 const box=$('#say');box.hidden=false;box.className=sign?'sign':mine?'':who.includes('thinking')?'think':'other';
 box.innerHTML=`<b>${who}</b><div aria-hidden="true">${html}</div>${more&&more.length?'<i class="more">▼</i>':''}`;
 const cs=[...box.querySelectorAll('span')],w=$('#who');let i=0;clearInterval(speak.t);clearTimeout(speak.d);w.classList.remove('talk');
 const go=()=>{if(S===s)speak(who,more[0],f,more.slice(1))};
 const end=()=>{clearInterval(speak.t);clearTimeout(speak.d);cs.forEach(c=>c.classList.add('on'));w.classList.remove('talk');if(more&&more.length){speak.d=setTimeout(go,2600);speak.end=go}else speak.end=null};speak.end=end;
 if(CALM)return end();
 const step=()=>{if(S!==s||i>=cs.length)return end();const c=cs[i],em=c.classList.contains('em');c.classList.add('on');
  w.classList.toggle('talk',!!mine&&!em&&!sign);
  if(em&&!(cs[i-1]&&cs[i-1].classList.contains('em'))&&cs.slice(i,i+5).map(x=>x.textContent).join('')==='cough'){SND.play('cough');act('squash',300)}
  else if(pitch&&!em&&i%3===0)SND.play('blip',pitch);i++};
 const wait=S.wait||0;S.wait=0;box.style.animation='none';void box.offsetWidth;box.style.animation=wait?`bubble .2s ease-out ${wait}ms both`:'';
 speak.d=setTimeout(()=>{if(S.face==='sleep')SND.play('snore');speak.t=setInterval(step,slow?42:22)},wait)}

/* ---------- which music fits the moment ---------- */
setInterval(()=>{const p=P(),sad=p&&(p.id==='teo'&&(S.confessed||S.closed)||p.id==='fai'||p.id==='lim3');SND.music(S.mood==='silent'?'':S.mood==='sad'?'teo':S.mood==='book'||S.mood==='home'?'book':sad?'teo':p&&S.t>=END-15?'rush':'clinic',S.paused)},200);
/* the ink wobbles, as if someone redraws him all the time. Dropped on slow machines. */
let boil=!CALM,boilN=0,frames=0;
setInterval(()=>{const w=$('#who');if(!w||document.hidden)return;if(!boil)return w.removeAttribute('filter');boilN=boilN%3+1;w.setAttribute('filter','url(#boil'+boilN+')')},180);
(function f(){frames++;requestAnimationFrame(f)})();
setInterval(()=>{if(boil&&!document.hidden&&P()&&frames<50)boil=(f.slow=(f.slow||0)+1)<3;frames=0},2000);
function f(){}

/* ---------- charged: the regimental police come for him ----------
   drag: the fakers go kicking. quiet: a man who wasn't lying just goes. fall: he can't even do that. other: they came for someone else. Click to skip. */
function arrest(p,line,after,done,med){
 const s=S,g=$('#gang'),mode=med?(p.truth==='keng'?'med drag':'med quiet'):p.id==='lim3'?'fall':p.id==='aun'?'other':p.truth==='keng'||p.truth==='well'||p.id==='mum'?'drag':'quiet',T=[];let over=false;
 const at=(ms,f)=>T.push(setTimeout(()=>{if(S===s&&!over)f()},ms)),look=x=>{S.face=x;$('#who').innerHTML=face(p,x,S.bump)};
 const end=()=>{if(over)return;over=true;T.forEach(clearTimeout);$('#scene').removeEventListener('pointerdown',end);if(S!==s)return;speak.end=null;g.setAttribute('class','');g.insertBefore($('#mover'),$('#copR'));$('#mover').setAttribute('class','');$('#copL').innerHTML=$('#copR').innerHTML='';if(mode!=='other'){$('#who').innerHTML='';whoKey=''}$('#say').hidden=true;S.leaving=false;done()};
 $('#print').hidden=true;closeW('mc');$('#asks').innerHTML='';$('#say').hidden=true;clearTimeout(act.t);clearTimeout(say.t);S.leaving=true;
 const caption=()=>{S.wait=0;speak('Through the window',after.replace('Through the window: ',''))};
 if(CALM){caption();return at(3200,end)}
 $('#copL').innerHTML='<g transform="translate(-152 0)">'+face(PEOPLE[med?'med1':'rp1'],'normal')+'</g>';$('#copR').innerHTML='<g transform="translate(158 0)">'+face(PEOPLE[med?'med2':'rp2'],'normal')+'</g>';
 const loud=mode.endsWith('drag'),t0=loud?950:1500;g.setAttribute('class','in '+mode);SND.play('march');
 if(med)SND.play('siren');if(loud){if(!med)SND.play('whistle');burst(med?'STRETCHER!':'REGIMENTAL POLICE!');S.wait=0;look('caught')}else look(p.truth==='sick'?'ill':'hurt');
 if(mode==='fall'){at(900,()=>{g.append($('#mover'));$('#mover').setAttribute('class','collapse');SND.play('slam');speak('CPL Faizal (medic)','SIR! ...Lim! LIM!')});at(3300,caption);at(6600,end)}
 else if(mode==='other'){at(t0,()=>speak('Regimental police','Not you. ...Where is the rest of your section?'));at(t0+2500,()=>{look('happy');g.setAttribute('class','copsout');SND.play('march');speak(full(p),'...For me, sir? You did that for me?')});at(t0+4600,caption);at(t0+8200,end)}
 else{
  at(t0,()=>{if(loud){SND.play('slam');SND.play('yelp');look('pain')}else if(!med)SND.play('sad');g.setAttribute('class','grab '+mode);speak(full(p),line)});
  const go=t0+(loud?1700:2600),out=loud?1900:3000;
  at(go,()=>{g.setAttribute('class','out '+mode);SND.play('march');if(!loud)at(1500,()=>SND.play('march'))});at(go+out,()=>{g.setAttribute('class','gone');caption()});at(go+out+3000,end)}
 setTimeout(()=>{if(!over)$('#scene').addEventListener('pointerdown',end)},600)}

/* he leaves under his own steam: a dance, a slouch or a shuffle */
function bye(p,k,done){
 const s=S,keng=p.truth==='keng',c=k==='A'?'slump':k==='C'?(keng?'cheer':'nodw'):keng?'cheer small':'nodw',f=k==='A'?(p.truth==='well'||p.id==='har'?'happy':keng?'hurt':p.truth==='sick'?'ill':'hurt'):keng?'happy':p.truth==='sick'?'ill':'hurt';
 $('#print').hidden=true;closeW('mc');$('#asks').innerHTML='';$('#say').hidden=true;if(CALM)return done();
 clearTimeout(act.t);clearTimeout(say.t);S.leaving=true;$('#who').innerHTML=face(p,f,S.bump);$('#mover').setAttribute('class',c);if(c.startsWith('cheer'))SND.play('pop');
 setTimeout(()=>{if(S!==s)return;S.leaving=false;done()},c==='cheer'?1250:c==='slump'?950:700)}
