// The doll (photo layers + drawn body) and her clothes. Everything shares one 790 x 1670 space, centred on x = 398.
let uid=0;
const M=x=>796-x;
// Build a left-right symmetrical outline from its left half: [x,y] is a line, [x1,y1,x2,y2,x,y] a curve.
function S(h){let d='M'+h[0],p=h.slice(1).map(s=>(s.length>2?'C':'L')+s).join('');const e=h.map(s=>s.slice(-2));
 let r='L'+[M(e.at(-1)[0]),e.at(-1)[1]];
 for(let i=h.length-1;i>0;i--){const s=h[i],t=e[i-1];r+=s.length>2?'C'+[M(s[2]),s[3],M(s[0]),s[1],M(t[0]),t[1]]:'L'+[M(t[0]),t[1]]}
 return d+p+r+'Z'}
const both=s=>s+`<g transform="matrix(-1 0 0 1 796 0)">${s}</g>`;
// One sewn piece: colour, optional print, weave, rounded shading, folds, fine edge.
function P(d,c,o={}){const i='p'+uid++;
 return `<clipPath id="${i}"><path d="${d}"/></clipPath><g clip-path="url(#${i})"><path d="${d}" fill="${c}"/>${o.print||''}${o.plain?'':`<path d="${d}" fill="url(#weave)"/>`}<path d="${d}" fill="url(#${o.sh||'round'})"/>${o.folds?`<g filter="url(#soft)" fill="none" stroke-linecap="round"><path d="${o.folds}" stroke="#000" stroke-opacity="${o.fo||.28}" stroke-width="${o.fw||9}"/><path d="${o.folds}" transform="translate(9 0)" stroke="#fff" stroke-opacity=".22" stroke-width="5"/></g>`:''}${o.over||''}</g><path d="${d}" fill="none" stroke="#1a0a12" stroke-opacity=".38" stroke-width="1.6" stroke-linejoin="round"/>`}
const stitch=(d,c='#fff',w=2)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-dasharray="6 4" stroke-opacity=".75"/>`;
const line=(d,w=2,c='#000',o=.3)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-opacity="${o}" stroke-linecap="round" stroke-linejoin="round"/>`;
// scalloped lace along a curve y=f(x)
function lace(x0,x1,f,n,h,c='#fffaf2'){let s='',w=(x1-x0)/n;for(let i=0;i<n;i++){const x=x0+w*(i+.5),y=f(x);s+=`<ellipse cx="${x.toFixed(1)}" cy="${(y+h*.35).toFixed(1)}" rx="${(w*.56).toFixed(1)}" ry="${h*.62}" fill="${c}" stroke="#0003" stroke-width="1"/><circle cx="${x.toFixed(1)}" cy="${(y+h*.5).toFixed(1)}" r="${h*.17}" fill="#0003"/>`}return s}
const DEFS=()=>`<defs>
<linearGradient id="round"><stop stop-color="#14040c" stop-opacity=".42"/><stop offset=".2" stop-color="#14040c" stop-opacity=".1"/><stop offset=".38" stop-color="#fff" stop-opacity=".2"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset=".82" stop-color="#14040c" stop-opacity=".12"/><stop offset="1" stop-color="#14040c" stop-opacity=".44"/></linearGradient>
<linearGradient id="skin" x1="0" x2="1"><stop stop-color="#d99f80"/><stop offset=".22" stop-color="#f3cfb4"/><stop offset=".45" stop-color="#fde6d3"/><stop offset=".75" stop-color="#f6d3b9"/><stop offset="1" stop-color="#d59a7b"/></linearGradient>
<linearGradient id="neck" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#8a4a34" stop-opacity=".75"/><stop offset=".8" stop-color="#8a4a34" stop-opacity="0"/></linearGradient>
<pattern id="weave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1h5M0 3.5h5" stroke="#000" stroke-opacity=".07"/><path d="M1 0v5M3.5 0v5" stroke="#fff" stroke-opacity=".09"/></pattern>
<pattern id="rib" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M1.5 0v8" stroke="#000" stroke-opacity=".28" stroke-width="2.4"/><path d="M5 0v8" stroke="#fff" stroke-opacity=".2" stroke-width="2.4"/></pattern>
<pattern id="net" width="9" height="11" patternUnits="userSpaceOnUse"><path d="M0 0L9 11M9 0L0 11" stroke="#1a1418" stroke-width="1.5" stroke-opacity=".85"/></pattern>
<filter id="soft" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="3.5"/></filter>
<filter id="drop" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy="5" stdDeviation="5" flood-color="#2a0814" flood-opacity=".38"/></filter></defs>`;
const drop=s=>`<g filter="url(#drop)">${s}</g>`;

