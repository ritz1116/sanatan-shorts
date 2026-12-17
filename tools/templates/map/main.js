// ===== Jyotirlinga India-map reel =====
const W=1080,H=1920;
const ease=p=>{p=Math.min(Math.max(p,0),1);return p*p*(3-2*p)};
const K=37,CF=0.927;
const pj=(lat,lon)=>[(lon-82)*K*CF+540,(23-lat)*K+1000];
GOLDF=GOLD();
defs+=`<linearGradient id="mgx" gradientUnits="userSpaceOnUse" x1="-600" y1="0" x2="600" y2="0"><stop offset="0" stop-color="#000"/><stop offset=".32" stop-color="#fff"/><stop offset=".68" stop-color="#fff"/><stop offset="1" stop-color="#000"/></linearGradient><mask id="fadeX" maskUnits="userSpaceOnUse" x="-700" y="-1400" width="1400" height="1700"><rect x="-700" y="-1400" width="1400" height="1700" fill="url(#mgx)"/></mask>`;

// route (geographic) — t = index into temple art T[] (stotra order)
const STOPS=[
 {n:'Kedarnath',hi:'केदारनाथ',pl:'Rudraprayag, Uttarakhand',lat:30.735,lon:79.067,t:4,io:[-70,-10]},
 {n:'Kashi Vishwanath',hi:'काशी विश्वनाथ',pl:'Varanasi, Uttar Pradesh',lat:25.311,lon:83.011,t:6,io:[0,-6]},
 {n:'Baidyanath',hi:'वैद्यनाथ',pl:'Deoghar, Jharkhand',lat:24.492,lon:86.700,t:8,io:[10,-6]},
 {n:'Mahakaleshwar',hi:'महाकालेश्वर',pl:'Ujjain, Madhya Pradesh',lat:23.183,lon:75.768,t:2,io:[-40,-8],lo:[-62,-2]},
 {n:'Omkareshwar',hi:'ओंकारेश्वर',pl:'Khandwa, Madhya Pradesh',lat:22.245,lon:76.151,t:3,io:[46,14],lo:[10,2]},
 {n:'Nageshwar',hi:'नागेश्वर',pl:'Dwarka, Gujarat',lat:22.336,lon:69.087,t:9,io:[-10,-6]},
 {n:'Somnath',hi:'सोमनाथ',pl:'Prabhas Patan, Gujarat',lat:20.888,lon:70.401,t:0,io:[-24,6]},
 {n:'Trimbakeshwar',hi:'त्र्यंबकेश्वर',pl:'Nashik, Maharashtra',lat:19.932,lon:73.531,t:7,io:[-40,-6],lo:[-66,-4]},
 {n:'Bhimashankar',hi:'भीमाशंकर',pl:'Pune, Maharashtra',lat:19.072,lon:73.536,t:5,io:[-44,22]},
 {n:'Grishneshwar',hi:'घृष्णेश्वर',pl:'Ellora, Maharashtra',lat:20.025,lon:75.170,t:11,io:[30,-4]},
 {n:'Mallikarjuna',hi:'मल्लिकार्जुन',pl:'Srisailam, Andhra Pradesh',lat:16.074,lon:78.868,t:1,io:[0,-6]},
 {n:'Rameshwaram',hi:'रामेश्वरम',pl:'Ramanathapuram, Tamil Nadu',lat:9.288,lon:79.317,t:10,io:[24,-6]},
];
STOPS.forEach(s=>{[s.x,s.y]=pj(s.lat,s.lon)});
// legs: quadratic curves
const LEGS=[];for(let i=0;i<STOPS.length-1;i++){const a=STOPS[i],b=STOPS[i+1];const mx=(a.x+b.x)/2,my=(a.y+b.y)/2,dx=b.x-a.x,dy=b.y-a.y,L=Math.hypot(dx,dy);const c=[mx-dy*.18,my+dx*.18];
  const pts=[];for(let k=0;k<=60;k++){const t=k/60,u=1-t;pts.push([u*u*a.x+2*u*t*c[0]+t*t*b.x,u*u*a.y+2*u*t*c[1]+t*t*b.y])}
  let len=0;const cum=[0];for(let k=1;k<pts.length;k++){len+=Math.hypot(pts[k][0]-pts[k-1][0],pts[k][1]-pts[k-1][1]);cum.push(len)}LEGS.push({pts,cum,len})}
