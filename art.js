/* Everything drawn. Each soldier is built from his own silly measurements (see `art` in people.js).
   x is measured from the middle of the body, y from the top; the floor is y = 476. */
const INK='#17161d';
const mix=(c,k,to=0)=>'#'+[1,3,5].map(i=>Math.round(parseInt(c.slice(i,i+2),16)*(1-k)+to*k).toString(16).padStart(2,'0')).join('');
function geo(p,ex){
 const a=Object.assign({top:54,mid:165,chin:250,hT:80,hM:78,hJ:62,sep:30,er:18,ey:150,nose:'button',ny:184,my:216,mw:34,ear:18,brow:9,hair:'crop',hc:'#1d1816',bs:56,bl:58,hp:48,bb:372,limb:26,lid:.12,wear:'camo'},(PEOPLE[p.look]||p).art);
 a.bt=a.bt||a.chin-2;
 if(ex==='pain'){a.chin+=24;a.hJ*=1.08}if(ex==='caught'){a.top-=16;a.hM*=.94}if(ex==='happy')a.hM*=1.05;
 return a}
const headPath=a=>`M${-a.hM} ${a.mid}C${-a.hM*1.02} ${a.mid-(a.mid-a.top)*.5} ${-a.hT} ${a.top} 0 ${a.top}S${a.hM*1.02} ${a.mid-(a.mid-a.top)*.5} ${a.hM} ${a.mid}C${a.hM} ${a.mid+(a.chin-a.mid)*.55} ${a.hJ} ${a.chin} 0 ${a.chin}S${-a.hM} ${a.mid+(a.chin-a.mid)*.55} ${-a.hM} ${a.mid}Z`;

/* cartoon glove-hand: fingers point along ang (0 = down) */
const hand=(x,y,ang,skin,s=1)=>{const f='M-9 6L-13 20M0 7L0 25M9 6L12 20M-10-2L-22 5';return `<g transform="translate(${x} ${y}) rotate(${ang}) scale(${s})"><path d="${f}" stroke="${INK}" stroke-width="17"/><circle r="19" fill="${INK}" stroke="none"/><path d="${f}" stroke="${skin}" stroke-width="8"/><circle r="14.500" fill="${skin}" stroke="none"/></g>`};

const NOSE={
 button:(s,d)=>`<ellipse rx="11" ry="9" fill="${s}"/>`,
 bulb:(s,d)=>`<ellipse rx="24" ry="20" fill="${mix(s,.25,190)}"/><ellipse cx="-8" cy="-7" rx="6" ry="4" fill="#fff" opacity=".6" stroke="none"/>`,
 long:(s,d)=>`<path d="M-7-38Q-30 24-6 32Q22 38 19 16Q12-8 8-38" fill="${s}"/>`,
 wide:(s,d)=>`<path d="M-12-14Q-34-4-28 8Q-18 18 0 11Q18 18 28 8Q34-4 12-14" fill="${s}"/><path d="M-16 6h4M12 6h4" stroke-width="7"/>`,
 hook:(s,d)=>`<path d="M-10-34Q42-14 34 8Q24 26-8 14" fill="${s}"/><path d="M12 11q6-6 10 0" fill="none" stroke-width="4"/>`,
 pig:(s,d)=>`<ellipse rx="26" ry="18" fill="${mix(s,.2,200)}"/><ellipse cx="-9" rx="5" ry="8" fill="${INK}" stroke="none"/><ellipse cx="9" rx="5" ry="8" fill="${INK}" stroke="none"/>`};

function mouthArt(a,ex){
 const w=a.mw,T=a.teeth,tooth=T==='gold'?'#f2c230':'#fffbe8';
 const row=(x0,x1,y,h)=>{let s='';const n=Math.max(3,Math.round((x1-x0)/13)),q=(x1-x0)/n;for(let i=0;i<n;i++){if(T==='gap'&&i===(n>>1))continue;s+=`<rect x="${x0+i*q}" y="${y}" width="${q}" height="${h}" fill="${T==='gold'&&i%3!==1?'#fffbe8':tooth}" stroke-width="3"/>`}return s+(T==='braces'?`<path d="M${x0} ${y+h/2}H${x1}" stroke="#7f97a8" stroke-width="4"/>`:'')};
 const lip=a.lips?`stroke="#c2264b" stroke-width="10"`:'';
 if(ex==='happy')return `<path d="M${-w}-8Q0-16 ${w}-8Q${w*.9} ${w*.75} 0 ${w*.78}Q${-w*.9} ${w*.75} ${-w}-8z" fill="#7a1f2b" ${lip}/>${row(-w*.72,w*.72,-9,12)}<path d="M${-w*.45} ${w*.6}Q0 ${w*.18} ${w*.45} ${w*.6}Q0 ${w*.86} ${-w*.45} ${w*.6}z" fill="#ef7f86" stroke="none"/>`;
 if(ex==='pain')return `<ellipse cy="12" rx="${w*.85}" ry="32" fill="#7a1f2b" ${lip}/>${row(-w*.5,w*.5,-18,10)}<path d="M${-w*.5} 32Q0 12 ${w*.5} 32Q0 48 ${-w*.5} 32z" fill="#ef7f86" stroke="none"/><path d="M0-4v10" stroke="#ef7f86" stroke-width="7"/>`;
 if(ex==='caught')return `<rect x="${-w}" y="-12" width="${2*w}" height="26" rx="11" fill="#fffbe8" ${lip}/><path d="M${-w} 1H${w}${[-.6,-.2,.2,.6].map(k=>`M${w*k}-12v26`).join('')}" stroke-width="4" fill="none"/>`;
 if(ex==='act')return `<path d="M${-w*.8} 4q${w*.4}-18 ${w*.8}-6t${w*.8} 2q-4 22-${w*.8} 20t-${w*.8}-16z" fill="#7a1f2b" ${lip}/><path d="M-4 14q16-6 18 6 2 22-10 22t-8-28z" fill="#ef7f86" stroke-width="4"/>`;
 if(ex==='hurt')return `<path d="M${-w*.6} 6q${w*.3}-14 ${w*.6}-6t${w*.6} 5" fill="none" ${lip}/>`;
 if(ex==='ill')return `<path d="M${-w*.8} 2q6-10 12 0t12 0 12 0 12 0" fill="none" ${lip}/><path class="drool" d="M${w*.3} 4q-6 20 3 26 9-6 3-26z" fill="#b8d98a" stroke-width="3"/>`;
 if(ex==='sleep')return `<ellipse rx="13" ry="10" fill="#7a1f2b"/><path class="drool" d="M8 4q-5 20 3 26 8-6 3-26z" fill="#bfe6f2" stroke-width="3"/>`;
 return `<path d="M${-w}-2Q0 ${w*.45} ${w}-6" fill="none" ${lip}/>${T==='buck'?`<path d="M-13 ${w*.17}h13v17h-13zM0 ${w*.17}h13v15h-13z" fill="#fffbe8" stroke-width="3.500"/>`:T==='gold'?`<path d="M${w*.35} ${w*.1}h11v9h-11z" fill="#f2c230" stroke-width="3"/>`:''}`}

