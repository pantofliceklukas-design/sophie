{
const $=i=>document.getElementById(i),KLIC='sophie-junior',mez=(v,a,b)=>Math.max(a,Math.min(b,v));
// ---------- data ----------
const JIDLA=[['jablko','Jablko',4,12],['cukrovi','Cukroví',5,9],['kafe','Káva',8,3],['matcha','Matcha latte',9,5],['bubbletea','Bubble tea',10,9],['onigirik','Onigiri',9,18],['dango','Dango',8,12],['mochi','Mochi',9,12],['zavitek','Jarní závitky',11,22],['taiyaki','Taiyaki',11,18],['zmrzlina','Zmrzlina',10,14],['hranolky','Hranolky',9,20],['palacinka','Palačinka',12,26],['sushi','Sushi',15,26],['pizza','Pizza',16,34],['knedlik','Knedlík',16,36],['dort','Dort',20,32],['mrkev','Mrkev',3,9],['banan','Banán',4,14],['sendvic','Sendvič',9,26],['jogurt','Jogurt',6,15],['tycinka','Müsli tyčinka',5,13],['cokolada','Čokoláda',6,11],['chipsy','Chipsy',7,14],['popcorn','Popcorn',6,12],['susenky','Sušenky',5,11]];
{const o='stroke="#4a2a22" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"';Kresba.pridej({
 banan:`<path d="M20 14Q30 8 34 18Q36 58 82 66Q92 70 86 80Q54 100 28 72Q12 50 20 14Z" fill="#ffd84d" ${o}/><path d="M28 30Q34 66 74 76" fill="none" stroke="#e0a92a" stroke-width="5" stroke-linecap="round"/><path d="M20 14L22 6" ${o}/>`,
 sendvic:`<path d="M10 66L50 22L90 66Z" fill="#f3d9a8" ${o}/><path d="M8 66Q20 58 30 68Q42 58 52 68Q64 58 74 68Q84 58 92 66L90 76H10Z" fill="#8cc152" ${o}/><path d="M12 74H88V82H12Z" fill="#e2705f" ${o}/><path d="M10 82H90V92H10Z" fill="#f3d9a8" ${o}/>`,
 jogurt:`<path d="M22 30H78L70 92H30Z" fill="#fffaf0" ${o}/><path d="M16 22H84V32H16Z" fill="#ee9db0" ${o}/><path d="M50 78Q32 66 34 54Q42 46 50 54Q58 46 66 54Q68 66 50 78Z" fill="#e2483d"/><path d="M50 54Q44 46 50 40" ${o} fill="none"/>`,
 tycinka:`<path d="M12 62L62 12L88 38L38 88Z" fill="#46a69d" ${o}/><path d="M50 24L76 50" stroke="#fffaf0" stroke-width="7"/><path d="M62 12L70 4L96 30L88 38Z" fill="#c98f45" ${o}/><circle cx="78" cy="18" r="3" fill="#4a2a22"/><circle cx="86" cy="26" r="3" fill="#4a2a22"/>`,
 cokolada:`<path d="M22 8H78V54H22Z" fill="#7a4a2f" ${o}/><path d="M50 8V50M22 30H78" stroke="#4a2a22" stroke-width="5"/><path d="M18 46L30 54L42 46L54 54L66 46L82 54V94H18Z" fill="#d9434e" ${o}/><path d="M30 74H70" stroke="#ffe07a" stroke-width="8" stroke-linecap="round"/>`,
 chipsy:`<path d="M20 10H80L76 90H24Z" fill="#f5b92e" ${o}/><path d="M20 20H80M24 82H76" stroke="#e2743d" stroke-width="6"/><ellipse cx="50" cy="50" rx="20" ry="14" fill="#ffe9a0" ${o} transform="rotate(-18 50 50)"/><circle cx="44" cy="50" r="2.6" fill="#e2743d"/><circle cx="56" cy="46" r="2.6" fill="#e2743d"/>`,
 popcorn:`<g fill="#fff6d8" ${o}><circle cx="30" cy="30" r="14"/><circle cx="52" cy="20" r="14"/><circle cx="72" cy="32" r="14"/><circle cx="50" cy="38" r="14"/></g><path d="M18 40H82L74 94H26Z" fill="#fffaf0" ${o}/><path d="M36 42L40 92M64 42L60 92" stroke="#e2483d" stroke-width="10"/><path d="M18 40H82L74 94H26Z" fill="none" ${o}/>`,
 susenky:`<circle cx="60" cy="58" r="32" fill="#c98f45" ${o}/><circle cx="38" cy="40" r="30" fill="#e0ad62" ${o}/><g fill="#5f3b2b"><circle cx="28" cy="32" r="5"/><circle cx="46" cy="30" r="5"/><circle cx="36" cy="50" r="5"/><circle cx="54" cy="46" r="4"/><circle cx="72" cy="70" r="5"/></g>`})}
Kresba.pridej({onigirik:KresbaJidla(['ryze','nori','losos'],'onigiri').replace(/^<svg[^>]*>|<\/svg>$/g,'')});
const SLADKE=['cokolada','susenky','zmrzlina','dort','cukrovi','palacinka','mochi','dango','taiyaki','bubbletea'],POVZB={kafe:18,matcha:14,bubbletea:8};
const barvy=['#3f4c70','#5b7ba6','#7cc3e0','#4aa9a0','#7fa653','#e6b04a','#e2743d','#d9625a','#ee9db0','#b99bd3','#8a5a44','#c9a27a','#f0dfbd','#fff6e6','#9aa3ab','#33302f'];
const MODA={
 top:['Nahoře','top',['barva'],[['tricko','Tričko',0],['tilko','Tílko',25],['pruhovane','Pruhované tričko',35],['svetr','Rolák',45],['kosile','Košile',55],['kardigan','Kardigan',65],['mikina','Mikina',70],['vansvetr','Vánoční svetr',80],['zastera','Zástěra do ateliéru',60]]],
 saty:['Šaty','top',['barva','kalhoty'],[['saty','Šaty s límečkem',70],['letnisaty','Letní kytičkované',90],['malecerne','Koktejlky',110],['plesove','Plesové šaty',220],['kimono','Kimono',180],['hanbok','Hanbok',180],['aodai','Áo dài',180]]],
 spodek:['Dole','spodek',['kalhoty'],[['kalhoty','Kalhoty',0],['dziny','Džíny',40],['siroke','Široké džíny',60],['kratasy','Kraťasy',35],['leginy','Legíny',30],['sukplis','Skládaná sukně',55],['sukdzin','Džínová sukně',55],['sukdlouha','Dlouhá sukně',65],['suktyl','Tylová sukně',90]]],
 bunda:['Bundy','bunda',['bundab'],[['nic','Bez bundy',0],['mikinab','Mikina na zip',60],['dzinova','Džínová bunda',90],['plastenka','Pláštěnka',80],['kozena','Koženka',130],['pufovka','Péřovka',120],['kabat','Kabát',150]]],
 boty:['Boty','boty',['botyb'],[['nic','Bosá',0],['backory','Zajíčkové bačkory',30],['sandaly','Sandály',35],['baleriny','Baleríny',45],['tenisky','Tenisky',50],['kotnickove','Kotníčkové tenisky',65],['lodicky','Lodičky',75],['kozacky','Kozačky',110],['martensky','Boty na šněrování',120]]],
 sala:['Šály','sala',['salab'],[['nic','Bez šály',0],['satek','Šátek',30],['motylek','Mašle',30],['sala','Dlouhá šála',45],['kruhova','Kruhová šála',50]]],
 hlava:['Na hlavu','hlava',[],[['nic','Nic',0],['vanocni','Vánoční čepice',0],['celenka','Čelenka s mašlí',35],['kulich','Kulich',45],['ksiltovka','Kšiltovka',45],['kvety','Věneček',60],['slamak','Slamák',65],['baret','Baret',70],['kocici','Kočičí ouška',80],['klobouk','Klobouk',90],['non','Nón lá',90],['koruna','Koruna',600]]],
 bryle:['Brýle','bryle',[],[['nic','Bez brýlí',0],['kulate','Kulaté',40],['hranate','Hranaté',45],['kocicib','Kočičí',60],['retro','Žluté retro',70],['slunecni','Sluneční',75],['srdickove','Srdíčkové',85]]],
 sperky:['Šperky','nahrd',['nausnice','sponka'],[['nic','Bez řetízku',0],['hvezdy','Hvězdička',40],['srdce','Srdíčko',50],['perly','Perly',90]]]};
const BARVY_N={barva:'Barva',kalhoty:'Druhá barva',bundab:'Barva',botyb:'Barva',salab:'Barva',nausnice:'Náušnice',sponka:'Sponka'};
const HRY=[
 ['nebe','Skákání do nebe','nebe','m',[150,400,800],'Táhni prstem do stran. Skákej z plošinky na plošinku, sbírej mince a ber si rakety. Před mraky s bleskem uhni.'],
 ['sushi','Sushi mix','sushi','b.',[1500,3500,6500],'Prohoď dvě sousední jídla, ať jsou tři stejná v řadě. Plň objednávky, přidávají čas. Čtyři v řadě vytvoří bombu, pět duhu.'],
 ['stehovani','Stěhování do Ústí','stehovani','b.',[300,900,2000],'Přetahuj krabice do dodávky. Plná řada nebo sloupec zmizí, trezor až napodruhé. Končí, když se nic nevejde.'],
 ['bubliny','Bubliny','bubliny','b.',[600,1800,4000],'Zamiř a vystřel bublinu. Tři stejné prasknou a co visí pod nimi, spadne taky. Šedé kameny jdou jen shodit.'],
 ['krajeni','Kuchařský nindža','krajeni','b.',[40,100,200],'Krájej jídlo tahem prstu. Víc kusů jedním tahem je kombo. Kaktusů se nedotýkej!'],
 ['quido','Quido na procházce','pes','b.',[600,2000,5000],'Šipkami běhej, pravým tlačítkem skákej, delší stisk je vyšší skok. Kočky a holuby zašlápni, ježkům se vyhni. Do kostek narážej hlavou. Na konci čeká Sophie.'],
 ['ovoce','Ovocná mísa','ovoce','b.',[400,1200,2500],'Pouštěj ovoce do mísy. Dvě stejná se spojí ve větší. Dokážeš vyrobit meloun? Nesmí přetéct.'],
 ['retez','Ovocný řetěz','retez','b.',[800,2500,6000],'Spoj prstem tři a víc stejných, i šikmo. Šest a víc vyrobí bombu. Splň cíl, než dojdou tahy.'],
 ['jidlo','Chytání jídla','pizza','b.',[40,120,260],'Táhni prstem a chytej jídlo. Řada bez chyby zvyšuje násobič. Kaktusy a ponožky nejez.'],
 ['kruh','Hrnčířský kruh','kruh','b.',[150,300,430],'Tvaruj točící se hlínu prstem podle čárkované předlohy. Na první vázu potřebuješ 65 %, na každou další víc.'],
 ['hlavy','Zpívající hlavy','hlavy','kol',[6,11,17],'Poslouchej, v jakém pořadí hlavy zpívají, a zopakuj to.'],
 ['kelimky','Kelímky','kelimky','kol',[7,14,22],'Sleduj, pod kterým kelímkem je Sophie, a po zamíchání na něj klepni.'],
 ['lekniny','Přes lekníny','lekniny','sk.',[60,130,240],'Levá půlka skočí o jeden leknín, pravá o dva. Nespadni do vody a nezdržuj se.'],
 ['propoj','Propojování','propoj','kol',[4,9,15],'Spoj stejné barvy čárou, čáry se nesmí křížit a pole musí být celé plné.'],
 ['pexeso','Pexeso','pexeso','b.',[500,1500,3500],'Zapamatuj si karty a hledej dvojice. Od druhého kola se karty stěhují. Dvojice za sebou dávají víc bodů a času.'],
 ['kose','Košíky','kose','b.',[15,35,60],'Švihni míčem ke koši. Čistý koš je za tři body a prodlouží čas.']];
const MISTA=[['kuchyn','Kuchyň','#ee8877','#a9513f'],['koupelna','Koupelna','#7fcbdc','#3c8aa0'],['loznice','Ložnice','#b8a0e4','#74559f'],['herna','Herna','#f6c454','#c4842c'],['zahrada','Zahrada','#a5dcf2','#8a5f3c'],['lekarna','Ošetřovna','#a9dcc4','#4f9a80']];
const POTREBY=['hlad','cisto','radost','energie','zdravi'],JM={zdravi:'Zdraví',hlad:'Hlad',cisto:'Čistota',radost:'Radost',energie:'Energie'};
let s={mince:60,xp:0,lvl:1,hlad:62,cisto:70,radost:65,energie:80,zdravi:90,spi:false,cas:Date.now(),jidlo:{jablko:2,cukrovi:5,onigirik:1},sur:{},nav:[],moje:[],umi:{},med:{},videl:{},ukoly:null,ma:{},look:{},rek:{},vazy:[],ticho:false,novy:true,vyb:'cukrovi'};
try{Object.assign(s,JSON.parse(localStorage.getItem(KLIC)||'{}'))}catch{}
if(!Object.keys(s.sur).length&&!Object.keys(s.umi).length)s.sur={gyoza:1,teriyaki:1,sezam:2,ryze:2,vejce:2,jarcibulka:2,sojovka:1,nori:1};
const uloz=()=>{s.cas=Date.now();try{localStorage.setItem(KLIC,JSON.stringify(s))}catch{}};
// za minutu: hlad ~4 h, čistota ~7 h, radost ~5 h, energie ~8 h; pod 8 nikdy neklesne
const plyn=min=>{const d=(k,v)=>{s[k]=v>0?Math.min(100,s[k]+v*min):Math.max(Math.min(8,s[k]),s[k]+v*min)};if(s.spi){d('energie',10);d('hlad',-.12);d('cisto',-.05)}else{d('hlad',-.4);d('cisto',-.24);d('radost',-.33);d('energie',-.2)}};
const pryc=Math.max(0,(Date.now()-s.cas)/6e4);plyn(pryc);
// ---------- zvuk ----------
let ac;const ton=(f,d,t='sine',g=.12,k=0,do_=f)=>{const o=ac.createOscillator(),v=ac.createGain(),z=ac.currentTime+k;o.type=t;o.frequency.setValueAtTime(f,z);o.frequency.exponentialRampToValueAtTime(do_,z+d);v.gain.setValueAtTime(g,z);v.gain.exponentialRampToValueAtTime(.001,z+d);o.connect(v).connect(ac.destination);o.start(z);o.stop(z+d)};
const Z={tuk:()=>ton(520,.08,'triangle',.12,0,700),mince:()=>{ton(990,.08,'square',.05);ton(1320,.16,'square',.05,.07)},ham:()=>{ton(240,.07,'square',.07,0,120);ton(200,.07,'square',.07,.1,100)},skok:()=>ton(330,.14,'triangle',.12,0,680),pruzina:()=>ton(260,.4,'triangle',.14,0,1400),au:()=>ton(300,.4,'sawtooth',.09,0,80),spadlo:()=>ton(220,.18,'triangle',.12,0,120),hura:()=>[523,659,784,1047].forEach((f,i)=>ton(f,.18,'triangle',.12,i*.09)),smich:()=>[700,860,700,900].forEach((f,i)=>ton(f,.08,'triangle',.1,i*.09,f*1.2)),voda:()=>ton(1200+Math.random()*900,.05,'sine',.03),plesk:()=>{ton(180,.12,'triangle',.16,0,70);ton(900,.05,'square',.03)},puk:()=>ton(600+Math.random()*300,.09,'sine',.14,0,1200),svih:()=>ton(1400,.09,'sine',.05,0,500),smazi:()=>[0,.06,.12,.18,.24].forEach(k=>ton(2500+Math.random()*1500,.05,'sawtooth',.018,k)),spi:()=>[660,523,392].forEach((f,i)=>ton(f,.35,'sine',.09,i*.2)),ne:()=>{ton(220,.1,'square',.05);ton(180,.14,'square',.05,.1)}};
const zvuk=(n,f)=>{if(s.ticho)return;try{ac??=new(self.AudioContext||self.webkitAudioContext)();if(ac.state==='suspended')ac.resume();n==='ton'?ton(f,.34,'triangle',.2):Z[n]()}catch{}};
// ---------- postava ----------
const so=Sophie($('sophie'),s.look);let misto=0,docas=0,drag=false;
const nalada=()=>{if(performance.now()<docas||drag)return;const v=s.spi?'spi':self.Pece?.nalada()?self.Pece.nalada():s.energie<22?'ospala':s.hlad<28?'hlad':s.cisto<22||s.radost<22?'urazena':'klid';if(so.vyraz!==v)so.mood(v)};
const chvili=(v,ms)=>{so.mood(v);docas=performance.now()+ms};
const pozice=(x,y)=>{const r=$('hra').getBoundingClientRect();const v=parseFloat($('sophie').style.scale)||1;return[r.left+r.width/2+((x-130)/730-.5)*r.width*v,r.bottom-(1-(y-20)/930)*r.height*v]};
const pripis=(k,n)=>{s[k]=mez(s[k]+n,0,100);ukaz()};
const leti=(t,x,y)=>{const e=document.createElement('div');e.className='leti obrys';e.textContent=t;e.style.left=x-20+'px';e.style.top=y+'px';document.body.append(e);setTimeout(()=>e.remove(),1000)};
const hlaska=t=>{document.querySelector('.hlaska')?.remove();const e=document.createElement('div');e.className='hlaska obrys'+(document.querySelector('.okno')?' dole':'');e.textContent=t;document.body.append(e);setTimeout(()=>e.remove(),2200)};
const konfety=()=>{for(let i=0;i<36;i++){const e=document.createElement('i');e.className='konf';e.style.cssText=`left:50%;top:45%;background:${barvy[i%8]};--x:${(Math.random()-.5)*520}px;--y:${-260+Math.random()*560}px`;document.body.append(e);setTimeout(()=>e.remove(),1800)}};
const zkus=n=>{s.xp+=n;const p=30+s.lvl*20;if(s.xp>=p){s.xp-=p;s.lvl++;const m=20+s.lvl*5;s.mince+=m;setTimeout(()=>{const nv=Object.values(SUR).filter(x=>x.l===s.lvl).length;hlaska(`Level ${s.lvl}! +${m} mincí`);if(nv)setTimeout(()=>hlaska(`V obchodě je ${nv} nových surovin`),2300);konfety();zvuk('hura');chvili('smich',1800)},500)}ukaz()};
// ---------- horní lišta ----------
$('mi').innerHTML=Kresba('mince');$('stavy').innerHTML=POTREBY.map(k=>`<div class="stav" id="st-${k}" role="img"><u></u>${Znak(k)}</div>`).join('');
function ukaz(){
 $('mince').textContent=s.mince;$('level').textContent=s.lvl;$('level').style.setProperty('--p',s.xp/(30+s.lvl*20)*100+'%');
 self.Pece?.ukaz();let min=null;for(const k of POTREBY){const e=$('st-'+k),v=s[k];e.firstChild.style.height=v+'%';e.style.setProperty('--b',v>50?'#8ccb4c':v>25?'#f5b92e':'#ea5a4c');e.classList.toggle('malo',v<25);e.setAttribute('aria-label',`${JM[k]} ${Math.round(v)} %`);if(v<28&&(!min||v<s[min]))min=k}
 const bu=self.Pece?.bublina(min)||(min&&[min,Znak(min)]);$('bublina').hidden=!bu||s.spi;if(bu&&$('bublina').dataset.k!==bu[0]){$('bublina').dataset.k=bu[0];$('bublina').innerHTML=bu[1]}
 so.spina(mez((50-s.cisto)/45,0,.6));$('byt').classList.toggle('noc',s.spi);nalada();
}
const zvukIk=()=>$('zvuk').innerHTML=`<svg viewBox="0 0 100 100" stroke="#4a2a22" stroke-width="9" stroke-linejoin="round" stroke-linecap="round"><path d="M10 36H30L54 14V86L30 64H10Z" fill="#fff"/>${s.ticho?'<path d="M68 38L92 62M92 38L68 62"/>':'<path d="M68 34Q80 50 68 66M80 22Q100 50 80 78" fill="none"/>'}</svg>`;
$('zvuk').onclick=()=>{s.ticho=!s.ticho;zvukIk();zvuk('tuk');uloz()};zvukIk();
$('ukoly').innerHTML=Kresba('ukoly')+'<b></b>';$('ukoly').onclick=()=>{zvuk('tuk');ukolnik()};
$('penize').onclick=()=>obchod('jidlo');$('level').onclick=()=>hlaska(`Do dalšího levelu chybí ${30+s.lvl*20-s.xp} bodů`);
// ---------- místnosti ----------
const vazaSvg=v=>{const n=v.r.length,b=v.r.map((r,i)=>[r*.42,96-i/(n-1)*84]);return`<svg viewBox="0 0 100 100"><path d="M${b.map(([r,y])=>`${50-r} ${y}`).join('L')}L${b.slice().reverse().map(([r,y])=>`${50+r} ${y}`).join('L')}Z" fill="${v.b}" stroke="#4a2a22" stroke-width="5" stroke-linejoin="round"/></svg>`};
const DEK={
};
const vec=(id,k,t)=>`<div><button class="vec" id="${id}"><i>${Kresba(k)}</i><b class="obrys">${t}</b></button></div>`;
const zkrat=n=>n.length>15?n.slice(0,14).trim()+'…':n;
const polozka=id=>{if(!id)return;if(id[0]==='#'){const j=s.nav.find(x=>x.id===id);return j&&{id,n:j.n,svg:KresbaJidla(j.ing,j.t),poc:1,hl:j.hl,rad:j.hv*4,en:0,hv:j.hv,var:true}}const j=JIDLA.find(x=>x[0]===id);if(j&&s.jidlo[id]>0)return{id,n:j[1],svg:Kresba(id),poc:s.jidlo[id],hl:j[3],rad:SLADKE.includes(id)?7:1,en:POVZB[id]||0}};
const vsechnoJidlo=()=>[...s.nav.map(j=>polozka(j.id)),...JIDLA.map(j=>polozka(j[0]))].filter(Boolean);
function dok(){
 const m=MISTA[misto][0],O=vec('b-obchod','obchod','Obchod');let h;
 if(m==='kuchyn'){const j=polozka(s.vyb)||vsechnoJidlo()[0];s.vyb=j?.id;
  h=vec('b-varit','varit','Vařit')+`<div id="jidla"><button class="s" id="j-" aria-label="Předchozí jídlo">${$('vlevo').innerHTML}</button>${j?`<button class="vec" id="b-jidlo"><i>${j.svg}</i><b class="obrys">${zkrat(j.n)}${j.poc>1?' ×'+j.poc:''}</b></button>`:`<button class="vec" id="b-kup"><i style="opacity:.35">${Kresba('jablko')}</i><b class="obrys">Prázdno</b></button>`}<button class="s" id="j+" aria-label="Další jídlo">${$('vpravo').innerHTML}</button></div>`+vec('b-lednice','lednicka','Lednička')+O}
 if(m==='koupelna')h=vec('b-mydlo','mydlo','Mýdlo')+vec('b-sprcha','sprcha','Sprcha')+O;
 if(m==='loznice')h=vec('b-skrin','skrin','Skříň')+vec('b-lampa','lampa',s.spi?'Vzbudit':'Lampa')+O;
 if(m==='herna')h=vec('b-mic','mic','Míč')+vec('b-hry','hry','Hry')+O;
 const P=self.Pece?.dok(m,vec,O);if(P)h=P;const pocet=(h.match(/class="vec"/g)||[]).length;
 $('dok').className='sire'+(m==='kuchyn'?' ctyri':m!=='lekarna'&&pocet>3?' n'+pocet:'');$('dok').innerHTML=h;const na=(i,f)=>{const e=$(i);if(e)e.onclick=()=>{zvuk('tuk');f()}};
 na('b-varit',()=>vareni());na('b-obchod',()=>m==='loznice'?skrin('top'):obchod('jidlo'));na('b-lednice',lednice);na('b-kup',()=>obchod('jidlo'));na('b-skrin',()=>skrin('top'));na('b-hry',hry);na('b-lampa',lampa);na('b-mic',mic);
 const pos=d=>{const a=vsechnoJidlo();if(!a.length)return;const i=a.findIndex(j=>j.id===s.vyb);s.vyb=a[(i+d+a.length)%a.length].id;dok()};na('j-',()=>pos(-1));na('j+',()=>pos(1));
 if($('b-jidlo'))tahni($('b-jidlo'),polozka(s.vyb).svg,{pohyb:(x,y)=>{const[a,b]=pozice(494,520);so.kam(x,y);const bl=Math.hypot(x-a,y-b)<130;so.mood(bl?'ji':'klid')},pust:(x,y)=>{const[a,b]=pozice(494,520);if(Math.hypot(x-a,y-b)<130)snez();else zvuk('tuk')},tuk:snez});
 if($('b-mydlo')){tahni($('b-mydlo'),Kresba('mydlo'),{pohyb:mydli,pust(){},tuk:()=>hlaska('Potři ji mýdlem')});tahni($('b-sprcha'),Kresba('sprcha'),{pohyb:sprchuj,pust(){},tuk:()=>hlaska('Podrž sprchu nad ní')})}
 self.Pece?.napoj(m);
}
function mistnost(i,d=1){misto=(i+MISTA.length)%MISTA.length;const m=MISTA[misto];if(s.spi&&m[0]!=='loznice'){s.spi=false;self.Pece?.probuzeni()}
 $('byt').dataset.m=m[0];$('byt').style.setProperty('--zed',self.Pece?.zed(m[0])||m[2]);$('byt').style.setProperty('--zem',m[3]);$('jmeno').textContent=m[1];$('dekor').innerHTML=(DEK[m[0]]?.()||'')+(self.Pece?.deko(m[0])||'');self.Pece?.mistnost(m[0]);$('pena').innerHTML='';
 const h=$('hra');h.classList.remove('prechod');h.style.setProperty('--sm',d*70+'%');void h.offsetWidth;h.classList.add('prechod');docas=0;dok();ukaz()}
$('vlevo').onclick=()=>{zvuk('tuk');mistnost(misto-1,-1)};$('vpravo').onclick=()=>{zvuk('tuk');mistnost(misto+1)};
addEventListener('keydown',e=>{if($('vrstva').firstChild)return;if(e.key==='ArrowLeft')$('vlevo').click();if(e.key==='ArrowRight')$('vpravo').click()});
// ---------- tažení ----------
function tahni(el,obr,f){el.addEventListener('pointerdown',e=>{if(s.spi){hlaska('Pšššt, spí');return}if(s.ven){hlaska('Je na procházce');return}e.preventDefault();const x0=e.clientX,y0=e.clientY;let d=null;
 const mv=e=>{if(!d&&Math.hypot(e.clientX-x0,e.clientY-y0)>9){d=document.createElement('div');d.className='duch';d.innerHTML=obr;document.body.append(d);drag=true;el.style.opacity=.3}
  if(d){d.style.left=e.clientX+'px';d.style.top=e.clientY+'px';f.pohyb(e.clientX,e.clientY)}};
 const up=e=>{removeEventListener('pointermove',mv);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);el.style.opacity='';drag=false;if(d){d.remove();if(e.type==='pointerup')f.pust(e.clientX,e.clientY)}else if(e.type==='pointerup')f.tuk();nalada()};
 addEventListener('pointermove',mv);addEventListener('pointerup',up);addEventListener('pointercancel',up)});
 el.addEventListener('keydown',e=>{if(e.key==='Enter')f.tuk()})}
