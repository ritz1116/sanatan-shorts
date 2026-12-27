// Malwa miniature + night postcard look: "Mahakaleshwar – the only south-facing Jyotirlinga" (made 27 Dec 2026)
// Ultramarine night fields, vermilion border with chrome-yellow rosettes, flat ivory architecture, gold star rosettes,
// ash-grey particles for bhasma. Compass hook, Avanti city, earth splitting, bhasma aarti sanctum, map end card.
const C=document.getElementById('c'),x=C.getContext('2d');
const D=0.5;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(u,a,b)=>cl((u-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const back=p=>p<=0?0:p>=1?1:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
const rnd=s=>{const v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G=f=>{x.save();f();x.restore()};
const ph=(u,a,b,fi=.4,fo=.4)=>Math.min(P(u,a-fi/2,a+fi/2),1-P(u,b-fo/2,b+fo/2));
const UM='#1E2F7A',UM2='#13205A',LAP='#0B1440',VER='#D2362B',VER2='#9E2219',YEL='#F2B630',IV='#F4ECD6',ASH='#BDB7AE',GRN='#3F7D4A',INK='#141018',PINK='#E98A8A',SKY='#2C4BA8';
const K=37,CF=0.927, pj=(lat,lon)=>[(lon-82)*K*CF+540,(23-lat)*K+1000];
const IND=new Path2D(MAPD.India), NEP=new Path2D(MAPD.Nepal), LKA=new Path2D(MAPD['Sri Lanka']), CHN=new Path2D(MAPD.China), BGD=new Path2D(MAPD.Bangladesh), PAK=new Path2D(MAPD.Pakistan);
const KED=pj(30.735,79.067), KASHI=pj(25.311,83.011), DEO=pj(24.49,86.70), UJJ=pj(23.18,75.77);

function T(s,cx,cy,size,fill,o={}){x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`;x.textAlign=o.al||'center';x.textBaseline='middle';
  if(o.max){const m=x.measureText(s).width;if(m>o.max){size*=o.max/m;x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`}}
  if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||INK;x.strokeText(s,cx,cy)}
  x.fillStyle=fill;x.fillText(s,cx,cy)}
