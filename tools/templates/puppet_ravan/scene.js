// Shadow-puppet (Tholu Bommalata leather puppetry) style: "Ravana cut off 9 of his own heads?" (made 24 Dec 2026)
// Backlit amber cloth screen, translucent dyed-leather figures with punched-hole patterns, puppet rods, dark stage frame.
const C=document.getElementById('c'),x=C.getContext('2d');
const D=0.5;                                   // voice starts 0.5 s in; u = voice clock (tightened voice)
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(u,a,b)=>cl((u-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const back=p=>p<=0?0:p>=1?1:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
const rnd=s=>{const v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G=f=>{x.save();f();x.restore()};
const ph=(u,a,b,fi=.35,fo=.35)=>Math.min(P(u,a-fi/2,a+fi/2),1-P(u,b-fo/2,b+fo/2));
const K='#1E0C05', RED='rgba(196,38,22,.88)', GRN='rgba(38,122,62,.85)', BLU='rgba(36,82,160,.85)', OCH='rgba(222,150,40,.9)', SKIN='rgba(214,128,62,.9)', GOLD='#F2C14E', CRM='#F6E3B4', DRK='#3A1206', MAR='#7A1A0C';

function T(s,cx,cy,size,fill,o={}){x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`;x.textAlign=o.al||'center';x.textBaseline='middle';
  if(o.max){const m=x.measureText(s).width;if(m>o.max){size*=o.max/m;x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`}}
  if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||DRK;x.strokeText(s,cx,cy)}
  x.fillStyle=fill;x.fillText(s,cx,cy)}
function circ(cx,cy,r,fill,st=K,lw=4){x.beginPath();x.arc(cx,cy,r,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function poly(pts,fill,st=K,lw=5){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.lineJoin='round';x.stroke()}}
function ln(pts,w=5,c=K){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';x.stroke()}
function box(cx,cy,w,h,fill,st=K,lw=5,r=16){x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
// punched holes along a line (the light shines through leather)
function holes(x1,y1,x2,y2,n,r=4){for(let i=0;i<=n;i++){const t=i/n;circ(L(x1,x2,t),L(y1,y2,t),r,'rgba(255,236,170,.95)',null)}}
// palm-leaf banner for text
function leafBanner(cx,cy,w,h){G(()=>{x.shadowColor='rgba(40,10,0,.45)';x.shadowBlur=18;x.shadowOffsetY=8;box(cx,cy,w,h,CRM,null,0,h/2)});
  box(cx,cy,w,h,null,DRK,4,h/2);ln([cx-w/2+40,cy-h/2+14,cx+w/2-40,cy-h/2+14],2,'rgba(58,18,6,.4)');ln([cx-w/2+40,cy+h/2-14,cx+w/2-40,cy+h/2-14],2,'rgba(58,18,6,.4)');
  circ(cx-w/2+24,cy,6,MAR,null);circ(cx+w/2-24,cy,6,MAR,null)}
function lbl(s,cx,cy,w,h,size,col=MAR){leafBanner(cx,cy,w,h);T(s,cx,cy+3,size,col,{max:w-80})}
function rod(x1,y1){ln([x1,y1,x1+(x1-540)*.08,1920],5,'rgba(30,12,5,.75)')}
// ---------- puppets
function crown(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);poly([-34,10,-38,-30,-18,-14,0,-52,18,-14,38,-30,34,10],OCH,K,4);holes(-26,0,26,0,5,3.4);circ(0,-30,5,'rgba(255,236,170,.95)',null)})}
function head(cx,cy,s,o={}){G(()=>{x.translate(cx,cy);x.rotate(o.rot||0);x.scale(s,s);
  x.beginPath();x.ellipse(0,0,40,48,0,0,7);x.fillStyle=o.c||SKIN;x.fill();x.strokeStyle=K;x.lineWidth=4;x.stroke();
  x.beginPath();x.ellipse(-14,-6,14,7,0,0,7);x.ellipse(14,-6,14,7,0,0,7);x.fillStyle='rgba(255,246,220,.98)';x.fill();x.stroke();circ(-12,-6,4,K,null);circ(16,-6,4,K,null);
  ln([-22,-18,-6,-16],4);ln([6,-16,22,-18],4);
  if(!o.calm){x.beginPath();x.moveTo(0,18);x.bezierCurveTo(-18,10,-30,22,-36,10);x.moveTo(0,18);x.bezierCurveTo(18,10,30,22,36,10);x.lineWidth=5;x.strokeStyle=K;x.stroke()}
  else{x.beginPath();x.arc(0,16,10,.3,2.8);x.lineWidth=3;x.stroke()}
  circ(0,-32,4,'rgba(255,236,170,.95)',null);crown(0,-52,o.big?1.1:.9)})}
