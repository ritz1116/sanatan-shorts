// Gond painting style (Madhya Pradesh tribal art): "Hanuman ji lifted the mountain TWICE" (made 28 Dec 2026)
// Charcoal night ground, saturated turquoise / magenta / marigold / leaf green, every shape filled with
// Gond 'digna' patterns (dots, dashes, stripes, fish-scales) and outlined in cream; Gond tree of life, dotted sun badges.
const C=document.getElementById('c'),x=C.getContext('2d');
const D=0.5;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(u,a,b)=>cl((u-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const back=p=>p<=0?0:p>=1?1:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
const rnd=s=>{const v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G=f=>{x.save();f();x.restore()};
const ph=(u,a,b,fi=.35,fo=.35)=>Math.min(P(u,a-fi/2,a+fi/2),1-P(u,b-fo/2,b+fo/2));
const BG='#16110F', CRM='#FFF3D6', TUR='#17B3A6', MAG='#E2337A', MAR='#F6B91E', ORA='#EE7A22', LEAF='#6DBB44', PUR='#6E3FA3', RED='#D8322B', BRN='#6B3A22', SKY='#2C6FD1', DK='#0C0908';

// ---------- pattern tiles (Gond dignas)
const TL={};
function tile(bg,fg,kind,s=22){const k=bg+fg+kind+s;if(TL[k])return TL[k];const c=document.createElement('canvas');c.width=c.height=s;const t=c.getContext('2d');
  t.fillStyle=bg;t.fillRect(0,0,s,s);t.fillStyle=fg;t.strokeStyle=fg;t.lineCap='round';
  if(kind==='dot'){t.beginPath();t.arc(s/2,s/2,s*.15,0,7);t.fill()}
  else if(kind==='dots2'){t.beginPath();t.arc(s/4,s/4,s*.11,0,7);t.arc(s*.75,s*.75,s*.11,0,7);t.fill()}
  else if(kind==='dash'){t.lineWidth=s*.12;t.beginPath();t.moveTo(s*.2,s*.3);t.lineTo(s*.55,s*.3);t.moveTo(s*.55,s*.78);t.lineTo(s*.9,s*.78);t.stroke()}
  else if(kind==='stripe'){t.lineWidth=s*.14;t.beginPath();t.moveTo(0,s/2);t.lineTo(s,s/2);t.stroke()}
  else if(kind==='diag'){t.lineWidth=s*.13;t.beginPath();t.moveTo(0,s);t.lineTo(s,0);t.moveTo(-s/2,s/2);t.lineTo(s/2,-s/2);t.moveTo(s/2,s*1.5);t.lineTo(s*1.5,s/2);t.stroke()}
  else if(kind==='scale'){t.lineWidth=s*.1;t.beginPath();t.arc(s/2,0,s/2,0,Math.PI);t.moveTo(s,s/2);t.arc(0,s/2,s/2,0,Math.PI);t.moveTo(s*1.5,s/2);t.arc(s,s/2,s/2,0,Math.PI);t.stroke()}
  return TL[k]=x.createPattern(c,'repeat')}
// fill current path with base + pattern, outline cream
function gfill(bg,fg,kind,s,lw=6,oc=CRM){x.fillStyle=tile(bg,fg,kind,s);x.fill();if(lw){x.lineWidth=lw;x.strokeStyle=oc;x.lineJoin='round';x.stroke()}}
function E(cx,cy,rx,ry,rot,bg,fg,kind,s=22,lw=6){x.beginPath();x.ellipse(cx,cy,rx,ry,rot,0,7);gfill(bg,fg,kind,s,lw)}
function limb(pts,w,bg,fg,kind,s=18){x.lineCap='round';x.lineJoin='round';const path=()=>{x.beginPath();x.moveTo(pts[0],pts[1]);
    if(pts.length===6)x.quadraticCurveTo(pts[2],pts[3],pts[4],pts[5]);else if(pts.length===8)x.bezierCurveTo(pts[2],pts[3],pts[4],pts[5],pts[6],pts[7]);else x.lineTo(pts[2],pts[3])};
  path();x.lineWidth=w+12;x.strokeStyle=CRM;x.stroke();path();x.lineWidth=w;x.strokeStyle=tile(bg,fg,kind,s);x.stroke()}
function circ(cx,cy,r,fill,st,lw=5){x.beginPath();x.arc(cx,cy,r,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function T(s,cx,cy,size,fill,o={}){x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`;x.textAlign=o.al||'center';x.textBaseline='middle';
  if(o.max){const m=x.measureText(s).width;if(m>o.max){size*=o.max/m;x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`}}
  if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||DK;x.strokeText(s,cx,cy)}x.fillStyle=fill;x.fillText(s,cx,cy)}
// Gond label: dark plate, double coloured border with a row of dots between
function label(s,cx,cy,w,h,size,col=MAR,bd=MAG,o={}){G(()=>{x.translate(cx,cy);if(o.rot)x.rotate(o.rot);
  x.beginPath();x.roundRect(-w/2,-h/2,w,h,h/2.6);x.fillStyle=o.bg||DK;x.shadowColor='rgba(0,0,0,.5)';x.shadowBlur=18;x.fill();x.shadowColor='transparent';
  x.lineWidth=6;x.strokeStyle=bd;x.stroke();x.beginPath();x.roundRect(-w/2+16,-h/2+16,w-32,h-32,h/3.4);x.lineWidth=3;x.strokeStyle=CRM;x.stroke();
  const n=Math.floor(w/26);for(let i=0;i<n;i++){const px=-w/2+26+i*(w-52)/(n-1);circ(px,-h/2+8,3.2,CRM);circ(px,h/2-8,3.2,CRM)}
  T(s,0,5,size,col,{max:w-70})})}
// ---------- background
function ground(u){x.fillStyle=BG;x.fillRect(0,0,1080,1920);
  for(let i=0;i<70;i++){const sx=rnd(i)*1080,sy=rnd(i+40)*1300,tw=.5+.5*Math.sin(u*2+i);circ(sx,sy,1.5+rnd(i+3)*2.2,`rgba(255,243,214,${.25+.45*tw})`)}
  const v=x.createRadialGradient(540,900,500,540,960,1200);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(0,0,0,.55)');x.fillStyle=v;x.fillRect(0,0,1080,1920)}
function frame(){G(()=>{x.strokeStyle=MAR;x.lineWidth=5;x.strokeRect(28,28,1024,1864);x.strokeStyle=MAG;x.lineWidth=3;x.strokeRect(52,52,976,1816);
  for(let i=0;i<40;i++){circ(40+i*25.6,40,3,TUR);circ(40+i*25.6,1880,3,TUR)}for(let i=0;i<73;i++){circ(40,40+i*25.6,3,TUR);circ(1040,40+i*25.6,3,TUR)}})}
function hills(y,u,c1=LEAF,c2='#2F6A2A'){G(()=>{x.beginPath();x.moveTo(0,1920);x.lineTo(0,y);for(let i=0;i<=12;i++){const px=i*90;x.quadraticCurveTo(px+45,y-50-rnd(i)*40,px+90,y)}x.lineTo(1080,1920);x.closePath();gfill(c2,c1,'dash',24,6)})}
function moon(cx,cy,r,u){G(()=>{for(let k=0;k<3;k++){const n=26+k*8;for(let i=0;i<n;i++){const a=i/n*Math.PI*2+u*.15*(k%2?1:-1);circ(cx+Math.cos(a)*(r+18+k*20),cy+Math.sin(a)*(r+18+k*20),3.5-k*.7,k===1?MAG:MAR)}}
  circ(cx,cy,r,null);x.beginPath();x.arc(cx,cy,r,0,7);gfill(MAR,ORA,'scale',20,6)})}
function tree(cx,by,s,u,seed=0){G(()=>{x.translate(cx,by);x.scale(s,s);x.rotate(Math.sin(u*1.3+seed)*.015);
  limb([0,0,-10,-150,0,-300],46,BRN,ORA,'stripe',14);limb([0,-200,-60,-260,-120,-300],22,BRN,ORA,'stripe',12);limb([0,-230,70,-280,120,-330],22,BRN,ORA,'stripe',12);
  const lv=[[-120,-310,-.8],[-160,-260,-1.3],[-80,-360,-.4],[120,-340,.8],[160,-290,1.2],[60,-390,.3],[0,-420,0],[-30,-330,-.2],[40,-300,.4]];
  lv.forEach(([lx,ly,r],i)=>G(()=>{x.translate(lx,ly);x.rotate(r+Math.sin(u*2+i+seed)*.05);x.beginPath();x.moveTo(0,40);x.quadraticCurveTo(-36,0,0,-55);x.quadraticCurveTo(36,0,0,40);
    gfill(i%3?LEAF:TUR,i%2?DK:CRM,i%2?'stripe':'dot',12,4);x.beginPath();x.moveTo(0,36);x.lineTo(0,-48);x.strokeStyle=CRM;x.lineWidth=2.5;x.stroke()}));
  for(let i=0;i<5;i++){const a=u*1.6+i*1.3;circ(Math.cos(a)*170,-330+Math.sin(a*1.3)*90,5,MAR)}})}
// ---------- characters
function crown(cx,cy,s,c=MAR){G(()=>{x.translate(cx,cy);x.scale(s,s);x.beginPath();x.moveTo(-42,10);x.lineTo(-36,-40);x.lineTo(-18,-20);x.lineTo(0,-70);x.lineTo(18,-20);x.lineTo(36,-40);x.lineTo(42,10);x.closePath();gfill(c,RED,'dots2',14,5);circ(0,-74,7,MAG,CRM,3)})}
function gada(len,s=1){G(()=>{x.scale(s,s);limb([0,0,0,-len],12,MAR,BRN,'stripe',10);x.beginPath();x.arc(0,-len-36,40,0,7);gfill(MAR,ORA,'scale',16,5);circ(0,-len-82,10,MAR,CRM,4)})}
// Hanuman, facing right. o: fly (legs trail), lift (right arm up), mtn (draw mountain in raised hand), think
function hanuman(cx,cy,s,u,o={}){G(()=>{x.translate(cx,cy);x.scale(s,s);if(o.rot)x.rotate(o.rot);const br=Math.sin(u*3)*4;
  // tail
  limb([-50,70,-230,40,-220,-190,-140,-210],24,ORA,MAR,'stripe',14);circ(-140,-214,22,null,CRM,6);
  // legs
  if(o.fly){limb([-10,90,-110,150,-220,130],38,ORA,RED,'dash',18);limb([20,90,-60,190,-180,210],38,ORA,RED,'dash',18)}
  else{limb([-25,95,-45,170,-40,250],38,ORA,RED,'dash',18);limb([28,95,50,170,48,250],38,ORA,RED,'dash',18);
    E(-50,262,40,16,0,RED,MAR,'dot',12,5);E(60,262,40,16,0,RED,MAR,'dot',12,5)}
  // left arm + gada
  G(()=>{limb([-50,-50,-110,10,-90,80],32,ORA,RED,'dash',16);G(()=>{x.translate(-90,80);x.rotate(o.fly?-1.9:-.25);gada(150,.8)});circ(-90,80,20,ORA,CRM,5)});
  // torso + dhoti
  E(0,0+br*.3,88,118,0,ORA,RED,'dot',20,7);
  x.beginPath();x.moveTo(-80,40);x.quadraticCurveTo(0,80,80,40);x.lineTo(70,110);x.quadraticCurveTo(0,140,-70,110);x.closePath();gfill(MAG,MAR,'diag',16,6);
  G(()=>{x.beginPath();x.moveTo(-60,-80);x.quadraticCurveTo(10,10,60,70);x.lineWidth=12;x.strokeStyle=MAR;x.stroke();for(let i=0;i<7;i++){const p=i/6;circ(L(-60,60,p)+Math.sin(p*3)*14,L(-80,70,p),5,CRM)}});
  // head
  E(30,-170,64,60,0,ORA,RED,'dot',16,7);E(66,-148,42,30,0,MAR,ORA,'dot',10,5);
  x.beginPath();x.moveTo(80,-140);x.quadraticCurveTo(96,-128,104,-140);x.strokeStyle=DK;x.lineWidth=4;x.stroke();
  G(()=>{x.translate(46,-188);x.beginPath();x.moveTo(-18,0);x.quadraticCurveTo(0,-15,20,-2);x.quadraticCurveTo(0,10,-18,0);x.fillStyle='#fff';x.fill();x.strokeStyle=DK;x.lineWidth=3;x.stroke();circ(5,-3,6,DK)});
  E(-22,-168,16,24,0,MAR,RED,'dot',8,4);
  crown(28,-232,1);
  // right arm
  if(o.lift){limb([55,-60,200,-170,190,-370],32,ORA,RED,'dash',16);circ(190,-378,22,ORA,CRM,5);if(o.mtn)G(()=>{x.translate(190,-392);mountain(0,0,o.ms||.62,u,{held:1,glow:o.glow})})}
  else if(o.namaste){limb([55,-60,100,-40,60,-90],30,ORA,RED,'dash',16);circ(60,-95,18,ORA,CRM,5)}
  else{limb([55,-60,130,-10,170,-60],30,ORA,RED,'dash',16);circ(172,-66,19,ORA,CRM,5);if(o.mtnSide)G(()=>{x.translate(200,-90);mountain(0,0,o.ms||.5,u,{held:1,glow:o.glow})})}})}
// small Gond monkey soldier; down = 0 standing .. 1 lying
function monkey(cx,cy,s,u,c,down=0,seed=0){G(()=>{x.translate(cx,cy);x.scale(s,s);x.rotate(-down*1.45);const bob=Math.sin(u*4+seed)*(1-down)*4;x.translate(0,bob);
  limb([-30,40,-110,30,-100,-60],14,c,CRM,'stripe',10);limb([-14,50,-20,120],22,c,DK,'dash',12);limb([14,50,20,120],22,c,DK,'dash',12);
  E(0,0,46,62,0,c,DK,'dot',14,5);circ(-24,-84,13,c,CRM,4);E(8,-78,36,34,0,c,DK,'dot',12,5);E(14,-64,24,18,0,'#F7D27A',null,'dot',8,3);circ(10,-66,2.5,DK);circ(19,-66,2.5,DK);x.beginPath();x.moveTo(6,-56);x.quadraticCurveTo(14,-51,24,-56);x.strokeStyle=DK;x.lineWidth=3;x.stroke();
  if(down>.6){x.beginPath();x.moveTo(-4,-88);x.lineTo(8,-86);x.moveTo(18,-88);x.lineTo(30,-86);x.strokeStyle=DK;x.lineWidth=4;x.stroke()}else{circ(2,-88,5,DK);circ(24,-88,5,DK)}})}
function human(cx,cy,s,u,o={}){G(()=>{x.translate(cx,cy);x.scale(s,s);x.rotate(-(o.down||0)*1.5);
  limb([-22,80,-26,200],24,SKY,CRM,'dot',12);limb([22,80,26,200],24,SKY,CRM,'dot',12);E(-34,212,26,12,0,SKY,null,'dot',8,4);E(34,212,26,12,0,SKY,null,'dot',8,4);
  x.beginPath();x.moveTo(-44,-62);x.quadraticCurveTo(0,-74,44,-62);x.lineTo(66,104);x.quadraticCurveTo(0,124,-66,104);x.closePath();gfill(o.c||MAR,o.c2||RED,'diag',14,5);
  x.beginPath();x.moveTo(-44,-50);x.lineTo(50,70);x.lineWidth=12;x.strokeStyle=MAR;x.stroke();
  limb([-46,-50,-86,20,-70,70],20,SKY,CRM,'dot',10);limb([46,-50,86,20,70,70],20,SKY,CRM,'dot',10);
  E(-6,-108,48,44,0,DK,null,'dot',8,0);E(2,-110,40,44,0,SKY,CRM,'dot',10,5);
  G(()=>{x.translate(14,-116);x.beginPath();x.moveTo(-14,0);x.quadraticCurveTo(0,-11,16,-2);x.quadraticCurveTo(0,8,-14,0);x.fillStyle='#fff';x.fill();x.strokeStyle=DK;x.lineWidth=3;x.stroke();circ(4,-2,4.5,DK)});
  x.beginPath();x.moveTo(-4,-148);x.lineTo(4,-132);x.lineTo(12,-148);x.strokeStyle=RED;x.lineWidth=4;x.stroke();
  x.beginPath();x.moveTo(10,-90);x.quadraticCurveTo(22,-84,30,-92);x.strokeStyle=DK;x.lineWidth=3;x.stroke();circ(-30,-92,7,MAR,CRM,2);
  crown(0,-158,.72,MAR);
  if(o.bow)G(()=>{x.beginPath();x.arc(-100,10,115,-1.2,1.2);x.strokeStyle=BRN;x.lineWidth=9;x.stroke();x.beginPath();x.moveTo(-100+115*Math.cos(-1.2),10+115*Math.sin(-1.2));x.lineTo(-100+115*Math.cos(1.2),10+115*Math.sin(1.2));x.strokeStyle=CRM;x.lineWidth=2;x.stroke()})})}
function cloud(cx,cy,s,u){G(()=>{x.translate(cx,cy+Math.sin(u*1.5)*8);x.scale(s,s);x.beginPath();x.moveTo(-200,40);x.quadraticCurveTo(-230,-40,-150,-50);x.quadraticCurveTo(-120,-130,-30,-100);x.quadraticCurveTo(40,-170,120,-90);x.quadraticCurveTo(220,-100,210,0);x.quadraticCurveTo(240,60,160,70);x.lineTo(-160,70);x.quadraticCurveTo(-220,70,-200,40);x.closePath();gfill(PUR,DK,'scale',22,6);
  for(let i=0;i<3;i++){x.beginPath();x.arc(-80+i*80,10,26,Math.PI,0);x.strokeStyle=CRM;x.lineWidth=3;x.stroke()}
  circ(-40,-30,8,RED);circ(10,-30,8,RED)})}
function bear(cx,cy,s,u,point=0){G(()=>{x.translate(cx,cy);x.scale(s,s);const br=Math.sin(u*2.4)*3;
  limb([-40,110,-50,240],46,PUR,CRM,'dash',16);limb([40,110,50,240],46,PUR,CRM,'dash',16);
  E(0,40+br,110,150,0,PUR,CRM,'scale',22,7);E(0,60,60,90,0,MAR,ORA,'dot',14,5);
  limb([-80,-20,-140,60,-120,130],38,PUR,CRM,'dash',16);
  limb([80,-20,L(140,200,point),L(60,-60,point),L(130,230,point),L(130,-130,point)],38,PUR,CRM,'dash',16);
  E(0,-150,80,72,0,PUR,CRM,'scale',18,7);circ(-62,-205,22,PUR,CRM,5);circ(62,-205,22,PUR,CRM,5);
  E(0,-118,40,30,0,CRM,PUR,'dot',10,4);circ(0,-130,10,DK);circ(-28,-165,7,'#fff',DK,3);circ(28,-165,7,'#fff',DK,3);
  for(let i=0;i<5;i++){x.beginPath();x.moveTo(-60+i*30,-80);x.lineTo(-64+i*30,-50);x.strokeStyle=CRM;x.lineWidth=4;x.stroke()}})}
// herb mountain; o.held, o.glow (0..1), o.hide (0..1 herbs vanish), o.crack
function mountain(cx,cy,s,u,o={}){G(()=>{x.translate(cx,cy);x.scale(s,s);const g=o.glow==null?1:o.glow;
  if(g>0){const gr=x.createRadialGradient(0,-120,30,0,-120,460);gr.addColorStop(0,`rgba(255,220,90,${.55*g})`);gr.addColorStop(1,'rgba(255,220,90,0)');x.fillStyle=gr;x.fillRect(-500,-600,1000,900)}
  x.beginPath();x.moveTo(-260,60);x.lineTo(-170,-120);x.lineTo(-110,-80);x.lineTo(-20,-300);x.lineTo(70,-150);x.lineTo(130,-200);x.lineTo(260,60);
  if(o.held){x.quadraticCurveTo(150,130,40,90);x.quadraticCurveTo(-60,150,-140,95);x.quadraticCurveTo(-210,120,-260,60)}else x.lineTo(-260,60);x.closePath();
  gfill('#1E7F74',TUR,'scale',26,8);
  x.beginPath();x.moveTo(-20,-300);x.lineTo(-60,-210);x.lineTo(-20,-230);x.lineTo(10,-200);x.lineTo(30,-240);x.closePath();x.fillStyle=CRM;x.fill();
  if(o.held){for(let i=0;i<4;i++){x.beginPath();x.moveTo(-110+i*70,110+rnd(i)*15);x.lineTo(-100+i*70+rnd(i+1)*20,150+rnd(i+2)*30);x.strokeStyle=BRN;x.lineWidth=7;x.lineCap='round';x.stroke()}}
  if(o.crack){x.beginPath();x.moveTo(-260,60);for(let i=1;i<=10;i++)x.lineTo(-260+i*52,60+(i%2?-18:14)*o.crack);x.strokeStyle=MAR;x.lineWidth=7;x.stroke()}
  const hd=o.hide||0;const hs=[[-160,-40],[-60,-120],[40,-60],[150,-20],[-10,-10],[100,-120],[-110,10]];
  hs.forEach(([hx,hy],i)=>{const sc=(1-hd)*(1+.08*Math.sin(u*5+i));if(sc<=0.02)return;G(()=>{x.translate(hx,hy);x.scale(sc,sc);
    const gl=x.createRadialGradient(0,-20,2,0,-20,60);gl.addColorStop(0,`rgba(255,245,170,${.9*g})`);gl.addColorStop(1,'rgba(255,245,170,0)');x.fillStyle=gl;x.fillRect(-60,-80,120,120);
    x.beginPath();x.moveTo(0,10);x.lineTo(0,-36);x.strokeStyle=LEAF;x.lineWidth=5;x.stroke();
    [-1,1].forEach(d=>{x.beginPath();x.moveTo(0,-10);x.quadraticCurveTo(d*26,-26,d*30,-6);x.quadraticCurveTo(d*14,-4,0,-10);x.fillStyle=LEAF;x.fill()});
    circ(0,-42,9,MAR,CRM,3)})})})}
// Gond sun badge with a number
function sunBadge(cx,cy,r,n,u,c=MAG){G(()=>{x.translate(cx,cy);x.rotate(u*.4);for(let i=0;i<16;i++){x.rotate(Math.PI/8);x.beginPath();x.moveTo(-14,-r);x.lineTo(0,-r-34);x.lineTo(14,-r);x.closePath();x.fillStyle=i%2?MAR:ORA;x.fill()}
  x.rotate(-u*.4-2*Math.PI);x.beginPath();x.arc(0,0,r,0,7);gfill(c,DK,'dot',14,6);circ(0,0,r*.68,DK,CRM,4);T(n,0,8,r*1.0,MAR,{})})}
function arrowStreak(x0,y0,x1,y1,p,col=RED){if(p<=0)return;const hx=L(x0,x1,p),hy=L(y0,y1,p);G(()=>{const g=x.createLinearGradient(x0,y0,hx,hy);g.addColorStop(0,'rgba(255,200,60,0)');g.addColorStop(1,col);
  x.beginPath();x.moveTo(L(x0,x1,Math.max(0,p-.5)),L(y0,y1,Math.max(0,p-.5)));x.lineTo(hx,hy);x.strokeStyle=g;x.lineWidth=16;x.lineCap='round';x.stroke();
  const a=Math.atan2(y1-y0,x1-x0);x.translate(hx,hy);x.rotate(a);x.beginPath();x.moveTo(30,0);x.lineTo(-20,-22);x.lineTo(-10,0);x.lineTo(-20,22);x.closePath();x.fillStyle=MAR;x.fill();x.strokeStyle=CRM;x.lineWidth=4;x.stroke()})}
function fragrance(x0,y0,u,p,n=7){G(()=>{for(let k=0;k<n;k++){const off=k/n;for(let i=0;i<26;i++){const q=i/25;if(q>p)break;const ang=q*6+k;const px=x0+Math.sin(ang+u*2)*60*q+(k-n/2)*90*q,py=y0+q*560;
  circ(px,py,4.5*(1-q*.4),k%2?MAR:CRM)}}})}

function draw(u){ground(u);
  let a;
  // A. hook 0 – 3.64
  a=ph(u,-1,3.64,.1,.35);
  if(a>0)G(()=>{x.globalAlpha=a;moon(860,820,64,u);tree(930,1700,1.0,u,1);hills(1660,u);
    const fl=eo(P(u,0,1.2));hanuman(L(300,560,fl),L(1350,1120,fl)+Math.sin(u*3)*10,1.25,u,{fly:1,lift:1,mtn:1,ms:.6,rot:-.12});
    const t0=back(P(u,0,.35));G(()=>{x.translate(540,250);x.scale(t0,t0);T('हनुमान जी ने पर्वत उठाया…',0,0,74,CRM,{st:12,max:900})});
    const t1=back(P(u,1.3,1.7));if(t1>0)G(()=>{x.translate(540,390);x.scale(t1,t1);x.globalAlpha=a*(1-.55*P(u,2.4,2.7));T('एक बार नहीं,',0,0,90,TUR,{st:12})});
    const t2=back(P(u,2.45,2.85));if(t2>0)G(()=>{x.translate(540,540);x.scale(t2,t2);T('दो बार!',0,0,170,MAR,{st:16})})});
  // B. source 3.64 – 5.82
  a=ph(u,3.64,5.82,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;moon(540,700,120,u);
    const b=back(P(u,3.7,4.1));G(()=>{x.translate(540,1150);x.scale(b,b);x.beginPath();x.roundRect(-330,-200,660,400,26);gfill(MAR,ORA,'stripe',18,8);
      x.beginPath();x.roundRect(-290,-160,580,320,18);x.fillStyle=DK;x.fill();x.strokeStyle=MAG;x.lineWidth=5;x.stroke();
      T('वाल्मीकि रामायण',0,-50,84,MAR,{});const k=eo(P(u,4.9,5.3));x.globalAlpha=a*k;T('युद्ध कांड',0,60,92,TUR,{})});
    tree(140,1820,.8,u,2);tree(940,1820,.8,u,3)});
  // C. first time 5.82 – 12.08
  a=ph(u,5.82,12.08,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;hills(1640,u,'#7A4A2A',BRN);
    const fall=eio(P(u,8.4,9.9));
    const cast=[[150,1560,TUR],[300,1620,MAG],[790,1620,LEAF],[940,1560,TUR],[540,1660,PUR]];cast.forEach(([mx,my,c],i)=>monkey(mx,my,.9,u,c,cl(fall*1.3-i*.08),i));
    human(380,L(1380,1500,fall),1.0,u,{down:fall,c:MAR,bow:fall<.5});human(700,L(1380,1500,fall),1.0,u,{down:fall,c:LEAF,c2:SKY,bow:fall<.5});
    if(u<10)G(()=>{x.globalAlpha=a*(1-P(u,9.3,9.9));cloud(780,700,1.0,u)});[[380,1240],[700,1240],[180,1420],[540,1520],[900,1420]].forEach(([tx,ty],i)=>{const st=6.7+i*.22;if(u<10.2)G(()=>{x.globalAlpha=a*(1-P(u,9.6,10.2));arrowStreak(700+i*40,760,tx,ty,eo(P(u,st,st+.9)),RED)})});
    if(u>8.1&&u<9.4){const fl=1-P(u,8.1,9.4);G(()=>{x.globalAlpha=a*fl;const g=x.createRadialGradient(560,1180,10,560,1180,600*(1-fl*.5));g.addColorStop(0,'rgba(255,230,120,.9)');g.addColorStop(1,'rgba(255,230,120,0)');x.fillStyle=g;x.fillRect(0,500,1080,1300)})}
    const sb=back(P(u,5.85,6.25));G(()=>{x.translate(180,250);x.scale(sb,sb);sunBadge(0,0,86,'1',u,MAG)});
    const l0=back(P(u,5.9,6.3));G(()=>{x.translate(640,250);x.scale(l0,l0);T('पहली बार',0,0,100,MAR,{st:12})});
    const l1=back(P(u,6.6,7.0));if(l1>0)G(()=>{x.translate(540,450);x.scale(l1,l1);label('इंद्रजीत का ब्रह्मास्त्र',0,0,800,128,72,CRM,RED)});
    const l2=back(P(u,9.2,9.6));if(l2>0)G(()=>{x.translate(540,620);x.scale(l2,l2);T('राम, लक्ष्मण + पूरी सेना',0,0,86,CRM,{st:12,max:920})});
    const l3=back(P(u,11.2,11.6));if(l3>0)G(()=>{x.translate(540,740);x.scale(l3,l3);T('मूर्छित!',0,0,110,RED,{st:14,sc:CRM})})});
  // D. Jambavan + Himalaya 12.08 – 17.63
  a=ph(u,12.08,17.63,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const mp=eio(P(u,13.0,13.8));
    // Himalaya panel
    G(()=>{x.globalAlpha=a*mp;x.translate(0,(1-mp)*-60);
      const pk=(cx,base,h,w,c)=>{x.beginPath();x.moveTo(cx-w,base);x.lineTo(cx,base-h);x.lineTo(cx+w,base);x.closePath();gfill(c,CRM,'stripe',20,6);x.beginPath();x.moveTo(cx,base-h);x.lineTo(cx-w*.3,base-h*.7);x.lineTo(cx,base-h*.75);x.lineTo(cx+w*.3,base-h*.7);x.closePath();x.fillStyle=CRM;x.fill()};
      pk(210,1000,360,170,SKY);pk(870,1000,400,180,PUR);
      const lr=back(P(u,13.8,14.2));if(lr>0)G(()=>{x.translate(210,1060);x.scale(lr,lr);label('ऋषभ',0,0,240,96,58,MAR,TUR)});
      const lk=back(P(u,14.45,14.85));if(lk>0)G(()=>{x.translate(870,1060);x.scale(lk,lk);label('कैलास',0,0,260,96,58,MAR,TUR)});
      const gm=eo(P(u,15.6,16.6));if(gm>0)mountain(540,960,.85*gm,u,{glow:gm})});
    bear(L(250,300,mp),L(1450,1500,mp),.95,u,eio(P(u,12.6,13.3)));
    const l0=back(P(u,12.1,12.5));G(()=>{x.translate(540,240);x.scale(l0,l0);label('जाम्बवान बोले:',0,0,640,120,70,MAR,MAG)});
    const l1=back(P(u,13.1,13.5));if(l1>0)G(()=>{x.translate(540,400);x.scale(l1,l1);T('हिमालय जाओ!',0,0,100,TUR,{st:12})});
    const l2=back(P(u,16.0,16.4));if(l2>0)G(()=>{x.translate(700,1300);x.scale(l2,l2);T('औषधियों का',0,-50,62,CRM,{st:10});T('चमकता पर्वत',0,40,74,MAR,{st:10})})});
  // E. herbs hide 17.63 – 19.41
  a=ph(u,17.63,19.41,.35,.25);
  if(a>0)G(()=>{x.globalAlpha=a;moon(860,300,56,u);const hd=eio(P(u,18.3,19.2));
    mountain(540,1180,1.25,u,{glow:1-hd*.85,hide:hd});hanuman(840,1560,.75,u,{});
    const q=back(P(u,18.8,19.1));if(q>0)G(()=>{x.translate(930,1240);x.scale(q,q);T('?',0,0,140,MAR,{st:12})});
    const l=back(P(u,17.85,18.25));G(()=>{x.translate(540,320);x.scale(l,l);T('पर जड़ी-बूटियाँ',0,-60,84,CRM,{st:12});T('छिप गईं!',0,70,130,MAG,{st:14,sc:CRM})})});
  // F. uproot + fly + army rises 19.41 – 24.58
  a=ph(u,19.41,24.58,.25,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const lift=eio(P(u,20.7,21.6)),fly=eio(P(u,21.9,22.6));
    if(fly<1)G(()=>{x.globalAlpha=a*(1-fly);const sh=u<20.7?Math.sin(u*60)*6*P(u,19.6,20.0):0;
      hills(1700,u);const hy=L(1640,1560,lift);
      mountain(L(380,710+180*.95,lift)+sh,L(1560,hy-392*.95,lift),L(1.0,.6*.95,lift),u,{glow:.35+lift*.65,crack:P(u,19.6,20.6)*(1-lift),held:lift>.05,hide:.85-lift*.85});
      hanuman(710,hy,.95,u,{lift:1});
      if(u<20.8)for(let i=0;i<8;i++){const p=(u*2+i/8)%1;circ(300+i*65,1680-p*40,6*(1-p),MAR)}});
    if(fly>0)G(()=>{x.globalAlpha=a*fly;const rise=eio(P(u,23.1,24.2));hills(1680,u,'#7A4A2A',BRN);
      hanuman(L(1100,650,fly),L(500,520,fly)+Math.sin(u*3)*8,.8,u,{fly:1,lift:1,mtn:1,ms:.55,rot:-.1});
      fragrance(650,420,u,P(u,22.2,23.2));
      [[170,1520,TUR],[360,1580,MAG],[720,1580,LEAF],[910,1520,PUR]].forEach(([mx,my,c],i)=>monkey(mx,my,.9,u,c,1-cl(rise*1.3-i*.1),i))});
    const l0=back(P(u,19.55,19.95));G(()=>{x.globalAlpha=a*(1-P(u,22.0,22.3));x.translate(540,300);x.scale(l0,l0);T('पूरा शिखर ही',0,-60,84,CRM,{st:12});T('उखाड़ लाए!',0,70,130,MAR,{st:14})});
    const l1=back(P(u,22.6,23.0));if(l1>0)G(()=>{x.translate(540,1180);x.scale(l1,l1);label('सुगंध से ही सब उठ खड़े!',0,0,900,130,72,MAR,TUR)})});
  // G. second time 24.58 – 29.79
  a=ph(u,24.58,29.79,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;hills(1650,u,'#2F6A2A','#173A16');const hit=eio(P(u,26.1,27.0));
    human(L(560,520,hit),L(1400,1520,hit),1.05,u,{down:hit,c:LEAF,c2:SKY,bow:hit<.4});
    if(u<27.4)G(()=>{x.globalAlpha=a*(1-P(u,26.9,27.4));arrowStreak(-40,1050,500,1350,eo(P(u,25.5,26.3)),MAR)});
    const su=eo(P(u,27.8,28.5));if(su>0)G(()=>{x.globalAlpha=a*su;monkey(860,1440,1.15,u,MAR,0,3);
      G(()=>{x.translate(790,1560);x.beginPath();x.moveTo(-60,-30);x.lineTo(60,-30);x.lineTo(40,40);x.lineTo(-40,40);x.closePath();gfill(BRN,MAR,'stripe',12,5);limb([10,-30,50,-110],12,MAR,BRN,'stripe',8)})});
    const sb=back(P(u,24.6,25.0));G(()=>{x.translate(180,250);x.scale(sb,sb);sunBadge(0,0,86,'2',u,TUR)});
    const l0=back(P(u,24.65,25.05));G(()=>{x.translate(640,250);x.scale(l0,l0);T('दूसरी बार',0,0,100,MAR,{st:12})});
    const l1=back(P(u,25.5,25.9));if(l1>0)G(()=>{x.translate(540,450);x.scale(l1,l1);label('रावण की शक्ति',0,0,640,124,72,CRM,RED)});
    const l2=back(P(u,27.0,27.4));if(l2>0)G(()=>{x.translate(540,620);x.scale(l2,l2);T('लक्ष्मण जी घायल',0,0,92,RED,{st:12,sc:CRM})});
    const l3=back(P(u,28.2,28.6));if(l3>0)G(()=>{x.translate(800,1160);x.scale(l3,l3);label('वैद्य सुषेण',0,0,380,100,60,MAR,LEAF)})});
  // H. Hanuman's words 29.79 – 34.18
  a=ph(u,29.79,34.18,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;tree(920,1840,.9,u,4);hills(1700,u);
    hanuman(420,1430,1.05,u,{lift:1,mtn:1,ms:.6});
    const b=back(P(u,30.0,30.4));G(()=>{x.translate(540,430);x.scale(b,b);x.beginPath();x.roundRect(-440,-210,880,420,60);x.fillStyle=CRM;x.fill();x.strokeStyle=MAG;x.lineWidth=8;x.stroke();
      x.beginPath();x.moveTo(-120,205);x.lineTo(-180,300);x.lineTo(-40,205);x.fillStyle=CRM;x.fill();
      for(let i=0;i<30;i++)circ(-410+i*28.3,-190,3.4,MAG);
      const p1=eo(P(u,30.15,30.5));x.globalAlpha=a*p1;T('“पहचान नहीं पाया,',0,-90,74,DK,{max:820});
      const p2=eo(P(u,32.15,32.5));x.globalAlpha=a*p2;T('इसलिए पूरा शिखर',0,10,80,RED,{max:820});T('ले आया!”',0,110,80,RED,{})});
    const s=eo(P(u,33.3,33.7));x.globalAlpha=a*s*.9;T('— युद्ध कांड (सर्ग 101)',540,760,44,MAR,{f:'Mukta',w:500})});
  // I. CTA 34.18 – end
  a=ph(u,34.18,60,.35,.1);
  if(a>0)G(()=>{x.globalAlpha=a;moon(540,640,90,u);hills(1640,u);
    hanuman(560,1310,1.05,u,{fly:1,lift:1,mtn:1,ms:.55,rot:-.08});
    const c1=back(P(u,34.2,34.6)),c2=back(P(u,34.95,35.35)),j=back(P(u,35.9,36.3));
    G(()=>{x.translate(300,250);x.scale(c1,c1);label('सेव करें',0,0,400,116,64,MAR,MAG)});
    G(()=>{x.translate(780,250);x.scale(c2,c2);label('शेयर करें',0,0,400,116,64,MAR,TUR)});
    if(j>0)G(()=>{x.translate(540,430);x.scale(j,j);T('जय बजरंगबली!',0,0,118,MAR,{st:14})});
    x.globalAlpha=a*.85;T('स्रोत: वाल्मीकि रामायण, युद्ध कांड, सर्ग 74 व 101',540,1650,36,CRM,{f:'Mukta',w:500,st:8})});
  frame();
}
window.setT=t=>draw(t-D);
window.ready=Promise.all(['120px Rozha','700 50px Mukta','500 30px Mukta'].map(f=>document.fonts.load(f,'हनुमान पर्वत'))).then(()=>{draw(0);return true});