function snez(){const j=polozka(s.vyb);if(!j||s.ven)return;drag=false;
 if(s.hlad>96&&!j.en){chvili('urazena',1200);hlaska('Už je plná!');zvuk('ne');return}
 if(j.var)s.nav=s.nav.filter(x=>x.id!==j.id);else s.jidlo[j.id]--;udalost('krmeni');chvili('ji',1300);const[x,y]=pozice(494,545);[0,350,700].forEach(t=>setTimeout(()=>{zvuk('ham');for(let i=0;i<5;i++){const e=document.createElement('i');e.className='drob';e.style.left=x+'px';e.style.top=y+'px';document.body.append(e);e.animate([{transform:'none'},{transform:`translate(${(Math.random()-.5)*120}px,${30+Math.random()*70}px)`,opacity:0}],{duration:600,easing:'ease-out'}).onfinish=()=>e.remove()}},t));
 pripis('hlad',j.hl);if(j.en)pripis('energie',j.en);const nud=self.Pece?.snezeno(j);pripis('radost',nud?0:j.rad);leti('+'+j.hl,x+40,y-70);if(j.hv>=5&&!nud&&nud!==0)setTimeout(()=>hlaska('Mňam! To je ono!'),900);
 setTimeout(()=>{chvili('smich',900);zkus(4)},1350);dok();uloz()}