function eyesArt(p,a,ex){
 const s=a.sep,big=ex==='caught'?1.42:1,r=a.er*big,y=a.ey,iris=a.iris||INK;let o='';
 [-1,1].forEach(k=>{const x=k*s*(ex==='caught'?1.1:1),q=r*(k===1&&a.wonk?1.3:1),id=`e${p.id}${ex}${k+1}`;
  if(ex==='pain'||(ex==='act'&&k===-1)){o+=`<path d="M${x-k*q} ${y-q*.7}L${x+k*q*.7} ${y}L${x-k*q} ${y+q*.7}" fill="none" stroke-width="7" transform="${ex==='act'?`rotate(180 ${x} ${y})`:''}"/>`;return}
  if(ex==='happy'){o+=`<path d="M${x-q} ${y+q*.4}Q${x} ${y-q*1.4} ${x+q} ${y+q*.4}" fill="none" stroke-width="7"/>`;return}
  const lid=ex==='sleep'?1:ex==='ill'?.58:ex==='caught'?0:ex==='hurt'?.12:a.lid,pr=ex==='caught'?Math.max(3,q*.17):ex==='hurt'?q*.62:q*.42;
  o+=`<clipPath id="${id}"><ellipse cx="${x}" cy="${y}" rx="${q}" ry="${q*1.12}"/></clipPath><ellipse cx="${x}" cy="${y}" rx="${q}" ry="${q*1.12}" fill="#fff"/><g clip-path="url(#${id})" stroke="none"><g class="pup" data-r="${q*.5}">${a.iris?`<circle cx="${x}" cy="${y+2}" r="${pr*1.5}" fill="${iris}"/>`:''}<circle cx="${x}" cy="${y+2}" r="${pr}" fill="${INK}"/><circle cx="${x+pr*.35}" cy="${y+2-pr*.4}" r="${pr*.3}" fill="#fff"/></g>
   ${ex==='caught'?`<path d="M${x-q} ${y}l${q*.4}-3M${x-q} ${y+6}l${q*.35} 2M${x+q} ${y-4}l${-q*.4} 2" stroke="#d8606a" stroke-width="2.500"/>`:''}<rect x="${x-q-2}" y="${y-q*1.3}" width="${2*q+4}" height="${q*2.4*lid+q*.18}" fill="${mix(a.skin,.16)}"/></g>
   <path d="M${x-q} ${y-q*1.12+q*2.24*lid}Q${x} ${y-q*1.12+q*2.24*lid+(lid>.9?7:-3)} ${x+q} ${y-q*1.12+q*2.24*lid}" fill="none" stroke-width="5" ${lid<.05?'opacity="0"':''}/><ellipse cx="${x}" cy="${y}" rx="${q}" ry="${q*1.12}" fill="none"/>
   ${a.lash?`<path d="M${x+k*q*.8} ${y-q*.7}l${k*11}-9M${x+k*q} ${y-q*.3}l${k*12}-3" stroke-width="4"/>`:''}`;
  if(ex==='hurt')o+=`<path class="tear" d="M${x+k*q*.5} ${y+q}q-9 15 0 19 9-4 0-19z" fill="#8fd6ee" stroke-width="3.500"/>`});
 if(a.bags||ex==='ill')o+=[-1,1].map(k=>`<path d="M${k*s-r*.8} ${y+r*1.4}q${r*.8} 10 ${r*1.6} 0M${k*s-r*.5} ${y+r*1.4+8}q${r*.5} 6 ${r} 0" fill="none" stroke="#5b3f58" stroke-width="4" opacity=".75"/>`).join('');
 const b={normal:[0,0],act:[14,-12],caught:[-16,-34],happy:[-6,-12],pain:[20,2],hurt:[-20,-8],ill:[-14,2],sleep:[0,4]}[ex],by=y-r*1.12-13+b[1],bw=a.sep*.62+8;
 o+=a.uni?`<path class="brow" d="M${-s-bw} ${by}Q${-s*.4} ${by+b[0]*.5} 0 ${by+b[0]}Q${s*.4} ${by+b[0]*.5} ${s+bw} ${by}" fill="none" stroke="${a.bc||INK}" stroke-width="${a.brow}"/>`
  :`<g class="brow" stroke="${a.bc||INK}" stroke-width="${a.brow}" fill="none"><path d="M${-s-bw} ${by-b[0]*.6}Q${-s} ${by-9} ${-s+bw} ${by+b[0]*.6}"/><path d="M${s-bw} ${by+(ex==='act'?-b[0]:b[0]*.6)}Q${s} ${by-9} ${s+bw} ${by-b[0]*.6}"/></g>`;
 return o}

const HAIR={
 botak:a=>`<g clip-path="url(#CLIP)" stroke="none"><path d="M-150-40H150V${hl(a)}Q0 ${hl(a)-24}-150 ${hl(a)}z" fill="${a.hc}" opacity=".2"/><path d="M-150-40H150V${hl(a)}Q0 ${hl(a)-24}-150 ${hl(a)}z" fill="url(#stubble)" opacity=".7"/><ellipse cx="${-a.hT*.34}" cy="${a.top+20}" rx="22" ry="9" fill="#fff" opacity=".75" transform="rotate(-18 ${-a.hT*.34} ${a.top+20})"/></g>`,
 crop:a=>`<g clip-path="url(#CLIP)" stroke="none"><path d="M-150-40H150V${a.ey+6}H${a.hM-9}Q${a.hM-12} ${hl(a)+6} ${a.hM*.62} ${hl(a)}Q0 ${hl(a)-16} ${-a.hM*.62} ${hl(a)}Q${12-a.hM} ${hl(a)+6} ${9-a.hM} ${a.ey+6}H-150z" fill="${a.hc}" opacity=".72"/><path d="M-150-40H150V${hl(a)}Q0 ${hl(a)-16}-150 ${hl(a)}z" fill="${a.hc}" opacity=".55"/></g>`,
 flat:a=>HAIR.crop(a)+`<path d="M${-a.hT*.82} ${a.top+22}L${-a.hT*.98} ${a.top-26}Q0 ${a.top-36} ${a.hT*.98} ${a.top-26}L${a.hT*.82} ${a.top+22}Q0 ${a.top-2} ${-a.hT*.82} ${a.top+22}z" fill="${a.hc}"/>`,
 quiff:a=>HAIR.crop(a)+`<path d="M${-a.hT*.6} ${a.top+20}Q${-a.hT*.8} ${a.top-26} ${-a.hT*.1} ${a.top-18}Q${a.hT*.1} ${a.top-52} ${a.hT*.6} ${a.top-28}Q${a.hT*1.1} ${a.top-8} ${a.hT*.6} ${a.top+20}Q0 ${a.top} ${-a.hT*.6} ${a.top+20}z" fill="${a.hc}"/>`,
 comb:a=>`<g fill="none" stroke="${a.hc}" stroke-width="5"><path d="M${-a.hM+6} ${a.ey-20}Q${-a.hT*.4} ${a.top-26} ${a.hT*.7} ${a.top+14}M${-a.hM+4} ${a.ey-12}Q${-a.hT*.3} ${a.top-8} ${a.hT*.75} ${a.top+26}M${-a.hM+4} ${a.ey-26}Q-10 ${a.top-46} ${a.hT*.5} ${a.top-4}"/></g><path d="M${a.hM-6} ${a.ey-26}q14 16 4 34M${-a.hM+6} ${a.ey-26}q-14 16-4 34" stroke="${a.hc}" stroke-width="13"/>`,
 bun:a=>`<circle cy="${a.top-14}" r="27" fill="${a.hc}"/><path d="M-18 ${a.top-24}q18 14 36 0M-20 ${a.top-10}q20 12 40 0" fill="none" stroke="#6b5a50" stroke-width="3"/><g clip-path="url(#CLIP)"><path d="M-150-40H150V${a.ey+20}H${a.hM-6}Q${a.hM*.7} ${hl(a)-4} 0 ${hl(a)-14}Q${-a.hM*.7} ${hl(a)-4} ${6-a.hM} ${a.ey+20}H-150z" fill="${a.hc}"/></g>`,
 perm:a=>{let s='';for(let i=0;i<9;i++){const t=Math.PI*(1.08+i*.105),x=Math.cos(t)*(a.hM+10),y=a.mid-18+Math.sin(t)*(a.mid-a.top+4);s+=`<circle cx="${x}" cy="${y}" r="25" fill="${a.hc}"/>${a.curl?`<rect x="${x-17}" y="${y-9}" width="34" height="18" rx="7" fill="#ef86b0" stroke-width="4"/><path d="M${x-6} ${y-9}v18M${x+6} ${y-9}v18" stroke-width="2.500"/>`:`<path d="M${x-10} ${y}q10-14 18 0" fill="none" stroke-width="3" opacity=".35"/>`}`}return s},
 helmet:a=>{const y=a.ey-a.er-12,w=a.hM+15;return `<path d="M${-w} ${y}Q${-w} ${a.top-34} 0 ${a.top-36}Q${w} ${a.top-34} ${w} ${y}Q0 ${y-12} ${-w} ${y}z" fill="#fff"/><path d="M${-w-9} ${y+3}Q0 ${y-14} ${w+9} ${y+3}" fill="none" stroke-width="11"/><path d="M${-w+1} ${y-15}Q0 ${y-28} ${w-1} ${y-15}" fill="none" stroke="${a.hcol||'#e8343f'}" stroke-width="8"/><text y="${(a.top+y)/2-10}" text-anchor="middle" font-size="26" font-weight="900" fill="${a.hcol||INK}" stroke="none">${a.hlab||'RP'}</text>`},
 turban:a=>{const y=a.ey-a.er-20,w=a.hM+20;return `<path d="M${-w} ${y+10}Q${-w-10} ${a.top-52} 0 ${a.top-62}Q${w+10} ${a.top-52} ${w} ${y+10}Q${w*.4} ${y-26} 0 ${y-30}Q${-w*.4} ${y-26} ${-w} ${y+10}z" fill="#4d6040"/><path d="M${-w+4} ${y-14}Q${-w*.2} ${a.top-30} ${w*.5} ${a.top-50}M${-w+14} ${y-36}Q0 ${a.top-34} ${w*.75} ${a.top-32}M${w-4} ${y-14}Q${w*.4} ${a.top-16} 0 ${y-30}M${w-10} ${y-34}Q${w*.4} ${a.top-34} ${-w*.1} ${a.top-60}" fill="none" stroke-width="4" opacity=".65"/><circle cy="${a.top-26}" r="13" fill="#e9c33a"/><path d="M0 ${a.top-35}v18M-7 ${a.top-27}h14" stroke-width="3"/>`},
 beret:a=>HAIR.crop(a)+`<path d="M${-a.hT-14} ${a.top+20}Q${-a.hT-10} ${a.top-16} 6 ${a.top-20}Q${a.hT+44} ${a.top-18} ${a.hT+34} ${a.top+26}Q0 ${a.top-2} ${-a.hT-14} ${a.top+20}z" fill="#2f5b46"/><circle cx="-16" cy="${a.top+2}" r="7" fill="#e9c33a" stroke-width="3"/>`};
