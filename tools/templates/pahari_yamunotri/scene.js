// Pahari / Garhwal miniature style: "Yamunotri: where prasad cooks in a hot spring" (Char Dham Ep 1, made 25 Dec 2026)
// Cream paper, vermilion + gold border, ochre inscription band on top, layered sage hills, indigo snow peaks,
// flame-shaped cypresses and dotted round trees, small flat figures. A pilgrim walks through every scene.
const C=document.getElementById('c'),x=C.getContext('2d');
const D=0.5;                                   // voice starts 0.5 s in; u = tightened-voice clock
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(u,a,b)=>cl((u-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const back=p=>p<=0?0:p>=1?1:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
const rnd=s=>{const v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G=f=>{x.save();f();x.restore()};
const ph=(u,a,b,fi=.35,fo=.35)=>Math.min(P(u,a-fi/2,a+fi/2),1-P(u,b-fo/2,b+fo/2));
const INK='#2B1A12', VER='#C8361F', GOLD='#D9A53A', OCH='#E7BE4E', CRM='#F4EAD0', PAPER='#EFE2C0', SAGE='#9DB07A', SAGE2='#7E9A5E', DGRN='#3F6B3A',
      IND='#3D4F86', SNOW='#F7F5EE', SKY1='#F3EBD3', SKY2='#C9D9DF', MAR='#7A1F14', SKIN='#E2A877', SAF='#E3842B', BLU='#4E78B8';

function T(s,cx,cy,size,fill,o={}){x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`;x.textAlign=o.al||'center';x.textBaseline='middle';
  if(o.max){const m=x.measureText(s).width;if(m>o.max){size*=o.max/m;x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`}}
  if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||CRM;x.strokeText(s,cx,cy)}
  x.fillStyle=fill;x.fillText(s,cx,cy)}
