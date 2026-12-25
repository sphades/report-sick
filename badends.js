/* Your rank, what takes it away, and the scenes that follow wrong stamps. */
const RANKS=['CPT','LTA','2LT'],PAY=[100,70,40],STEPS=[4,7,10],RANK=()=>RANKS[Math.min(2,G.rank||0)];
const BOSS=()=>G.flags.goh==='R'?'rav':'goh';

Object.assign(BG,{
 ktv:()=>({b:R_(0,0,640,360,'#3a1650')+`<g opacity=".5">${['#e8436f','#38b6ff','#ffd22e','#7ed957'].map((c,i)=>`<path class="disco" style="animation-delay:${-i*.4}s" d="M320 20L${40+i*150} 360h120z" fill="${c}"/>`).join('')}</g><circle class="spin" cx="320" cy="26" r="24" fill="#d9e2e8" stroke="${INK}" stroke-width="4"/>`+R_(0,300,640,60,'#22103a')+`<g ${st_}>${R_(60,70,150,90,'#111')}${txt(135,122,20,'♪ LA LA ♪','#ffd22e','stroke="none"')}</g>`}),
 pool:()=>({b:R_(0,0,640,360,'#bfe6f2')+R_(0,150,640,210,'#38b6ff')+`<g ${st_}>${R_(0,140,640,16,'#fff')}</g>`,f:`<path class="heat" d="M-30 262q30-22 60 0t60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0 60 0V380H-30z" fill="#1f8fd0" opacity=".85"/>`}),
 cell:()=>({b:R_(0,0,640,360,'#7c8488')+R_(0,282,640,78,'#5b6266')+`<g ${st_}>${R_(260,36,120,64,'#bfe6f2')}<path d="M290 36v64M320 36v64M350 36v64"/>${R_(60,236,190,16,'#a5764a')}<path d="M80 252v50M230 252v50"/></g>`+txt(520,120,15,'IIII IIII II','#4c5357'),f:`<g stroke="${INK}" stroke-width="13">${Array.from({length:9},(_,i)=>`<path d="M${40+i*70} 0v360"/>`).join('')}</g><g stroke="#aab3ba" stroke-width="5">${Array.from({length:9},(_,i)=>`<path d="M${38+i*70} 0v360"/>`).join('')}</g>`}),
 rank:o=>({b:R_(0,0,640,360,'url(#camo)')+`<g ${st_} stroke-width="8"><path d="M200 40h240v280H200z" fill="#3b4a2c"/>${Array.from({length:o.n},(_,i)=>R_(236,240-i*62,168,34,'#e9c33a',i===o.n-1?'class="barfall"':'')).join('')}</g>`})});

/* fakers who got away with it */
const LOOSE={
 ong:()=>({bg:'clinic',open:1,a:[act_('ong','happy',250,{prop:'towel'}),act_('tan','act',360,{s:.42}),act_('aun','act',440,{s:.42}),act_('que','act',530,{s:.42})],t:'By breakfast there are four brown tongues at your door, and no Milo left in the cookhouse.'}),
 vik:()=>({bg:'road',day:1,a:[act_('vik','happy',320,{c:'runw'})],t:'Sprained ankle, by order of the doctor. Ten kilometres round the reservoir. Personal best.',x:'march'}),
 lim:()=>({bg:'bunk',lit:1,a:[act_('lim','happy',320,{prop:'drip'}),act_('ong','caught',190,{s:.42}),act_('zul','caught',460,{s:.42})],t:'Lim frames your paper and hangs it over his bed. People come from other companies to look at it.'}),
 sin:()=>({bg:'square',a:[act_('sin','happy',150,{s:.4,prop:'umbrella'}),act_('koh','happy',320,{s:.4,prop:'umbrella'}),act_('jon','happy',490,{s:.4,prop:'umbrella'})],t:'"Sun allergy" is catching. By Friday the parade square looks like a beach.'}),
 koh:()=>({bg:'bunk',lit:1,a:[act_('koh','happy',320,{prop:'mcpaper'}),act_('ong','normal',180,{s:.42}),act_('lau','normal',460,{s:.42})],w:'koh',t:'Fifteen dollars each. Logo five dollars more. Correct font, by appointment.',x:'print'}),
 lim2:()=>({bg:'gate',a:[act_('lim2','happy',250,{prop:'names'}),act_('rp1','normal',430,{prop:'shades'})],w:'lim2',t:'Hello. Do you know me? Me neither. Bye-bye.'}),
 zul:()=>({bg:'ktv',a:[act_('zul','pain',320,{c:'bobm'})],t:'No voice, says your MC. Four hours, says the KTV receipt. He comes second.',x:'horn'}),
 lau:()=>({bg:'ktv',a:[act_('lau','happy',320,{c:'bobm'}),act_('men1','happy',160,{s:.4})].filter(a=>PEOPLE[a.id]),t:'VIP Pen A. He is crying again. This time he means it.',x:'pop'}),
 two:()=>({bg:'bus',a:[act_('two','happy',310,{s:.44,y:320,prop:'stacked'})],t:'One MC, two men. The bus driver charges them for three.',x:'rain'}),
 jon:()=>({bg:'stall',a:[act_('jon','happy',250,{prop:'kopi'}),act_('sis','normal',430,{y:300})],w:'jon',t:'Culture shock lah. Two hor fun, one more chilli.',x:'sizzle'}),
 arj:()=>({bg:'bunk',a:[act_('arj','sleep',320,{prop:'pillow'})],t:'Two days of rest, for a man who had just had fourteen hours of it. He wakes up on Sunday.',x:'snore'}),
 que:()=>({bg:'pool',a:[act_('que','happy',320,{y:350,prop:'snorkel',c:'bobm'})],t:'Water in the lungs. He goes to put them back.',x:'pop'})};
