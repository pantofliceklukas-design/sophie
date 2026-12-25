// 3D pokoje: jednoduchá perspektiva (kamera kouká chybějící čtvrtou stěnou dovnitř), vše kreslené do SVG.
// Souřadnice v „metrech“: x doprava (0 = střed), y nahoru od podlahy, z do hloubky (4 = zadní stěna).
{
const O='#4a2a22',VYS=3.2,OKO=1.8,ZB=4,ZN=.85;
const st=(h,k)=>{const n=parseInt(h.slice(1),16);return'#'+[n>>16,n>>8&255,n&255].map(v=>Math.round(k<0?v*(1+k):v+(255-v)*k).toString(16).padStart(2,'0')).join('')};
const mez=(v,a,b)=>Math.max(a,Math.min(b,v));
function kamera(W,H,o={}){const sB=o.sB||Math.min(.2*W,H*.103),rw=mez(W*.6/sB,3,5.4),V=o.V??H*.395,f=ZB*sB,dz=o.dz||0;
 const P=(x,y,z)=>{const s=f/Math.max(.12,z-dz);return[W/2+x*s,V-(y-OKO)*s]},S=z=>f/Math.max(.12,z-dz);let h='';const lw=Math.max(2,sB/28);
 const b=a=>a.map(q=>P(...q).map(v=>v.toFixed(1)).join(' ')).join('L');
 const K={W,H,sB,rw,L:-rw/2,R:rw/2,V,P,S,lw,zN:ZN+dz,
  q(a,c,o=1,x=''){h+=`<path d="M${b(a)}Z" fill="${c}" ${o?`stroke="${O}" stroke-width="${(lw*o).toFixed(1)}"`:''} ${x}/>`;return K},
  l(a,c=O,w=1,x=''){h+=`<path d="M${b(a)}" fill="none" stroke="${c}" stroke-width="${(lw*w).toFixed(1)}" ${x}/>`;return K},
  // kvádr: čelo, bok ke středu, vršek nebo spodek
  box(x0,y0,z0,x1,y1,z1,c,o={}){z0=Math.max(z0,K.zN);if(z1<=z0)return K;const w=o.o??1,a=o.a||'';if(y1<OKO)K.q([[x0,y1,z0],[x1,y1,z0],[x1,y1,z1],[x0,y1,z1]],o.vrch||st(c,.28),w,a);if(y0>OKO)K.q([[x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1]],st(c,-.25),w,a);if(x0>0)K.q([[x0,y0,z0],[x0,y1,z0],[x0,y1,z1],[x0,y0,z1]],o.bok||st(c,-.1),w,a);if(x1<0)K.q([[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],[x1,y0,z1]],o.bok||st(c,-.1),w,a);return K.q([[x0,y0,z0],[x1,y0,z0],[x1,y1,z0],[x0,y1,z0]],c,w,a)},
  // kruh v rovině: r='z' čelní, 'x' na boční stěně, 'y' na podlaze
  kr(x,y,z,r1,r2,c,ro='z',o=1,ex=''){const a=[];const N=r1>.3?72:26;for(let i=0;i<N;i++){const u=i/N*6.2832,p=Math.cos(u)*r1,q=Math.sin(u)*r2;a.push(ro==='z'?[x+p,y+q,z]:ro==='x'?[x,y+q,z+p]:[x+p,y,z+q])}return K.q(a,c,o,ex)},
  // plochý obrázek 100×100 postavený v prostoru, v = výška v metrech
  sp(svg,x,y,z,v,ex=''){const[a,e]=P(x,y,z),q=v*S(z);h+=`<svg x="${(a-q/2).toFixed(1)}" y="${(e-q*.95).toFixed(1)}" width="${q.toFixed(1)}" height="${q.toFixed(1)}" viewBox="0 0 100 100" ${ex}>${svg}</svg>`;return K},
  // neviditelná plocha na klepnutí
  hit(x0,y0,x1,y1,z,a){return K.q([[x0,y0,z],[x1,y0,z],[x1,y1,z],[x0,y1,z]],'#0000',0,`data-a="${a}"`)},
  raw(s){h+=s;return K},get svg(){return`<svg class="s3d" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" stroke-linejoin="round" stroke-linecap="round">${h}</svg>`}};return K}
// projektivní zobrazení obdélníku w×h na čtyři body (tl,tr,br,bl) jako matrix3d
function mat(w,h,[a,b,c,d]){const dx1=b[0]-c[0],dy1=b[1]-c[1],dx2=d[0]-c[0],dy2=d[1]-c[1],sx=a[0]-b[0]+c[0]-d[0],sy=a[1]-b[1]+c[1]-d[1],D=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/D,k=(dx1*sy-sx*dy1)/D;const m=[(b[0]-a[0]+g*b[0])/w,(b[1]-a[1]+g*b[1])/w,0,g/w,(d[0]-a[0]+k*d[0])/h,(d[1]-a[1]+k*d[1])/h,0,k/h,0,0,1,0,a[0],a[1],0,1];return`matrix3d(${m.map(v=>+v.toFixed(7)).join(',')})`}
const rohy=(K,q)=>{const w=q.w/2,v=q.v/2;if(q.kde==='zadni'){const x=q.u;return[[x-w,q.y+v,ZB-.02],[x+w,q.y+v,ZB-.02],[x+w,q.y-v,ZB-.02],[x-w,q.y-v,ZB-.02]]}const x=q.kde==='skrin'?K.L+.57:q.kde==='leva'?K.L+.02:K.R-.02,[a,b]=q.kde!=='prava'?[q.u-w,q.u+w]:[q.u+w,q.u-w];return[[x,q.y+v,a],[x,q.y+v,b],[x,q.y-v,b],[x,q.y-v,a]]};
// ---------- věci ----------
const o=`stroke="${O}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const VEC={
 konvice:`<path d="M30 34H68L76 86Q76 94 66 94H32Q22 94 22 86Z" fill="#46a69d" ${o}/><path d="M68 40Q92 36 90 60Q88 78 75 78" fill="none" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M68 40Q92 36 90 60Q88 78 75 78" fill="none" stroke="#33302f" stroke-width="4"/><path d="M30 40L12 34L24 56" fill="#46a69d" ${o}/><path d="M34 34Q34 22 49 22Q64 22 64 34Z" fill="#33302f" ${o}/><circle cx="49" cy="18" r="5" fill="#33302f"/><path d="M34 52L32 80" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`,
 mixer:`<path d="M20 84H82V94H20Z" fill="#ee7f9a" ${o}/><path d="M66 84V44H84V84Z" fill="#ee7f9a" ${o}/><path d="M14 24Q14 14 26 14H74Q90 16 90 32Q90 48 74 48H26Q14 46 14 34Z" fill="#ee7f9a" ${o}/><path d="M34 48V58" ${o}/><path d="M16 56H56Q56 80 42 84H30Q16 80 16 56Z" fill="#dfe5e8" ${o}/><circle cx="72" cy="31" r="6" fill="#fffaf0" ${o}/><path d="M24 26H50" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
 kavovar:`<path d="M16 10H84V94H16Z" fill="#3c3f47" ${o}/><path d="M28 40H72V80H28Z" fill="#22242a"/><path d="M42 40H58V50H42Z" fill="#9aa3ab" ${o}/><path d="M38 62H60V78H38Z" fill="#fffaf0" ${o}/><path d="M60 65Q68 66 66 71Q64 75 60 74" fill="none" ${o}/><circle cx="30" cy="25" r="6" fill="#e2483d"/><circle cx="46" cy="25" r="6" fill="#8ccb4c"/><path d="M58 20H76V30H58Z" fill="#7cc3e0"/>`,
 toust:`<path d="M26 44Q26 28 40 30Q52 22 60 30Q74 28 74 44" fill="#e8b566" ${o}/><path d="M12 46Q12 40 20 40H80Q88 40 88 46V86Q88 94 80 94H20Q12 94 12 86Z" fill="#7cc3e0" ${o}/><path d="M24 56H62" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="76" cy="66" r="6" fill="#fffaf0" ${o}/>`,
 naradi:`<path d="M34 50L22 10M50 50V8M64 50L78 14" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M34 50L22 10M50 50V8M64 50L78 14" stroke="#c98f45" stroke-width="4"/><ellipse cx="22" cy="12" rx="9" ry="12" fill="#e6b06a" ${o}/><path d="M42 4H58V24H42Z" fill="#9aa3ab" ${o}/><circle cx="78" cy="14" r="10" fill="#e6b06a" ${o}/><path d="M24 48H76L70 94H30Z" fill="#fffaf0" ${o}/><path d="M28 64H72" stroke="#46a69d" stroke-width="7"/>`,
 noze:`<path d="M28 40L20 14M46 38V8M62 38L70 14" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M18 40H76L84 94H26Z" fill="#c67a45" ${o}/>`,
 kytka:`<path d="M28 62H72L66 94H34Z" fill="#fffaf0" ${o}/><path d="M50 62V34M50 60Q18 56 16 28Q46 30 50 60ZM50 54Q82 48 84 20Q56 24 50 54ZM50 40Q36 26 46 6Q62 20 50 40Z" fill="#6fae45" ${o}/>`,
 lahve:`<path d="M10 40H36V94H10Z" fill="#ee9db0" ${o}/><path d="M16 26H30V40H16Z" fill="#fffaf0" ${o}/><path d="M42 50H66V94H42Z" fill="#8ccb4c" ${o}/><path d="M48 38H60V50H48Z" fill="#fffaf0" ${o}/><path d="M72 58H92V94H72Z" fill="#b99bd3" ${o}/><path d="M16 60H30M48 68H60" stroke="#fff" stroke-width="6"/>`,
 kachna:`<path d="M14 66Q30 76 44 62Q30 44 42 28Q58 14 72 28Q80 40 70 54Q92 58 90 74Q84 92 56 92Q16 94 14 66Z" fill="#ffd766" ${o}/><path d="M42 34L26 40L42 46Z" fill="#f28a35" ${o}/><circle cx="54" cy="34" r="4" fill="${O}"/>`,
 svicka:`<path d="M30 46H70V94H30Z" fill="#fffaf0" ${o}/><path d="M50 46V36" ${o}/><path d="M50 36Q38 26 50 8Q62 26 50 36Z" fill="#f5b92e" ${o}/>`,
 knihy:`<path d="M12 30H28V94H12Z" fill="#e2483d" ${o}/><path d="M28 20H46V94H28Z" fill="#f5b92e" ${o}/><path d="M46 34H60V94H46Z" fill="#46a69d" ${o}/><path d="M62 38L78 32L92 90L76 94Z" fill="#5b7ba6" ${o}/>`,
 konzole:`<path d="M10 56H90V84H10Z" fill="#3c3f47" ${o}/><circle cx="24" cy="70" r="5" fill="#8ccb4c"/><path d="M44 70H78" stroke="#7d8590" stroke-width="7"/>`,
 lampa:`<path d="M46 56H54V88H46Z" fill="#b87446" ${o}/><path d="M30 94Q30 86 50 86Q70 86 70 94Z" fill="#b87446" ${o}/><path d="M22 58L34 18H66L78 58Z" fill="#ffe07a" ${o}/>`};