const hl=a=>a.top+(a.ey-a.top)*.36;

/* What each man walks in with. back is behind him, front over his face and body, last over his hands. */
const PROP={
 apron:a=>({body:`<path d="M-24 ${a.bt+30}h48l6 46h${a.hp-8}l8 ${a.bb-a.bt-34}q${-a.hp-22} 18 ${-2*a.hp-44} 0l8 ${a.bt-a.bb+34}h${a.hp-8}z" fill="#fff"/><path d="M-24 ${a.bt+30}L${-a.bs*.55} ${a.bt+4}M24 ${a.bt+30}L${a.bs*.55} ${a.bt+4}" stroke-width="6"/><g fill="#8a4f2a" stroke="none"><circle cx="-22" cy="${a.bb-26}" r="8"/><circle cx="-8" cy="${a.bb-14}" r="4"/><circle cx="24" cy="${a.bb-44}" r="6"/><path d="M14 ${a.bb-12}q12-10 22 2-10 10-22-2z" fill="#c9262f"/></g>`}),
 shades:a=>({front:`<path d="M${-a.sep-30} ${a.ey-14}h${a.sep*2+60}l-6 13q-6 21-27 21t-26-23h-10q-5 23-26 23t-27-21z" fill="#1b1b22"/><path d="M${-a.sep-14} ${a.ey-4}l11 14M${a.sep-10} ${a.ey-4}l11 14" stroke="#fff" stroke-width="5" opacity=".7"/>`}),
 towel:a=>({front:`<path d="M${-a.hM*.8} ${a.top+26}Q0 ${a.top-26} ${a.hM*.8} ${a.top+26}L${a.hM*.74} ${a.top+58}Q0 ${a.top+18} ${-a.hM*.74} ${a.top+58}z" fill="#fff"/><path d="M${-a.hM*.76} ${a.top+48}Q0 ${a.top+6} ${a.hM*.76} ${a.top+48}" fill="none" stroke="#3f78c2" stroke-width="5"/><text y="${a.top+20}" text-anchor="middle" font-size="15" font-weight="bold" fill="#c33" stroke="none">GOOD MORNING</text>`}),
 crutch:a=>({last:`<g transform="translate(${a.bl+62} ${a.bt+30}) rotate(8)"><path d="M-14 190L-5 20V-20M14 190L5 20V-20M-10 110H10" stroke-width="11"/><path d="M-14 190L-5 20V-20M14 190L5 20V-20M-10 110H10" stroke="#d9a066" stroke-width="5"/><path d="M-22 192q22 18 44 0" stroke-width="16"/><path d="M-7-26h14v14H-7z" fill="#444"/></g>`,front:`<path d="M${-a.hM-1} ${a.ey-42}Q0 ${a.ey-56} ${a.hM+1} ${a.ey-42}l-2 17Q0 ${a.ey-40} ${2-a.hM} ${a.ey-25}z" fill="#ff5fa2"/>`}),
 drip:a=>({back:`<g transform="translate(${a.bl+66} 0)"><path d="M0 476V96M-26 476h52M0 96q26-22 30 10" fill="none" stroke-width="8"/><rect x="10" y="106" width="42" height="60" rx="8" fill="#7ed957"/><text x="31" y="132" text-anchor="middle" font-size="13" font-weight="bold" stroke="none" fill="#fff">100</text><text x="31" y="150" text-anchor="middle" font-size="13" font-weight="bold" stroke="none" fill="#fff">MINUS</text></g>`,last:`<path d="M${a.bl+97} 168Q${a.bl+80} 330 ${a.bl+22} 352" fill="none" stroke="#7ed957" stroke-width="5"/>`}),
 ladle:a=>({back:`<g transform="translate(${-a.bl-14} ${a.bt+50}) rotate(-24)"><path d="M0 40V-54" stroke-width="12"/><path d="M0 40V-54" stroke="#b9c3c9" stroke-width="5"/><path d="M-20-54a20 16 0 0 0 40 0z" fill="#b9c3c9"/></g>`}),
 jacket:a=>({body:`<path d="M${-a.bs-8} ${a.bt+16}Q${-a.bl-26} ${a.bt+80} ${-a.hp-12} ${a.bb+6}H-12V${a.bt+10}zM${a.bs+8} ${a.bt+16}Q${a.bl+26} ${a.bt+80} ${a.hp+12} ${a.bb+6}H12V${a.bt+10}z" fill="#ffc400"/><path d="M-12 ${a.bt+40}h-24M12 ${a.bt+40}h24" stroke-width="4"/>`,front:`<path d="M${-a.hJ*.72} ${a.chin-14}Q0 ${a.chin+30} ${a.hJ*.72} ${a.chin-14}l6 24Q0 ${a.chin+54} ${-a.hJ*.72-6} ${a.chin+10}z" fill="#e85d75"/><path d="M20 ${a.chin+18}l8 62h26l-8-66z" fill="#e85d75"/><path d="M24 ${a.chin+44}h26M27 ${a.chin+60}h25" stroke="#fff" stroke-width="5"/>`}),
 mcpaper:(a,h)=>({last:h?'':`<g transform="translate(${a.bl+34} ${a.bt-26}) rotate(9)"><path d="M-6-44h76V58H-6z" fill="#fff"/><text x="32" y="-14" text-anchor="middle" font-size="26" font-weight="bold" stroke="none" fill="${INK}">MC</text><text x="32" y="6" text-anchor="middle" font-size="12" font-family="Comic Sans MS,cursive" stroke="none" fill="#c33">100% REAL</text><path d="M6 20h52M6 32h52M6 44h30" stroke-width="4"/></g>`,front:`<path d="M${-a.bs*.6} ${a.chin+2}Q0 ${a.chin+66} ${a.bs*.6} ${a.chin+2}" fill="none" stroke="#e9b91f" stroke-width="8" stroke-dasharray="9 6"/><path d="M${-a.sep-24} ${hl(a)-10}h${a.sep*2+48}M${-a.sep-22} ${hl(a)-10}q22 30 44 0zM${a.sep-22} ${hl(a)-10}q22 30 44 0z" fill="#222"/>`}),
 umbrella:(a,h)=>({back:`<path d="M${a.bl+40} 340V-30" stroke-width="9"/><path d="M${a.bl-120} 26Q${a.bl-104}-74 ${a.bl+40}-80Q${a.bl+184}-74 ${a.bl+200} 26q-20-20-40 0-20-20-40 0-20-22-40 0-20-22-40 0-20-22-40 0-20-22-40 0-20-22-40 0z" fill="#e8436f"/><path d="M${a.bl+40}-80Q${a.bl-30}-50 ${a.bl-40} 26M${a.bl+40}-80Q${a.bl+110}-50 ${a.bl+120} 26" fill="none" stroke-width="4"/>`,front:h?'':`<path d="M${-a.sep-34} ${a.ey-18}h${a.sep*2+68}l-6 14q-6 24-30 24t-30-26h-10q-6 26-30 26t-30-24z" fill="#1b1b22"/><path d="M${-a.sep-18} ${a.ey-6}l14 18M${a.sep-12} ${a.ey-6}l14 18" stroke="#fff" stroke-width="5" opacity=".6"/>`}),
 sign:(a,h,p)=>({last:`<g transform="translate(0 ${a.bt+78})"><path d="M0 0v96" stroke-width="13"/><path d="M0 0v96" stroke="#d9a066" stroke-width="6"/><rect x="-74" y="-46" width="148" height="66" rx="5" fill="#fff"/><text y="-16" text-anchor="middle" font-size="19" font-weight="bold" stroke="none" fill="${INK}">${h?'OOPS':'NO VOICE'}</text><text y="6" text-anchor="middle" font-size="16" font-family="Comic Sans MS,cursive" stroke="none" fill="#c33">${h?':(':'very sad :('}</text></g>`}),
 mummy:a=>{let s='';for(let y=a.top+16;y<a.chin-6;y+=30)if(Math.abs(y-a.ey)>30)s+=`<path d="M${-a.hM-6} ${y+10}Q0 ${y-10} ${a.hM+6} ${y}v22Q0 ${y+14} ${-a.hM-6} ${y+32}z" fill="#fff"/>`;let b='';for(let y=a.bt+12;y<a.bb-16;y+=34)b+=`<path d="M${-a.bl-8} ${y+12}L${a.bl+8} ${y}v22L${-a.bl-8} ${y+34}z" fill="#fff"/>`;return{body:b,front:s+`<path d="M${a.hM-4} ${a.top+50}q40 20 20 60 34 20 14 60" fill="none" stroke-width="15"/><path d="M${a.hM-4} ${a.top+50}q40 20 20 60 34 20 14 60" fill="none" stroke="#fff" stroke-width="8"/>`}},
 whistle:a=>({front:`<path d="M${-a.bs*.5} ${a.chin+2}Q0 ${a.chin+60} ${a.bs*.5} ${a.chin+2}" fill="none" stroke="#ff8a00" stroke-width="5"/><path d="M-12 ${a.chin+32}h26v10h-10a10 10 0 1 1-16-10z" fill="#ff8a00" stroke-width="4"/>`}),
 onion:(a,h)=>({last:`<g transform="translate(${-a.bl-22} ${a.bt+16})"><path d="M0-26q-8-10-4-20M2-26q8-8 8-18" stroke="#5fa04e" stroke-width="5" fill="none"/><path d="M0-28Q34-10 30 12 22 34 0 34T-30 12Q-34-10 0-28z" fill="#c77fb0"/><path d="M0-26Q14 4 0 32M0-26Q-14 4 0 32" fill="none" stroke-width="3"/></g>`}),
 stick:a=>({last:`<path d="M${-a.bl-30} ${a.bb-34}L${a.bl+44} ${a.bb-76}" stroke-width="14"/><path d="M${-a.bl-30} ${a.bb-34}L${a.bl+44} ${a.bb-76}" stroke="#8a4f2a" stroke-width="6"/>`,body:`<g stroke-width="3"><rect x="${-a.bs+16}" y="${a.bt+58}" width="38" height="11" fill="#e8436f"/><rect x="${-a.bs+16}" y="${a.bt+69}" width="38" height="11" fill="#3f78c2"/></g>`}),
 chair:a=>({back:`<path d="M${-a.bl-22} ${a.bt+10}q0-24 24-24h${2*a.bl-4}q24 0 24 24v120h${-2*a.bl-44}z" fill="#3b4a63"/><path d="M0 400v50M-70 470q70-34 140 0" fill="none" stroke-width="12"/><circle cx="-70" cy="470" r="9" fill="#444"/><circle cx="70" cy="470" r="9" fill="#444"/>`}),
 chicken:(a,h)=>({front:`<g transform="translate(4 ${a.top+12})"><g class="peck"><path d="M-46-6Q-58-52-26-50Q-8-46 0-34Q6-66 26-64Q46-60 38-34Q52-6 22 2Q-14 14-46-6z" fill="#fff"/><path d="M14-66q0-14 8-8 4-12 10-2 10-4 6 10" fill="#e8343f" stroke-width="4"/><path d="M42-48l20 7-20 9z" fill="#ffae00" stroke-width="4"/><circle cx="29" cy="-48" r="${h?8:4}" fill="${h?'#fff':INK}" stroke-width="3"/>${h?`<circle cx="30" cy="-48" r="2.500" fill="${INK}" stroke="none"/>`:''}<path d="M-30-22q14 14 28 0" fill="none" stroke-width="4"/></g></g>`}),
 kopi:a=>({last:`<g transform="translate(${a.bl+30} ${a.bb-36})"><path d="M0-34V0" stroke="#3c8a57" stroke-width="4"/><path d="M-15 42l3-38 5-6H8l5 6 3 38q-15 6-31 0z" fill="#8a4f2a"/><path d="M4-2l9-34" stroke="#e8436f" stroke-width="5"/></g>`}),
 handbag:a=>({front:`<path d="M-26 ${a.my-24}q13-15 26 0 13-15 26 0" fill="none" stroke-width="8" stroke-linecap="round"/>`,last:`<g transform="translate(${a.bl+30} ${a.bt+96})"><path d="M-20 0Q0-64 20 0" fill="none" stroke-width="6"/><path d="M-36 0h72l7 52h-86z" fill="#b5532d"/><circle cy="14" r="7" fill="#e9c33a"/></g>`}),
 pillow:(a,h)=>({back:`<path d="M${-a.hM-36} ${a.top+10}Q0 ${a.top-26} ${a.hM+36} ${a.top+10}Q${a.hM+18} ${a.mid} ${a.hM+40} ${a.chin-10}Q0 ${a.chin+20} ${-a.hM-40} ${a.chin-10}Q${-a.hM-18} ${a.mid} ${-a.hM-36} ${a.top+10}z" fill="url(#batik)"/>`,body:`<path d="M${-a.bs-26} ${a.bt+24}Q0 ${a.bt-4} ${a.bs+26} ${a.bt+24}L${a.hp+48} ${a.bb+52}q-14 14-28 0t-28 0-28 0-28 0-28 0-28 0-28 0z" fill="url(#floral)"/>`}),
 snorkel:a=>({front:`<rect x="${-a.sep-32}" y="${a.ey-30}" width="${2*a.sep+64}" height="58" rx="22" fill="#7fd3e855" stroke-width="13"/><rect x="${-a.sep-32}" y="${a.ey-30}" width="${2*a.sep+64}" height="58" rx="22" fill="none" stroke="#ff5b3a" stroke-width="5"/><path d="M14 ${a.my+4}Q${a.hM+44} ${a.my+20} ${a.hM+30} ${a.top-34}" fill="none" stroke-width="18"/><path d="M14 ${a.my+4}Q${a.hM+44} ${a.my+20} ${a.hM+30} ${a.top-34}" fill="none" stroke="#ff5b3a" stroke-width="9"/>`,body:`<path d="M${-a.bl+12} ${a.bt+78}q-4-28 18-28 18 0 16 16l20 0q4 26-20 28t-34-16z" fill="#ffd22e"/><path d="M${-a.bl+18} ${a.bt+62}l-15 4 14 6z" fill="#ff8a00" stroke-width="3"/>`}),
 bag:a=>({body:`<path d="M${-a.bs+6} ${a.bt+16}L${a.hp+6} ${a.bb-22}" stroke-width="15"/><path d="M${-a.bs+6} ${a.bt+16}L${a.hp+6} ${a.bb-22}" stroke="#7a6a48" stroke-width="7"/>`,last:`<g transform="translate(${a.hp+20} ${a.bb-14})"><path d="M-28-22h58v48h-58z" fill="#7a6a48"/><path d="M1-12v26M-12 1h26" stroke="#fff" stroke-width="9"/></g>`}),
 names:a=>({body:`<g transform="translate(0 ${a.bt+74}) rotate(-4)"><rect x="-52" y="-22" width="104" height="44" fill="#ffe45c"/><text y="-3" text-anchor="middle" font-size="15" font-weight="bold" stroke="none" fill="${INK}">MY NAME IS</text><text y="15" text-anchor="middle" font-size="15" font-family="Comic Sans MS,cursive" stroke="none" fill="#c33">? ? ?</text></g>`}),
 stacked:(a,h)=>({body:`<g class="eyes2"><path d="M-46 ${a.bt+126}q46-22 92 0" fill="none" stroke-width="5"/><ellipse cx="-20" cy="${a.bt+152}" rx="${h?18:13}" ry="${h?19:12}" fill="#fff"/><ellipse cx="20" cy="${a.bt+152}" rx="${h?18:13}" ry="${h?19:12}" fill="#fff"/><g class="pup" data-r="6"><circle cx="-20" cy="${a.bt+153}" r="4" fill="${INK}"/></g><g class="pup" data-r="6"><circle cx="20" cy="${a.bt+153}" r="4" fill="${INK}"/></g></g>`,back:`<path d="M${-a.bl} ${a.bt+170}q-60 20-48 70M${a.bl} ${a.bt+170}q60 20 48 70" fill="none" stroke-width="36"/><path d="M${-a.bl} ${a.bt+170}q-60 20-48 70M${a.bl} ${a.bt+170}q60 20 48 70" fill="none" stroke="url(#camo)" stroke-width="25"/>${hand(-a.bl-48,a.bt+246,0,a.skin)}${hand(a.bl+48,a.bt+246,0,a.skin)}`})};

