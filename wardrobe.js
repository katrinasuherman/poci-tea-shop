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
const button=(x,y,r=6,c='#fffaf0')=>`<circle cx="${x+1}" cy="${y+2}" r="${r}" fill="#000" opacity=".3"/><circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="#0005"/><circle cx="${x-r*.3}" cy="${y-r*.35}" r="${r*.3}" fill="#fff" opacity=".85"/>`;
// scalloped lace along a curve y=f(x)
function lace(x0,x1,f,n,h,c='#fffaf2'){let s='',w=(x1-x0)/n;for(let i=0;i<n;i++){const x=x0+w*(i+.5),y=f(x);s+=`<ellipse cx="${x.toFixed(1)}" cy="${(y+h*.35).toFixed(1)}" rx="${(w*.56).toFixed(1)}" ry="${h*.62}" fill="${c}" stroke="#0003" stroke-width="1"/><circle cx="${x.toFixed(1)}" cy="${(y+h*.5).toFixed(1)}" r="${h*.17}" fill="#0003"/>`}return s}
const DEFS=()=>`<defs>
<linearGradient id="round"><stop stop-color="#14040c" stop-opacity=".42"/><stop offset=".2" stop-color="#14040c" stop-opacity=".1"/><stop offset=".38" stop-color="#fff" stop-opacity=".2"/><stop offset=".62" stop-color="#fff" stop-opacity="0"/><stop offset=".82" stop-color="#14040c" stop-opacity=".12"/><stop offset="1" stop-color="#14040c" stop-opacity=".44"/></linearGradient>
<linearGradient id="skin" x1="0" x2="1"><stop stop-color="#d99f80"/><stop offset=".22" stop-color="#f3cfb4"/><stop offset=".45" stop-color="#fde6d3"/><stop offset=".75" stop-color="#f6d3b9"/><stop offset="1" stop-color="#d59a7b"/></linearGradient>
<linearGradient id="neck" x1="0" y1="0" x2="0" y2="1"><stop offset=".1" stop-color="#8a4a34" stop-opacity=".75"/><stop offset=".8" stop-color="#8a4a34" stop-opacity="0"/></linearGradient>
<linearGradient id="shine"><stop offset=".1" stop-color="#fff" stop-opacity="0"/><stop offset=".3" stop-color="#fff" stop-opacity=".65"/><stop offset=".42" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".4"/></linearGradient>
<pattern id="weave" width="5" height="5" patternUnits="userSpaceOnUse"><path d="M0 1h5M0 3.5h5" stroke="#000" stroke-opacity=".07"/><path d="M1 0v5M3.5 0v5" stroke="#fff" stroke-opacity=".09"/></pattern>
<pattern id="rib" width="8" height="8" patternUnits="userSpaceOnUse"><path d="M1.5 0v8" stroke="#000" stroke-opacity=".28" stroke-width="2.4"/><path d="M5 0v8" stroke="#fff" stroke-opacity=".2" stroke-width="2.4"/></pattern>
<pattern id="knit" width="10" height="10" patternUnits="userSpaceOnUse"><path d="M0 1l5 6 5-6M0 -9l5 6 5-6" fill="none" stroke="#000" stroke-opacity=".17" stroke-width="2"/><path d="M0 4l5 6 5-6" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="1.5"/></pattern>
<pattern id="cord" width="9" height="9" patternUnits="userSpaceOnUse"><path d="M1 0v9" stroke="#000" stroke-opacity=".3" stroke-width="2"/><path d="M5 0v9" stroke="#fff" stroke-opacity=".18" stroke-width="3"/></pattern>
<pattern id="denim" width="6" height="6" patternUnits="userSpaceOnUse"><path d="M-1 1l2-2M0 6l6-6M5 7l2-2" stroke="#fff" stroke-opacity=".2" stroke-width="1.3"/></pattern>
<pattern id="plaid" width="64" height="64" patternUnits="userSpaceOnUse"><path d="M16 0v64M0 16h64" stroke="#000" stroke-opacity=".34" stroke-width="18"/><path d="M42 0v64M0 42h64" stroke="#fff" stroke-opacity=".6" stroke-width="3"/><path d="M52 0v64M0 52h64" stroke="#ffd45c" stroke-opacity=".6" stroke-width="2.5"/></pattern>
<pattern id="posy" width="58" height="66" patternUnits="userSpaceOnUse">${[[15,17],[44,50]].map(([x,y])=>[0,72,144,216,288].map(a=>`<ellipse cx="${x}" cy="${y-7}" rx="4.6" ry="6.4" fill="#fff8ee" transform="rotate(${a} ${x} ${y})"/>`).join('')+`<circle cx="${x}" cy="${y}" r="3.6" fill="#f2b632"/>`).join('')}<path d="M42 16q6-8 12-4M12 50q6-8 12-4" stroke="#fff8ee" stroke-width="2.5" fill="none" stroke-opacity=".7"/></pattern>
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

const img=(n,h)=>`<image href="${n}.webp" width="790" height="${h}"/>`;
const sleeveLong='M336 602C300 600 284 634 278 676C270 735 255 800 243 872L288 882C302 820 318 770 330 712L340 660Z';
const tee=(hem,w=0)=>S([[366,580],[350,592,338,596,326,602],[304,616,312,660,326,704],[334,745,330,800,320-w,hem],[350,hem+10,380,hem+10,398,hem+10]]);
const collarRib=(c)=>P('M364 578C372 606 424 606 432 578L440 586C434 622 362 622 356 586Z',c,{over:'<rect x="350" y="570" width="100" height="60" fill="url(#rib)"/>'});

const photo=(n,x,y,w,h)=>`<image href="${n}.webp" x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="none"/>`;

const W={top:[
{id:'sun',name:'Ribbon sundress',box:'220 580 356 545',colors:[['Original','#efe6dd']],bare:1,d:()=>photo('sun',225,590,346,525)},
{id:'pink',name:'Pink pinafore',box:'220 580 356 450',colors:[['Original','#f0b3bb']],bare:1,d:()=>photo('pink',235,590,326,430)},
{id:'polka',name:'Polka dot dress',box:'220 585 356 475',colors:[['Original','#ffffff']],bare:1,d:()=>photo('polka',220,590,356,460)},
{id:'crop',name:'Lace crop top',box:'280 585 236 210',colors:[['Original','#f1eeec']],bare:1,d:()=>photo('crop',310,590,176,195)},

{id:'own',name:'Cat dress',box:'190 530 420 550',colors:[['Original','#5f7fae']],d:()=>img('dress',1053)+lace(258,566,()=>1048,15,22,'#8d9cba')+line('M260 1049H565',6,'#6f80a3',1)+stitch('M262 1049H563')},
{id:'lace',name:'Lace cami',bare:1,box:'250 590 296 355',colors:[['Original','#ece8e6']],d:()=>both(line('M358 654L346 604',6,'#f3efed',1)+line('M361 654L349 604',1.2,'#000',.2))+photo('cami',270,600,260,345)},
{id:'blouse',name:'Puff blouse',box:'210 550 376 350',colors:[['Cream','#fff3e0'],['Cherry','#c22b3a'],['Lilac','#b7a2e8'],['Ink','#2e2a3d']],d:c=>
 P(S([[368,580],[350,592,340,596,326,604],[306,620,316,670,330,706],[340,750,342,775,338,800],[330,830,322,850,318,868],[350,880,380,880,398,880]]),c,{folds:'M352 700q10 60 2 110M444 700q-10 60-2 110M346 830l-6 40M374 820v50M424 820v50M450 830l6 40'})
 +line('M340 803Q398 814 456 803',5,'#000',.18)
 +both(P('M334 600C286 590 250 640 252 690C254 726 284 742 318 728C334 712 338 660 336 620Z',c,{folds:'M322 612q-40 30-44 100M334 630q-26 30-30 86M300 606q-40 30-36 90',fw:7})+P('M262 716Q290 744 326 722L324 742Q292 762 264 736Z',c,{plain:1})+lace(264,325,x=>742+Math.sin((x-262)/64*3.1)*9,6,13)
 +P('M398 588C380 574 366 574 362 582C340 600 338 630 356 644C380 650 398 630 398 600Z','#fffaf2',{folds:'M350 634q30 8 44-20',fo:.1}))
 +[660,705,750,795,840].map(y=>button(398,y,6,'#c22b3a')).join('')},
{id:'stripe',name:'Striped jumper',box:'210 550 376 350',colors:[['Red','#c22b3a'],['Marigold','#e5a11f'],['Blue','#39599b'],['Pink','#ee86ae']],d:c=>{
 const st=(a,b)=>Array.from({length:9},(_,i)=>`<path d="M200 ${a+i*36}q198 ${b} 396 0" stroke="#fff6e8" stroke-width="17" fill="none"/>`).join('');const k='<rect x="200" y="560" width="400" height="360" fill="url(#knit)"/>';
 return P(tee(856,10),c,{plain:1,print:st(630,20)+k,folds:'M340 720q14 60 0 120M452 700q-12 70 2 140',fw:11})
 +P(S([[398,858],[380,858,350,858,308,846],[310,874],[330,880,360,884,398,884]]),c,{plain:1,over:'<rect x="300" y="840" width="200" height="50" fill="url(#rib)"/>'})
 +both(P(sleeveLong,c,{plain:1,print:`<g transform="rotate(10 290 740)">${st(628,0)}</g>`+k,folds:'M322 640q-20 50-24 90M300 780q-12 10-34 8'})+P('M240 858L290 868L286 898Q260 900 236 886Z',c,{plain:1,over:'<rect x="230" y="850" width="70" height="60" fill="url(#rib)"/>'}))+collarRib(c)}},
{id:'cardi',name:'Daisy cardigan',box:'210 550 376 350',colors:[['Butter','#f3d06b'],['Mint','#8fd0bd'],['Coral','#ef7b67'],['Plum','#70406c']],d:c=>{
 const k='<rect x="200" y="560" width="400" height="360" fill="url(#knit)"/>',dz=(x,y,s=1)=>`<g transform="translate(${x} ${y}) scale(${s})">${[0,60,120,180,240,300].map(a=>`<ellipse cy="-11" rx="6" ry="9" fill="#fff" stroke="#0002" transform="rotate(${a})"/>`).join('')}<circle r="6" fill="#e59a1a"/></g>`;
 return P(tee(850),'#fffaf2')+both(P('M352 592C338 596 326 598 318 606C302 640 320 690 326 720C332 770 322 820 312 862Q350 878 390 874L392 700Q372 650 360 590Z',c,{plain:1,print:k,folds:'M340 720q10 60 2 130M366 740q4 60 0 120'})
 +P(sleeveLong,c,{plain:1,print:k,folds:'M322 640q-20 50-24 90M300 780q-12 10-34 8'})+P('M240 858L290 868L286 894Q260 898 237 884Z',c,{plain:1,over:'<rect x="230" y="850" width="70" height="60" fill="url(#rib)"/>'})
 +`<path d="M358 590Q374 654 392 700V876" fill="none" stroke="${c}" stroke-width="13"/><path d="M358 590Q374 654 392 700V876" fill="none" stroke="#000" stroke-opacity=".22" stroke-width="13" stroke-dasharray="2.5 5"/>`+dz(346,742)+dz(336,822,.85)+dz(282,742,.7))+[728,772,816,858].map(y=>button(398,y,7,'#b3202c')).join('')}},
{id:'tee',name:'Cherry tee',box:'210 550 376 350',colors:[['White','#fffaf4'],['Pink','#f59ac0'],['Black','#29242e'],['Sky','#8fbbe6']],d:c=>
 P(tee(860,8),c,{folds:'M334 720q18 50 4 120M462 720q-18 50-4 120M380 800q-10 30-30 44'})+both(P('M334 600C296 600 280 640 266 718L322 734C334 700 338 660 338 630Z',c,{folds:'M322 630q-18 40-24 84'})+stitch('M269 708L323 724','#888',1.6))+collarRib(c)
 +`<path d="M378 742Q384 700 412 684Q416 716 420 734" fill="none" stroke="#2f7a3d" stroke-width="5" stroke-linecap="round"/><path d="M412 685q22-22 40-6q-18 18-40 6z" fill="#3f9a4d"/>`+[[376,754],[421,748]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="17" fill="#d0202f"/><path d="M${x-9} ${y-4}q2-7 9-8" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".85"/>`).join('')},
{id:'cami',name:'Ruffle cami',box:'250 580 296 320',colors:[['Rose','#e66a93'],['White','#fff6ee'],['Violet','#7a63c0'],['Black','#29242e']],d:c=>
 both(line('M352 648L338 602',9,c,1)+line('M352 648L338 602',9,'#000',.1))+P(S([[350,642],[340,660,334,670,326,690],[338,740,342,770,340,790],[332,830,320,850,312,872],[350,884,380,884,398,884]]),c,{folds:'M352 800q-12 40-18 74M380 800v80M416 800v80M444 800q12 40 18 74'})
 +P(S([[348,640],[330,670,322,690,322,712],[334,724,340,704,352,714],[362,728,374,712,384,722],[390,728,394,726,398,722]]),c,{folds:'M352 656q-8 30-4 56M382 656q-2 40 2 60M414 656q2 40-2 60M444 656q8 30 4 56',fw:7})
 +P(S([[337,778],[337,796],[360,802,380,802,398,802]]),'#2a1020',{plain:1})+both('<path d="M398 790C378 770 362 776 364 792C366 808 384 806 398 792Z" fill="#2a1020" stroke="#fff4" stroke-width="1.5"/>')+'<circle cx="398" cy="791" r="7" fill="#b3202c"/>'}],
