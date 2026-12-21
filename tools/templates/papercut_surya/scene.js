// Layered paper-cut style: every shape is a "sheet" with a soft drop shadow.
const C=document.getElementById('c'),x=C.getContext('2d');
const SPEED=1.13, DELAY=.15;                     // voice was sped up 1.13x; u = time on the original word clock
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(u,a,b)=>cl((u-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const back=p=>p<=0?0:p>=1?1:1+2.4*Math.pow(p-1,3)+1.4*Math.pow(p-1,2);
const rnd=s=>{const v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G=(f)=>{x.save();f();x.restore()};
const sh=(b=26,y=12,a=.35)=>{x.shadowColor=`rgba(40,6,30,${a})`;x.shadowBlur=b;x.shadowOffsetY=y;x.shadowOffsetX=0};
const nosh=()=>{x.shadowColor='transparent'};
function el(cx,cy,rx,ry,fill,rot=0){x.beginPath();x.ellipse(cx,cy,rx,ry,rot,0,7);x.fillStyle=fill;x.fill()}
function path(d,fill,st,lw){const p=new Path2D(d);if(fill){x.fillStyle=fill;x.fill(p)}if(st){x.strokeStyle=st;x.lineWidth=lw;x.lineCap='round';x.lineJoin='round';x.stroke(p)}}
function sky(stops){const g=x.createLinearGradient(0,0,0,1920);stops.forEach(([o,c])=>g.addColorStop(o,c));x.fillStyle=g;x.fillRect(0,0,1080,1920)}
function glow(cx,cy,r,c0){const g=x.createRadialGradient(cx,cy,0,cx,cy,r);g.addColorStop(0,c0);g.addColorStop(1,c0.replace(/[\d.]+\)$/,'0)'));x.fillStyle=g;x.fillRect(cx-r,cy-r,2*r,2*r)}
function cloud(cx,cy,s,c){G(()=>{x.translate(cx,cy);x.scale(s,s);sh(30,14,.28);x.beginPath();
  x.moveTo(-230,60);x.arc(-160,20,72,Math.PI*.75,Math.PI*1.55);x.arc(-50,-40,96,Math.PI*1.05,Math.PI*1.85);x.arc(80,-14,82,Math.PI*1.25,Math.PI*1.95);x.arc(180,26,58,Math.PI*1.3,Math.PI*.5);x.lineTo(-190,84);x.closePath();x.fillStyle=c;x.fill()})}
// ---------- the Sun
function sunRays(cx,cy,r,n,len,c,rot){G(()=>{x.translate(cx,cy);x.rotate(rot);sh(22,8,.25);x.beginPath();
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2,h=Math.PI/n*.92,l=i%2?len*.72:len;x.moveTo(Math.cos(a-h)*r*.96,Math.sin(a-h)*r*.96);
    x.quadraticCurveTo(Math.cos(a-h*.2)*(r+l*.5),Math.sin(a-h*.2)*(r+l*.5),Math.cos(a+h*.25)*(r+l),Math.sin(a+h*.25)*(r+l));
    x.quadraticCurveTo(Math.cos(a+h*.7)*(r+l*.4),Math.sin(a+h*.7)*(r+l*.4),Math.cos(a+h)*r*.96,Math.sin(a+h)*r*.96)}
  x.fillStyle=c;x.fill()})}
function sun(cx,cy,r,u,o={}){const f=o.face||0,fr=o.fruit||0,k=o.k??1;
  if(!o.noglow)glow(cx,cy,r*2.6,`rgba(255,214,120,${.55*k})`);
  sunRays(cx,cy,r,28,r*.42,o.ray2||'#FF9A3C',u*.05);sunRays(cx,cy,r,20,r*.26,o.ray1||'#FFC24B',-u*.07);
  G(()=>{sh(30,10,.3);el(cx,cy,r,r,o.c1||'#F4502C')});G(()=>{sh(20,6,.2);el(cx,cy,r*.87,r*.87,o.c2||'#FB6B2E')});G(()=>{sh(16,5,.16);el(cx,cy,r*.72,r*.72,o.c3||'#FF8A35')});
  if(fr>0)G(()=>{x.translate(cx,cy-r*.93);x.scale(fr,fr);const q=r/300;x.scale(q,q);sh(16,8,.3);
    path('M-12,20 C-14,-40 4,-80 40,-104 L62,-88 C34,-64 20,-30 18,20Z','#6B3A1E');
    path('M34,-60 C90,-150 210,-150 268,-92 C214,-24 110,-10 34,-60Z','#2FA36B');nosh();path('M44,-62 C110,-86 180,-96 254,-92',null,'#1C7A4C',6);
    path('M-190,150 C-170,70 -120,26 -60,10',null,'rgba(255,240,200,.65)',26)});
  if(f>0)G(()=>{x.globalAlpha=f;x.translate(cx,cy);const q=r/300;x.scale(q,q);const bl=o.closed?0:1;
    el(-150,70,46,30,'rgba(230,60,50,.45)');el(150,70,46,30,'rgba(230,60,50,.45)');
    path('M-150,-62 C-120,-92 -70,-92 -44,-66',null,'#8E2413',15);path('M150,-62 C120,-92 70,-92 44,-66',null,'#8E2413',15);
    for(const s of[-1,1]){path(`M${s*150},-8 C${s*120},-46 ${s*70},-46 ${s*42},-6 C${s*76},22 ${s*122},20 ${s*150},-8Z`,'#FFF6E0');
      el(s*94,-10,21,23,'#4A1410');el(s*94+7,-18,7,7,'#fff');path(`M${s*156},-8 C${s*120},-50 ${s*70},-50 ${s*38},-6`,null,'#6E1A10',11)}
    path('M0,-20 C-6,20 -26,44 -10,56 C0,62 12,60 18,52',null,'#B5371C',10);
    path('M-64,104 C-30,146 30,146 64,104 C30,118 -30,118 -64,104Z','#B3241C','#8E2413',7);
    path('M-52,92 C-90,70 -128,92 -138,66',null,'#8E2413',13);path('M52,92 C90,70 128,92 138,66',null,'#8E2413',13);
    el(0,-122,17,30,'#C8102E');el(0,-122,8,18,'#FFE08A')})}
// ---------- hibiscus petals behind the rising sun
function hibiscus(cx,cy,r,k,u){if(k<=0)return;for(let i=0;i<5;i++)G(()=>{x.translate(cx,cy);x.rotate(i/5*Math.PI*2+.3+Math.sin(u*.8)*.04);x.scale(k,k);sh(24,10,.32);const q=r/200;x.scale(q,q);
  path('M0,0 C-190,-110 -200,-330 -90,-372 C-50,-400 -20,-362 0,-382 C20,-362 50,-400 90,-372 C200,-330 190,-110 0,0Z',i%2?'#B80F33':'#D01B3E');nosh();
  path('M0,-140 L0,-330 M-14,-150 C-50,-220 -80,-260 -96,-318 M14,-150 C50,-220 80,-260 96,-318',null,'rgba(140,6,40,.4)',7)})}
// ---------- Bal Hanuman
const FUR='#D9742B',FUR2='#B9571B',SKIN='#FFD9A8',GOLD='#FFC93C',GOLD2='#D98E12',RED='#D81E3A';
function limb(d,w,c=FUR){path(d,null,FUR2,w+7);path(d,null,c,w)}
function head(o,u){const m=o.mood||'happy';const bl=((u+1)%3.1)<.12&&m!='cry'&&m!='hurt';
  G(()=>{sh(16,8,.3);el(-112,-6,40,44,FUR);el(112,-6,40,44,FUR)});el(-112,-4,24,28,'#F6A97B');el(112,-4,24,28,'#F6A97B');
  G(()=>{sh(18,9,.3);x.beginPath();x.ellipse(0,0,122,114,0,0,7);x.fillStyle=FUR;x.fill()});
  path('M-120,20 L-142,34 L-112,46 L-126,66 L-94,72 M120,20 L142,34 L112,46 L126,66 L94,72',FUR);
  // face mask
  path('M0,-46 C-26,-84 -96,-78 -98,-14 C-100,20 -82,34 -78,54 C-70,96 -36,108 0,108 C36,108 70,96 78,54 C82,34 100,20 98,-14 C96,-78 26,-84 0,-46Z',SKIN);
  el(-66,44,20,13,'rgba(240,90,80,.45)');el(66,44,20,13,'rgba(240,90,80,.45)');
  // eyes
  for(const s of[-1,1]){const ex=s*42,ey=-8;
    if(m=='cry'||bl||m=='pray')path(`M${ex-24},${ey+4} C${ex-10},${ey+(m=='cry'?-16:18)} ${ex+10},${ey+(m=='cry'?-16:18)} ${ex+24},${ey+4}`,null,'#3B1408',9);
    else if(m=='hurt')path(`M${ex-18},${ey-14} L${ex+s*-14},${ey+2} L${ex-18+(s>0?36:0)},${ey+16} M${ex+s*-14},${ey+2} L${ex+s*16},${ey-14}`,null,'#3B1408',9);
    else{el(ex,ey,27,32,'#fff');const lx=(o.look||[0,0])[0]*8,ly=(o.look||[0,0])[1]*8;el(ex+lx,ey+ly,19,23,'#3B1408');el(ex+lx+7,ey+ly-9,8,9,'#fff');el(ex+lx-6,ey+ly+10,4,4,'rgba(255,255,255,.8)');
      path(`M${ex-28},${ey-10} C${ex-16},${ey-38} ${ex+16},${ey-38} ${ex+28},${ey-10}`,null,'#3B1408',7)}
    path(`M${ex-22},${ey-46+(m=='cry'?(s>0?-6:6):0)} C${ex-8},${ey-58} ${ex+8},${ey-58} ${ex+22},${ey-46+(m=='cry'?(s>0?6:-6):0)}`,null,'#7A3410',8)}
  el(0,28,13,9,'#A8481C');
  if(m=='cry')path('M-28,78 C-24,48 24,48 28,78 C14,88 -14,88 -28,78Z','#8E1626','#3B1408',5);
  else if(m=='wow'){path('M-30,50 C-20,44 20,44 30,50 C30,92 -30,92 -30,50Z','#8E1626','#3B1408',5);path('M-16,76 C-6,68 6,68 16,76 C8,84 -8,84 -16,76Z','#F0707A')}
  else if(m=='hurt')path('M-20,70 C-10,60 0,74 10,64 C16,60 20,66 24,70',null,'#3B1408',7);
  else path('M-26,52 C-16,72 16,72 26,52',null,'#3B1408',7);
  // tilak
  path('M-13,-70 C-12,-50 12,-50 13,-70',null,'#fff',6);path('M0,-78 L0,-54',null,RED,8);
  // earrings
  G(()=>{sh(6,4,.3);el(-116,48,15,17,GOLD);el(116,48,15,17,GOLD)});el(-116,48,6,7,RED);el(116,48,6,7,RED);
  // mukut
  G(()=>{sh(14,6,.35);path('M-92,-78 C-96,-120 -84,-136 -74,-150 C-62,-130 -52,-126 -42,-136 C-34,-170 -16,-196 0,-220 C16,-196 34,-170 42,-136 C52,-126 62,-130 74,-150 C84,-136 96,-120 92,-78 C50,-100 -50,-100 -92,-78Z',GOLD)});
  path('M-92,-78 C-50,-100 50,-100 92,-78 L90,-94 C50,-116 -50,-116 -90,-94Z',GOLD2);el(0,-142,17,22,RED);el(-5,-149,5,6,'#fff');el(-52,-114,9,9,'#1FA39A');el(52,-114,9,9,'#1FA39A');el(0,-222,9,9,RED)}
function tears(u){for(const s of[-1,1])for(let i=0;i<2;i++){const p=(u*1.1+i*.5+(s>0?.25:0))%1;G(()=>{x.globalAlpha=1-p*.7;x.translate(s*(56+p*26),16+p*92);x.scale(.8+p*.3,.8+p*.3);path('M0,-22 C16,0 16,18 0,18 C-16,18 -16,0 0,-22Z','#4FC3E8','#fff',3)})}}
function tail(d,c=[0,0]){path(d,null,FUR2,31);path(d,null,FUR,24);G(()=>{sh(8,4,.3);el(c[0],c[1],24,24,'#8A3B10')})}
function sit(cx,cy,s,o,u){G(()=>{x.translate(cx,cy);x.scale(s,s);const br=Math.sin(u*2.4)*3;x.translate(0,br);
  const sw=Math.sin(u*2)*14;G(()=>{sh(14,8,.3);tail(`M60,190 C190,200 230,90 ${196+sw},20 C${176+sw},-30 ${236+sw},-50 ${254+sw},-20`,[254+sw,-20])});
  G(()=>{sh(18,10,.3);path('M-74,90 C-104,180 -90,236 0,240 C90,236 104,180 74,90Z',FUR)});path('M-44,112 C-56,170 -48,206 0,210 C48,206 56,170 44,112Z','#F2A664');
  G(()=>{sh(14,8,.3);path('M-150,232 C-160,176 -70,170 0,196 C70,170 160,176 150,232 C140,272 40,276 0,256 C-40,276 -140,272 -150,232Z',RED)});
  path('M-146,240 C-100,268 -40,262 0,244 C40,262 100,268 146,240',null,GOLD,9);G(()=>{sh(8,4,.3);el(-92,256,46,24,FUR);el(92,256,46,24,FUR)});
  if(o.arms=='pray'){limb('M-78,120 C-116,170 -70,196 -14,152',34);limb('M78,120 C116,170 70,196 14,152',34);G(()=>{sh(10,5,.3);path('M-20,172 C-26,120 -12,96 0,84 C12,96 26,120 20,172Z',SKIN,FUR2,5)});path('M0,92 L0,168',null,FUR2,4)}
  else if(o.arms=='eyes'){limb('M-78,120 C-128,170 -120,214 -84,214',34);limb('M78,120 C128,170 120,214 84,214',34)}
  else if(o.arms=='point'){limb('M-78,120 C-128,170 -120,214 -84,214',34);limb('M76,118 C130,110 158,60 176,6',34);G(()=>{sh(8,4,.3);el(178,0,23,23,SKIN)})}
  path('M-62,96 C-40,142 40,142 62,96',null,GOLD,11);el(0,134,14,16,RED);
  G(()=>{x.rotate((o.tilt||0));head(o,u);if(o.mood=='cry')tears(u)})})}
function fly(cx,cy,s,rot,o,u){G(()=>{x.translate(cx,cy);x.scale(s,s);x.rotate(rot);const k=Math.sin(u*7)*8,w=Math.sin(u*3)*22;
  G(()=>{sh(14,8,.3);tail(`M-250,70 C-340,60 -360,${-30+w} -330,${-90+w} C-306,${-140+w} -380,${-170+w} -410,${-130+w}`,[-410,-130+w])});
  limb(`M-230,84 C-290,90 -330,${70+k} -392,${84+k}`,40);limb(`M-220,120 C-280,140 -310,${132-k} -366,${150-k}`,40);
  G(()=>{sh(8,4,.3);el(-404,82+k,30,21,SKIN,-.1);el(-378,152-k,30,21,SKIN,-.1)});
  limb('M-90,70 C-130,150 -190,170 -214,190',34);G(()=>{sh(6,3,.3);el(-220,194,22,22,SKIN)});
  G(()=>{sh(18,10,.32);path('M-40,-20 C-120,-10 -240,20 -262,74 C-262,130 -200,152 -130,142 C-60,132 0,110 20,70Z',FUR)});
  G(()=>{sh(12,6,.3);path(`M-176,2 C-240,20 -290,44 -300,84 C-296,130 -240,164 -172,150 C-196,104 -196,50 -176,2Z`,RED)});path('M-176,2 C-196,50 -196,104 -172,150',null,GOLD,12);
  G(()=>{sh(10,5,.25);path(`M-20,56 C-110,${20+w*.4} -190,${-50+w} -300,${-70+w*1.3} C-250,${-28+w} -170,${40+w*.4} -60,92Z`,'#19A79B')});
  limb('M40,50 C100,60 150,20 214,-22',36);path('M150,16 L172,2',null,GOLD,40);G(()=>{sh(8,4,.3);el(224,-28,26,24,SKIN);for(let i=0;i<4;i++)path(`M${232},${-34+i*4} L${258+(i%2)*6},${-58+i*15}`,null,SKIN,13)});
  G(()=>{x.rotate(-rot*.75);head(o,u)})})}
function gada(cx,cy,s,r){G(()=>{x.translate(cx,cy);x.scale(s,s);x.rotate(r);sh(14,8,.35);path('M-11,0 L11,0 L11,260 L-11,260Z',GOLD2);el(0,-60,72,76,GOLD);nosh();path('M-68,-40 C-30,-20 30,-20 68,-40 M-68,-82 C-30,-62 30,-62 68,-82',null,GOLD2,9);el(0,-142,16,22,RED);el(0,266,20,20,GOLD);el(-26,-96,14,22,'rgba(255,255,255,.55)',.5)})}
// ---------- text
function T(s,cy,size,p,o={}){if(p<=0||(o.out??0)>=1)return;const b=back(p),a=cl(p*3)*(1-(o.out||0));G(()=>{x.globalAlpha=a;x.translate(o.x??540,cy);x.scale(.6+.4*b,.6+.4*b);if(o.rot)x.rotate(o.rot);
  x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`;x.textAlign='center';x.textBaseline='middle';x.lineJoin='round';
  const wd=x.measureText(s).width;if(wd>960)x.scale(960/wd,960/wd);
  sh(24,12,.5);x.strokeStyle=o.st||'#4A0E33';x.lineWidth=o.lw||26;x.strokeText(s,0,0);nosh();x.fillStyle=o.c||'#FFF4DA';x.fillText(s,0,0)})}
function tag(s,cy,p,o={}){if(p<=0||(o.out??0)>=1)return;G(()=>{x.globalAlpha=cl(p*3)*(1-(o.out||0));x.translate(o.x??540,cy);const b=back(p);x.scale(b,b);x.rotate(o.rot??-.02);x.font=`700 ${o.size||50}px Mukta`;const w=x.measureText(s).width+80,h=(o.size||50)*1.7;
  sh(20,10,.4);x.beginPath();x.roundRect(-w/2,-h/2,w,h,18);x.fillStyle=o.bg||'#FFC93C';x.fill();nosh();x.fillStyle=o.c||'#4A0E33';x.textAlign='center';x.textBaseline='middle';x.fillText(s,0,4)})}
// ---------- sets
function flightSky(u,v,cool=0){sky([[0,'#5B2A86'],[.35,'#C2417C'],[.7,'#FF8A5C'],[1,'#FFD08A']]);if(cool)G(()=>{x.globalAlpha=cool;sky([[0,'#123B7A'],[.4,'#1F7FA8'],[.75,'#4CC3BE'],[1,'#D8F3D0']])});
  for(let i=0;i<9;i++){const sp=[60,120,210][i%3]*v,yy=((rnd(i+3)*2300+u*sp)%2300)-190,xx=rnd(i+20)*1200-60;cloud(xx,yy,[.55,.8,1.15][i%3],['#F7A8A0','#FFC9A8','#FFE6C7'][i%3])}}
function hills(dy=0){G(()=>{x.translate(0,dy);sh(30,-8,.3);path('M-20,1260 C160,1080 300,1130 430,1230 C560,1090 760,1040 1100,1200 L1100,1940 L-20,1940Z','#D9577A');
  path('M-20,1400 C200,1260 380,1330 560,1410 C760,1290 940,1300 1100,1370 L1100,1940 L-20,1940Z','#A63A6E');path('M-20,1540 C260,1440 520,1520 700,1540 C880,1470 1000,1480 1100,1510 L1100,1940 L-20,1940Z','#6B2560')})}
function tree(cx,cy,s,c1,c2){G(()=>{x.translate(cx,cy);x.scale(s,s);sh(20,10,.35);path('M-22,0 C-14,-120 -30,-200 -60,-260 L-30,-270 C-10,-230 0,-220 6,-190 C20,-230 40,-260 66,-280 L84,-262 C40,-210 24,-120 34,0Z','#3E1740');
  el(-90,-320,120,100,c1);el(90,-330,130,108,c1);el(0,-420,140,120,c2);el(-40,-300,90,70,c2);nosh();[[-110,-320],[60,-350],[-10,-440],[120,-300],[40,-280]].forEach(([a,b])=>{el(a,b,17,17,'#FFB02E');el(a-5,b-6,5,5,'#fff')})})}
function maa(cx,cy,s,u){G(()=>{x.translate(cx,cy+Math.abs(Math.sin(u*4))*-10);x.scale(s,s);x.rotate(Math.sin(u*4)*.025);sh(16,8,.35);
  path('M-54,-150 C-70,-60 -104,60 -112,170 L112,170 C104,60 70,-60 54,-150Z','#0F8F8A');path('M-54,-150 C-20,-110 60,-40 96,120 L112,170 L70,170 C50,40 -30,-60 -62,-110Z','#FFC93C');
  path('M50,-130 C96,-170 100,-240 62,-286',null,'#C98B5C',26);path('M-50,-130 C-96,-100 -100,-40 -80,0',null,'#C98B5C',26);
  el(0,-196,48,54,'#3A1420');el(0,-226,30,26,'#3A1420');path('M-50,-196 C-56,-130 -60,-120 -58,-104 L58,-104 C60,-120 56,-130 50,-196 C40,-262 -40,-262 -50,-196Z','#14A79F');
  [[-44,-306],[0,-318],[44,-306],[-20,-338],[24,-338]].forEach(([a,b],i)=>el(a,b,28,27,['#F4502C','#FFB02E','#E0203A','#FFC93C','#F4702C'][i]));
  path('M-92,-296 C-80,-242 80,-242 92,-296Z','#A8662A');nosh();path('M-86,-282 L86,-282 M-76,-264 L76,-264',null,'#7A4312',5)})}
function wind(u,k){const col=['#E9FFFB','#A8F5EC','#FFFFFF'];for(let i=0;i<7;i++){G(()=>{x.globalAlpha=k*.92;const y0=1650-i*130,ph=u*2.2+i*1.3,off=((u*520+i*260)%1900)-500;sh(16,8,.22);x.beginPath();x.moveTo(off-420,y0+Math.sin(ph)*40);
  x.bezierCurveTo(off-180,y0-150+Math.sin(ph)*40,off+40,y0+90,off+260,y0-120+Math.cos(ph)*30);x.bezierCurveTo(off+360,y0-190,off+410,y0-90,off+330,y0-80);
  x.strokeStyle=col[i%3];x.lineWidth=[22,14,30][i%3];x.lineCap='round';x.stroke()})}}
function bolt(x0,y0,x1,y1,k,w){if(k<=0)return;const pts=[];for(let i=0;i<=8;i++){const p=i/8;if(p>k+.05)break;pts.push([L(x0,x1,p)+(i%8?(i%2?70:-70):0),L(y0,y1,p)])}
  for(const[c,m]of[['#fff',3.2],['#FFE45C',2.1],['#fff',.8]])G(()=>{sh(40,0,.6);if(m==3.2){x.globalAlpha=.35;x.shadowColor='#BFE9FF'}x.beginPath();pts.forEach((q,i)=>i?x.lineTo(...q):x.moveTo(...q));x.strokeStyle=c;x.lineWidth=w*m;x.lineJoin='miter';x.stroke()})}
function vajra(cx,cy,s,r){G(()=>{x.translate(cx,cy);x.scale(s,s);x.rotate(r);sh(24,8,.5);for(const d of[1,-1])G(()=>{x.scale(1,d);path('M-14,-20 L-14,-60 C-90,-90 -80,-170 -20,-190 C-50,-150 -44,-110 -14,-96 L0,-230 L14,-96 C44,-110 50,-150 20,-190 C80,-170 90,-90 14,-60 L14,-20Z',GOLD)});el(0,0,38,34,GOLD2);nosh();el(0,0,16,14,'#fff')})}
function pothi(cx,cy,s,u){G(()=>{x.translate(cx,cy+Math.sin(u*2)*8);x.scale(s,s);x.rotate(-.05);for(let i=2;i>=0;i--)G(()=>{x.translate(i*10,i*24);sh(12,7,.35);x.beginPath();x.roundRect(-210,-46,420,92,12);x.fillStyle=['#FFE9B8','#F3CF8A','#D9A75A'][i];x.fill()});
  x.fillStyle='#7A3410';x.font='46px Rozha';x.textAlign='center';x.textBaseline='middle';x.fillText('॥ शास्त्र ज्ञान ॥',0,2);el(-182,0,8,8,RED);el(182,0,8,8,RED)})}
// cloud wipe: hides the cut
function wipe(u,at){const p=P(u,at-.36,at+.36);if(p<=0||p>=1)return;const top=L(2150,-2500,p),h=2300; // a full sheet of cloud passes upward; at p=.5 it covers the frame
  const row=(yy,c,s,o)=>{for(let i=0;i<5;i++)cloud(i*290-60+o,yy+(i%2)*46,s,c)};
  row(top+h+40,'#FFD0B0',1.5,40);row(top-30,'#FFD0B0',1.5,-70);x.fillStyle='#FFE6C7';x.fillRect(0,top+60,1080,h-60);
  row(top+h-40,'#FFE6C7',1.4,-60);row(top+90,'#FFE6C7',1.45,60);for(let k=1;k<7;k++)row(top+90+k*300,['#FFF4DA','#FFDCC0','#FFE6C7'][k%3],1.35,(k%2)*150-60)}
function rect(a,b,c){x.fillStyle=c;x.fillRect(0,a,1080,b)}
const out=(u,a)=>P(u,a-.18,a);
function frame(u,t){
  if(u<7.62){ // hook
    G(()=>{const z=1+Math.max(0,u)*.012;x.translate(540,960);x.scale(z,z);x.translate(-540,-960);flightSky(u,1);
      const hot=P(u,4.8,5.6);sun(560,960,330+hot*26+Math.sin(u*9)*4*hot,u*(1+hot),{fruit:1-hot,k:1+hot*.8,face:hot*.95});
      const p=eo(P(u,-.9,3));fly(L(230,330,p)+Math.sin(u*2)*14,L(1500,1420,p)+Math.cos(u*2.4)*16,1.18,-.72,{mood:'wow',look:[.8,-.9]},u);cloud(900,1690+u*8,1.2,'#FFE6C7');cloud(80,1850+u*6,1.3,'#FFF4DA')});
    T('सूरज को',270,150,1,{out:out(u,4.75)});T('फल समझ लिया!',425,150+8*Math.sin(P(u,2.05,2.7)*Math.PI),1,{c:'#FFD64A',out:out(u,4.75)});
    T('पर सूर्यदेव ने',270,124,P(u,4.8,5.2),{out:out(u,7.6)});T('जलाया क्यों नहीं?',425,142,P(u,5.7,6.2),{c:'#FFD64A',out:out(u,7.6)});
  }else if(u<16.6){ // forest dawn
    const rise=eio(P(u,12.6,14.6)),launch=P(u,16.2,16.6);
    sky([[0,'#3A2A78'],[.4,'#8E3F8C'],[.75,'#F0785F'],[1,'#FFC27A']]);x.globalAlpha=rise;sky([[0,'#7A3A9A'],[.35,'#F0607A'],[.7,'#FFA45F'],[1,'#FFE09A']]);x.globalAlpha=1;
    for(let i=0;i<26;i++)G(()=>{x.globalAlpha=(1-rise)*.8*(.5+.5*Math.sin(u*3+i));el(rnd(i)*1080,rnd(i+50)*900,4,4,'#FFF4DA')});
    cloud(180+u*6,760,.7,'#D9688E');cloud(920-u*5,640,.6,'#E88398');
    const sy=L(1420,870,rise);glow(620,sy,520,`rgba(255,224,150,${.6*rise})`);hibiscus(620,sy,170,back(P(u,14.6,15.3)),u);if(u>12.4)sun(620,sy,170,u,{noglow:1,k:rise,c1:'#E0203A',c2:'#F0402F',c3:'#FF6A35'});
    hills();tree(140,1500,1,'#1C7A6E','#2FA38C');tree(980,1470,.86,'#1C6E72','#2A9488');
    if(u<11.4){const p=P(u,7.6,11.2);maa(L(620,930,p),L(1470,1350,p),L(1,.55,p),u)}
    G(()=>{sh(24,12,.4);path('M120,1760 C140,1620 300,1590 440,1600 C600,1590 700,1650 720,1760 C700,1830 140,1830 120,1760Z','#4B1C52');path('M150,1700 C240,1620 560,1610 690,1700',null,'rgba(255,180,160,.35)',8)});
    const wow=u>13.3;sit(420,1390-launch*90,1.05,{mood:wow?'wow':'cry',arms:wow?'point':'eyes',look:[.8,-.9],tilt:wow?.06:Math.sin(u*6)*.03},u);
    // thought bubble
    const tb=back(P(u,10.9,11.4))*(1-P(u,12.7,13));if(tb>0)G(()=>{x.translate(760,1030);x.scale(tb,tb);sh(20,10,.35);el(0,0,150,122,'#FFF4DA');el(-120,150,30,26,'#FFF4DA');el(-165,205,17,15,'#FFF4DA');sh(10,5,.3);el(-40,20,48,48,'#F4502C');el(46,26,44,44,'#FFB02E');el(4,-34,46,46,'#E0203A');path('M4,-76 C20,-110 60,-112 80,-98 C60,-74 30,-66 4,-76Z','#2FA36B')});
    G(()=>{sh(20,-6,.35);path('M-20,1800 C200,1740 420,1790 620,1780 C820,1740 960,1770 1100,1750 L1100,1940 L-20,1940Z','#34103F')});
    T('माँ अंजना',270,136,P(u,7.75,8.2),{out:out(u,10.5)});T('फल लेने गई थीं',415,116,P(u,8.6,9),{c:'#9FF0E6',out:out(u,10.5)});
    T('भूख से रोते',270,124,P(u,10.6,11),{out:out(u,12.7)});T('बाल हनुमान',425,150,P(u,11.5,11.95),{c:'#FFD64A',out:out(u,12.7)});
    T('उगता सूरज…',270,130,P(u,12.8,13.2),{});T('गुड़हल जैसा लाल!',430,140,P(u,14.7,15.2),{c:'#FFD64A'});
  }else if(u<24.75){ // flight, wind, Surya's mercy
    const cool=P(u,17.9,18.8),near=eio(P(u,20.9,22));flightSky(u,3-near*2.4,cool);
    if(u<18.4)for(let i=0;i<16;i++)G(()=>{x.globalAlpha=.55*(1-P(u,17.8,18.4));const yy=((rnd(i)*2200+u*2600)%2400)-300;path(`M${rnd(i+9)*1080},${yy} l0,240`,null,'#FFF4DA',7)});
    if(cool>0)wind(u,cool*(1-near*.45));
    sun(L(860,560,near),L(560,860,near),L(150,300,near),u,{face:P(u,21.2,21.8),k:.8});
    
    const p=eo(P(u,16.5,17.6));fly(L(L(420,520,p),330,near)+Math.sin(u*2)*16,L(L(1900,1230,p),1440,near)+Math.cos(u*2.3)*18,L(1.12,.98,near),-.7,{mood:'wow',look:[.8,-.9]},u);
    T('लगा दी छलाँग!',300,150,P(u,16.55,17),{c:'#FFD64A',out:out(u,17.95)});
    T('पवनदेव साथ चले',270,122,P(u,18,18.45),{out:out(u,21.2)});T('शीतल हवा देते हुए',415,112,P(u,18.8,19.2),{c:'#A8F5EC',st:'#0B4A55',out:out(u,21.2)});
    tag('सूर्यदेव ने सोचा',250,P(u,21.4,21.8),{});T('“ये तो अबोध',375,124,P(u,22.95,23.3),{c:'#FFD64A'});T('बालक है!”',510,124,P(u,23.8,24.1),{c:'#FFD64A'});
  }else if(u<32.38){ // Indra's vajra
    const hit=P(u,26,26.35),qk=u>26.3&&u<27.1?(27.1-u)*34:0;if(qk){x.translate(540,960);x.scale(1.06,1.06);x.translate(-540+Math.sin(u*90)*qk,-960+Math.cos(u*77)*qk)}
    const calm=P(u,29.6,30.8);sky([[0,'#120A2E'],[.45,'#2B1A5C'],[.8,'#5B2A78'],[1,'#8E3F7C']]);G(()=>{x.globalAlpha=calm;sky([[0,'#4A1D6B'],[.45,'#A93B78'],[.8,'#F0785F'],[1,'#FFC27A']])});
    for(let i=0;i<7;i++)cloud(rnd(i+70)*1150-30+Math.sin(u*.5+i)*20,120+i*70+(i%2)*60-calm*420,1.2,['#3D2A78','#2A1C5C','#54398F'][i%3]);
    G(()=>{sh(30,-8,.45);path('M-20,1640 C120,1560 260,1500 400,1440 C480,1410 620,1410 700,1440 C840,1510 980,1580 1100,1620 L1100,1940 L-20,1940Z','#3E1A55');path('M-20,1760 C260,1680 420,1700 560,1690 C760,1680 920,1720 1100,1700 L1100,1940 L-20,1940Z','#260F3C')});
    const fall=P(u,26.3,27.2),fy=L(980,1255,fall*fall);
    if(u<27.1){fly(L(500,560,fall),fy,.98,L(-.6,.5,fall),{mood:u>26.25?'hurt':'wow',look:[.6,-.9]},u)}
    else{const rec=u>30.9;sit(540,1215,1.12,{mood:rec?'happy':'hurt',arms:rec?'pray':'eyes',tilt:rec?0:-.12+Math.sin(u*2)*.02},u);if(!rec)G(()=>{x.translate(560,1325);const q=back(P(u,27.3,27.8))*(1+Math.sin(u*8)*.06);x.scale(q,q);x.beginPath();for(let i=0;i<16;i++){const r=i%2?26:58,a=i/16*Math.PI*2;x.lineTo(Math.cos(a)*r,Math.sin(a)*r)}x.closePath();sh(12,6,.4);x.fillStyle='#FFE45C';x.fill();nosh();el(0,0,14,14,'#FF5A3C')})}
    const v=eo(P(u,24.8,25.5));if(u<27)vajra(L(1180,850,v),L(150,640,v),1.05*(1-P(u,26.6,27)),.5+u*.4);
    if(u>25.9&&u<27)G(()=>{x.globalAlpha=1-P(u,26.6,27);bolt(800,680,560,1010,P(u,25.9,26.15),13);bolt(1010,-40,820,640,1,8)});
    if(hit>0&&u<27)rect(0,1920,`rgba(255,250,225,${.85*(1-P(u,26.15,26.8))})`);
    T('तभी इंद्र ने',270,122,P(u,24.85,25.25),{out:out(u,27.2)});T('वज्र चला दिया!',425,146,P(u,25.9,26.25),{c:'#FFE45C',out:out(u,27.2)});
    T('हनु = ठुड्डी',300,150,P(u,27.3,27.75),{c:'#FFE45C',out:out(u,30.9)});tag('यहीं चोट लगी',460,P(u,28.7,29.1),{out:out(u,30.9)});
    tag('और नाम पड़ा',270,P(u,30.9,31.2),{});T('हनुमान',450,220,P(u,31.02,31.5),{c:'#FFD64A',lw:32});
  }else{ // boon, guru, close
    const g=P(u,37,37.6),e=P(u,40.45,41);sky([[0,'#B0306E'],[.35,'#F0605A'],[.7,'#FFA74F'],[1,'#FFE09A']]);
    G(()=>{x.globalAlpha=.16;x.translate(540,860);x.rotate(u*.05);for(let i=0;i<14;i++){x.rotate(Math.PI/7);x.beginPath();x.moveTo(0,0);x.lineTo(-110,-1600);x.lineTo(110,-1600);x.fillStyle='#FFF4DA';x.fill()}});
    const sy=L(850,830,e);G(()=>{x.globalAlpha=.5*P(u,33.4,34)*(1-P(u,35,36));const gr=x.createLinearGradient(0,1000,0,1700);gr.addColorStop(0,'rgba(255,250,200,1)');gr.addColorStop(1,'rgba(255,250,200,0)');x.fillStyle=gr;x.beginPath();x.moveTo(440,1050);x.lineTo(640,1050);x.lineTo(860,1750);x.lineTo(220,1750);x.fill()});
    sun(540,sy,L(255,275,e),u,{face:1,k:1});
    cloud(110+Math.sin(u*.6)*20,1130,.8,'#FFD0B0');cloud(980-Math.sin(u*.5)*20,1090,.75,'#FFE6C7');
    G(()=>{sh(26,-8,.35);path('M-20,1660 C200,1570 380,1620 540,1610 C740,1590 900,1590 1100,1650 L1100,1940 L-20,1940Z','#8E2A6B');path('M-20,1780 C240,1720 520,1750 700,1740 C860,1730 960,1740 1100,1770 L1100,1940 L-20,1940Z','#5A1A52')});
    glow(540,1480,330,`rgba(255,236,150,${.75*P(u,34,34.6)})`);
    if(e>0)gada(255,L(1700,1420,back(e)),1,-.2);
    sit(540,1400,.98,{mood:u<40.4&&u>33?'pray':'happy',arms:'pray'},u);
    if(e<=0)pothi(540,L(1960,1745,back(P(u,35.1,35.7))),.92,u);
    for(let i=0;i<22;i++){const p=(rnd(i)+u*.09)%1;G(()=>{x.globalAlpha=.9*P(u,38.9,39.6);x.translate(rnd(i+7)*1080+Math.sin(u*2+i)*30,L(-60,1980,p));x.rotate(u*2+i);sh(6,4,.25);path('M0,-20 C18,-12 18,12 0,20 C-18,12 -18,-12 0,-20Z',['#FFC93C','#EE3148','#FFF4DA'][i%3])})}
    tag('फिर सूर्यदेव ने दिया',215,P(u,32.2,32.6),{out:out(u,37.1)});T('अपना तेज',345,132,P(u,33.7,34.1),{c:'#FFE45C',out:out(u,37.1)});T('+ शास्त्र ज्ञान का वचन',480,96,P(u,35.1,35.5),{out:out(u,37.1)});
    T('जिसे फल समझा था…',250,110,P(u,37.2,37.6),{out:out(u,40.5)});T('वही गुरु बने!',410,158,P(u,39.02,39.45),{c:'#FFE45C',out:out(u,40.5)});
    T('जय बजरंगबली!',270,150,P(u,40.6,41),{c:'#FFE45C'});tag('शेयर करें · फॉलो करें',430,P(u,41.9,42.3),{size:56,rot:0});
    tag('वाल्मीकि रामायण · उत्तर कांड 35–36',1790,P(u,41,41.4),{size:38,rot:0,bg:'#FFF4DA'});
  }
}
window.setT=t=>{const u=(t-DELAY)*SPEED;x.setTransform(1,0,0,1,0,0);x.globalAlpha=1;nosh();G(()=>frame(u,t));wipe(u,7.62);wipe(u,16.6);wipe(u,24.75);wipe(u,32.38)};
window.ready=Promise.all([document.fonts.load('100px Rozha','हनु+a'),document.fonts.load('700 50px Mukta','हनु a')]);