function legAt(L,f){const d=f*L.len;let k=1;while(k<L.cum.length-1&&L.cum[k]<d)k++;const t=(d-L.cum[k-1])/Math.max(1e-6,L.cum[k]-L.cum[k-1]);const p=L.pts[k-1],q=L.pts[k];return [p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t,q[0]-p[0]]}
// timeline
const T0=Math.max(3.4,((window.NARD||{}).intro||0)+0.7),HOLD=1.75,ZO=1.3,ENDH=Math.max(3.6,((window.NARD||{}).outro||0)+1.4);
const ARR=[],DEP=[],LD=[];let tt=T0;
const NARD=window.NARD||{};
for(let i=0;i<STOPS.length;i++){const ld=i<LEGS.length?Math.min(1.7,Math.max(.85,.5+LEGS[i].len/250)):0;const nd=NARD['s'+String(i+1).padStart(2,'0')];
  let h=HOLD;if(nd){h=i<LEGS.length?Math.max(1.5,nd+0.3-ld*0.85):Math.max(HOLD,nd+0.6)}
  ARR.push(tt);DEP.push(tt+h);tt+=h;if(i<LEGS.length){LD.push(ld);tt+=ld}}
const ENDT=tt, DUR=ENDT+ZO+ENDH;
window.TIMES={ARR,DUR,ENDT};