// ---------- koupelna ----------
let posM=0;
function mydli(x,y){const r=$('hra').getBoundingClientRect(),a=(x-r.left)/r.width*100,b=(y-20-r.top)/r.height*100,p=$('pena');so.kam(x,y);if(a<8||a>92||b<4||b>100||performance.now()-posM<45||p.children.length>70)return;posM=performance.now();const e=document.createElement('i'),v=22+Math.random()*34;e.style.cssText=`left:${a+(Math.random()-.5)*12}%;top:${b+(Math.random()-.5)*10}%;width:${v}px;height:${v}px`;p.append(e);so.mood('smich');if(p.children.length%6===0)zvuk('voda')}
function sprchuj(x,y){const p=$('pena'),r=$('hra').getBoundingClientRect();so.kam(x,y);if(performance.now()-posM<40)return;posM=performance.now();const k=document.createElement('i');k.className='kapka';k.style.left=x-30+Math.random()*40+'px';k.style.top=y+10+'px';document.body.append(k);setTimeout(()=>k.remove(),500);if(Math.random()<.3)zvuk('voda');
 if(x<r.left||x>r.right)return;so.mood('smich');const blizko=[...p.children].filter(e=>{const q=e.getBoundingClientRect();return Math.abs(q.left+q.width/2-x)<75&&q.top>y-60}).slice(0,3);
 blizko.forEach(e=>{e.remove();s.cisto=Math.min(100,s.cisto+1.6)});if(!blizko.length)s.cisto=Math.min(100,s.cisto+.12);ukaz();if(blizko.length&&!p.children.length){hlaska('Čisťounká!');self.Pece?.umyta();udalost('myti');zvuk('hura');zkus(5);uloz()}}