bottom:[
{id:'laceskirt',name:'Lace ruffle skirt',over:1,box:'205 760 386 300',colors:[['Original','#f1eeec']],d:()=>photo('laceskirt',215,772,366,278)},

{id:'denim',name:'Frayed denim mini',box:'255 780 286 280',colors:[['Original','#38415a']],d:()=>`<path d="M290 960H506L512 1034${Array.from({length:8},(_,i)=>`q-14 ${i%2?14:6} -28.5 0`).join('')}Z" fill="url(#net)"/>`+photo('denim',260,790,276,220)},
{id:'pleat',name:'Pleated plaid',box:'220 760 356 370',colors:[['Red','#c22b3a'],['Blue','#3a5fa0'],['Moss','#5f7f3c'],['Grape','#7c4b97']],d:c=>{
 let pl='';for(let i=-5;i<=5;i++)pl+=`M${398+i*20} 812L${398+i*31} 1120`;
 return P(S([[336,802],[310,880,270,990,246,1082],[256,1092,276,1092,280,1088],[300,1100,310,1100,318,1096],[340,1106,350,1104,358,1101],[378,1108,390,1106,398,1104]]),c,{print:'<rect x="200" y="760" width="400" height="380" fill="url(#plaid)"/>',folds:pl,fo:.45,fw:8,over:line(pl,1.6,'#000',.4)})+P(S([[338,784],[334,812],[360,820,380,820,398,820]]),c,{over:'<rect x="320" y="770" width="160" height="60" fill="#0003"/>'})+button(352,801)+button(444,801)}},
{id:'tulle',name:'Tulle skirt',box:'170 760 456 480',colors:[['Pink','#f7b3cd'],['White','#fff8f4'],['Lilac','#b5a1ea'],['Midnight','#3a3560']],d:c=>{
 const tier=(y,h,a,b,n)=>{const q=S([[398-a,y],[398-a-30,y+h*.4,398-b,y+h*.7,398-b-8,y+h],...Array.from({length:n},(_,i)=>{const x0=398-b-8,w=(b+8)/n,x=x0+w*i;return [x+w*.25,y+h+20,x+w*.75,y+h+20,x+w,y+h+(i%2?4:8)]})]);let f='';for(let i=-n;i<=n;i++)f+=`M${398+i*a/n*.95} ${y+10}Q${398+i*b/n*.9} ${y+h*.5} ${398+i*b/n} ${y+h}`;return `<g opacity=".95">${P(q,c,{plain:1,folds:f,fo:.2,fw:8,over:line(f,1.3,'#fff',.5)})}</g>`};
 return tier(1010,190,136,196,7)+tier(905,170,98,166,6)+tier(805,150,60,126,5)+P(S([[338,784],[335,812],[360,820,380,820,398,820]]),c,{plain:1})+line('M336 800Q398 812 460 800',3,'#fff',.6)}},
{id:'jeans',name:'Wide jeans',box:'260 770 276 800',colors:[['Denim','#4a6fa8'],['Indigo','#27304f'],['Black','#34323c'],['Ecru','#ead9bb'],['Cherry','#b12c39']],d:c=>{
 const t='#f0b64c';return both(P('M334 800C316 880 306 1000 300 1140C296 1280 290 1400 284 1520Q340 1538 388 1522C390 1380 394 1180 398 960L398 800Z',c,{plain:1,print:'<rect x="260" y="780" width="280" height="760" fill="url(#denim)"/>',folds:'M392 960q-30 10-50 2M390 985q-20 20-46 20M340 1160q20 40 10 90M366 1260q-8 120 2 240M318 1340q-4 90-12 170',fw:11})+stitch('M287 1508Q340 1524 386 1510',t)+stitch('M308 1120C304 1280 298 1400 292 1505',t,1.6)+line('M328 846Q346 876 372 826',2.5,'#000',.4)+stitch('M326 852Q348 884 378 828',t,1.8))
 +P(S([[338,784],[332,816],[360,824,380,824,398,824]]),c,{plain:1,print:'<rect x="300" y="770" width="200" height="60" fill="url(#denim)"/>'})+stitch('M335 811Q398 823 461 811',t,1.6)+line('M398 824V955',2.5,'#000',.45)+stitch('M416 824V900Q414 930 400 938',t,1.8)+both(P('M352 782h10v40h-10z',c,{plain:1}))+button(398,804,7,'#d8a04a')}},
{id:'bloom',name:'Lace bloomers',box:'270 770 256 270',colors:[['Cream','#fff3e0'],['Pink','#f59ac0'],['Blue','#6f93cf'],['Black','#29242e']],d:c=>
 both(P('M336 800C310 850 296 920 304 968Q350 990 392 972L398 930V800Z',c,{folds:'M338 816q-20 70-18 150M360 820q-8 70-10 150M382 820q-6 60-4 140',fw:8})+P('M304 958Q350 982 393 962L392 980Q350 1000 306 976Z','#2a1020',{plain:1})+lace(305,393,x=>980+Math.sin((x-305)/88*3.1)*10,8,20)+'<path d="M312 968q-18-14-22 0q4 12 22 0q18-14 22 0q-4 12-22 0z" fill="#2a1020"/>')+P(S([[338,784],[334,812],[360,820,380,820,398,820]]),c)+line('M398 820V925',2,'#000',.25)},
{id:'posy',name:'Posy midi',box:'210 770 376 620',colors:[['Navy','#2f3f78'],['Cherry','#bb2a38'],['Marigold','#dd9a22'],['Teal','#1f7f80']],d:c=>
 P(S([[336,802],[300,900,262,1150,246,1320],[270,1342,300,1338,322,1344],[350,1356,376,1350,398,1350]]),c,{print:'<rect x="200" y="780" width="400" height="600" fill="url(#posy)"/>',folds:'M350 830Q320 1080 296 1330M378 830Q366 1080 356 1340M418 830Q430 1080 440 1340M446 830Q476 1080 500 1330',fw:15})+P(S([[398,1334],[376,1334,350,1340,322,1328],[300,1322,270,1326,247,1304],[240,1342],[270,1362,300,1354,322,1364],[350,1374,370,1366,398,1368]]),c,{folds:'M280 1310v50M330 1320v50M380 1330v40M430 1330v40M480 1320v40M520 1310v40'})+P(S([[338,784],[334,812],[360,820,380,820,398,820]]),c)},
{id:'cord',name:'Cord button skirt',box:'240 770 316 330',colors:[['Rust','#b4552d'],['Mustard','#cf9427'],['Pine','#2f6a56'],['Lilac','#a992dd']],d:c=>
 P(S([[335,800],[318,880,290,980,280,1058],[320,1074,360,1078,398,1078]]),c,{plain:1,print:'<rect x="240" y="780" width="320" height="320" fill="url(#cord)"/>',folds:'M340 900q-10 80-22 160M456 900q10 80 22 160'})+both(P('M318 900L368 908L366 966Q340 978 310 958Z',c,{plain:1,print:'<rect x="300" y="880" width="80" height="100" fill="url(#cord)"/>'})+stitch('M323 908L363 914'))+P(S([[338,784],[333,814],[360,822,380,822,398,822]]),c,{plain:1})+line('M398 822V1078',2.5,'#000',.4)+[803,860,915,970,1025].map(y=>button(398,y,7.5)).join('')+stitch(`M284 1046Q398 1076 512 1046`)}],