function circ(cx,cy,r,fill,st=INK,lw=3){x.beginPath();x.arc(cx,cy,r,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function ell(cx,cy,rx,ry,fill,st=INK,lw=3){x.beginPath();x.ellipse(cx,cy,rx,ry,0,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function poly(pts,fill,st=INK,lw=3){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.lineJoin='round';x.stroke()}}
function ln(pts,w=3,c=INK){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';x.stroke()}
function box(cx,cy,w,h,fill,st=INK,lw=3,r=10){x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}

// ---------- landscape pieces
function hill(y0,amp,seed,fill,edge){x.beginPath();x.moveTo(0,1920);x.lineTo(0,y0);
  for(let i=0;i<=12;i++){const px=i*90,py=y0-amp*(.5+.5*Math.sin(i*1.3+seed))-amp*.4*rnd(seed+i);x.quadraticCurveTo(px-45,py-amp*.25,px,py)}
  x.lineTo(1080,1920);x.closePath();x.fillStyle=fill;x.fill();if(edge){x.strokeStyle=edge;x.lineWidth=3;x.stroke()}}
function peaks(y0,s=1){G(()=>{const pk=[[120,y0-250*s],[330,y0-420*s],[560,y0-330*s],[780,y0-470*s],[990,y0-300*s]];
  x.beginPath();x.moveTo(-20,y0);for(const[px,py]of pk){x.lineTo(px-110*s,y0-(y0-py)*.35);x.lineTo(px,py);x.lineTo(px+110*s,y0-(y0-py)*.35)}x.lineTo(1100,y0);x.lineTo(1100,y0+420);x.lineTo(-20,y0+420);x.closePath();
  x.fillStyle=IND;x.fill();x.strokeStyle=INK;x.lineWidth=3;x.stroke();
  for(const[px,py]of pk){poly([px,py,px-70*s,py+120*s,px-30*s,py+100*s,px,py+140*s,px+35*s,py+96*s,px+70*s,py+120*s],SNOW,INK,2.5)}})}
function cypress(cx,cy,h,c=DGRN){G(()=>{x.beginPath();x.moveTo(cx,cy-h);x.bezierCurveTo(cx+h*.22,cy-h*.6,cx+h*.18,cy-h*.1,cx,cy);x.bezierCurveTo(cx-h*.18,cy-h*.1,cx-h*.22,cy-h*.6,cx,cy-h);
  x.fillStyle=c;x.fill();x.strokeStyle=INK;x.lineWidth=2.5;x.stroke();for(let i=1;i<6;i++)ln([cx-h*.08,cy-h*i/6,cx,cy-h*i/6-h*.05,cx+h*.08,cy-h*i/6],1.5,'rgba(255,255,220,.35)')})}
function roundTree(cx,cy,r,c='#5E8B4A'){ln([cx,cy,cx,cy+r*1.2],8,MAR);circ(cx,cy,r,c,INK,2.5);for(let i=0;i<14;i++){const a=rnd(i+cx)*6.28,d=rnd(i*3+cy)*r*.8;circ(cx+Math.cos(a)*d,cy+Math.sin(a)*d,3,'rgba(240,240,190,.7)',null)}}
function flowers(y,n,seed,col='#E0567A'){for(let i=0;i<n;i++){const fx=60+rnd(seed+i)*960,fy=y+rnd(seed*2+i)*140;for(let k=0;k<5;k++){const a=k*1.2566;circ(fx+Math.cos(a)*7,fy+Math.sin(a)*7,5,col,null)}circ(fx,fy,4,OCH,null)}}
function snowfall(u,k){if(k<=0)return;G(()=>{x.globalAlpha*=k;for(let i=0;i<70;i++){const sx=(rnd(i)*1080+Math.sin(u*1.3+i)*30)%1080,sy=(rnd(i+9)*1920+u*(60+rnd(i+4)*60))%1920;circ(sx,sy,3+rnd(i+2)*4,'#FFFFFF',null)}})}
function steam(cx,cy,u,w=160,n=6,a=.7){for(let i=0;i<n;i++){const ph2=(u*.5+i/n)%1,sx=cx-w/2+i*w/(n-1)+Math.sin(u*2+i)*14,sy=cy-ph2*220;
  G(()=>{x.globalAlpha*=a*(1-ph2)*Math.min(1,ph2*4);x.beginPath();x.moveTo(sx,sy);x.bezierCurveTo(sx-20,sy-30,sx+20,sy-60,sx,sy-90);x.lineWidth=10;x.strokeStyle='#FFFFFF';x.lineCap='round';x.stroke()})}}

// ---------- figures (flat Pahari style)
function pilgrim(cx,cy,s,u,walk=1,o={}){G(()=>{x.translate(cx,cy);x.scale(o.flip?-s:s,s);const w=Math.sin(u*7)*walk;
  ln([-8,0,-8-14*w,60],9,SKIN);ln([8,0,8+14*w,60],9,SKIN);
  poly([-26,-80,26,-80,30,10,-30,10],SNOW,INK,2.5); // dhoti
  poly([-28,-118,28,-118,24,-70,-24,-70],SAF,INK,2.5); // shawl
  ln([18,-110,40,-60+6*w],8,SKIN);ln([40,-150,46,70],5,MAR); // staff
  ln([-18,-110,-34,-70],8,SKIN);
  if(o.bundle){ln([-34,-70,-60,-40],4,MAR);circ(-62,-32,16,CRM,INK,2.5)}
  circ(0,-140,20,SKIN,INK,2.5);poly([-20,-150,20,-150,14,-168,-14,-168],VER,INK,2); // turban
  circ(8,-142,2.5,INK,null)})}
function temple(cx,cy,s,o={}){G(()=>{x.translate(cx,cy);x.scale(s,s);
  box(0,-60,320,140,CRM,INK,3,4);for(let i=-1;i<=1;i++)box(i*100,-60,50,110,'#D8C7A0',INK,2,4);
  // doors
  const dc=o.doors||0;box(0,-50,90,110,MAR,INK,3,6);
  G(()=>{x.fillStyle=VER;x.fillRect(-45,-105,45*(1-dc*0),110);x.fillRect(0,-105,45,110)});
  if(dc<1){G(()=>{x.beginPath();x.rect(-45+45*dc,-105,90-90*dc,110);x.fillStyle='#FFE7A0';x.fill()});circ(0,-60,14*(1-dc),'#FFB13B',null)}
  ln([0,-105,0,5],2,INK);circ(-10,-50,4,GOLD,null);circ(10,-50,4,GOLD,null);
  // shikhara (Garhwal style: tiered roof + kalash)
  poly([-180,-130,180,-130,120,-200,-120,-200],VER,INK,3);poly([-120,-200,120,-200,70,-260,-70,-260],'#B22D1A',INK,3);
  poly([-70,-260,70,-260,0,-330],GOLD,INK,3);ln([0,-330,0,-370],4,INK);poly([0,-370,34,-358,0,-346],VER,INK,2);
  ln([-160,10,160,10],6,INK)})}
function sun(cx,cy,r,u){G(()=>{x.translate(cx,cy);for(let i=0;i<16;i++)G(()=>{x.rotate(i*.3927+u*.15);poly([-10,-r,10,-r,0,-r-34],i%2?OCH:VER,INK,2)});
  circ(0,0,r,'#F6C24A',INK,3);ell(-r*.3,-r*.1,r*.16,r*.08,SNOW,INK,2);ell(r*.3,-r*.1,r*.16,r*.08,SNOW,INK,2);circ(-r*.28,-r*.1,3,INK,null);circ(r*.32,-r*.1,3,INK,null);
  x.beginPath();x.arc(0,r*.2,r*.25,.4,2.7);x.lineWidth=3;x.strokeStyle=INK;x.stroke()})}
function yamuna(cx,cy,s,u){G(()=>{x.translate(cx,cy);x.scale(s,s);
  // tortoise vahana
  ell(0,150,120,52,'#6E8F5A',INK,3);for(let i=-2;i<=2;i++)poly([i*40-16,130,i*40+16,130,i*40+10,160,i*40-10,160],null,INK,2);circ(124,148,18,'#6E8F5A',INK,3);
  // goddess (dark complexion, as in tradition), blue-green saree
  poly([-50,40,50,40,74,140,-74,140],'#2F7A7A',INK,3);for(let i=0;i<5;i++)ln([-60+i*30,130,-50+i*25,60],1.5,'rgba(255,240,180,.6)');
  poly([-40,-40,40,-40,50,44,-50,44],'#E6A23C',INK,3);
  ln([-40,-30,-70,30,-50,60],10,'#5A3A2E');ln([40,-30,70,20,60,-10],10,'#5A3A2E');
  G(()=>{x.translate(66,-14);ell(0,0,14,22,GOLD,INK,2)}); // kalash
  circ(0,-72,30,'#5A3A2E',INK,3);ell(-10,-76,7,3.5,SNOW,INK,1.5);ell(10,-76,7,3.5,SNOW,INK,1.5);
  poly([-28,-92,28,-92,20,-122,0,-132,-20,-122],GOLD,INK,2.5);circ(0,-150,46,null,'rgba(217,165,58,.9)',4);
  // water waves around
  for(let i=0;i<3;i++){x.beginPath();for(let k=0;k<=10;k++){const wx=-200+k*40,wy=200+i*22+Math.sin(u*3+k+i)*6;k?x.lineTo(wx,wy):x.moveTo(wx,wy)}x.lineWidth=4;x.strokeStyle=i%2?'#7FA9C9':'#4E78B8';x.stroke()}})}
function yama(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);
  // buffalo
  ell(0,90,110,55,'#3A3A44',INK,3);ln([-70,130,-74,190],14,'#3A3A44');ln([70,130,74,190],14,'#3A3A44');ell(-120,60,40,30,'#3A3A44',INK,3);
  x.beginPath();x.arc(-120,30,40,3.6,5.9);x.lineWidth=8;x.strokeStyle='#D8C7A0';x.stroke();
  // rider
  poly([-34,-40,34,-40,40,50,-40,50],'#2E5A3A',INK,3);circ(0,-70,26,'#4A4F7A',INK,3);poly([-24,-90,24,-90,0,-130],GOLD,INK,2.5);
  ell(-8,-72,6,3,SNOW,INK,1.5);ell(10,-72,6,3,SNOW,INK,1.5);ln([40,-20,80,-80],6,'#4A4F7A');ln([80,-140,80,40],5,INK);circ(80,-140,14,GOLD,INK,2)})}
function chulha(cx,cy,s,u){G(()=>{x.translate(cx,cy);x.scale(s,s);
  poly([-120,0,120,0,100,-90,-100,-90],'#B5643A',INK,3);x.beginPath();x.arc(0,0,44,3.14,0);x.fillStyle='#3A1A0A';x.fill();
  for(let i=0;i<3;i++){const h=40+14*Math.sin(u*9+i*2);x.beginPath();x.moveTo(-26+i*26,0);x.quadraticCurveTo(-30+i*26,-h*.6,-20+i*26,-h);x.quadraticCurveTo(-10+i*26,-h*.5,-14+i*26,0);x.fillStyle=i%2?'#F6C24A':'#E3632B';x.fill()}
  ell(0,-130,110,60,'#8A8F96',INK,3);ell(0,-178,96,20,'#B8BCC2',INK,3)})}
function kund(cx,cy,s,u){G(()=>{x.translate(cx,cy);x.scale(s,s);
  ell(0,0,300,110,'#9A8D78',INK,4);ell(0,-6,262,88,'#7FB6C4',INK,3);
  for(let i=0;i<9;i++){const bx=-200+rnd(i)*400,by=-50+rnd(i+5)*90,r=(u*1.5+rnd(i+2))%1;circ(bx,by,4+r*14,null,`rgba(255,255,255,${.9*(1-r)})`,3)}
  for(let i=0;i<14;i++){const a=i/14*6.283;box(Math.cos(a)*282,Math.sin(a)*100,46,26,'#B3A68E',INK,2,4)}
  steam(0,-40,u,420,8,.75)})}
function bundle(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);circ(0,0,30,CRM,INK,3);poly([-8,-28,8,-28,16,-50,-16,-50],CRM,INK,2.5);ln([-14,-30,14,-30],4,VER)})}
function rice(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);ell(0,20,70,26,'#C9A46A',INK,3);x.beginPath();x.ellipse(0,6,62,34,0,3.14,0);x.fillStyle=SNOW;x.fill();x.stroke();
  for(let i=0;i<16;i++)ell(-44+rnd(i)*88,-6-rnd(i+3)*20,6,3,'#FFFFFF',INK,1)})}