const KORE=[['#fffaf0','#7cc3e0'],['#4a4644','#9aa3ab'],['#e6a02e','#e2483d'],['#c23a30','#f5b92e'],['#8a5a44','#7fb548'],['#d9702f','#46a69d']];
const sklenka=([a,b])=>`<path d="M18 30H82V88Q82 95 75 95H25Q18 95 18 88Z" fill="${a}" ${o}/><path d="M12 10H88V30H12Z" fill="${b}" ${o}/><path d="M22 50H78V74H22Z" fill="#fffaf0"/>`;
const vaza=v=>{const n=v.r.length,b=v.r.map((r,i)=>[r*.42,96-i/(n-1)*84]);return`<path d="M${b.map(([r,y])=>`${50-r} ${y}`).join('L')}L${b.slice().reverse().map(([r,y])=>`${50+r} ${y}`).join('L')}Z" fill="${v.b}" ${o}/>`};
// ---------- plášť pokoje ----------
function podlaha(K,c,typ){const{L,R}=K,n=K.zN;K.q([[L,0,n],[R,0,n],[R,0,ZB],[L,0,ZB]],c,0);
 if(typ==='dlazba'){for(let z=ZB,i=0;z>n-.5;z-=.5,i++)for(let k=0;k<Math.ceil((R-L)/.5);k++)if((i+k)%2){const x=L+k*.5,z0=Math.max(n,z-.5);if(z>z0)K.q([[x,0,z0],[Math.min(R,x+.5),0,z0],[Math.min(R,x+.5),0,z],[x,0,z]],st(c,.32),0)}}
 else{const m=Math.round((R-L)/.3);for(let k=1;k<m;k++){const x=L+(R-L)*k/m;K.l([[x,0,n],[x,0,ZB]],st(c,-.22),.7);for(let z=1.2+(k*.53%1);z<ZB;z+=1.1)K.l([[x,0,z],[x-(R-L)/m,0,z]],st(c,-.22),.7)}}
 // stín v koutech
 K.q([[L,0,3.6],[R,0,3.6],[R,0,ZB],[L,0,ZB]],'#4a2a2222',0)}
function hrany(K,lista='#fffaf0'){const{L,R}=K,n=K.zN;for(const x of[L,R])K.q([[x,0,n],[x,.13,n],[x,.13,ZB],[x,0,ZB]],st(lista,-.08),.7);K.q([[L,0,ZB],[R,0,ZB],[R,.13,ZB],[L,.13,ZB]],lista,.7);
 K.l([[L,0,ZB],[L,VYS,ZB],[R,VYS,ZB],[R,0,ZB]],O,1);for(const x of[L,R]){K.l([[x,0,ZB],[x,0,n]],O,1);K.l([[x,VYS,ZB],[x,VYS,n]],O,1)}}
