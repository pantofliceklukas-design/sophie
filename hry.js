// Minihry. Každá: Hry.<id>(prostredi) -> {krok(dt), kresli(c), dotyk(x,y,druh), uklid()}; prostredi: {W,H,hrdinka,konec(body,mince),zvuk}
{
const o='stroke="#4a2a22" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';
const IK={
 raketa:`<path d="M50 4Q74 26 70 66H30Q26 26 50 4Z" fill="#fffaf0" ${o}/><path d="M30 44L14 70L30 68ZM70 44L86 70L70 68Z" fill="#e2483d" ${o}/><circle cx="50" cy="38" r="10" fill="#7cc3e0" ${o}/><path d="M38 70Q40 90 50 96Q60 90 62 70Z" fill="#f5b92e" ${o}/>`,
 mrak:`<path d="M20 62Q4 60 8 42Q14 28 30 34Q36 12 56 18Q72 14 76 32Q96 34 92 52Q88 64 72 62Z" fill="#6c7391" ${o}/><path d="M52 60L38 80H50L42 97L66 74H54L62 60Z" fill="#ffe07a" ${o}/><path d="M34 42L44 46M66 42L56 46" ${o}/>`,
 srdce:`<path d="M50 90Q4 58 12 30Q28 4 50 28Q72 4 88 30Q96 58 50 90Z" fill="#e2483d" ${o}/><path d="M26 34Q32 24 40 28" fill="none" stroke="#ff9a88" stroke-width="7" stroke-linecap="round"/>`,
 magnet:`<path d="M14 40Q14 90 50 90Q86 90 86 40H64Q64 68 50 68Q36 68 36 40Z" fill="#e2483d" ${o}/><path d="M14 40H36V20H14ZM64 40H86V20H64Z" fill="#dfe5e8" ${o}/>`,
 kost:`<path d="M30 62L62 30Q56 12 70 10Q82 10 80 20Q92 20 90 32Q86 44 70 38L38 70Q44 88 30 90Q18 90 20 80Q8 80 10 68Q14 56 30 62Z" fill="#fffaf0" ${o}/>`,
 stehovani:`<path d="M6 30H62V76H6Z" fill="#46a69d" ${o}/><path d="M62 42H80L94 58V76H62Z" fill="#f5b92e" ${o}/><circle cx="26" cy="80" r="11" fill="#4a2a22"/><circle cx="76" cy="80" r="11" fill="#4a2a22"/><circle cx="26" cy="80" r="4" fill="#fff"/><circle cx="76" cy="80" r="4" fill="#fff"/><path d="M20 42H48V64H20Z" fill="#e6b06a" ${o}/>`,
 bubliny:`<circle cx="34" cy="36" r="24" fill="#ee7f9a" ${o}/><circle cx="70" cy="40" r="20" fill="#7cc3e0" ${o}/><circle cx="50" cy="74" r="21" fill="#f5c94a" ${o}/><path d="M22 32Q26 22 36 22M60 36Q64 28 71 28M38 70Q42 62 50 61" fill="none" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
 krajeni:`<path d="M12 88L60 40" stroke="#4a2a22" stroke-width="20" stroke-linecap="round"/><path d="M12 88L30 70" stroke="#8a5a44" stroke-width="10" stroke-linecap="round"/><path d="M34 58L78 8Q98 20 88 36L48 72Z" fill="#dfe7ec" ${o}/><path d="M62 82Q84 60 94 74Q94 92 74 94Z" fill="#e2483d" ${o}/>`,
 pes:`<path d="M12 40Q4 60 14 72Q24 70 24 54Z" fill="#e9dcc4" ${o}/><path d="M88 40Q96 60 86 72Q76 70 76 54Z" fill="#e9dcc4" ${o}/><path d="M18 52Q14 16 50 14Q86 16 82 52Q84 86 50 88Q16 86 18 52Z" fill="#fffdf7" ${o}/><circle cx="36" cy="48" r="6" fill="#33302f"/><circle cx="64" cy="48" r="6" fill="#33302f"/><path d="M42 60Q50 54 58 60Q56 68 50 68Q44 68 42 60Z" fill="#33302f"/><path d="M50 68V74M40 74Q50 82 60 74" fill="none" ${o}/>`,
 hlavy:`<circle cx="42" cy="78" r="15" fill="#b99bd3" ${o}/><path d="M56 78V16L88 8V28L58 36" fill="#b99bd3" ${o}/><path d="M12 24Q20 16 28 24M8 38Q16 30 24 38" fill="none" ${o}/>`,
 kelimky:`<path d="M26 18H74L88 88H12Z" fill="#7cc3e0" ${o}/><path d="M22 36H78M18 54H82" stroke="#fff" stroke-width="8"/><path d="M26 18H74L88 88H12Z" fill="none" ${o}/>`,
 lekniny:`<ellipse cx="50" cy="64" rx="44" ry="26" fill="#5fa24f" ${o}/><path d="M50 64L92 56L80 82Z" fill="#7cc3e0"/><path d="M50 60Q24 52 28 30Q42 34 46 44Q42 22 50 12Q58 22 54 44Q58 34 72 30Q76 52 50 60Z" fill="#f6a6bd" ${o}/>`,
 propoj:`<path d="M20 20V52H50V80H80" fill="none" stroke="#4a2a22" stroke-width="24" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 20V52H50V80H80" fill="none" stroke="#ee7f9a" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><circle cx="20" cy="20" r="14" fill="#ee7f9a" ${o}/><circle cx="80" cy="80" r="14" fill="#ee7f9a" ${o}/><circle cx="76" cy="24" r="14" fill="#46a69d" ${o}/>`,
 pexeso:`<rect x="8" y="18" width="46" height="64" rx="10" fill="#46a69d" ${o} transform="rotate(-10 31 50)"/><rect x="44" y="18" width="46" height="64" rx="10" fill="#fffaf0" ${o} transform="rotate(8 67 50)"/><path d="M67 68Q50 54 56 42Q63 36 68 46Q75 38 81 45Q84 58 67 68Z" fill="#e2483d"/>`,
 kose:`<rect x="24" y="4" width="68" height="44" rx="6" fill="#fffaf0" ${o}/><rect x="44" y="18" width="28" height="20" fill="none" stroke="#e2483d" stroke-width="5"/><path d="M36 48H80" stroke="#e2743d" stroke-width="9" stroke-linecap="round"/><path d="M40 52L46 76H70L76 52M50 52L56 76M66 52L60 76" fill="none" stroke="#4a2a22" stroke-width="4"/><circle cx="24" cy="76" r="20" fill="#e88a3c" ${o}/><path d="M6 72Q24 80 42 70M24 56V96" fill="none" stroke="#4a2a22" stroke-width="4"/>`
};
const img={},I=n=>img[n]??=KresbaImg(n);
const text=(c,t,x,y,v,b='#fff',z='center')=>{c.font=`800 ${v}px 'Baloo 2',sans-serif`;c.textAlign=z;c.lineJoin='round';c.lineWidth=v*.28;c.strokeStyle='#4a2a22';c.strokeText(t,x,y);c.fillStyle=b;c.fillText(t,x,y)};
const mix=(a,b,t)=>{const p=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=p(a),B=p(b);return`rgb(${A.map((v,i)=>Math.round(v+(B[i]-v)*t))})`};
const oval=(c,x,y,w,h,r,f)=>{c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=f;c.fill();c.lineWidth=4;c.strokeStyle='#4a2a22';c.stroke()};
self.HryText=text;self.HK={I,text,mix,oval,rnd:(a,b)=>a+Math.random()*(b-a),nah:a=>a[Math.floor(Math.random()*a.length)]};
Kresba.pridej(IK);
self.Hry={
 nebe(p){
  const{W,H}=p,PH=104,PW=82;let x=W/2,y=H-150,vy=-760,vx=0,cil=null,kam=0,nej=0,mince=0,kl={},smer=1,t=0,hotovo=false,raketa=0,stit=0,rekL=false;
  const pl=[{x:W/2-60,y:H-60,w:120,d:0}],mr=[],vv=[];let vrch=H-60;
  const pridej=()=>{while(vrch>kam-H*.6){const h=-(vrch-(H-60))/10,mez=Math.min(148,80+h/13);vrch-=mez*(.75+Math.random()*.3);const w=Math.max(50,92-h/26),r=Math.random();
   const d=h>30&&r<Math.min(.5,.16+h/1500)?1:h>90&&r<Math.min(.68,.4+h/2500)?2:r>.93?3:0;pl.push({x:Math.random()*(W-w),y:vrch,w,d,s:Math.random()<.5?-1:1,v:70+Math.min(130,h/6),m:Math.random()<.32&&d!==2,r:h>70&&d===0&&Math.random()<.035});
   if(d===2)pl.push({x:Math.random()*(W-w),y:vrch-34,w,d:0});
   if(h>150&&Math.random()<Math.min(.2,.03+h/4500))mr.push({x:Math.random()*(W-90)+45,y:vrch-70,s:Math.random()<.5?-1:1,f:Math.random()*6})}};
  const Z=[[0,'#b57a55'],[60,'#f3b98a'],[160,'#8fd0ea'],[380,'#5d8fd0'],[650,'#4a3b8c'],[950,'#1d1840']];
  const hv=[...Array(44)].map(()=>[Math.random()*W,Math.random()*H*2,1+Math.random()*2]);
  const kd=e=>{kl[e.key]=e.type==='keydown'};addEventListener('keydown',kd);addEventListener('keyup',kd);
  return{
   krok(dt){if(hotovo)return;t+=dt;pridej();
    const k=(kl.ArrowRight?1:0)-(kl.ArrowLeft?1:0);if(k)cil=null;vx=k?k*420:cil===null?vx*.86:Math.max(-680,Math.min(680,(cil-x)*12));
    x+=vx*dt;if(Math.abs(vx)>25)smer=vx<0?-1:1;if(x<-30)x=W+30;if(x>W+30)x=-30;
    const py=y;if(raketa>0){raketa-=dt;vy=-1150;if(Math.random()<.7)p.cast(x,y+4,['#f5b92e','#e2743d','#fff'],2,90,6);if(raketa<=0)vy=-760}else vy+=1500*dt;y+=vy*dt;stit=Math.max(0,stit-dt);
    for(const q of pl){if(q.d===1){q.x+=q.s*q.v*dt;if(q.x<0||q.x+q.w>W)q.s*=-1}
     if(q.m&&Math.abs(q.x+q.w/2-x)<38&&Math.abs(q.y-26-(y-46))<56){q.m=false;mince++;p.zvuk('mince');p.cast(q.x+q.w/2,q.y-30-kam,'#ffd766',7)}
     if(q.r&&Math.abs(q.x+q.w/2-x)<38&&Math.abs(q.y-30-(y-46))<58){q.r=false;raketa=1.5;p.zvuk('pruzina');p.tres(8);p.nap('Raketa!',x,y-kam-90,'#ffd766',28)}
     if(vy>0&&!q.x0&&py<=q.y+2&&y>=q.y&&x+24>q.x&&x-24<q.x+q.w){y=q.y;vy=q.d===3?-1380:-760;q.t=t;p.cast(x,y-kam,q.d===2?'#e9eef2':'#ffffffaa',q.d===2?10:4,110,4);if(q.d===2)q.x0=true;p.zvuk(q.d===3?'pruzina':'skok');break}}
    for(const m of mr){m.x+=m.s*55*dt;if(m.x<45||m.x>W-45)m.s*=-1;if(raketa<=0&&stit<=0&&Math.abs(m.x-x)<50&&Math.abs(m.y-(y-48))<48){if(vy>0&&y-20<m.y){vy=-900;m.pryc=true;mince+=2;p.nap('+2',m.x,m.y-kam,'#ffd766');p.zvuk('puk');p.cast(m.x,m.y-kam,'#cfd5e6',14)}else{vy=Math.max(vy,260);stit=1.2;p.tres(14);p.zvuk('au');p.nap('Bzzz!',x,y-kam-80,'#ffe07a',30)}}}
    kam=Math.min(kam,y-H*.42);nej=Math.max(nej,Math.round(-(y-(H-60))/10));
    if(p.rek&&nej>p.rek&&!rekL){rekL=true;p.nap('Nový rekord!',W/2,H*.3,'#ffd766',32);p.zvuk('hura')}
    for(let i=pl.length-1;i>=0;i--)if(pl[i].y>kam+H+60)pl.splice(i,1);for(let i=mr.length-1;i>=0;i--)if(mr[i].pryc||mr[i].y>kam+H+90)mr.splice(i,1);
    if(y>kam+H+90){hotovo=true;p.zvuk('spadlo');p.konec(nej,mince+nej/22)}},
   kresli(c){let i=0;while(i<Z.length-1&&nej>=Z[i+1][0])i++;const n=Z[i+1],u=n?Math.max(0,Math.min(1,(nej-(n[0]-60))/60)):0;c.fillStyle=n?mix(Z[i][1],n[1],u):Z[i][1];c.fillRect(-20,-20,W+40,H+40);
    const vesm=nej>600;c.fillStyle=vesm?'#ffffffdd':'#ffffff30';hv.forEach(([a,b,r])=>{c.beginPath();c.arc(a,((b-kam*(vesm?.12:.25))%H+H)%H,vesm?r:r*9,0,7);c.fill()});
    c.save();c.translate(0,-kam);
    if(p.rek>20){const yy=H-60-p.rek*10;c.setLineDash([12,10]);c.strokeStyle='#ffffffaa';c.lineWidth=4;c.beginPath();c.moveTo(0,yy);c.lineTo(W,yy);c.stroke();c.setLineDash([]);text(c,'Rekord',46,yy-8,16)}
    for(const q of pl){if(q.x0)continue;const s=q.t&&t-q.t<.15?6:0;oval(c,q.x,q.y+s,q.w,18,9,['#7fb548','#f5b92e','#e9eef2','#f08aa4'][q.d]);if(q.d===2){c.strokeStyle='#4a2a2255';c.lineWidth=3;c.beginPath();c.moveTo(q.x+q.w*.45,q.y+2);c.lineTo(q.x+q.w*.55,q.y+10);c.lineTo(q.x+q.w*.48,q.y+16);c.stroke()}if(q.d===3){c.fillStyle='#cf3f5f';c.fillRect(q.x+q.w/2-14,q.y-7+s,28,7)}if(q.m)c.drawImage(I('mince'),q.x+q.w/2-17,q.y-46+Math.sin(t*5+q.x)*3,34,34);if(q.r)c.drawImage(I('raketa'),q.x+q.w/2-22,q.y-52+Math.sin(t*4)*3,44,44)}
    for(const m of mr)c.drawImage(I('mrak'),m.x-42,m.y-38+Math.sin(t*3+m.f)*5,84,76);
    c.translate(x,y);const st=vy<0?1.08:.96;c.rotate(vx/2600);if(stit>0&&Math.sin(t*40)>0)c.globalAlpha=.4;if(raketa>0)c.drawImage(I('raketa'),-34,-44,68,68);c.scale(smer*(2-st),st);c.drawImage(raketa>0?p.smisek:stit>0?p.obr('prekvapeni'):p.hrdinka,-PW/2,-PH+2,PW,PH);c.restore();
    text(c,nej+' m',W/2,52,34);c.drawImage(I('mince'),14,24,30,30);text(c,mince,50,48,22,'#fff','left');
    if(t<2.4)text(c,'Táhni prstem do stran',W/2,H*.3,22)},
   stav:()=>({x,y,vy,pl,nej,mr}),dotyk(a,b,d){cil=d==='up'?null:a},uklid(){removeEventListener('keydown',kd);removeEventListener('keyup',kd)}};
 },
 jidlo(p){
  const{W,H}=p,zem=H-70,dobre=['jablko','mrkev','hranolky','palacinka','sushi','pizza','knedlik','zmrzlina','mochi','dort','dango','taiyaki'],zle=['ponozka','kaktus','zarovka'];
  let x=W/2,cil=x,v=[],t=0,dal=.4,body=0,zivoty=4,ham=0,hotovo=false,kl={},rada=0,mag=0,au=0;const nas=()=>Math.min(5,1+Math.floor(rada/8));
  const kd=e=>{kl[e.key]=e.type==='keydown'};addEventListener('keydown',kd);addEventListener('keyup',kd);[...dobre,...zle,'srdce','magnet','mince'].forEach(I);
  const ztrata=(n)=>{zivoty-=n;rada=0;p.tres(12);if(zivoty<1){zivoty=0;hotovo=true;p.konec(body,body/7)}};
  return{
   krok(dt){if(hotovo)return;t+=dt;dal-=dt;ham=Math.max(0,ham-dt);mag=Math.max(0,mag-dt);au=Math.max(0,au-dt);cil+=((kl.ArrowRight?1:0)-(kl.ArrowLeft?1:0))*480*dt;cil=Math.max(40,Math.min(W-40,cil));x+=(cil-x)*Math.min(1,dt*17);
    if(dal<0){const u=Math.random();let n,z=0;if(u<.025&&zivoty<5)n='srdce';else if(u<.045&&t>15)n='magnet';else if(u<.09)n='mince';else{z=t>4&&Math.random()<Math.min(.42,.16+t/200);n=(z?zle:dobre)[Math.floor(Math.random()*(z?3:12))]}
     v.push({n,z,x:35+Math.random()*(W-70),y:-40,r:Math.random()*6,s:170+Math.min(400,t*5.5)+Math.random()*50,k:t>12&&Math.random()<.45?(Math.random()-.5)*220:0});dal=Math.max(.27,.9-t/70)}
    for(let i=v.length-1;i>=0;i--){const q=v[i];q.y+=q.s*dt;q.r+=dt;q.x+=q.k*dt;if(q.x<30||q.x>W-30)q.k*=-1;if(mag&&!q.z&&q.y>H*.25)q.x+=(x-q.x)*dt*5;
     if(q.y>zem-116&&q.y<zem-26&&Math.abs(q.x-x)<52){v.splice(i,1);
      if(q.z){p.zvuk('au');au=.7;p.nap('Fuj!',q.x,q.y-40,'#ff9a88',30);ztrata(1)}
      else if(q.n==='srdce'){zivoty=Math.min(5,zivoty+1);p.zvuk('hura');p.nap('+1 život',q.x,q.y-30,'#ff9ab0')}
      else if(q.n==='magnet'){mag=7;p.zvuk('pruzina');p.nap('Magnet!',q.x,q.y-30,'#ffd766',28)}
      else{const b=(q.n==='mince'?5:1)*nas(),pn=nas();rada++;body+=b;ham=.22;p.zvuk(q.n==='mince'?'mince':'ham');p.nap('+'+b,q.x,q.y-30,q.n==='mince'?'#ffd766':'#fff',20+pn*2);p.cast(q.x,q.y,['#e8b566','#fff6e4'],7);if(nas()>pn){p.nap(`Násobič ×${nas()}`,W/2,H*.36,'#ffd766',34);p.zvuk('hura')}}}
     else if(q.y>zem+10){v.splice(i,1);if(!q.z&&!['srdce','magnet','mince'].includes(q.n)){p.zvuk('spadlo');p.cast(q.x,zem,'#e8b566',9);ztrata(1)}}if(hotovo)return}},
   kresli(c){c.fillStyle='#8fd0ea';c.fillRect(-20,-20,W+40,H+40);c.fillStyle='#ffffff66';[[70,150,34],[110,140,44],[150,152,30],[W-120,260,30],[W-85,250,40]].forEach(([a,b,r])=>{c.beginPath();c.arc((a+t*5)%(W+90)-20,b,r,0,7);c.fill()});
    c.fillStyle='#5fa24f';c.beginPath();c.arc(70,zem+60,130,0,7);c.arc(W-40,zem+90,170,0,7);c.fill();c.fillStyle='#7fb548';c.fillRect(-20,zem-6,W+40,H);c.fillStyle='#6a9d3b';c.fillRect(-20,zem+22,W+40,H);
    c.save();c.translate(x,zem+12);if(mag){c.strokeStyle='#ffd76699';c.lineWidth=5;c.beginPath();c.arc(0,-66,74+Math.sin(t*9)*5,0,7);c.stroke()}const s=ham?1+ham*.5:1+Math.sin(t*6)*.012;c.rotate((cil-x)/900);c.scale(s,2-s);c.drawImage(au?p.obr('urazena'):ham?p.jedlik:p.hrdinka,-55,-140,110,140);c.restore();
    v.forEach(q=>{c.save();c.translate(q.x,q.y);c.rotate(Math.sin(q.r*2)*.4);if(q.z){c.fillStyle='#e2483d33';c.beginPath();c.arc(0,0,34,0,7);c.fill()}c.drawImage(I(q.n),-27,-27,54,54);c.restore()});
    text(c,body,W/2,54,38);if(nas()>1)text(c,'×'+nas(),W/2,84,24,'#ffd766');for(let i=0;i<5;i++){c.globalAlpha=i<zivoty?1:.22;c.drawImage(I('srdce'),10+i*25,24,26,26)}c.globalAlpha=1;
    if(t<2.4)text(c,'Chytej jídlo!',W/2,H*.3,26)},
   stav:()=>({v,body,x,zivoty,t}),dotyk(a,b,d){if(d!=='up')cil=a},uklid(){removeEventListener('keydown',kd);removeEventListener('keyup',kd)}};
 },
 kruh(p){
  const{W,H}=p,N=26,VY=Math.min(300,H*.42),dno=H*.66,cx=W/2;
  const TV=[i=>62+30*Math.sin(i*3.1),i=>i<.72?84-20*Math.cos(i*4.2):36+(i-.72)*70,i=>40+60*i*i,i=>58+34*Math.sin(i*6.2+.6),i=>i>.6?34+Math.max(0,i-.85)*140:50+48*Math.sin(i/.6*3.14),i=>88-46*i,i=>50+28*Math.cos(i*6.3)+i*16];
  const BV=['#46a69d','#e6b04a','#b99bd3','#d9625a','#5b7ba6','#7fa653','#ee9db0'];
  let kolo=0,cil,r,cas,t=0,prst=null,soucet=0,stav='toc',zprava='',cek=0,barva,posl=[],hotovo=false,predch=-1;
  const nove=()=>{let n;do n=Math.floor(Math.random()*TV.length);while(n===predch);predch=n;cil=[...Array(N)].map((_,i)=>TV[n](i/(N-1)));for(let q=0;q<5;q++)cil=cil.map((v,i)=>(cil[Math.max(0,i-1)]+v*2+cil[Math.min(N-1,i+1)])/4);r=Array(N).fill(66);cas=Math.max(8,17-kolo*2);barva=BV[Math.floor(Math.random()*7)];stav='toc'};nove();
  const shoda=()=>{const e=r.reduce((s,v,i)=>s+Math.abs(v-cil[i]),0)/N,z=cil.reduce((s,v)=>s+Math.abs(66-v),0)/N;return Math.max(0,Math.min(100,Math.round(100-e/z*62-e*.6+3)))};
  const obrys=(c,a)=>{const yy=i=>dno-i/(N-1)*VY;c.beginPath();c.moveTo(cx-a[0],yy(0));for(let i=1;i<N;i++)c.lineTo(cx-a[i],yy(i));for(let i=N-1;i>=0;i--)c.lineTo(cx+a[i],yy(i));c.closePath()};
  const vyhodnot=()=>{const s=shoda();soucet+=s;posl.push({r:r.filter((_,i)=>i%2===0||i===N-1).map(Math.round),b:barva});stav='hotovo';cek=1.9;zprava=s>=90?'Mistrovské dílo!':s>=75?'Krásná práce!':s>=65+kolo*3?'To ujde':'Trochu křivé';p.zvuk(s>=65+kolo*3?'hura':'spadlo');p.s=s};
  return{
   krok(dt){if(hotovo)return;t+=dt;
    if(stav==='toc'){cas-=dt;if(prst){const f=(dno-prst.y)/VY*(N-1),d=Math.max(20,Math.min(125,Math.abs(prst.x-cx)));for(let i=0;i<N;i++){const g=Math.exp(-((i-f)**2)/5);r[i]+=(d-r[i])*g*Math.min(1,dt*9)}}if(cas<=0)vyhodnot()}
    else if((cek-=dt)<0){if(p.s<65+kolo*3||kolo>=6){hotovo=true;p.konec(soucet,Math.floor(soucet/14),posl.slice(-3))}else{kolo++;nove()}}},
   kresli(c){c.fillStyle='#f3b98a';c.fillRect(0,0,W,H);c.fillStyle='#a8573a';c.fillRect(0,H*.76,W,H);
    c.fillStyle='#5d626b';c.fillRect(cx-22,dno+10,44,H);c.beginPath();c.ellipse(cx,dno+12,150,30,0,0,7);c.fillStyle='#8a8f98';c.fill();c.lineWidth=5;c.strokeStyle='#4a2a22';c.stroke();c.beginPath();c.ellipse(cx,dno+6,136,23,0,0,7);c.fillStyle='#b9bec6';c.fill();
    c.strokeStyle='#8a8f98';c.lineWidth=4;c.beginPath();c.ellipse(cx,dno+6,110,17,0,t*9%6.28,t*9%6.28+1.6);c.stroke();
    const g=c.createLinearGradient(cx-100,0,cx+100,0),h=stav==='toc'?['#a5593a','#dd8a60','#9b5033']:[barva,mix(barva,'#ffffff',.5),barva];g.addColorStop(0,h[0]);g.addColorStop(.36,h[1]);g.addColorStop(stav==='toc'?1:.62,h[2]);obrys(c,r);c.fillStyle=g;c.fill();c.save();c.clip();c.strokeStyle='#4a2a2233';c.lineWidth=3;for(let i=0;i<9;i++){const y=dno-((i*.111+t*.02)%1)*VY;c.beginPath();c.ellipse(cx,y,130,12,0,0,3.14);c.stroke()}c.restore();obrys(c,r);c.lineWidth=5;c.lineJoin='round';c.strokeStyle='#4a2a22';c.stroke();
    c.beginPath();c.ellipse(cx,dno-VY,r[N-1],r[N-1]*.17,0,0,7);c.fillStyle=stav==='toc'?'#7d3f28':'#4a2a22';c.fill();c.stroke();
    if(stav==='toc'){obrys(c,cil);c.setLineDash([10,9]);c.lineWidth=5;c.strokeStyle='#fffaf0';c.stroke();c.setLineDash([])}
    c.drawImage(stav==='hotovo'&&p.s>=60?p.smisek:p.hrdinka,8,H-150,112,143);
    text(c,'Váza '+(kolo+1)+' / 7',W/2,46,24);
    if(stav==='toc'){oval(c,W/2-100,62,200,18,9,'#fffaf0');c.fillStyle=cas<5?'#e2483d':'#7fb548';c.beginPath();c.roundRect(W/2-97,65,194*Math.max(0,cas/Math.max(8,17-kolo*2)),12,6);c.fill();text(c,shoda()+' %',W/2,114,30,shoda()>=65+kolo*3?'#cdeaa8':'#fff');text(c,'potřebuješ '+(65+kolo*3)+' %',W/2,136,16);
     oval(c,W-140,H-86,122,52,22,'#7fb548');text(c,'Hotovo',W-79,H-52,23);if(kolo===0&&t<4)text(c,'Tvaruj hlínu podle čárky',W/2,dno+70,22)}
    else{text(c,p.s+' %',W/2,104,46,'#ffd766');text(c,zprava,W/2,dno+72,28)}},
   stav:()=>({cil,r,dno,VY,N,cx,stav,s:shoda()}),dotyk(a,b,d){if(d==='down'&&stav==='toc'&&a>W-140&&b>H-90){prst=null;return vyhodnot()}prst=d==='up'?null:{x:a,y:b}},uklid(){}};
 }
};
}