// ---------- map world ----------
function mtn(lat,lon,s=1){const [x,y]=pj(lat,lon);return `<g transform="translate(${fx(x)} ${fx(y)}) scale(${s})"><path d="M-22 8 L-4 -22 L6 -10 L12 -18 L28 8Z" fill="#9C8F86"/><path d="M-4 -22 L6 -10 L12 -18 L28 8 L10 8Z" fill="#7E716A"/><path d="M-4 -22 L-11 -10 L-6 -12 L-2 -8 L4 -13Z M12 -18 L8 -12 L12 -13 L16 -10Z" fill="#FFFFFF"/></g>`}
function hill(lat,lon,s=1){const [x,y]=pj(lat,lon);return `<path transform="translate(${fx(x)} ${fx(y)}) scale(${s})" d="M-16 6 Q-4 -14 8 -4 Q14 -10 20 6Z" fill="#8DAE62" stroke="#6E8F48" stroke-width="1"/>`}
function treeG(lat,lon,s=1){const [x,y]=pj(lat,lon);return `<g transform="translate(${fx(x)} ${fx(y)}) scale(${s})"><rect x="-1.2" y="-2" width="2.4" height="6" fill="#6B4A2B"/><circle cx="0" cy="-6" r="5.5" fill="#4F8A3C"/><circle cx="-2" cy="-8" r="2.2" fill="#7FB35F"/></g>`}
function dune(lat,lon){const [x,y]=pj(lat,lon);return `<path d="M${fx(x-14)} ${fx(y)} q14 -10 28 0" stroke="#C9A564" stroke-width="2.4" fill="none"/>`}
function river(ll){const p=ll.map(([a,b])=>pj(a,b));let d=`M${p[0].map(fx).join(' ')}`;for(let i=1;i<p.length;i++){const m=[(p[i-1][0]+p[i][0])/2,(p[i-1][1]+p[i][1])/2];d+=` Q${p[i-1].map(fx).join(' ')} ${m.map(fx).join(' ')}`}d+=` L${p[p.length-1].map(fx).join(' ')}`;return `<path d="${d}" stroke="#5FA9D6" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="${d}" stroke="#BFE4F5" stroke-width="1" fill="none" opacity=".8"/>`}
const RIVERS=[
 [[30.9,78.9],[29.95,78.16],[28.4,79.6],[26.45,80.33],[25.43,81.85],[25.31,83.0],[25.6,85.1],[25.3,87.3],[24.8,87.9],[22.6,88.3],[21.7,88.1]], // Ganga
 [[30.98,78.4],[29.2,77.8],[28.6,77.25],[27.2,78.0],[26.0,79.8],[25.43,81.85]], // Yamuna
 [[22.67,81.75],[23.17,79.95],[22.75,77.7],[22.24,76.15],[21.9,74.5],[21.7,72.97]], // Narmada
 [[19.93,73.53],[19.6,75.3],[19.15,77.3],[18.8,79.4],[17.67,80.89],[17.0,81.8],[16.6,82.3]], // Godavari
 [[17.92,73.66],[16.9,74.6],[16.4,77.3],[16.07,78.87],[16.5,80.6],[15.9,81.1]], // Krishna
 [[12.4,75.7],[12.4,76.7],[11.9,77.8],[11.1,78.8],[10.95,79.8]], // Kaveri
 [[27.9,94.8],[26.6,93.5],[26.2,91.7],[25.9,89.9]], // Brahmaputra
];
let mapSVG=`<rect x="-2600" y="-2400" width="7000" height="7000" fill="url(#seaPat)"/>`;
// neighbours
for(const [n,d] of Object.entries(MAPD)){if(n==='India')continue;mapSVG+=`<path d="${d}" fill="#EFE2BE" stroke="#CBB487" stroke-width="1.4" stroke-linejoin="round"/>`}
// India shadow + body
mapSVG+=`<path d="${MAPD.India}" fill="#5a3a1c" opacity=".22" transform="translate(5 7)"/>`;
mapSVG+=`<path d="${MAPD.India}" fill="url(#landG)" stroke="#7A4E25" stroke-width="2.6" stroke-linejoin="round"/>`;
mapSVG+=`<path d="${MAPD.India}" fill="none" stroke="#FFF6DC" stroke-width="1" stroke-linejoin="round" opacity=".7" transform="translate(-1 -1)"/>`;
// terrain decoration
let deco='';
[[30.0,72.0],[29.0,71.0],[27.6,71.4],[26.8,70.6],[27.2,72.6],[26.0,71.6],[28.3,73.2],[25.5,70.9],[29.6,73.6]].forEach(p=>deco+=dune(...p));
for(let lat=19.5;lat>9;lat-=1.15)deco+=hill(lat,73.95-(19.5-lat)*.17,1.05);
[[22.5,80.5],[21.6,81.6],[20.6,82.6],[23.6,84.3],[22.4,85.4],[19.6,82.1],[21.0,79.6],[18.3,81.4],[24.2,79.4],[23.0,83.3],[25.9,93.2],[26.3,92.4],[24.6,93.7],[11.4,76.6],[10.3,77.2],[14.4,75.0],[13.2,75.4],[17.2,79.8]].forEach(p=>deco+=treeG(...p,1.1));
[[34.6,76.4],[33.9,78.2],[33.0,76.9],[35.3,77.6],[32.3,77.6],[31.3,78.9],[30.7,79.7],[30.25,80.6],[34.1,74.6],[33.4,75.6],[35.6,74.9],[36.2,76.4],[35.1,79.4],[32.8,78.9],[34.6,73.9],[27.7,88.5],[27.9,92.2],[28.2,93.4],[28.4,94.6],[28.9,95.9],[28.1,96.8]].sort((a,b)=>b[0]-a[0]).forEach(p=>deco+=mtn(...p,1.25));
RIVERS.forEach(r=>deco+=river(r));
mapSVG+=deco;
// sea labels, boats, compass
const lbl=(lat,lon,t,sz=15)=>{const [x,y]=pj(lat,lon);return `<text x="${fx(x)}" y="${fx(y)}" font-family="Cinzel" font-weight="700" font-size="${sz}" fill="#2E6C93" opacity=".8" text-anchor="middle" letter-spacing="3">${t}</text>`};
mapSVG+=lbl(15.5,65.6,'ARABIAN')+lbl(14.6,65.6,'SEA')+lbl(15.5,88.6,'BAY OF')+lbl(14.6,88.6,'BENGAL')+lbl(4.5,80,'INDIAN OCEAN');
function boat(lat,lon,s=1){const [x,y]=pj(lat,lon);return `<g class="boat" transform="translate(${fx(x)} ${fx(y)}) scale(${s})"><path d="M-14 0 L14 0 L9 6 L-9 6Z" fill="#8B5A2B"/><path d="M0 0 L0 -22 L12 -3Z" fill="#FFF4E0"/><path d="M-1 -20 L-10 -3 L-1 -3Z" fill="#F2A23A"/></g>`}
mapSVG+=boat(18.4,68.6,1.3)+boat(12.3,85.6,1.3)+boat(8.0,73.5,1.1);
{const [x,y]=pj(9.2,67.2);mapSVG+=`<g transform="translate(${fx(x)} ${fx(y)})"><circle r="30" fill="#F7EBCB" stroke="#9C7A45" stroke-width="2"/><path d="M0 -40 L7 0 L0 40 L-7 0Z" fill="#B8432A"/><path d="M-40 0 L0 -7 L40 0 L0 7Z" fill="#9C7A45"/><text y="-44" font-family="Cinzel" font-weight="700" font-size="14" fill="#7A4E25" text-anchor="middle">N</text></g>`}
// route dots
let dots='';const DOTS=[];LEGS.forEach((L,i)=>{for(let d=6;d<L.len-6;d+=8.5){const p=legAt(L,d/L.len);DOTS.push({i,f:d/L.len});dots+=`<circle class="rd" cx="${fx(p[0])}" cy="${fx(p[1])}" r="2.3" fill="#B3261E" opacity="0"/>`}});
// temple icons + pins + labels
NOENV=true;let icons='',pins='';
STOPS.forEach((s,i)=>{const ix=s.x+s.io[0],iy=s.y+s.io[1]-8;
  icons+=`<g class="ic" transform-origin="${fx(ix)} ${fx(iy)}"><ellipse cx="${fx(ix)}" cy="${fx(iy+1)}" rx="26" ry="5" fill="#3a2a14" opacity=".25"/><g transform="translate(${fx(ix)} ${fx(iy)}) scale(.068)">${T[s.t]()}</g></g>`;
  pins+=`<g class="pin" transform-origin="${fx(s.x)} ${fx(s.y)}"><circle class="pg" cx="${fx(s.x)}" cy="${fx(s.y)}" r="15" fill="#FFD36B" opacity="0"/><path d="M${fx(s.x)} ${fx(s.y)} c-3 -6 -10 -11 -10 -18 a10 10 0 1 1 20 0 c0 7 -7 12 -10 18Z" fill="#E8590C" stroke="#7A2E0E" stroke-width="1.4"/><circle cx="${fx(s.x)}" cy="${fx(s.y-18)}" r="6.4" fill="#FFF4DC"/><text x="${fx(s.x)}" y="${fx(s.y-15.4)}" font-family="Mukta" font-weight="700" font-size="8.5" fill="#7A2E0E" text-anchor="middle">${i+1}</text>
  <g transform="translate(${fx(s.x+(s.lo?s.lo[0]:0))} ${fx(s.y+11+(s.lo?s.lo[1]:0))})"><rect x="${-s.n.length*3.1-7}" y="-7" width="${s.n.length*6.2+14}" height="14" rx="7" fill="#FFF8E6" stroke="#B9894A" stroke-width="1"/><text y="3.6" font-family="Mukta" font-weight="700" font-size="10" fill="#5C1F0E" text-anchor="middle">${s.n}</text></g></g>`});