function face(p,ex,bump=0){
 const a=geo(p,ex),shocked=ex==='caught'||ex==='pain',skin=ex==='ill'?mix(a.skin,.32,175):a.skin,dk=mix(skin,.24),H=headPath(a),c='h'+p.id+ex,pr=a.prop?PROP[a.prop](a,shocked,p):{},wear=a.wear==='camo'?'url(#camo)':a.wear==='floral'?'url(#floral)':a.wear;
 const mid=(a.bt+a.bb)/2,torso=`M${-a.bs+12} ${a.bt}Q${-a.bs-8} ${a.bt+2} ${-a.bs} ${a.bt+30}Q${-a.bl-14} ${mid+10} ${-a.hp} ${a.bb}Q0 ${a.bb+12} ${a.hp} ${a.bb}Q${a.bl+14} ${mid+10} ${a.bs} ${a.bt+30}Q${a.bs+8} ${a.bt+2} ${a.bs-12} ${a.bt}Z`;
 /* where the hands go */
 const sx=a.bs-10,sy=a.bt+32,out=Math.max(a.bl,a.bs)+26;let r=[-out,a.bb-4,0],l=[out,a.bb-4,0];const A=a.pose||{};
 if(A.r)r=A.r;if(A.l)l=A.l;
 if(ex==='caught'){r=[-out-22,a.bt-34,180];l=[out+22,a.bt-34,180]}else if(ex==='happy'){r=[-out-8,a.bt-6,165];l=[out+8,a.bt-6,195]}else if(ex==='pain'){r=[-a.hM*.8,a.chin-30,170];l=[a.hM*.8,a.chin-30,190]}else if(ex==='sleep'||ex==='hurt'){r=[-out+6,a.bb,0];l=[out-6,a.bb,0]}
 const arm=(k,h)=>{const d=`M${k*sx} ${sy}Q${(k*sx+h[0])/2+k*26} ${(sy+h[1])/2+12} ${h[0]} ${h[1]}`,w=a.limb;return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w+12}"/><path d="${d}" fill="none" stroke="${wear}" stroke-width="${w}"/>${hand(h[0],h[1],h[2]||0,skin,Math.max(.8,w/27))}`};
 const lw=Math.min(24,a.hp*.44),leg=k=>`<g class="lg${k<0?'R':'L'}"><path d="M${k*a.hp*.5-lw} ${a.bb-6}h${2*lw}l3 ${440-a.bb}h${-2*lw-6}z" fill="${a.wear==='floral'?skin:a.wear==='camo'?'url(#camo)':'#46506a'}"/>${a.slip?`<path d="M${k*a.hp*.5-20*(k>0?1:1.6)} 456q26-20 52 6l0 12h-54z" fill="${skin}"/><path d="M${k*a.hp*.5-20*(k>0?1:1.6)-4} 472h62" stroke="#3f78c2" stroke-width="10"/><path d="M${k*a.hp*.5+(k>0?6:-6)} 456l14 12" stroke="#3f78c2" stroke-width="6"/>`:`<path transform="translate(${k*a.hp*.5} 0) scale(${k} 1)" d="M${-lw-5} 428h${2*lw+10}v16q34 0 36 32H${-lw-7}z" fill="#33363d"/><path transform="translate(${k*a.hp*.5} 0) scale(${k} 1)" d="M${-lw+4} 440h${2*lw-6}M${-lw+4} 450h${2*lw-2}" stroke="#aab3ba" stroke-width="3.500"/><path transform="translate(${k*a.hp*.5} 0) scale(${k} 1)" d="M${lw+14} 454q12 3 14 13" stroke="#fff" opacity=".5" stroke-width="5" fill="none"/>`}</g>`;
 const M=p.mark,mz=M&&spots(p)[M[3]];
 return `<g transform="translate(160 0)"><defs><clipPath id="${c}"><path d="${H}"/></clipPath><clipPath id="t${c}"><path d="${torso}"/></clipPath></defs>
 <ellipse cy="477" rx="${a.hp+62}" ry="12" fill="#17161d38"/>
 <g class="fig ${ex}" stroke="${INK}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round">
 ${pr.back?`<g class="bod">${pr.back}</g>`:''}${leg(-1)}${leg(1)}
 <g class="bod"><path d="${torso}" fill="${wear}"/><g clip-path="url(#t${c})" stroke="none"><path d="${torso}" transform="translate(${-a.bl*.36} -8)" fill="none"/><path d="M${a.bl*.42} ${a.bt}Q${a.bl*1.1} ${mid} ${a.hp*.5} ${a.bb+20}H200V${a.bt}z" fill="${INK}" opacity=".22"/></g>
  ${a.gut?`<path d="M-26 ${a.bb-44}Q0 ${a.bb-60} 26 ${a.bb-44}Q34 ${a.bb-8} 0 ${a.bb-4}Q-34 ${a.bb-8}-26 ${a.bb-44}z" fill="${skin}" stroke-width="5"/><path d="M-3 ${a.bb-26}q3 6 6 0" stroke-width="5" fill="none"/>`:''}
  ${a.wear==='camo'?`<path d="M${-a.hp-4} ${a.bb-14}Q0 ${a.bb-2} ${a.hp+4} ${a.bb-14}" fill="none" stroke-width="11" stroke="#2c2a22"/><rect x="-13" y="${a.bb-18}" width="26" height="18" fill="#d9b13b" stroke-width="4"/><rect x="${a.bs*.12}" y="${a.bt+40}" width="${Math.max(44,p.tag.length*9.5)}" height="18" fill="#aebb86" stroke-width="3"/><text x="${a.bs*.12+Math.max(44,p.tag.length*9.5)/2}" y="${a.bt+54}" text-anchor="middle" font-size="13" font-weight="bold" fill="${INK}" stroke="none">${p.tag}</text>`:''}${pr.body||''}</g>
 <g class="hd">
  ${[-1,1].map(k=>`<ellipse cx="${k*(a.hM+a.ear*.35)}" cy="${a.ey+16}" rx="${a.ear}" ry="${a.ear*1.35}" fill="${k>0?dk:skin}"/><path d="M${k*(a.hM+a.ear*.6)} ${a.ey+6}q${-k*a.ear*.5} ${a.ear*.4} 0 ${a.ear}" fill="none" stroke-width="4"/>`).join('')}
  ${a.hair==='perm'||a.hair==='bun'?'':''}${bump?`<path class="bumpy" d="M${-6-bump*8} ${a.top+20}C${-10-bump*9} ${a.top-20-bump*24} ${16+bump*9} ${a.top-20-bump*24} ${14+bump*8} ${a.top+20}z" fill="#f2857c"/>`:''}
  <path d="${H}" fill="${dk}"/><g clip-path="url(#${c})" stroke="none"><path d="${H}" fill="url(#dots)" opacity=".35"/><path d="${H}" transform="translate(${-a.hM*.2} -7)" fill="${skin}"/>
   ${ex==='happy'||ex==='ill'||a.blush?`<ellipse cx="${-a.hM*.66}" cy="${a.my-12}" rx="20" ry="12" fill="#f0565c" opacity=".38"/><ellipse cx="${a.hM*.66}" cy="${a.my-12}" rx="20" ry="12" fill="#f0565c" opacity=".38"/>`:''}
   ${a.freck?[-1,1].map(k=>`<g fill="#b5653c">${[[0,0],[9,5],[-8,6],[3,11]].map(q=>`<circle cx="${k*a.hM*.55+q[0]}" cy="${a.my-22+q[1]}" r="2.600"/>`).join('')}</g>`).join(''):''}
   ${a.acne?`<g fill="#e0514a">${[[-.6,.1],[-.45,.4],[.62,.2],[.3,-.9],[.5,.55]].map(q=>`<circle cx="${a.hM*q[0]}" cy="${a.my-16+q[1]*40}" r="4.200"/>`).join('')}</g>`:''}
   ${a.stub?`<path d="M${-a.hM} ${a.my-16}Q0 ${a.my-40} ${a.hM} ${a.my-16}V${a.chin+9}H${-a.hM}z" fill="${INK}" opacity=".2"/>`:''}
   ${a.beard?`<path d="M${-a.hM-4} ${a.ey+10}Q${-a.hM*.6} ${a.my-34} 0 ${a.my-26}Q${a.hM*.6} ${a.my-34} ${a.hM+4} ${a.ey+10}V${a.chin+9}H${-a.hM-4}z" fill="${a.hc}"/>`:''}</g>
  ${a.beard?`<path d="M${-a.hJ*.7} ${a.chin-14}Q${-a.hJ*.3} ${a.chin+30} 0 ${a.chin+34}Q${a.hJ*.3} ${a.chin+30} ${a.hJ*.7} ${a.chin-14}" fill="${a.hc}"/>`:''}<path d="${H}" fill="none"/>
  ${a.old?`<path d="M${-a.sep-a.er-16} ${a.ey-4}l-10-8M${-a.sep-a.er-16} ${a.ey+6}l-12 3M${a.sep+a.er+16} ${a.ey-4}l10-8M${a.sep+a.er+16} ${a.ey+6}l12 3M-20 ${hl(a)+12}q20-8 40 0M${-a.mw-14} ${a.my-16}q-9 14-2 28M${a.mw+14} ${a.my-16}q9 14 2 28" fill="none" stroke-width="3.500" opacity=".6"/>`:''}
  ${HAIR[a.hair](a).replace(/#CLIP/g,'#'+c)}${a.wisp?`<path class="wisp" d="M0 ${a.top}q-14-26 6-40" fill="none" stroke-width="5"/>`:''}
  <g class="eyes">${eyesArt(p,a,ex)}</g>
  ${a.specs?`<g fill="#ffffff30" stroke-width="8">${[-1,1].map(k=>`<rect x="${k*a.sep-a.er-9}" y="${a.ey-a.er-9}" width="${2*a.er+18}" height="${2*a.er+20}" rx="10"/>`).join('')}<path d="M${-a.sep+a.er+9} ${a.ey-6}h${Math.max(2,2*a.sep-2*a.er-18)}"/></g>`:''}
  <g transform="translate(0 ${a.my})"><g class="shut">${mouthArt(a,ex)}</g><g class="open"><ellipse rx="${a.mw*.6}" ry="16" fill="#7a1f2b"/><path d="M${-a.mw*.34}-12h${a.mw*.68}v8h${-a.mw*.68}z" fill="#fffbe8" stroke-width="3"/></g></g>
  <g transform="translate(0 ${a.ny})">${NOSE[a.nose](skin,dk)}</g>
  ${a.stache?`<path d="M0 ${a.ny+16}Q${-a.mw*.5} ${a.ny+4} ${-a.mw*a.stache} ${a.ny+26}Q${-a.mw*.4} ${a.ny+34} 0 ${a.ny+24}Q${a.mw*.4} ${a.ny+34} ${a.mw*a.stache} ${a.ny+26}Q${a.mw*.5} ${a.ny+4} 0 ${a.ny+16}z" fill="${a.bc||a.hc}" stroke-width="4"/>`:''}
  ${pr.front||''}
  ${ex==='caught'||ex==='act'||ex==='ill'?`<path class="sweat" d="M${a.hM*.8} ${a.top+36}q-13 21 0 26 13-5 0-26z" fill="#8fd6ee" stroke-width="4"/>${ex==='caught'?`<path d="M${-a.hM-24} ${a.top+20}l-22-14M${-a.hM-14} ${a.top-4}l-14-22M${a.hM+24} ${a.top+20}l22-14M${a.hM+14} ${a.top-4}l14-22" stroke-width="6"/>`:''}`:''}
  ${ex==='sleep'?`<circle class="snot" cx="20" cy="${a.ny+16}" r="17" fill="#c8ecf5b0" stroke-width="4"/><g class="zzz" fill="${INK}" stroke="none" font-weight="bold"><text x="${a.hM+4}" y="${a.top+30}" font-size="28">Z</text><text x="${a.hM+26}" y="${a.top}" font-size="38">Z</text><text x="${a.hM+54}" y="${a.top-34}" font-size="48">Z</text></g>`:''}
 </g>${arm(-1,r)}${arm(1,l)}${pr.last||''}</g>
 ${mz?`<g class="mark" id="lensmark"><g transform="translate(${mz[0]} ${mz[1]}) scale(1.5)" stroke-linejoin="round" stroke-linecap="round">${SPOTS[M[4]]}</g></g>`:''}</g>`}

