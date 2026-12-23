// Vintage screen-print travel postcard style: "Kashi Vishwanath: the city where death becomes moksha" (made 23 Dec 2026)
// Flat inks (teal, saffron, vermilion, maroon, cream), paper grain, postcard frames and stamps.
const C=document.getElementById('c'),x=C.getContext('2d');
const D=0.3;                                    // voice starts 0.3 s in; u = voice clock
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(u,a,b)=>cl((u-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const back=p=>p<=0?0:p>=1?1:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
const rnd=s=>{const v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G=f=>{x.save();f();x.restore()};
const ph=(u,a,b,fi=.4,fo=.4)=>Math.min(P(u,a-fi/2,a+fi/2),1-P(u,b-fo/2,b+fo/2));
const INK='#1B1B22', CRM='#F3E6C8', CRM2='#E8D6AE', TEAL='#1F5F5B', DTEAL='#123A3B', SAF='#EE9B3B', VER='#D1495B', MAR='#6B2737', GOLD='#E8B64C', SKY1='#F7C873', SKY2='#EF8A5A', SKY3='#B4475C', NIGHT='#141A33';

function T(s,cx,cy,size,fill,o={}){x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`;x.textAlign=o.al||'center';x.textBaseline='middle';
  if(o.max){const m=x.measureText(s).width;if(m>o.max){size*=o.max/m;x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`}}
  if(o.sh){x.fillStyle=o.sh;x.fillText(s,cx+(o.sd||6),cy+(o.sd||6))}
  if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||INK;x.strokeText(s,cx,cy)}
  x.fillStyle=fill;x.fillText(s,cx,cy)}