NOENV=false;

// ---------- shivling insets (r=130) ----------
function face(y,s=1,col='#FFFFFF',mous=true){return `<g transform="translate(0 ${y}) scale(${s})"><path d="M-46 -40 Q0 -50 46 -40 M-46 -30 Q0 -40 46 -30 M-46 -20 Q0 -30 46 -20" stroke="${col}" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="-30" rx="6" ry="8" fill="#E3242B"/>
 <path d="M-40 -2 Q-24 -16 -8 -2 Q-24 8 -40 -2Z" fill="#FFFFFF" stroke="#111" stroke-width="2"/><path d="M8 -2 Q24 -16 40 -2 Q24 8 8 -2Z" fill="#FFFFFF" stroke="#111" stroke-width="2"/><circle cx="-24" cy="-3" r="5.5" fill="#111"/><circle cx="24" cy="-3" r="5.5" fill="#111"/>
 ${mous?`<path d="M-30 28 Q-14 16 0 26 Q14 16 30 28 Q14 22 0 32 Q-14 22 -30 28Z" fill="#1a1a1a" stroke="#fff" stroke-width="1.5"/>`:''}<path d="M-10 38 Q0 44 10 38" stroke="#C0392B" stroke-width="4" fill="none"/></g>`}
const fl=(x,y,r,c)=>`<circle cx="${fx(x)}" cy="${fx(y)}" r="${r}" fill="${c}"/><circle cx="${fx(x)}" cy="${fx(y)}" r="${r*.4}" fill="${sh(c,-.3)}"/>`;
function garlandArc(r,y0,n,cols,a0=Math.PI,a1=2*Math.PI,rr=9){let s='';for(let k=0;k<=n;k++){const a=a0+(a1-a0)*k/n;s+=fl(Math.cos(a)*r,y0+Math.sin(a)*r,rr,cols[k%cols.length])}return s}
function ring(rx,ry,y,n,cols,rr=8){let s='';for(let k=0;k<n;k++){const a=2*Math.PI*k/n;s+=fl(Math.cos(a)*rx,y+Math.sin(a)*ry,rr,cols[k%cols.length])}return s}
const MG2=['#F39C12','#F7C51E','#E8590C'];
const SV=lg([[0,'#FFFFFF'],[.5,'#C9CED6'],[1,'#7F8792']]),STONE=lg([[0,'#7a746e'],[1,'#3a3532']]),BLK=lg([[0,'#4a4a4a'],[.4,'#1a1a1a'],[1,'#050505']]),GL=GOLDF;
const SL=[];
// 0 Somnath — golden mukhota with crown
SL[0]=()=>`<ellipse cx="0" cy="80" rx="120" ry="34" fill="${GL}" ${OL}/><path d="M-70 76 Q-76 -40 0 -50 Q76 -40 70 76Z" fill="${GL}" ${OL}/>${face(14,.95,'#FFFFFF',true)}<path d="M-62 -38 L-54 -84 L-34 -56 L-18 -98 L0 -60 L18 -98 L34 -56 L54 -84 L62 -38Z" fill="${GL}" ${OL}/><circle cx="0" cy="-62" r="7" fill="#C0392B"/>${garlandArc(76,76,12,MG2,Math.PI*.05,Math.PI*.95,8)}`;
// 1 Mallikarjuna — silver kavach face, marigold arch, gold backdrop
SL[1]=()=>`<rect x="-130" y="-130" width="260" height="260" fill="${lg([[0,'#7a4a10'],[1,'#C99235']],0,0,0,1)}"/>${garlandArc(108,40,26,['#F7C51E','#E8590C','#C0392B'],Math.PI,2*Math.PI,10)}${garlandArc(92,40,20,['#FFFFFF','#F39C12'],Math.PI,2*Math.PI,7)}<ellipse cx="0" cy="88" rx="104" ry="28" fill="${GL}" ${OL}/><path d="M-56 84 Q-62 -30 0 -40 Q62 -30 56 84Z" fill="${SV}" ${OL}/>${face(18,.8,'#E9E9E9',false)}<path d="M-34 -30 L0 -74 L34 -30Z" fill="${GL}" ${OL}/>${garlandArc(58,84,10,['#C0392B','#F7C51E'],Math.PI*.05,Math.PI*.95,7)}`;
// 2 Mahakal — bhasma shringar on black linga, cobra hood, marigold crown
SL[2]=()=>`<path d="M-64 60 Q-80 -70 0 -86 Q80 -70 64 60Z" fill="#9AA0A6" ${OL}/>${[...Array(7)].map((_,k)=>`<circle cx="${-48+k*16}" cy="${-70+Math.abs(k-3)*7}" r="9" fill="#BCC2C8" ${OL}/>`).join('')}<ellipse cx="0" cy="92" rx="118" ry="30" fill="${STONE}" ${OL}/><path d="M-62 90 Q-68 -30 0 -44 Q68 -30 62 90Z" fill="${BLK}" ${OL}/>${face(20,.95,'#F4F4F4',true)}<path d="M-30 -50 Q0 -66 30 -50" stroke="#fff" stroke-width="4" fill="none"/>${garlandArc(56,-36,12,MG2,Math.PI*1.05,Math.PI*1.95,10)}${ring(64,12,84,18,['#6B2E14'],5)}`;
// 3 Omkareshwar — small rough stone linga in niche
SL[3]=()=>`<path d="M-110 130 L-110 -40 Q0 -140 110 -40 L110 130Z" fill="${lg([[0,'#8C857C'],[1,'#4E4943']])}" ${OL}/><path d="M-80 130 L-80 -20 Q0 -100 80 -20 L80 130Z" fill="#2b2420"/><ellipse cx="0" cy="96" rx="90" ry="22" fill="#5a524c"/><path d="M-50 92 Q-56 40 -24 22 Q4 6 30 26 Q56 46 48 92Z" fill="${lg([[0,'#4b4440'],[1,'#1f1b19']])}" ${OL}/>${[-60,-36,40,62].map((x,k)=>fl(x,96,8,MG2[k%3])).join('')}<path d="M-18 40 h30" stroke="#E3242B" stroke-width="3"/>`;
// 4 Kedarnath — triangular rock hump
SL[4]=()=>`<rect x="-130" y="70" width="260" height="60" fill="#5a524c"/><path d="M-112 92 Q-96 20 -40 -40 Q-6 -82 24 -60 Q70 -24 104 92Z" fill="${lg([[0,'#A08D78'],[.5,'#7A6A5A'],[1,'#4A3F35']])}" ${OL}/><path d="M-60 10 Q-30 -30 10 -50 M-20 60 Q10 10 50 -10 M30 70 Q50 40 80 40" stroke="#5a4c40" stroke-width="3" fill="none" opacity=".6"/><path d="M-30 -30 Q-10 -60 14 -62" stroke="#FFF2D0" stroke-width="5" fill="none" opacity=".5"/>${[-90,-60,60,90].map((x,k)=>fl(x,96,9,MG2[k%3])).join('')}`;
// 5 Bhimashankar — silver jalaheri filled with bilva leaves
SL[5]=()=>`<path d="M-118 20 Q-118 92 0 96 Q118 92 118 20 L132 10 L132 -2 L110 4 Q100 -46 0 -48 Q-110 -46 -118 20Z" fill="${SV}" ${OL}/><ellipse cx="-4" cy="4" rx="96" ry="40" fill="#2f3a2a"/>${[...Array(26)].map((_,k)=>{const a=k*2.4,r=12+((k*37)%70);const x=Math.cos(a)*r*1.1-4,y=4+Math.sin(a)*r*.38;return `<ellipse cx="${fx(x)}" cy="${fx(y)}" rx="13" ry="7" transform="rotate(${(k*47)%180} ${fx(x)} ${fx(y)})" fill="${k%2?'#3E8E3A':'#5FAE4A'}"/>`}).join('')}<ellipse cx="-4" cy="-4" rx="14" ry="10" fill="#151515"/>${fl(-4,-12,6,'#F39C12')}`;
// 6 Kashi — small linga in square gold-silver kund
SL[6]=()=>`<rect x="-130" y="-130" width="260" height="260" fill="#6b4a2e"/><path d="M-108 -20 L108 -20 L124 96 L-124 96Z" fill="${GL}" ${OL}/><path d="M-84 -6 L84 -6 L94 80 L-94 80Z" fill="${SV}" ${OL}/><path d="M-60 6 L60 6 L64 66 L-64 66Z" fill="#8a6a2a"/><ellipse cx="0" cy="44" rx="50" ry="14" fill="#3a3a3a"/><path d="M-18 44 Q-20 8 0 4 Q20 8 18 44Z" fill="${BLK}" ${OL}/><path d="M-14 20 h28 M-14 26 h28" stroke="#fff" stroke-width="2.5"/>${[-46,40].map((x,k)=>fl(x,36,8,MG2[k])).join('')}`;
// 7 Trimbakeshwar — black mukut with tripundra over silver jalaheri with water
SL[7]=()=>`<path d="M-120 40 Q-120 104 0 106 Q120 104 120 40 L134 30 L134 18 L112 22 Q100 -16 0 -18 Q-110 -16 -120 40Z" fill="${SV}" ${OL}/><ellipse cx="0" cy="26" rx="98" ry="34" fill="${lg([[0,'#9FD4F0'],[1,'#5C9CC4']],0,0,0,1)}"/><path d="M-54 30 Q-60 -64 0 -72 Q60 -64 54 30Z" fill="${BLK}" ${OL}/><path d="M-44 -30 Q0 -38 44 -30 M-46 -18 Q0 -26 46 -18 M-46 -6 Q0 -14 46 -6" stroke="#F4F4F4" stroke-width="5" fill="none"/><ellipse cx="0" cy="-20" rx="5" ry="7" fill="#E3242B"/>${garlandArc(26,-70,6,MG2,Math.PI,2*Math.PI,9)}`;
// 8 Baidyanath — linga within concentric flower rings
SL[8]=()=>`<rect x="-130" y="-130" width="260" height="260" fill="#8a8178"/>${ring(124,56,50,30,['#FFFFFF','#F4F4F4'],9)}${ring(104,46,48,26,['#C0392B','#E74C3C'],9)}${ring(84,36,46,22,['#2E7D32','#43A047'],9)}${ring(64,27,44,18,['#FFFFFF'],8)}${ring(46,19,42,14,['#C0392B','#F39C12'],8)}<path d="M-26 40 Q-30 -20 0 -26 Q30 -20 26 40Z" fill="${BLK}" ${OL}/><ellipse cx="0" cy="-22" rx="22" ry="8" fill="${SV}"/>${[...Array(5)].map((_,k)=>`<ellipse cx="${-16+k*8}" cy="-30" rx="8" ry="4" transform="rotate(${-60+k*30} ${-16+k*8} -30)" fill="#43A047"/>`).join('')}`;
// 9 Nageshwar — tall linga on big stone jalaheri, checkered floor
SL[9]=()=>`${[...Array(8)].map((_,r)=>[...Array(8)].map((_,c)=>`<rect x="${-130+c*34}" y="${40+r*20}" width="34" height="20" fill="${(r+c)%2?'#1d1d1d':'#F2F2F2'}"/>`).join('')).join('')}<rect x="-130" y="-130" width="260" height="170" fill="#C9C1B4"/><path d="M-116 60 Q-116 100 0 102 Q116 100 116 60 L132 52 L132 40 L110 44 Q100 18 0 16 Q-110 18 -116 60Z" fill="${STONE}" ${OL}/><path d="M-40 46 L-40 -60 Q-40 -96 0 -98 Q40 -96 40 -60 L40 46Z" fill="${lg([[0,'#8C7A6A'],[.45,'#5A4A3E'],[1,'#2E241E']])}" ${OL}/><path d="M-38 -30 h76 M-38 -20 h76 M-38 -10 h76" stroke="#F4F4F4" stroke-width="4"/><ellipse cx="0" cy="-20" rx="5" ry="7" fill="#E3242B"/>`;
// 10 Rameshwaram — garlanded shringar, gold crown, red cloth
SL[10]=()=>`<rect x="-130" y="-130" width="260" height="260" fill="#3a1a10"/>${[-100,-82,82,100].map((x,k)=>[...Array(14)].map((_,j)=>fl(x+Math.sin(j*.6)*4,-120+j*18,8,k%2?'#FFFFFF':'#C0392B')).join('')).join('')}<path d="M-64 130 L-56 -10 L56 -10 L64 130Z" fill="${lg([[0,'#E3242B'],[1,'#8E1B10']])}" ${OL}/><path d="M-44 0 Q-48 -80 0 -88 Q48 -80 44 0Z" fill="${GL}" ${OL}/>${face(-36,.62,'#FFFFFF',true)}<path d="M-40 -80 L-34 -118 L-18 -94 L0 -126 L18 -94 L34 -118 L40 -80Z" fill="${GL}" ${OL}/>${garlandArc(48,10,12,['#FFFFFF','#F7C51E'],Math.PI*.1,Math.PI*.9,7)}`;
// 11 Grishneshwar — spiral flower rings, dark linga with silver face
SL[11]=()=>`<rect x="-130" y="-130" width="260" height="260" fill="#5a3a2a"/>${ring(128,60,60,30,['#E91E63','#F06292'],10)}${ring(108,50,56,26,['#111111','#333333'],9)}${ring(90,42,52,24,['#FFFFFF'],9)}${ring(72,33,48,20,['#C0392B','#E74C3C'],9)}${ring(54,25,44,16,['#F7C51E'],8)}<path d="M-34 44 Q-40 -60 0 -70 Q40 -60 34 44Z" fill="${BLK}" ${OL}/><path d="M-26 -10 Q-28 -56 0 -60 Q28 -56 26 -10Z" fill="${SV}" ${OL}/>${face(-30,.44,'#FFFFFF',false)}${garlandArc(30,-64,6,['#C0392B','#F7C51E'],Math.PI,2*Math.PI,7)}`;
function inset(i){return `<g><clipPath id="ci${i}"><circle r="128"/></clipPath><circle r="140" fill="${GOLDF}" ${OL}/><circle r="128" fill="${rg([[0,'#6a3018'],[1,'#1a0804']])}"/><g clip-path="url(#ci${i})"><circle cx="0" cy="-10" r="120" fill="${rg([[0,'#FFD27A',.35],[1,'#FFD27A',0]])}"/>${SL[i]()}</g><circle r="128" fill="none" stroke="#7A4B0C" stroke-width="3"/>
 <g transform="translate(0 150)"><rect x="-58" y="-18" width="116" height="34" rx="17" fill="#7A1E12" stroke="#F3C64A" stroke-width="2"/><text y="8" font-family="Rozha" font-size="24" fill="#FFE6A8" text-anchor="middle">दर्शन</text></g></g>`}