// Ravana: hv = 10 head visibilities (index 0 = centre), pose: 'stand' | 'sit'
const HP=[[0,0],[-92,-18],[92,-18],[-176,-30],[176,-30],[-252,-12],[252,-12],[-132,-112],[132,-112],[0,-128]];
function ravana(cx,cy,s,hv,o={}){G(()=>{x.translate(cx,cy+(o.bob||0));x.scale(s,s);
  if(o.rods){rod(-170,-40);rod(170,-40)}
  if(o.pose==='sit'){x.beginPath();x.ellipse(0,250,230,70,0,0,7);x.fillStyle=GRN;x.fill();x.strokeStyle=K;x.lineWidth=5;x.stroke();holes(-180,250,180,250,14,4)}
  else{poly([-80,180,80,180,110,420,-110,420],GRN);holes(-90,300,90,300,8,4);ln([-60,420,-70,500],14,K);ln([60,420,70,500],14,K)}
  poly([-110,40,110,40,80,190,-80,190],RED);holes(-90,70,90,70,9,4);holes(-70,150,70,150,7,4);circ(0,110,18,'rgba(255,236,170,.95)',K,3);
  if(o.pose==='sit'){ln([-110,60,-60,140,-8,100],18,K);ln([110,60,60,140,8,100],18,K);poly([-12,60,12,60,8,104,-8,104],SKIN,K,3)}
  else{ln([-110,60,-190,150,-230,100],18,K);ln([110,60,190,150,230,90],18,K);if(o.sword){ln([230,90,300,-80],9,K);poly([296,-74,322,-150,306,-70],'rgba(220,220,230,.9)',K,3)}}
  for(let i=HP.length-1;i>=0;i--){const v=hv[i];if(v<=0)continue;const[hx,hy]=HP[i];G(()=>{x.globalAlpha*=Math.min(1,v);head(hx,hy+(1-Math.min(v,1))*-40,(i?0.86:1.05)*Math.max(.01,v),{big:!i,rot:(i%2?-1:1)*.06*(i>0),calm:o.calm})})}})}
function fire(cx,cy,s,t,k=1){G(()=>{x.translate(cx,cy);x.scale(s,s);
  const g=x.createRadialGradient(0,-80,10,0,-80,300*k);g.addColorStop(0,'rgba(255,220,120,.7)');g.addColorStop(1,'rgba(255,140,40,0)');x.fillStyle=g;x.fillRect(-320,-400,640,500);
  for(let i=0;i<7;i++){const fx=-90+i*30,h=(110+60*Math.sin(t*9+i*1.7)+40*rnd(i))*k;x.beginPath();x.moveTo(fx-30,0);x.quadraticCurveTo(fx-20,-h*.6,fx+Math.sin(t*6+i)*14,-h);x.quadraticCurveTo(fx+24,-h*.5,fx+30,0);x.fillStyle=i%2?'rgba(255,170,40,.9)':'rgba(255,90,30,.85)';x.fill()}
  for(let i=0;i<5;i++){const fx=-60+i*30,h=(60+30*Math.sin(t*11+i))*k;x.beginPath();x.moveTo(fx-16,0);x.quadraticCurveTo(fx,-h,fx+16,0);x.fillStyle='rgba(255,240,170,.95)';x.fill()}
  poly([-150,0,150,0,120,90,-120,90],'rgba(120,40,18,.95)',K,5);for(let r=0;r<2;r++)for(let i=0;i<5;i++)box(-100+i*50+(r%2)*25,24+r*36,40,26,null,'rgba(30,10,5,.6)',2,3)})}