/* What the magnifying glass finds. */
const tx=(t,s=12,f=INK)=>`<text y="5" text-anchor="middle" font-size="${s}" font-weight="bold" font-family="Comic Sans MS,cursive" fill="${f}">${t}</text>`;
const SPOTS={
 milo:'<path d="M-34-6q34-18 68 0-4 13-15 7-19-9-38 0-11 6-15-7z" fill="#6b3a1c"/>',
 mud:`<g fill="#7a5230"><circle cx="-12" cy="4" r="7"/><circle cx="4" cy="-4" r="5"/><circle cx="14" cy="7" r="6"/></g>`,
 spleen:`<g transform="rotate(-7)"><rect x="-32" y="-12" width="64" height="24" fill="#fff" stroke="${INK}" stroke-width="3"/>${tx('SPLEEN',14,'#22408a')}</g>`,
 bruise:`<ellipse rx="17" ry="20" fill="#5b3a7b"/><ellipse rx="9" ry="11" fill="#8d4a86"/><path d="M-20-16l-9-6M20-16l9-6M-24 4h-9M24 4h9" stroke="${INK}" stroke-width="4"/>`,
 lips:`<path d="M-24-2q24-10 48 1" stroke="#7a3f36" stroke-width="10" fill="none"/><path d="M-11-8l4 11M4-9l-2 12M15-6l3 9" stroke="${INK}" stroke-width="3"/>`,
 tag:`<rect x="-34" y="-14" width="68" height="28" fill="#fff" stroke="${INK}" stroke-width="3"/><text y="-2" text-anchor="middle" font-size="9" font-weight="bold">NICHOLAS T.</text><text y="9" text-anchor="middle" font-size="9">CLASS 1B</text>`,
 floss:'<g stroke="#d8932b" stroke-width="4" fill="none"><path d="M-26-4q8 6 14 0M-8 4q8-7 16 0M12-6q8 6 14 1M-16 10q6-5 12 0M8 12q7-5 13 1"/></g>',
 burns:`<g fill="#b3402c" stroke="${INK}" stroke-width="2.500"><ellipse cx="-5" cy="-14" rx="7" ry="5"/><ellipse cx="6" cy="2" rx="6" ry="8"/><ellipse cx="-6" cy="16" rx="5" ry="5"/></g>`,
 tan:`<path d="M-30-10h60v22h-60z" fill="#5a3420" stroke="${INK}" stroke-width="3"/>${tx('PHUKET',12,'#fff')}`,
 cuff:`<rect x="-26" y="-13" width="52" height="26" rx="5" fill="#fff" stroke="${INK}" stroke-width="3"/>${tx('KTV 2AM',11,'#c2264b')}`,
 notice:`<g transform="rotate(-5)"><rect x="-36" y="-20" width="72" height="40" fill="#ffd9d9" stroke="${INK}" stroke-width="3"/><text y="-3" text-anchor="middle" font-size="8.500" font-weight="900" fill="#c9262f">FINAL NOTICE</text><text y="11" text-anchor="middle" font-size="8.500" font-weight="bold">RENT: FRIDAY</text></g>`,
 cut:`<path d="M-14 0h28" stroke="#c9262f" stroke-width="7"/><path d="M-10-7v14M0-8v16M10-7v14" stroke="${INK}" stroke-width="3"/><circle r="21" fill="#e0514a" opacity=".3"/>`,
 rash:`<g fill="#d8322f">${[[-16,-8],[-4,-13],[9,-7],[17,3],[4,3],[-10,5],[-2,14],[12,14],[-19,13]].map(q=>`<circle cx="${q[0]}" cy="${q[1]}" r="3.500"/>`).join('')}</g>`,
 ticket:`<g transform="rotate(8)"><rect x="-36" y="-17" width="72" height="34" fill="#ffe45c" stroke="${INK}" stroke-width="3"/><text y="-3" text-anchor="middle" font-size="10" font-weight="bold">VIP PEN A</text><text y="10" text-anchor="middle" font-size="9">TONIGHT 8PM</text></g>`,
 kick:`<g transform="rotate(-6)"><rect x="-34" y="-17" width="68" height="34" fill="#fff" stroke="${INK}" stroke-width="3"/>${tx('KICK ME',14,'#c9262f')}</g>`,
 grip:`<path d="M-14-16q-9 16 0 32M0-18q-9 18 0 36M14-16q-9 16 0 32" stroke="#a02d2d" stroke-width="5" fill="none"/>`,
 toe:`<ellipse rx="19" ry="15" fill="#e8322f" stroke="${INK}" stroke-width="4"/><path d="M-26-14l-9-8M0-20v-12M26-14l9-8" stroke="#e8322f" stroke-width="5"/>`,
 seam:`<path d="M-34 0h68" stroke="${INK}" stroke-width="4"/><path d="M-26-6v12M-10-6v12M6-6v12M22-6v12" stroke="${INK}" stroke-width="3"/><path d="M-12 9q12 10 24 0" stroke="#c98" stroke-width="7" fill="none"/>`,
 feather:`<path d="M-18 14Q-14-18 18-16Q14 14-18 14z" fill="#fff" stroke="${INK}" stroke-width="3"/><path d="M-22 18L10-8" stroke="${INK}" stroke-width="3"/>`,
 tpy:`<rect x="-34" y="-15" width="68" height="30" fill="#e8f4ff" stroke="${INK}" stroke-width="3"/><text y="-2" text-anchor="middle" font-size="9" font-weight="bold">BORN IN</text><text y="10" text-anchor="middle" font-size="10" font-weight="bold">TOA PAYOH</text>`,
 lipstick:`<path d="M-24-3q12-12 24-2 12-10 24 2-10 16-24 16t-24-16z" fill="#d11f4c" stroke="${INK}" stroke-width="3"/>`,
 crumbs:'<g fill="#e2a146"><circle cx="-14" r="5"/><circle cx="-2" cy="7" r="4"/><circle cx="10" cy="-3" r="5"/><circle cx="19" cy="7" r="3"/></g>',
 duck:`<rect x="-32" y="-14" width="64" height="28" fill="#fff" stroke="${INK}" stroke-width="3"/>${tx('SQUEAKY',12)}`,
 dry:`<path d="M-26-8q26-8 52 0M-26 8q26-8 52 0" stroke="#d8322f" stroke-width="4" fill="none"/><path d="M-16-22q-6-8 0-16M0-22q-6-8 0-16M16-22q-6-8 0-16" stroke="#e0514a" stroke-width="4" fill="none"/>`,
 pen:`<g transform="rotate(20)"><path d="M-30-5h46l12 5-12 5h-46z" fill="#3f78c2" stroke="${INK}" stroke-width="3"/></g><circle cx="-4" cy="20" r="6" fill="#22408a"/><circle cx="10" cy="24" r="4" fill="#22408a"/>`};