const strop=(K,c)=>K.q([[K.L,VYS,K.zN],[K.R,VYS,K.zN],[K.R,VYS,ZB],[K.L,VYS,ZB]],c,0);
const cary=(K,y0,y1,z,x0,x1,n,c)=>{for(let i=1;i<n;i++){const y=y0+(y1-y0)*i/n;K.l([[x0,y,z],[x1,y,z]],c,.7)}};
// ---------- kuchyň ----------
function kuchyn(K){const{L,R}=K,b='#fff6e4',d='#d9a066',d2='#e8b97e';
 // obklad mezi linkou a skříňkami
 K.q([[L,.9,ZB],[R,.9,ZB],[R,1.95,ZB],[L,1.95,ZB]],'#fbe6cf',.7);for(let i=1;i<4;i++)K.l([[L,.9+i*.26,ZB],[R,.9+i*.26,ZB]],'#e2bf9c',.6);for(let i=0;i<4;i++)for(let x=L+(i%2?.2:.4);x<R;x+=.4)K.l([[x,.9+i*.26,ZB],[x,1.16+i*.26,ZB]],'#e2bf9c',.6);
 for(const x of[L,R]){K.q([[x,.9,K.zN],[x,1.95,K.zN],[x,1.95,ZB],[x,.9,ZB]],'#f3d9bd',.7);for(let i=1;i<4;i++)K.l([[x,.9+i*.26,K.zN],[x,.9+i*.26,ZB]],'#dbb48f',.6)}
 // okno nad dřezem vlevo
 const okx=(a,z0,z1,y0,y1,c,w=1)=>K.q([[a,y0,z0],[a,y1,z0],[a,y1,z1],[a,y0,z1]],c,w);okx(L+.01,2.45,3.45,1.3,2.5,'#fffaf0');okx(L+.02,2.53,3.37,1.38,2.42,'#a9def2',.8);okx(L+.02,2.53,3.37,1.38,1.62,'#8cc987',.6);K.l([[L+.02,1.38,2.95],[L+.02,2.42,2.95]],'#fffaf0',2.4);
 // zadní linka: spodní skříňky, deska, trouba
 K.box(L+.6,0,3.4,R-.6,.9,ZB,b);K.box(L+.6,0,3.38,R-.6,.09,ZB,'#7a5a45');
 const sx=[L+.6,-.42,.42,R-.6];for(let i=0;i<3;i++){if(i!==1){cary(K,.09,.9,3.4,sx[i],sx[i+1],3,O);for(let j=0;j<3;j++){const m=(sx[i]+sx[i+1])/2;K.l([[m-.1,.28+j*.27,3.39],[m+.1,.28+j*.27,3.39]],d,1.8)}}}
 K.l([[-.42,.09,3.4],[-.42,.9,3.4]]);K.l([[.42,.09,3.4],[.42,.9,3.4]]);
 K.q([[-.36,.16,3.39],[.36,.16,3.39],[.36,.84,3.39],[-.36,.84,3.39]],'#3c3f47',1,'data-a="varit"').q([[-.27,.24,3.38],[.27,.24,3.38],[.27,.6,3.38],[-.27,.6,3.38]],'#f5a64a',.8).l([[-.24,.68,3.38],[.24,.68,3.38]],'#dfe5e8',1.8);for(const x of[-.22,-.07,.08,.23])K.kr(x,.77,3.38,.035,.035,'#dfe5e8','z',.6);
 K.box(L,.9,3.36,R,.97,ZB,d,{vrch:d2});
 // varná deska s hrncem
 K.q([[-.36,.975,3.44],[.36,.975,3.44],[.36,.975,3.92],[-.36,.975,3.92]],'#33363d',.8,'data-a="varit"');for(const[x,z]of[[-.18,3.56],[.18,3.56],[-.18,3.8],[.18,3.8]])K.kr(x,.98,z,.12,.07,'none','y',.5,'style="stroke:#e2705f"');
 // digestoř
 K.box(-.16,2.35,3.75,.16,VYS,ZB,'#4d525c');K.q([[-.42,2.05,3.55],[.42,2.05,3.55],[.2,2.36,3.72],[-.2,2.36,3.72]],'#3c3f47');K.box(-.42,1.97,3.55,.42,2.06,ZB,'#5d636e');K.q([[-.3,1.96,3.6],[.3,1.96,3.6],[.34,1.96,3.9],[-.34,1.96,3.9]],'#ffe9a8',.5);
 // horní skříňky vlevo
 const h0=L,h1=-.46,hm=(h0+h1)/2;K.box(h0,1.95,3.62,h1,2.75,ZB,d);K.l([[hm,1.95,3.62],[hm,2.75,3.62]]);for(const x of[hm-.07,hm+.07])K.l([[x,2.06,3.61],[x,2.24,3.61]],O,1.6);for(const[a,c]of[[h0+.12,h0+.5],[hm+.1,hm+.4]])K.l([[a,2.52,3.61],[c,2.55,3.61]],'#b98449',.7);
 // vpravo police s kořením
 const p0=.46,p1=R;K.q([[p0,1.95,ZB],[p1,1.95,ZB],[p1,2.75,ZB],[p0,2.75,ZB]],'#b57f49');K.box(p0,2.7,3.66,p1,2.76,ZB,d);
 const np=Math.max(3,Math.round((p1-p0)/.27));for(const[y,r]of[[2.35,0],[1.97,1]]){K.box(p0,y-.05,3.66,p1,y,ZB,d);for(let i=0;i<np;i++)K.sp(sklenka(KORE[(i+r*3)%6]),p0+(i+.55)*(p1-p0)/np,y,3.76,.25)}K.box(p0-.05,1.92,3.64,p0,2.76,ZB,d);
 // nářadí na háčcích
 K.l([[-.42,1.8,3.98],[.42,1.8,3.98]],'#9aa3ab',2);[[-.3,'#e2483d'],[-.1,'#f5b92e'],[.1,'#46a69d'],[.3,'#5b7ba6']].forEach(([x,c],i)=>{K.l([[x,1.78,3.97],[x,1.52,3.97]],O,2.6);K.l([[x,1.78,3.97],[x,1.52,3.97]],c,1.2);i%2?K.kr(x,1.44,3.97,.07,.08,c):K.q([[x-.06,1.36,3.97],[x+.06,1.36,3.97],[x+.06,1.52,3.97],[x-.06,1.52,3.97]],c)});
 K.sp(self.VecHrnec,.18,.98,3.6,.42,'data-a="varit"');K.hit(-.62,.05,.62,2.36,3.36,'varit');
 K.sp(VEC.kavovar,L+.84,.97,3.7,.5);K.sp(VEC.naradi,-.5,.97,3.72,.44);K.sp(VEC.toust,R-.95,.97,3.68,.34);
 // levá linka s dřezem
 const li=(x0,x1,c)=>{K.box(x0,0,K.zN,x1,.9,3.4,c)};li(L,L+.6,b);{const x=L+.6;for(let z=1.4;z<3.4;z+=.66)K.l([[x,.09,z],[x,.9,z]]);for(let z=1.4;z<3.3;z+=.66)K.l([[x,.72,z+.2],[x,.72,z+.46]],d,2)}K.box(L,.9,K.zN,L+.64,.97,3.4,d,{vrch:d2});
 K.q([[L+.12,.975,2.55],[L+.52,.975,2.55],[L+.52,.975,3.2],[L+.12,.975,3.2]],'#5d636e').q([[L+.18,.975,2.63],[L+.46,.975,2.63],[L+.46,.975,3.12],[L+.18,.975,3.12]],'#8fd0ea',.7);{const z=2.88,x=L+.07;const p=[[x,.97,z],[x,1.42,z],[x+.06,1.5,z],[x+.16,1.52,z],[x+.25,1.46,z],[x+.26,1.36,z]];K.l(p,O,3.6);K.l(p,'#9aa3ab',1.6)}
 K.sp(VEC.konvice,L+.34,.97,2.3,.42);K.sp(VEC.mixer,L+.34,.97,1.9,.5);
 // pravá linka, lednička a mikrovlnka
 K.box(R-.66,0,2.75,R,2.2,3.36,'#8fd0ea',{a:'data-a="lednice"',bok:'#7cc3e0'});{const x=R-.66;K.l([[x,1.35,2.75],[x,1.35,3.36]]);K.l([[R-.66,1.35,2.75],[R,1.35,2.75]]);K.l([[x-.01,1.5,3.24],[x-.01,1.95,3.24]],'#fffaf0',3);K.l([[x-.01,.7,3.24],[x-.01,1.2,3.24]],'#fffaf0',3);K.kr(x-.01,1.85,2.98,.07,.07,'#ee7f9a','x',.6).q([[x-.01,1.5,2.85],[x-.01,1.66,2.85],[x-.01,1.66,3.05],[x-.01,1.5,3.05]],'#ffe07a',.6)}
 K.box(R-.6,0,K.zN,R,.9,2.72,b);{const x=R-.6;for(let z=1.3;z<2.7;z+=.66)K.l([[x,.09,z],[x,.9,z]]);for(let z=1.3;z<2.6;z+=.66)K.l([[x,.72,z+.2],[x,.72,z+.46]],d,2)}K.box(R-.64,.9,K.zN,R,.97,2.72,d,{vrch:d2});
 K.box(R-.5,.97,2.12,R-.04,1.36,2.66,'#4d525c');{const x=R-.51;K.q([[x,1.03,2.26],[x,1.3,2.26],[x,1.3,2.6],[x,1.03,2.6]],'#8fd0ea',.8);for(const y of[1.08,1.17,1.26])K.kr(x,y,2.18,.025,.025,'#ffe07a','x',.4)}
 K.sp(VEC.kytka,R-.3,.97,1.86,.42);
 // kobereček
 }