function potato(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);ell(0,0,54,38,'#C8964E',INK,3);for(let i=0;i<5;i++)circ(-30+rnd(i)*60,-18+rnd(i+7)*36,3,'#7A5230',null)})}
function doli(cx,cy,s,u){G(()=>{x.translate(cx,cy);x.scale(s,s);const b=Math.sin(u*7)*4;
  ln([-220,-40+b,220,-40+b],10,MAR);
  poly([-80,-40+b,80,-40+b,70,-170+b,-70,-170+b],VER,INK,3);poly([-90,-170+b,90,-170+b,0,-240+b],GOLD,INK,3);box(0,-105+b,70,90,'#F6C24A',INK,2.5,6);
  for(let i=0;i<5;i++)ln([-60+i*30,-40+b,-60+i*30,-20+b],3,GOLD);
  for(const px of[-180,180]){G(()=>{x.translate(px,0);ln([-8,0,-8-12*Math.sin(u*7),60],9,SKIN);ln([8,0,8+12*Math.sin(u*7),60],9,SKIN);
    poly([-24,-80,24,-80,28,8,-28,8],SNOW,INK,2.5);poly([-26,-116,26,-116,22,-74,-22,-74],px<0?'#5E8B4A':IND,INK,2.5);ln([0,-110,0,-44],8,SKIN);circ(0,-138,19,SKIN,INK,2.5);poly([-18,-148,18,-148,12,-164,-12,-164],SNOW,INK,2)})}})}
