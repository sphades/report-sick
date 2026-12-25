/* Every sound is made in the browser: no audio files to load. */
const SND=(()=>{
 let ac,out,play_,on=true,mg,tune,tuneOn=true,mode='',step=0,at=0;
 /* kit(ctx, out) gives a play(name, arg) for that audio context */
 function kit(ctx,out){
  const nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),d=nb.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;
  const env=(g,t,dur,v)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+.006);g.gain.exponentialRampToValueAtTime(.0001,t+dur)};
  function tone(f,at,dur,v=.2,type='sine',f2){const t=ctx.currentTime+at,o=ctx.createOscillator(),g=ctx.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+dur);env(g,t,dur,v);o.connect(g).connect(out);o.start(t);o.stop(t+dur+.02)}
  function noise(at,dur,v=.2,f=1000,type='bandpass',q=1,f2){const t=ctx.currentTime+at,s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=nb;s.loop=true;b.type=type;b.frequency.setValueAtTime(f,t);if(f2)b.frequency.exponentialRampToValueAtTime(f2,t+dur);b.Q.value=q;env(g,t,dur,v);s.connect(b).connect(g).connect(out);s.start(t,Math.random()*.5);s.stop(t+dur+.02)}
  const S={
   rain(){noise(0,3.6,.22,2400,'bandpass',.5);noise(0,3.6,.16,600,'lowpass')},
   sizzle(){noise(0,2.6,.2,5200,'bandpass',.7);for(let i=0;i<9;i++)noise(Math.random()*2.3,.04,.24,3200)},
   siren(){for(let i=0;i<5;i++){tone(620,i*.5,.26,.12,'triangle',880);tone(880,i*.5+.25,.26,.12,'triangle',620)}},
   mon(){for(let i=0;i<4;i++)tone(980,i*.95,.13,.12)},
   cricket(){for(let k=0;k<4;k++)for(let i=0;i<5;i++)tone(4300,k*.75+i*.05,.03,.05,'square')},
   whistle(){for(let k=0;k<2;k++)for(let i=0;i<9;i++)tone(i%2?2550:2250,k*.46+i*.036,.04,.17,'square')},
   march(){for(let i=0;i<7;i++){noise(i*.24,.09,.9,230,'lowpass');tone(72,i*.24,.09,.3)}},
   boop(){tone(420,0,.12,.3,'sine',820)},
   bonk2(){tone(880,0,.05,.3,'square',300);tone(190,.01,.22,.5,'triangle',90);noise(0,.03,.3,1800)},
   yelp(){tone(480,0,.16,.22,'sawtooth',980);tone(900,.15,.22,.18,'sawtooth',420)},
   crunch(){[0,.13,.24,.4].forEach(t=>noise(t,.07,.5,2400+Math.random()*900,'bandpass',.8))},
   growl(){for(let i=0;i<7;i++)tone(70+Math.random()*60,i*.09,.12,.34,'sawtooth',45+Math.random()*40)},
   whoosh(){noise(0,.2,.4,500,'bandpass',1.2,2600)},
   slurp(){noise(0,.55,.4,700,'bandpass',5,2600);tone(300,.5,.09,.14,'sine',700)},
   lub(){tone(66,0,.12,.7,'sine',42);tone(56,.15,.12,.45,'sine',38)},
   click(){noise(0,.025,.22,2600);tone(1400,0,.02,.05,'square')},
   note(){noise(0,.07,.1,3800);noise(.08,.09,.1,3200)},
   blip(p=260){tone(p*(.92+Math.random()*.16),0,.055,.09,'triangle')},
   walk(){for(let i=0;i<4;i++){noise(i*.15,.07,.9,260,'lowpass');tone(80,i*.15,.06,.22)}},
   beep(){tone(2100,.45,.09,.1,'square');tone(2100,.6,.09,.1,'square')},
   heart(b=72){const g=60/b;for(let i=0;i*g<1.7;i++){tone(66,i*g,.12,.5,'sine',42);tone(56,i*g+.15,.12,.32,'sine',38)}},
   look(){tone(620,0,.16,.07,'sine',980);tone(780,.2,.18,.07,'sine',1240)},
   ring(){for(let k=0;k<2;k++)for(let i=0;i<7;i++){tone(i%2?540:440,k*.7+i*.055,.055,.12,'square')}},
   pop(){tone(520,0,.06,.13,'sine',900);tone(700,.12,.06,.13,'sine',1200)},
   move(){noise(0,.12,.8,420,'lowpass');noise(.3,.12,.8,380,'lowpass');noise(.6,.12,.8,420,'lowpass')},
   ping(){tone(880,0,.14,.13);tone(1175,.1,.24,.13)},
   slam(){tone(130,0,.28,.75,'sine',42);noise(0,.13,.55,700,'lowpass');noise(.03,.2,.14,2600)},
   bonk(){tone(210,0,.14,.18,'square',150);tone(150,.15,.24,.18,'square',95)},
   sting(){[196,247,294,370].forEach((f,i)=>tone(f,.25+i*.055,.5,.12,'sawtooth'))},
   sad(){[[220,0],[262,0],[330,0],[208,.75],[262,.75],[311,.75]].forEach(([f,t])=>tone(f,t,1.5,.1))},
   cough(){noise(0,.13,.5,620,'bandpass',1.4,300);tone(170,0,.12,.2,'sawtooth',90);noise(.21,.2,.42,540,'bandpass',1.4,240);tone(150,.21,.16,.16,'sawtooth',80)},
   print(){for(let i=0;i<11;i++){noise(i*.085,.06,.18,i%2?1700:2300,'bandpass',5);tone(i%2?230:260,i*.085,.05,.035,'square')}},
   stamp(){noise(0,.05,.32,1500);tone(105,.02,.24,.95,'sine',36);noise(.02,.1,.6,420,'lowpass')},
   knock(){[0,.17,.34].forEach(t=>{tone(170,t,.09,.45,'sine',90);noise(t,.04,.3,650,'lowpass')})},
   tick(){noise(0,.02,.34,4200,'bandpass',4)},
   horn(){tone(392,0,.24,.16,'sawtooth');tone(392,.28,.1,.16,'sawtooth');tone(523,.4,.7,.16,'sawtooth')},
   page(){noise(0,.17,.17,1700,'bandpass',.8,3600)},
   snore(){noise(0,.75,1.3,170,'bandpass',3,330);noise(.95,.65,.4,700,'bandpass',2,320)}};
  return (n,a)=>{if(S[n])S[n](a)}}
 function hum(){/* aircon */
  const b=ac.createBuffer(1,ac.sampleRate*3,ac.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<d.length;i++){l=l*.985+(Math.random()*2-1)*.015;d[i]=l*6}
  const s=ac.createBufferSource(),g=ac.createGain();s.buffer=b;s.loop=true;g.gain.value=.05;s.connect(g).connect(out);s.start()}
 /* band(ctx, out) gives a play(mode, step, time): one sixteenth note of the background music.
    clinic: a sneaky kopitiam shuffle. rush: the last 15 minutes. teo: after Desmond's truth. book: the ending. */
 const BPM={clinic:86,rush:118,teo:58,book:52};
 function band(ctx,out){
  const hz=m=>440*Math.pow(2,(m-69)/12),nb=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate),nd=nb.getChannelData(0);for(let i=0;i<nd.length;i++)nd[i]=Math.random()*2-1;
  const env=(g,t,d,v,a)=>{g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0001,t+d)};
  const v=(type,m,t,d,g,a=.006,mul=1)=>{const o=ctx.createOscillator(),e=ctx.createGain();o.type=type;o.frequency.value=hz(m)*mul;env(e,t,d,g,a);o.connect(e).connect(out);o.start(t);o.stop(t+d+.02)};
  const marimba=(m,t,g=.2)=>{v('sine',m,t,.45,g);v('sine',m,t,.07,g*.35,.003,4)};
  const keys=(m,t,d,g=.07)=>{v('sine',m,t,d,g,.02);v('triangle',m,t,d*.6,g*.35,.02);v('sine',m,t,d*.5,g*.2,.01,2)};
  const bass=(m,t,d=.32,g=.3)=>{v('triangle',m,t,d,g,.008);v('sine',m,t,d,g*.5,.008)};
  const hat=(t,g=.05,d=.04)=>{const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),e=ctx.createGain();s.buffer=nb;f.type='highpass';f.frequency.value=6500;env(e,t,d,g,.002);s.connect(f).connect(e).connect(out);s.start(t,Math.random()*.5);s.stop(t+d+.02)};
  const CL=[[48,[59,62,64]],[45,[60,64,67]],[50,[60,64,65]],[43,[59,64,65]],[52,[59,62,67]],[45,[60,64,67]],[50,[60,64,65]],[43,[59,62,65]]];
  const MEL=[[[0,76],[3,79],[6,76],[10,74]],[[0,72],[6,69],[8,72]],[[0,74],[3,76],[6,79],[12,81]],[[0,79],[6,76],[10,74]],[[0,76],[3,79],[6,83],[10,79]],[[0,81],[6,79],[8,76]],[[0,74],[2,76],[4,77],[8,81]],[[0,79],[4,77],[8,74],[12,71]]];
  const RU=[[45,[57,60,64]],[41,[57,60,65]],[50,[57,62,65]],[40,[56,59,64]]];
  const TE=[[45,[57,60,64,69],72],[41,[57,60,65,69],69],[48,[55,60,64,67],67],[43,[55,59,62,67],71]];
  const BO=[[41,[57,60,64],72],[40,[55,60,64],71],[38,[57,60,65],69],[45,[55,60,64],67],[41,[57,60,64],69],[43,[59,62,65],74],[48,[55,59,64],72],[48,[55,60,64],0]];
  return (mode,n,t)=>{const k=n%16,b=Math.floor(n/16),sw=60/BPM[mode]/4*.22;if(mode==='clinic'||mode==='rush'){if(k%2)t+=sw}
   if(mode==='clinic'){const [r,c]=CL[b%8],nx=CL[(b+1)%8][0],lap=Math.floor(b/8)%4;
    if(k===0||k===8)bass(r,t);if(k===6)bass(r+7,t,.2,.2);if(k===14)bass(nx+(nx>r?-1:1),t,.18,.2);
    if(k===4||k===10)c.forEach(m=>keys(m,t,.3,.05));if(k%4===2)hat(t);if(k===12)hat(t,.075,.09);
    if(lap){const m=MEL[b%8].find(x=>x[0]===k);if(m&&!(lap===2&&k>5)&&!(lap===3&&Math.random()<.2))marimba(m[1],t)}
    else if(b%4===3&&k===12)marimba(83,t,.1)}
   if(mode==='rush'){const [r,c]=RU[Math.floor(b/2)%4];
    if(k%2===0)bass(r+(k%4===2?12:0),t,.16,.26);if(k===4||k===12)c.forEach(m=>keys(m,t,.18,.055));if(k%2===0)hat(t,k%4===2?.07:.04);
    if([0,3,6,8,11,14].includes(k))marimba(c[[0,3,6,8,11,14].indexOf(k)%3]+12,t,.11)}
   if(mode==='teo'){const [r,c,top]=TE[b%4];if(k===0)bass(r,t,3,.14);if(k%4===0)keys(c[k/4],t+Math.random()*.02,2.4,.1);if(k===6&&b%2===0||k===10&&b%4===3)keys(top+12,t,2.6,.075)}
   if(mode==='book'){const [r,c,top]=BO[b%8];if(k===0){bass(r,t,4,.13);c.forEach((m,i)=>keys(m,t+i*.05,4,.07))}if(k===4&&top)keys(top+12,t,3,.1);if(k===12&&b%2===0)keys(top+7,t,2.4,.06)}}}
 function beat(){if(!tune||!mode||!tuneOn||!on||ac.state!=='running')return;
  if(at<ac.currentTime)at=ac.currentTime+.08;
  while(at<ac.currentTime+.3){tune(mode,step++,at);at+=60/BPM[mode]/4}}
 return{kit,band,BPM,
  start(){if(ac){if(ac.state==='suspended')ac.resume();return}const C=window.AudioContext||window.webkitAudioContext;if(!C)return;ac=new C();out=ac.createGain();out.gain.value=on?.7:0;out.connect(ac.destination);play_=kit(ac,out);hum();mg=ac.createGain();mg.gain.value=.52;mg.connect(out);tune=band(ac,mg);setInterval(beat,60);document.addEventListener('visibilitychange',()=>document.hidden?ac.suspend():ac.resume())},
  play(n,a){if(ac&&on&&!document.hidden)play_(n,a)},
  toggle(){on=!on;if(ac)out.gain.setTargetAtTime(on?.7:0,ac.currentTime,.02);return on},
  /* pick the music; a new piece starts from its first bar after a short breath */
  music(m,quiet){if(!mg)return;mg.gain.setTargetAtTime(quiet?.13:.52,ac.currentTime,.15);if(m===mode)return;const first=!mode;mode=m;step=0;at=ac.currentTime+(first?.3:.9)},
  toggleTune(){tuneOn=!tuneOn;return tuneOn},
  get tuneOn(){return tuneOn},
  get on(){return on}}})();