function brahma(cx,cy,s,t){G(()=>{x.translate(cx,cy);x.scale(s,s);
  const g=x.createRadialGradient(0,-60,20,0,-60,420);g.addColorStop(0,'rgba(255,250,210,.95)');g.addColorStop(.5,'rgba(255,214,120,.45)');g.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=g;x.fillRect(-460,-520,920,900);
  for(let i=0;i<16;i++){G(()=>{x.rotate(i*.3927+t*.2);ln([0,-200,0,-300],5,'rgba(255,240,180,.7)')})}
  for(let i=-3;i<=3;i++)G(()=>{x.translate(0,240);x.rotate(i*.33);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-40,-60,0,-130);x.quadraticCurveTo(40,-60,0,0);x.fillStyle=i%2?'rgba(240,120,150,.9)':'rgba(250,170,190,.9)';x.fill();x.strokeStyle=K;x.lineWidth=4;x.stroke()});
  poly([-100,30,100,30,80,200,-80,200],OCH);holes(-80,60,80,60,8,4);ln([-100,60,-170,140,-200,80],16,K);ln([100,60,170,140,200,80],16,K);
  poly([-224,60,-176,60,-182,110,-218,110],'rgba(200,140,60,.95)',K,3); // kamandal
  G(()=>{x.translate(200,70);x.rotate(.3);box(0,0,36,90,'rgba(240,220,170,.95)',K,3,6)}); // veda
  for(const[hx,sc]of[[-80,.85],[80,.85],[0,1]])G(()=>{x.translate(hx,-30);x.scale(sc,sc);x.beginPath();x.ellipse(0,0,42,50,0,0,7);x.fillStyle='rgba(240,190,90,.95)';x.fill();x.strokeStyle=K;x.lineWidth=4;x.stroke();
    x.beginPath();x.moveTo(-20,20);x.quadraticCurveTo(0,80,20,20);x.fillStyle='rgba(250,250,245,.95)';x.fill();x.stroke();
    ln([-20,-8,-6,-6],4);ln([6,-6,20,-8],4);crown(0,-56,.95)})})}
function ram(cx,cy,s,glow){G(()=>{x.translate(cx,cy);x.scale(s,s);
  if(glow>0){const g=x.createRadialGradient(0,0,20,0,0,380);g.addColorStop(0,`rgba(255,250,210,${.8*glow})`);g.addColorStop(1,'rgba(255,214,120,0)');x.fillStyle=g;x.fillRect(-420,-460,840,900)}
  rod(-40,40);poly([-60,180,60,180,84,400,-84,400],OCH);holes(-70,280,70,280,7,4);ln([-40,400,-50,480],12,K);ln([40,400,50,480],12,K);
  poly([-80,10,80,10,64,190,-64,190],BLU);holes(-60,40,60,40,6,4);
  x.beginPath();x.arc(150,60,220,2.2,4.1);x.lineWidth=12;x.strokeStyle=K;x.stroke();x.lineWidth=7;x.strokeStyle='rgba(120,60,20,.95)';x.stroke();
  ln([150+220*Math.cos(2.2),60+220*Math.sin(2.2),150+220*Math.cos(4.1),60+220*Math.sin(4.1)],2,K);
  ln([-80,30,-118,100],16,K);ln([80,30,20,100,-60,120],16,K);
  G(()=>{x.translate(0,-60);x.beginPath();x.ellipse(0,0,42,50,0,0,7);x.fillStyle='rgba(70,110,190,.92)';x.fill();x.strokeStyle=K;x.lineWidth=4;x.stroke();
    x.beginPath();x.ellipse(14,-6,14,7,0,0,7);x.fillStyle='rgba(255,246,220,.98)';x.fill();x.stroke();circ(16,-6,4,K,null);ln([2,-16,24,-18],4);x.beginPath();x.arc(4,18,10,.3,2.8);x.lineWidth=3;x.stroke();
    box(0,-36,6,20,'rgba(255,236,170,.95)',null,0,3);crown(0,-58,1.1)});
  G(()=>{x.translate(100,-90);for(let i=0;i<3;i++){ln([i*16,0,i*16+8,-70],5,K)}box(16,-10,50,60,'rgba(150,80,30,.9)',K,3,6)})})} // quiver