shoes:[
{id:'slouch',name:'Slouch socks and cream shoes',box:'285 1360 226 270',colors:[['Original','#e9d8c4']],d:()=>both(photo('slouch',300,1362,110,263))},
{id:'sneaker',name:'Black sneakers',box:'295 1455 206 175',colors:[['Original','#2b2325']],d:()=>both(P('M346 1488L388 1488L387 1572L344 1572Z','#fbf7f2',{plain:1,over:'<rect x="330" y="1480" width="70" height="100" fill="url(#rib)" opacity=".5"/>'})+photo('sneaker',310,1535,90,90))},
{id:'frill',name:'Frilly ankle socks',box:'285 1420 226 210',colors:[['Original','#f4efec']],d:()=>both(photo('frill',300,1420,110,205))},

{id:'lacesock',name:'Lace socks and Mary Janes',box:'285 1215 226 420',colors:[['Original','#1c1a1c']],d:()=>both(photo('maryjane',290,1220,120,405))},
{id:'mary',name:'Mary Janes',box:'300 1420 196 210',colors:[['Cherry','#b3202c'],['Black','#25202a'],['Pink','#f08fb4'],['White','#fff8f2']],d:c=>both(
 P('M345 1462L389 1462L386 1560L346 1560Z','#fffaf4',{plain:1,over:'<rect x="330" y="1450" width="70" height="120" fill="url(#rib)" opacity=".5"/>'})+lace(343,391,()=>1458,6,17)
 +P('M344 1540C340 1558 322 1570 320 1592C320 1606 336 1608 356 1608C378 1608 391 1606 391 1592L389 1540C384 1566 350 1566 344 1540Z',c,{plain:1})+P('M320 1596Q356 1610 391 1596V1612Q356 1622 321 1612Z','#2a1a1c',{plain:1})
 +`<path d="M341 1546Q366 1562 390 1546" fill="none" stroke="${c}" stroke-width="10"/><path d="M341 1543Q366 1558 390 1543" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2"/>`+button(346,1548,5,'#f2d27a')+'<ellipse cx="341" cy="1582" rx="11" ry="6" fill="#fff" opacity=".5" transform="rotate(-28 341 1582)"/>')},
{id:'boots',name:'Lace-up boots',box:'290 1320 216 310',colors:[['Black','#25202a'],['Cherry','#a31d2a'],['Tan','#a8693a'],['White','#f7f0ea']],d:c=>both(
 P('M338 1350C344 1420 344 1480 342 1530C336 1552 318 1562 316 1590L392 1590L394 1350Q366 1342 338 1350Z',c,{plain:1,folds:'M346 1500q20 12 44 2M344 1526q22 12 46 4'})+P('M314 1584H393V1620H316Q312 1602 314 1584Z','#1b161c',{plain:1,over:'<path d="M318 1612h74" stroke="#fff" stroke-opacity=".25" stroke-width="8" stroke-dasharray="8 6"/>'})+stitch('M318 1580H391','#f0d070')
 +[1372,1400,1428,1456,1484,1512].map(y=>line(`M354 ${y}L380 ${y+16}M380 ${y}L354 ${y+16}`,3.6,'#fff3e0',.95)).join('')+'<path d="M367 1372q-26-20-24 0q4 12 24 0q26-20 24 0q-4 12-24 0l-12 26M367 1372l13 26" fill="none" stroke="#fff3e0" stroke-width="4"/>')},
{id:'kicks',name:'High-tops',box:'290 1330 216 300',colors:[['Pink','#ee7fa9'],['Blue','#3f66ad'],['Marigold','#e5a11f'],['Black','#29242e']],d:c=>both(
 P('M341 1360L392 1360L388 1500L345 1500Z','#fffaf4',{plain:1,print:`<path d="M330 1376h70M330 1398h70" stroke="${c}" stroke-width="10"/>`,over:'<rect x="330" y="1350" width="70" height="160" fill="url(#rib)" opacity=".55"/>'})
 +P('M339 1466C342 1510 340 1536 334 1550C322 1562 314 1574 314 1594L393 1594L393 1466Q366 1478 339 1466Z',c)+P('M314 1598C312 1566 336 1560 350 1572Q360 1584 358 1598Z','#fffaf4',{plain:1})+P('M312 1590H394V1616H318Q312 1606 312 1590Z','#fffaf4',{plain:1,over:`<path d="M312 1598h84" stroke="${c}" stroke-width="3.5"/>`})
 +[1486,1506,1526,1546].map(y=>line(`M352 ${y}Q366 ${y+8} 382 ${y}`,5,'#fff',1)).join(''))},
{id:'wellies',name:'Rain boots',box:'290 1290 216 340',colors:[['Yellow','#f0b91e'],['Red','#c72435'],['Blue','#3d68b5'],['Pink','#f08fb4']],d:c=>both(
 P('M332 1330C338 1420 340 1480 338 1530C332 1552 316 1562 315 1592L393 1592L397 1330Q364 1320 332 1330Z',c,{plain:1,sh:'shine'})+P('M329 1316Q364 1306 399 1316V1342Q364 1332 330 1342Z',c,{plain:1})+P('M313 1588Q354 1598 394 1588V1616H316Q312 1602 313 1588Z','#fff6e6',{plain:1})+line('M342 1526q22 12 48 2',4,'#000',.2)+'<ellipse cx="336" cy="1572" rx="11" ry="6" fill="#fff" opacity=".7" transform="rotate(-30 336 1572)"/>')},
{id:'ballet',name:'Ribbon flats',box:'300 1330 196 290',colors:[['Pink','#f19dbb'],['Black','#29242e'],['Ivory','#fbeeda'],['Violet','#8a72cc']],d:c=>both(
 `<g fill="none" stroke="${c}" stroke-width="8" stroke-linecap="round"><path d="M349 1552L387 1500M385 1552L348 1500M348 1500L389 1446M387 1500L345 1446M344 1440L391 1392M390 1440L342 1392"/></g><path d="M349 1552L387 1500M348 1500L389 1446M344 1440L391 1392" stroke="#fff" stroke-opacity=".4" stroke-width="2" fill="none"/>`+`<path d="M366 1390q-30-24-30-2q4 16 30 2q30-24 30-2q-4 16-30 2l-12 30M366 1390l12 30" fill="${c}" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>`
 +P('M346 1546C340 1562 326 1574 325 1594C328 1610 384 1612 389 1594L387 1546C384 1586 350 1586 346 1546Z',c,{plain:1,sh:'shine'}))}]};