function rr(cx,cy,w,h,r,fill,st,lw=4){x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function circ(cx,cy,r,fill,st,lw=4){x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function vgrad(y0,y1,stops){const g=x.createLinearGradient(0,y0,0,y1);stops.forEach((c,i)=>g.addColorStop(i/(stops.length-1),c));return g}

// ---------- paper grain (made once)
const grain=document.createElement('canvas');grain.width=540;grain.height=960;
{const g=grain.getContext('2d'),im=g.createImageData(540,960);for(let i=0;i<im.data.length;i+=4){const v=Math.random()*255;im.data[i]=im.data[i+1]=im.data[i+2]=v;im.data[i+3]=255}g.putImageData(im,0,0)}
function paper(a=.07){G(()=>{x.globalAlpha=a;x.globalCompositeOperation='overlay';x.drawImage(grain,0,0,1080,1920)})}

// ---------- temple shikhara (Nagara curvilinear spire)
function shikhara(cx,base,w,h,fill,st=INK,lw=4,gold=0){
  const sp=()=>{x.beginPath();x.moveTo(cx-w/2,base);x.bezierCurveTo(cx-w/2,base-h*.55,cx-w*.22,base-h*.92,cx,base-h);
    x.bezierCurveTo(cx+w*.22,base-h*.92,cx+w/2,base-h*.55,cx+w/2,base);x.closePath()};
  sp();x.fillStyle=fill;x.fill();
  if(gold>0)G(()=>{sp();x.clip();x.fillStyle=vgrad(base-h,base,['#FFF1B8',GOLD,'#B9832A']);x.fillRect(cx-w,base-h*gold,w*2,h*gold)});
  G(()=>{sp();x.clip();x.strokeStyle='rgba(27,27,34,.35)';x.lineWidth=lw*.6;for(let k=1;k<7;k++){const y=base-h*k/7;x.beginPath();x.moveTo(cx-w,y);x.lineTo(cx+w,y);x.stroke()}
    x.beginPath();x.moveTo(cx,base);x.lineTo(cx,base-h);x.stroke()});
  if(st){sp();x.strokeStyle=st;x.lineWidth=lw;x.stroke()}
  // amalaka, kalash, flag
  x.fillStyle=gold>0.98?GOLD:fill;x.beginPath();x.ellipse(cx,base-h-w*.06,w*.16,w*.07,0,0,7);x.fill();if(st){x.strokeStyle=st;x.lineWidth=lw*.8;x.stroke()}
  x.beginPath();x.moveTo(cx-w*.06,base-h-w*.12);x.quadraticCurveTo(cx,base-h-w*.34,cx+w*.06,base-h-w*.12);x.fillStyle=GOLD;x.fill();
  x.strokeStyle=st||fill;x.lineWidth=lw*.6;x.beginPath();x.moveTo(cx,base-h-w*.3);x.lineTo(cx,base-h-w*.62);x.stroke();
  x.fillStyle=SAF;x.beginPath();x.moveTo(cx,base-h-w*.62);x.lineTo(cx+w*.28,base-h-w*.54);x.lineTo(cx,base-h-w*.46);x.fill()}
function chhatri(cx,base,w,fill){x.fillStyle=fill;x.fillRect(cx-w/2,base-w*.5,w*.12,w*.5);x.fillRect(cx+w/2-w*.12,base-w*.5,w*.12,w*.5);
  x.fillRect(cx-w*.6,base-w*.58,w*1.2,w*.1);x.beginPath();x.arc(cx,base-w*.58,w*.48,Math.PI,0);x.fill();x.fillRect(cx-w*.03,base-w*1.2,w*.06,w*.2)}
// ghats skyline across the frame. mode: colour set
const BLD=[[0,150,260],[130,120,330],[235,90,240],[310,140,380],[440,0,0],[640,120,350],[745,110,280],[840,150,400],[975,140,300]];
function city(base,s,col,win,goldAmt=1,glow=0){G(()=>{x.translate(540,base);x.scale(s,s);x.translate(-540,0);
  x.fillStyle=col;
  for(const [bx,bw,bh] of BLD){if(!bw)continue;x.fillRect(bx,-bh,bw,bh);
    // arched windows
    x.fillStyle=win;for(let r=0;r<3;r++)for(let c=0;c<Math.floor(bw/40);c++){const wx=bx+20+c*40,wy=-bh+40+r*70;if(wy>-60)continue;x.beginPath();x.moveTo(wx,wy+30);x.lineTo(wx,wy+8);x.arc(wx+8,wy+8,8,Math.PI,0);x.lineTo(wx+16,wy+30);x.fill()}
    x.fillStyle=col;chhatri(bx+bw/2,-bh,Math.min(70,bw*.5),col)}
  shikhara(330,-380,90,170,col,null);shikhara(770,-400,80,150,col,null);
  // main golden spire of Vishwanath
  if(glow>0)G(()=>{const g=x.createRadialGradient(540,-520,10,540,-520,330);g.addColorStop(0,`rgba(255,225,140,${.75*glow})`);g.addColorStop(1,'rgba(255,225,140,0)');x.fillStyle=g;x.fillRect(200,-900,680,800)});
  x.fillStyle=col;x.fillRect(440,-260,200,260);shikhara(540,-260,190,330,col,null,4,goldAmt);shikhara(470,-250,70,120,col,null,4,goldAmt);shikhara(610,-250,70,120,col,null,4,goldAmt);
  // ghat steps
  for(let k=0;k<6;k++){x.fillStyle=k%2?col:win;x.globalAlpha=k%2?1:.35;x.fillRect(-40,k*22,1160,22)}x.globalAlpha=1})}
function boat(cx,cy,s,col,can){G(()=>{x.translate(cx,cy);x.scale(s,s);x.fillStyle=col;x.beginPath();x.moveTo(-120,-10);x.quadraticCurveTo(0,40,130,-14);x.lineTo(110,8);x.quadraticCurveTo(0,30,-100,8);x.closePath();x.fill();
  x.fillStyle=can;x.fillRect(-50,-60,90,50);x.beginPath();x.moveTo(-62,-58);x.lineTo(52,-58);x.lineTo(-5,-92);x.fill()})}
function diya(cx,cy,s,t,seed=0){G(()=>{x.translate(cx,cy);x.scale(s,s);
  const g=x.createRadialGradient(0,-30,2,0,-30,90);g.addColorStop(0,'rgba(255,210,120,.55)');g.addColorStop(1,'rgba(255,210,120,0)');x.fillStyle=g;x.fillRect(-90,-120,180,180);
  x.fillStyle=MAR;x.beginPath();x.moveTo(-40,0);x.quadraticCurveTo(0,34,40,0);x.closePath();x.fill();x.fillStyle=SAF;x.fillRect(-40,-4,80,6);
  const f=1+.12*Math.sin(t*17+seed)+.06*Math.sin(t*29+seed*2);
  x.fillStyle='#FFD36B';x.beginPath();x.moveTo(0,-6);x.bezierCurveTo(16,-20,10*f,-44*f,0,-62*f);x.bezierCurveTo(-10*f,-44*f,-16,-20,0,-6);x.fill();
  x.fillStyle='#FFF4D2';x.beginPath();x.moveTo(0,-8);x.bezierCurveTo(7,-18,4,-30*f,0,-38*f);x.bezierCurveTo(-4,-30*f,-7,-18,0,-8);x.fill()})}
function trishul(cx,cy,s,col){G(()=>{x.translate(cx,cy);x.scale(s,s);x.fillStyle=col;x.strokeStyle=col;x.lineCap='round';
  x.fillRect(-12,-40,24,900);
  x.beginPath();x.moveTo(0,-260);x.lineTo(24,-150);x.lineTo(14,-40);x.lineTo(-14,-40);x.lineTo(-24,-150);x.closePath();x.fill();
  x.lineWidth=26;x.beginPath();x.moveTo(-150,-210);x.quadraticCurveTo(-150,-20,0,-20);x.quadraticCurveTo(150,-20,150,-210);x.stroke();
  for(const sx of [-1,1]){x.beginPath();x.moveTo(sx*150,-260);x.lineTo(sx*168,-200);x.lineTo(sx*132,-200);x.closePath();x.fill()}
  rr(0,40,90,40,8,col);x.fillStyle=SAF;x.fillRect(-45,70,90,14);
  // damru
  G(()=>{x.translate(0,150);x.fillStyle=MAR;x.beginPath();x.moveTo(-50,-46);x.lineTo(50,-46);x.lineTo(-50,46);x.lineTo(50,46);x.closePath();x.fill()})})}
function stamp(cx,cy,w,h,rot,fill,draw){G(()=>{x.translate(cx,cy);x.rotate(rot);
  x.fillStyle='rgba(0,0,0,.25)';x.fillRect(-w/2+8,-h/2+10,w,h);
  x.fillStyle=CRM;x.beginPath();x.rect(-w/2,-h/2,w,h);x.fill();
  // perforations
  x.fillStyle='rgba(0,0,0,0)';x.globalCompositeOperation='destination-out';
  x.globalCompositeOperation='source-over';x.fillStyle=CRM2;
  for(let i=-w/2;i<=w/2;i+=18){circ(i,-h/2,6,'#00000000');}
  x.fillStyle=fill;x.fillRect(-w/2+16,-h/2+16,w-32,h-32);draw();
  x.strokeStyle=INK;x.lineWidth=3;x.strokeRect(-w/2+16,-h/2+16,w-32,h-32);
  // scallop edge
  x.fillStyle=CRM;for(let i=-w/2;i<=w/2;i+=20){circ(i,-h/2,7,null);}
})}
function postmark(cx,cy,s,a,txt){G(()=>{x.translate(cx,cy);x.rotate(-.18);x.globalAlpha*=a;x.strokeStyle='rgba(27,27,34,.75)';x.lineWidth=5;
  circ(0,0,92*s,null,'rgba(27,27,34,.75)',5);circ(0,0,70*s,null,'rgba(27,27,34,.75)',3);T(txt,0,-2,34*s,'rgba(27,27,34,.8)',{f:'Mukta',w:700});
  T('२४·१२',0,34*s,24*s,'rgba(27,27,34,.8)',{f:'Mukta',w:700});
  for(let k=0;k<4;k++){x.beginPath();for(let i=0;i<=40;i++){const px=110*s+i*9,py=-36*s+k*24*s+Math.sin(i*.7)*7;i?x.lineTo(px,py):x.moveTo(px,py)}x.stroke()}})}
function waves(base,amp,col,t,sp,ph0,len=120){x.fillStyle=col;x.beginPath();x.moveTo(-20,1940);x.lineTo(-20,base);
  for(let px=-20;px<=1100;px+=10){x.lineTo(px,base+Math.sin(px/len*Math.PI*2+t*sp+ph0)*amp)}x.lineTo(1100,1940);x.closePath();x.fill()}

// ---------- captions (voice clock)
const CAP=[[0,2.05,'दुनिया का इकलौता शहर',''],[2.1,4.45,'जहाँ मृत्यु भी मोक्ष बन जाती है','मोक्ष'],[4.5,5.85,'ये है काशी','काशी'],
[5.9,7.65,'गंगा के पश्चिमी तट पर',''],[7.69,9.0,'बाबा विश्वनाथ','विश्वनाथ'],[9.05,11.1,'12 ज्योतिर्लिंगों में से एक','12'],
[11.17,12.3,'पुराण कहते हैं','पुराण'],[12.36,14.7,'प्रलय में जब सब कुछ डूब जाता है','प्रलय'],[14.75,16.45,'तब भी महादेव काशी को','महादेव'],
[16.46,18.7,'अपने त्रिशूल पर उठाए रखते हैं','त्रिशूल'],[18.72,19.78,'और मान्यता है',''],[19.8,21.7,'जो काशी में देह त्यागता है',''],
[21.74,23.35,'उसके कान में स्वयं',''],[23.37,25.1,'शिव तारक मंत्र देते हैं','तारक मंत्र'],[25.15,27.4,'आज का मंदिर 1780 में','1780'],
[27.41,29.55,'रानी अहिल्याबाई होल्कर ने बनवाया','अहिल्याबाई होल्कर'],[29.58,31.3,'और महाराजा रणजीत सिंह ने','रणजीत सिंह'],
[31.36,33.6,'लगभग 1 टन सोना चढ़ाया','1 टन सोना'],[33.61,35.75,'ज्योतिर्लिंग यात्रा का दूसरा पड़ाव','दूसरा'],[35.76,36.55,'फ़ॉलो करें','फ़ॉलो'],[36.57,40,'हर हर महादेव!','']];
function captions(u){for(const [a,b,s,hl] of CAP){if(b<4.6)continue;const al=Math.min(P(u,a-.06,a+.08),1-P(u,b-.02,b+.1));if(al<=0)continue;
  G(()=>{x.globalAlpha=al;const y=1640,pop=1+.06*(1-eo(P(u,a,a+.18)));x.translate(540,y);x.scale(pop,pop);
    x.font='700 66px Mukta';let W=x.measureText(s).width;let sz=66;if(W>900){sz=66*900/W;x.font=`700 ${sz}px Mukta`;W=900}
    rr(0,0,W+80,sz*1.7,22,'rgba(18,58,59,.88)');x.strokeStyle=GOLD;x.lineWidth=3;x.beginPath();x.roundRect(-(W+80)/2+8,-sz*.85+8,W+64,sz*1.7-16,16);x.stroke();
    // highlight split
    x.textBaseline='middle';x.textAlign='left';let px=-W/2;const i=hl?s.indexOf(hl):-1;
    const parts=i<0?[[s,CRM]]:[[s.slice(0,i),CRM],[hl,'#FFC75A'],[s.slice(i+hl.length),CRM]];
    for(const [p,c] of parts){if(!p)continue;x.fillStyle=c;x.fillText(p,px,4);px+=x.measureText(p).width}})}}

// ---------- scenes
function sNight(u,t){ // hook: night ghats, single diya
  x.fillStyle=vgrad(0,1920,['#0B1026',NIGHT,'#2A2347','#3B2A4A']);x.fillRect(0,0,1080,1920);
  for(let i=0;i<90;i++){const sx=rnd(i)*1080,sy=rnd(i+40)*1100,tw=.4+.6*Math.abs(Math.sin(t*1.3+i));circ(sx,sy,1.5+rnd(i+9)*2.5,`rgba(255,240,210,${.6*tw})`)}
  // crescent moon
  G(()=>{x.translate(800,360);circ(0,0,90,'#F6E7C0');circ(34,-22,84,'#141A33')});
  city(1430,1,'#0E1224','#F7C873',0,0);
  x.fillStyle='#0E1224';x.fillRect(0,1560,1080,400);
  // river shimmer
  for(let k=0;k<14;k++){const yy=1580+k*24;x.fillStyle=`rgba(247,200,115,${.12+.08*Math.sin(t*2+k)})`;x.fillRect(540-40-k*14+Math.sin(t+k)*10,yy,80+k*28,4)}
  const s=L(1.5,2.1,eo(P(u,-0.3,1.5)));diya(540,1500,s,t,1);
  const a1=1,a2=back(P(u,2.0,2.5));
  G(()=>{x.translate(540,520);x.scale(a1,a1);T('दुनिया का इकलौता शहर',0,0,92,CRM,{f:'Mukta',w:700,max:900})});
  G(()=>{x.translate(540,700);x.scale(a2,a2);T('जहाँ मृत्यु भी',0,0,118,CRM,{sh:'rgba(0,0,0,.5)'});T('मोक्ष है',0,150,190,GOLD,{sh:MAR,sd:9})});
}
function sunsetScene(t,zoom,glow){ // the postcard picture (drawn into current transform 1080x1920 area)
  x.fillStyle=vgrad(0,1300,[SKY3,SKY2,SKY1]);x.fillRect(0,0,1080,1300);
  // sun with print bands
  G(()=>{x.beginPath();x.arc(540,930,230,0,7);x.fillStyle='#FCE3A2';x.fill();x.clip();x.fillStyle=SKY1;for(let k=0;k<6;k++)x.fillRect(0,1010+k*36,1080,10+k*3)});
  // birds
  x.strokeStyle=MAR;x.lineWidth=5;for(let i=0;i<5;i++){const bx=180+i*120+Math.sin(t+i)*20+t*14,by=420+rnd(i)*160;x.beginPath();x.moveTo(bx-22,by);x.quadraticCurveTo(bx-10,by-14,bx,by);x.quadraticCurveTo(bx+10,by-14,bx+22,by);x.stroke()}
  city(1260,1,TEAL,SKY1,1,glow);
  x.fillStyle=DTEAL;x.fillRect(0,1392,1080,600);
  waves(1395,8,'#1A4C4C',t,1.4,0,160);
  for(let k=0;k<10;k++){x.fillStyle='rgba(247,200,115,.35)';x.fillRect(540-30-k*22+Math.sin(t*1.5+k)*12,1420+k*28,60+k*44,5)}
  boat(240+t*12,1520,1.1,MAR,SAF);boat(900-t*9,1610,.8,'#3A1D2A',VER);
  for(let i=0;i<6;i++)diya(120+i*170+Math.sin(t*.6+i)*14,1700+(i%2)*60,.55,t,i);
}
function sPostcard(u,t){
  x.fillStyle=MAR;x.fillRect(0,0,1080,1920);
  G(()=>{x.globalAlpha=.18;for(let i=0;i<40;i++){x.strokeStyle=GOLD;x.lineWidth=2;circ(540,960,60+i*40,null,GOLD,2)}});
  const inn=eo(P(u,4.4,5.1)),rot=L(-.12,-.02,inn),sc=L(.6,1,inn)*L(1,1.04,P(u,5,11));
  G(()=>{x.translate(540,900);x.rotate(rot);x.scale(sc,sc);
    x.fillStyle='rgba(0,0,0,.35)';x.fillRect(-470+16,-760+22,940,1520);
    x.fillStyle=CRM;x.fillRect(-470,-760,940,1520);
    // picture window
    G(()=>{x.beginPath();x.rect(-430,-560,860,1280);x.clip();x.translate(-430,-560);const zs=L(1,1.12,eio(P(u,7.6,9.2)));x.translate(430,640);x.scale(.8*zs,.8*zs);x.translate(-540,-1000);sunsetScene(t,1,P(u,7.7,8.4))});
    x.strokeStyle=INK;x.lineWidth=5;x.strokeRect(-430,-560,860,1280);
    // header lettering
    const hp=back(P(u,5.0,5.5));G(()=>{x.translate(-60,-660);x.scale(hp,hp);T('काशी',0,0,150,VER,{sh:INK,sd:7})});
    stamp(330,-650,170,200,.06,TEAL,()=>{trishul(0,-6,.17,GOLD);T('2/12',0,62,30,CRM,{f:'Mukta',w:700})});
    postmark(170,-600,.9,P(u,5.4,5.8),'काशी');
  });
  // chip: western bank
  const c1=ph(u,5.9,11.3,.3,.3);
  if(c1>0)G(()=>{x.globalAlpha=c1;const b=back(P(u,5.9,6.3));x.translate(300,1270);x.scale(b,b);rr(0,0,420,92,46,CRM,INK,4);T('गंगा का पश्चिमी तट',0,4,44,TEAL,{f:'Mukta',w:700})});
  const c2=ph(u,9.05,11.3,.3,.3);
  if(c2>0)G(()=>{x.globalAlpha=c2;const b=back(P(u,9.05,9.5));x.translate(540,1440);x.scale(b,b);rr(0,0,760,96,48,TEAL,GOLD,4);
    for(let i=0;i<12;i++){const on=i==1;circ(-330+i*60,0,on?18:12,on?GOLD:'rgba(243,230,200,.45)');if(on)circ(-330+i*60,0,26,null,GOLD,3)}});
}
function sPralaya(u,t){
  const dk=P(u,11.3,13.5);
  x.fillStyle=vgrad(0,1500,[L(0,1,1)?'#241B3A':'#241B3A','#3B2A4A',dk<1?'#6B3550':'#5A2E48']);x.fillRect(0,0,1080,1920);
  // storm clouds (print bands)
  for(let k=0;k<5;k++){x.fillStyle=`rgba(20,16,34,${.35+k*.1})`;const yy=180+k*120;x.beginPath();for(let i=0;i<9;i++)x.arc(-80+i*150+((t*20*(k%2?1:-1))%150),yy,90+rnd(k*9+i)*40,0,7);x.fill()}
  // lightning flash
  const fl=Math.max(0,1-Math.abs(u-13.0)*6)+Math.max(0,1-Math.abs(u-14.1)*7);
  if(fl>0)G(()=>{x.fillStyle=`rgba(255,240,210,${.35*fl})`;x.fillRect(0,0,1080,1920);x.strokeStyle=`rgba(255,240,200,${fl})`;x.lineWidth=7;x.beginPath();x.moveTo(760,120);x.lineTo(700,330);x.lineTo(760,330);x.lineTo(660,620);x.stroke()});
  // the lift
  const lift=eio(P(u,15.0,17.8));
  // drowned land
  city(1500,1,'#2B2440','#6B3550',0,0);
  const wl=L(1700,1150,eio(P(u,11.6,14.6)));
  // trishul with Kashi on top
  const ty=L(2300,1030,lift);
  G(()=>{trishul(540,ty,1.5,'#E8B64C');
    // platform on prongs
    const py=ty-1.5*262;G(()=>{x.translate(540,py);
      const g=x.createRadialGradient(0,-120,10,0,-120,420);g.addColorStop(0,`rgba(255,220,140,${.6*lift})`);g.addColorStop(1,'rgba(255,220,140,0)');x.fillStyle=g;x.fillRect(-500,-560,1000,700);
      x.fillStyle=CRM;x.beginPath();x.ellipse(0,0,290,40,0,0,7);x.fill();x.strokeStyle=INK;x.lineWidth=4;x.stroke();
      G(()=>{x.translate(0,-10);x.scale(.5,.5);x.translate(-540,0);G(()=>{x.translate(540,0);x.scale(1,1);x.translate(-540,0)});
        x.save();x.beginPath();x.rect(80,-900,920,900);x.clip();city(0,1,TEAL,SKY1,1,1);x.restore()})})});
  waves(wl,22,'#1F3F57',t,2.2,0,220);waves(wl+50,18,'#173248',t,-1.8,1.5,180);waves(wl+110,16,'#10263A',t,2.6,3,140);
  // foam lines
  x.strokeStyle='rgba(243,230,200,.5)';x.lineWidth=4;for(let k=0;k<3;k++){x.beginPath();for(let px=-20;px<=1100;px+=12){const yy=wl+k*50+Math.sin(px/((220-k*40)/(Math.PI*2))+t*(k%2?-1.8:2.2)+k*1.5)*(22-k*3)-6;px<0?x.moveTo(px,yy):x.lineTo(px,yy)}x.stroke()}
  const a1=back(P(u,12.3,12.8)),a2=back(P(u,16.9,17.4));
  if(u<16.8)G(()=>{x.globalAlpha=1-P(u,16.5,16.8);x.translate(540,360);x.scale(a1,a1);T('प्रलय',0,0,170,CRM,{sh:'#10263A',sd:8})});
  G(()=>{x.translate(540,300);x.scale(a2,a2);T('त्रिशूल पर काशी',0,-110,112,GOLD,{sh:INK,sd:7,max:960})});
  const sp=ph(u,11.3,18.9,.3,.3);G(()=>{x.globalAlpha=sp;rr(540,1480+0*sp,420,70,35,'rgba(243,230,200,.92)',INK,3);T('पुराणों के अनुसार',540,1484,38,MAR,{f:'Mukta',w:700})});
}
function sTarak(u,t){
  x.fillStyle=vgrad(0,1920,['#0C1A1E',DTEAL,'#0C1A1E']);x.fillRect(0,0,1080,1920);
  // radiating print rays
  const r=eo(P(u,21.6,23.6));
  G(()=>{x.translate(540,700);x.rotate(t*.05);for(let i=0;i<24;i++){x.rotate(Math.PI/12);x.fillStyle=`rgba(232,182,76,${.10+.10*r})`;x.beginPath();x.moveTo(0,0);x.lineTo(-30,-900);x.lineTo(30,-900);x.fill()}});
  // concentric rings
  for(let k=0;k<5;k++){const rr2=120+k*80+((t*40)%80);circ(540,700,rr2,null,`rgba(243,230,200,${(.35-k*.06)*r})`,3)}
  // third eye + crescent symbol
  G(()=>{const s=L(.4,1,back(P(u,19.0,19.6)));x.translate(540,700);x.scale(s,s);
    circ(0,0,150,MAR,GOLD,6);
    // crescent
    G(()=>{x.translate(0,-70);circ(0,0,46,CRM);circ(16,-12,42,MAR)});
    // tripundra
    for(let k=0;k<3;k++)rr(0,10+k*26,170,12,6,CRM);
    // eye
    x.fillStyle=VER;x.beginPath();x.ellipse(0,36,16,26,0,0,7);x.fill()});
  // ghat with pyre flames at bottom
  x.fillStyle='#08110F';for(let k=0;k<7;k++)x.fillRect(0,1320+k*40,1080,40-k*2);
  x.fillStyle='#08110F';x.fillRect(0,1590,1080,400);
  for(let i=0;i<3;i++){const fx=230+i*310,fh=1+.15*Math.sin(t*9+i*2);G(()=>{x.translate(fx,1330);
    const g=x.createRadialGradient(0,-60,10,0,-60,260);g.addColorStop(0,'rgba(238,155,59,.45)');g.addColorStop(1,'rgba(238,155,59,0)');x.fillStyle=g;x.fillRect(-260,-320,520,400);
    for(const [c,sc] of [[VER,1],[SAF,.72],['#FFD36B',.45]]){x.fillStyle=c;x.beginPath();x.moveTo(-70*sc,0);x.bezierCurveTo(-80*sc,-90*sc*fh,-20*sc,-120*sc,-10*sc,-210*sc*fh);x.bezierCurveTo(10*sc,-140*sc,40*sc,-150*sc*fh,30*sc,-230*sc*fh);x.bezierCurveTo(80*sc,-120*sc,80*sc,-60*sc,70*sc,0);x.fill()}
    x.fillStyle='#3A1D2A';x.fillRect(-90,0,180,22)})}
  // smoke spirals
  x.strokeStyle='rgba(243,230,200,.12)';x.lineWidth=10;for(let i=0;i<3;i++){x.beginPath();for(let k=0;k<40;k++){const yy=1100-k*14,xx=230+i*310+Math.sin(k*.35+t*1.5+i)*30;k?x.lineTo(xx,yy):x.moveTo(xx,yy)}x.stroke()}
  const a1=back(P(u,18.8,19.3)),a2=back(P(u,23.85,24.4));
  G(()=>{x.translate(540,250);x.scale(a1,a1);T('मान्यता',0,0,64,'rgba(243,230,200,.85)',{f:'Mukta',w:700})});
  G(()=>{x.translate(540,1090);x.scale(a2,a2);T('॥ तारक मंत्र ॥',0,0,120,GOLD,{sh:'#000',sd:7})});
}
function sHistory(u,t){
  x.fillStyle=CRM;x.fillRect(0,0,1080,1920);
  // postcard back: divider + address lines
  x.strokeStyle='rgba(107,39,55,.35)';x.lineWidth=3;for(let k=0;k<6;k++){x.beginPath();x.moveTo(600,1120+k*70);x.lineTo(1010,1120+k*70);x.stroke()}
  T('पोस्ट कार्ड',540,110,52,MAR,{f:'Mukta',w:700});x.fillStyle=MAR;x.fillRect(340,150,400,4);
  // temple line drawing, gilds from 31.36
  const gilt=eio(P(u,31.4,33.4)),dr=eo(P(u,25.1,26.2));
  G(()=>{x.translate(320,1450);const s=L(.85,1,dr);x.scale(s,s);x.globalAlpha=dr;
    // halo
    if(gilt>0){const g=x.createRadialGradient(0,-560,20,0,-560,420);g.addColorStop(0,`rgba(232,182,76,${.5*gilt})`);g.addColorStop(1,'rgba(232,182,76,0)');x.fillStyle=g;x.fillRect(-450,-1000,900,900)}
    x.fillStyle=TEAL;x.fillRect(-200,-300,400,300);x.strokeStyle=INK;x.lineWidth=5;x.strokeRect(-200,-300,400,300);
    x.fillStyle=DTEAL;x.beginPath();x.moveTo(-50,0);x.lineTo(-50,-150);x.arc(0,-150,50,Math.PI,0);x.lineTo(50,0);x.fill();
    shikhara(-140,-300,110,200,TEAL,INK,5,gilt);shikhara(140,-300,110,200,TEAL,INK,5,gilt);shikhara(0,-300,230,440,TEAL,INK,5,gilt);
    for(let k=0;k<4;k++){x.fillStyle=k%2?TEAL:SAF;x.fillRect(-260,k*26,520,26)}
    // sparkle when gilded
    if(gilt>.3)for(let i=0;i<8;i++){const sx=Math.sin(i*2.3)*150,sy=-420-rnd(i)*300,ss=(.5+.5*Math.sin(t*6+i))*gilt*16;x.fillStyle='#FFF4D2';x.beginPath();x.moveTo(sx,sy-ss);x.lineTo(sx+ss*.3,sy);x.lineTo(sx,sy+ss);x.lineTo(sx-ss*.3,sy);x.fill()}});
  // two stamps / cards
  const s1=back(P(u,25.3,25.8)),s2=back(P(u,29.6,30.1));
  G(()=>{x.translate(790,520);x.scale(s1,s1);x.rotate(.04);
    x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-230+10,-210+12,460,420);x.fillStyle=TEAL;x.fillRect(-230,-210,460,420);x.strokeStyle=CRM;x.lineWidth=6;x.strokeRect(-212,-192,424,384);
    T('1780',0,-110,120,GOLD,{f:'Rozha'});T('रानी अहिल्याबाई',0,10,52,CRM,{f:'Mukta',w:700,max:400});T('होल्कर',0,75,52,CRM,{f:'Mukta',w:700});T('मंदिर बनवाया',0,150,40,'#F7C873',{f:'Mukta',w:500})});
  G(()=>{x.translate(790,1010);x.scale(s2,s2);x.rotate(-.05);
    x.fillStyle='rgba(0,0,0,.2)';x.fillRect(-230+10,-210+12,460,420);x.fillStyle=MAR;x.fillRect(-230,-210,460,420);x.strokeStyle=GOLD;x.lineWidth=6;x.strokeRect(-212,-192,424,384);
    T('1835',0,-110,120,GOLD,{f:'Rozha'});T('महाराजा',0,10,52,CRM,{f:'Mukta',w:700});T('रणजीत सिंह',0,75,52,CRM,{f:'Mukta',w:700,max:400});
    const gp=P(u,31.9,32.5);x.globalAlpha=gp;T('≈ 1 टन सोना',0,150,46,'#FFC75A',{f:'Mukta',w:700})});
  postmark(250,330,1,P(u,25.5,26),'वाराणसी');
}
function sYatra(u,t){
  x.fillStyle=vgrad(0,1920,[NIGHT,'#1E2550',DTEAL]);x.fillRect(0,0,1080,1920);
  for(let i=0;i<70;i++){circ(rnd(i+3)*1080,rnd(i+77)*1920,1.5+rnd(i)*2,`rgba(255,240,210,${.25+.35*Math.abs(Math.sin(t+i))})`)}
  // dotted path with 3 stops
  const pts=[[300,1260],[700,880],[380,520]],pr=eo(P(u,33.7,35.0));
  x.setLineDash([4,26]);x.lineCap='round';x.strokeStyle='rgba(243,230,200,.8)';x.lineWidth=12;x.beginPath();x.moveTo(pts[0][0],pts[0][1]);x.quadraticCurveTo(220,1000,pts[1][0],pts[1][1]);x.quadraticCurveTo(900,640,pts[2][0],pts[2][1]);x.stroke();x.setLineDash([]);
  const lab=[['केदारनाथ','1',TEAL],['काशी','2',SAF],['?','3','rgba(243,230,200,.25)']];
  pts.forEach((p,i)=>{const b=back(P(u,33.7+i*.45,34.1+i*.45));G(()=>{x.translate(p[0],p[1]);x.scale(b,b);
    if(i==1){const pu=1+.08*Math.sin(t*5);circ(0,0,120*pu,'rgba(238,155,59,.25)')}
    circ(0,0,80,lab[i][2],CRM,6);T(lab[i][1],0,6,70,i==2?CRM:INK,{f:'Rozha'});
    T(lab[i][0],i==1?-112:112,0,i==2?90:64,CRM,{f:'Mukta',w:700,al:i==1?'right':'left'});if(i==0)T('✓',0,-110,60,'#9BE29B',{f:'Mukta',w:700})})});
  const fb=back(P(u,35.75,36.15));G(()=>{x.translate(540,1450);x.scale(fb,fb);const tap=1-.06*Math.max(0,Math.sin((u-36)*10))*(u>36&&u<36.4?1:0);x.scale(tap,tap);
    rr(0,0,460,120,60,VER,CRM,5);T('फ़ॉलो करें',0,6,62,CRM,{f:'Mukta',w:700})});
  const hb=back(P(u,36.55,37.1));G(()=>{x.translate(540,230);x.scale(hb,hb);T('हर हर महादेव',0,0,124,GOLD,{sh:MAR,sd:8,max:980})});
  T('ज्योतिर्लिंग यात्रा',540,400,58,'rgba(243,230,200,.9)',{f:'Mukta',w:700});
}
const SC=[[sNight,-9,4.5],[sPostcard,4.5,11.2],[sPralaya,11.2,18.8],[sTarak,18.8,25.15],[sHistory,25.15,33.6],[sYatra,33.6,99]];
function draw(u){const t=u+D;x.globalAlpha=1;x.fillStyle='#000';x.fillRect(0,0,1080,1920);
  for(const [f,a,b] of SC){const al=Math.min(P(u,a-.18,a+.18),1-P(u,b-.18,b+.18));if(al<=0)continue;G(()=>{x.globalAlpha=al;f(u,t)})}
  captions(u);paper(.09);
  // thin vignette frame
  G(()=>{const g=x.createRadialGradient(540,960,600,540,960,1200);g.addColorStop(0,'rgba(0,0,0,0)');g.addColorStop(1,'rgba(0,0,0,.35)');x.fillStyle=g;x.fillRect(0,0,1080,1920)})}
window.setT=t=>draw(t-D);
window.ready=Promise.all(['120px Rozha','700 50px Mukta','500 30px Mukta'].map(f=>document.fonts.load(f,'काशी विश्वनाथ'))).then(()=>{draw(0);return true});