function circ(cx,cy,r,fill,st=null,lw=5){x.beginPath();x.arc(cx,cy,r,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function ell(cx,cy,rx,ry,fill,st=null,lw=5){x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function ln(p,w=5,c=IV){x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';x.stroke()}
function poly(p,fill,st=INK,lw=4){x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.lineJoin='round';x.stroke()}}
function rosette(cx,cy,r,col=YEL){G(()=>{x.translate(cx,cy);x.fillStyle=col;for(let i=0;i<6;i++){x.rotate(Math.PI/3);ell(0,-r*.55,r*.28,r*.5,col,null)}circ(0,0,r*.3,VER)})}

// ---------- frame: Malwa border (vermilion band, yellow rosettes, black+yellow rules)
function bgNight(top=LAP,bot=UM){const g=x.createLinearGradient(0,80,0,1840);g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(0,0,1080,1920)}
function stars(u,k=1,n=60){G(()=>{x.globalAlpha*=k;for(let i=0;i<n;i++){const sx=80+rnd(i)*920,sy=110+rnd(i+50)*900,tw=.6+.4*Math.sin(u*2+i);x.globalAlpha=k*tw;if(i%5==0)rosette(sx,sy,10,YEL);else circ(sx,sy,2.5+rnd(i+9)*2,IV)}})}
function paperTex(){x.globalAlpha=.05;for(let i=0;i<700;i++){x.fillStyle=i%2?'#000':'#fff';x.fillRect(rnd(i*3.1)*1080,rnd(i*7.7)*1920,2+rnd(i)*3,2+rnd(i+1)*3)}x.globalAlpha=1}
function border(){G(()=>{x.fillStyle=VER;x.beginPath();x.rect(0,0,1080,1920);x.rect(1020,80,-960,1760);x.fill('evenodd');
  for(let i=0;i<18;i++){rosette(30+i*60,40,15);rosette(30+i*60,1880,15)}for(let i=1;i<31;i++){rosette(30,40+i*60,15);rosette(1050,40+i*60,15)}
  x.strokeStyle=INK;x.lineWidth=8;x.strokeRect(60,80,960,1760);x.strokeStyle=YEL;x.lineWidth=4;x.strokeRect(70,90,940,1740);x.strokeStyle=INK;x.lineWidth=2;x.strokeRect(78,98,924,1724)})}

// ---------- motifs
function linga(cx,cy,s,o={}){G(()=>{x.translate(cx,cy);x.scale(s,s);const ash=o.ash||0;
  if(o.glow){const g=x.createRadialGradient(0,-60,10,0,-60,300);g.addColorStop(0,`rgba(255,210,110,${.8*o.glow})`);g.addColorStop(1,'rgba(255,210,110,0)');x.fillStyle=g;x.fillRect(-320,-380,640,640)}
  // yoni (jalahari) pointing to viewer's right; brass rim
  ell(0,40,150,40,'#C9962E',INK,4);ell(0,30,130,30,'#E2B54A',INK,3);poly([125,26,210,20,212,44,128,50],'#C9962E',INK,4);
  const stone=ash>0?`rgb(${L(40,190,ash)|0},${L(38,184,ash)|0},${L(48,175,ash)|0})`:'#2A2733';
  x.beginPath();x.moveTo(-62,30);x.lineTo(-62,-80);x.arc(0,-80,62,Math.PI,0);x.lineTo(62,30);x.closePath();x.fillStyle=stone;x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();
  // tripundra + eyes of Mahakal shringar
  for(let i=0;i<3;i++)ln([-40,-86+i*15,40,-86+i*15],6,ash>.4?'#6E6A64':IV);circ(0,-58,8,VER);
  if(o.face){circ(-24,-34,7,IV,INK,2);circ(24,-34,7,IV,INK,2);circ(-24,-34,3,INK);circ(24,-34,3,INK)}
  if(o.crown){poly([-56,-130,-40,-170,-20,-138,0,-182,20,-138,40,-170,56,-130],YEL,INK,3);x.beginPath();x.arc(0,-150,60,-2.6,-.5);x.lineWidth=5;x.strokeStyle=IV;x.stroke()}})}
function trishul(cx,cy,s,col=YEL){G(()=>{x.translate(cx,cy);x.scale(s,s);ln([0,-150,0,260],12,col);
  x.beginPath();x.moveTo(-70,-180);x.quadraticCurveTo(-70,-90,0,-90);x.quadraticCurveTo(70,-90,70,-180);x.lineWidth=12;x.strokeStyle=col;x.stroke();
  poly([0,-230,-16,-170,16,-170],col,INK,3);poly([-70,-210,-82,-170,-58,-170],col,INK,3);poly([70,-210,58,-170,82,-170],col,INK,3);
  ell(-12,-40,20,24,null,col,6);ell(12,-40,20,24,null,col,6)})}
// Mahakal temple: Bhumija-style tiered shikhara, ivory with vermilion bands, flag
function temple(cx,cy,s,lit=0){G(()=>{x.translate(cx,cy);x.scale(s,s);
  poly([-260,0,260,0,260,-40,-260,-40],IV,INK,4);for(let i=0;i<10;i++)ln([-240+i*53,-8,-240+i*53,-32],4,VER);
  // mandapa domes
  [[-190,-40,70],[190,-40,70]].forEach(([dx,dy,r])=>{poly([dx-r,dy,dx+r,dy,dx+r,dy-90,dx-r,dy-90],IV,INK,4);x.beginPath();x.moveTo(dx-r,dy-90);x.quadraticCurveTo(dx,dy-200,dx+r,dy-90);x.fillStyle=IV;x.fill();x.stroke();circ(dx,dy-165,10,YEL,INK,3)});
  poly([-130,-40,130,-40,130,-170,-130,-170],IV,INK,4);
  for(let i=0;i<7;i++){const y0=-170-i*62,w=125-i*15;poly([-w,y0,w,y0,w-8,y0-62,-w+8,y0-62],i%2?'#EADFC2':IV,INK,3);ln([-w+8,y0-31,w-8,y0-31],3,VER);
    for(let j=-2;j<=2;j++){circ(j*(w/2.6),y0-46,6,YEL,INK,2)}}
  const top=-170-7*62;ell(0,top-6,44,16,YEL,INK,3);circ(0,top-34,20,YEL,INK,3);ln([0,top-54,0,top-150],5,INK);
  x.beginPath();x.moveTo(0,top-150);x.quadraticCurveTo(70,top-160,110,top-130);x.quadraticCurveTo(70,top-120,0,top-110);x.fillStyle=VER;x.fill();x.strokeStyle=INK;x.lineWidth=3;x.stroke();
  x.beginPath();x.moveTo(-46,-40);x.lineTo(-46,-110);x.arc(0,-110,46,Math.PI,0);x.lineTo(46,-40);x.fillStyle=lit?`rgba(255,190,90,${.5+.5*lit})`:LAP;x.fill();x.strokeStyle=INK;x.stroke()})}
function tree(tx,ty,s,c=GRN){G(()=>{x.translate(tx,ty);x.scale(s,s);ln([0,0,0,-90],10,'#5A3A22');for(let i=0;i<5;i++){ell(Math.sin(i*2.1)*40,-110-i*26,62-i*8,30,c,INK,3)}for(let i=0;i<9;i++)circ(Math.sin(i*1.7)*44,-100-rnd(i)*120,5,IV)})}
function river(y,u,h=120,col=SKY){x.beginPath();x.moveTo(78,y);for(let xx=78;xx<=1002;xx+=20)x.lineTo(xx,y+10*Math.sin(xx/80+u*1.5));x.lineTo(1002,y+h);x.lineTo(78,y+h);x.closePath();x.fillStyle=col;x.fill();
  for(let r=0;r<4;r++)for(let i=0;i<8;i++){const xx=110+i*120+((u*25+r*40)%120);x.beginPath();x.arc(xx,y+26+r*26,16,Math.PI*1.1,Math.PI*1.9);x.lineWidth=3;x.strokeStyle='rgba(244,236,214,.55)';x.stroke()}}
function diya(cx,cy,s,u,i=0){G(()=>{x.translate(cx,cy);x.scale(s,s);x.beginPath();x.moveTo(-34,0);x.quadraticCurveTo(0,34,34,0);x.closePath();x.fillStyle='#B5562B';x.fill();x.strokeStyle=INK;x.lineWidth=3;x.stroke();
  const f=1+.12*Math.sin(u*14+i*2);const g=x.createRadialGradient(0,-24,2,0,-24,60);g.addColorStop(0,'rgba(255,200,90,.6)');g.addColorStop(1,'rgba(255,200,90,0)');x.fillStyle=g;x.fillRect(-60,-90,120,120);
  x.beginPath();x.moveTo(-9,-2);x.quadraticCurveTo(-11,-26*f,0,-44*f);x.quadraticCurveTo(11,-26*f,9,-2);x.fillStyle=YEL;x.fill()})}
function demon(cx,cy,s,k,u){if(k<=0)return;G(()=>{x.globalAlpha*=k;x.translate(cx,cy+Math.sin(u*2)*8);x.scale(s,s);
  x.beginPath();x.moveTo(-220,300);x.quadraticCurveTo(-260,40,-150,-60);x.quadraticCurveTo(-90,-150,0,-150);x.quadraticCurveTo(90,-150,150,-60);x.quadraticCurveTo(260,40,220,300);x.closePath();x.fillStyle='#2A0F1A';x.fill();x.strokeStyle=VER;x.lineWidth=5;x.stroke();
  poly([-80,-130,-150,-260,-40,-150],'#2A0F1A',VER,4);poly([80,-130,150,-260,40,-150],'#2A0F1A',VER,4);
  ell(-50,-70,26,14,YEL,null);ell(50,-70,26,14,YEL,null);circ(-50,-70,7,VER);circ(50,-70,7,VER);
  poly([-60,-10,60,-10,40,20,-40,20],VER2,INK,3);for(let i=0;i<5;i++)poly([-46+i*23,-10,-36+i*23,8,-26+i*23,-10],IV,null);
  ln([-210,40,-330,-90],22,'#2A0F1A');ln([210,40,330,-90],22,'#2A0F1A')})}
function ashParticles(cx,cy,w,h,u,k,n=120,fall=1){if(k<=0)return;G(()=>{for(let i=0;i<n;i++){const ph=(u*.25*fall+rnd(i))%1;const px=cx+(rnd(i+3)-.5)*w+Math.sin(u*1.3+i)*14,py=cy-h/2+ph*h;x.globalAlpha=k*(1-Math.abs(ph-.5)*1.6)*.9;circ(px,py,2+rnd(i+7)*4,i%4?ASH:IV)}})}
function plate(lines,cy,k,o={}){if(k<=0)return;G(()=>{x.globalAlpha*=Math.min(1,k);const s=back(k);x.translate(540,cy);x.scale(s,s);
  const sz=o.size||86,lh=sz*1.2,h=lines.length*lh+46,w=o.w||880;
  x.beginPath();x.roundRect(-w/2,-h/2,w,h,18);x.fillStyle=o.bg||IV;x.fill();x.lineWidth=6;x.strokeStyle=INK;x.stroke();x.beginPath();x.roundRect(-w/2+10,-h/2+10,w-20,h-20,12);x.lineWidth=3;x.strokeStyle=VER;x.stroke();
  lines.forEach((t,i)=>{const c=Array.isArray(t)?t[1]:INK,s2=Array.isArray(t)?(t[2]||sz):sz;T(Array.isArray(t)?t[0]:t,0,(i-(lines.length-1)/2)*lh+5,s2,c,{max:w-70})})})}
function chip(s,cx,cy,k,bg=YEL,col=INK,size=48){if(k<=0)return;G(()=>{x.globalAlpha*=Math.min(1,k);const sc=back(k);x.translate(cx,cy);x.scale(sc,sc);x.font=`700 ${size}px Mukta`;const w=x.measureText(s).width+60;
  x.beginPath();x.roundRect(-w/2,-size*.72,w,size*1.44,size*.72);x.fillStyle=bg;x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();T(s,0,3,size,col,{f:'Mukta',w:700})})}
function stamp(cx,cy,s,lab1,lab2,rot=.12){G(()=>{x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.fillStyle=IV;x.beginPath();for(let i=0;i<=40;i++){}x.fillRect(-90,-110,180,220);
  x.fillStyle=VER;for(let i=0;i<9;i++){circ(-90+i*22.5,-110,7,LAP,null);circ(-90+i*22.5,110,7,LAP,null)}for(let i=0;i<10;i++){circ(-90,-110+i*24.4,7,LAP,null);circ(90,-110+i*24.4,7,LAP,null)}
  x.fillStyle=UM;x.fillRect(-72,-92,144,150);G(()=>{x.translate(0,30);x.scale(.18,.18);temple(0,0,1)});T(lab1,0,80,30,VER2,{f:'Mukta',w:700})});
  G(()=>{x.translate(cx-120,cy+40);x.rotate(-.2);x.globalAlpha=.7;circ(0,0,70,null,INK,4);circ(0,0,56,null,INK,2);T(lab2,0,0,28,INK,{f:'Mukta',w:700});for(let i=0;i<4;i++){x.beginPath();x.moveTo(75,-24+i*16);x.bezierCurveTo(110,-34+i*16,140,-14+i*16,180,-24+i*16);x.lineWidth=3;x.strokeStyle=INK;x.stroke()}})}
function compass(cx,cy,r,ang,k){if(k<=0)return;G(()=>{x.globalAlpha*=k;x.translate(cx,cy);
  circ(0,0,r,IV,INK,6);circ(0,0,r-18,null,VER,4);for(let i=0;i<32;i++){const a=i/32*6.283;ln([Math.cos(a)*(r-28),Math.sin(a)*(r-28),Math.cos(a)*(r-(i%4?40:56)),Math.sin(a)*(r-(i%4?40:56))],i%4?2:4,INK)}
  [['उ',0],['पू',1],['द',2],['प',3]].forEach(([s,i])=>{const a=-Math.PI/2+i*Math.PI/2;T(s,Math.cos(a)*(r-90),Math.sin(a)*(r-90)+4,i==2?64:52,i==2?VER:INK)});
  G(()=>{x.rotate(ang);poly([0,-(r-110),-26,0,0,30,26,0],'#2A2733',INK,3);poly([0,(r-110),-26,0,0,-30,26,0],VER,INK,3);circ(0,0,14,YEL,INK,3)})})}
function chalkMap(cx,cy,z,k=1){G(()=>{x.globalAlpha*=k;x.translate(540,960);x.scale(z,z);x.translate(-cx,-cy);
  [CHN,NEP,PAK,BGD].forEach(p=>{x.fillStyle='rgba(11,20,64,.55)';x.fill(p);x.strokeStyle='rgba(244,236,214,.3)';x.lineWidth=1.6/z;x.stroke(p)});
  x.fillStyle='#E9DDBA';x.fill(IND);x.fill(LKA);x.save();x.clip(IND);for(let i=0;i<120;i++){circ(300+rnd(i)*700,500+rnd(i+40)*1100,3/z,'rgba(158,34,25,.25)')}x.restore();
  x.strokeStyle=VER2;x.lineWidth=4/z;x.lineJoin='round';x.stroke(IND);x.stroke(LKA)})}
const scr=(p,cx,cy,z)=>[(p[0]-cx)*z+540,(p[1]-cy)*z+960];
function pin(p,lab,k,col=YEL,size=44){if(k<=0)return;G(()=>{x.globalAlpha*=Math.min(1,k);const s=back(k);x.translate(p[0],p[1]);x.scale(s,s);
  circ(0,0,20,col,INK,5);circ(0,0,7,INK);if(lab){const yy=-58;x.font=`${size}px Rozha`;const w=x.measureText(lab).width+40;x.beginPath();x.roundRect(-w/2,yy-size*.62,w,size*1.24,12);x.fillStyle=IV;x.fill();x.strokeStyle=INK;x.lineWidth=3;x.stroke();T(lab,0,yy+3,size,INK)}})}
function route(pts,prog,col=VER,w=7,dash=[2,18]){if(prog<=0)return;G(()=>{x.setLineDash(dash);x.lineCap='round';x.lineWidth=w;x.strokeStyle=col;x.beginPath();
  const n=pts.length/2-1,end=prog*n;x.moveTo(pts[0],pts[1]);for(let i=1;i<=Math.ceil(end);i++){const f=Math.min(1,end-(i-1));x.lineTo(L(pts[2*i-2],pts[2*i],f),L(pts[2*i-1],pts[2*i+1],f))}x.stroke()})}
function clip(f){G(()=>{x.beginPath();x.rect(78,98,924,1724);x.clip();f()})}

// ---------- the film (u = voice clock; voice ends ~37.6)
function draw(u){bgNight();let a;
  // 1. hook: 12 lingas, compass swings south 0 – 7.3
  a=ph(u,-2,7.3,.01,.4);
  if(a>0)clip(()=>{x.globalAlpha=a;bgNight(LAP,UM2);stars(u,.8,40);
    const one=P(u,1.7,2.2),sw=eio(P(u,4.2,5.2));
    for(let i=0;i<12;i++){const ang=-Math.PI/2+i/12*6.283,R=345,px=540+Math.cos(ang)*R,py=1060+Math.sin(ang)*R;const me=i==6;
      G(()=>{x.globalAlpha*=me?1:L(1,.28,one);linga(px,py+30,.5,{glow:me?one:0,face:me})})}
    compass(540,1060,210,L(-2.2,Math.PI,sw)+Math.sin(u*3)*.04*(1-sw),1);
    plate([['12 ज्योतिर्लिंग',INK,84],['सिर्फ़ 1 दक्षिणमुखी!',VER2,104]],330,1,{w:900});
    G(()=>{const k=back(P(u,4.3,4.7));if(k>0){x.translate(540,1560);x.scale(k,k);poly([-40,-60,40,-60,40,10,80,10,0,90,-80,10,-40,10],VER,INK,5)}});
    chip('दक्षिण = यमराज की दिशा',540,1720,P(u,5.2,5.6),IV,INK,52);
  });
  // 2. Ujjain postcard 7.3 – 9.6
  a=ph(u,7.3,9.6,.4,.4);
  if(a>0)clip(()=>{x.globalAlpha=a;bgNight(LAP,UM);stars(u,1,50);
    G(()=>{x.translate(800,330);circ(0,0,70,IV);circ(26,-14,62,LAP)});
    tree(170,1330,1.1);tree(930,1310,.9);const z=L(.95,1.05,P(u,7.3,9.8));temple(540,1330,1.25*z,.6);
    // ghats
    for(let i=0;i<5;i++)poly([78,1330+i*30,1002,1330+i*30,1002,1360+i*30,78,1360+i*30],i%2?'#D9C8A0':IV,INK,2);
    river(1480,u,360);for(let i=0;i<6;i++)diya(160+i*150,1520+Math.sin(u*2+i)*6,.6,u,i);
    T('क्षिप्रा नदी',860,1650,48,IV,{f:'Mukta',w:700,st:6,sc:UM2});
    plate([['उज्जैन के',INK,70],['महाकाल',VER2,140]],330+0,P(u,7.5,7.9),{w:640});
    stamp(890,640,.85,'अवंतिका','उज्जैन');
  });
  // 3. Shiva Purana: Avanti attacked by Dushana 9.6 – 15.9
  a=ph(u,9.6,15.9,.4,.4);
  if(a>0)clip(()=>{x.globalAlpha=a;const red=P(u,12.8,14.2);
    const g=x.createLinearGradient(0,98,0,1300);g.addColorStop(0,`rgb(${L(11,90,red)|0},${L(20,16,red)|0},${L(64,30,red)|0})`);g.addColorStop(1,UM);x.fillStyle=g;x.fillRect(0,0,1080,1920);stars(u,1-red,40);
    // scroll
    G(()=>{const k=back(P(u,9.7,10.2));if(k>0){x.translate(540,360);x.scale(k,k);poly([-400,-110,400,-110,400,110,-400,110],'#EEDDB0',INK,5);ell(-400,0,26,120,'#C9A86A',INK,4);ell(400,0,26,120,'#C9A86A',INK,4);
      T('शिव पुराण',0,-36,86,VER2);T('कोटिरुद्र संहिता · अध्याय 16',0,52,46,INK,{f:'Mukta',w:700})}});
    // city of Avanti: walls, small temples, houses
    const cy=1500;demon(540,L(1350,1050,eo(P(u,13.4,14.6))),1.2,P(u,13.4,14.0),u);
    G(()=>{poly([78,cy,1002,cy,1002,cy-160,78,cy-160],'#E6D3A8',INK,4);for(let i=0;i<16;i++)poly([90+i*58,cy-160,120+i*58,cy-160,120+i*58,cy-196,90+i*58,cy-196],'#E6D3A8',INK,3);
      for(let i=0;i<5;i++){const hx=150+i*190;poly([hx-60,cy-160,hx+60,cy-160,hx+60,cy-280,hx-60,cy-280],i%2?IV:'#F0C7A0',INK,4);poly([hx-74,cy-280,hx,cy-350,hx+74,cy-280],VER,INK,4);poly([hx-16,cy-160,hx+16,cy-160,hx+16,cy-210,hx-16,cy-210],LAP,null)}
      poly([440,cy,640,cy,640,cy-120,440,cy-120],VER2,INK,4);x.beginPath();x.moveTo(480,cy);x.lineTo(480,cy-60);x.arc(540,cy-60,60,Math.PI,0);x.lineTo(600,cy);x.fillStyle=LAP;x.fill()});
    x.fillStyle=GRN;x.fillRect(78,cy,924,1822-cy);for(let i=0;i<30;i++)circ(100+rnd(i)*880,cy+40+rnd(i+5)*260,6,'#6FA36F');
    plate([['अवंती नगरी',INK,80]],1700,P(u,12.4,12.8)*(1-P(u,13.6,13.8)),{w:600});
    plate([['असुर',IV,62],['दूषण का हमला',YEL,92]],1690,P(u,13.6,14.0),{w:760,bg:VER2});
  });
  // 4. earth splits, Mahakal appears 15.9 – 22.0
  a=ph(u,15.9,22.0,.4,.4);
  if(a>0)clip(()=>{x.globalAlpha=a;const cr=eo(P(u,16.1,17.0)),rise=eo(P(u,17.4,18.8)),dust=P(u,20.3,21.8);
    bgNight('#3A0E22',LAP);const sh=(1-P(u,17.0,17.6))*P(u,16.1,16.3);x.translate(Math.sin(u*60)*10*sh,0);
    // light burst
    if(rise>0)G(()=>{for(let i=0;i<28;i++){const ang=i/28*6.283+u*.15;x.globalAlpha=a*rise*(.35+.25*(i%2));x.beginPath();x.moveTo(540,1180);x.lineTo(540+Math.cos(ang)*1300,1180+Math.sin(ang)*1300);x.lineTo(540+Math.cos(ang+.09)*1300,1180+Math.sin(ang+.09)*1300);x.closePath();x.fillStyle=i%2?YEL:IV;x.fill()}});
    demon(540,700,.8,(1-dust)*(1-P(u,15.9,16.2)*0),u);ashParticles(540,700,560,520,u*3,dust*(1-P(u,21.2,21.9)),160,-1);
    // ground with crack
    x.fillStyle='#5B3A22';x.fillRect(0,1300,1080,620);x.fillStyle='#7A5232';for(let i=0;i<20;i++)ell(100+rnd(i)*880,1350+rnd(i+3)*420,40,10,'#6B4529',null);
    if(cr>0){x.beginPath();x.moveTo(540-200*cr,1300);x.lineTo(500,1360);x.lineTo(560,1420);x.lineTo(520,1500);x.lineTo(580,1560);x.lineTo(560,1500);x.lineTo(610,1420);x.lineTo(550,1360);x.lineTo(540+200*cr,1300);x.closePath();x.fillStyle=YEL;x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke()}
    if(rise>0){G(()=>{x.beginPath();x.rect(0,0,1080,1330);x.clip();linga(540,L(1650,1240,rise),1.5,{glow:1,face:1,crown:1});trishul(830,L(1700,1100,rise),.9);
      G(()=>{x.translate(540,L(1650,1240,rise)-190*1.5);x.globalAlpha*=.9;ell(0,-40,30,10,VER,INK,3)})})}
    plate([['धरती फटी…',INK,90]],330,P(u,16.2,16.6)*(1-P(u,17.6,17.8)),{w:620});
    plate([['महादेव',INK,72],['महाकाल रूप में प्रकट',VER2,92]],330,P(u,17.8,18.2),{w:900});
    chip('दूषण का अंत',540,1700,P(u,20.4,20.8),IV,VER2,58);
  });
  // 5. bhasma aarti before dawn 22.0 – 28.4
  a=ph(u,22.0,28.6,.4,.4);
  if(a>0)clip(()=>{x.globalAlpha=a;bgNight('#0A0F2E','#1A1830');
    // sanctum arch, silver-ish walls
    G(()=>{x.fillStyle='#2A2440';x.fillRect(78,98,924,1724);x.beginPath();x.moveTo(160,1500);x.lineTo(160,700);x.quadraticCurveTo(160,420,540,380);x.quadraticCurveTo(920,420,920,700);x.lineTo(920,1500);x.closePath();x.fillStyle='#120E22';x.fill();x.strokeStyle=YEL;x.lineWidth=8;x.stroke();
      for(let i=0;i<14;i++){const ang=Math.PI+i/13*Math.PI;rosette(540+Math.cos(ang)*400,700+Math.sin(ang)*330*0.95,14,YEL)}});
    // moon window
    G(()=>{x.translate(800,250);circ(0,0,54,IV);circ(22,-10,48,'#2A2440');});chip('भोर से पहले',300,250,P(u,23.4,23.8),IV,INK,50);
    const ash=eio(P(u,24.8,27.4));linga(540,1290,1.9,{glow:.5,face:1,crown:1,ash});
    // ash cloth / hand sprinkling from top
    ashParticles(540,1020,300,660,u,P(u,24.6,25.2)*(1-P(u,28.0,28.4)),220);
    G(()=>{const hk=P(u,24.6,25.2)*(1-P(u,27.8,28.2));if(hk>0){x.globalAlpha*=hk;x.translate(540,640+Math.sin(u*4)*10);x.beginPath();x.moveTo(-20,-120);x.quadraticCurveTo(-120,-20,-90,30);x.quadraticCurveTo(0,70,90,30);x.quadraticCurveTo(120,-20,20,-120);x.closePath();x.fillStyle='#EFEAE0';x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();for(let i=0;i<4;i++)ln([-60+i*40,-10,-50+i*40,40],2,'#C9C2B6');poly([-24,-120,24,-120,30,-150,-30,-150],'#EFEAE0',INK,3);ln([-30,-135,30,-135],5,VER)}});
    for(let i=0;i<5;i++)diya(200+i*170,1640,.9,u,i);
    plate([['भस्म आरती',VER2,120]],1720,P(u,26.9,27.3),{w:640});
  });
  // 6. kaal ke bhi kaal 28.4 – 31.5
  a=ph(u,28.6,31.5,.4,.4);
  if(a>0)clip(()=>{x.globalAlpha=a;bgNight(LAP,UM2);stars(u,.8,50);
    // hourglass whose sand turns to ash
    G(()=>{x.translate(540,1150);const fl=P(u,28.4,31.5);x.rotate(eio(P(u,30.3,30.9))*Math.PI);
      poly([-180,-300,180,-300,180,-270,-180,-270],YEL,INK,4);poly([-180,300,180,300,180,270,-180,270],YEL,INK,4);
      x.beginPath();x.moveTo(-150,-270);x.lineTo(150,-270);x.quadraticCurveTo(150,-60,16,0);x.quadraticCurveTo(150,60,150,270);x.lineTo(-150,270);x.quadraticCurveTo(-150,60,-16,0);x.quadraticCurveTo(-150,-60,-150,-270);x.closePath();x.fillStyle='rgba(244,236,214,.18)';x.fill();x.strokeStyle=IV;x.lineWidth=5;x.stroke();
      const top=L(1,.3,fl);poly([-130*top,-270+260*(1-top)*.2,130*top,-270+260*(1-top)*.2,0,-10],'#E0A73A',null);
      poly([-140,268,140,268,0,268-L(60,200,fl)],ASH,null);ln([0,-10,0,268-L(60,200,fl)],5,ASH)});
    plate([['जो काल के भी काल हैं',INK,78]],330,P(u,28.5,28.9),{w:900});
    G(()=>{const k=back(P(u,30.7,31.1));if(k>0){x.translate(540,1660);x.scale(k,k);T('महाकाल',0,0,170,YEL,{st:16,sc:INK})}});
  });
  // 7. map end card 31.5 – end
  a=ph(u,31.5,40,.4,.01);
  if(a>0)clip(()=>{x.globalAlpha=a;bgNight(LAP,UM);stars(u,.5,30);const z=.8,cx=600,cy=1020;
    G(()=>{x.translate(0,60);chalkMap(cx,cy,z);const sk=[KED,KASHI,DEO,UJJ].map(p=>scr(p,cx,cy,z));
      route([sk[0][0],sk[0][1],sk[1][0],sk[1][1],sk[2][0],sk[2][1]],1,'rgba(158,34,25,.6)',6);
      route([sk[2][0],sk[2][1],sk[3][0],sk[3][1]],eio(P(u,31.9,33.2)),VER,9);
      pin(sk[0],'1',1,IV,34);pin(sk[1],'2',1,IV,34);pin(sk[2],'3',1,IV,34);pin(sk[3],'4 · उज्जैन',P(u,33.0,33.4),YEL,46)});
    plate([['12 ज्योतिर्लिंग यात्रा',INK,66],['पड़ाव 4/12 · महाकाल',VER2,74]],300,P(u,31.6,32.0),{w:860});
    chip('Follow · Save · Share',540,1530,P(u,34.4,34.8),IV,INK,46);
    G(()=>{const s=back(P(u,36.3,36.7));if(s>0){x.translate(540,1700);x.scale(s,s);T('जय श्री महाकाल!',0,0,104,YEL,{st:14,sc:INK})}});
  });
  border();paperTex();
}
window.setT=t=>draw(t-D);
window.ready=Promise.all(['120px Rozha','700 50px Mukta','500 30px Mukta'].map(f=>document.fonts.load(f,'महाकाल उज्जैन'))).then(()=>{draw(0);return true});