self.VecHrnec=`<path d="M8 50H18M82 50H92" stroke="${O}" stroke-width="12" stroke-linecap="round"/><path d="M16 40H84V82Q84 94 72 94H28Q16 94 16 82Z" fill="#e0584f" ${o}/><path d="M14 40Q14 26 50 26Q86 26 86 40Z" fill="#f0857d" ${o}/><circle cx="50" cy="21" r="6" fill="${O}"/><path d="M28 56V78" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
// ---------- koupelna ----------
function koupelna(K){const{L,R}=K,n=K.zN,t='#e6f6fa',c='#9fd2e0';
 // obklad
 K.q([[L,0,ZB],[R,0,ZB],[R,1.5,ZB],[L,1.5,ZB]],t,0);for(const x of[L,R])K.q([[x,0,n],[x,1.5,n],[x,1.5,ZB],[x,0,ZB]],st(t,-.06),0);
 for(let y=.3;y<1.5;y+=.3){K.l([[L,y,n],[L,y,ZB],[R,y,ZB],[R,y,n]],c,.6)}for(let x=L+.3;x<R;x+=.3)K.l([[x,0,ZB],[x,1.5,ZB]],c,.6);for(let z=1;z<ZB;z+=.3)for(const x of[L,R])K.l([[x,0,z],[x,1.5,z]],c,.6);
 for(const a of[[[L,1.5,n],[L,1.5,ZB],[R,1.5,ZB],[R,1.5,n]]])K.l(a,O,3.4).l(a,'#46a69d',1.7);
 // okno a police vzadu uprostřed
 // umyvadlo se skříňkou a zrcadlo vlevo vzadu
 const u=L+.72;K.kr(u,2.1,ZB-.02,.44,.5,'#f5b92e').kr(u,2.1,ZB-.03,.37,.43,'#d9f3fa',.0||'z',.8).l([[u-.18,2.0,ZB-.04],[u+.05,2.34,ZB-.04]],'#fff',2.6).l([[u-.04,1.94,ZB-.04],[u+.16,2.22,ZB-.04]],'#fff',1.8);
 K.box(u-.52,.16,3.5,u+.52,.84,ZB,'#d9a066');K.l([[u,.16,3.5],[u,.84,3.5]]);for(const q of[-.07,.07])K.l([[u+q,.52,3.49],[u+q,.68,3.49]],O,1.7);K.box(u-.58,.84,3.44,u+.58,.93,ZB,'#fffaf0');K.kr(u,.94,3.7,.34,.17,'#fff','y').kr(u,.945,3.7,.27,.125,'#8fd0ea','y',.7);{const p=[[u,.94,3.93],[u,1.2,3.93],[u,1.24,3.86],[u,1.18,3.78]];K.l(p,O,4).l(p,'#c9d3d8',2)}K.sp(VEC.lahve,u-.4,.93,3.8,.3).sp(`<path d="M28 44H72L68 94H32Z" fill="#46a69d" ${o}/><path d="M42 44L30 10M56 44L68 12" stroke="${O}" stroke-width="11" stroke-linecap="round"/><path d="M42 44L30 10" stroke="#ee7f9a" stroke-width="4"/><path d="M56 44L68 12" stroke="#7cc3e0" stroke-width="4"/>`,u+.42,.93,3.78,.26);
 // sprchový kout vpravo vzadu
 const s0=R-1.12,z0=2.95;K.box(s0,0,z0,R,.12,ZB,'#fffaf0').kr((s0+R)/2,.125,3.5,.07,.05,'#9aa3ab','y',.6);{const x=R-.34,p=[[x,1.1,ZB-.04],[x,2.5,ZB-.04],[x,2.62,3.8],[x,2.58,3.62]];K.l(p,O,4.4).l(p,'#c9d3d8',2.2);K.q([[x-.17,2.5,3.6],[x+.17,2.5,3.6],[x+.07,2.6,3.6],[x-.07,2.6,3.6]],'#c9d3d8');for(const q of[-.11,0,.11])for(let y=2.36;y>1;y-=.34)K.l([[x+q,y,3.6],[x+q*1.2,y-.14,3.6]],'#7cc3e0',1.3);K.kr(x-.24,1.24,ZB-.04,.07,.07,'#e2483d').kr(x+.18,1.24,ZB-.04,.07,.07,'#5b7ba6')}
 K.box(R-.26,1.55,3.3,R,1.6,3.75,'#fffaf0').sp(VEC.lahve,R-.14,1.6,3.5,.3);
 K.q([[s0,.12,z0],[R,.12,z0],[R,2.55,z0],[s0,2.55,z0]],'#cfeefb55').q([[s0,.12,z0],[s0,2.55,z0],[s0,2.55,ZB],[s0,.12,ZB]],'#cfeefb55');K.l([[s0+.62,.12,z0],[s0+.62,2.55,z0]],O,.8).l([[s0+.54,1.15,z0-.01],[s0+.54,1.6,z0-.01]],O,3.4).l([[s0+.54,1.15,z0-.01],[s0+.54,1.6,z0-.01]],'#dfe5e8',1.6).l([[s0+.14,1.5,z0],[s0+.4,2.2,z0]],'#ffffffcc',2.4).l([[s0+.2,1.2,z0],[s0+.32,1.52,z0]],'#ffffffcc',2);
 // koupelnové topení s ručníkem na levé stěně
 const x=L+.07,a=2.2,b=2.95;for(let y=.62;y<2.2;y+=.19){K.l([[x,y,a],[x,y,b]],O,3.6).l([[x,y,a],[x,y,b]],'#fffaf0',1.8)}for(const z of[a,b])K.l([[x,.5,z],[x,2.24,z]],O,5).l([[x,.5,z],[x,2.24,z]],'#fffaf0',2.8);
 const rz=(y0,y1,z0,z1,c,k)=>{K.q([[x+.05,y0,z0],[x+.05,y1,z0],[x+.05,y1,z1],[x+.05,y0,z1]],c);for(const q of[.1,.18])K.l([[x+.06,y0+q,z0],[x+.06,y0+q,z1]],k,2)};rz(1.35,2.0,2.3,2.62,'#f5c94a','#fffaf0');rz(.8,1.38,2.52,2.86,'#ee7f9a','#fffaf0');
 // koberečky
 K.q([[s0-.02,.01,2.3],[R-.12,.01,2.3],[R-.12,.01,2.82],[s0-.02,.01,2.82]],'#ee9db0').q([[s0+.08,.012,2.37],[R-.22,.012,2.37],[R-.22,.012,2.75],[s0+.08,.012,2.75]],'#fbdbe3',.6);
 K.kr(0,.01,1.86,.86,.4,'#46a69d','y').kr(0,.012,1.86,.68,.31,'#8fd3c8','y',.6).kr(0,.014,1.86,.44,.2,'#c9efe6','y',.5);
 K.box(R-.42,0,1.95,R-.06,.42,2.2,'#d9a066');K.sp(VEC.kachna,R-.26,.42,2.08,.26);K.sp(VEC.kytka,-.02,.0,3.86,.62);K.hit(u-.58,.16,u+.58,2.6,3.44,'zuby');K.hit(s0,.12,R,2.55,z0,'sprcha');K.q([[L+.13,.5,2.2],[L+.13,2.24,2.2],[L+.13,2.24,2.95],[L+.13,.5,2.95]],'#0000',0,'data-a="rucnik"')}
// ---------- ložnice ----------
function loznice(K,s,D){const{L,R}=K;
 // okno s nocí / dnem vzadu vlevo
 const h=new Date().getHours(),noc=h>18||h<7,w0=Math.max(L+.5,-1.75),w1=w0+(K.rw>4?.8:.42),z=ZB-.02;K.q([[w0,1.85,z],[w1,1.85,z],[w1,2.8,z],[w0,2.8,z]],'#fffaf0').q([[w0+.08,1.93,z],[w1-.08,1.93,z],[w1-.08,2.72,z],[w0+.08,2.72,z]],noc?'#39407e':'#a9def2',.8);if(noc){K.kr(w1-.19,2.5,z,.075,.08,'#ffe07a','z',0).kr(w1-.225,2.525,z,.06,.065,'#39407e','z',0);for(const[a,b]of[[.14,2.6],[.17,2.2],[.33,2.1],[.2,2.42]])K.kr(w0+a,b,z,.016,.017,'#fff','z',0)}else K.kr(w1-.2,2.52,z,.075,.08,'#ffd766','z',.5).kr((w0+w1)/2-.08,2.2,z,.11,.05,'#fff','z',0);
 K.l([[(w0+w1)/2,1.93,z],[(w0+w1)/2,2.72,z]],'#fffaf0',2);for(const[a,b]of[[w0-.07,w0+.09],[w1-.09,w1+.07]])K.q([[a,1.72,z-.05],[b,1.72,z-.05],[b-.02,2.86,z-.05],[a+.02,2.86,z-.05]],'#ee9db0');K.l([[w0-.11,2.87,z-.06],[w1+.11,2.87,z-.06]],O,2.4);
 // koberec
 K.kr(0,.01,2.05,1.25,.72,'#f3b3c4','y').kr(0,.012,2.05,1.02,.57,'#fbdbe3','y',.6);
 // noční stolek + lampička, kytka
 K.box(.95,0,3.4,R-.02,.62,ZB,'#c67a45');K.l([[.95,.33,3.4],[R-.02,.33,3.4]]);const m=(.95+R)/2;for(const y of[.17,.48])K.l([[m-.06,y,3.39],[m+.06,y,3.39]],O,2);K.sp(VEC.lampa,Math.min(m,1.35),.62,3.65,.55);
 // postel
 K.box(-.88,0,3.86,.88,1.5,ZB,'#c67a45');K.q([[-.76,.6,3.85],[.76,.6,3.85],[.76,1.38,3.85],[-.76,1.38,3.85]],'#dd9a62',.8);K.box(-.88,.12,2.35,.88,.42,3.86,'#c67a45');K.box(-.84,.42,2.4,.84,.66,3.86,'#fffaf0');
 for(const x of[-.4,.4]){const[a,b]=K.P(x,.98,3.66),q=K.S(3.66);K.raw(`<rect x="${a-q*.34}" y="${b-q*.16}" width="${q*.68}" height="${q*.4}" rx="${q*.14}" fill="#fff" stroke="${O}" stroke-width="${K.lw}"/>`)}
 K.q([[-.87,.68,2.36],[.87,.68,2.36],[.87,.68,3.3],[-.87,.68,3.3]],'#8f9ee0').q([[-.87,.685,3.02],[.87,.685,3.02],[.87,.685,3.36],[-.87,.685,3.36]],'#fffaf0').q([[-.87,.2,2.35],[.87,.2,2.35],[.87,.68,2.35],[-.87,.68,2.35]],'#7f8fd6');for(const[x,y]of[[-.6,.36],[-.2,.5],[.2,.34],[.62,.5]])K.kr(x,y,2.34,.05,.05,'#ffe07a','z',0);for(const[x,q]of[[-.5,2.6],[0,2.8],[.5,2.6]])K.kr(x,.69,q,.05,.05,'#ffe07a','y',0);for(const x of[-.82,.82])K.box(x-.05,0,2.3,x+.05,.2,2.4,'#8a5a3c');
 // světýlka nad čelem
 const n=11,sv=[];for(let i=0;i<n;i++)sv.push([-.86+1.72*i/(n-1),1.6-Math.sin(i/(n-1)*Math.PI*3)**2*.09,3.84]);K.l(sv,O,.8);K.raw('<g class="svetylka">');sv.forEach((q,i)=>K.kr(...q,.045,.045,['#ffe07a','#ffb0c2','#bfe8a5'][i%3],'z',.6));K.raw('</g>');
 // police ze světlého dřeva: dvě bedýnky nad sebou a knížky i nahoře, na stojato i na ležato
 const p1=R-.07,p0=p1-Math.min(1.7,R-.7),PA=.45,y0=1.68,DR='#ecc48c',CB=['#2f9c95','#33302f','#e8899f','#e0703f','#5b9aa0','#f2c53d','#c9b48a','#d9473d','#fffaf0','#4a3a78','#24506e','#b8a98c','#7a2f3a','#f7efd8','#3f6fa8','#8a5a44'];let sem=5;const nah=()=>{sem=(sem*73+41)%997;return sem/997};
 const rada=(y,x0,x1,max)=>{let x=x0;const Z=3.8;while(x<x1-.04){const u=nah();if(u<.16&&x<x1-.3){let yy=y;const w=.22+nah()*.06,k=3+Math.floor(nah()*3);for(let q=0;q<k&&yy-y<max-.06;q++){const h=.035+nah()*.025,o=nah()*.03;K.q([[x+o,yy,Z],[x+w-.02+o,yy,Z],[x+w-.02+o,yy+h,Z],[x+o,yy+h,Z]],CB[Math.floor(nah()*16)],.6);yy+=h}x+=w+.02}else{const w=.032+nah()*.036,v=max*(.62+nah()*.26),c=CB[Math.floor(nah()*16)],s=u>.93&&x<x1-.16?.07:0;K.q([[x+s,y,Z],[x+s+w,y,Z],[x+w,y+v,Z],[x,y+v,Z]],c,.6);if(nah()<.45&&!s)K.l([[x+w/2,y+v*.3,Z],[x+w/2,y+v*.72,Z]],c==='#fffaf0'||c==='#f7efd8'||c==='#f2c53d'?'#4a2a2299':'#ffffffaa',.7);x+=w+s+.004}}};
 const lez=(y,a,b)=>{for(let x=a;x<b-.2;x+=.3+nah()*.12){let yy=y;for(let q=0;q<1+Math.floor(nah()*2);q++){const w=.2+nah()*.08;K.q([[x,yy,3.79],[x+w,yy,3.79],[x+w,yy+.035,3.79],[x,yy+.035,3.79]],CB[Math.floor(nah()*16)],.6);yy+=.035}}};
 for(let r=0;r<2;r++){const y=y0+r*PA,a=p0+(r?.1:0);K.q([[a,y,ZB-.01],[p1,y,ZB-.01],[p1,y+PA,ZB-.01],[a,y+PA,ZB-.01]],'#b98650');K.box(a-.04,y-.04,3.7,p1+.03,y,ZB,DR);rada(y,a+.03,p1-(r?.03:.27),.37);lez(y+.335,a+.12,p1-.3);if(!r)K.sp(FIG,p1-.14,y,3.76,.34);K.box(a-.04,y-.04,3.7,a,y+PA,ZB,DR);K.box(p1,y-.04,3.7,p1+.035,y+PA,ZB,DR)}
 {const y=y0+2*PA,U=D.poklady||[],q=U.length*.24;K.box(p0+.06,y-.04,3.7,p1+.035,y,ZB,DR);rada(y,p0+.14,p1-q-.02,.33);U.forEach((x,i)=>K.sp(x,p1-q+.12+i*.24,y,3.78,.25))}
 K.hit(p0,y0,p1,y0+PA*3,3.68,'poklady');
 // bílá skříň podle té opravdové: zrcadlo, dvoje dveře s kazetami, černé knoflíky, nahoře klobouk
 const X=L+.55,V=2.78,B='#fbf8ee',F=(z0,z1,y0,y1,c,w=1,x='data-a="skrin"')=>K.q([[X+.006,y0,z0],[X+.006,y1,z0],[X+.006,y1,z1],[X+.006,y0,z1]],c,w,x);K.box(L,0,1.2,X,V,3.5,'#ece7da',{bok:B,a:'data-a="skrin"'});
 F(1.24,1.98,.06,V-.03,'#d6e6ef');K.q([[X+.008,.9,1.4],[X+.008,2.3,1.62],[X+.008,2.3,1.74],[X+.008,.9,1.52]],'#ffffffbb',0).q([[X+.008,.8,1.6],[X+.008,1.9,1.77],[X+.008,1.9,1.82],[X+.008,.8,1.65]],'#ffffffbb',0);
 for(const[a,b]of[[2.0,2.74],[2.76,3.48]]){F(a,b,.06,V-.03,B);for(let k=0;k<5;k++){const y=.17+k*.52;F(a+.12,b-.12,y,y+.42,'#fffdf6',.55)}}for(const z of[2.67,2.83])K.kr(X+.02,1.22,z,.035,.04,'#33302f','x',.5);
 K.sp(`<path d="M8 84Q50 100 92 84Q94 76 84 76H16Q6 76 8 84Z" fill="#3a3738" ${o}/><path d="M20 78Q14 30 50 30Q86 30 80 78Q50 88 20 78Z" fill="#4a4648" ${o}/><path d="M20 66Q50 76 80 66" fill="none" stroke="#1f1d1e" stroke-width="8"/>`,L+.3,V,2.2,.42);
 K.hit(-.88,.1,.88,1.5,2.35,'postel');K.hit(.95,.0,R,1.2,3.4,'lampa');
 // malířský stojan s plátnem (poslední obraz z malování)
 const ob=s.obrazy?.length?s.obrazy[s.obrazy.length-1]:'',dr=(d,w=6)=>`<path d="${d}" fill="none" stroke="${O}" stroke-width="${w+4}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#cf8f52" stroke-width="${w}" stroke-linecap="round"/>`;
 const uz=K.rw<4,sx=uz?R-.27:R-.36,sz=uz?2.78:2.4,vs=uz?1.42:1.72;K.kr(sx,.012,sz+.02,.34,.16,'#4a2a2226','y',0);K.sp(`${dr('M50 20L74 88',4)}${dr('M50 3V80',6)}${dr('M44 14L20 94')}${dr('M56 14L80 94')}${dr('M30 78H70',4)}<rect x="17" y="18" width="66" height="48.4" fill="#fffdf6" stroke="${O}" stroke-width="3"/>${ob?`<image href="${ob}" x="18.5" y="19.5" width="63" height="45.4" preserveAspectRatio="none"/>`:'<path d="M50 56Q30 42 36 32Q43 26 50 35Q57 26 64 32Q70 42 50 56Z" fill="#f2a3b3" stroke="#b5566a" stroke-width="1.6"/><path d="M26 28L29 34L35 35L30 39L31 45M70 48L75 52M68 27Q74 25 76 31" fill="none" stroke="#e0a030" stroke-width="1.8" stroke-linecap="round"/>'}<path d="M13 67H87V73H13Z" fill="#cf8f52" stroke="${O}" stroke-width="3" stroke-linejoin="round"/><path d="M44 12H56V19H44Z" fill="#cf8f52" stroke="${O}" stroke-width="3" stroke-linejoin="round"/>`,sx,0,sz,vs);
 K.hit(sx-vs*.36,.05,sx+vs*.36,vs,sz,'malovat')}
const FIG=`<path d="M34 92V80H45V92M55 92V80H66V92" fill="#5b7ba6" ${o}/><rect x="28" y="54" width="44" height="28" rx="7" fill="#7cc3e0" ${o}/><path d="M28 62L14 74M72 62L88 50" stroke="${O}" stroke-width="13" stroke-linecap="round"/><path d="M28 62L14 74M72 62L88 50" stroke="#7cc3e0" stroke-width="4" stroke-linecap="round"/><rect x="20" y="16" width="60" height="40" rx="13" fill="#fffaf0" ${o}/><rect x="29" y="25" width="42" height="21" rx="8" fill="#3f4c70"/><circle cx="41" cy="35" r="4.5" fill="#8ff0d0"/><circle cx="59" cy="35" r="4.5" fill="#8ff0d0"/><path d="M50 16V7" ${o}/><circle cx="50" cy="6" r="5" fill="#e2483d" ${o}/><path d="M50 74L43 67Q43 61 50 65Q57 61 57 67Z" fill="#e2483d"/>`;
function perina(K){return K.q([[-.9,.8,3.14],[.9,.8,3.14],[.93,.72,2.3],[-.93,.72,2.3]],'#8f9ee0').q([[-.93,.16,2.29],[.93,.16,2.29],[.93,.72,2.29],[-.93,.72,2.29]],'#7f8fd6').q([[-.91,.8,3.14],[-.45,.9,3.18],[0,.86,3.2],[.45,.9,3.18],[.91,.8,3.14],[.92,.77,2.86],[0,.8,2.84],[-.92,.77,2.86]],'#fffaf0').raw([[-.6,.36],[-.2,.52],[.2,.32],[.62,.5]].map(([x,y])=>{const[a,b]=K.P(x,y,2.28);return`<circle cx="${a}" cy="${b}" r="${K.S(2.28)*.05}" fill="#ffe07a"/>`}).join('')).raw([[-.5,2.55],[0,2.6],[.5,2.55]].map(([x,z])=>{const[a,b]=K.P(x,.76,z);return`<ellipse cx="${a}" cy="${b}" rx="${K.S(z)*.05}" ry="${K.S(z)*.025}" fill="#ffe07a"/>`}).join('')).svg}
// ---------- herna ----------
const pix=(m,b,v=10,x0=0,y0=0)=>m.map((r,y)=>[...r].map((k,x)=>b[k]?`<rect x="${x0+x*v}" y="${y0+y*v}" width="${v+.4}" height="${v+.4}" fill="${b[k]}"/>`:'').join('')).join('');
const SRD=['.##..##.','#oo##aa#','#oaaaaa#','#aaaaaa#','.#aaaa#.','..#aa#..','...##...'],HVE=['....#....','...#a#...','...#a#...','####a####','#aaaaaaa#','.#aaaaa#.','..#aaa#..','.#aa#aa#.','.##...##.'],PES=['.##......','#aa######','#aaaaaaab','#a#aa#aab','.#aaaaa##','.#aaaaaa#','.#rrrrr#.','.#aaaa#..','.##..##..'],RAK=['...##...','..#aa#..','..#bb#..','..#aa#..','.##aa##.','#r#aa#r#','#r####r#','..#oo#..','...yy...'];
const plak=(bg,t1,t2,ob)=>`data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" width="240" height="330" viewBox="0 0 240 330"><rect width="240" height="330" fill="${bg}"/>${[...Array(24)].map((_,i)=>`<rect x="${(i*67)%236}" y="${(i*101)%326}" width="4" height="4" fill="#fff" opacity=".55"/>`).join('')}${ob}<g font-family="'Baloo 2',ui-rounded,sans-serif" font-weight="800" text-anchor="middle" fill="#fff" stroke="${O}" stroke-width="8" paint-order="stroke" stroke-linejoin="round"><text x="120" y="258" font-size="${Math.min(44,340/t1.length)}">${t1}</text><text x="120" y="302" font-size="28" fill="#ffe07a">${t2}</text></g></svg>`)}`;
self.HernaPlakaty=[plak('#5a3d9e','LEVEL UP','+1 život',pix(SRD,{'#':'#2c1b4a',a:'#ee4d6a',o:'#ffb0c2'},22,32,42)),plak('#1f6f78','SUPER QUIDO','hop a skok',pix(PES,{'#':'#143c42',a:'#fffdf7',b:'#33302f',r:'#e2483d'},21,26,34)),plak('#c2476a','HIGH SCORE','999 999',pix(HVE,{'#':'#5a1830',a:'#ffd766'},20,30,30)),plak('#2b3a7a','PLAYER 1','start!',pix(RAK,{'#':'#131a3d',a:'#fffaf0',b:'#7cc3e0',r:'#e2483d',o:'#f5b92e',y:'#ffe07a'},21,36,28))];
function herna(K,s){const{L,R}=K,n=K.zN;
 // LED pásek
 const led=[[L,VYS-.1,n],[L,VYS-.1,ZB],[R,VYS-.1,ZB],[R,VYS-.1,n]];K.raw('<g class="led">').l(led,'#b46bff',5).l(led,'#ffd9ff',1.6).raw('</g>');
 // hvězdicový koberec
 K.kr(0,.01,2.1,1.2,.72,'#5a3d9e','y').kr(0,.012,2.1,1.0,.59,'#7a5bc4','y',.6);for(let i=0;i<9;i++){const a=i*.7;K.kr(Math.cos(a)*.78,.014,2.1+Math.sin(a)*.44,.045,.03,['#ffe07a','#8fd3c8','#ffb0c2'][i%3],'y',0)}
 // stolek s televizí vzadu vlevo
 const t0=L+.12,t1=Math.min(-.12,t0+1.3),tm=(t0+t1)/2;K.box(t0,0,3.45,t1,.5,ZB,'#c67a45');K.l([[tm,.05,3.45],[tm,.46,3.45]]);K.sp(VEC.konzole,tm-.25,.5,3.62,.4);K.box(t0+.05,.72,3.82,t1-.05,1.62,3.9,'#33363d');K.q([[t0+.12,.79,3.81],[t1-.12,.79,3.81],[t1-.12,1.55,3.81],[t0+.12,1.55,3.81]],'#4fb0e8',.7).q([[t0+.12,.79,3.8],[t1-.12,.79,3.8],[t1-.12,.98,3.8],[t0+.12,.98,3.8]],'#7fb548',.5).q([[tm+.12,.98,3.8],[tm+.3,.98,3.8],[tm+.3,1.18,3.8],[tm+.12,1.18,3.8]],'#d98a5a',.6).kr(tm-.2,1.06,3.79,.08,.08,'#fffdf7','z',.6).kr(t1-.28,1.4,3.79,.06,.06,'#ffe07a','z',0);K.box(tm-.08,.5,3.8,tm+.08,.72,3.9,'#33363d');
 // neon
 const[a,b]=K.P(tm,2.35,ZB),q=K.S(ZB);K.raw(`<g class="led"><text x="${a}" y="${b}" font-size="${q*.42}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" fill="none" stroke="#ff5fa8" stroke-width="${q*.09}" opacity=".45">PLAY</text><text x="${a}" y="${b}" font-size="${q*.42}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" fill="#fff" stroke="#ff8cc4" stroke-width="${q*.025}">PLAY</text></g>`);
 // automat
 const x0=Math.max(.42,R-1.25),x1=x0+.86,z=3.15,A='data-a="hry"',mx=(x0+x1)/2;K.box(x0,0,z+.1,x1,2.3,ZB,'#5a3d9e',{a:A,bok:'#ee7f9a'});K.q([[x0,1.15,z+.1],[x1,1.15,z+.1],[x1,1.95,z+.26],[x0,1.95,z+.26]],'#2c1b4a',1,A);K.q([[x0+.1,1.2,z+.1],[x1-.1,1.2,z+.1],[x1-.1,1.88,z+.24],[x0+.1,1.88,z+.24]],'#1f2a5c',.8,A);
 {const[a,b]=K.P(mx,1.54,z+.15),v=K.S(z+.15)*.062;K.raw(`<g class="blik" transform="translate(${a-4*v} ${b-3.6*v}) scale(${v/10})" ${A}>${pix(SRD,{'#':'#ffb0c2',a:'#ee4d6a',o:'#fff'})}</g>`)}
 K.box(x0-.02,1.98,z,x1+.02,2.32,ZB,'#f5b92e',{a:A});{const[a,b]=K.P(mx,2.09,z-.01);K.raw(`<text x="${a}" y="${b}" font-size="${K.S(z)*.19}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" fill="#fff" stroke="${O}" stroke-width="${K.lw*1.6}" paint-order="stroke">ARKÁDA</text>`)}
 K.box(x0-.03,.86,z-.2,x1+.03,1.02,z+.12,'#46a69d',{a:A});K.l([[x0+.22,1.02,z-.05],[x0+.22,1.2,z-.05]],O,2.6).kr(x0+.22,1.23,z-.05,.055,.055,'#e2483d');for(const[q,c]of[[.46,'#ffe07a'],[.6,'#8ccb4c'],[.74,'#7cc3e0']])K.kr(x0+q,1.025,z-.05,.05,.045,c,'y',.7);
 K.q([[mx-.17,.3,z+.09],[mx+.17,.3,z+.09],[mx+.17,.66,z+.09],[mx-.17,.66,z+.09]],'#33363d',.9,A);for(const q of[-.08,.08])K.l([[mx+q,.48,z+.08],[mx+q,.58,z+.08]],'#ffe07a',1.8);
 // police s vázami na levé stěně a sedací vak
 const V=s.vazy||[];if(V.length){K.box(L,1.42,2.3,L+.26,1.47,3.3,'#c67a45');V.forEach((v,i)=>K.sp(vaza(v),L+.14,1.47,3.1-i*.32,.4))}
 {const a=L+.42,z=2.35;K.kr(a,.03,z,.52,.3,'#4a2a2233','y',0);const[x,y]=K.P(a,0,z),q=K.S(z);K.raw(`<path d="M${x-q*.5} ${y-q*.06}Q${x-q*.56} ${y-q*.42} ${x-q*.16} ${y-q*.66}Q${x+q*.06} ${y-q*.74} ${x+q*.2} ${y-q*.5}Q${x+q*.58} ${y-q*.36} ${x+q*.48} ${y-q*.04}Q${x} ${y+q*.16} ${x-q*.5} ${y-q*.06}Z" fill="#46a69d" stroke="${O}" stroke-width="${K.lw}"/><path d="M${x-q*.1} ${y-q*.5}Q${x+q*.02} ${y-q*.3} ${x+q*.24} ${y-q*.34}" fill="none" stroke="#2f7f78" stroke-width="${K.lw}"/>`)}
 K.box(R-.5,0,2.2,R-.08,.4,2.6,'#e8a24a');K.sp(Kresba('mic').replace(/^<svg[^>]*>|<\/svg>$/g,''),R-.3,.36,2.4,.42);K.hit(R-.55,0,R,.8,2.2,'mic');K.hit(t0,0,t1,1.62,3.45,'hry')}
