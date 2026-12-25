/* ===== DAY 6: Exercise Steady Tiger ===== and people you only hear or see elsewhere */
Object.assign(PEOPLE,{
arj:{rk:'PTE',n:'Arjun Menon',tag:'ARJUN',coy:'Alpha',miss:'Exercise Steady Tiger, in one hour',v:5,f:'sleep',truth:'keng',voice:215,
 art:{skin:'#7d4c2c',top:60,mid:152,chin:250,hT:80,hM:74,hJ:62,sep:31,er:21,lid:.72,ey:146,nose:'long',ny:182,my:216,mw:32,ear:18,hair:'crop',bs:54,bl:50,hp:44,prop:'pillow',bags:1},
 open:'Insomnia, sir. I haven\'t slept in... *snore*',
 ask:[['When did you last sleep?','I... *snore*','sleep'],['Is that my blanket?','It\'s everybody\'s blanket, sir. In a way.']],
 temp:36.4,pulse:52,think:'*a sheep. Another sheep. A sheep reporting sick*',belly:'*snoring, but from the belly*',mark:['Crumbs: ate a full breakfast in bed','Sleep-eating, sir. Very sad.','caught','chest','crumbs'],
 puff:['*eats it without opening his eyes*','Eats in his sleep','sleep'],note:['*one arm comes out of the blanket. The $2 is gone*','$2 vanished under the blanket','','sleep'],loud:['I\'M AWAKE! I WAS NEVER... I mean I\'m always awake, sir!','Woke up from "insomnia"','caught'],shout:'BREAKFAST!',
 call:['Insomnia? Sir, we carried him here. In the bed.','Carried here in his bed'],post:['🛏️','"14 hrs. New PB."','Slept 14 hours'],
 hit:['pulse','mark','puff','note','loud','call','soc','bb_sleep'],say:'Fine. I can sleep, sir. I\'m just very, very good at it.',
 re:{A:'Okay, sir. Wake me when we reach.',B:'Light duty, dark room?',C:'Two days? That\'s one nap, sir.',R:'Hospital bed got wheels, right? Shiok.',X:'Can sleep in the cell or not?'},win:{ok:'the blanket is walking to the bus stop. There may be a man in it.',no:'he is asleep, standing, in full battle order. In formation.',x:'the policemen are carrying him. He is snoring.'},
 out:{A:'Slept through the entire exercise in a bush. The enemy never found him. He has been awarded best camouflage.',B:'Counted blankets. From inside one.',C:'Woke up on Sunday.',R:'The sleep clinic has asked to keep him.',X:'Seven days confined. Best sleep of his life.',U:'Fell asleep in the queue. Someone put a cone beside him.'}},
que:{rk:'REC',n:'Samuel Quek',tag:'QUEK',coy:'Bravo',miss:'Exercise Steady Tiger, in one hour',v:1,f:'act',truth:'keng',voice:370,
 art:{skin:'#e8bb88',top:66,mid:168,chin:252,hT:72,hM:90,hJ:74,sep:30,er:17,ey:148,ny:186,my:218,mw:20,ear:20,hair:'botak',bs:50,bl:62,hp:50,limb:22,blush:1,prop:'snorkel'},
 open:'Hhhh... water in the lungs, sir. *quack* That\'s the lungs.',
 ask:[['How did water get in?','I was looking at the sea, sir. Too hard.'],['Your chest just quacked.','Very late stage, sir.']],
 temp:36.6,pulse:74,think:'Don\'t squeeze the duck.',belly:'*squeak*',chest:'*QUACK. QUACK. QUACK.*',mark:['A label: SQUEAKY, AGE 3+','My lung is quite young, sir.','caught','bellyR','duck'],
 puff:['*eats it through the snorkel*','Ate through a snorkel','happy'],note:['*swims to it, across the floor*','Swam for $2','dive','happy'],
 pain:{bellyR:['*QUACK!* ...Ow?','His lung quacked'],chest:['*QUACK!* ...Ow?','His lung quacked']},loud:['*QUACK!*','Quacked in fright','caught'],
 call:['His lung? Sir, that\'s my bath duck. I want it back.','Stolen bath duck'],post:['🦆','"Me and my left lung"','Selfie with "left lung"'],
 hit:['pulse','mark','puff','note','pain','loud','call','soc','bb_lung'],say:'*takes out the duck* His name is Lung, sir. So I never lie.',
 re:{A:'Come, Lung. We march at dawn.',B:'Excuse land, sir?',C:'Can write one for the duck?',R:'Will they operate on him, sir?',X:'Don\'t charge the duck!'},win:{ok:'he and the duck float away on the drain. It is ankle deep.',no:'he marches off. Quack. Quack. Quack.',x:'the duck has been taken as evidence. It is in a small bag.'},
 out:{A:'The duck became the exercise mascot. Its quack warned the company of an ambush. It has a rank now.',B:'Counted blankets. The duck counted ducks.',C:'Went to the swimming complex.',R:'The X-ray showed two lungs and one duck.',X:'Seven days confined. The duck got three.',U:'Quacked in the queue until the queue moved away.'}},
lim3:{rk:'PTE',n:'Lim Boon Kiat',tag:'LIM',coy:'Bravo',miss:'Exercise Steady Tiger, in one hour',v:16,f:'ill',truth:'sick',voice:300,last:'"Again?"',artx:{prop:'',wisp:0,bags:1,pose:null},
 prev:'lim2',open:()=>got('lim2').k==='X'||got('lim').k==='X'?'...Morning, sir. I didn\'t want to come. Vikram carried me.':got('lim2').k==='U'?'...Morning, sir. You not busy today?':'...Morning, sir.',
 ask:[['What is it today, Lim?','Nothing, sir. A bit giddy only.'],['No joke today?','...Got. I had one. I forgot. *he has really forgotten*']],
 temp:40.6,pulse:148,think:'*quiet. No lift music*',belly:'*nothing*',mark:['Skin: hot, red, bone dry','*he looks at your hand as if it is far away*','ill','cheek','dry'],
 puff:['*he doesn\'t look at it*','Ignored a curry puff','ill'],note:['*it lands on his boot. He doesn\'t notice*','Didn\'t see the $2','','ill'],
 pain:{bellyR:['...That side is not my spleen, sir.',''],bellyL:['...That one is my spleen, sir. You taught me.','']},loud:['*he doesn\'t even jump*','Didn\'t react to shouting','ill'],
 call:['He covered guard duty eight nights, sir. For Desmond. He say don\'t tell you.','8 nights of guard duty, for Desmond'],post:['💤','No post today. First time in 400 days','No post today'],
 hit:[],yes:['temp','pulse','mark','puff','note','loud','call','soc','ice'],yesay:'...You believe me or not, sir?',found:[],good:['R','RI'],
 code:f=>f.k==='R'?S.used.ice?'RI':G.loose>=5?'RX':'R':f.k,
 re:{A:'Okay, sir. *he turns the wrong way for the door*',B:'Okay, sir. Can I sit... can I...',C:'Real MC... thank you, sir. I keep it nicely.',R:'Hospital? For me? ...This one real ah, sir.',RI:'Cold... shiok, sir. ...Spleen is left side, right?',X:'...Okay, sir. Today I got no joke, sorry.'},
 win:{no:'he joins the line. The man behind him is holding him up by the belt.',ok:'he is walking to the bunk. He stops. He sits down in the sun.',r:'they are running with the stretcher. You have never seen Encik Wong run.',x:'he falls before the policemen can take his arm.'},
 out:{A:'Collapsed 3 km into the exercise. He lived. His kidneys did not. He has been discharged from the army, and he doesn\'t do the voices any more.',B:'Found on the storeroom floor an hour later. He lived. His kidneys did not. He doesn\'t do the voices any more.',C:'Found in his bunk two hours later, holding the MC. He lived. His kidneys did not. He doesn\'t do the voices any more.',RX:'Heatstroke. You sent him in time, but nobody cooled him down first, and after all those nights on guard he had nothing left. He lived. His kidneys did not. He doesn\'t do the voices any more.',R:'Heatstroke. He reached the hospital with minutes to spare. Six days in the ward. On the seventh he asked the nurse which side the spleen is on.',RI:'Heatstroke. You cooled him down before the ambulance came, and that is why he still has his kidneys. On the third day he asked the nurse which side the spleen is on.',X:'Collapsed at your door. He lived. His kidneys did not. The charge sheet says "malingering". It has your stamp on it.',U:'He told Faizal, "Never mind, sir is busy." They found him behind the clinic. He lived. His kidneys did not.'}},
fai:{rk:'CPL',n:'Faizal Ahmad',tag:'FAIZAL',coy:'HQ',miss:'Nothing. He has never missed a day',v:0,f:'hurt',truth:'story',voice:280,last:'"Best medic I ever had."',
 art:{skin:'#a96f45',top:54,mid:150,chin:250,hT:74,hM:76,hJ:62,sep:29,er:18,ey:146,nose:'button',ny:180,my:214,mw:34,ear:20,hair:'crop',stache:.8,bs:56,bl:50,hp:44,prop:'bag'},
 open:['Queue finish already, sir. Last one is me.','The Keng Bible. I wrote it.'],
 ask:[['Why?','My friend Hafiz. He reported sick. Last MO looked at the clock, looked at the queue, and signed "fit". Took eleven seconds.'],['What happened to him?','Dialysis, sir. Three times a week. He was twenty.'],['You taught them to lie to me.','I wrote it so that a sick man will know how to be believed, sir. The rest, they only read the funny parts.']],
 temp:36.6,pulse:90,think:'Read the last page. Please, somebody read the last page.',belly:'*he has been standing since 0600*',mark:['Ink on his fingers','...New edition, sir. I haven\'t printed it.','hurt','armR','pen'],
 puff:['You always give people this, sir. ...Thank you.','','hurt'],note:['Sir, you do this every time. *he puts it in the clinic kopi fund*','','squat','hurt'],loud:['I\'m right here, sir.','','hurt'],
 call:['*it\'s his own number. It rings in his pocket*',''],post:['👬','Two boys in new uniforms. "Hafiz and me, day 1"','Hafiz and me, day 1'],
 hit:[],yes:['mark','bb_real','soc'],yesay:'That page was for him, sir. The rest was only so that people would keep it.',found:1,good:['A','B','C'],
 opts:{A:'"I didn\'t hear anything"',B:'Rewrite the rules together, using the Bible',C:'Give him leave. Let him go and see Hafiz',R:null,X:'Report him to HQ'},
 re:{A:'...Then I open the door tomorrow, same time, sir?',B:'The last page first. On the wall. In four languages. Can, sir. CAN.',C:'I haven\'t seen him in two months. I didn\'t know what to say. ...Okay, sir.',X:'Yes, sir. I already packed my things. The kopi machine is a bit fierce, you must hit the left side.'},
 win:{no:'he sweeps the corridor. He has swept it already.',ok:'he is taping something to the clinic door. The queue is reading it.',x:'he straightens the eye chart on his way out.'},
 out:{A:'Nothing changed, officially. The next edition is only one page long.',B:'There is a new sign at the door: "Tell us the exact time it started. We will write it down." The number of fakers did not change. The number of men found early did.',C:'He went to see Hafiz. They played cards. When he came back he burned the Bible himself, except for one page.',X:'Posted out, then charged. The new medic is very efficient. He looks at the clock a lot.'}},
ama:{rk:'',n:'Ah Ma',tag:'',voice:400,art:{skin:'#efc9a0',top:94,mid:170,chin:250,hT:62,hM:78,hJ:72,sep:29,er:15,ey:162,ny:188,my:216,mw:24,ear:22,hair:'perm',hc:'#dfe3e6',bc:'#b9bfc4',old:1,specs:1,blush:1,wear:'floral',bs:46,bl:56,hp:48,limb:20,slip:1}},
rav:{rk:'CPT',n:'Ravi Chandran',tag:'RAVI',voice:180,art:{skin:'#7a472b',top:66,mid:156,chin:262,hT:58,hM:86,hJ:112,sep:29,er:15,ey:138,nose:'bulb',ny:172,my:220,mw:60,ear:15,hair:'beret',stache:1.1,brow:15,uni:1,bs:86,bl:66,hp:50,limb:36}},
you:{rk:'CPT',n:'You',tag:'MO',voice:240,art:{skin:'#d9a77a',top:58,mid:152,chin:248,hT:72,hM:70,hJ:54,sep:28,er:17,lid:.5,ey:146,ny:180,my:212,mw:26,ear:18,bags:1}}});
PEOPLE.mdm={rk:'',n:'Mdm Tan',tag:'',voice:430,art:Object.assign({},PEOPLE.mum.art,{prop:'',wear:'floral',slip:1,pose:null})};
/* the regimental police: one long, one wide */
PEOPLE.rp1={rk:'',n:'Regimental police',tag:'RP',voice:150,art:{skin:'#e3b07d',top:40,mid:140,chin:252,hT:50,hM:54,hJ:66,sep:24,er:12,ey:138,nose:'long',ny:172,my:222,mw:26,ear:14,hair:'helmet',bs:54,bl:42,hp:38,limb:26,prop:'shades',pose:{l:[92,276,-70]}}};
PEOPLE.rp2={rk:'',n:'Regimental police',tag:'RP',voice:150,art:{skin:'#9c5f3a',top:92,mid:176,chin:256,hT:72,hM:82,hJ:92,sep:30,er:12,ey:160,nose:'bulb',ny:192,my:228,mw:34,ear:12,hair:'helmet',stache:1.2,bs:88,bl:78,hp:56,limb:38,prop:'shades',pose:{r:[-110,284,70]}}};
PEOPLE.med1={rk:'',n:'Stretcher bearer',tag:'MEDIC',voice:300,art:{skin:'#8a5433',top:60,mid:150,chin:248,hT:58,hM:62,hJ:56,sep:27,er:17,ey:146,nose:'long',ny:180,my:214,mw:24,ear:15,hair:'helmet',hlab:'+',hcol:'#2f9e5f',bs:50,bl:40,hp:38,limb:26,pose:{l:[92,276,-70]}}};
PEOPLE.med2={rk:'',n:'Stretcher bearer',tag:'MEDIC',voice:300,art:{skin:'#f0c69a',top:84,mid:168,chin:256,hT:70,hM:80,hJ:84,sep:31,er:18,ey:158,lash:1,ny:192,my:222,mw:28,ear:14,hair:'helmet',hlab:'+',hcol:'#2f9e5f',blush:1,bs:66,bl:60,hp:50,limb:32,pose:{r:[-104,284,70]}}};
/* the same man on another day shares his looks (artx: what's different today) and, for Desmond, his secrets */
PEOPLE.teo=Object.assign({},PEOPLE.teo1,PEOPLE.teo);
for(const [k,b] of [['lim2','lim'],['lim3','lim'],['teo','teo1']])PEOPLE[k].art=Object.assign({},PEOPLE[b].art,PEOPLE[k].artx);
Object.entries(PEOPLE).forEach(([id,p])=>{p.id=id;p.look=undefined});

/* what a man says and does when nothing special is written for him */
const DEF={puff:['Thank you, sir!','','happy'],note:['Sir, you dropped this.','','squat'],loud:['*jumps* Sir! I\'m right HERE!','','caught'],belly:'*gurgle*',think:'...',post:['📷','Nothing since enlistment',''],
 re:{A:'Okay, sir. Worth a try.',B:'Light duty! Sir, you are a good man.',C:'Thank you, sir! *cough* Oh ya. *cough*',R:'Hospital?! No need until like that, sir.',X:'Sir! We can talk about this!'},
 win:{no:'he walks back slowly, looking for another idea.',ok:'he punches the air. Then he remembers to be sick.',r:'the ambulance leaves with him in the front seat, choosing the radio station.',x:'two regimental policemen march him across the square.'}};
/* what you see through the window depends on what you stamped */
const winOf=(p,k)=>{const w=p.win||{},q={A:'no',B:'ok',C:'ok',R:'r',X:'x'}[k];return 'Through the window: '+(w[q]||DEF.win[q])};