// ---------- ložnice, herna ----------
function lampa(){s.spi=!s.spi;docas=0;if(s.spi){zvuk('spi');udalost('spani')}else self.Pece?.probuzeni();if(s.spi){}else if(s.energie<40){chvili('ospala',1600)}else{chvili('smich',1000);zkus(s.energie>90?4:0)}dok();ukaz();uloz()}
function mic(){if(document.querySelector('.duch.m'))return;const d=document.createElement('div');d.className='duch m';d.innerHTML=Kresba('mic');document.body.append(d);const b=$('b-mic').getBoundingClientRect(),[x,y]=pozice(494,250),x0=b.left+b.width/2,y0=b.top+40;d.style.cssText='left:0;top:0';let odr=0;
 const hod=(ax,ay,bx,by,v,ms,po)=>{const t0=performance.now(),k=t=>{const u=Math.min(1,(t-t0)/ms),px=ax+(bx-ax)*u,py=ay+(by-ay)*u-v*4*u*(1-u);d.style.transform=`translate(${px}px,${py}px) rotate(${t/3}deg)`;so.kam(px,py);u<1?requestAnimationFrame(k):po()};requestAnimationFrame(k)};
 const dal=()=>{zvuk('skok');so.skoc();chvili('smich',900);pripis('radost',3);if(++odr<4)hod(x,y,x+(Math.random()-.5)*70,y,120+Math.random()*60,720,dal);else hod(x,y,x0,y0,150,650,()=>{d.remove();zkus(2);udalost('mic');self.Pece?.hrala();uloz()})};hod(x0,y0,x,y,150,600,dal)}