function human(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);circ(0,-90,20,SKIN,K,3);poly([-22,-66,22,-66,16,0,-16,0],BLU,K,3);ln([-10,0,-14,50],7);ln([10,0,14,50],7);ln([-22,-60,-34,-20],6);ln([22,-60,34,-20],6)})}
function straw(cx,cy,s,rot){G(()=>{x.translate(cx,cy);x.rotate(rot);x.scale(s,s);ln([-120,0,120,0],16,K);ln([-120,0,120,0],10,'rgba(232,196,90,.98)');ln([-120,0,120,0],2,'rgba(140,100,30,.9)');ln([80,0,120,-24],6,'rgba(232,196,90,.98)');ln([60,0,100,22],6,'rgba(232,196,90,.98)')})}
// icons for the boon list
function icon(k,cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);
  if(k===0){for(let i=0;i<12;i++)G(()=>{x.rotate(i*.5236);ln([0,-44,0,-60],5,'#C9761B')});circ(0,0,36,OCH,K,4);crown(0,-6,.8)}
  if(k===1){circ(0,10,36,'rgba(90,60,140,.9)',K,4);poly([-30,-14,-56,-62,-14,-26],'rgba(240,230,210,.95)',K,3);poly([30,-14,56,-62,14,-26],'rgba(240,230,210,.95)',K,3);circ(-12,6,5,'#FFF3B0',null);circ(12,6,5,'#FFF3B0',null)}
  if(k===2){x.beginPath();x.ellipse(0,14,40,34,0,0,7);x.fillStyle='rgba(180,110,40,.95)';x.fill();x.strokeStyle=K;x.lineWidth=4;x.stroke();for(let i=0;i<4;i++)circ(-24+i*16,-24-(i%2)*8,10,GOLD,K,2)}
  if(k===3){x.beginPath();x.moveTo(-40,40);x.bezierCurveTo(-60,0,20,10,0,-20);x.bezierCurveTo(-14,-40,20,-56,30,-40);x.lineWidth=14;x.strokeStyle='rgba(40,120,70,.95)';x.lineCap='round';x.stroke();circ(30,-44,14,'rgba(40,120,70,.95)',K,3);circ(34,-48,3,'#FFF3B0',null)}
  if(k===4){circ(0,0,40,'rgba(150,20,20,.9)',K,4);poly([-18,14,-10,40,-2,14],'#FFF',K,2);poly([2,14,10,40,18,14],'#FFF',K,2);circ(-14,-8,6,'#FFF3B0',null);circ(14,-8,6,'#FFF3B0',null)}})}

// ---------- screen + stage frame
const WEAVE=[...Array(70)].map((_,i)=>rnd(i)*1080);
function bg(u){const f=.96+.04*Math.sin(u*13)+.02*Math.sin(u*29);
  const g=x.createRadialGradient(540,880,60,540,960,1150);g.addColorStop(0,`rgba(255,${Math.round(214*f)},140,1)`);g.addColorStop(.45,'#F0952E');g.addColorStop(.8,'#A9401A');g.addColorStop(1,'#3E1207');x.fillStyle=g;x.fillRect(0,0,1080,1920);
  x.strokeStyle='rgba(120,50,10,.06)';x.lineWidth=2;for(const w of WEAVE){x.beginPath();x.moveTo(w,0);x.lineTo(w,1920);x.stroke()}
  for(let y=0;y<1920;y+=48){x.beginPath();x.moveTo(0,y);x.lineTo(1080,y);x.stroke()}}
