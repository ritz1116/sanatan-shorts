// Sohrai / Khovar wall-painting look (Jharkhand): "Baidyanath Dham – Ravana and the Jyotirlinga" (made 26 Dec 2026)
// Terracotta mud wall, rice-paste white lines, ochre + charcoal + kaccha green; comb-scratched borders, dotted fills,
// stylised Sohrai cattle and figures. India map in chalk for the journey.
const C=document.getElementById('c'),x=C.getContext('2d');
const D=0.5;
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(u,a,b)=>cl((u-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const back=p=>p<=0?0:p>=1?1:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
const rnd=s=>{const v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G=f=>{x.save();f();x.restore()};
const ph=(u,a,b,fi=.4,fo=.4)=>Math.min(P(u,a-fi/2,a+fi/2),1-P(u,b-fo/2,b+fo/2));
const MUD='#9A4527',MUD2='#7A321B',DARK='#3A1A10',WH='#F7EEDC',OCH='#E6A63A',CH='#22140E',GRN='#6F8C3A',RED='#C8321E',SAF='#F08A1C',STONE='#2B2A33';
const K=37,CF=0.927, pj=(lat,lon)=>[(lon-82)*K*CF+540,(23-lat)*K+1000];
const IND=new Path2D(MAPD.India), NEP=new Path2D(MAPD.Nepal), LKA=new Path2D(MAPD['Sri Lanka']), CHN=new Path2D(MAPD.China), BGD=new Path2D(MAPD.Bangladesh), PAK=new Path2D(MAPD.Pakistan);
const KAIL=pj(31.07,81.31), DEO=pj(24.49,86.70), LANKA=pj(7.9,80.7), KED=pj(30.735,79.067), KASHI=pj(25.311,83.011);

function T(s,cx,cy,size,fill,o={}){x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`;x.textAlign=o.al||'center';x.textBaseline='middle';
  if(o.max){const m=x.measureText(s).width;if(m>o.max){size*=o.max/m;x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`}}
  if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||CH;x.strokeText(s,cx,cy)}
  x.fillStyle=fill;x.fillText(s,cx,cy)}