$('hra').addEventListener('click',()=>{if(self.Pece?.mazlila())return;if(s.spi){hlaska('Pšššt, spí');return}zvuk('smich');chvili('smich',1100);so.skoc();if(s.radost<100)pripis('radost',1)});
addEventListener('pointermove',e=>so.kam(e.clientX,e.clientY));addEventListener('pointerdown',e=>so.kam(e.clientX,e.clientY));
// ---------- okna ----------
const KRIZ='<svg viewBox="0 0 100 100"><path d="M18 18L82 82M82 18L18 82" stroke="#fff" stroke-width="20" stroke-linecap="round"/></svg>';
const TYP={'Svačina':'obchod','Obchod':'obchod','Co zasadit?':'obchod','Lednička':'lednice','Hry':'hry','Skříň':'skrin','Dnešní úkoly':'sesit','Kam půjdeme?':'sesit','Kuchařka':'kniha','Deník':'kniha','Záhony':'zahon','Kam jít?':'dvere'};
function okno(nadpis,zal,obsah,mince){$('vrstva').innerHTML=`<div class="okno t-${TYP[nadpis]||'papir'}"><div class="karta" role="dialog" aria-label="${nadpis}"><div class="hl"><h2 class="obrys">${nadpis}</h2>${mince?`<span class="m">${Kresba('mince')}${s.mince}</span>`:''}<button class="zavri" aria-label="Zavřít">${KRIZ}</button></div><div class="zalozky" ${zal?'':'hidden'}>${zal||''}</div>${obsah}</div></div>`;
 const z=()=>{zvuk('tuk');$('vrstva').innerHTML='';dok()};document.querySelector('.zavri').onclick=z;document.querySelector('.okno').onclick=e=>{if(e.target.classList.contains('okno'))z()}}
const kup=c=>{if(s.mince<c){zvuk('ne');hlaska('Málo mincí. Zahraj si hru!');return false}s.mince-=c;zvuk('mince');ukaz();return true};
const cena=c=>`<em>${Kresba('mince')}${c}</em>`;
self.ikZ=k=>`<i>${Kresba({jidlo:'pizza',zaklad:'gyoza',maso:'losos',zelenina:'mrkev',omacky:'sojovka',navrch:'arasidy',koreni:'pepr',leky:'sirup',seminka:'semeno',tapety:'tapeta'}[k])}</i>`;
const KATJ=[['jidlo','Hotové jídlo'],...SKUPINY,['leky','Léky'],['seminka','Semínka'],['tapety','Tapety']];
function obchod(z){const P=self.Pece?.zbozi(z);const zal=KATJ.map(([k,t])=>`<button data-z="${k}" aria-pressed="${k===z}">${ikZ(k)}${t}</button>`).join('');
 const ob=P?P.html:z==='jidlo'?JIDLA.map(j=>`<button class="ks ${s.mince<j[2]?'drahe':''}" data-k="${j[0]}">${s.jidlo[j[0]]?`<small>${s.jidlo[j[0]]}</small>`:''}<i>${Kresba(j[0])}</i>${j[1]}${cena(j[2])}</button>`).join(''):Object.values(SUR).filter(x=>x.g===z).map(x=>x.l>s.lvl?`<div class="ks brzy"><i>${Kresba(x.i)}</i>${x.n}<em class="zam">Level ${x.l}</em></div>`:`<button class="ks ${s.mince<x.c?'drahe':''}" data-k="${x.id}">${s.sur[x.id]?`<small>${s.sur[x.id]}</small>`:''}<i>${Kresba(x.i)}</i>${x.n}${cena(x.c)}</button>`).join('');
 seznam('Obchod',zal,ob,true,obchod,k=>{if(P)P.f(k);else if(z==='jidlo'){const j=JIDLA.find(j=>j[0]===k);if(kup(j[2])){s.jidlo[k]=(s.jidlo[k]||0)+1;s.vyb=k}}else if(kup(SUR[k].c))s.sur[k]=(s.sur[k]||0)+1;uloz();obchod(z)})}