const LEG='M323 872C318 960 332 1040 336 1120C338 1170 334 1200 336 1235C338 1330 346 1440 350 1545L384 1545C388 1440 392 1330 391 1235C391 1190 393 1080 396 920L396 872Z';
const ARM='M330 606C302 610 294 640 289 676C281 735 266 800 255 880L283 886C296 818 310 766 321 712L336 650Z';
const HAND='M256 878C250 896 246 910 240 924C232 942 224 956 222 968C221 975 229 976 234 969L243 956C238 972 235 984 236 992C238 999 246 998 248 990L253 970C251 984 250 994 253 1001C257 1006 264 1003 265 995L268 972C268 982 269 990 273 993C279 996 283 990 283 982C285 960 284 930 285 884Z';
const skin=d=>`<path d="${d}" fill="url(#skin)" stroke="#b87658" stroke-opacity=".55" stroke-width="1.4"/>`;
const BODY=both(skin(LEG)+line('M347 1222q18 9 36 0',2,'#b06a4c',.55)+`<ellipse cx="363" cy="1205" rx="17" ry="20" fill="#e88f7b" opacity=".25" filter="url(#soft)"/>`+skin('M350 1535C346 1560 334 1580 333 1598C333 1612 380 1612 384 1598L384 1535Z'))
 +skin(S([[376,520],[378,572],[374,596,350,598,322,606],[308,640,324,690,338,730],[346,756,346,772,344,790],[334,830,322,850,322,900],[360,950,396,934,398,934]]))
 +`<path d="M372 520h52v58h-52z" fill="url(#neck)"/>`+line('M352 612q26 10 40 6M444 612q-26 10-40 6',2,'#b06a4c',.35)
;
const UNDER=P(S([[358,650],[348,660,338,668,332,690],[340,740,346,770,344,790],[334,830,320,860,320,955],[350,965,380,960,395,950]]),'#fff4ee',{folds:'M372 800q-6 60 4 110M424 800q6 60-4 110',fo:.12})+line('M358 652L346 606M438 652L450 606',5,'#fff4ee',1)+lace(358,438,()=>650,8,11)+both(lace(321,394,()=>953,6,13));
const SHORTS=P(S([[334,830],[326,850,320,880,320,955],[350,965,380,960,395,950]]),'#fff4ee',{})+both(lace(321,394,()=>953,6,13));
const ARMS=both(skin(ARM)+skin(HAND)+line('M256 882q14 7 28 3',2.2,'#a9664a',.6)+line('M276 780q12 8 24 4',2,'#a9664a',.4));

const img=(n,h)=>`<image href="${n}.webp${/^(sleek|brown|faceopen)/.test(n)?'?v=12':''}" width="790" height="${h}"/>`;