const guard=n=>({bg:'gate',night:1,a:[act_('lim',G.loose>4?'ill':'sleep',320,{c:'sway'})],t:`${n===1?'One man is':n+' men are'} off tonight. The guard roster still has to be filled. Lim says he doesn't mind.`,x:'cricket',m:'silent'});

/* everyone else you got wrong */
const HURT={
 dec:()=>[{bg:'road',day:1,a:[act_('dec','ill',320,{c:'sway',prop:'mummy'})],t:'Field camp, day two. He doesn\'t make a joke about the 206 bones. He holds one arm up, away from everybody.',m:'sad'},{bg:'ward',a:[act_('dec','sleep',320,{y:356})],t:'They save the hand. Just. The nurse asks who looked at it first. He says, "Nobody."',x:'mon'}],
 bal:()=>[{bg:'road',day:1,a:[act_('vik','normal',130,{s:.42,c:'bobm'}),act_('bal','pain',360,{c:'limpw',art:{slip:0}})],t:'Two hours, in boots, on a toe that can\'t bear a bedsheet.',x:'yelp',m:'sad'},{bg:'gate',a:[act_('bal','hurt',320,{prop:'chair'})],t:'He is thirty-eight. He has three children and a mortgage, and he still turned up. On Monday he can\'t walk to work.'}],
 tan:l=>[{bg:'road',a:[...men(2,90,85,322,.42),...men(2,420,85,322,.42)],t:'His section leaves the space open in the middle. All twenty-four kilometres.',x:'march',m:'sad'},l.k==='B'?{bg:'bunk',a:[act_('tan','hurt',320,{prop:'jacket'})],t:'He counts blankets, and listens to them come back singing.'}:{bg:'home',a:[act_('tan','hurt',330,{prop:'jacket'})],t:'He is at home, in the jacket, looking at his phone. They sent him a photo of the space.'}],
 isa:()=>[{bg:'bunk',lit:1,a:[act_('isa','ill',320,{prop:'chicken'})],w:'isa',t:'Two more days with Sergeant Pepper. ACHOO. ...It\'s getting worse, sir. ACHOO.'}],
 cell:l=>[{bg:'cell',a:[act_(l.id,'hurt',320)],t:'He told you the truth, and you stamped CHARGED on it.',x:'slam',m:'silent'},{...{},t:'All night he goes over it, trying to work out what he should have said.',m:'sad'}]};
function badScenes(L){const q=[],loose=L.filter(l=>wrongKind(l)==='loose'&&LOOSE[l.id]);
 loose.forEach(l=>q.push(Object.assign({m:'home'},LOOSE[l.id]())));if(loose.length&&G.day<6)q.push(guard(loose.length));
 L.forEach(l=>{const w=wrongKind(l);if(l.c==='L'||l.c==='N')return;if(w==='charged'&&['har','tan','bal','dec','isa','aun'].includes(l.id))q.push(...HURT.cell(l));else if((w==='missed'||w==='over'||l.id==='tan'&&l.k==='B')&&HURT[l.id])q.push(...HURT[l.id](l))});return q}