// ---------- ošetřovna ----------
function lekarna(K){const{L,R}=K,n=K.zN;for(const a of[[[L,1.1,n],[L,1.1,ZB],[R,1.1,ZB],[R,1.1,n]]])K.l(a,O,3.6).l(a,'#fffaf0',1.8);
 const c=L+.62;K.box(c-.45,1.75,3.72,c+.45,2.7,ZB,'#fffaf0');K.q([[-.07,.2],[.07,.2],[.07,.07],[.2,.07],[.2,-.07],[.07,-.07],[.07,-.2],[-.07,-.2],[-.07,-.07],[-.2,-.07],[-.2,.07],[-.07,.07]].map(([a,b])=>[c+a,2.22+b,3.71]),'#e2483d',.8).l([[c+.36,2.1,3.71],[c+.36,2.3,3.71]],O,2);
 K.box(L+.05,0,3.42,L+1.2,.84,ZB,'#8fd3c8');K.l([[L+.62,.04,3.42],[L+.62,.84,3.42]]);for(const q of[-.07,.07])K.l([[L+.62+q,.5,3.41],[L+.62+q,.66,3.41]],O,1.8);K.box(L+.02,.84,3.38,L+1.24,.91,ZB,'#fffaf0');K.sp(VEC.lahve,L+.32,.91,3.7,.36).sp(Kresba('sirup').replace(/^<svg[^>]*>|<\/svg>$/g,''),L+.82,.91,3.7,.36);
 // tabulka na zrak
 const e=.72;K.q([[e-.32,1.7,ZB-.02],[e+.32,1.7,ZB-.02],[e+.32,2.72,ZB-.02],[e-.32,2.72,ZB-.02]],'#fffaf0');['E','F P','T O Z','L P E D'].forEach((t,i)=>{const[a,b]=K.P(e,2.44-i*.21,ZB-.02);K.raw(`<text x="${a}" y="${b}" font-size="${K.S(ZB)*(.28-i*.055)}" text-anchor="middle" font-family="'Baloo 2',sans-serif" font-weight="800" fill="${O}">${t}</text>`)});
 // lehátko vpravo
 K.box(R-.78,0,2.7,R-.06,.5,3.8,'#c9d3d8');K.box(R-.84,.5,2.6,R,.7,3.88,'#7fb7d9');K.box(R-.8,.7,3.4,R-.04,.84,3.84,'#fffaf0');K.kr(0,.01,2.0,1.0,.52,'#fffaf0','y').kr(0,.012,2.0,.82,.41,'#e2f3ec','y',.5);K.sp(VEC.kytka,L+.28,0,2.7,.8);K.hit(c-.45,1.75,c+.45,2.7,3.7,'leky');K.hit(L+.02,0,L+1.24,1.25,3.38,'leky');K.hit(R-.84,0,R,.9,2.6,'teplomer')}