function seznam(n,zal,ob,m,znovu,f){const st=document.querySelector('.zalozky')?.scrollLeft||0,sy=document.querySelector('.mriz')?.scrollTop||0,byl=document.querySelector('.hl h2')?.textContent===n;okno(n,zal,`<div class="mriz">${ob}</div>`,m);const za=document.querySelector('.zalozky'),mr=document.querySelector('.mriz');if(byl){document.querySelector('.karta').style.animation='none';za.scrollLeft=st;if(okno.z===za.querySelector('[aria-pressed=true]')?.dataset.z)mr.scrollTop=sy}{const v=za.querySelector('[aria-pressed=true]');if(v&&(v.offsetLeft<za.scrollLeft||v.offsetLeft+v.offsetWidth>za.scrollLeft+za.clientWidth))za.scrollLeft=v.offsetLeft-30}okno.z=za.querySelector('[aria-pressed=true]')?.dataset.z;za.onclick=e=>{const b=e.target.closest('button');if(b){zvuk('tuk');znovu(b.dataset.z)}};mr.onclick=e=>{const b=e.target.closest('.ks');if(b&&b.dataset.k!==undefined)f(b.dataset.k)}}
// ---------- skříň se zkoušením ----------
const vlastni=(slot,x)=>!x[2]||(s.ma[slot]||[]).includes(x[0]);
const VYREZ={top:[240,590,508,360],saty:[240,590,508,360],spodek:[290,770,408,180],bunda:[240,590,508,360],boty:[340,810,308,140],sala:[330,560,328,290],hlava:[80,20,828,520],bryle:[210,300,568,330],sperky:[330,560,328,290]};
let nahled={};const nahl=(z,slot,id)=>{const l={...so.stav,[slot]:id};l.mk=l.mk2='';if(z!=='hlava')l.hlava='nic';if(z!=='bunda')l.bunda='nic';if(z!=='sala')l.sala='nic';if(z!=='sperky')l.nahrd='nic';if(z==='boty')l.spodek='kratasy';if((z==='spodek'||z==='boty')&&['saty','letnisaty','malecerne','plesove','kimono','hanbok','aodai'].includes(l.top))l.top='tricko';const kl=z+JSON.stringify(l);return nahled[kl]??=Sophie(document.createElement('div'),l).obrazek(false,VYREZ[z]).src};
function skrin(z){const M=MODA[z],slot=M[1];let zk=null;
 okno('Skříň',Object.entries(MODA).map(([k,v])=>`<button data-z="${k}" aria-pressed="${k===z}">${v[0]}</button>`).join(''),`<div class="skr"><div class="zrc"><div id="zrc"></div><div id="koupit"></div><div id="palety"></div></div><div class="mriz"></div></div>`,true);
 const za=document.querySelector('.zalozky');za.querySelector('[aria-pressed=true]').scrollIntoView({inline:'center',block:'nearest'});za.onclick=e=>{const b=e.target.closest('button');if(b){zvuk('tuk');skrin(b.dataset.z);document.querySelector('.karta').style.animation='none'}};
 const zs=Sophie($('zrc'),so.stav);$('zrc').onclick=()=>{zs.mood('smich',1000);zs.skoc();zvuk('smich')};
 const mr=()=>{const y=document.querySelector('.mriz').scrollTop;document.querySelector('.mriz').innerHTML=M[3].map(x=>{const m=vlastni(slot,x),na=(zk||so.stav[slot])===x[0];return`<button class="ks ${m?'ma':s.mince<x[2]?'drahe':''}" data-k="${x[0]}" aria-pressed="${na}"><i class="sir"><img alt="" src="${nahl(z,slot,x[0])}"></i>${x[1]}${m?'':cena(x[2])}</button>`}).join('');document.querySelector('.mriz').scrollTop=y;
  $('koupit').innerHTML='';if(zk){const x=M[3].find(x=>x[0]===zk);$('koupit').innerHTML=`<button class="velke"><span class="obrys">Koupit</span>${cena(x[2])}</button>`;$('koupit').firstChild.onclick=()=>{if(!kup(x[2]))return;(s.ma[slot]??=[]).push(x[0]);zk=null;obleč(slot,x[0]);udalost('nakup');zs.mood('smich',1400);zs.skoc();hlaska('Sluší jí to!');penizeOkna();mr()}}};
 const pal=()=>{$('palety').innerHTML=M[2].map(b=>`<div class="pal" aria-label="${BARVY_N[b]}">${barvy.concat(b==='nausnice'?['#b5d957']:b==='sponka'?['#c3c7ca']:b==='kalhoty'?['#d9b48a']:[]).map(c=>`<button style="--c:${c}" data-b="${b}" data-c="${c}" aria-label="${BARVY_N[b]} ${c}" aria-pressed="${so.stav[b]===c}"></button>`).join('')}</div>`).join('')};
 $('palety').onclick=e=>{const b=e.target.closest('button');if(!b)return;zvuk('tuk');obleč(b.dataset.b,b.dataset.c);zs.look({[b.dataset.b]:b.dataset.c});const l=[...document.querySelectorAll('.pal')].map(p=>p.scrollLeft);pal();document.querySelectorAll('.pal').forEach((p,i)=>p.scrollLeft=l[i]);mr()};
 document.querySelector('.mriz').onclick=e=>{const b=e.target.closest('.ks');if(!b)return;const x=M[3].find(x=>x[0]===b.dataset.k);zvuk('tuk');if(vlastni(slot,x)){zk=null;obleč(slot,x[0])}else zk=x[0];zs.look({...so.stav,[slot]:x[0]});zs.skoc();mr()};mr();pal()}
