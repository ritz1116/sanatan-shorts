let defs='', gid=0;
const fx=n=>+n.toFixed(1);
function lg(stops,x1=0,y1=0,x2=1,y2=0){const id='g'+(gid++);defs+=`<linearGradient id="${id}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}">${stops.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2]??1}"/>`).join('')}</linearGradient>`;return `url(#${id})`}
function rg(stops,cx=.5,cy=.5,r=.5){const id='g'+(gid++);defs+=`<radialGradient id="${id}" cx="${cx}" cy="${cy}" r="${r}">${stops.map(s=>`<stop offset="${s[0]}" stop-color="${s[1]}" stop-opacity="${s[2]??1}"/>`).join('')}</radialGradient>`;return `url(#${id})`}
function hx(c){c=c.replace('#','');return [0,2,4].map(i=>parseInt(c.substr(i,2),16))}
function sh(c,f){let [r,g,b]=hx(c);const m=v=>Math.round(f>=0?v+(255-v)*f:v*(1+f));return '#'+[m(r),m(g),m(b)].map(v=>Math.max(0,Math.min(255,v)).toString(16).padStart(2,'0')).join('')}
// side-lit material: light from left/front
const MAT={};
function mat(c){if(!MAT[c])MAT[c]=lg([[0,sh(c,.28)],[.45,c],[.55,sh(c,-.12)],[1,sh(c,-.38)]]);return MAT[c]}
const GOLD=()=>lg([[0,'#FFF0B0'],[.35,'#F2C14E'],[.6,'#C98B1E'],[1,'#7A4B0C']]);
let GOLDF;
const OL='stroke="#2a160c" stroke-opacity=".45" stroke-width="2" stroke-linejoin="round"';
const P=(d,f,extra='')=>`<path d="${d}" fill="${f}" ${OL} ${extra}/>`;
const R=(x,y,w,h,f,extra='')=>`<rect x="${fx(x)}" y="${fx(y)}" width="${fx(w)}" height="${fx(h)}" fill="${f}" ${OL} ${extra}/>`;
const E=(cx,cy,rx,ry,f,extra='')=>`<ellipse cx="${fx(cx)}" cy="${fx(cy)}" rx="${fx(rx)}" ry="${fx(ry)}" fill="${f}" ${OL} ${extra}/>`;

// ---------------- architecture kit ----------------
function bez(p0,p1,p2,p3,n=24){const o=[];for(let i=0;i<=n;i++){const t=i/n,u=1-t;o.push([u*u*u*p0[0]+3*u*u*t*p1[0]+3*u*t*t*p2[0]+t*t*t*p3[0],u*u*u*p0[1]+3*u*u*t*p1[1]+3*u*t*t*p2[1]+t*t*t*p3[1]])}return o}
// curvilinear nagara shikhara; returns svg + top y
function shikhara(cx,base,h,w,col,o={}){
  const tw=w*(o.topw??0.3), bulge=o.bulge??0.55;
  const R_=bez([w,0],[w,-h*bulge],[tw*1.5,-h*.86],[tw,-h]);
  const pts=R_.map(p=>[cx+p[0],base+p[1]]);const lpts=R_.map(p=>[cx-p[0],base+p[1]]).reverse();
  let s=`<path d="M${pts.map(p=>p.map(fx).join(' ')).join(' L')} L${lpts.map(p=>p.map(fx).join(' ')).join(' L')}Z" fill="${mat(col)}" ${OL}/>`;
  // central ratha band
  const cb=R_.map(p=>[p[0]*0.34,p[1]]);
  s+=`<path d="M${cb.map(p=>[cx+p[0],base+p[1]].map(fx).join(' ')).join(' L')} L${cb.slice().reverse().map(p=>[cx-p[0],base+p[1]].map(fx).join(' ')).join(' L')}Z" fill="${lg([[0,sh(col,.35)],[1,sh(col,-.05)]])}" stroke="#2a160c" stroke-opacity=".3"/>`;
  // side ratha lines
  [0.68].forEach(k=>{const l=R_.map(p=>[cx-p[0]*k,base+p[1]]),r=R_.map(p=>[cx+p[0]*k,base+p[1]]);s+=`<polyline points="${l.map(p=>p.map(fx).join(',')).join(' ')}" fill="none" stroke="${sh(col,-.35)}" stroke-width="2.5" opacity=".7"/><polyline points="${r.map(p=>p.map(fx).join(',')).join(' ')}" fill="none" stroke="${sh(col,-.45)}" stroke-width="2.5" opacity=".7"/>`});
  // bhumi bands
  const tiers=o.tiers??9;
  for(let k=1;k<tiers;k++){const i=Math.round(k/tiers*(R_.length-1));const [x,y]=R_[i];
    s+=`<line x1="${fx(cx-x)}" y1="${fx(base+y)}" x2="${fx(cx+x)}" y2="${fx(base+y)}" stroke="${sh(col,-.4)}" stroke-width="3" opacity=".55"/>`;
    s+=`<line x1="${fx(cx-x*.34)}" y1="${fx(base+y-2)}" x2="${fx(cx+x*.34)}" y2="${fx(base+y-2)}" stroke="${sh(col,.5)}" stroke-width="2" opacity=".5"/>`;
    if(o.mesh!==false){const yy=base+y+ (R_[Math.round((k-.5)/tiers*(R_.length-1))][1]-y)*1; // chaitya arch on band
      s+=`<path d="M${fx(cx-x*.18)} ${fx(base+y)} q${fx(x*.18)} ${fx(-(h/tiers)*.9)} ${fx(x*.36)} 0" fill="none" stroke="${sh(col,-.3)}" stroke-width="2" opacity=".6"/>`}}
  const ty=base-h;
  if(o.amalaka!==false){s+=E(cx,ty-6,tw*1.55,tw*0.42,mat(sh(col,-.1)));for(let k=-3;k<=3;k++)s+=`<line x1="${fx(cx+k*tw*.4)}" y1="${fx(ty-6-tw*.35)}" x2="${fx(cx+k*tw*.4)}" y2="${fx(ty-6+tw*.35)}" stroke="${sh(col,-.45)}" stroke-width="2" opacity=".6"/>`}
  return {s,top:ty-6-tw*0.42,R:R_};
}
function kalash(cx,y,sc=1){const k=sc;return `<path d="M${fx(cx-14*k)} ${fx(y)} q${fx(-14*k)} ${fx(-16*k)} 0 ${fx(-32*k)} q${fx(4*k)} ${fx(-6*k)} 0 ${fx(-12*k)} q${fx(14*k)} ${fx(-10*k)} ${fx(28*k)} 0 q${fx(-4*k)} ${fx(6*k)} 0 ${fx(12*k)} q${fx(14*k)} ${fx(16*k)} 0 ${fx(32*k)}Z" fill="${GOLDF}" ${OL}/>`+`<path d="M${fx(cx-5*k)} ${fx(y-44*k)} L${fx(cx)} ${fx(y-66*k)} L${fx(cx+5*k)} ${fx(y-44*k)}Z" fill="${GOLDF}" ${OL}/>`}
let FLAGS=[];
function flag(cx,y,h=120,col='#FF6A13',big=1){const id='f'+FLAGS.length;FLAGS.push(id);
  return `<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y-h}" stroke="#5a3a1e" stroke-width="${4*big}"/><g id="${id}" transform-origin="${cx} ${y-h}"><path d="M${cx} ${y-h} L${cx+80*big} ${y-h+14*big} L${cx+62*big} ${y-h+24*big} L${cx+84*big} ${y-h+36*big} L${cx} ${y-h+46*big}Z" fill="${lg([[0,'#FF8A2A'],[1,'#E2490C']])}" ${OL}/></g>`}
function trishul(cx,y,h,col='#D9D9D9',dam=true){let s=`<line x1="${cx}" y1="${y}" x2="${cx}" y2="${y-h}" stroke="${sh(col,-.4)}" stroke-width="7"/>`;const t=y-h;
  s+=`<path d="M${cx-34} ${t+34} Q${cx-40} ${t+4} ${cx-30} ${t-26} Q${cx-24} ${t+8} ${cx-16} ${t+20} L${cx-6} ${t+22} L${cx-6} ${t-14} L${cx} ${t-46} L${cx+6} ${t-14} L${cx+6} ${t+22} L${cx+16} ${t+20} Q${cx+24} ${t+8} ${cx+30} ${t-26} Q${cx+40} ${t+4} ${cx+34} ${t+34} Q${cx} ${t+48} ${cx-34} ${t+34}Z" fill="${lg([[0,'#FFFFFF'],[1,col]])}" ${OL}/>`;
  if(dam){const d=t+70;s+=`<path d="M${cx-20} ${d-22} L${cx+20} ${d-22} L${cx+3} ${d} L${cx+20} ${d+22} L${cx-20} ${d+22} L${cx-3} ${d}Z" fill="#A0522D" ${OL}/><rect x="${cx-21}" y="${d-26}" width="42" height="7" rx="3" fill="#F2E2C0"/><rect x="${cx-21}" y="${d+19}" width="42" height="7" rx="3" fill="#F2E2C0"/><path d="M${cx} ${d} q-30 8 -22 30" stroke="#C0392B" stroke-width="3" fill="none"/>`}
  return s}
// moulded plinth (jagati) with horizontal courses
function plinth(cx,base,w,h,col,courses=5){let s=R(cx-w/2,base-h,w,h,mat(col));for(let k=1;k<courses;k++){const y=base-h*k/courses;s+=`<line x1="${cx-w/2}" y1="${fx(y)}" x2="${cx+w/2}" y2="${fx(y)}" stroke="${sh(col,k%2?-.35:.35)}" stroke-width="${k%2?3:2}" opacity=".8"/>`}return s}
function steps(cx,base,w,h,col,n=6){let s='';for(let k=0;k<n;k++){const ww=w-k*(w*0.06),yy=base-(k+1)*h/n;s+=R(cx-ww/2,yy,ww,h/n,k%2?sh(col,-.08):col)}return s}
// pillared wall with openings
function pillars(cx,base,w,h,col,n=6,dark='#3a2014'){let s=R(cx-w/2,base-h,w,h,mat(col));const pw=w/n;for(let k=0;k<n;k++){const x=cx-w/2+k*pw;s+=`<rect x="${fx(x+pw*.2)}" y="${fx(base-h*.82)}" width="${fx(pw*.6)}" height="${fx(h*.72)}" fill="${lg([[0,dark],[1,sh(dark,.25)]],0,0,0,1)}" rx="${fx(pw*.3)}"/>`;}
  for(let k=0;k<=n;k++){const x=cx-w/2+k*pw;s+=`<rect x="${fx(x-pw*.1)}" y="${fx(base-h)}" width="${fx(pw*.2)}" height="${fx(h)}" fill="${sh(col,.12)}" opacity=".8"/>`}
  s+=R(cx-w/2-8,base-h-14,w+16,16,mat(sh(col,-.1)));return s}
// stepped bell roof (samvarana) used on mandapas
function samvarana(cx,base,w,h,col,layers=5){let s='';for(let k=0;k<layers;k++){const w0=w*(1-k/layers*.78),w1=w*(1-(k+1)/layers*.78),y0=base-h*k/layers,y1=base-h*(k+1)/layers;
  s+=P(`M${fx(cx-w0/2)} ${fx(y0)} Q${fx(cx-w0/2)} ${fx(y1+4)} ${fx(cx-w1/2)} ${fx(y1)} L${fx(cx+w1/2)} ${fx(y1)} Q${fx(cx+w0/2)} ${fx(y1+4)} ${fx(cx+w0/2)} ${fx(y0)}Z`,mat(k%2?sh(col,-.06):col));
  for(let j=-1;j<=1;j+=2){const xx=cx+j*w0*.42;s+=P(`M${fx(xx-9)} ${fx(y0)} Q${fx(xx-9)} ${fx(y0-20)} ${fx(xx)} ${fx(y0-26)} Q${fx(xx+9)} ${fx(y0-20)} ${fx(xx+9)} ${fx(y0)}Z`,mat(col))}}
  s+=P(`M${fx(cx-w*.14)} ${fx(base-h)} Q${fx(cx-w*.14)} ${fx(base-h-w*.16)} ${fx(cx)} ${fx(base-h-w*.18)} Q${fx(cx+w*.14)} ${fx(base-h-w*.16)} ${fx(cx+w*.14)} ${fx(base-h)}Z`,mat(col));
  s+=kalash(cx,base-h-w*.17,.8);return s}
function dome(cx,base,w,h,f){let s=P(`M${fx(cx-w/2)} ${fx(base)} C${fx(cx-w/2)} ${fx(base-h*.9)} ${fx(cx-w*.2)} ${fx(base-h)} ${fx(cx)} ${fx(base-h)} C${fx(cx+w*.2)} ${fx(base-h)} ${fx(cx+w/2)} ${fx(base-h*.9)} ${fx(cx+w/2)} ${fx(base)}Z`,f);
  for(let k=-2;k<=2;k++)s+=`<path d="M${fx(cx+k*w*.2)} ${fx(base)} Q${fx(cx+k*w*.12)} ${fx(base-h*.8)} ${fx(cx)} ${fx(base-h)}" fill="none" stroke="#5a3a10" stroke-opacity=".35" stroke-width="2"/>`;return s}
function gopuram(cx,base,w,h,tiers,col,niche='#4a2c18'){let s='';const th=h/(tiers+1.3);
  s+=R(cx-w/2,base-th*1.2,w,th*1.2,mat(sh(col,-.05)));
  for(let k=0;k<tiers;k++){const w0=w*(1-.5*k/tiers)*.96,w1=w*(1-.5*(k+1)/tiers)*.96,y0=base-th*1.2-th*k,y1=y0-th;
    s+=P(`M${fx(cx-w0/2)} ${fx(y0)} L${fx(cx-w1/2)} ${fx(y1)} L${fx(cx+w1/2)} ${fx(y1)} L${fx(cx+w0/2)} ${fx(y0)}Z`,mat(col));
    s+=R(cx-w1/2-8,y1-6,w1+16,10,mat(sh(col,-.15)));
    const n=Math.max(3,Math.round(w1/38));for(let j=0;j<n;j++){const x=cx-w1/2+(j+.5)*w1/n;s+=`<path d="M${fx(x-9)} ${fx(y0-8)} L${fx(x-9)} ${fx(y1+th*.3)} Q${fx(x)} ${fx(y1+th*.08)} ${fx(x+9)} ${fx(y1+th*.3)} L${fx(x+9)} ${fx(y0-8)}Z" fill="${niche}" opacity="${j%2?.55:.8}"/><circle cx="${fx(x)}" cy="${fx(y1+th*.45)}" r="4" fill="${sh(col,.35)}"/>`}}
  const wt=w*.5*.96,yt=base-th*1.2-th*tiers;
  s+=P(`M${fx(cx-wt/2)} ${fx(yt)} L${fx(cx-wt/2)} ${fx(yt-th*.5)} Q${fx(cx-wt/2)} ${fx(yt-th*1.05)} ${fx(cx-wt/2+th*.4)} ${fx(yt-th*1.05)} L${fx(cx+wt/2-th*.4)} ${fx(yt-th*1.05)} Q${fx(cx+wt/2)} ${fx(yt-th*1.05)} ${fx(cx+wt/2)} ${fx(yt-th*.5)} L${fx(cx+wt/2)} ${fx(yt)}Z`,mat(col));
  for(const j of[-1,1])s+=E(cx+j*wt/2,yt-th*.55,th*.35,th*.45,mat(sh(col,-.1)));
  for(let j=0;j<5;j++)s+=kalash(cx-wt/2+wt*(j+.5)/5,yt-th*1.02,.7);
  s+=P(`M${fx(cx-w*.11)} ${fx(base)} L${fx(cx-w*.11)} ${fx(base-th*1.0)} Q${fx(cx)} ${fx(base-th*1.35)} ${fx(cx+w*.11)} ${fx(base-th*1.0)} L${fx(cx+w*.11)} ${fx(base)}Z`,'#2b170d');
  return {s,top:yt-th*1.05}}
function water(x0,x1,y,h,c1='#3F6FA0',c2='#1C3558'){let s=`<rect x="${x0}" y="${y}" width="${x1-x0}" height="${h}" fill="${lg([[0,c1],[1,c2]],0,0,0,1)}"/>`;
  for(let k=0;k<Math.floor((x1-x0)/70);k++){const x=x0+20+k*70+(k%3)*12,yy=y+12+(k*37%Math.max(10,h-20));s+=`<path d="M${x} ${yy} q16 -6 32 0" stroke="#FFD9A0" stroke-opacity=".55" stroke-width="3" fill="none"/>`}return s}
function mountain(pts,c,snow){let s=`<path d="M${pts.map(p=>p.join(' ')).join(' L')}Z" fill="${lg([[0,sh(c,.15)],[1,sh(c,-.25)]],0,0,0,1)}"/>`;if(snow)s+=snow;return s}
function tree(x,y,r,c='#2F5A34'){return `<rect x="${x-5}" y="${y-r*.5}" width="10" height="${r*.6}" fill="#4a2e1a"/>`+[[0,-r*1.1,r],[-r*.6,-r*.75,r*.7],[r*.6,-r*.75,r*.7]].map(([dx,dy,rr])=>`<circle cx="${fx(x+dx)}" cy="${fx(y+dy)}" r="${fx(rr)}" fill="${lg([[0,sh(c,.25)],[1,sh(c,-.2)]])}"/>`).join('')}
function diyaS(x,y,s=1){return `<path d="M${x-16*s} ${y-6*s} Q${x} ${y+12*s} ${x+16*s} ${y-6*s}Z" fill="#B5541E" ${OL}/><ellipse class="fl" cx="${x}" cy="${y-16*s}" rx="${6*s}" ry="${12*s}" fill="#FFD45A"/><ellipse cx="${x}" cy="${y-13*s}" rx="${3*s}" ry="${6*s}" fill="#FFF6D0"/>`}
function nandi(x,y,s=1,c='#3E3833'){return `<g transform="translate(${x} ${y}) scale(${s})">`+R(-90,-22,190,22,mat('#8C8278'))+
  P('M-80 -22 Q-86 -90 -20 -98 Q40 -104 66 -78 L72 -22Z',mat(c))+P('M30 -96 Q40 -150 74 -146 Q104 -140 100 -98 Q96 -74 70 -74 Q40 -76 30 -96Z',mat(c))+
  P('M48 -140 Q40 -166 54 -168 Q58 -150 60 -142Z',c)+P('M92 -138 Q102 -162 88 -166 Q84 -150 84 -140Z',c)+P('M-30 -92 Q-22 -126 2 -120 Q8 -104 4 -94Z',mat(c))+
  `<path d="M40 -86 Q70 -60 96 -90" stroke="#F39C12" stroke-width="9" fill="none" stroke-dasharray="2 8" stroke-linecap="round"/></g>`}
function bellFrame(x,y){return R(x-80,y-260,24,260,mat('#4b4540'))+R(x+56,y-260,24,260,mat('#4b4540'))+R(x-96,y-282,192,26,mat('#3e3935'))+`<line x1="${x}" y1="${y-256}" x2="${x}" y2="${y-236}" stroke="#2b2622" stroke-width="5"/>`+P(`M${x-46} ${y-130} Q${x-44} ${y-236} ${x} ${y-238} Q${x+44} ${y-236} ${x+46} ${y-130} Q${x+54} ${y-118} ${x+50} ${y-112} L${x-50} ${y-112} Q${x-54} ${y-118} ${x-46} ${y-130}Z`,lg([[0,'#E9C27A'],[.5,'#A8732C'],[1,'#5E3A12']]))}
let NOENV=false;function fadeEnv(inner){return NOENV?'':`<g mask="url(#fadeX)">${inner}</g>`}

// ---------------- the 12 temples (local coords, ground y=0) ----------------
const T=[];
// 1 Somnath — Maru-Gurjara, cream sandstone, clustered urushringas, domed sabha mandap, sea
T.push(()=>{const c='#E6C28A';let s=fadeEnv(water(-620,620,-170,170,'#3E78A8','#1D3A5C')+`<path d="M-620 -170 L620 -170" stroke="#FFE2B0" stroke-opacity=".6" stroke-width="3"/>`+
   R(380,-330,16,330,mat('#D8B57A'))+`<path d="M388 -330 l-12 -22 l12 -40 l12 40z" fill="#B88A4E"/>`);
  s+=steps(-60,0,820,70,'#D9B98A',5)+plinth(-60,-70,760,90,'#D6B07A',6);
  // sabha mandap (left) with large samvarana dome
  s+=pillars(-250,-160,340,150,c,6)+samvarana(-250,-324,380,230,c,6);
  // main shikhara (right) with urushringas
  const m=shikhara(150,-170,600,170,c,{tiers:11});s+=R(30,-300,240,140,mat(c))+m.s;
  for(const [dx,b,hh,ww] of [[-120,-300,300,70],[120,-300,300,70],[-80,-360,360,82],[80,-360,360,82],[0,-300,250,74]]){const u=shikhara(150+dx,b,hh,ww,sh(c,-.04),{tiers:6,mesh:false});s+=u.s+kalash(150+dx,u.top,.45)}
  s+=kalash(150,m.top,1.5)+flag(150,m.top-90,170,'#FF6A13',1.3);
  s+=`<rect x="120" y="-300" width="60" height="120" rx="30" fill="#2b170d"/>`;return s});
// 2 Mallikarjuna — golden stepped vimana crowned by trishul, gopuram, prakara walls, Nallamala hills
T.push(()=>{let s=fadeEnv(mountain([[-640,0],[-460,-560],[-200,-470],[40,-620],[300,-500],[640,-600],[640,0]],'#4E6B4B')+mountain([[-640,0],[-520,-380],[-300,-330],[-80,-420],[200,-360],[460,-430],[640,-360],[640,0]],'#3A5A3D'));
  s+=R(-560,-200,1120,200,mat('#9C8468'));for(let k=0;k<14;k++)s+=`<rect x="${-560+k*80+6}" y="-200" width="40" height="22" fill="#7d6750"/>`;
  for(let k=0;k<7;k++)s+=`<rect x="${-540+k*160}" y="-150" width="110" height="90" rx="6" fill="#86705a" opacity=".7"/>`;
  // golden vimana (stepped pyramid) right
  const vx=200;let vb=-200;for(let k=0;k<6;k++){const w0=300-k*40,hh=62;s+=P(`M${vx-w0/2} ${vb} L${vx-w0/2+10} ${vb-hh} L${vx+w0/2-10} ${vb-hh} L${vx+w0/2} ${vb}Z`,GOLDF);for(let j=0;j<4;j++)s+=`<rect x="${vx-w0/2+20+j*(w0-40)/4}" y="${vb-hh+12}" width="${(w0-40)/4-16}" height="${hh-24}" rx="8" fill="#8B5A0F" opacity=".45"/>`;vb-=hh}
  s+=P(`M${vx-50} ${vb} Q${vx-52} ${vb-70} ${vx} ${vb-80} Q${vx+52} ${vb-70} ${vx+50} ${vb}Z`,GOLDF)+trishul(vx,vb-76,130,'#F2C14E',false);
  // gopuram left (whitewashed stucco)
  const g=gopuram(-210,-40,380,600,5,'#EDE2CC','#6b4a2e');s+=g.s;
  s+=steps(-200,0,420,40,'#B9A285',3);return s});
// 3 Mahakaleshwar — Bhumija shikhara with rows of mini spires, multi-storey base, Rudra Sagar lake
T.push(()=>{const c='#E9D6B4';let s=fadeEnv(water(-620,620,-60,60,'#5E5A8A','#2A2850'));
  s+=plinth(0,-60,700,60,'#C9AE86',4);
  // storeyed base with balconies
  for(let k=0;k<3;k++){const w=520-k*70,y=-60-k*95;s+=R(-w/2,y-95,w,95,mat(sh(c,-k*.04)));for(let j=0;j<7;j++){const xx=-w/2+(j+.5)*w/7;s+=`<rect x="${fx(xx-12)}" y="${y-70}" width="24" height="44" rx="10" fill="#6a4a2e" opacity=".55"/>`}s+=R(-w/2-10,y-104,w+20,12,mat(sh(c,-.2)));s+=`<line x1="${-w/2}" y1="${y-20}" x2="${w/2}" y2="${y-20}" stroke="#a88a60" stroke-width="3"/>`}
  const m=shikhara(0,-345,460,190,c,{tiers:12,bulge:.5});s+=m.s;
  // bhumija: vertical rows of miniature spires on the faces
  for(let k=1;k<11;k++){const i=Math.round(k/12*(m.R.length-1));const [x,y]=m.R[i];for(const f of[-.62,.62]){const xx=f*x,yy=-345+y;s+=`<path d="M${fx(xx-10)} ${fx(yy)} Q${fx(xx-10)} ${fx(yy-22)} ${fx(xx)} ${fx(yy-30)} Q${fx(xx+10)} ${fx(yy-22)} ${fx(xx+10)} ${fx(yy)}Z" fill="${sh(c,f<0?.1:-.25)}" ${OL}/>`}}
  for(const dx of[-300,300]){const u=shikhara(dx,-150,260,70,sh(c,-.05),{tiers:6,mesh:false});s+=R(dx-62,-60-90,124,90,mat(c))+u.s+kalash(dx,u.top,.6)}
  s+=kalash(0,m.top,1.5)+flag(0,m.top-90,150,'#FF6A13',1.2);return s});
// 4 Omkareshwar — white temple on Mandhata island cliff above Narmada, ghats, suspension bridge
T.push(()=>{let s=fadeEnv(mountain([[-640,-120],[-420,-430],[-150,-520],[160,-480],[420,-420],[640,-300],[640,-120]],'#7A6A55')+
  `<g opacity=".9">${[-480,-360,330,450].map((x,i)=>R(x,-470+i%2*40,70,60,mat('#F0E6D6'))+`<path d="M${x-6} ${-470+i%2*40} L${x+35} ${-500+i%2*40} L${x+76} ${-470+i%2*40}Z" fill="#B0553A"/>`).join('')}</g>`+
  water(-640,640,-120,120,'#3D7FA6','#1E3F5E')+`<path d="M-640 -300 L-200 -220" stroke="#d0d0d0" stroke-width="5"/><path d="M-640 -300 Q-420 -190 -200 -220" stroke="#bdbdbd" stroke-width="3" fill="none"/>${[...Array(9)].map((_,k)=>`<line x1="${-620+k*50}" y1="${-294+k*8.5}" x2="${-620+k*50}" y2="${-262+k*4}" stroke="#bdbdbd" stroke-width="2"/>`).join('')}`);
  for(let k=0;k<6;k++)s+=R(-330+k*10,-120-k*26,660-k*20,26,k%2?'#C9B08A':'#D9C29C');
  const c='#F6F1E8';s+=plinth(0,-276,420,50,'#DCCDB4',4)+pillars(0,-326,300,140,c,5,'#5a3020');
  const m=shikhara(40,-466,440,140,c,{tiers:10});s+=m.s;const u=shikhara(-120,-466,240,80,c,{tiers:6,mesh:false});s+=u.s+kalash(-120,u.top,.6);
  s+=kalash(40,m.top,1.2)+flag(40,m.top-80,140,'#FF6A13',1.1);return s});
// 5 Kedarnath — grey stone, pedimented facade, pyramidal shikhara, Nandi, Kedar dome
T.push(()=>{let s=fadeEnv(mountain([[-640,-60],[-330,-760],[-160,-640],[60,-880],[300,-700],[640,-820],[640,-60]],'#7C8AA6',`<path d="M-330 -760 L-250 -660 L-300 -640 L-380 -680Z M60 -880 L170 -740 L100 -720 L40 -760 L-30 -740Z M640 -820 L560 -740 L520 -760Z" fill="#F4F7FC"/>`)+mountain([[-640,-60],[-500,-300],[-300,-220],[300,-260],[500,-340],[640,-260],[640,-60]],'#56627A'));
  const c='#8E8880';s+=plinth(0,0,600,60,'#77716A',4);
  // pyramidal shikhara behind
  let y=-330;for(let k=0;k<9;k++){const w0=300-k*24,hh=44;s+=P(`M${-w0/2} ${y} L${-w0/2+12} ${y-hh} L${w0/2-12} ${y-hh} L${w0/2} ${y}Z`,mat(k%2?sh(c,-.08):c));y-=hh}
  s+=E(0,y-8,70,16,mat('#6e6862'))+kalash(0,y-14,1.4)+flag(0,y-100,140,'#FF6A13',1.1);
  s+=`<path d="M-150 -470 L-110 -500 L-60 -486 L-90 -470Z M70 -520 L120 -540 L150 -520Z" fill="#FFFFFF" opacity=".9"/>`;
  // front block with pediment
  s+=R(-240,-330,480,270,mat(c));for(let k=1;k<6;k++)s+=`<line x1="-240" y1="${-60-k*45}" x2="240" y2="${-60-k*45}" stroke="#5f5a54" stroke-width="2" opacity=".6"/>`;
  for(let k=0;k<4;k++){const w0=500-k*110,yy=-330-k*40;s+=P(`M${-w0/2} ${yy} L${-w0/2+40} ${yy-40} L${w0/2-40} ${yy-40} L${w0/2} ${yy}Z`,mat(sh(c,-.05*k)))}
  s+=P('M-80 -60 L-80 -230 Q0 -290 80 -230 L80 -60Z','#2a1c14')+`<path d="M-96 -60 L-96 -240 Q0 -310 96 -240 L96 -60" fill="none" stroke="${GOLDF}" stroke-width="10"/>`;
  s+=nandi(-260,0,1.05);return s});
// 6 Bhimashankar — black stone nagara in Sahyadri forest, Portuguese bell
T.push(()=>{let s=fadeEnv(mountain([[-640,-100],[-420,-520],[-200,-420],[100,-560],[380,-430],[640,-540],[640,-100]],'#2F4A3A')+
  [-560,-470,-380,380,470,560,-520,520].map((x,i)=>tree(x,-60+(i%3)*20,70+(i%2)*20,'#2E5B34')).join(''));
  const c='#4A4542';s+=steps(0,0,560,50,'#5c5650',3)+plinth(0,-50,480,60,'#3e3a37',5);
  s+=pillars(-90,-110,260,130,c,4,'#1c1410')+R(-230,-252,280,22,mat('#3a3633'));
  const m=shikhara(110,-110,420,140,c,{tiers:10});s+=R(0,-200,220,90,mat(c))+m.s.replace(/-110 /,'-110 ');
  s+=kalash(110,m.top,1.2)+flag(110,m.top-80,130,'#FF6A13',1.05)+bellFrame(-300,0);return s});
// 7 Kashi Vishwanath — gold-plated shikhara & dome, Chunar-stone corridor gate, ghats, Ganga
T.push(()=>{let s=fadeEnv(water(-640,640,-60,60,'#4A7FA8','#22405E')+`<path d="M330 -40 L470 -40 L450 -18 L350 -18Z" fill="#6b4226"/><line x1="400" y1="-40" x2="400" y2="-110" stroke="#4a2e1a" stroke-width="4"/>`);
  for(let k=0;k<6;k++)s+=R(-560+k*12,-60-k*22,1120-k*24,22,k%2?'#C9A47A':'#D8B88E');
  const c='#E7C9AE';// corridor gate with chhatris
  s+=R(-470,-400,940,268,mat(c));for(let k=0;k<5;k++){const x=-380+k*190;s+=`<path d="M${x-50} -132 L${x-50} -290 Q${x} -350 ${x+50} -290 L${x+50} -132Z" fill="#5a2e1c"/>`}
  for(const x of[-420,-210,0,210,420]){s+=R(x-40,-450,80,50,mat(c))+dome(x,-450,96,60,mat('#EAD2BA'))+kalash(x,-508,.5)}
  // gold shikhara + gold dome behind
  const m=shikhara(90,-470,380,120,'#E9B22E',{tiers:10});s+=m.s.replace(/url\(#[^)]+\)/,GOLDF)+kalash(90,m.top,1.3)+flag(90,m.top-80,130,'#FF6A13',1.05);
  s+=dome(-140,-470,170,150,GOLDF)+kalash(-140,-618,.9);return s});
// 8 Trimbakeshwar — black basalt, heavily carved shikhara, flat-topped Brahmagiri
T.push(()=>{let s=fadeEnv(mountain([[-640,-80],[-560,-560],[-80,-600],[120,-540],[460,-560],[640,-520],[640,-80]],'#6E5B4B',`<path d="M-560 -560 L-80 -600 L120 -540 L460 -560 L640 -520 L640 -500 L-560 -530Z" fill="#8a7563"/>`+[...Array(4)].map((_,k)=>`<path d="M-600 ${-480+k*90} L640 ${-450+k*90}" stroke="#5a4a3c" stroke-width="3" opacity=".6"/>`).join(''))+mountain([[-640,-80],[-640,-260],[640,-300],[640,-80]],'#3F5A3A'));
  const c='#3B3735';s+=R(-600,-80,1200,80,mat('#5a524c'))+plinth(0,-60,560,60,'#2f2c2a',5);
  s+=pillars(-130,-120,220,120,c,4,'#140e0b')+samvarana(-130,-252,240,150,c,5);
  const m=shikhara(110,-120,560,170,c,{tiers:13});s+=R(-10,-240,240,120,mat(c))+m.s;
  for(const [dx,b,hh,ww] of [[-110,-240,300,64],[110,-240,300,64],[-70,-300,330,70],[70,-300,330,70]]){const u=shikhara(110+dx,b,hh,ww,sh(c,.05),{tiers:7,mesh:false});s+=u.s}
  s+=kalash(110,m.top,1.35)+flag(110,m.top-80,140,'#FF6A13',1.1);return s});
// 9 Baidyanath — white lotus-like pyramidal shikhara, 3 gold vessels + panchshul, red gathbandhan to Parvati temple
T.push(()=>{let s=fadeEnv(R(-620,-200,1240,200,mat('#E9E1D2'))+[...Array(12)].map((_,k)=>`<line x1="${-620+k*104}" y1="-200" x2="${-620+k*104}" y2="0" stroke="#cfc4b0" stroke-width="2"/>`).join(''));
  const c='#F7F3EC';s+=plinth(-30,-40,520,60,'#E2D8C6',4);s+=R(-30,-40,0,0,'none');
  // main tower: tiered pyramidal with petal ribs
  const vb=-100,hh=600,w=300;s+=R(-30-w/2,-170,w,70,mat(c));
  s+=P(`M${-30-w/2} ${vb-70} L${-30-w*.18} ${vb-70-hh} L${-30+w*.18} ${vb-70-hh} L${-30+w/2} ${vb-70}Z`,mat(c));
  for(let k=0;k<14;k++){const y0=vb-70-hh*k/14,y1=vb-70-hh*(k+1)/14,w0=w/2-(w/2-w*.18)*k/14,w1=w/2-(w/2-w*.18)*(k+1)/14;s+=`<path d="M${fx(-30-w0-4)} ${fx(y0)} L${fx(-30-w1)} ${fx(y1+3)} L${fx(-30+w1)} ${fx(y1+3)} L${fx(-30+w0+4)} ${fx(y0)}Z" fill="${k%2?'#EDE6D8':'#FBF8F2'}" opacity=".85"/><line x1="${fx(-30-w0-4)}" y1="${fx(y0)}" x2="${fx(-30+w0+4)}" y2="${fx(y0)}" stroke="#b9ae9a" stroke-width="2.5"/>`}
  for(let j=-3;j<=3;j++)s+=`<line x1="${-30+j*w/7}" y1="${vb-70}" x2="${-30+j*w*.18/3.5}" y2="${vb-70-hh}" stroke="#cfc6b4" stroke-width="3"/>`;
  let y=vb-70-hh;s+=E(-30,y,60,14,mat('#E8E0D0'));for(let k=0;k<3;k++){s+=kalash(-30,y-4-k*40,.95-k*.15);}y-=130;
  s+=`<g fill="${GOLDF}" ${OL}>${[-24,-12,0,12,24].map(d=>`<path d="M${-30+d-3} ${y} L${-30+d*1.5} ${y-56} L${-30+d+3} ${y}Z"/>`).join('')}<rect x="-62" y="${y-6}" width="64" height="10"/></g>`;
  // Parvati temple (right, smaller) and red threads
  const u=shikhara(380,-170,300,90,c,{tiers:7});s+=R(300,-170,160,70,mat(c))+u.s+kalash(380,u.top,.7);
  for(let k=0;k<5;k++)s+=`<path d="M-30 ${y+40+k*6} Q190 ${y+260+k*20} 380 ${u.top-40}" stroke="${k%2?'#E3242B':'#F2B705'}" stroke-width="3" fill="none"/>`;
  return s});
// 10 Nageshwar — 25 m seated Shiva statue in garden with pond, temple
T.push(()=>{let s=fadeEnv(R(-640,-60,1280,60,'#4C7A3E')+water(-260,260,-36,30,'#4A86B0','#2A5478'));
  const B='#5D8FD0',BD='#3C67A6';const x=110,b=-60;
  s+=R(x-210,b-80,420,80,mat('#B9A68A'))+E(x,b-80,220,30,mat('#D9C7A8'));
  s+=P(`M${x-200} ${b-90} Q${x-210} ${b-190} ${x-80} ${b-200} L${x+80} ${b-200} Q${x+210} ${b-190} ${x+200} ${b-90}Z`,lg([[0,'#E8A85A'],[1,'#B8661E']]));// folded legs w/ tiger-hued cloth
  s+=P(`M${x-110} ${b-190} Q${x-120} ${b-420} ${x-60} ${b-470} L${x+60} ${b-470} Q${x+120} ${b-420} ${x+110} ${b-190}Z`,mat(B));
  for(const j of[-1,1])s+=`<path d="M${x+j*100} ${b-430} Q${x+j*170} ${b-330} ${x+j*110} ${b-225} Q${x+j*60} ${b-205} ${x+j*20} ${b-215}" stroke="#2a160c" stroke-opacity=".5" stroke-width="50" stroke-linecap="round" fill="none"/><path d="M${x+j*100} ${b-430} Q${x+j*170} ${b-330} ${x+j*110} ${b-225} Q${x+j*60} ${b-205} ${x+j*20} ${b-215}" stroke="${BD}" stroke-width="44" stroke-linecap="round" fill="none"/>`;
  s+=E(x,b-212,40,18,mat(B));
  s+=`<path d="M${x-58} ${b-470} Q${x} ${b-420} ${x+58} ${b-470}" stroke="#2E6B3A" stroke-width="12" fill="none"/>`;// snake
  s+=`<circle cx="${x+50}" cy="${b-478}" r="12" fill="#2E6B3A"/>`;
  s+=R(x-18,b-500,36,34,mat(B))+E(x,b-560,62,72,mat(B));
  s+=P(`M${x-60} ${b-580} Q${x-70} ${b-680} ${x} ${b-700} Q${x+70} ${b-680} ${x+60} ${b-580} Q${x+30} ${b-620} ${x} ${b-616} Q${x-30} ${b-620} ${x-60} ${b-580}Z`,'#2a1a14');
  s+=`<path d="M${x-22} ${b-690} a26 26 0 1 0 44 0 a22 22 0 1 1 -44 0Z" fill="#F4F4F4"/>`;
  s+=`<path d="M${x-30} ${b-572} q12 8 22 0 M${x+8} ${b-572} q12 8 22 0" stroke="#1E2A44" stroke-width="4" fill="none"/><path d="M${x-12} ${b-532} q12 8 24 0" stroke="#1E2A44" stroke-width="4" fill="none"/><ellipse cx="${x}" cy="${b-600}" rx="5" ry="9" fill="#E3242B"/><path d="M${x-22} ${b-614} h44" stroke="#fff" stroke-width="4"/>`;
  for(let k=0;k<11;k++){const a=Math.PI*k/10;s+=`<circle cx="${fx(x-55*Math.cos(a))}" cy="${fx(b-470+50*Math.sin(a))}" r="7" fill="#7A3B1E"/>`}
  s+=trishul(x+250,b-80,560,'#E0E0E0',true);
  const m=shikhara(-330,-180,300,100,'#F3D3C6',{tiers:7});s+=pillars(-330,-60,240,120,'#F3D3C6',4,'#6a2e22')+m.s+kalash(-330,m.top,.9)+flag(-330,m.top-60,110);return s});
// 11 Rameshwaram — Ramanathaswamy rajagopuram, pillared corridor, Agni Theertham sea
T.push(()=>{let s=fadeEnv(water(-640,640,-70,70,'#3C83A8','#1C4562')+R(-640,-110,1280,40,'#E3CDA4'));
  const c='#D9C29A';for(const x of[-470,-370,370,470])s+=R(x-16,-330,32,220,mat(c))+R(x-26,-346,52,18,mat(sh(c,-.15)));
  s+=R(-520,-360,240,22,mat(sh(c,-.1)))+R(280,-360,240,22,mat(sh(c,-.1)));
  const g=gopuram(0,-110,440,840,8,c,'#4a3420');s+=g.s;return s});
// 12 Grishneshwar — red stone, five-tier shikhara with miniature towers, carved pillared sabhamandap
T.push(()=>{let s=fadeEnv(R(-620,-60,1240,60,mat('#8E5A44')));const c='#B0503C';
  s+=plinth(0,0,640,60,'#8C3E2E',5);s+=pillars(-140,-60,300,170,'#C06A50',6,'#3a140c');
  for(let k=0;k<3;k++)s+=`<line x1="-290" y1="${-90-k*45}" x2="10" y2="${-90-k*45}" stroke="#E5A07A" stroke-width="2" opacity=".6"/>`;
  s+=R(-300,-250,320,22,mat('#9E4632'));
  // five tiers each with mini towers
  let y=-230,w=300;const x=150;for(let k=0;k<5;k++){const hh=78;s+=P(`M${x-w/2} ${y} L${x-w/2+14} ${y-hh} L${x+w/2-14} ${y-hh} L${x+w/2} ${y}Z`,mat(k%2?sh(c,-.06):c));
    const n=Math.max(2,Math.round(w/60));for(let j=0;j<n;j++){const xx=x-w/2+24+j*(w-48)/(n-1);s+=`<path d="M${fx(xx-12)} ${y-hh} Q${fx(xx-12)} ${y-hh-24} ${fx(xx)} ${y-hh-34} Q${fx(xx+12)} ${y-hh-24} ${fx(xx+12)} ${y-hh}Z" fill="${mat(sh(c,.1))}" ${OL}/>`}
    s+=`<line x1="${x-w/2+8}" y1="${y-hh/2}" x2="${x+w/2-8}" y2="${y-hh/2}" stroke="#E8B08F" stroke-width="2" opacity=".7" stroke-dasharray="10 6"/>`;y-=hh+8;w-=46}
  s+=R(x-16,-230-5*86+40,32,5*86-40,lg([[0,'#D9876A'],[1,'#A44634']]));
  s+=E(x,y+2,54,14,mat('#9E4632'))+kalash(x,y-4,1.2)+flag(x,y-80,130,'#FF6A13',1.05);return s});

// ---------------- character (bal bhakt with trishul) ----------------
const SK='#E8AD7C',SKD='#C98557',LN='#4A2412';
const CO=`stroke="${LN}" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"`;
function charSVG(){const skin=lg([[0,'#F6C9A0'],[1,'#D9915E']]),kurta=lg([[0,'#FF9A3C'],[1,'#E2620F']]),dh=lg([[0,'#FFFDF6'],[1,'#EADFCB']]);
 return `<g id="ch">
 <ellipse cx="0" cy="4" rx="78" ry="14" fill="#000" opacity=".35"/>
 <g id="body">
  <g id="armB" transform-origin="-30 -250"><line x1="-30" y1="-250" x2="-46" y2="-160" stroke="#D8691C" stroke-width="30" stroke-linecap="round"/><circle cx="-46" cy="-150" r="16" fill="${skin}" ${CO}/>
    <g transform="translate(-46 -150)">${trishulChar()}</g></g>
  <g id="legB" transform-origin="0 -150"><path d="M-14 -150 L-14 -40" stroke="${SKD}" stroke-width="26" stroke-linecap="round"/><path d="M-28 -14 Q-30 -30 -8 -30 L16 -28 Q26 -20 22 -10 L-26 -8Z" fill="#6B3A1E" ${CO}/></g>
  <path d="M-48 -178 Q-56 -110 -40 -84 L42 -84 Q54 -110 46 -178Z" fill="${dh}" ${CO}/>
  <g id="legF" transform-origin="0 -150"><path d="M8 -150 L8 -40" stroke="${SK}" stroke-width="26" stroke-linecap="round"/><path d="M-6 -14 Q-8 -30 14 -30 L38 -28 Q48 -20 44 -10 L-4 -8Z" fill="#7B4526" ${CO}/></g>
  <path d="M-40 -96 Q-46 -74 -36 -60 L40 -60 Q48 -76 42 -96Z" fill="${dh}" ${CO}/>
  <path d="M-52 -272 Q-62 -200 -54 -170 L54 -170 Q62 -200 52 -272 Q0 -290 -52 -272Z" fill="${kurta}" ${CO}/>
  <path d="M-54 -178 L54 -178" stroke="#F3C64A" stroke-width="8"/>
  <path d="M-46 -268 L44 -186" stroke="#7A1E12" stroke-width="9"/>
  <path d="M30 -206 L70 -206 L74 -156 L26 -156Z" fill="#9E2A1C" ${CO}/><text x="50" y="-172" font-family="Rozha" font-size="30" fill="#F3C64A" text-anchor="middle">ॐ</text>
  <path d="M-30 -270 Q0 -232 34 -270" stroke="#6B2E14" stroke-width="7" fill="none" stroke-dasharray="1 9" stroke-linecap="round"/>
  <circle cx="2" cy="-240" r="9" fill="#6B2E14"/>
  <g id="armF" transform-origin="30 -252"><path d="M30 -252 L44 -178" stroke="#F07A22" stroke-width="30" stroke-linecap="round"/><circle cx="46" cy="-168" r="16" fill="${skin}" ${CO}/></g>
  <g id="nam" opacity="0"><path d="M28 -258 Q64 -220 60 -200" stroke="#F07A22" stroke-width="30" stroke-linecap="round" fill="none"/><path d="M58 -236 Q54 -270 66 -284 Q78 -270 74 -236Z" fill="${skin}" ${CO}/></g>
  <g id="head" transform-origin="0 -290">
   <rect x="-12" y="-300" width="24" height="26" fill="${SKD}"/>
   <circle cx="-4" cy="-372" r="86" fill="${skin}" ${CO}/>
   <path d="M-86 -386 Q-80 -460 -4 -458 Q60 -458 78 -420 Q30 -446 -40 -432 Q-74 -420 -86 -386Z" fill="#B57850" opacity=".55"/>
   <path d="M-48 -448 Q-70 -482 -46 -492 Q-24 -486 -34 -456Z" fill="#2B1810" ${CO}/><path d="M-46 -490 q-20 -2 -26 -18" stroke="#2B1810" stroke-width="8" fill="none" stroke-linecap="round"/>
   <ellipse cx="-86" cy="-364" rx="16" ry="22" fill="${skin}" ${CO}/>
   <g id="eyesO"><ellipse cx="12" cy="-370" rx="11" ry="15" fill="#2B1810"/><ellipse cx="52" cy="-370" rx="11" ry="15" fill="#2B1810"/><circle cx="16" cy="-376" r="4.5" fill="#fff"/><circle cx="56" cy="-376" r="4.5" fill="#fff"/></g>
   <g id="eyesC" opacity="0"><path d="M0 -368 q12 10 24 0 M40 -368 q12 10 24 0" stroke="#2B1810" stroke-width="5" fill="none" stroke-linecap="round"/></g>
   <path d="M2 -398 q10 -8 22 -2 M42 -400 q10 -6 22 2" stroke="#5a3018" stroke-width="5" fill="none" stroke-linecap="round"/>
   <path d="M-8 -416 Q32 -424 72 -414 M-6 -406 Q32 -414 72 -404 M-4 -396 Q32 -404 70 -394" stroke="#FBF6EA" stroke-width="5" fill="none" stroke-linecap="round" opacity=".95"/>
   <ellipse cx="33" cy="-410" rx="5" ry="6" fill="#E3242B"/>
   <ellipse cx="0" cy="-340" rx="14" ry="9" fill="#F07C7C" opacity=".5"/><ellipse cx="68" cy="-340" rx="12" ry="8" fill="#F07C7C" opacity=".5"/>
   <path d="M38 -358 q6 6 0 10" stroke="${LN}" stroke-width="3" fill="none"/>
   <path d="M18 -334 Q34 -318 52 -334" stroke="#7A2E1A" stroke-width="5" fill="#C0392B" stroke-linecap="round"/>
  </g>
 </g></g>`}
function trishulChar(){return `<line x1="0" y1="150" x2="0" y2="-200" stroke="#7A4B25" stroke-width="7"/><path d="M-22 -190 Q-26 -214 -20 -230 Q-16 -212 -10 -204 L-4 -204 L-4 -226 L0 -250 L4 -226 L4 -204 L10 -204 Q16 -212 20 -230 Q26 -214 22 -190 Q0 -180 -22 -190Z" fill="${lg([[0,'#FFFFFF'],[1,'#BFC3C8']])}" stroke="${LN}" stroke-width="3"/><path d="M-14 -166 L14 -166 L3 -152 L14 -138 L-14 -138 L-3 -152Z" fill="#A0522D" stroke="${LN}" stroke-width="2"/><path d="M0 -180 l40 18 l-40 14z" fill="#FF7A1A" stroke="${LN}" stroke-width="2"/>`}