// ---------- skládání ----------
const PO={kuchyn:['#d3a36f','prkna','#fff1e2',kuchyn],koupelna:['#8cc3d3','dlazba','#f2fbfd',koupelna],loznice:['#c98f5f','prkna','#f1eafb',loznice],herna:['#7a5bb0','prkna','#3b2c63',herna],lekarna:['#a9d6c6','dlazba','#f2fbf7',lekarna]};
const $=i=>document.getElementById(i);let ted=null,K0=null;
function steny(K){const n=K.zN+.02,x=(w,v,r,c)=>`<div class="stena ${c}" style="width:${Math.round(w*100)}px;height:${v*100}px;transform:${mat(Math.round(w*100),v*100,r.map(q=>K.P(...q)))}"></div>`,{L,R}=K,T=VYS;return x(K.rw,T,[[L,T,ZB],[R,T,ZB],[R,0,ZB],[L,0,ZB]],'s-z')+x(ZB-n,T,[[L,T,n],[L,T,ZB],[L,0,ZB],[L,0,n]],'s-l')+x(ZB-n,T,[[R,T,ZB],[R,T,n],[R,0,n],[R,0,ZB]],'s-p')}
const obrazy=(K,Q,nad)=>Q.map((q,i)=>{if((q.kde==='skrin')!==!!nad)return'';const w=300,h=Math.round(300*q.v/q.w);const B=rohy(K,q).map(z=>K.P(...z)),B2=q.w<.4?rohy(K,{...q,w:q.w*2,v:q.v*1.8}).map(z=>K.P(...z)):B;return`<div class="plakat ${q.ram||''}" style="width:${w}px;height:${h}px;transform:${mat(w,h,B)}"><img alt="${q.popis}" src="${q.src}"></div><svg width="${K.W}" height="${K.H}"><path data-p="${i}" fill="#0000" d="M${B2.map(z=>z.join(' ')).join('L')}Z"/></svg>`}).join('');
self.Scena={ma:m=>!!PO[m],get K(){return K0},get obrazy(){return ted?.Q||[]},
 kresli(m,s,D={}){const e=$('scena'),p=PO[m];e.hidden=!p;$('byt').classList.toggle('s3',!!p);if(!p){ted=null;K0=null;e.innerHTML='';return}const W=e.clientWidth||innerWidth,H=e.clientHeight||innerHeight,K=K0=kamera(W,H),Q=D.obrazy||[];ted={m,s,D,Q};const Z=kamera(W,H);strop(Z,p[2]);podlaha(Z,p[0],p[1]);const X=K;hrany(X);p[3](X,s,D);
  // plakáty až za nábytkem nesmí překrýt skříňky, proto jdou mezi stěny a nábytek
  e.innerHTML=Z.svg+steny(K)+obrazy(K,Q)+X.svg+obrazy(K,Q,1)},
 znovu(){if(ted)this.kresli(ted.m,ted.s,ted.D)},
 sklo(){const K=kamera($('scena').clientWidth,$('scena').clientHeight),{R}=K,s0=R-1.12,z0=2.95;return K.q([[s0,.12,z0],[R,.12,z0],[R,2.55,z0],[s0,2.55,z0]],'#cfeefb55').l([[s0+.62,.12,z0],[s0+.62,2.55,z0]],O,.8).l([[s0+.14,1.5,z0],[s0+.4,2.2,z0]],'#ffffffcc',2.4).box(s0,0,z0,R,.12,z0+.02,'#fffaf0').svg},
 perina(){return perina(kamera($('scena').clientWidth,$('scena').clientHeight))},
 // kuchyň zblízka jako pozadí vaření; y = kde na obrazovce začíná deska
 vareni(e,y){const W=e.clientWidth,H=e.clientHeight,sB=mez(W*.16,56,95),dz=1.75,s=4*sB/(3.36-dz),V=y-(OKO-.97)*s,K=kamera(W,H,{sB,dz,V}),Z=kamera(W,H,{sB,dz,V});strop(Z,'#fff1e2');hrany(K);kuchyn(K);e.innerHTML=Z.svg+steny(K)+K.svg}};
let c;addEventListener('resize',()=>{clearTimeout(c);c=setTimeout(()=>{Scena.znovu();self.Pece?.velikostOkna()},120)});
}