function house(cx,cy,s,sn){G(()=>{x.translate(cx,cy);x.scale(s,s);box(0,-50,140,100,'#C9A97E',INK,3,2);for(let i=0;i<4;i++)ln([-70,-80+i*25,70,-80+i*25],1.5,'rgba(60,30,10,.35)');
  box(0,-34,34,68,MAR,INK,2,2);poly([-90,-100,90,-100,0,-170],'#6C7480',INK,3);if(sn>0)poly([-90,-100,90,-100,0,-170],`rgba(255,255,255,${sn})`,null)})}
function signpost(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);ln([0,0,0,-300],14,MAR);poly([-30,-300,300,-300,350,-250,300,-200,-30,-200],CRM,INK,4)})}

// ---------- frame: paper, painting area, border, inscription band
function paper(){x.fillStyle=PAPER;x.fillRect(0,0,1080,1920);for(let i=0;i<500;i++){circ(rnd(i)*1080,rnd(i+77)*1920,1+rnd(i+3)*1.6,`rgba(120,90,40,${.05+.05*rnd(i+9)})`,null)}}
const GRAIN=[];
function frame(){x.save();x.fillStyle=VER;x.beginPath();x.rect(0,0,1080,1920);x.rect(1036,40,-992,1840);x.fill('evenodd');
  x.strokeStyle=GOLD;x.lineWidth=6;x.strokeRect(30,30,1020,1860);x.strokeStyle=INK;x.lineWidth=2.5;x.strokeRect(44,44,992,1832);x.strokeRect(22,22,1036,1876);
  for(let i=0;i<28;i++){const fx=60+i*35.5;circ(fx,33,3,CRM,null);circ(fx,1887,3,CRM,null)}x.restore()}