/* Where each place is on this man (x from the middle), and the reverse: what is at a point. */
function spots(p){const a=geo(p),o=Math.max(a.bl,a.bs)+18,t=a.bt+(a.bb-a.bt)*.32,b=a.bt+(a.bb-a.bt)*.72;return{head:[0,a.top+8],forehead:[0,(a.top+a.ey-a.er)/2+8],eye:[-a.sep,a.ey],ear:[-a.hM-a.ear*.6,a.ey+16],cheek:[-a.hM*.72,a.my-14],nose:[0,a.ny],mouth:[0,a.my],chest:[0,t],bellyR:[-a.hp*.5,b],bellyL:[a.hp*.5,b],armR:[-o,b-10],armL:[o,b-10],legR:[-a.hp*.5,(a.bb+430)/2+6],legL:[a.hp*.5,(a.bb+430)/2+6],footR:[-a.hp*.5-8,460],footL:[a.hp*.5+8,460]}}
function zone(p,X,y){
 const a=geo(p),x=X-160,d=Math.abs(x),R=x<0;if(y>494||y<a.top-34)return '';
 if(y<a.chin&&d<a.hM+a.ear*1.4){
  if(d>a.hM-4)return Math.abs(y-a.ey-16)<a.ear*1.6?'ear':y>a.bt?'armR'.slice(0,3)+(R?'R':'L'):'';
  if(d<a.mw+8&&Math.abs(y-a.my)<18)return 'mouth';if(d<25&&Math.abs(y-a.ny)<17)return 'nose';if(d<a.sep+a.er+4&&Math.abs(y-a.ey)<a.er+5)return 'eye';
  if(y<a.top+(a.ey-a.er-a.top)*.42)return 'head';if(y<a.ey-a.er)return 'forehead';return 'cheek'}
 const w=Math.max(a.bl,a.bs)+2;
 if(y<a.bb+16&&y>a.bt-20){if(d>w)return d<w+54?(R?'armR':'armL'):'';if(y<a.bb)return y<a.bt+(a.bb-a.bt)*.5?'chest':R?'bellyR':'bellyL'}
 if(y>=a.bb&&d<a.hp+36)return (y<434?'leg':'foot')+(R?'R':'L');
 return ''}

