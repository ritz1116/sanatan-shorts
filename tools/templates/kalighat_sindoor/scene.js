// Kalighat pat (Bengal bazaar painting) style: "Why is Hanuman ji covered in sindoor?" (made 25 Dec 2026)
// Warm white paper, bold tapered black brush outlines, flat washes of vermilion, indigo, ochre and leaf green,
// big almond eyes, no background except a few arches; indigo torn-paper strips for text.
const C=document.getElementById('c'),x=C.getContext('2d');
const D=0.5;                                   // voice starts 0.5 s in; u = tightened-voice clock
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(u,a,b)=>cl((u-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const back=p=>p<=0?0:p>=1?1:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
const rnd=s=>{const v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G=f=>{x.save();f();x.restore()};
const ph=(u,a,b,fi=.35,fo=.35)=>Math.min(P(u,a-fi/2,a+fi/2),1-P(u,b-fo/2,b+fo/2));
const K='#14100E', PAP='#FBF5E6', VER='#E2401C', SIN='#F2611D', IND='#24307A', OCH='#E9B12E', GRN='#3E8A4B', SKIN='#F3CDA4', TAN='#B98A5A', BLUE='#4F79C2', CRM='#FFF8E6', PINK='#E77FA0';
const lerpC=(a,b,p)=>{const h=s=>[1,3,5].map(i=>parseInt(s.slice(i,i+2),16));const A=h(a),B=h(b);return `rgb(${A.map((v,i)=>Math.round(L(v,B[i],p))).join(',')})`};

function T(s,cx,cy,size,fill,o={}){x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`;x.textAlign=o.al||'center';x.textBaseline='middle';
  if(o.max){const m=x.measureText(s).width;if(m>o.max){size*=o.max/m;x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`}}
  if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||PAP;x.strokeText(s,cx,cy)}
  x.fillStyle=fill;x.fillText(s,cx,cy)}