function circ(cx,cy,r,fill,st=null,lw=5){x.beginPath();x.arc(cx,cy,r,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function ell(cx,cy,rx,ry,fill,st=null,lw=5){x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function ln(p,w=5,c=WH){x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';x.stroke()}
function poly(p,fill,st=WH,lw=5){x.beginPath();x.moveTo(p[0],p[1]);for(let i=2;i<p.length;i+=2)x.lineTo(p[i],p[i+1]);x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.lineJoin='round';x.stroke()}}
function dots(cx,cy,w,h,step,col=WH,r=3.2){x.fillStyle=col;for(let yy=-h/2;yy<=h/2;yy+=step)for(let xx=-w/2;xx<=w/2;xx+=step){x.beginPath();x.arc(cx+xx+((yy/step)%2?step/2:0),cy+yy,r,0,7);x.fill()}}

// ---------- the wall
function wall(){x.fillStyle=MUD;x.fillRect(0,0,1080,1920);
  for(let i=0;i<26;i++){const g=x.createRadialGradient(rnd(i)*1080,rnd(i+7)*1920,0,rnd(i)*1080,rnd(i+7)*1920,120+rnd(i+3)*260);g.addColorStop(0,i%3?'rgba(60,20,8,.16)':'rgba(200,110,60,.14)');g.addColorStop(1,'rgba(0,0,0,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920)}
  x.globalAlpha=.06;for(let i=0;i<500;i++){x.fillStyle=i%2?'#000':'#fff';x.fillRect(rnd(i*3.1)*1080,rnd(i*7.7)*1920,2+rnd(i)*3,2+rnd(i+1)*3)}x.globalAlpha=1;
  // comb-scratched border bands (Khovar)
  G(()=>{x.fillStyle=DARK;x.fillRect(0,0,1080,70);x.fillRect(0,1850,1080,70);x.fillRect(0,0,46,1920);x.fillRect(1034,0,46,1920);
    x.strokeStyle=OCH;x.lineWidth=3;for(let i=0;i<54;i++){const xx=i*20+10;ln([xx,8,xx+10,62],3,OCH);ln([xx,1858,xx+10,1912],3,OCH)}
    for(let i=0;i<96;i++){const yy=i*20+10;ln([8,yy,38,yy+10],3,OCH);ln([1042,yy,1072,yy+10],3,OCH)}
    x.strokeStyle=WH;x.lineWidth=4;x.strokeRect(58,82,964,1756);
    for(let i=0;i<24;i++){const xx=78+i*40.5;poly([xx,90,xx+20,118,xx+40,90],null,WH,3);poly([xx,1830,xx+20,1802,xx+40,1830],null,WH,3)}})}

// ---------- motifs
function linga(cx,cy,s,glow=0){G(()=>{x.translate(cx,cy);x.scale(s,s);
  if(glow>0){const g=x.createRadialGradient(0,-40,10,0,-40,260);g.addColorStop(0,`rgba(255,214,120,${.75*glow})`);g.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=g;x.fillRect(-300,-320,600,560)}
  x.beginPath();x.moveTo(-110,30);x.lineTo(110,30);x.quadraticCurveTo(150,30,150,50);x.lineTo(-150,50);x.quadraticCurveTo(-150,30,-110,30);x.fillStyle=STONE;x.fill();
  ell(0,40,130,30,STONE,WH,4);x.beginPath();x.moveTo(120,36);x.lineTo(190,30);x.lineTo(190,48);x.lineTo(124,50);x.fillStyle=STONE;x.fill();x.strokeStyle=WH;x.lineWidth=4;x.stroke();
  x.beginPath();x.moveTo(-58,32);x.lineTo(-58,-70);x.arc(0,-70,58,Math.PI,0);x.lineTo(58,32);x.closePath();x.fillStyle=STONE;x.fill();x.strokeStyle=WH;x.lineWidth=4;x.stroke();
  for(let i=0;i<3;i++)ln([-36,-72+i*16,36,-72+i*16],5,WH);circ(0,-46,7,RED)})}
function fire(cx,cy,s,u,k=1){G(()=>{x.translate(cx,cy);x.scale(s,s);
  poly([-180,0,180,0,140,60,-140,60],DARK,WH,5);for(let i=0;i<9;i++)ln([-150+i*37,12,-130+i*37,48],3,OCH);
  for(let i=0;i<7;i++){const ph=u*9+i*1.7,h=(120+60*Math.sin(ph))*k,xx=-120+i*40;
    x.beginPath();x.moveTo(xx-26,0);x.quadraticCurveTo(xx-20,-h*.5,xx+Math.sin(ph)*10,-h);x.quadraticCurveTo(xx+22,-h*.5,xx+26,0);x.closePath();x.fillStyle=i%2?OCH:SAF;x.fill();x.strokeStyle=WH;x.lineWidth=3;x.stroke()}})}
// Sohrai-style human: triangle torso, round head, stick limbs with white outline
function person(cx,cy,s,o={}){G(()=>{x.translate(cx,cy);x.scale(o.flip?-s:s,s);const body=o.body||CH;
  const legA=o.walk?Math.sin(o.walk)*16:0;ln([-14,40,-24-legA,150],12,WH);ln([14,40,24+legA,150],12,WH);ln([-14,40,-24-legA,150],6,body);ln([14,40,24+legA,150],6,body);
  poly([0,-90,-62,50,62,50],body,WH,5);dots(0,10,60,40,16,OCH,3);
  const ar=o.arms||[[-40,-40,-90,10],[40,-40,90,10]];ar.forEach(a=>{ln(a,12,WH);ln(a,6,body)});
  if(o.heads){const n=o.heads.length;for(let i=0;i<n;i++){const hx=(i-(n-1)/2)*38,hy=-118-Math.abs(i-(n-1)/2)*-0;const st=o.heads[i];
      if(st>0)circ(hx,hy,22,L(0,1,st)>.5?OCH:OCH,WH,4);else circ(hx,hy,22,null,'rgba(247,238,220,.55)',3);
      if(st>0){circ(hx-7,hy-3,3,CH);circ(hx+7,hy-3,3,CH)}}
    poly([-40,-150,-26,-176,-10,-152,0,-182,10,-152,26,-176,40,-150],OCH,WH,4)}
  else{circ(0,-118,30,o.face||OCH,WH,5);circ(-10,-122,3.5,CH);circ(10,-122,3.5,CH);if(o.turban)poly([-30,-128,0,-160,30,-128],o.turban,WH,4)}
  if(o.staff){ln([95,-120,95,150],8,OCH);}})}
function cow(cx,cy,s,u){G(()=>{x.translate(cx,cy);x.scale(s,s);
  for(let i=0;i<4;i++){const lx=-70+i*46;ln([lx,30,lx+Math.sin(u*4+i)*4,110],10,WH)}
  ell(0,0,110,52,WH);dots(0,0,150,60,22,MUD,4);ln([-95,-10,-150,40],8,WH);
  ell(115,-34,36,26,WH);poly([128,-56,150,-96,140,-52],WH,null);poly([100,-56,88,-98,112,-58],WH,null);circ(124,-38,4,CH)})}
function shivaSign(cx,cy,s,k,u){G(()=>{x.translate(cx,cy);x.scale(s,s);x.globalAlpha*=k;
  for(let i=0;i<24;i++){const a=i/24*6.283+u*.2;ln([Math.cos(a)*150,Math.sin(a)*150,Math.cos(a)*(210+20*Math.sin(u*3+i)),Math.sin(a)*(210+20*Math.sin(u*3+i))],6,i%2?OCH:WH)}
  circ(0,0,140,DARK,WH,6);circ(0,0,120,null,OCH,3);
  ln([0,-95,0,100],10,WH);x.beginPath();x.moveTo(-52,-70);x.quadraticCurveTo(-52,-10,0,-10);x.quadraticCurveTo(52,-10,52,-70);x.lineWidth=10;x.strokeStyle=WH;x.stroke();
  poly([0,-118,-12,-90,12,-90],WH,null);poly([-52,-92,-62,-66,-42,-66],WH,null);poly([52,-92,42,-66,62,-66],WH,null);
  x.beginPath();x.arc(-70,40,34,-1.2,1.9);x.lineWidth=8;x.strokeStyle=OCH;x.stroke();
  poly([20,40,60,20,60,60],OCH,WH,3);poly([100,40,60,20,60,60],OCH,WH,3)})}
function temple(cx,cy,s,rise=1){G(()=>{x.translate(cx,cy);x.scale(s,s);x.beginPath();x.rect(-400,-900,800,900);x.clip();x.translate(0,(1-rise)*700);
  poly([-170,0,170,0,170,-150,-170,-150],WH,CH,5);
  x.beginPath();x.moveTo(-150,-150);x.quadraticCurveTo(-160,-430,0,-560);x.quadraticCurveTo(160,-430,150,-150);x.closePath();x.fillStyle=WH;x.fill();x.strokeStyle=CH;x.lineWidth=5;x.stroke();
  for(let i=1;i<6;i++){const yy=-150-i*68,w=150-i*i*3.6;ln([-w,yy,w,yy],4,RED)}
  ell(0,-575,40,16,OCH,CH,4);circ(0,-600,18,OCH,CH,4);ln([0,-618,0,-720],6,OCH);
  // panchshul (five prongs)
  for(let i=-2;i<=2;i++){ln([i*18,-700,i*18,-760+Math.abs(i)*12],6,OCH);poly([i*18,-780+Math.abs(i)*12,i*18-8,-758+Math.abs(i)*12,i*18+8,-758+Math.abs(i)*12],OCH,null)}
  ln([-40,-700,40,-700],6,OCH);
  x.beginPath();x.moveTo(-50,0);x.lineTo(-50,-90);x.arc(0,-90,50,Math.PI,0);x.lineTo(50,0);x.fillStyle=DARK;x.fill();
  ln([60,-560,60,-640],5,CH);poly([60,-640,140,-620,60,-600],RED,CH,3)})}
function kanwariya(cx,cy,s,u,i){G(()=>{x.translate(cx,cy+Math.abs(Math.sin(u*6+i))*-6);x.scale(s,s);
  ln([-60,-60,60,-60],7,OCH);ln([-60,-60,-60,-30],3,WH);ln([60,-60,60,-30],3,WH);ell(-60,-18,16,14,WH);ell(60,-18,16,14,WH);
  const w=u*6+i;ln([-6,10,-14-Math.sin(w)*8,60],8,SAF);ln([6,10,14+Math.sin(w)*8,60],8,SAF);poly([0,-60,-24,14,24,14],SAF,WH,3);circ(0,-78,16,OCH,WH,3)})}
function lotus(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);for(let i=-2;i<=2;i++){G(()=>{x.rotate(i*.38);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-18,-30,0,-60);x.quadraticCurveTo(18,-30,0,0);x.fillStyle=i%2?'#F2A3A0':WH;x.fill();x.strokeStyle=WH;x.lineWidth=2;x.stroke()})}})}
// chalk map with camera (map coords -> screen)
function chalkMap(cx,cy,z,k=1){G(()=>{x.globalAlpha*=k;x.translate(540,960);x.scale(z,z);x.translate(-cx,-cy);
  [CHN,NEP,PAK,BGD].forEach(p=>{x.fillStyle='rgba(58,26,16,.35)';x.fill(p);x.strokeStyle='rgba(247,238,220,.35)';x.lineWidth=1.6/z;x.stroke(p)});
  x.fillStyle=MUD2;x.fill(IND);x.fill(LKA);x.save();x.clip(IND);x.globalAlpha*=.5;for(let yy=400;yy<1700;yy+=14){x.beginPath();x.moveTo(0,yy);x.lineTo(1200,yy+40);x.strokeStyle='rgba(230,166,58,.35)';x.lineWidth=1.2/z;x.stroke()}x.restore();
  x.strokeStyle=WH;x.lineWidth=4/z;x.lineJoin='round';x.stroke(IND);x.stroke(LKA)})}
const scr=(p,cx,cy,z)=>[(p[0]-cx)*z+540,(p[1]-cy)*z+960];
function pin(p,lab,k,col=OCH,size=46,below=0){if(k<=0)return;G(()=>{x.globalAlpha*=Math.min(1,k);const s=back(k);x.translate(p[0],p[1]);x.scale(s,s);
  circ(0,0,20,col,WH,5);circ(0,0,7,WH);if(lab){const yy=below?62:-56;x.font=`${size}px Rozha`;const w=x.measureText(lab).width+40;x.beginPath();x.roundRect(-w/2,yy-size*.62,w,size*1.24,12);x.fillStyle=CH;x.fill();x.strokeStyle=WH;x.lineWidth=3;x.stroke();T(lab,0,yy+3,size,WH)}})}
function route(pts,prog,col=WH,w=7,dash=[2,18]){if(prog<=0)return;G(()=>{x.setLineDash(dash);x.lineCap='round';x.lineWidth=w;x.strokeStyle=col;x.beginPath();
  const n=pts.length/2-1,end=prog*n;x.moveTo(pts[0],pts[1]);for(let i=1;i<=Math.ceil(end);i++){const f=Math.min(1,end-(i-1));x.lineTo(L(pts[2*i-2],pts[2*i],f),L(pts[2*i-1],pts[2*i+1],f))}x.stroke()})}
function along(pts,prog){const n=pts.length/2-1,e=cl(prog)*n,i=Math.min(n-1,Math.floor(e)),f=e-i;return[L(pts[2*i],pts[2*i+2],f),L(pts[2*i+1],pts[2*i+3],f)]}
// caption plate: charcoal band with white Rozha
function plate(lines,cy,k,o={}){if(k<=0)return;G(()=>{x.globalAlpha*=Math.min(1,k);const s=back(k);x.translate(540,cy);x.scale(s,s);
  const sz=o.size||88,lh=sz*1.18,h=lines.length*lh+50,w=o.w||900;x.beginPath();x.moveTo(-w/2,-h/2);x.lineTo(w/2,-h/2+6);x.lineTo(w/2-10,h/2);x.lineTo(-w/2+8,h/2-6);x.closePath();x.fillStyle=o.bg||CH;x.fill();x.strokeStyle=OCH;x.lineWidth=4;x.stroke();
  lines.forEach((t,i)=>{const c=Array.isArray(t)?t[1]:WH,s2=Array.isArray(t)?(t[2]||sz):sz;T(Array.isArray(t)?t[0]:t,0,(i-(lines.length-1)/2)*lh+4,s2,c,{max:w-60})})})}
function chip(s,cx,cy,k,bg=OCH,col=CH,size=48){if(k<=0)return;G(()=>{x.globalAlpha*=Math.min(1,k);const sc=back(k);x.translate(cx,cy);x.scale(sc,sc);x.font=`700 ${size}px Mukta`;const w=x.measureText(s).width+56;
  x.beginPath();x.roundRect(-w/2,-size*.7,w,size*1.4,size*.7);x.fillStyle=bg;x.fill();x.strokeStyle=WH;x.lineWidth=3;x.stroke();T(s,0,3,size,col,{f:'Mukta',w:700})})}
function hills(k,u){G(()=>{x.globalAlpha*=k;const lay=[[1380,GRN,0],[1460,MUD2,1],[1540,DARK,2]];lay.forEach(([y,c,i])=>{x.beginPath();x.moveTo(46,1850);for(let xx=46;xx<=1034;xx+=20)x.lineTo(xx,y-60*Math.sin(xx/170+i*1.3)-30*Math.sin(xx/70+i));x.lineTo(1034,1850);x.closePath();x.fillStyle=c;x.fill();x.strokeStyle=WH;x.lineWidth=3;x.stroke()});
  for(let i=0;i<6;i++){const tx=110+i*170,ty=1400-50*Math.sin(tx/170);ln([tx,ty,tx,ty-90],6,WH);for(let j=0;j<4;j++)poly([tx-40+j*4,ty-40-j*24,tx,ty-90-j*24,tx+40-j*4,ty-40-j*24],null,WH,3)}})}

// ---------- the film (u = voice clock; voice ends ~37.5)
const KR=[KAIL[0],KAIL[1],600,800,DEO[0],DEO[1]], DL=[DEO[0],DEO[1],640,1150,560,1400,LANKA[0],LANKA[1]];
function draw(u){wall();
  // 1. hook 0 – 4.5 : Kailash -> Deoghar on the chalk map, Lanka dashed
  let a=ph(u,-2,4.5,.01,.45);
  if(a>0)G(()=>{x.globalAlpha=a;const z=L(1.25,1.5,eio(P(u,-.5,4.4))),cx=L(600,640,P(u,-.5,4.4)),cy=L(880,900,P(u,-.5,4.4));
    G(()=>{x.beginPath();x.rect(60,84,960,1752);x.clip();x.translate(0,120);chalkMap(cx,cy,z);
      const k=scr(KAIL,cx,cy,z),d=scr(DEO,cx,cy,z),l=scr(LANKA,cx,cy,z),m=scr([600,800],cx,cy,z);
      const pts=[k[0],k[1],m[0],m[1],d[0],d[1]];const pr=eio(P(u,-.3,2.3));route(pts,pr,OCH,8);
      const pl=[d[0],d[1],...scr([640,1150],cx,cy,z),...scr([560,1400],cx,cy,z),l[0],l[1]];route(pl,P(u,.6,2.0),'rgba(247,238,220,.55)',5,[10,14]);
      pin(k,'कैलाश',P(u,-.4,0),WH,40);
      const rv=along(pts,pr);G(()=>{x.translate(rv[0]+85,rv[1]-30);x.scale(.85,.85);person(0,0,1,{heads:Array(10).fill(1),body:RED,walk:u*8,arms:[[-40,-40,-70,-120],[40,-40,70,-120]]});linga(0,-250,.5,.8)});
      if(u>2.7){const q=back(P(u,2.7,3.1));pin(d,'देवघर ?',q,SAF,56,1)}});
    plate(['रावण ये ज्योतिर्लिंग',['लंका ले जा रहा था…',OCH]],290,P(u,-.6,-.2),{size:84});
  });
  a=ph(u,2.6,4.6,.3,.45);if(a>0)G(()=>{x.globalAlpha=a;plate([['फिर ये झारखंड के',WH,70],['देवघर में कैसे रह गया?',OCH,92]],1600,P(u,2.6,3.0),{w:960})});
  // 2. tapas 4.5 – 8.7 : heads offered one by one
  a=ph(u,4.5,8.75,.45,.4);
  if(a>0)G(()=>{x.globalAlpha=a;const g=x.createRadialGradient(540,1300,20,540,1300,620);g.addColorStop(0,'rgba(255,170,60,.45)');g.addColorStop(1,'rgba(255,170,60,0)');x.fillStyle=g;x.fillRect(0,600,1080,1300);
    fire(720,1540,1.2,u);const n=Math.floor(cl((u-5.9)/(8.2-5.9))*9+(u>=5.9?1:0));const hs=Array.from({length:10},(_,i)=>i<Math.min(9,n)?0:1);
    person(360,1100,1.5,{heads:hs,body:RED,arms:[[-40,-40,-10,20],[40,-40,10,20]]});
    for(let i=0;i<Math.min(9,n);i++){const tt=P(u,5.9+i*.255,5.9+i*.255+.5);if(tt<1){const sx=360+(i-4)*57,sy=1100-177;G(()=>{x.globalAlpha*=1-tt;lotus(L(sx,720,tt),L(sy,1490,eio(tt)),1.2)})}}
    chip('शिव पुराण · कोटिरुद्र संहिता',540,250,P(u,4.6,5.0),OCH,CH,46);
    if(n>0)G(()=>{const c=back(P(u,5.9,6.2));x.translate(820,800);x.scale(c,c);circ(0,0,110,CH,OCH,6);T(String(Math.min(9,n)),0,0,130,OCH);T('सिर अर्पित',0,150,54,WH,{st:8})});
    plate(['तप में अपने',[ 'नौ सिर अर्पित किए',OCH]],460,P(u,5.6,6.0),{size:76,w:620});
  });
  // 3. Mahadev appears, heads restored -> Vaidyanath 8.7 – 14.3
  a=ph(u,8.7,14.3,.4,.4);
  if(a>0)G(()=>{x.globalAlpha=a;const sk=eo(P(u,8.6,9.4));shivaSign(540,560,L(.6,1.1,sk),sk,u);
    const r=Array.from({length:10},(_,i)=>i===9?1:P(u,9.4+i*.17,9.6+i*.17));
    person(540,1470,1.5,{heads:r,body:RED,arms:[[-40,-40,-20,-110],[40,-40,20,-110]]});
    for(let i=0;i<10;i++){const tt=P(u,9.4+i*.17,9.9+i*.17);if(tt>0&&tt<1)G(()=>{x.globalAlpha*=1-tt;circ(540+(i-4.5)*57,1470-177,22+tt*40,null,OCH,4)})}
    const v=P(u,9.4,9.8)*(1-P(u,12.1,12.4));chip('वैद्य की तरह जोड़ दिए',540,960,v,CH,WH,54);
    const t=P(u,12.4,12.8);if(t>0)G(()=>{const s=back(t);x.translate(540,960);x.scale(s,s);x.globalAlpha*=Math.min(1,t);
      x.beginPath();x.roundRect(-430,-120,860,250,30);x.fillStyle=CH;x.fill();x.strokeStyle=OCH;x.lineWidth=6;x.stroke();
      T('वैद्य + नाथ',0,-52,62,OCH);T('वैद्यनाथ',0,52,150,WH,{st:10,sc:RED})});
    const m=P(u,11.3,11.7);if(m>0)chip('मान्यता',870,1080,m*(1-P(u,13.9,14.3)),OCH,CH,42);
  });
  // 4. the condition 14.3 – 18.0
  a=ph(u,14.3,18.0,.4,.4);
  if(a>0)G(()=>{x.globalAlpha=a;plate([['शर्त',OCH,110]],330,P(u,14.2,14.6),{w:420});
    const dn=eio(P(u,15.0,16.0));const gy=1400;ln([120,gy,960,gy],8,WH);for(let i=0;i<22;i++)ln([130+i*38,gy+10,110+i*38,gy+50],3,OCH);
    linga(540,L(980,gy-52,dn),1.4,1-dn*.4);
    if(u>16.4){const p=eio(P(u,16.4,17.2));for(let i=0;i<14;i++){const ang=Math.PI+i/13*Math.PI;ln([540+Math.cos(ang)*240,gy+Math.sin(ang)*60,540+Math.cos(ang)*(240+p*140),gy+Math.sin(ang)*(60+p*120)],5,OCH)}}
    plate([['जहाँ धरती पर रखा —',WH,70],['वहीं स्थापित!',OCH,96]],1600,P(u,15.2,15.6),{w:920});
  });
  // 5. on the way: maya, cowherd 18.0 – 23.6
  a=ph(u,18.0,23.6,.4,.4);
  if(a>0)G(()=>{x.globalAlpha=a;hills(1,u);
    // map inset
    G(()=>{x.save();x.beginPath();x.roundRect(700,130,300,300,20);x.clip();x.fillStyle=DARK;x.fillRect(700,130,300,300);const z=.34,cx=560,cy=1020;x.translate(850-540,280-960);chalkMap(cx,cy,z);const d=scr(DEO,cx,cy,z);circ(d[0],d[1],10,SAF,WH,3);x.restore();x.strokeStyle=WH;x.lineWidth=4;x.beginPath();x.roundRect(700,130,300,300,20);x.stroke();T('झारखंड',850,404,34,WH,{f:'Mukta',w:700})});
    const wk=eo(P(u,17.8,19.6)),hand=eio(P(u,21.6,22.9));const rx=L(-100,330,wk);
    const sw=P(u,19.0,20.0)*(1-P(u,21.2,21.6));if(sw>0)G(()=>{x.globalAlpha*=sw;for(let i=0;i<3;i++){x.beginPath();x.arc(rx,820,60+i*34+8*Math.sin(u*5+i),u*3+i,u*3+i+4.2);x.lineWidth=6;x.strokeStyle=i%2?OCH:WH;x.stroke()}chip('शिव की माया',rx+40,660,1,OCH,CH,46)});
    const ap=back(P(u,21.2,21.8));if(ap>0)G(()=>{x.globalAlpha*=Math.min(1,ap);cow(850,1260,.95,u);person(700,1120,1.25,{face:OCH,turban:WH,staff:1,body:GRN,arms:[[-40,-40,L(-80,-110,hand),L(10,-40,hand)],[40,-40,90,-20]]})});
    person(rx,1120,1.25,{heads:Array(10).fill(1),body:RED,walk:wk<1?u*8:0,arms:[[-40,-40,-70,-110],[40,-40,70,-110]]});
    const lx=L(rx,700-100,hand),ly=L(1120-300,1120-210,hand);linga(lx,ly,.55,.9);
    plate([['ग्वाले को थमा दिया',WH,80]],1640,P(u,22.0,22.4)*(1-P(u,23.4,23.6))+0,{w:860});
    plate([['रास्ते में… लघुशंका',WH,74]],1640,P(u,18.7,19.1)*(1-P(u,21.8,22.0)),{w:860});
  });
  // 6. linga set down, Baba stays 23.6 – 28.7
  a=ph(u,23.6,28.7,.4,.4);
  if(a>0)G(()=>{x.globalAlpha=a;hills(.9,u);const sh=P(u,23.8,25.8)*(1-P(u,26.2,26.4));const dn=eio(P(u,25.6,26.5));const rise=eio(P(u,27.0,28.4));
    if(rise>0){const g=x.createRadialGradient(540,1250,40,540,1250,560);g.addColorStop(0,`rgba(255,214,120,${.5*rise})`);g.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=g;x.fillRect(0,500,1080,1400);temple(540,1500,1.05,rise)}
    cow(905,1400,.8,u);
    G(()=>{x.translate(Math.sin(u*40)*8*sh,0);person(250,L(1200,1250,sh),1.3,{face:OCH,turban:WH,body:GRN,arms:[[-40,-40,-60,-150],[40,-40,60,-150]]})});
    linga(L(250,540,dn),L(1200-330,1460,dn),L(.6,.9,dn),1);
    if(u>26.4){const p=eo(P(u,26.4,27.2));G(()=>{x.globalAlpha*=1-p;circ(540,1470,60+p*400,null,OCH,10)})}
    plate([['भार न सह पाया…',WH,76]],320,P(u,23.8,24.2)*(1-P(u,26.9,27.1)),{w:760});
    plate([['बाबा वहीं',WH,80],['विराज गए',OCH,112]],360,P(u,27.1,27.5),{w:760});
  });
  // 7. Shravan kanwar route 28.7 – 34.8
  a=ph(u,28.7,34.8,.4,.4);
  if(a>0)G(()=>{x.globalAlpha=a;
    // Ganga band at top
    x.beginPath();x.moveTo(46,520);for(let xx=46;xx<=1034;xx+=20)x.lineTo(xx,520+24*Math.sin(xx/90+u));x.lineTo(1034,660);for(let xx=1034;xx>=46;xx-=20)x.lineTo(xx,660+24*Math.sin(xx/90+u+1));x.closePath();x.fillStyle='#3D6E8C';x.fill();x.strokeStyle=WH;x.lineWidth=4;x.stroke();
    for(let i=0;i<10;i++)ln([80+i*100+(u*30)%100,590,130+i*100+(u*30)%100,590],4,'rgba(247,238,220,.7)');
    T('गंगा',940,590,46,WH,{st:6,sc:'#23465A'});
    const pts=[300,720,640,860,340,1010,720,1160,400,1310,600,1440];const pr=eio(P(u,29.6,34.4));
    route(pts,1,'rgba(247,238,220,.35)',6,[2,16]);route(pts,pr,SAF,10,[2,18]);
    pin([300,720],'सुल्तानगंज',P(u,30.1,30.5),'#3D6E8C',44);
    G(()=>{temple(620,1600,.3,1)});T('देवघर',820,1580,52,WH,{st:8});
    for(let i=0;i<6;i++){const q=pr-i*.11;if(q>0){const p=along(pts,q);kanwariya(p[0],p[1],.8,u,i)}}
    const km=Math.round(105*pr);G(()=>{const c=back(P(u,32.1,32.5));if(c>0){x.translate(820,1050);x.scale(c,c);circ(0,0,150,CH,OCH,6);T(km+'',0,-18,120,OCH);T('किलोमीटर पैदल',0,70,38,WH,{f:'Mukta',w:700})}});
    plate([['सावन में कांवड़ यात्रा',WH,80]],330,P(u,28.8,29.2),{w:900});
    chip('गंगाजल लेकर',300,820,P(u,31.0,31.4),OCH,CH,40);
  });
  // 8. end card 34.8 – end
  a=ph(u,34.8,40,.4,.01);
  if(a>0)G(()=>{x.globalAlpha=a;const z=.78,cx=565,cy=1040;G(()=>{x.beginPath();x.rect(60,84,960,1752);x.clip();x.translate(0,80);chalkMap(cx,cy,z);
      const sk=[KED,KASHI,DEO].map(p=>scr(p,cx,cy,z));route([sk[0][0],sk[0][1],sk[1][0],sk[1][1],sk[2][0],sk[2][1]],eio(P(u,35.0,36.0)),OCH,7);
      pin(sk[0],'1',P(u,35.0,35.3),WH,34);pin(sk[1],'2',P(u,35.3,35.6),WH,34);pin(sk[2],'3',P(u,35.7,36.0),SAF,44)});
    plate([['12 ज्योतिर्लिंग यात्रा',WH,66],['पड़ाव 3/12 · वैद्यनाथ',OCH,72]],280,P(u,34.8,35.2),{w:860});
    G(()=>{const s=back(P(u,36.6,37.0));if(s>0){x.translate(540,1480);x.scale(s,s);T('बोल बम!',0,0,150,OCH,{st:14})}});
    chip('Follow · Save · Share',540,1640,P(u,36.0,36.4),WH,CH,44);
  });
}
window.setT=t=>draw(t-D);
window.ready=Promise.all(['120px Rozha','700 50px Mukta','500 30px Mukta'].map(f=>document.fonts.load(f,'वैद्यनाथ देवघर'))).then(()=>{draw(0);return true});