/* A head for phone calls and the black book. */
function portrait(p,ex='normal'){const a=geo(p,ex),t=a.top-(a.hair==='turban'?70:a.prop==='chicken'?84:a.hair==='bun'?44:26),h=a.chin+46-t,w=Math.max(2*a.hM+80,h);return `<svg class="mug" viewBox="${160-w/2} ${t} ${w} ${h}" aria-hidden="true"><rect x="${160-w}" y="${t}" width="${2*w}" height="${h}" fill="#8fc7b4"/>${face(p,ex).replace(/id="lensmark"/,'')}</svg>`}

/* Patterns every picture shares. */
const DEFS=`<pattern id="camo" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#7d9150"/><path fill="#4d6b3a" d="M0 0h16v8H8v8H0zM24 8h16v8h-8v8h-8zM8 28h16v12H16v-6H8z"/><path fill="#b3bd72" d="M14 14h8v8h-8zM32 28h8v8h-8zM0 22h6v8H0z"/><path fill="#2f3f2b" d="M32 0h8v6h-8zM24 34h8v6h-8z"/></pattern>
 <pattern id="stubble" width="7" height="7" patternUnits="userSpaceOnUse"><path d="M1 1v2.500M4.500 4.500v2.500" stroke="#0f0c0b" stroke-width="1.500" opacity=".7"/></pattern>
 <pattern id="dots" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="4" cy="4" r="2.300" fill="#17161d"/></pattern>
 <pattern id="floral" width="46" height="46" patternUnits="userSpaceOnUse"><rect width="46" height="46" fill="#f4a6b8"/><g fill="#d7335c"><circle cx="12" cy="6" r="6"/><circle cx="18" cy="12" r="6"/><circle cx="12" cy="18" r="6"/><circle cx="6" cy="12" r="6"/></g><circle cx="12" cy="12" r="5" fill="#ffd84d"/><g fill="#fff"><circle cx="35" cy="30" r="5"/><circle cx="40" cy="35" r="5"/><circle cx="35" cy="40" r="5"/><circle cx="30" cy="35" r="5"/></g><circle cx="35" cy="35" r="4" fill="#ff8a00"/><path d="M22 28q8-2 6-10M4 30q8 8 14 4" stroke="#3c8a57" stroke-width="4" fill="none"/></pattern>
 <pattern id="batik" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#2a4a86"/><path d="M20 2q14 18 0 36q-14-18 0-36zM2 20q18-14 36 0q-18 14-36 0z" fill="#f0c24b"/><circle cx="20" cy="20" r="5" fill="#d5502d"/><path d="M0 0l7 7M40 0l-7 7M0 40l7-7M40 40l-7-7" stroke="#fff" stroke-width="4"/></pattern>
 <pattern id="tile" width="64" height="64" patternUnits="userSpaceOnUse" patternTransform="translate(0 410) scale(1 .5)"><rect width="64" height="64" fill="#fff3da"/><path d="M32 4Q46 18 60 32Q46 46 32 60Q18 46 4 32Q18 18 32 4z" fill="#e58a9d"/><path d="M32 14Q40 24 50 32Q40 40 32 50Q24 40 14 32Q24 24 32 14z" fill="#fff3da"/><circle cx="32" cy="32" r="8" fill="#2d8f86"/><path d="M0 0h16A16 16 0 0 1 0 16zM64 0v16A16 16 0 0 1 48 0zM0 64V48A16 16 0 0 1 16 64zM64 64H48A16 16 0 0 1 64 48z" fill="#2d8f86"/><path d="M0 0H64V64H0z" fill="none" stroke="#c9b48a" stroke-width="2"/></pattern>
 ${[1,2,3].map(i=>`<filter id="boil${i}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency=".014" numOctaves="1" seed="${i*7}"/><feDisplacementMap in="SourceGraphic" scale="6"/></filter>`).join('')}`;