function band(s,s2,k=1){if(k<=0)return;G(()=>{x.globalAlpha*=k;x.fillStyle=OCH;x.fillRect(44,44,992,s2?250:190);ln([44,s2?294:234,1036,s2?294:234],3,INK);
  T(s,540,s2?120:140,s2?82:92,MAR,{max:900});if(s2)T(s2,540,222,62,INK,{f:'Mukta',w:700,max:900})})}
function card(s,cx,cy,w,h,size,col=MAR,bg=CRM){box(cx,cy,w,h,bg,INK,3,8);box(cx,cy,w-16,h-16,null,VER,2,6);T(s,cx,cy+3,size,col,{max:w-60})}
function sky(top='#F3EBD3',bot='#C9D9DF'){const g=x.createLinearGradient(0,0,0,1300);g.addColorStop(0,top);g.addColorStop(1,bot);x.fillStyle=g;x.fillRect(44,44,992,1832)}

// ---------- scenes (u = seconds on the tightened voice)
function draw(u){paper();
  // A. hook 0 – 3.95: chulha crossed out, boiling kund
  let a=ph(u,-1,3.95,.01,.35);
  if(a>0)G(()=>{x.globalAlpha=a;sky('#F6EAD0','#E8D7B0');hill(1450,120,1,SAGE,INK);hill(1600,90,4,SAGE2,INK);
    const sw=eo(P(u,2.0,2.5));
    G(()=>{x.globalAlpha=a*(1-sw);chulha(540,1250,2.1,u);const c=eo(P(u,1.2,1.7));if(c>0){ln([280,780,280+520*c,780+520*c],26,VER);if(c>=1)ln([800,780,280,1300],26,VER)}});
    if(sw>0)G(()=>{x.globalAlpha=a*sw;kund(540,1300,1.25,u);const bb=Math.sin(u*5)*10;bundle(470,1240+bb,1.2);ln([470,1210+bb,420,1000],5,MAR)});
    band('प्रसाद चूल्हे पर नहीं…',null,1);
    const t=back(P(u,2.3,2.7));if(t>0)G(()=>{x.translate(540,520);x.scale(t,t);card('उबलते कुंड में पकता है!',0,0,900,150,80,VER)})});
  // B. 3.95 – 11.8: Char Dham, first dham, altitude
  a=ph(u,3.95,11.8,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;sky();const pan=eio(P(u,3.95,11.8));
    peaks(1050+60*pan,1);hill(1260,140,2,SAGE,INK);for(let i=0;i<6;i++)cypress(110+i*180,1250-rnd(i)*40,190+rnd(i+3)*60);
    hill(1460,110,7,SAGE2,INK);roundTree(140,1380,70);roundTree(950,1360,60,'#6E9A52');
    // trail
    x.beginPath();x.moveTo(-20,1820);x.bezierCurveTo(400,1700,300,1560,700,1500);x.lineTo(1080,1440);x.lineWidth=60;x.strokeStyle='#D8C29A';x.stroke();x.lineWidth=3;x.strokeStyle='rgba(60,30,10,.4)';x.stroke();
    const tp=eo(P(u,10.3,11.2));if(tp>0)G(()=>{x.globalAlpha=a*tp;temple(820,1440,.75,{})});
    const wp=P(u,4.0,11.8);pilgrim(L(120,640,wp),L(1770,1530,wp),1.05,u,1);
    const c1=back(P(u,4.1,4.5));band('चार धाम का',null,1);
    if(c1>0)G(()=>{x.translate(540,430);x.scale(c1,c1);circ(0,0,92,VER,INK,4);circ(0,0,78,null,GOLD,4);T('१',0,10,120,CRM);T('पहला धाम',0,140,64,MAR,{f:'Mukta',w:700})});
    const n=back(P(u,6.2,6.7));if(n>0)G(()=>{x.translate(540,780);x.scale(n,n);T('यमुनोत्री',0,0,170,VER,{st:16})});
    const alt=eo(P(u,8.1,9.7));if(alt>0)G(()=>{x.globalAlpha=a*Math.min(1,alt*3);card('≈ '+Math.round(L(0,3293,alt)).toLocaleString('en-IN')+' मीटर',540,960,560,110,66,INK)})});
  // C. 11.8 – 21.4: Surya Kund, rice + potato in cloth, prasad home
  a=ph(u,11.8,21.45,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;sky('#F1E6C8','#D3DDD2');peaks(820,.7);hill(1000,90,3,SAGE,INK);temple(860,1000,.55,{});cypress(120,980,170);cypress(230,1000,140);
    kund(520,1420,1.35,u);
    const dip=eio(P(u,17.4,18.3))*(1-eio(P(u,19.0,19.7))),lift=P(u,19.0,19.7);
    const bx=L(260,470,eio(P(u,16.9,17.6))),by=L(1260,1390,dip);
    pilgrim(170,1640,1.25,u,0,{});ln([200,1500,bx,by-40],5,MAR);if(u<19.7)bundle(bx,by,1.3);
    band('सूर्य कुंड','गरम पानी का प्राकृतिक कुंड',1);
    const r1=back(P(u,15.8,16.2)),r2=back(P(u,16.4,16.8));
    if(r1>0&&u<19.4)G(()=>{x.translate(330,560);x.scale(r1,r1);box(0,0,280,240,CRM,INK,3,12);rice(0,-10,1.1);T('चावल',0,86,52,MAR,{f:'Mukta',w:700})});
    if(r2>0&&u<19.4)G(()=>{x.translate(750,560);x.scale(r2,r2);box(0,0,280,240,CRM,INK,3,12);potato(0,-14,1.1);T('आलू',0,86,52,MAR,{f:'Mukta',w:700})});
    if(r2>0&&u<19.4)G(()=>{x.globalAlpha=a*r2;T('+',540,560,90,VER,{})});
    const pk=eo(P(u,17.5,17.9));if(pk>0&&u<19.4)G(()=>{x.globalAlpha=a*pk;card('कपड़े में बाँधकर डुबोते हैं',540,820,760,104,56,INK)});
    if(lift>0){const h=back(P(u,19.6,20.1));G(()=>{x.translate(540,700);x.scale(h,h);box(0,0,560,300,CRM,INK,3,14);rice(-100,0,1.2);steam(-100,-30,u,90,3,.8);
      T('पका हुआ चावल',100,-40,46,INK,{f:'Mukta',w:700});T('= प्रसाद',100,30,64,VER,{})});
      const hm=eo(P(u,20.4,21.0));if(hm>0)G(()=>{x.globalAlpha=a*hm;card('भक्त घर ले जाते हैं',540,960,620,96,52,MAR)})}});
  // D. 21.4 – 27.7: Surya's daughter, Yama's sister; doors close on Bhai Dooj
  a=ph(u,21.45,27.65,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const dz=P(u,24.85,25.3);
    G(()=>{x.globalAlpha=a*(1-dz);sky('#F7E7C4','#CFE0E6');hill(1500,80,5,SAGE,INK);
      const s1=back(P(u,21.6,22.1));G(()=>{x.translate(540,560);x.scale(s1,s1);sun(0,0,110,u)});
      ln([540,700,540,880],4,'rgba(43,26,18,.5)');
      yamuna(540,1150,1.25,u);
      const c1=back(P(u,22.4,22.8));if(c1>0)G(()=>{x.translate(540,360);x.scale(c1,c1);card('सूर्य देव की पुत्री',0,0,640,110,66,MAR)});
      const y1=eo(P(u,23.5,24.1));if(y1>0)G(()=>{x.globalAlpha=a*(1-dz)*y1;yama(L(1200,860,y1),1400,.85);ln([700,1250,760,1300],4,'rgba(43,26,18,.5)');
        G(()=>{x.translate(800,1640);card('यमराज की बहन',0,0,440,100,56,INK)})});
      band('माँ यमुना',null,1)});
    if(dz>0)G(()=>{x.globalAlpha=a*dz;sky('#E6E4DC','#C4CED6');peaks(980,.8);hill(1300,70,6,'#E9EEF0',INK);
      const dc=eio(P(u,26.3,27.4));temple(540,1380,1.35,{doors:dc});snowfall(u,dz);
      band('भाई दूज','इसी दिन कपाट बंद होते हैं',1);
      const lk=back(P(u,27.1,27.5));if(lk>0)G(()=>{x.translate(540,1318);x.scale(lk,lk);box(0,0,70,60,GOLD,INK,3,8);x.beginPath();x.arc(0,-30,22,3.14,0);x.lineWidth=8;x.strokeStyle=INK;x.stroke()})})});
  // E. 27.65 – 33.7: winter at Kharsali, return on Akshaya Tritiya
  a=ph(u,27.65,33.7,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const sp=eio(P(u,31.6,32.6));
    sky(sp>0?'#F3EBD3':'#E3E4E2',sp>.5?'#CFE3D3':'#C7D0D8');peaks(900,.75);
    hill(1150,90,8,`rgb(${L(233,157,sp)},${L(238,176,sp)},${L(240,122,sp)})`,INK);
    for(let i=0;i<4;i++)house(170+i*250,1160-rnd(i+2)*40,.8,1-sp);
    hill(1420,60,9,`rgb(${L(240,126,sp)},${L(242,154,sp)},${L(244,94,sp)})`,INK);
    if(sp>0)G(()=>{x.globalAlpha=a*sp;flowers(1460,22,3);flowers(1320,10,8,'#F2C14E')});
    const dp=P(u,28.0,33.7);const dir=sp>0?-1:1;
    doli(sp>0?L(820,260,eio(P(u,32.0,33.6))):L(260,760,eio(P(u,28.0,31.4))),1560,1.0,u);
    snowfall(u,1-sp);
    band(sp>0?'अक्षय तृतीया':'सर्दियों में',sp>0?'माँ यमुना वापस यमुनोत्री लौटती हैं':'माँ यमुना की डोली',1);
    const k=back(P(u,29.8,30.3));if(k>0&&sp<.5)G(()=>{x.translate(540,520);x.scale(k,k);card('खरसाली गाँव',0,0,560,120,76,VER)});
    const f=back(P(u,32.2,32.6));if(f>0)G(()=>{x.translate(540,520);x.scale(f,f);card('वसंत में वापसी',0,0,640,110,64,DGRN)})});
  // F. 33.7 – 35.5: next dham
  a=ph(u,33.7,35.5,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;sky();peaks(1050,.9);hill(1300,110,11,SAGE,INK);for(let i=0;i<5;i++)cypress(140+i*200,1290-rnd(i+5)*30,170);
    hill(1500,80,12,SAGE2,INK);pilgrim(300,1680,1.2,u,1);
    const s=back(P(u,33.8,34.3));G(()=>{x.translate(560,1560);x.scale(s,s);signpost(0,0,1.15);T('गंगोत्री →',175*1.0,-250,64,VER,{max:300})});
    band('अगला धाम','चार धाम यात्रा • भाग 2',1)});
  // G. CTA 35.5 – end
  a=ph(u,35.5,60,.35,.1);
  if(a>0)G(()=>{x.globalAlpha=a;sky('#F6E9CC','#D6E3DC');peaks(1000,.85);hill(1250,100,13,SAGE,INK);temple(540,1300,1.0,{});
    for(let i=0;i<3;i++)cypress(120+i*90,1290,150);for(let i=0;i<3;i++)cypress(780+i*90,1290,150);hill(1500,70,14,SAGE2,INK);flowers(1520,14,21);
    const c1=back(P(u,35.55,35.95)),c2=back(P(u,36.4,36.8)),j=back(P(u,37.2,37.6));
    G(()=>{x.translate(310,460);x.scale(c1,c1);card('सेव करें',0,0,380,110,60,MAR)});
    G(()=>{x.translate(770,460);x.scale(c2,c2);card('फॉलो करें',0,0,380,110,60,MAR)});
    if(j>0)G(()=>{x.translate(540,700);x.scale(j,j);T('जय माँ यमुना!',0,0,128,VER,{st:16})});
    band('यमुनोत्री धाम','चार धाम यात्रा • भाग 1',1);
    x.globalAlpha=a*.9;T('ऊँचाई: लगभग 3,293 मी. • शीतकालीन गद्दी: खरसाली',540,1700,34,INK,{f:'Mukta',w:500})});
  frame()}

window.setT=t=>draw(t-D);
window.ready=Promise.all(['120px Rozha','700 50px Mukta','500 30px Mukta'].map(f=>document.fonts.load(f,'यमुनोत्री धाम'))).then(()=>{draw(0);return true});
