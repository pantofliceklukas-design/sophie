// Všechny malé obrázky ve hře (SVG 100×100)
{
const O='#4a2a22',o=`stroke="${O}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"`;
const J={
 jablko:`<path d="M50 32Q30 18 16 38Q8 66 34 90Q44 94 50 88Q56 94 66 90Q92 66 84 38Q70 18 50 32Z" fill="#e2483d" ${o}/><path d="M50 32Q48 18 54 10" fill="none" ${o}/><path d="M54 20Q66 6 80 14Q70 28 54 20Z" fill="#7fb548" ${o}/><path d="M27 44Q24 54 29 64" fill="none" stroke="#ff9a88" stroke-width="7" stroke-linecap="round"/>`,
 mrkev:`<path d="M30 34Q50 20 68 36Q66 66 44 94Q24 64 30 34Z" fill="#f28a35" ${o}/><path d="M48 28Q34 10 26 14Q28 26 48 28Q44 6 54 4Q60 14 50 28Q62 10 74 16Q70 28 50 30Z" fill="#6fae45" ${o}/><path d="M34 48H46M52 62H61" ${o}/>`,
 hranolky:`<g fill="#f7c948" ${o}><path d="M26 50L20 16H32L38 50ZM42 50V8H54V50ZM60 50L68 14H80L74 50Z"/></g><path d="M16 40Q50 58 84 40L76 92H24Z" fill="#df4a45" ${o}/><circle cx="50" cy="70" r="11" fill="#fff6e4"/>`,
 palacinka:`<path d="M10 66Q50 40 90 66Q92 86 50 88Q8 86 10 66Z" fill="#e8b566" ${o}/><path d="M14 54Q50 30 86 54Q84 70 50 72Q16 70 14 54Z" fill="#f4cd86" ${o}/><path d="M34 46Q50 34 68 46Q78 54 66 58Q60 70 54 60Q36 62 32 54Q28 50 34 46Z" fill="#8e2f45"/><circle cx="50" cy="34" r="10" fill="#e2483d" ${o}/>`,
 sushi:`<rect x="14" y="44" width="72" height="42" rx="18" fill="#fffaf0" ${o}/><path d="M8 46Q24 20 58 22Q90 24 92 46Q50 58 8 46Z" fill="#f58a62" ${o}/><path d="M28 34L38 48M48 28L60 48M68 28L80 44" stroke="#ffd2bd" stroke-width="5"/><rect x="42" y="22" width="16" height="64" fill="#2f4a3b" ${o}/>`,
 pizza:`<path d="M12 26Q50 4 88 26L52 94Z" fill="#f8cf5c" ${o}/><path d="M12 26Q50 4 88 26L82 38Q50 18 18 38Z" fill="#d18a45" ${o}/><g fill="#d9473d" ${o}><circle cx="40" cy="46" r="8"/><circle cx="61" cy="50" r="8"/><circle cx="51" cy="70" r="7"/></g>`,
 knedlik:`<ellipse cx="50" cy="78" rx="44" ry="14" fill="#fff" ${o}/><path d="M18 74Q14 34 50 34Q86 34 82 74Q50 86 18 74Z" fill="#fff3d8" ${o}/><path d="M28 48Q36 26 58 32Q80 38 76 56Q70 48 66 62Q58 50 50 60Q42 46 28 48Z" fill="#b8487a" ${o}/>`,
 zmrzlina:`<path d="M28 50L50 96L72 50Z" fill="#dda457" ${o}/><path d="M38 56L56 80M60 54L44 76" stroke="#a86f30" stroke-width="4"/><path d="M22 48Q18 10 50 10Q82 10 78 48Q70 60 62 50Q54 62 46 50Q36 60 22 48Z" fill="#f6a6bd" ${o}/><circle cx="50" cy="10" r="8" fill="#d9363e" ${o}/>`,
 cukrovi:`<path d="M50 8L61 34L90 36L68 56L76 86L50 70L24 86L32 56L10 36L39 34Z" fill="#dc9d58" ${o}/><path d="M50 26L57 42L73 43L61 54L65 70L50 61L35 70L39 54L27 43L43 42Z" fill="none" stroke="#fffaf0" stroke-width="5" stroke-linejoin="round"/>`,
 dort:`<path d="M10 52L56 28Q88 32 90 52V82H10Z" fill="#fbe3bd" ${o}/><path d="M10 52L56 28Q88 32 90 52Z" fill="#f08aa4" ${o}/><path d="M10 66H90" stroke="#c94f70" stroke-width="8"/><circle cx="58" cy="26" r="10" fill="#d9363e" ${o}/>`,
 kafe:`<path d="M72 46H80Q94 48 90 62Q86 74 70 72" fill="none" ${o}/><path d="M16 38H74V72Q72 90 56 90H34Q18 90 16 72Z" fill="#46a69d" ${o}/><ellipse cx="45" cy="38" rx="29" ry="9" fill="#6b3f2a" ${o}/><path d="M36 22Q30 14 38 6M54 22Q48 14 56 6" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/>`,
 ponozka:`<path d="M34 8H66V48L84 66Q92 82 74 90Q62 94 50 82L34 64Z" fill="#8e9bb8" ${o}/><path d="M34 22H66M34 34H66" stroke="#fff" stroke-width="6"/>`,
 kaktus:`<path d="M34 66V22Q36 8 50 8Q64 8 66 22V66Z" fill="#5a9a55" ${o}/><path d="M34 46H24Q16 46 16 36M66 38H76Q84 38 84 28" fill="none" stroke="${O}" stroke-width="17" stroke-linecap="round"/><path d="M34 46H24Q16 46 16 36M66 38H76Q84 38 84 28" fill="none" stroke="#5a9a55" stroke-width="8" stroke-linecap="round"/><path d="M24 64H76L70 94H30Z" fill="#c6683f" ${o}/>`,
 zarovka:`<path d="M50 8Q84 10 80 42Q78 54 66 62V72H34V62Q22 54 20 42Q16 10 50 8Z" fill="#fff0a0" ${o}/><path d="M34 74H66V84Q62 92 50 92Q38 92 34 84Z" fill="#a8a9b0" ${o}/>`,
 mince:`<circle cx="50" cy="50" r="42" fill="#f5b92e" ${o}/><circle cx="50" cy="50" r="30" fill="#ffd766"/><path d="M61 38Q50 28 41 37Q36 48 50 50Q64 53 59 63Q50 72 38 62" fill="none" stroke="#b87a12" stroke-width="8" stroke-linecap="round"/>`,
 lednicka:`<rect x="20" y="6" width="60" height="86" rx="12" fill="#f3f0e2" ${o}/><path d="M20 38H80M32 18V28M32 50V68" ${o}/><path d="M54 54Q54 46 62 48Q70 46 70 54Q68 64 62 66Q56 64 54 54Z" fill="#e2483d"/><path d="M28 92V97M72 92V97" ${o}/>`,
 obchod:`<path d="M20 34H80L88 90Q88 95 82 95H18Q12 95 12 90Z" fill="#f08a5d" ${o}/><path d="M34 44V26Q36 8 50 8Q64 8 66 26V44" fill="none" ${o}/><path d="M50 84Q28 70 34 58Q42 50 50 60Q58 50 66 58Q72 70 50 84Z" fill="#fff6e4"/>`,
 skrin:`<path d="M50 32V24Q62 20 60 12Q54 2 42 10" fill="none" ${o}/><path d="M50 32L88 52Q94 60 84 60H16Q6 60 12 52Z" fill="#e0a85f" ${o}/><path d="M28 60H72L84 72L74 82L70 78V96H30V78L26 82L16 72Z" fill="#4f79b8" ${o}/>`,
 lampa:`<path d="M46 56H54V84H46Z" fill="#b87446" ${o}/><path d="M26 94Q28 82 50 82Q72 82 74 94Z" fill="#b87446" ${o}/><path d="M18 56Q20 14 50 12Q80 14 82 56Q50 64 18 56Z" fill="#ffe07a" ${o}/><path d="M68 62V74" ${o}/><circle cx="68" cy="77" r="4" fill="${O}"/>`,
 mydlo:`<rect x="10" y="40" width="74" height="46" rx="20" fill="#f7a8c4" ${o}/><path d="M26 56Q36 48 54 52" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><g fill="#e9fbff" ${o}><circle cx="76" cy="26" r="13"/><circle cx="52" cy="20" r="8"/></g>`,
 sprcha:`<path d="M84 94V30Q82 10 62 12Q48 14 48 28" fill="none" stroke="${O}" stroke-width="16" stroke-linecap="round"/><path d="M84 94V30Q82 10 62 12Q48 14 48 28" fill="none" stroke="#c9d3d8" stroke-width="7" stroke-linecap="round"/><path d="M18 48Q22 28 46 28Q70 28 74 48Z" fill="#c9d3d8" ${o}/><g stroke="#3aa4cf" stroke-width="6" stroke-linecap="round"><path d="M28 60V70M46 60V70M64 60V70M36 80V90M56 80V90"/></g>`,
 hry:`<path d="M28 34H72Q92 36 94 66Q94 86 80 84Q74 82 66 70H34Q26 82 20 84Q6 86 6 66Q8 36 28 34Z" fill="#6f7fd6" ${o}/><path d="M30 44V62M21 53H39" stroke="#fff" stroke-width="7" stroke-linecap="round"/><circle cx="66" cy="58" r="6" fill="#ffd766"/><circle cx="77" cy="48" r="6" fill="#f77f8e"/>`,
 mic:`<circle cx="50" cy="50" r="42" fill="#fffaf0" ${o}/><path d="M50 50Q36 20 50 8Q80 8 90 38Q70 36 50 50Z" fill="#e2483d" ${o}/><path d="M50 50Q84 56 84 74Q66 98 38 90Q54 72 50 50Z" fill="#46a69d" ${o}/><path d="M50 50Q24 70 14 72Q2 48 16 26Q30 34 50 50Z" fill="#f5b92e" ${o}/>`,
 zamek:`<path d="M30 46V32Q32 12 50 12Q68 12 70 32V46" fill="none" ${o}/><rect x="18" y="44" width="64" height="46" rx="12" fill="#f5b92e" ${o}/><circle cx="50" cy="64" r="7" fill="${O}"/>`,
 kruh:`<path d="M38 40Q28 24 34 12H66Q72 24 62 40Q82 56 66 70H34Q18 56 38 40Z" fill="#c9744c" ${o}/><ellipse cx="50" cy="74" rx="44" ry="12" fill="#8a8f98" ${o}/><path d="M42 86H58V98H42Z" fill="#5d626b"/>`,
 nebe:`<path d="M12 80Q8 62 26 62Q32 46 48 54Q62 46 68 62Q90 60 88 80Z" fill="#fff" ${o}/><path d="M50 44V12M34 26L50 10L66 26" fill="none" stroke="${O}" stroke-width="17" stroke-linecap="round" stroke-linejoin="round"/><path d="M50 44V12M34 26L50 10L66 26" fill="none" stroke="#f5b92e" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`,
 darek:`<rect x="14" y="42" width="72" height="50" rx="6" fill="#cf3f3b" ${o}/><rect x="8" y="28" width="84" height="20" rx="6" fill="#e2544d" ${o}/><path d="M42 28H58V92H42Z" fill="#ffd766" ${o}/><path d="M50 28Q22 26 26 10Q42 2 50 28Q58 2 74 10Q78 26 50 28Z" fill="#ffd766" ${o}/>`
};
const G={
 hlad:'<path d="M30 18V40Q30 50 38 50V84M46 18V40Q46 50 38 50M38 18V46M68 84V18Q54 26 56 50Q58 58 68 58" />',
 cisto:'<path d="M50 14Q80 50 74 66Q68 86 50 86Q32 86 26 66Q20 50 50 14Z" fill="#4a2a22"/>',
 radost:'<circle cx="34" cy="36" r="5" fill="#4a2a22"/><circle cx="66" cy="36" r="5" fill="#4a2a22"/><path d="M22 54Q50 92 78 54Q50 62 22 54Z" fill="#4a2a22"/>',
 zdravi:'<path d="M50 84Q12 56 18 34Q32 14 50 34Q68 14 82 34Q88 56 50 84Z" fill="#4a2a22"/><path d="M50 40V62M39 51H61" stroke="#fff" stroke-width="9"/>',
 energie:'<path d="M66 70Q36 74 32 46Q32 26 48 16Q18 18 18 50Q22 84 52 84Q68 84 78 68Q72 71 66 70Z" fill="#4a2a22"/>'
};
self.Kresba=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" aria-hidden="true">${J[n]||''}</svg>`;
self.Kresba.pridej=o=>Object.assign(J,o);self.Kresba.ma=n=>!!J[n];
self.Znak=n=>`<svg viewBox="0 0 100 100" aria-hidden="true" fill="none" stroke="#4a2a22" stroke-width="8" stroke-linecap="round" stroke-linejoin="round">${G[n]}</svg>`;
self.KresbaImg=n=>{const i=new Image();i.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(Kresba(n).replace('<svg','<svg width="160" height="160"'));return i};
}