function frame(u){x.fillStyle='#1A0703';x.fillRect(0,0,1080,120);for(let i=0;i<12;i++){x.beginPath();x.arc(45+i*90,120,45,0,3.1416);x.fill()}
  for(let i=0;i<12;i++)circ(45+i*90,150,8,GOLD,null);
  x.fillStyle='#1A0703';x.fillRect(0,1760,1080,160);
  // silhouette oil lamps lighting the screen
  for(const lx of[180,540,900])G(()=>{poly([lx-50,1770,lx+50,1770,lx+20,1730,lx-20,1730],'#1A0703',null);const fl=1+Math.sin(u*17+lx)*.12;
    x.beginPath();x.moveTo(lx,1732);x.quadraticCurveTo(lx-14,1712,lx,1700-14*fl);x.quadraticCurveTo(lx+14,1712,lx,1732);x.fillStyle='rgba(255,210,90,.95)';x.fill()});
  const v=x.createRadialGradient(540,960,700,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(20,5,0,.55)');x.fillStyle=v;x.fillRect(0,0,1080,1920)}

const ALL=[1,1,1,1,1,1,1,1,1,1];
// ---------- scenes (u = seconds on the tightened voice)
function draw(u){let shake=0;const sn=P(u,15.0,15.5);if(sn>0&&sn<1)shake=(1-sn)*16;
  bg(u);x.save();if(shake)x.translate((rnd(Math.floor(u*60))-.5)*shake*2,(rnd(Math.floor(u*60)+7)-.5)*shake*2);
  // A. hook 0 – 3.35: heads fly off one by one
  let a=ph(u,-1,3.4,.01,.3);
  if(a>0)G(()=>{x.globalAlpha=a;const hv=ALL.map((_,i)=>i===0?1:1-P(u,.9+(9-i)*.17,1.1+(9-i)*.17));
    ravana(540,1000,1.25,hv,{pose:'stand',rods:1,sword:1,bob:Math.sin(u*3)*6});
    for(let i=1;i<10;i++){const p=P(u,.9+(9-i)*.17,1.6+(9-i)*.17);if(p<=0||p>=1)continue;const[hx,hy]=HP[i];G(()=>{x.globalAlpha=a*(1-p);head(540+hx*1.25+(hx>0?1:-1)*p*300,1000+hy*1.25-200*p+500*p*p,1.05,{rot:p*6})})}
    const t=back(P(u,-.8,-.3));G(()=>{x.translate(540,330);x.scale(t,t);T('रावण ने अपने',0,-70,96,CRM,{st:14});T('9 सिर खुद काटे?',0,60,124,'#FFE9A8',{st:16})});
    const s=back(P(u,2.5,2.9));if(s>0)G(()=>{x.translate(540,1560);x.rotate(-.06);x.scale(s,s);box(0,0,560,130,'rgba(122,26,12,.95)',CRM,6,18);T('सच है!',0,6,88,CRM)})});
  // B. source 3.35 – 6.4
  a=ph(u,3.4,6.4,.3,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const p=back(P(u,3.4,3.8));
    G(()=>{x.translate(540,820);x.scale(p,p);G(()=>{x.shadowColor='rgba(40,10,0,.5)';x.shadowBlur=30;box(0,0,860,520,CRM,null,0,30)});box(0,0,860,520,null,DRK,6,30);
      for(const sx of[-1,1]){box(sx*470,0,60,600,'rgba(122,26,12,.95)',DRK,5,24)}
      T('वाल्मीकि रामायण',0,-130,92,MAR,{});ln([-300,-60,300,-60],4,DRK);
      const q=eo(P(u,4.5,4.9));x.globalAlpha=a*q;T('उत्तरकांड',0,30,84,DRK,{});const r=eo(P(u,5.4,5.8));x.globalAlpha=a*r;T('सर्ग 10',0,150,96,'#B3261E',{})});
    x.globalAlpha=a*eo(P(u,3.6,4.0));T('स्रोत',540,420,72,CRM,{st:12})});
  // C. tapasya 6.4 – 11.85: seated, fire, years counter, heads into fire
  a=ph(u,6.4,11.9,.35,.3);
  if(a>0)G(()=>{x.globalAlpha=a;const yrs=Math.round(L(0,10000,eo(P(u,6.5,7.6))));
    lbl(yrs.toLocaleString('en-IN')+' वर्ष तपस्या',540,260,820,130,76);
    const k=P(u,9.9,11.4);const hv=ALL.map((_,i)=>i===9?1-k:1);
    ravana(400,1000,.95,hv,{pose:'sit',calm:1,rods:1});
    if(k>0&&k<1){const[hx,hy]=HP[9];G(()=>{x.globalAlpha=a*(1-eo(P(k,.7,1)));head(L(400+hx*.95,800,eo(k)),L(1000+hy*.95,1300,k*k)-Math.sin(k*3.14)*220,.9*(1-k*.4),{calm:1,rot:k*3})})}
    fire(800,1420,.95,u,1+.4*P(u,10.7,11.4)*(1-P(u,11.4,11.9)));
    const b=back(P(u,8.6,9.0));if(b>0)G(()=>{x.translate(540,430);x.scale(b,b);box(0,0,720,100,'rgba(122,26,12,.95)',CRM,5,50);T('हर 1000 वर्ष → 1 सिर',0,4,58,CRM,{f:'Mukta',w:700})});
    const c=eo(P(u,10.7,11.1));if(c>0){x.globalAlpha=a*c;T('अग्नि को अर्पण',540,1640,60,CRM,{st:10})}});
  // D. nine gone, tenth – Brahma appears 11.85 – 16.5
  a=ph(u,11.9,16.5,.3,.3);
  if(a>0)G(()=>{x.globalAlpha=a;const br=P(u,15.0,15.6);
    const hv=ALL.map((_,i)=>i===0?1:0);
    G(()=>{x.globalAlpha=a*(1-br);ravana(400,1000,.95,hv,{pose:'sit',calm:1,rods:1});
      const sw=eo(P(u,13.4,14.6))*(1-eo(P(u,15.0,15.4)));if(sw>0)G(()=>{x.translate(400,1000);x.scale(.95,.95);ln([110,60,180,-40],18,K);G(()=>{x.translate(180,-40);x.rotate(L(.8,-.7,sw));ln([0,0,0,-150],9,K);poly([-10,-140,0,-230,10,-140],'rgba(220,220,230,.95)',K,3)})})});
    G(()=>{x.globalAlpha=a*(1-br);fire(800,1420,.95,u,1.2)});
    const n=back(P(u,11.9,12.3));if(n>0&&br<1)G(()=>{x.globalAlpha=a*(1-br);x.translate(540,280);x.scale(n,n);
      for(let i=0;i<10;i++){const px=-405+i*90;circ(px,0,34,i<9?'rgba(60,20,8,.85)':CRM,CRM,4);if(i<9)ln([px-18,-18,px+18,18],5,'#FFB0A0'),ln([px+18,-18,px-18,18],5,'#FFB0A0')}
      T('9 सिर अर्पित',0,100,70,CRM,{st:12})});
    const d=eo(P(u,13.4,13.8));if(d>0&&br<1){x.globalAlpha=a*d*(1-br);T('अब दसवाँ…',540,520,92,'#FFE9A8',{st:14})}
    if(br>0){x.globalAlpha=a*Math.max(0,1-br*1.4);x.fillStyle='#FFFBE8';x.fillRect(0,0,1080,1920);x.globalAlpha=a;
      const bb=eo(P(u,15.1,15.9));G(()=>{x.globalAlpha=a*bb;brahma(540,L(760,680,bb),1.05,u)});
      const t=back(P(u,15.5,15.9));if(t>0)G(()=>{x.translate(540,260);x.scale(t,t);lbl('ब्रह्मा जी प्रकट हुए!',0,0,820,140,84)})}});
  // E. heads restored, boon offered 16.5 – 19.05
  a=ph(u,16.5,19.05,.3,.3);
  if(a>0)G(()=>{x.globalAlpha=a;const hv=ALL.map((_,i)=>i===0?1:back(P(u,16.5+i*.08,16.9+i*.08)));
    brahma(860,560,.55,u);ravana(450,1080,1.0,hv,{pose:'stand',rods:1});
    for(let i=1;i<10;i++){const p=P(u,16.4+i*.08,16.9+i*.08);if(p>0&&p<1){const[hx,hy]=HP[i];circ(450+hx,1080+hy,70*(1-p)+10,`rgba(255,250,210,${1-p})`,null)}}
    const c=eo(P(u,16.6,17.0));x.globalAlpha=a*c;T('सिर लौटाए!',380,300,92,CRM,{st:12});
    const b=back(P(u,17.8,18.2));if(b>0)G(()=>{x.globalAlpha=a;x.translate(540,1650);x.scale(b,b);lbl('“वरदान माँगो!”',0,0,760,130,80)})});
  // F. boon list 19.05 – 25.0
  a=ph(u,19.05,25.0,.3,.3);
  if(a>0)G(()=>{x.globalAlpha=a;const t=back(P(u,19.1,19.5));G(()=>{x.translate(540,250);x.scale(t,t);lbl('रावण का वरदान',0,0,700,120,72)});
    const N=[['देवता',19.9],['दानव',20.75],['यक्ष',21.5],['नाग',22.2],['राक्षस',22.8]];
    N.forEach(([s,tt],i)=>{const p=back(P(u,tt-.15,tt+.25));if(p<=0)return;const px=i<3?220+i*320:380+(i-3)*320,py=i<3?560:900;
      G(()=>{x.translate(px,py);x.scale(p,p);circ(0,-20,110,'rgba(246,227,180,.92)',DRK,5);for(let k=0;k<16;k++){const an=k/16*6.283;circ(Math.cos(an)*96,-20+Math.sin(an)*96,4,'rgba(122,26,12,.7)',null)}
        icon(i,0,-36,1.2);T(s,0,58,52,MAR,{f:'Mukta',w:700})})});
    const sh=eo(P(u,23.8,24.4));if(sh>0)G(()=>{x.globalAlpha=a*sh;ravana(540,1290,.55,ALL,{pose:'stand'});
      x.beginPath();x.arc(540,1250,230+10*Math.sin(u*6),0,7);x.lineWidth=12;x.strokeStyle='rgba(255,245,200,.85)';x.setLineDash([30,14]);x.stroke();x.setLineDash([]);
      T('कोई न मार सके!',540,1645,74,'#FFE9A8',{st:12})})});
  // G. and humans? straw 25.0 – 27.6
  a=ph(u,25.0,27.6,.3,.3);
  if(a>0)G(()=>{x.globalAlpha=a;const q=back(P(u,25.0,25.4));G(()=>{x.translate(540,320);x.scale(q,q);T('और इंसान?',0,0,140,'#FFE9A8',{st:16})});
    ravana(700,1080,1.0,ALL,{pose:'stand',rods:1,bob:Math.sin(u*14)*8*P(u,26.2,26.6)});
    const h=eo(P(u,25.3,25.8));G(()=>{x.globalAlpha=a*h;human(230,1440,1.5)});
    const s=back(P(u,26.4,26.8));if(s>0)G(()=>{x.translate(270,1120);x.scale(s,s);straw(0,0,1.5,-.25);lbl('बस तिनका!',0,-150,420,110,62)});
    const hh=eo(P(u,26.6,27.0));if(hh>0){x.globalAlpha=a*hh;T('हा हा हा!',720,780,84,CRM,{st:12})}});
  // H. ego = mistake, Hari becomes Ram 27.6 – 34.65
  a=ph(u,27.6,34.7,.3,.3);
  if(a>0)G(()=>{x.globalAlpha=a;const m=P(u,30.3,30.9),rr=eo(P(u,31.7,32.6));
    G(()=>{x.globalAlpha=a*(1-.75*rr);ravana(L(540,780,rr),1060,L(1.0,.8,rr),ALL,{pose:'stand',rods:1})});
    const b=back(P(u,27.9,28.3));if(b>0)G(()=>{x.globalAlpha=a*(1-m);x.translate(540,300);x.scale(b,b);T('यही घमंड बना',0,-60,84,CRM,{st:12});T('सबसे बड़ी भूल',0,60,110,'#FFE9A8',{st:14})});
    const t=back(P(u,30.4,30.8));if(t>0)G(()=>{x.translate(540,280);x.scale(t,t);lbl('श्री हरि बने मनुष्य',0,0,820,130,80)});
    if(rr>0)G(()=>{x.globalAlpha=a*rr;ram(330,1050,1.05,rr)});
    const r2=back(P(u,32.9,33.3));if(r2>0)G(()=>{x.translate(330,1640);x.scale(r2,r2);box(0,0,440,130,'rgba(36,82,160,.95)',CRM,6,65);T('श्री राम',0,6,86,CRM)})});
  // I. CTA 34.65 – end
  a=ph(u,34.7,60,.3,.1);
  if(a>0)G(()=>{x.globalAlpha=a;ram(540,1100,1.1,.8+.2*Math.sin(u*3));
    const c1=back(P(u,34.75,35.15)),c2=back(P(u,36.3,36.7));
    G(()=>{x.translate(310,300);x.scale(c1,c1);lbl('सेव करें',0,0,380,110,58)});
    G(()=>{x.translate(770,300);x.scale(c2,c2);lbl('शेयर करें',0,0,380,110,58)});
    const j=back(P(u,37.2,37.7));if(j>0)G(()=>{x.translate(540,520);x.scale(j,j);T('जय श्री राम!',0,0,124,'#FFE9A8',{st:16})});
    x.globalAlpha=a*.95;T('वाल्मीकि रामायण • उत्तरकांड 10 • बालकांड 15–16',540,1690,34,CRM,{f:'Mukta',w:500})});
  x.restore();frame(u)}

window.setT=t=>draw(t-D);
window.ready=Promise.all(['120px Rozha','700 50px Mukta','500 30px Mukta'].map(f=>document.fonts.load(f,'रावण वरदान'))).then(()=>{draw(0);return true});