function hdb(){let f='';[[126,44,74,'#ffe9b8','#f08a4b'],[206,30,72,'#fff6e0','#3fa0c4'],[284,52,60,'#ffd3c2','#8dbb4f']].forEach(([x,y,w,c1,c2],b)=>{f+=`<rect x="${x}" y="${y}" width="${w}" height="130" fill="${c1}" stroke="${INK}" stroke-width="3"/><rect x="${x+w-14}" y="${y}" width="12" height="130" fill="${c2}"/>`;for(let r=0;r<7;r++){f+=`<path d="M${x+6} ${y+16+r*14}h${w-26}" stroke="#7e8c93" stroke-width="5"/>`;if((r+b)%3===0)f+=`<g class="wash" style="animation-delay:${-r*.7}s"><rect x="${x+10}" y="${y+16+r*14}" width="6" height="9" fill="#e8436f"/><rect x="${x+19}" y="${y+16+r*14}" width="6" height="7" fill="#fff"/><rect x="${x+28}" y="${y+16+r*14}" width="6" height="9" fill="#3f78c2"/></g>`}});return f}
/* The clinic. Only #queue, #who and #floor change after this. */
function room(){
 return `<svg viewBox="0 0 640 540" preserveAspectRatio="xMidYMax slice" role="img" aria-label="The clinic">
 <defs>${DEFS}<clipPath id="pane"><rect x="126" y="12" width="196" height="132"/></clipPath></defs>
 <rect width="640" height="540" fill="#fbecc4"/><path d="M0 270h640v142H0z" fill="#6fb8a3"/><path d="M0 270h640" stroke="${INK}" stroke-width="4"/><path d="M0 280h640" stroke="#fbecc4" stroke-width="5"/>
 <path d="M0 410h640v130H0z" fill="url(#tile)"/><path d="M0 410h640" stroke="${INK}" stroke-width="6"/>
 <g transform="translate(-14 34) scale(1.28 1.35)"><g clip-path="url(#pane)"><rect x="126" y="12" width="196" height="132" fill="#7fd0ee"/><g class="cloud"><path d="M132 32h34q8-14 22-6 14-8 20 6h18v8h-94z" fill="#fff"/></g>${hdb()}</g>
 <g stroke="${INK}" fill="none" stroke-width="5"><rect x="126" y="12" width="196" height="132"/><path d="M224 12v132"/></g></g>
 <g stroke="${INK}" stroke-width="5"><rect x="22" y="176" width="98" height="250" fill="#48616e"/><g id="queue" fill="#22323c" stroke="none"></g>
 <rect x="22" y="86" width="98" height="80" fill="#1f7a62"/>
 <rect x="428" y="98" width="132" height="42" rx="7" fill="#fff"/><path d="M440 129h108"/><g class="cold" stroke="#54b7dc" stroke-width="4" fill="none"><path d="M456 146q5 6 0 12M494 146q5 6 0 12M532 146q5 6 0 12"/></g>
 <rect x="556" y="250" width="66" height="104" fill="#fff"/></g>
 <g font-family="Tahoma,sans-serif" text-anchor="middle" font-weight="bold"><g fill="#fff" font-size="12"><text x="71" y="105">Queue here</text><text x="71" y="122" font-size="13">请排队</text><text x="71" y="139">Sila beratur</text><text x="71" y="157" font-size="9" textLength="84" lengthAdjust="spacingAndGlyphs">வரிசையில் நிற்கவும்</text></g>
 <g fill="${INK}"><text x="494" y="121" font-size="13">18°C NO TOUCH</text><text x="589" y="289" font-size="34">N</text><text x="589" y="311" font-size="19" letter-spacing="3">OMC</text><text x="589" y="327" font-size="12" letter-spacing="4">SORRY</text><text x="589" y="341" font-size="7" letter-spacing="4">DONTASK</text></g></g>
 <g id="lizfall"></g><g id="cicak"><g class="liz" style="transform:translate(470px,340px) rotate(-30deg)"><path class="tail" d="M-15 0q-14-8-24 0t-22 2" fill="none" stroke="${INK}" stroke-width="10" stroke-linecap="round"/><path class="tail" d="M-15 0q-14-8-24 0t-22 2" fill="none" stroke="#d9b36a" stroke-width="5" stroke-linecap="round"/><g class="legs" stroke="${INK}" stroke-width="3.500" stroke-linecap="round" fill="none"><path d="M9-6l7-10 5 1M-9-6l-7-9-5 2"/><path d="M9 6l7 10 5-1M-9 6l-7 9-5-2"/></g><path d="M-17 0q4-9 17-9 9 0 13 3 5-5 13-3 9 4 9 9t-9 9q-8 2-13-3-4 3-13 3-13 0-17-9z" fill="#d9b36a" stroke="${INK}" stroke-width="3"/><circle cx="25" cy="-6" r="2.800" fill="${INK}"/><circle cx="25" cy="6" r="2.800" fill="${INK}"/><rect x="-62" y="-24" width="104" height="48" fill="transparent"/></g></g>
 <g id="floor"></g><g id="spot" transform="translate(100 84) scale(.93)"><g id="gang"><g id="copL"></g><g id="mover"><g id="who"></g></g><g id="copR"></g></g></g></svg>`}

/* Ah Ma's flat. mem 0..5: as she forgets, the room loses its colour. */
function flat(mem,ex){
 const k=mem/5;return `<svg viewBox="0 0 640 300" preserveAspectRatio="xMidYMax slice"><defs>${DEFS}</defs><g style="filter:saturate(${(.1+k*.95).toFixed(2)})"><rect y="-200" width="640" height="500" fill="#ffdf9e"/><path d="M0 240h640v60H0z" fill="url(#tile)"/><path d="M0 240h640" stroke="${INK}" stroke-width="5"/>
 <g stroke="${INK}" stroke-width="5" transform="translate(6 -8) scale(.86)"><rect x="36" y="40" width="130" height="110" fill="#8ed3ea"/><path d="M101 40v110M36 95h130"/><path d="M30 34h26v124H30zM146 34h26v124h-26z" fill="url(#floral)"/>
 <g opacity="${mem>1?1:.25}"><rect x="210" y="50" width="70" height="56" fill="#fff"/><circle cx="232" cy="74" r="10" fill="#e6b487"/><circle cx="256" cy="80" r="8" fill="#e6b487"/></g><g opacity="${mem>2?1:.2}"><rect x="210" y="120" width="70" height="50" fill="#fff"/><path d="M222 160l20-28 14 18 8-8 8 18z" fill="#6fb8a3"/></g>
 <path d="M30 230h170v70H30z" fill="#a5562e"/><rect x="60" y="180" width="110" height="60" rx="8" fill="#3a3f46"/><rect x="70" y="188" width="78" height="44" fill="#a9d5e3"/></g>
 <g transform="translate(350 -26) scale(.67)">${face(PEOPLE.ama,ex||(mem>2?'happy':mem>0?'normal':'hurt'))}</g></g></svg>`}

/* Tools, drawn once and used on the tray, in your hand and on evidence cards. */
const o6=`stroke="${INK}" stroke-width="4.500" stroke-linejoin="round" stroke-linecap="round"`;
const ICO={
 temp:`<path d="M6 58L30 34" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M6 58L30 34" stroke="#fff" stroke-width="4" stroke-linecap="round"/><g ${o6}><path d="M26 30L48 8l12 12-22 22z" fill="#38b6ff"/></g>`,
 pulse:`<g ${o6} fill="none"><path d="M12 6v14q0 14 13 14t13-14V6" stroke="#e8436f" stroke-width="9"/><path d="M25 34v8q0 12 12 12 14 0 14-14v-4" stroke-width="7"/><circle cx="51" cy="28" r="9" fill="#ffd22e"/></g>`,
 look:`<g ${o6}><path d="M40 40l18 18" stroke-width="10"/><circle cx="26" cy="26" r="20" fill="#d8f1f790"/><path d="M15 24q3-9 12-10" stroke="#fff" fill="none"/></g>`,
 ham:`<g ${o6}><path d="M30 28L56 60" stroke-width="10"/><path d="M4 28L28 2l20 18-24 26z" fill="#ff5b3a"/></g>`,
 puff:`<g ${o6}><path d="M4 44q0-34 30-34 26 0 27 32-10 14-30 14T4 44z" fill="#f2a93b"/><path d="M6 44q6-9 11 0 5-9 11 0 5-9 11 0 5-9 11 0 4-7 9-1" fill="none"/><path d="M24 24l6 5M36 21l4 6" stroke-width="3"/></g>`,
 note:`<g ${o6}><rect x="3" y="16" width="58" height="33" fill="#c59be0"/><circle cx="20" cy="33" r="9" fill="#f3e2fb" stroke-width="3"/></g><text x="45" y="39" text-anchor="middle" font-size="18" font-weight="bold" fill="${INK}">$2</text>`,
 loud:`<g ${o6}><path d="M6 26h14L48 8v44L20 38H6z" fill="#ffd22e"/><path d="M14 38l4 18h9l-3-17" fill="#e8436f"/><path d="M55 20q6 10 0 20" fill="none"/></g>`,
 ice:`<g ${o6}><path d="M10 22q22-14 44 0l4 30q-26 12-52 0z" fill="#9fe0f5"/><path d="M24 14h16v-8H24z" fill="#fff"/><path d="M20 32l8 8M28 32l-8 8M38 34l8 8M46 34l-8 8" stroke="#fff"/></g>`,
 call:`<g ${o6}><path d="M8 40q-2-14 8-14h32q10 0 8 14v14H8z" fill="#ff8a5c"/><path d="M4 24Q4 10 32 10t28 14l-12 4-4-8H20l-4 8z" fill="#ff8a5c"/><circle cx="32" cy="40" r="7" fill="#fff" stroke-width="3"/></g>`,
 kopi:`<g ${o6}><path d="M14 60l3-34 7-6h16l7 6 3 34q-18 6-36 0z" fill="#ffffff90"/><path d="M17 58l2-22h26l2 22q-15 4-30 0z" fill="#8a4f2a" stroke="none"/><path d="M20 20q12-18 24 0" fill="none" stroke="#e8436f"/><path d="M33 52L40 6" stroke="#3c8a57" stroke-width="5"/></g>`,
 hand:`<g ${o6}><path d="M24 60V34L14 6q7-6 11 2l8 20 22 6q6 3 4 12l-4 14z" fill="#f0c9a4"/></g>`,
 soc:`<g ${o6}><rect x="16" y="4" width="32" height="56" rx="6" fill="#fff"/><rect x="21" y="12" width="22" height="22" fill="#e8436f" stroke-width="3"/><path d="M22 42h20M22 50h12" stroke-width="3"/></g>`,
 bib:`<g ${o6}><path d="M12 6h40v52H12z" fill="#22252a"/><path d="M34 18v22M26 26h16" stroke="#ffd22e" stroke-width="5"/></g>`,
 paper:`<g ${o6}><path d="M12 4h28l12 12v44H12z" fill="#fff"/><path d="M20 24h24M20 34h24M20 44h14" stroke-width="3"/></g>`,
 cash:`<g ${o6}><rect x="6" y="14" width="52" height="38" fill="#e8343f"/><path d="M6 14l26 20 26-20" fill="none"/><circle cx="32" cy="36" r="8" fill="#ffd22e"/></g>`};
const ico=k=>`<svg viewBox="0 0 64 64" aria-hidden="true">${ICO[k]}</svg>`;