/* ---------- demoted ---------- */
const DEMOTE=r=>r===1?[
 {bg:'office',a:[act_(BOSS(),BOSS()==='rav'?'pain':'normal',420,{s:.46,y:318}),act_('you','caught',180,{s:.5,y:340})],w:BOSS(),t:'Four wrong calls, Doc. I had to explain a cartwheel to the Brigade Commander.',m:'silent'},
 {bg:'rank',n:3,t:'"Take one off."',x:'slam',shake:1},
 {bg:'gate',a:[act_('you','hurt',320),act_('fai','normal',470,{s:.46})],w:'fai',t:'I still call you sir, sir. ...Must check the pay grade first.',m:'sad'}]:[
 {bg:'office',a:[act_(BOSS(),'pain',420,{s:.46,y:318}),act_('you','hurt',180,{s:.5,y:340})],w:BOSS(),t:'Seven. Do you even look at them? Or do you just like the sound of the stamp?',m:'silent'},
 {bg:'rank',n:2,t:'"Another one."',x:'slam',shake:1},
 {bg:'square',a:[act_('you','hurt',320),act_('tan','normal',150,{s:.42}),act_('ong','happy',490,{s:.42})],w:'ong',t:'Good morning, s...',m:'sad'},
 T_('He looks at your shoulder.'),W_('ong','...bro.'),
 T_('Three more, and it won\'t be your shoulder that they come for.')];
function demotion(then){
 const t=G.wrong>=STEPS[2]?3:G.wrong>=STEPS[1]?2:G.wrong>=STEPS[0]?1:0;
 if(t<=(G.rank||0)||(t===3&&G.day===6&&LIMBAD(got('lim3').c||'U')))return false;
 if(t===3){G.rank=2;ending('db');return true}
 G.rank=t;PEOPLE.you.rk=RANK();S.mood='sad';$('#dlg').hidden=true;
 play(DEMOTE(t),()=>{over(`<div class="when">Orders from HQ</div><h1>Demoted to ${RANK()}</h1><div class="talkrow">${portrait(PEOPLE.you,'hurt')}<div><p><b>${G.wrong} wrong calls.</b></p><p>Your pay is now <b>$${PAY[t]}</b> a week. A carer for Ah Ma still costs $80 a day.</p><p>At ${STEPS[t]} wrong calls: <b>${t===1?'demoted again':'detention barracks'}</b>.</p></div></div><button class="b98 go" id="ok">Yes, sir</button>`,'brief down');$('#ok').onclick=then;$('#ok').focus()});return true}

/* ---------- detention barracks ---------- */
ENDS.db={t:'The Other Side of the Desk',s:()=>{const c=(got('teo')||{}).c,des=c&&!['C','BS'].includes(c),pal=des?'teo1':(G.log.find(l=>l.k==='X'&&!['aun','mum','fai','lim3'].includes(l.id))||{id:'koh'}).id;return [
 {bg:'office',a:[act_(BOSS(),'normal',420,{s:.46,y:318}),act_('you','hurt',180,{s:.5,y:340})],w:BOSS(),t:G.wrong+' wrong calls. That isn\'t bad luck any more, Doc. That\'s negligence.',m:'silent'},
 {bg:'rank',n:1,t:'He doesn\'t ask you to take it off. He does it himself.',x:'slam',shake:1},
 {bg:'gate',night:1,a:[act_('rp1','normal',200,{prop:'shades',c:'bobm'}),act_('you','caught',320,{c:'bobm'}),act_('rp2','normal',450,{prop:'shades',c:'bobm'})],t:'They are very polite. You signed an MC for one of them once.',x:['whistle','march'],m:'sad'},
 {bg:'cell',a:[act_('you','hurt',320)],t:'Detention barracks. Two metres by three. Somebody has scratched the days into the wall.',x:'slam'},
 {bg:'cell',a:[act_('you','caught',220),act_(pal,pal==='teo1'?'hurt':'happy',450)],w:pal,t:des?'...Sir? You also ah?':'Eh, Doc! Welcome, welcome! You want the window side?'},
 des?W_('teo1','Don\'t worry, sir. At night I cook for them. I save you the crispy part.'):W_(pal,'Sick parade is 0845. Go early, sir. The queue is terrible.'),
 {bg:'cell',a:[act_('you','ill',320,{c:'sway'})],t:'In the second week you get a fever. A real one.',m:'silent'},
 {bg:'clinic',a:[act_('nmo','normal',450,{s:.54}),act_('you','ill',230,{c:'sway'})],w:'you',t:'I\'m... a bit giddy only.',m:'sad'},
 {bg:'clock',t:'She looks at the clock. She looks at the queue behind you.',x:['tick','tick','tick','tick'],m:'silent'},
 {bg:'stamp',note:'"a bit giddy"',t:'Eleven seconds.',x:'stamp',shake:1}].filter(Boolean)}};