const photo=(n,x,y,w,h)=>`<image href="${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;

const W={top:[
{id:'sun',name:'Ribbon sundress',box:'220 580 356 545',colors:[['Original','#efe6dd']],bare:1,dress:1,d:()=>photo('sun',225,590,346,525)},
{id:'pink',name:'Pink pinafore',box:'220 580 356 450',colors:[['Original','#f0b3bb']],bare:1,dress:1,d:()=>photo('pink',235,590,326,430)},
{id:'polka',name:'Polka dot dress',box:'220 585 356 475',colors:[['Original','#ffffff']],bare:1,dress:1,d:()=>photo('polka',220,590,356,460)},
{id:'crop',name:'Lace crop top',box:'280 585 236 210',colors:[['Original','#f1eeec']],bare:1,d:()=>photo('crop',310,590,176,195)},

{id:'own',dress:1,name:'Cat dress',box:'190 530 420 550',colors:[['Original','#5f7fae']],d:()=>img('dress',1053)+lace(258,566,()=>1048,15,22,'#8d9cba')+line('M260 1049H565',6,'#6f80a3',1)+stitch('M262 1049H563')},
{id:'lace',name:'Lace cami',bare:1,box:'250 590 296 355',colors:[['Original','#ece8e6']],d:()=>both(line('M358 654L346 604',6,'#f3efed',1)+line('M361 654L349 604',1.2,'#000',.2))+photo('cami',270,600,260,345)},
],
bottom:[
{id:'laceskirt',name:'Lace ruffle skirt',over:1,box:'205 760 386 300',colors:[['Original','#f1eeec']],d:()=>photo('laceskirt',215,772,366,278)},

{id:'denim',name:'Frayed denim mini',box:'255 780 286 280',colors:[['Original','#38415a']],d:()=>`<path d="M290 960H506L512 1034${Array.from({length:8},(_,i)=>`q-14 ${i%2?14:6} -28.5 0`).join('')}Z" fill="url(#net)"/>`+photo('denim',260,790,276,220)},
],
shoes:[
{id:'slouch',name:'Slouch socks and cream shoes',box:'285 1360 226 270',colors:[['Original','#e9d8c4']],d:()=>both(photo('slouch',300,1362,110,263))},
{id:'sneaker',name:'Black sneakers',box:'295 1455 206 175',colors:[['Original','#2b2325']],d:()=>both(P('M346 1488L388 1488L387 1572L344 1572Z','#fbf7f2',{plain:1,over:'<rect x="330" y="1480" width="70" height="100" fill="url(#rib)" opacity=".5"/>'})+photo('sneaker',310,1535,90,90))},
{id:'frill',name:'Frilly ankle socks',box:'285 1420 226 210',colors:[['Original','#f4efec']],d:()=>both(photo('frill',300,1420,110,205))},

{id:'lacesock',name:'Lace socks and Mary Janes',box:'285 1215 226 420',colors:[['Original','#1c1a1c']],d:()=>both(photo('maryjane',290,1220,120,405))},
]};
// Accessories: each is on or off by itself. A look that says nothing gets glasses, and bows with brown hair.
const GLASSES='<image href="glasses.webp?v=10" x="150" y="340" width="520" height="180"/>';
const BOWS='<image href="bows.webp?v=11" width="790" height="480"/>';
const ACC={bows:{name:'White bows',box:'0 0 340 220',art:`<svg x="0" y="20" width="140" height="170" viewBox="94 125 155 165">${BOWS}</svg><svg x="145" y="0" width="195" height="215" viewBox="525 92 190 210">${BOWS}</svg>`,on:l=>l.bows??l.hair?.[0]!=='braids'},glasses:{name:'Silver glasses',box:'140 320 540 180',art:GLASSES,on:l=>l.glasses??true}};
// Hair: what hangs behind her, and her face with the hair that falls over it
const EARS='<image href="ears.webp" y="240" width="790" height="210"/>';
const HAIR={sleek:[()=>img('sleekback',620),()=>img('faceopen',1053)+img('sleekfront',620)+EARS],
brown:[()=>img('brownback',1190),()=>img('face',1053)+img('brownfront',1190)+EARS],
braids:[()=>`<g transform="translate(0 440) scale(1 .78) translate(0 -440)">${img('braids',1300)}</g>`,()=>img('head',1053)]};
W.hair=[['sleek','Sleek black bob','70 -10 666 640'],['brown','Long brown','40 -20 726 1210'],['braids','Black braids','40 -20 726 1210']].map(([id,name,box])=>({id,name,box,colors:[['Original','#000']],d:()=>HAIR[id][0]()+HAIR[id][1]()}));

const garment=(cat,id,i)=>{const g=W[cat].find(g=>g.id===id);return g.d((g.colors[i]||g.colors[0])[1])};
function dollSVG(l,ch){const on=c=>l[c]?`<g class="${ch===c||ch==='all'?'in':''}">${drop(garment(c,...l[c]))}</g>`:'';
 // Body and clothes shrink together towards the neck, so every outfit still fits. Change BODY_W / BODY_H to resize her.
 const bare=l.top&&W.top.find(g=>g.id===l.top[0]).bare;
 const over=l.bottom&&W.bottom.find(g=>g.id===l.bottom[0]).over,arms=l.top?.[0]==='own'?'':ARMS;
 const BODY_W=.88,BODY_H=.76;
 const [behind,front]=HAIR[l.hair?.[0]]||HAIR.sleek;
 return behind()+`<g transform="translate(398 545) scale(${BODY_W} ${BODY_H}) translate(-398 -545)">${BODY+(bare?SHORTS:UNDER)+on('shoes')+(over?arms+on('bottom')+on('top'):on('bottom')+(bare?on('top')+arms:arms+on('top')))}</g>`+front()+(ACC.bows.on(l)?BOWS:'')+(ACC.glasses.on(l)?GLASSES:'')}
// shared gradients and prints live once in the page
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${DEFS()}</svg>`);