const garment=(cat,id,i)=>{const g=W[cat].find(g=>g.id===id);return g.d((g.colors[i]||g.colors[0])[1])};
function dollSVG(l,ch){const on=c=>l[c]?`<g class="${ch===c||ch==='all'?'in':''}">${drop(garment(c,...l[c]))}</g>`:'';
 // Body and clothes shrink together towards the neck, so every outfit still fits. Change BODY_W / BODY_H to resize her.
 const bare=l.top&&W.top.find(g=>g.id===l.top[0]).bare;
 const over=l.bottom&&W.bottom.find(g=>g.id===l.bottom[0]).over,arms=l.top?.[0]==='own'?'':ARMS;
 const BODY_W=.88,BODY_H=.76;
 return `<g transform="translate(0 440) scale(1 .78) translate(0 -440)">${img('braids',1300)}</g><g transform="translate(398 545) scale(${BODY_W} ${BODY_H}) translate(-398 -545)">${BODY+(bare?SHORTS:UNDER)+on('shoes')+(over?arms+on('bottom')+on('top'):on('bottom')+(bare?on('top')+arms:arms+on('top')))}</g>`+img('head',1053)}
// shared gradients and prints live once in the page
document.body.insertAdjacentHTML('afterbegin',`<svg width="0" height="0" style="position:absolute" aria-hidden="true">${DEFS()}</svg>`);