const penizeOkna=()=>{const e=document.querySelector('.hl .m');if(e)e.innerHTML=Kresba('mince')+s.mince};
const obleč=(k,v)=>{s.look[k]=v;so.look({[k]:v});ukaz();uloz()};
function lednice(){const a=vsechnoJidlo();seznam('Lednička','',a.map(j=>`<button class="ks" data-k="${j.id}" aria-pressed="${j.id===s.vyb}">${j.poc>1?`<small>${j.poc}</small>`:''}<i>${j.svg}</i>${j.n}${j.hv?`<span class="hv">${'★'.repeat(j.hv)}</span>`:''}</button>`).join('')+`<button class="ks" data-k="s"><i>${Kresba('sendvic')}</i>Rychlá svačina</button><button class="ks" data-k="v"><i>${Kresba('varit')}</i>Uvařit</button><button class="ks" data-k="o"><i>${Kresba('obchod')}</i>Dokoupit</button>`,false,()=>{},k=>{zvuk('tuk');if(k==='s')return svacina();if(k==='o')return obchod('jidlo');if(k==='v')return vareni();s.vyb=k;$('vrstva').innerHTML='';dok()})}
// svačina: hotové jídlo na jedno klepnutí, co nemá doma, to se rovnou koupí
function svacina(){if(s.ven)return hlaska('Je na procházce');if(s.spi)return hlaska('Pšššt, spí');const a=[...JIDLA].sort((x,y)=>(s.jidlo[y[0]]>0)-(s.jidlo[x[0]]>0)||x[2]-y[2]);seznam('Svačina','',s.nav.slice(0,3).map(j=>`<button class="ks" data-k="${j.id}"><small>1</small><i>${KresbaJidla(j.ing,j.t)}</i>${zkrat(j.n)}<em class="z">Sníst</em></button>`).join('')+a.map(j=>`<button class="ks ${s.jidlo[j[0]]>0?'':s.mince<j[2]?'drahe':''}" data-k="${j[0]}">${s.jidlo[j[0]]>0?`<small>${s.jidlo[j[0]]}</small>`:''}<i>${Kresba(j[0])}</i>${j[1]}${s.jidlo[j[0]]>0?'<em class="z">Sníst</em>':cena(j[2])}</button>`).join(''),true,svacina,k=>{if(k[0]!=='#'&&!(s.jidlo[k]>0)){const j=JIDLA.find(j=>j[0]===k);if(s.hlad>96&&!POVZB[k]){hlaska('Už je plná!');zvuk('ne');return}if(!kup(j[2]))return;s.jidlo[k]=1}s.vyb=k;$('vrstva').innerHTML='';dok();setTimeout(snez,180)})}
const medaile=(id,b=s.rek[id]||0)=>{const m=HRY.find(h=>h[0]===id)[4];return m.filter(x=>b>=x).length};
const medSvg=(n,k=3)=>`<span class="med">${[0,1,2].slice(0,k).map(i=>`<u class="${i<n?'m'+i:''}"></u>`).join('')}</span>`;
function hry(){seznam('Hry','',HRY.map(([id,t,o,j])=>`<button class="ks hr" data-k="${id}">${medSvg(medaile(id))}<i>${Kresba(o)}</i>${t}<em class="z">${s.rek[id]?s.rek[id]+' '+j:'Hrát'}</em></button>`).join(''),true,()=>{},hraj)}
// ---------- denní úkoly ----------
const UKOLY=[['hra','Zahraj si 3 minihry',3,25],['hra','Zahraj si 5 miniher',5,40],['vareni','Uvař 2 jídla',2,30],['recept','Uvař něco podle receptu',1,25],['myti','Umyj Sophii',1,15],['krmeni','Nakrm Sophii třikrát',3,20],['spani','Ulož Sophii ke spánku',1,15],['mic','Zaházej si s míčem',1,15],['rekord','Překonej svůj rekord',1,35],['nakup','Kup si něco na sebe',1,20],...HRY.map(h=>['hra:'+h[0],`Zahraj si ${h[1]}`,1,20]),['zuby','Vyčisti jí zuby dvakrát',2,20],['mazleni','Pomazli se s ní třikrát',3,15],['zaliti','Zalij 4 rostliny',4,25],['prochazka','Vezmi ji na procházku',1,25],['sklizen','Sklid něco ze zahrady',1,25],['pes','Nakrm Quida',1,15],['makeup','Namaluj Sophii',1,20],['strih','Dej jí nový účes',1,20]];
const dnes=()=>new Date().toLocaleDateString('cs');
function ukolyDne(){if(s.ukoly?.den!==dnes()){const a=[...UKOLY.keys()],l=[];while(l.length<3){const i=a.splice(Math.floor(Math.random()*a.length),1)[0];if(!l.some(q=>UKOLY[q.i][0].split(':')[0]===UKOLY[i][0].split(':')[0]))l.push({i,n:0,v:false})}s.ukoly={den:dnes(),l}}return s.ukoly.l}
function udalost(e,n=1){self.Pece?.udalost(e);for(const u of ukolyDne()){const U=UKOLY[u.i];if(U[0]===e&&u.n<U[2]){u.n=Math.min(U[2],u.n+n);if(u.n===U[2])setTimeout(()=>{hlaska('Úkol splněný!');zvuk('hura')},900)}}znackaUkolu()}
const znackaUkolu=()=>{const n=ukolyDne().filter(u=>u.n>=UKOLY[u.i][2]&&!u.v).length+(self.Pece&&!self.Pece.serie().vzato?1:0),b=$('ukoly').querySelector('b');b.textContent=n||'';b.hidden=!n};
function ukolnik(){const l=ukolyDne();okno('Dnešní úkoly','',`<div class="ukl">${self.Pece?.denne()||''}${l.map((u,i)=>{const U=UKOLY[u.i],h=u.n>=U[2];return`<div class="uk ${u.v?'v':''}"><span>${U[1]}<div class="pr"><u style="width:${u.n/U[2]*100}%"></u></div></span>${u.v?'<em class="z">Hotovo</em>':h?`<button class="velke" data-i="${i}"><span class="obrys">Vzít</span>${cena(U[3])}</button>`:cena(U[3])}</div>`}).join('')}<p>Zítra tu budou nové.</p></div>`,true);
 document.querySelector('.ukl').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d){self.Pece.vezmi();return ukolnik()}const u=l[b.dataset.i];u.v=true;s.mince+=UKOLY[u.i][3];zvuk('mince');zkus(8);uloz();znackaUkolu();ukolnik()}}