function circ(cx,cy,r,fill,st=K,lw=6){x.beginPath();x.arc(cx,cy,r,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function ell(cx,cy,rx,ry,fill,st=K,lw=6,rot=0){x.beginPath();x.ellipse(cx,cy,rx,ry,rot,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function ln(pts,w=6,c=K){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';x.stroke()}
function box(cx,cy,w,h,fill,st=K,lw=5,r=14){x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
// blob from smooth closed curve through points
function blob(pts,fill,lw=7){x.beginPath();const n=pts.length/2;for(let i=0;i<n;i++){const a=[pts[(2*i)%pts.length],pts[(2*i+1)%pts.length]],b=[pts[(2*i+2)%pts.length],pts[(2*i+3)%pts.length]];const m=[(a[0]+b[0])/2,(a[1]+b[1])/2];i?x.quadraticCurveTo(a[0],a[1],m[0],m[1]):x.moveTo(m[0],m[1])}
  const a=[pts[0],pts[1]],b=[pts[2],pts[3]];x.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2);x.closePath();if(fill){x.fillStyle=fill;x.fill()}x.strokeStyle=K;x.lineWidth=lw;x.lineJoin='round';x.stroke()}
// Kalighat almond eye
function eye(cx,cy,w,dir=1){x.beginPath();x.moveTo(cx-w,cy);x.quadraticCurveTo(cx,cy-w*.95,cx+w,cy-w*.05*dir);x.quadraticCurveTo(cx,cy+w*.7,cx-w,cy);x.fillStyle='#FFFFFF';x.fill();x.lineWidth=4;x.strokeStyle=K;x.stroke();
  circ(cx+w*.12*dir,cy-w*.12,w*.34,K,null);circ(cx+w*.02*dir,cy-w*.26,w*.1,'#FFFFFF',null);x.beginPath();x.moveTo(cx-w*1.0,cy-w*1.05);x.quadraticCurveTo(cx,cy-w*1.6,cx+w*1.0,cy-w*1.15);x.lineWidth=4;x.strokeStyle=K;x.stroke()}
// ---------- strips and paper
function paper(){x.fillStyle=PAP;x.fillRect(0,0,1080,1920);for(let i=0;i<18;i++){const g=x.createRadialGradient(rnd(i)*1080,rnd(i+5)*1920,0,rnd(i)*1080,rnd(i+5)*1920,160+rnd(i+9)*220);g.addColorStop(0,'rgba(214,180,120,.13)');g.addColorStop(1,'rgba(214,180,120,0)');x.fillStyle=g;x.fillRect(0,0,1080,1920)}
  const v=x.createRadialGradient(540,960,650,540,960,1250);v.addColorStop(0,'rgba(0,0,0,0)');v.addColorStop(1,'rgba(90,60,20,.28)');x.fillStyle=v;x.fillRect(0,0,1080,1920);
  x.strokeStyle=K;x.lineWidth=4;x.strokeRect(36,36,1008,1848);x.lineWidth=1.5;x.strokeRect(50,50,980,1820)}
function strip(s,cx,cy,w,h,size,bg=IND,col=CRM,rot=-.02){G(()=>{x.translate(cx,cy);x.rotate(rot);x.beginPath();x.moveTo(-w/2,-h/2);
  for(let i=0;i<=20;i++)x.lineTo(-w/2+w*i/20,-h/2+(rnd(i+w)-.5)*10);for(let i=20;i>=0;i--)x.lineTo(-w/2+w*i/20,h/2+(rnd(i+h)-.5)*10);x.closePath();
  x.fillStyle=bg;x.shadowColor='rgba(40,20,0,.25)';x.shadowBlur=14;x.shadowOffsetY=6;x.fill();x.shadowColor='transparent';T(s,0,4,size,col,{max:w-60})})}
function bubble(s,cx,cy,w,h,size,tx,ty,o={}){G(()=>{if(o.think){for(let i=0;i<3;i++){const p=(i+1)/4;circ(L(tx,cx,p*.6),L(ty,cy+h/2,p*.6),8+i*6,CRM,K,4)}}
  else{x.beginPath();x.moveTo(cx-30,cy+h/2-4);x.lineTo(tx,ty);x.lineTo(cx+30,cy+h/2-4);x.fillStyle=CRM;x.fill();x.lineWidth=5;x.strokeStyle=K;x.stroke()}
  box(cx,cy,w,h,CRM,K,5,h/2.4);if(!o.think){x.beginPath();x.moveTo(cx-26,cy+h/2-3);x.lineTo(cx+26,cy+h/2-3);x.lineWidth=8;x.strokeStyle=CRM;x.stroke()}
  if(Array.isArray(s)){s.forEach((t,i)=>T(t,cx,cy+(i-(s.length-1)/2)*size*1.15+4,size,o.col||K,{max:w-60}))}else T(s,cx,cy+4,size,o.col||K,{max:w-60})})}

// ---------- figures
// Hanuman; c = sindoor amount 0..1, sweep = fill rises from feet (hook)
function hanuman(cx,cy,s,u,o={}){G(()=>{x.translate(cx,cy);x.scale(o.flip?-s:s,s);const c=o.c||0;const body=lerpC(TAN,SIN,c);
  // tail
  x.beginPath();x.moveTo(60,140);x.bezierCurveTo(220,160,240,-40,170,-120);x.bezierCurveTo(140,-160,190,-210,220,-180);x.lineWidth=26;x.strokeStyle=K;x.lineCap='round';x.stroke();x.lineWidth=16;x.strokeStyle=body;x.stroke();
  // legs, dhoti
  blob([-70,170,-90,330,-40,340,-20,200, 20,200,40,340,90,330,70,170],body,7);
  blob([-80,120,80,120,96,230,0,250,-96,230],OCH,7);ln([-60,160,60,160],4,VER);
  // torso
  blob([-90,-40,-110,40,-80,140,80,140,110,40,90,-40,0,-60],body,7);
  ln([-40,-30,0,0,40,-30],4,'rgba(20,16,14,.6)');for(let i=0;i<5;i++)circ(-48+i*24,-34+Math.abs(i-2)*6,7,'#FFE07A',K,3); // necklace
  // arms
  if(o.namaste){blob([-90,-30,-60,60,-6,30,-10,0],body,6);blob([90,-30,60,60,6,30,10,0],body,6);blob([-12,-20,12,-20,10,40,-10,40],body,5)}
  else if(o.hug){blob([-90,-30,-170,30,-150,60,-80,20],body,6);blob([90,-30,170,30,150,60,80,20],body,6)}
  else{blob([-90,-30,-130,70,-100,120,-70,40],body,6);blob([90,-30,130,70,100,120,70,40],body,6)}
  // head
  G(()=>{x.translate(0,-120+(o.tilt||0));ell(0,0,76,72,body,K,7);ell(0,30,52,40,'#F7E3C0',K,6);ell(-82,0,18,26,body,K,6);ell(82,0,18,26,body,K,6);
    eye(-28,-14,20,1);eye(28,-14,20,-1);x.beginPath();x.moveTo(-26,40);x.quadraticCurveTo(0,o.smile?66:52,26,40);x.lineWidth=5;x.strokeStyle=K;x.stroke();
    circ(-10,24,4,K,null);circ(10,24,4,K,null);
    // crown
    x.beginPath();x.moveTo(-64,-46);x.lineTo(-58,-110);x.lineTo(-30,-84);x.lineTo(0,-130);x.lineTo(30,-84);x.lineTo(58,-110);x.lineTo(64,-46);x.closePath();x.fillStyle=OCH;x.fill();x.lineWidth=6;x.strokeStyle=K;x.stroke();
    for(let i=0;i<5;i++)circ(-40+i*20,-60,5,VER,null);ln([0,-44,0,-30],5,VER); // tilak
  })})}
function sita(cx,cy,s,u,o={}){G(()=>{x.translate(cx,cy);x.scale(s,s);
  // seated saree
  blob([-150,120,-120,0,-60,-60,60,-60,120,0,150,120,0,150],VER,7);ln([-140,118,0,146,140,118],10,GRN);
  blob([-60,-60,-80,-200,0,-230,80,-200,60,-60],VER,7);ln([-70,-190,40,-70],12,GRN); // aanchal
  // arm raised to maang
  const ar=o.arm||0;blob([60,-170,L(110,60,ar),L(-80,-260,ar),L(140,-80,ar),L(30,-300,ar)],SKIN,6);
  // head
  G(()=>{x.translate(0,-290);ell(0,0,58,66,SKIN,K,6);
    x.beginPath();x.ellipse(0,-20,62,56,0,3.3,6.1);x.fillStyle=K;x.fill(); // hair
    ell(-62,40,26,90,K,null,0);ell(0,-70,30,22,K,null,0);
    eye(-22,4,16,1);eye(22,4,16,-1);circ(0,-24,6,VER,null); // bindi
    if(o.smile)x.beginPath(),x.arc(0,34,14,.3,2.8),x.lineWidth=4,x.strokeStyle=K,x.stroke();else ln([-10,38,10,38],4);
    ln([-6,16,-2,26],3);circ(52,20,8,OCH,K,2);
    const m=o.maang||0;if(m>0)ln([0,-66,0,L(-66,-36,m)],8,'#D2001A'); // sindoor in parting
    for(let i=0;i<7;i++)circ(-40+i*13,-60-Math.sin(i/6*3.14)*14,4,'#FFE07A',null)})})}
function ram(cx,cy,s,o={}){G(()=>{x.translate(cx,cy);x.scale(o.flip?-s:s,s);
  blob([-70,150,-80,330,-30,340,-10,200, 10,200,30,340,80,330,70,150],BLUE,7);blob([-80,100,80,100,96,230,0,250,-96,230],OCH,7);
  blob([-80,-40,-100,40,-70,120,70,120,100,40,80,-40,0,-56],BLUE,7);ln([-60,-30,60,110],10,'#FFE07A');
  if(o.hug){blob([80,-30,190,20,170,50,70,30],BLUE,6);blob([-80,-30,-130,60,-100,90,-70,30],BLUE,6)}else{blob([-80,-30,-120,70,-90,110,-60,30],BLUE,6);blob([80,-30,120,70,90,110,60,30],BLUE,6)}
  G(()=>{x.translate(0,-110);ell(0,0,56,62,BLUE,K,7);eye(-20,0,16,1);eye(20,0,16,-1);x.beginPath();x.arc(0,30,12,.3,2.8);x.lineWidth=4;x.strokeStyle=K;x.stroke();ln([-6,14,-2,22],3);
    x.beginPath();x.moveTo(-50,-36);x.lineTo(-40,-120);x.lineTo(0,-150);x.lineTo(40,-120);x.lineTo(50,-36);x.closePath();x.fillStyle=OCH;x.fill();x.lineWidth=6;x.strokeStyle=K;x.stroke();
    for(let i=0;i<4;i++)circ(-30+i*20,-56,5,GRN,null);ln([0,-24,0,-6],5,VER)})})}
function courtier(cx,cy,s,u,i){G(()=>{x.translate(cx,cy+Math.abs(Math.sin(u*12+i))*-8);x.scale(s,s);blob([-60,0,-70,140,70,140,60,0,0,-16],i%2?GRN:IND,6);
  ell(0,-50,40,44,SKIN,K,5);ell(0,-86,40,18,i%2?OCH:'#FFFFFF',K,4);ln([-16,-56,-6,-60],4);ln([6,-60,16,-56],4);x.beginPath();x.ellipse(0,-30,14,10,0,0,3.14);x.fillStyle=K;x.fill()})}
function mirror(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);ln([0,60,0,200],10,K);ell(0,0,70,90,OCH,K,6);ell(0,0,54,72,'#CFE3EA',K,4);ln([-24,-30,10,-60],5,'#FFFFFF')})}
function dibbi(cx,cy,s,c=1){G(()=>{x.translate(cx,cy);x.scale(s,s);ell(0,20,60,24,OCH,K,5);x.beginPath();x.rect(-60,-10,120,30);x.fillStyle=OCH;x.fill();ln([-60,-10,-60,20],5);ln([60,-10,60,20],5);ell(0,-10,60,24,'#C4161C',K,5);for(let i=0;i<8;i++)circ(-34+rnd(i)*68,-12+rnd(i+3)*10,3,'#FF5A3C',null)})}
function bowl(cx,cy,s,u,mix){G(()=>{x.translate(cx,cy);x.scale(s,s);x.beginPath();x.arc(0,0,140,0,3.14);x.closePath();x.fillStyle='#9A9AA2';x.fill();x.lineWidth=7;x.strokeStyle=K;x.stroke();
  ell(0,0,140,34,lerpC('#E8C24A',SIN,mix),K,6);for(let i=0;i<6;i++){const a=u*4+i;ln([Math.cos(a)*90,Math.sin(a)*20,Math.cos(a+.6)*90,Math.sin(a+.6)*20],4,'rgba(255,240,200,.6)')}
  ln([60,-10,160,-160],12,'#8A5A2B')})}
function diya(cx,cy,s,u){G(()=>{x.translate(cx,cy);x.scale(s,s);const f=1+.12*Math.sin(u*14);
  const g=x.createRadialGradient(0,-60,4,0,-60,150);g.addColorStop(0,'rgba(255,220,120,.6)');g.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=g;x.fillRect(-160,-220,320,320);
  x.beginPath();x.moveTo(-70,0);x.quadraticCurveTo(0,60,70,0);x.quadraticCurveTo(0,-14,-70,0);x.fillStyle='#B5643A';x.fill();x.lineWidth=5;x.strokeStyle=K;x.stroke();
  x.beginPath();x.moveTo(0,-8);x.quadraticCurveTo(-18,-40*f,0,-80*f);x.quadraticCurveTo(18,-40*f,0,-8);x.fillStyle=OCH;x.fill();x.lineWidth=3;x.stroke()})}
function arches(){for(let i=0;i<3;i++){const ax=220+i*320;G(()=>{x.beginPath();x.moveTo(ax-130,1500);x.lineTo(ax-130,700);x.quadraticCurveTo(ax-130,560,ax,520);x.quadraticCurveTo(ax+130,560,ax+130,700);x.lineTo(ax+130,1500);
  x.lineWidth=7;x.strokeStyle=K;x.stroke();x.lineWidth=16;x.strokeStyle='rgba(226,64,28,.35)';x.stroke()})}
  ln([60,1500,1020,1500],7);for(let i=0;i<12;i++)ln([80+i*80,1500,120+i*80,1540],4,'rgba(20,16,14,.4)')}
function sparks(cx,cy,u,k,r=260){if(k<=0)return;for(let i=0;i<16;i++){const a=i/16*6.283+u,d=r*(.6+.4*Math.sin(u*3+i));G(()=>{x.globalAlpha*=k;x.translate(cx+Math.cos(a)*d,cy+Math.sin(a)*d);x.rotate(u*2+i);ln([-12,0,12,0],5,i%2?OCH:SIN);ln([0,-12,0,12],5,i%2?OCH:SIN)})}}

// ---------- scenes
function draw(u){paper();
  // A+B. hook 0 – 4.13: Hanuman turns sindoori; "a lovely folk tale"
  let a=ph(u,-1,4.13,.01,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const c=eio(P(u,.5,2.3));const g=x.createRadialGradient(540,1100,40,540,1100,520);g.addColorStop(0,`rgba(242,97,29,${.25*c})`);g.addColorStop(1,'rgba(242,97,29,0)');x.fillStyle=g;x.fillRect(0,500,1080,1300);
    hanuman(540,1120,1.65,u,{c,namaste:1,smile:c>.9});sparks(540,1000,u,P(u,2.0,2.4)*(1-P(u,3.6,4.1)),420);
    const t=back(P(u,-.6,-.2));G(()=>{x.translate(540,250);x.scale(t,t);T('हनुमान जी का पूरा शरीर',0,-56,78,K,{});T('सिंदूरी क्यों?',0,60,132,VER,{st:14})});
    const s=back(P(u,2.7,3.1));if(s>0)G(()=>{x.translate(540,1700);x.scale(s,s);strip('एक प्यारी लोक कथा',0,0,700,120,70)})});
  // C. 4.13 – 9.57: Ayodhya, Sita applies sindoor, Hanuman watches
  a=ph(u,4.13,15.63,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;arches();
    const lb=back(P(u,4.2,4.6));G(()=>{x.translate(540,250);x.scale(lb,lb);strip('लंका विजय के बाद • अयोध्या',0,0,860,120,66)});
    const arm=eio(P(u,8.0,8.5))*(1-eio(P(u,9.6,10.2))),mg=P(u,8.45,9.1);
    mirror(820,1080,1.1);sita(620,1300,1.15,u,{arm,maang:mg,smile:u>11.6});
    if(arm>0)dibbi(470,1440,.8);
    const hp=eo(P(u,5.9,6.6));hanuman(L(-120,230,hp),1180,1.0,u,{tilt:-8*Math.sin(u*2)});
    if(mg>0&&u<11.4)G(()=>{const z=back(P(u,8.5,8.9));x.translate(860,640);x.scale(z,z);circ(0,0,150,CRM,K,6);x.save();x.beginPath();x.arc(0,0,146,0,7);x.clip();
      x.beginPath();x.ellipse(0,40,200,160,0,3.3,6.1);x.fillStyle=K;x.fill();ln([0,-120,0,L(-120,60,mg)],22,'#D2001A');x.restore();T('माँग में सिंदूर',0,190,50,VER,{f:'Mukta',w:700})});
    const q=back(P(u,10.0,10.4));if(q>0&&u<11.6)G(()=>{x.translate(0,0);x.globalAlpha=a*Math.min(1,q);bubble('माता, ये क्यों?',330,820,480,120,64,250,1000)});
    const ans=back(P(u,12.7,13.2));if(ans>0)G(()=>{x.globalAlpha=a*Math.min(1,ans);bubble(['इससे प्रभु श्री राम की','आयु लंबी होती है'],600,700,760,200,56,640,960,{col:VER})});
    const rr=eo(P(u,13.9,14.5));if(rr>0)G(()=>{x.globalAlpha=a*rr;const g=x.createRadialGradient(170,520,10,170,520,150);g.addColorStop(0,'rgba(255,220,120,.8)');g.addColorStop(1,'rgba(255,220,120,0)');x.fillStyle=g;x.fillRect(0,350,350,350);ram(170,560,.45,{})})});
  // F. 15.63 – 20.15: Hanuman thinks
  a=ph(u,15.63,20.15,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;hanuman(540,1250,1.6,u,{tilt:6*Math.sin(u*3)});
    const b1=back(P(u,16.9,17.3));if(b1>0&&u<19.0)G(()=>{x.globalAlpha=a*Math.min(1,b1);bubble('',540,560,760,300,60,560,900,{think:1});dibbi(380,560,1.0);T('एक चुटकी',640,520,64,K,{});T('= इतना…',640,600,64,VER,{})});
    const b2=back(P(u,19.0,19.4));if(b2>0)G(()=>{x.globalAlpha=a*Math.min(1,b2);bubble('',540,560,760,300,60,560,900,{think:1});T('पूरे शरीर पर',540,520,72,K,{});T('लगाऊँ तो?!',540,610,80,VER,{})});
    strip('हनुमान जी ने सोचा…',540,1720,640,110,60,VER,CRM,.02)});
  // G. 20.15 – 23.31: oil + sindoor, whole body
  a=ph(u,20.15,23.31,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const c=eio(P(u,21.9,23.0));
    hanuman(540,1180,1.45,u,{c,smile:c>.6,namaste:c>.6});sparks(540,1060,u,P(u,22.6,23.0),380);
    const bw=1-eo(P(u,21.8,22.3));if(bw>0)G(()=>{x.globalAlpha=a*bw;bowl(540,1640,1.0,u,eio(P(u,20.5,21.6)))});
    const t1=back(P(u,20.4,20.8));if(t1>0&&u<22)G(()=>{x.translate(540,280);x.scale(t1,t1);strip('तेल + सिंदूर',0,0,560,120,76)});
    const t2=back(P(u,22.0,22.4));if(t2>0)G(()=>{x.translate(540,280);x.scale(t2,t2);T('पूरे शरीर पर!',0,0,124,VER,{st:14})})});
  // H. 23.31 – 27.12: court laughs, Ram embraces
  a=ph(u,23.31,27.12,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;arches();const hg=eio(P(u,25.3,26.3));
    for(let i=0;i<4;i++)courtier(i<2?120+i*130:830+(i-2)*130,1420,.9,u*P(u,23.6,24.0)*(1-hg),i);
    const hh=back(P(u,24.0,24.4))*(1-hg);if(hh>0)G(()=>{x.globalAlpha=a*Math.min(1,hh);T('हा हा!',200,1150,80,K,{});T('हा हा!',890,1150,80,K,{})});
    hanuman(L(540,470,hg),1180,1.2,u,{c:1,namaste:hg<.5,hug:hg>=.5,smile:hg>.5});
    if(hg>0)G(()=>{x.globalAlpha=a*Math.min(1,hg*2);ram(L(900,640,hg),1160,1.2,{flip:1,hug:hg>.5});
      const g=x.createRadialGradient(560,1000,20,560,1000,480);g.addColorStop(0,`rgba(255,230,150,${.35*hg})`);g.addColorStop(1,'rgba(255,230,150,0)');x.fillStyle=g;x.fillRect(0,400,1080,1200)});
    const t=back(P(u,23.4,23.8));G(()=>{x.translate(540,280);x.scale(t,t);strip(hg>.3?'श्री राम ने गले लगा लिया':'दरबार में सब हँस पड़े',0,0,880,120,70,hg>.3?VER:IND)})});
  // I. 27.12 – 32.79: belief
  a=ph(u,27.12,32.79,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const g=x.createRadialGradient(540,1050,20,540,1050,600);g.addColorStop(0,'rgba(242,97,29,.22)');g.addColorStop(1,'rgba(242,97,29,0)');x.fillStyle=g;x.fillRect(0,400,1080,1300);
    hanuman(540,1080,1.3,u,{c:1,namaste:1,smile:1});diya(250,1650,1.2,u);diya(830,1650,1.2,u+1);dibbi(540,1640,1.2);
    const m=back(P(u,27.2,27.6));G(()=>{x.translate(540,250);x.scale(m,m);strip('मान्यता',0,0,440,120,80,VER)});
    const r1=back(P(u,28.3,28.7));if(r1>0)G(()=>{x.translate(540,430);x.scale(r1,r1);T('श्रद्धा से सिंदूर',0,0,84,K,{st:10})});
    const r2=back(P(u,31.4,31.8));if(r2>0)G(()=>{x.translate(540,550);x.scale(r2,r2);T('= प्रभु राम की कृपा',0,0,84,VER,{st:10})})});
  // J. 32.79 – 35.99: honest source note
  a=ph(u,32.79,35.99,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;hanuman(540,1300,1.05,u,{c:1,namaste:1,smile:1});
    const n=back(P(u,32.9,33.3));G(()=>{x.translate(540,560);x.scale(n,n);x.rotate(-.015);box(0,0,860,420,CRM,K,6,20);box(0,0,830,390,null,VER,3,16);
      T('यह कथा',0,-130,64,K,{});
      const a1=eo(P(u,33.4,33.8));x.globalAlpha=a*a1;T('वाल्मीकि रामायण में नहीं',0,-20,64,IND,{});
      const a2=eo(P(u,34.8,35.2));x.globalAlpha=a*a2;T('लोक परंपरा में है',0,110,80,VER,{})})});
  // K. CTA 35.99 – end
  a=ph(u,35.99,60,.35,.1);
  if(a>0)G(()=>{x.globalAlpha=a;hanuman(540,1200,1.35,u,{c:1,namaste:1,smile:1});sparks(540,1060,u,1,420);
    const c1=back(P(u,36.0,36.4)),c2=back(P(u,36.75,37.15)),j=back(P(u,37.5,37.9));
    G(()=>{x.translate(300,260);x.scale(c1,c1);strip('शेयर करें',0,0,400,110,62,IND)});
    G(()=>{x.translate(780,260);x.scale(c2,c2);strip('फॉलो करें',0,0,400,110,62,IND)});
    if(j>0)G(()=>{x.translate(540,460);x.scale(j,j);T('जय बजरंगबली!',0,0,120,VER,{st:14})});
    x.globalAlpha=a*.85;T('लोक कथा • उत्तर भारत की परंपरा',540,1720,36,K,{f:'Mukta',w:500})});
}

window.setT=t=>draw(t-D);
window.ready=Promise.all(['120px Rozha','700 50px Mukta','500 30px Mukta'].map(f=>document.fonts.load(f,'हनुमान सिंदूर'))).then(()=>{draw(0);return true});