// ---------- cards ----------
const STOP_X=500;let rays='';for(let k=0;k<16;k++)rays+=`<path d="M0 0 L${fx(900*Math.cos(k*Math.PI/8-.06))} ${fx(900*Math.sin(k*Math.PI/8-.06))} L${fx(900*Math.cos(k*Math.PI/8+.06))} ${fx(900*Math.sin(k*Math.PI/8+.06))}Z" fill="#FFFFFF" opacity=".22"/>`;
const SKYD=lg([[0,'#8EC9EC'],[.6,'#DCEFF7'],[1,'#FFF1D6']],0,0,0,1);
const CARDBG=lg([[0,'#FFF9EC'],[1,'#F6E6C4']],0,0,0,1);
const NAMEG=lg([[0,'#C2410C'],[1,'#7A1E12']],0,0,0,1);
let cards='';
STOPS.forEach((s,i)=>{cards+=`<g class="card" opacity="0" transform-origin="540 640">
 <rect x="56" y="168" width="968" height="930" rx="40" fill="#5a2a12" opacity=".35" transform="translate(6 10)"/>
 <rect x="56" y="168" width="968" height="930" rx="40" fill="${CARDBG}" stroke="#7A1E12" stroke-width="6"/>
 <rect x="72" y="184" width="936" height="898" rx="30" fill="none" stroke="#D9A441" stroke-width="2.5"/>
 <text x="540" y="238" font-family="Cinzel" font-weight="700" font-size="30" letter-spacing="8" fill="#B07C12" text-anchor="middle">${String(i+1).padStart(2,'0')} / 12</text>
 <text x="540" y="350" font-family="Rozha" font-size="${s.hi.length>9?104:118}" fill="${NAMEG}" stroke="#F3D27A" stroke-width="1.2" text-anchor="middle">${s.hi}</text>
 <g transform="translate(540 382)"><line x1="-230" y1="0" x2="-30" y2="0" stroke="#D9A441" stroke-width="2"/><line x1="30" y1="0" x2="230" y2="0" stroke="#D9A441" stroke-width="2"/><path d="M0 -10 l10 10 l-10 10 l-10 -10z" fill="#D9A441"/></g>
 <text x="540" y="430" font-family="Mukta" font-weight="500" font-size="36" fill="#5C1F0E" text-anchor="middle">${s.n}  •  ${s.pl}</text>
 <clipPath id="cw${i}"><rect x="96" y="462" width="888" height="596" rx="24"/></clipPath>
 <g clip-path="url(#cw${i})"><rect x="96" y="462" width="888" height="596" fill="${SKYD}"/><g class="cray" transform="translate(${STOP_X} 760)">${rays}</g>
  <rect x="96" y="1010" width="888" height="60" fill="${lg([[0,'#B7C98A'],[1,'#8FA860']],0,0,0,1)}"/>
  <g transform="translate(${STOP_X} 1018) scale(.6)">${T[s.t]()}</g></g>
 <rect x="96" y="462" width="888" height="596" rx="24" fill="none" stroke="#7A1E12" stroke-width="3"/>
 <g transform="translate(858 915) scale(.9)">${inset(s.t)}</g>
</g>`});