// ---------- spouštění miniher ----------
function hraj(id){if(s.ven){hlaska('Je na procházce');return}if(s.spi){s.spi=false;self.Pece?.probuzeni()}if(s.energie<5){zvuk('ne');hlaska('Je moc unavená, nech ji vyspat');return}
 const info=HRY.find(h=>h[0]===id);zvuk('tuk');
 if(!s.videl[id]){okno(info[1],'',`<div class="vysledek"><i class="vel">${Kresba(info[2])}</i><p>${info[5]}</p><div class="rada"><button class="velke" id="jdem"><span class="obrys">Hrát</span></button></div></div>`);$('jdem').onclick=()=>{s.videl[id]=1;hraj(id)};return}
 $('vrstva').innerHTML=`<div id="zapas"><canvas></canvas><button class="zavri" aria-label="Ukončit hru">${KRIZ}</button></div>`;
 const cv=document.querySelector('#zapas canvas'),W=400,vh=innerHeight,vw=Math.min(innerWidth,vh*.72,560),H=Math.round(W*vh/vw),dpr=Math.min(2.5,devicePixelRatio||1);cv.width=vw*dpr;cv.height=vh*dpr;cv.style.width=vw+'px';cv.style.height=vh+'px';const c=cv.getContext('2d');c.scale(cv.width/W,cv.height/H);
 const sch={},obr=(v,l,vyr)=>sch[v+JSON.stringify(l||0)+(vyr||'')]??=(()=>{const m=Sophie(document.createElement('div'),{...so.stav,...l});m.mood(v);return m.obrazek(false,vyr)})();
 let bezi=true,pauza=false,tres=0,stop=0,ca=[],na=[];
 const p={W,H,obr,hrdinka:obr('klid'),jedlik:obr('ji'),smisek:obr('smich'),zvuk,rek:s.rek[id]||0,
  cast(x,y,b,n=10,v=190,r=5){for(let i=0;i<n;i++){const a=Math.random()*6.28,q=v*(.35+Math.random()*.65);ca.push({x,y,a:Math.cos(a)*q,b:Math.sin(a)*q-60,t:.55+Math.random()*.25,m:.8,c:Array.isArray(b)?b[i%b.length]:b,r:r*(.6+Math.random()*.7)})}if(ca.length>260)ca.splice(0,ca.length-260)},
  nap(t,x,y,b='#fff',v=24){na.push({t,x,y,b,v,z:0});if(na.length>12)na.shift()},tres(n=6){tres=Math.max(tres,n)},stop(s){stop=s},
  konec(b,m,vazy){if(!bezi)return;bezi=false;b=Math.round(b);m=Math.min(60,Math.max(1,Math.round(m)));h.uklid?.();const st=s.rek[id]||0,rek=b>st&&b>0,m0=medaile(id,st),m1=medaile(id,Math.max(b,st));if(rek)s.rek[id]=b;if(vazy)s.vazy=[...s.vazy,...vazy].slice(-3);const od=[20,50,100].slice(m0,m1).reduce((a,x)=>a+x,0);s.mince+=m+od;s.energie=Math.max(0,s.energie-3);s.hlad=Math.max(5,s.hlad-2);s.radost=Math.min(100,s.radost+14);udalost('hra');udalost('hra:'+id);self.Pece?.hrala();if(rek&&st)udalost('rekord');uloz();
   const dalsi=info[4][m1];setTimeout(()=>{if(!cv.isConnected)return;zvuk('hura');okno(info[1],'',`<div class="vysledek">${medSvg(m1)}<strong>${b}</strong><span>${rek?'Nový rekord!':'Rekord '+(s.rek[id]||0)}</span><span class="m">${Kresba('mince')}+${m}${od?` a ${od} za medaili`:''}</span>${dalsi?`<span class="tip">Na další medaili potřebuješ ${dalsi} ${info[3]}</span>`:'<span class="tip">Máš všechny medaile!</span>'}<div class="rada"><button class="velke" id="znovu"><span class="obrys">Znovu</span></button><button class="velke b" id="jine"><span class="obrys">Jiná hra</span></button></div></div>`);if(rek||od)konfety();const dom=()=>{$('vrstva').innerHTML='';mistnost(3)};$('znovu').onclick=()=>hraj(id);$('jine').onclick=()=>{dom();hry()};document.querySelector('.zavri').onclick=dom;document.querySelector('.okno').onclick=null;ukaz();zkus(6+Math.min(16,Math.round(m/2)))},750)}};
 const h=Hry[id](p);self.hraTed=h;let pos=performance.now();
 const skryto=()=>{if(document.hidden)pauza=true};document.addEventListener('visibilitychange',skryto);
 const kr=t=>{if(!cv.isConnected){h.uklid?.();document.removeEventListener('visibilitychange',skryto);return}let dt=Math.max(0,Math.min(.034,(t-pos)/1000));pos=t;if(pauza)dt=0;const dr=dt;if(stop>0){stop-=dt;dt=0}if(bezi&&!pauza)h.krok(dt);
  c.save();if(tres>.3){c.translate((Math.random()-.5)*tres,(Math.random()-.5)*tres);tres*=.86}h.kresli(c);
  ca=ca.filter(k=>(k.t-=dr)>0);for(const k of ca){k.x+=k.a*dr;k.y+=k.b*dr;k.b+=520*dr;c.globalAlpha=Math.min(1,k.t/.3);c.fillStyle=k.c;c.beginPath();c.arc(k.x,k.y,k.r*Math.min(1,k.t/.35),0,7);c.fill()}c.globalAlpha=1;
  na=na.filter(n=>(n.z+=dr)<.95);for(const n of na){c.globalAlpha=Math.min(1,(.95-n.z)*3);const q=n.z<.12?.6+n.z*4:1.08-Math.min(.08,(n.z-.12));HryText(c,n.t,Math.max(60,Math.min(W-60,n.x)),n.y-n.z*46,n.v*q,n.b)}c.globalAlpha=1;c.restore();
  if(pauza){c.fillStyle='#2c1510aa';c.fillRect(0,0,W,H);HryText(c,'Pauza',W/2,H*.45,46,'#fff');HryText(c,'Klepni a pokračuj',W/2,H*.45+44,22,'#ffd766')}requestAnimationFrame(kr)};requestAnimationFrame(kr);
 const d=k=>e=>{e.preventDefault();if(pauza){if(k==='down')pauza=false;return}if(!bezi)return;const r=cv.getBoundingClientRect();h.dotyk((e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H,k,e.pointerId)};let dole=false;if(h.multi){cv.onpointerdown=e=>{try{cv.setPointerCapture(e.pointerId)}catch{}d('down')(e)};cv.onpointermove=d('move');cv.onpointerup=cv.onpointercancel=d('up')}else{cv.onpointerdown=e=>{if(dole)return;dole=e.pointerId+1;try{cv.setPointerCapture(e.pointerId)}catch{}d('down')(e)};cv.onpointermove=e=>{if(dole===e.pointerId+1)d('move')(e)};cv.onpointerup=cv.onpointercancel=e=>{if(dole!==e.pointerId+1)return;dole=false;d('up')(e)}}
 document.querySelector('#zapas .zavri').onclick=()=>{bezi=false;h.uklid?.();$('vrstva').innerHTML='';mistnost(3)}}
// ---------- start ----------
mistnost(s.spi?2:0);
if(s.novy){const d=document.createElement('div');d.id='darek';d.innerHTML=`<div><button class="d" aria-label="Rozbalit dárek">${Kresba('darek')}</button><p class="obrys">Klepni na dárek</p></div>`;document.body.append(d);let n=0;d.onclick=()=>{zvuk('skok');if(++n<3){d.querySelector('.d').animate([{transform:'scale(1)'},{transform:'scale(1.25) rotate(8deg)'},{transform:'scale(1)'}],300);d.querySelector('p').textContent=n<2?'Ještě!':'Už skoro!';return}d.remove();s.novy=false;uloz();konfety();zvuk('hura');chvili('smich',2600);so.skoc();hlaska('Ahoj, já jsem Sophie Junior!');setTimeout(()=>hlaska('Mám hlad! Přetáhni mi jídlo do pusy'),2600)}}
let minule=Date.now();setInterval(()=>{const t=Date.now();const dm=(t-minule)/6e4;plyn(dm);self.Pece?.plyn(dm);minule=t;ukaz()},1000);setInterval(uloz,10000);addEventListener('pagehide',uloz);document.addEventListener('visibilitychange',()=>{if(document.hidden)uloz()});
znackaUkolu();
self.hraStav=s;self.Hra={s,so,lednice,svacina,MISTA,vec,tahni,pozice,pripis,leti,chvili,seznam,mistnost,pryc,polozka,JIDLA,barvy,obleč,nalada,get misto(){return misto},skrin,mic,hry,zvuk,okno,hlaska,konfety,ukaz,uloz,kup,zkus,udalost,dok,snez,obchod,KRIZ,cena,penizeOkna,$};
}
