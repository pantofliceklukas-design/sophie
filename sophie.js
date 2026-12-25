// Sophie Junior: kreslená loutka v SVG. const s = Sophie(element); s.look({...}); s.mood('smich'); s.spina(0..1)
{
const VYRAZY={
 klid:{lid:0,by:0,ba:0,m:'usmev'},
 smich:{lid:0,by:-10,ba:0,m:'smich',eye:'oblouk'},
 hlad:{lid:.12,by:-6,ba:-16,m:'smutek',py:6},
 ji:{lid:0,by:-8,ba:0,m:'zvyk'},
 nemoc:{lid:.4,by:-2,ba:-15,m:'rovna',py:4},
 tuli:{lid:0,by:-6,ba:0,m:'usmev',eye:'oblouk'},
 zivani:{lid:1,by:-14,ba:-6,m:'o',eye:'spi'},
 zuby:{lid:0,by:-6,ba:0,m:'zuby'},
 ospala:{lid:.5,by:4,ba:-4,m:'rovna',py:5},
 spi:{lid:1,by:6,ba:0,m:'dech',eye:'spi'},
 urazena:{lid:.36,by:12,ba:15,m:'mrak',px:15},
 prekvapeni:{lid:0,by:-20,ba:0,m:'o',ps:.78}
};
const PUSA={
 usmev:'<path d="M458 523Q494 567 530 523"/>',
 smich:'<path d="M446 515Q494 527 542 515Q540 580 494 581Q448 580 446 515Z" fill="#7a2f2a"/><path d="M466 565Q494 540 522 565Q510 579 494 579Q478 579 466 565Z" fill="#ef8d86" stroke="none"/>',
 smutek:'<path d="M466 545Q480 528 494 539T524 541"/>',
 zvyk:'<g class="zv"><ellipse cx="494" cy="542" rx="23" ry="20" fill="#7a2f2a"/><path d="M477 552Q494 538 511 552Q503 561 494 561Q485 561 477 552Z" fill="#ef8d86" stroke="none"/></g>',
 rovna:'<path d="M472 538Q494 543 516 536"/>',
 dech:'<ellipse class="de" cx="494" cy="542" rx="9" ry="7" fill="#7a2f2a"/>',
 mrak:'<path d="M464 547Q494 519 524 547"/>',
 zuby:'<path d="M446 518H542Q546 562 494 566Q442 562 446 518Z" fill="#fff"/><path d="M446 540Q494 548 542 540M470 519V558M494 520V564M518 519V558" stroke-width="4"/>',
 o:'<ellipse cx="494" cy="546" rx="15" ry="19" fill="#7a2f2a"/>'
};
const tma=(h,k)=>{const n=parseInt(h.slice(1),16);return'#'+[n>>16,n>>8&255,n&255].map(v=>Math.max(0,Math.min(255,Math.round(k<0?v*(1+k):v+(255-v)*k))).toString(16).padStart(2,'0')).join('')};
const zrc=(d,z)=>d+`<g transform="matrix(-1 0 0 1 988 0)">${z||d}</g>`;
let N=0;
self.Sophie=(kam,opt={},cfg={})=>{
 const id='s'+(++N),U=n=>`url(#${id}${n})`;
 let st={top:'tricko',barva:'#3f4c70',spodek:'kalhoty',kalhoty:'#d9b48a',bunda:'nic',bundab:'#5b7ba6',boty:'nic',botyb:'#d9625a',sala:'nic',salab:'#d9625a',nahrd:'nic',hlava:'nic',bryle:'nic',sponka:'#c3c7ca',nausnice:'#b5d957',uces:'mikado',vlasy:'#5f4233',vlasy2:'',oboci:'',mk:'',mk2:'',...opt};
 const grad=(n,a,b,c)=>`<radialGradient id="${id}${n}" cx=".42" cy=".3" r=".85"><stop offset="0" stop-color="${a}"/><stop offset=".55" stop-color="${b}"/><stop offset="1" stop-color="${c}"/></radialGradient>`;
 const V='#5a3b2d';
 function kresli(){
  const c=st.barva,cl=tma(c,.22),O=Satnik(st,U,id);
  const kvet=x=>`<g class="na" style="transform-origin:${x}px 505px">${[0,1,2,3,4].map(i=>{const a=(i*72-90)*Math.PI/180;return`<circle cx="${x+15*Math.cos(a)}" cy="${527+15*Math.sin(a)}" r="11.5" fill="${st.nausnice}"/>`}).join('')}<circle cx="${x}" cy="527" r="8" fill="#f2dc93"/></g>`;
  const oko=(x,ix,i)=>`<clipPath id="${id}c${i}"><ellipse cx="${x}" cy="466" rx="50" ry="53"/></clipPath><g data-e="${i}"><ellipse cx="${x}" cy="466" rx="50" ry="53" fill="#fdf8f0"/><g clip-path="${U('c'+i)}"><g data-z="${i}"><circle cx="${ix}" cy="468" r="41" fill="${U('o')}"/><circle cx="${ix-13}" cy="450" r="10.5" fill="#fff"/></g><g data-l="${i}"><path d="M${x-70} 300H${x+70}V413Q${x} 425 ${x-70} 413Z" fill="#edb891"/><path d="M${x-70} 413Q${x} 425 ${x+70} 413" fill="none" stroke="${V}" stroke-width="8"/></g></g><path data-a="${i}" d="M${x-53} 470Q${x-54} 411 ${x} 410Q${x+54} 411 ${x+53} 470" fill="none" stroke="${V}" stroke-width="8" stroke-linecap="round"/></g><path data-o="${i}" d="M${x-42} 482Q${x} 418 ${x+42} 482" fill="none" stroke="${V}" stroke-width="10" stroke-linecap="round"/><path data-s="${i}" d="M${x-42} 470Q${x} 512 ${x+42} 470" fill="none" stroke="${V}" stroke-width="10" stroke-linecap="round"/>`;
  const cepice=Satnik.hlava[st.hlava]||'',bryle=Satnik.bryle[st.bryle]||'',podC=!['nic','kocici','kvety','celenka'].includes(st.hlava);
  const cu=Uces(st.uces),bv=st.vlasy,VG=U('v'),VD=st.vlasy2?U('v2'):tma(bv,-.22),VL=tma(bv,-.4),VS=tma(bv,.4),OB=st.oboci||(bv==='#5f4233'?V:tma(bv,-.2)),mk=(h,a)=>h?`<image ${a} href="${h}" x="224" y="180" width="540" height="480"/>`:'';
  kam.innerHTML=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${cfg.vyrez||'130 20 730 930'}" role="img" aria-label="Sophie Junior" style="display:block;width:100%;height:100%;overflow:visible"><defs>
   ${grad('p','#f8d0ab','#f1c099','#dc9d74')}${st.vlasy2?['v','v2'].map((n,i)=>`<linearGradient id="${id}${n}" gradientUnits="userSpaceOnUse" x1="0" y1="170" x2="0" y2="${i?760:570}"><stop offset=".25" stop-color="${tma(bv,i?-.2:.06)}"/><stop offset="1" stop-color="${tma(st.vlasy2,i?-.12:.04)}"/></linearGradient>`).join(''):grad('v',tma(bv,.24),bv,tma(bv,-.23))}${grad('t',cl,c,tma(c,-.14))}${grad('k',tma(st.kalhoty,.2),st.kalhoty,tma(st.kalhoty,-.14))}${grad('j',tma(st.bundab,.2),st.bundab,tma(st.bundab,-.14))}${O.klip}
   <linearGradient id="${id}o" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3a371f"/><stop offset=".55" stop-color="#5a5d2b"/><stop offset="1" stop-color="#8f9a45"/></linearGradient></defs>
   <ellipse data-st cx="494" cy="925" rx="190" ry="17" fill="#3a1f1033"/>
   <g data-w><g data-hz>${cu.z(VD,VG,VL)}${podC||!cu.v?'':cu.v(VG,VL)}</g>
   ${O.zada}${O.nohy}${O.dlouhe?O.boty+'':O.sukne&&['kozacky','martensky','kotnickove'].includes(st.boty)?O.boty+O.sukne:O.sukne+O.boty}${O.ruka('L')}<g transform="matrix(-1 0 0 1 988 0)">${O.ruka('P')}</g>${O.trup}${O.nahrd}${O.bunda}${O.sala}
   <g data-h><g data-v1><path d="M494 196Q734 200 734 452Q734 640 494 640Q254 640 254 452Q254 200 494 196Z" fill="${U('p')}"/>
    <g fill="#ec9a80" opacity=".5"><ellipse cx="322" cy="538" rx="35" ry="27"/><ellipse cx="666" cy="538" rx="35" ry="27"/></g>${mk(st.mk,'data-mk')}</g><g data-v2>
    ${oko(377,387,0)}${oko(612,602,1)}
    <g data-m fill="none" stroke="${V}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"></g><circle cx="562" cy="534" r="7" fill="#7a4a35"/>${mk(st.mk2,'data-mk2')}<g data-cuch style="display:none" fill="none" stroke="${bv}" stroke-width="15" stroke-linecap="round"><path d="M420 160Q392 104 340 108M480 150Q478 84 436 58M540 146Q566 86 610 90M610 172Q666 122 700 146M286 240Q232 214 210 236M716 256Q768 226 794 250M224 420Q184 430 172 470M764 410Q806 424 812 466"/></g><g data-nem style="display:none"><ellipse cx="494" cy="496" rx="24" ry="14" fill="#e8705f" opacity=".55"/><g fill="#e8705f" opacity=".45"><ellipse cx="322" cy="536" rx="44" ry="30"/><ellipse cx="666" cy="536" rx="44" ry="30"/></g><path d="M506 540L590 584" stroke="#4a2a22" stroke-width="21" stroke-linecap="round"/><path d="M506 540L590 584" stroke="#fff" stroke-width="13" stroke-linecap="round"/><path d="M548 562L590 584" stroke="#e2483d" stroke-width="7" stroke-linecap="round"/></g>
    </g><g data-v3>${cu.p(VG,VL,VS)}
    <g data-b fill="none" stroke="${OB}" stroke-width="13" stroke-linecap="round"><path d="M344 378Q366 356 396 363"/><path d="M644 378Q622 356 592 363"/></g>
    ${kvet(237)}${kvet(751)}${bryle}${cepice}
    <g ${cu.sp||podC?'':'style="display:none"'} transform="${podC?'translate(-58 128) scale(.98)':''}"><path d="M272 268Q262 252 280 254Q292 256 336 300Q346 312 340 328Q328 346 312 334Q300 322 272 268Z" fill="none" stroke="${st.sponka}" stroke-width="15" stroke-linejoin="round"/><path d="M280 254Q292 256 336 300" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".6"/></g></g>
   <g data-sp fill="#7a5236" opacity="0"><path d="M300 580q24-18 44 2q22 14 2 26q-30 12-50-4q-10-14 4-24Z"/><path d="M640 400q22-14 40 4q12 18-8 26q-30 8-38-8q-4-14 6-22Z"/><path d="M430 262q26-12 42 6q8 18-14 22q-30 4-34-10q0-12 6-18Z"/></g></g><g data-sp fill="#5f3f2a" opacity="0"><path d="M410 720q30-20 52 6q16 26-12 32q-40 6-48-12q-4-16 8-26Z"/><path d="M560 770q22-14 38 4q8 18-10 24q-28 6-34-8q-2-12 6-20Z"/></g></g><g data-zz font-family="'Baloo 2',sans-serif" font-weight="800" fill="#7c6aa8"><text x="742" y="190" font-size="64">z</text><text x="792" y="126" font-size="84">Z</text></g></svg>`;
  pust();
 }
 const q=s=>kam.querySelector(s),qa=s=>[...kam.querySelectorAll(s)];
 let spin=0,nem=false,cuc=false,R={},v='klid',cur={lid:0,by:0,ba:0,px:0,py:0,ps:1},mys={x:0,y:0},mrk=0,dalsi=2,skok=0,pohl=null,t0=performance.now(),klid=cfg.klid||matchMedia('(prefers-reduced-motion:reduce)').matches;
 function pust(){R={w:q('[data-w]'),h:q('[data-h]'),hz:q('[data-hz]'),m:q('[data-m]'),b:qa('[data-b] path'),z:qa('[data-z]'),l:qa('[data-l]'),a:qa('[data-a]'),e:qa('[data-e]'),o:qa('[data-o]'),s:qa('[data-s]'),r:qa('[data-r]'),zz:q('[data-zz]'),st:q('[data-st]'),sp:qa('[data-sp]'),nem:q('[data-nem]'),cu:q('[data-cuch]')};nastav();R.nem.style.display=nem?'':'none';R.cu.style.display=cuc?'':'none';R.sp.forEach(n=>n.setAttribute('opacity',spin))}
 function nastav(){const x=VYRAZY[v],e=x.eye;R.m.innerHTML=PUSA[x.m];R.e.forEach(n=>n.style.display=e?'none':'');R.o.forEach(n=>n.style.display=e==='oblouk'?'':'none');R.s.forEach(n=>n.style.display=e==='spi'?'':'none');R.zz.style.display=v==='spi'?'':'none'}
 function krok(now){
  if(!kam.isConnected)return;requestAnimationFrame(krok);snimek(now)}
 function snimek(now){
  const t=(now-t0)/1000,x=VYRAZY[v];
  if(t>dalsi&&!cfg.klid){mrk=1;dalsi=t+2+Math.random()*3}
  mrk=Math.max(0,mrk-.09);
  const cil={lid:x.lid,by:x.by,ba:x.ba,px:x.px??mys.x*13,py:(x.py||0)+mys.y*11,ps:x.ps||1};
  for(const k in cur)cur[k]+=(cil[k]-cur[k])*.18;
  const lid=Math.max(cur.lid,Math.sin(mrk*Math.PI));
  R.l.forEach(n=>n.setAttribute('transform',`translate(0 ${-14+lid*112})`));
  R.a.forEach(n=>n.setAttribute('opacity',Math.max(0,1-lid*3)));
  R.z.forEach((n,i)=>{const cx=i?602:387;n.setAttribute('transform',`translate(${cur.px+cx*(1-cur.ps)} ${cur.py+468*(1-cur.ps)}) scale(${cur.ps})`)});
  R.b.forEach((n,i)=>n.setAttribute('transform',`translate(0 ${cur.by}) rotate(${i?-cur.ba:cur.ba} ${i?618:370} 366)`));
  skok*=.94;const j=klid?0:1,rych=v==='smich'?9:v==='spi'?1.5:v==='ospala'?1.6:2.6,d=Math.sin(t*rych)*j,am=v==='smich'?.022:.011;
  const up=-Math.abs(Math.sin(t*11))*skok*70*j-(v==='smich'?Math.abs(d)*14:0);
  R.w.setAttribute('transform',`translate(494 ${926+up}) scale(${1-d*am} ${1+d*am}) translate(-494 -926)`);
  R.st.setAttribute('transform',`translate(494 0) scale(${1+up/320} 1) translate(-494 0)`);
  const nak=v==='urazena'?5:v==='hlad'?-4:v==='spi'?7+d*1.5:Math.sin(t*1.1)*1.6*j+cur.px*.12,hy=v==='spi'?8+d*4:d*2;
  const ht=`translate(0 ${hy}) rotate(${nak} 494 640)`;R.h.setAttribute('transform',ht);R.hz.setAttribute('transform',ht);
  const ra={smich:64+d*16,tuli:18+d*5,zivani:58,nemoc:-8,urazena:-10,hlad:-14,prekvapeni:42,ji:22}[v]??d*3;
  R.r.forEach((n,i)=>{n._a=(n._a??0)+((ra+(v==='klid'&&mavej>t&&i?95+Math.sin(t*12)*16:0))-(n._a??0))*.2;n.setAttribute('transform',`rotate(${n._a} 384 672)`)});
  const c=R.m.querySelector('.zv');if(c)c.setAttribute('transform',`translate(494 542) scale(${1+Math.sin(t*14)*.12} ${.62+Math.sin(t*14)*.4}) translate(-494 -542)`);
  if(v==='spi')R.zz.setAttribute('transform',`translate(${Math.sin(t)*8*j} ${-((t*14)%26)*j})`);
 }
 let mavej=0,cas;
 const api={
  cuch(n){if(cuc!==n){cuc=n;R.cu.style.display=n?'':'none'}},
  nemoc(n){if(nem!==n){nem=n;R.nem.style.display=n?'':'none'}},
  spina(n){spin=n;R.sp.forEach(e=>e.setAttribute('opacity',n))},
  obrazek(stin,vyrez){snimek(performance.now());const g=kam.firstChild.cloneNode(true);if(vyrez){const[a,b,c,d]=vyrez;g.setAttribute('viewBox',vyrez.join(' '));g.setAttribute('width',240);g.setAttribute('height',240*d/c)}else{g.setAttribute('width',365);g.setAttribute('height',465)}if(!stin)g.querySelector('[data-st]').remove();const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(g));return i},
  mood(n,ms){clearTimeout(cas);v=n;nastav();if(ms)cas=setTimeout(()=>api.mood('klid'),ms)},
  look(o){Object.assign(st,o);kresli()},get stav(){return{...st}},get vyraz(){return v},
  kam(x,y){const r=kam.getBoundingClientRect(),dx=x-(r.left+r.width/2),dy=y-(r.top+r.height*.48),l=Math.hypot(dx,dy)||1,s=Math.min(1,l/160);mys={x:dx/l*s,y:dy/l*s}},
  skoc(){skok=1},mavej(){mavej=(performance.now()-t0)/1000+1.8}
 };
 kresli();requestAnimationFrame(krok);return api;
};
}
