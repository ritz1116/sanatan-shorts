// Warli-style line art on a moonlit teal night: Dattatreya Jayanti (made 22 Dec 2026)
const C=document.getElementById('c'),x=C.getContext('2d');
const D=0.4;                                   // voice starts 0.4 s into the video; u = voice clock
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(u,a,b)=>cl((u-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const back=p=>p<=0?0:p>=1?1:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
const rnd=s=>{const v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G=f=>{x.save();f();x.restore()};
const W='#F5EBD6', SAF='#F08A3C', GOLD='#F7CF72', TEAL='#0B3A40';
const ph=(u,a,b,fi=.4,fo=.4)=>Math.min(P(u,a-fi/2,a+fi/2),1-P(u,b-fo/2,b+fo/2));

function T(s,cx,cy,size,fill,o={}){x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`;x.textAlign=o.al||'center';x.textBaseline='middle';
  if(o.max){const m=x.measureText(s).width;if(m>o.max){size*=o.max/m;x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`}}
  if(o.glow){x.shadowColor=o.glow;x.shadowBlur=30}
  if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||'rgba(4,24,28,.85)';x.strokeText(s,cx,cy)}
  x.fillStyle=fill;x.fillText(s,cx,cy);x.shadowBlur=0}
function line(pts,w=4,c=W){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';x.stroke()}
function tri(a,b,c,d,e,f,col=W){x.beginPath();x.moveTo(a,b);x.lineTo(c,d);x.lineTo(e,f);x.closePath();x.fillStyle=col;x.fill()}
function circ(cx,cy,r,fill,st,lw=4){x.beginPath();x.arc(cx,cy,r,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function pill(cx,cy,w,h,fill,st){const r=h/2;x.beginPath();x.moveTo(cx-w/2+r,cy-h/2);x.arcTo(cx+w/2,cy-h/2,cx+w/2,cy+h/2,r);x.arcTo(cx+w/2,cy+h/2,cx-w/2,cy+h/2,r);x.arcTo(cx-w/2,cy+h/2,cx-w/2,cy-h/2,r);x.arcTo(cx-w/2,cy-h/2,cx+w/2,cy-h/2,r);x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=3;x.stroke()}}

// ---------- Warli figures
function human(cx,cy,s,ph,c=W){const sw=Math.sin(ph)*6*s;
  circ(cx,cy-40*s,8*s,c);tri(cx-13*s,cy-30*s,cx+13*s,cy-30*s,cx,cy-8*s,c);tri(cx,cy-8*s,cx-13*s,cy+14*s,cx+13*s,cy+14*s,c);
  line([cx-7*s,cy+14*s,cx-12*s+sw,cy+38*s],3*s,c);line([cx+7*s,cy+14*s,cx+12*s-sw,cy+38*s],3*s,c);
  line([cx-12*s,cy-28*s,cx-30*s,cy-12*s-sw],3*s,c);line([cx+12*s,cy-28*s,cx+30*s,cy-12*s+sw],3*s,c)}
function cow(cx,cy,s,ph,c=W){G(()=>{x.translate(cx,cy);x.scale(s,s);const k=Math.sin(ph)*8;
  tri(-80,-34,-80,22,0,-6,c);tri(80,-34,80,22,0,-6,c);x.fillRect(-80,-34,160,12);
  line([-70,20,-76+k,74],5,c);line([-52,20,-48-k,74],5,c);line([56,20,50+k,74],5,c);line([74,20,80-k,74],5,c);
  line([78,-30,104,-46],8,c);tri(94,-58,132,-58,122,-22,c);tri(92,-56,80,-50,94,-48,c);tri(134,-56,146,-50,132,-48,c);
  x.beginPath();x.moveTo(100,-58);x.quadraticCurveTo(84,-66,90,-84);x.moveTo(126,-58);x.quadraticCurveTo(142,-66,136,-84);x.lineWidth=5;x.strokeStyle=c;x.stroke();
  x.beginPath();x.moveTo(-80,-28);x.quadraticCurveTo(-116,-10,-104,40);x.lineWidth=4;x.stroke()})}
function dog(cx,cy,s,ph,c=W){G(()=>{x.translate(cx,cy);x.scale(s,s);const k=Math.sin(ph)*5;
  tri(-40,-18,-40,12,0,-3,c);tri(40,-18,40,12,0,-3,c);x.fillRect(-40,-18,80,7);
  line([-34,10,-38+k,40],4,c);line([-22,10,-18-k,40],4,c);line([26,10,22+k,40],4,c);line([36,10,40-k,40],4,c);
  line([40,-16,56,-34],5,c);tri(48,-40,76,-34,56,-22,c);tri(50,-40,56,-58,60,-38,c);
  x.beginPath();x.moveTo(-40,-14);x.quadraticCurveTo(-66,-40,-50,-52);x.lineWidth=4;x.strokeStyle=c;x.stroke()})}
// ---------- icons (white line)
function icon(k,cx,cy,s,c=W){G(()=>{x.translate(cx,cy);x.scale(s,s);x.strokeStyle=c;x.fillStyle=c;x.lineWidth=4;x.lineCap='round';x.lineJoin='round';
  if(k=='pigeon'){x.beginPath();x.ellipse(0,6,30,18,-.2,0,7);x.fill();circ(26,-14,11,c);tri(35,-16,48,-12,35,-9,c);tri(-24,8,-52,-4,-46,20,c);
    x.beginPath();x.moveTo(-14,0);x.quadraticCurveTo(4,-30,22,-6);x.strokeStyle=TEAL;x.lineWidth=4;x.stroke();circ(28,-16,2.5,TEAL)}
  if(k=='fish'){x.beginPath();x.ellipse(-4,0,34,17,0,0,7);x.fill();tri(26,0,50,-18,50,18,c);circ(-22,-4,3.5,TEAL);
    x.beginPath();x.arc(-10,0,12,-1.2,1.2);x.strokeStyle=TEAL;x.lineWidth=3;x.stroke()}
  if(k=='spider'){circ(0,6,14,c);circ(0,-12,9,c);for(const sd of[-1,1])for(let i=0;i<4;i++){const a=-.6+i*.45;
    line([0,0,sd*24*Math.cos(a)*1.2,-18+i*14,sd*44,-4+i*14],3.5,c)}line([0,-21,0,-50],2,c)}
  if(k=='bee'){x.beginPath();x.ellipse(0,4,28,18,0,0,7);x.fill();for(const dx of[-8,6])line([dx,-12,dx,20],5,TEAL);circ(30,2,9,c);
    x.beginPath();x.ellipse(-6,-22,16,10,-.5,0,7);x.ellipse(10,-24,14,9,.4,0,7);x.lineWidth=3.5;x.strokeStyle=c;x.stroke();line([-28,4,-40,4],3,c)}
  if(k=='earth'){circ(0,0,36,null,c,4);tri(-30,16,-6,-18,14,16,c);tri(0,16,18,-6,32,16,c);line([-36,16,36,16],4,c)}
  if(k=='kamandalu'){x.beginPath();x.moveTo(-26,-2);x.quadraticCurveTo(-30,34,0,34);x.quadraticCurveTo(30,34,26,-2);x.closePath();x.fill();line([-14,-2,-10,-22,10,-22,14,-2],4,c);line([24,6,44,-14],5,c);
    x.beginPath();x.arc(0,-26,16,Math.PI,0);x.stroke()}
  if(k=='mala'){for(let i=0;i<14;i++){const a=i/14*7-1.57;circ(Math.cos(a)*28,Math.sin(a)*28-4,5,c)}circ(0,30,7,c);line([0,36,0,48],4,c)}
  if(k=='shankh'){x.beginPath();x.moveTo(-30,10);x.quadraticCurveTo(-26,-30,10,-34);x.quadraticCurveTo(40,-20,30,10);x.quadraticCurveTo(4,30,-30,10);x.fill();
    x.beginPath();x.moveTo(-14,4);x.quadraticCurveTo(-6,-20,16,-16);x.strokeStyle=TEAL;x.lineWidth=3;x.stroke();tri(30,8,44,18,26,22,c)}
  if(k=='chakra'){circ(0,0,32,null,c,5);circ(0,0,8,c);for(let i=0;i<8;i++){const a=i/8*6.283;line([Math.cos(a)*10,Math.sin(a)*10,Math.cos(a)*30,Math.sin(a)*30],3,c)}
    for(let i=0;i<12;i++){const a=i/12*6.283;tri(Math.cos(a-.15)*34,Math.sin(a-.15)*34,Math.cos(a+.15)*34,Math.sin(a+.15)*34,Math.cos(a)*44,Math.sin(a)*44,c)}}
  if(k=='trishul'){line([0,44,0,-30],5,c);line([-24,-38,-24,-14,24,-14,24,-38],5,c);tri(-6,-30,6,-30,0,-48,c);tri(-30,-36,-18,-36,-24,-50,c);tri(18,-36,30,-36,24,-50,c)}
  if(k=='damaru'){tri(-24,-30,24,-30,0,0,c);tri(-24,30,24,30,0,0,c);line([-10,0,-34,10],3,c);circ(-36,11,4,c);line([10,0,34,-10],3,c);circ(36,-11,4,c)}
})}

// ---------- background
const STARS=[...Array(90)].map((_,i)=>[rnd(i)*1080,rnd(i+50)*1500,rnd(i+99)*2+.6,rnd(i+7)*6]);
function bg(u){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,'#05222A');g.addColorStop(.45,'#0B3D44');g.addColorStop(1,'#123B33');x.fillStyle=g;x.fillRect(0,0,1080,1920);
  for(const[sx,sy,r,p]of STARS){x.globalAlpha=.25+.35*Math.sin(u*1.3+p);circ(sx,sy,r,W)}x.globalAlpha=1;
  // Warli zigzag border top
  x.globalAlpha=.55;for(let i=0;i<28;i++){tri(i*40,96,i*40+20,74,i*40+40,96,'rgba(245,235,214,.5)')}line([0,104,1080,104],2,'rgba(245,235,214,.5)');x.globalAlpha=1}
function band(u){// ground with a ring of Warli tarpa dancers
  x.fillStyle='rgba(6,30,30,.55)';x.fillRect(0,1660,1080,260);line([0,1660,1080,1660],3,'rgba(245,235,214,.35)');
  for(let i=0;i<13;i++){const px=((i*90+u*28)%1170)-45,py=1760+Math.sin(u*3+i)*5;x.globalAlpha=.8;human(px,py,1.1,u*5+i);
    if(i<12)line([px+30,py-18,px+60,py-18],3,'rgba(245,235,214,.8)')}x.globalAlpha=1;
  for(let i=0;i<9;i++){const hx=60+i*120;tri(hx-24,1880,hx,1846,hx+24,1880,'rgba(245,235,214,.22)')}}
function moon(cx,cy,r,a=1){x.globalAlpha=a;const g=x.createRadialGradient(cx,cy,r*.6,cx,cy,r*3);g.addColorStop(0,'rgba(255,240,200,.35)');g.addColorStop(1,'rgba(255,240,200,0)');x.fillStyle=g;x.fillRect(cx-r*3,cy-r*3,r*6,r*6);
  const m=x.createRadialGradient(cx-r*.3,cy-r*.3,r*.1,cx,cy,r);m.addColorStop(0,'#FFF8E6');m.addColorStop(1,'#F1DDB0');circ(cx,cy,r,m);
  x.globalAlpha=a*.12;circ(cx+r*.3,cy-r*.2,r*.18,'#B89A60');circ(cx-r*.35,cy+r*.3,r*.12,'#B89A60');circ(cx+r*.1,cy+r*.45,r*.08,'#B89A60');x.globalAlpha=1}

// ---------- the 24 gurus (Bhagavata Purana 11.7.33-35)
const GURU=['पृथ्वी','वायु','आकाश','जल','अग्नि','चंद्रमा','सूर्य','कबूतर','अजगर','समुद्र','पतंगा','मधुमक्खी','हाथी','मधुहारी','हिरण','मछली','पिंगला','कुरर पक्षी','बालक','कुमारी','बाण-निर्माता','सर्प','मकड़ी','भृंगी'];
const HI={7:['pigeon',3.3],15:['fish',4.2],22:['spider',5.1]};
function grid(u,a){if(a<=0)return;G(()=>{x.globalAlpha=a;
  for(let i=0;i<24;i++){const c=i%4,r=Math.floor(i/4),cx=270+c*180,cy=600+r*166,p=back(P(u,.5+i*.06,.9+i*.06));if(p<=0)continue;
    const h=HI[i],hp=h?eo(P(u,h[1]-.1,h[1]+.3)):0,sc=p*(1+.22*hp);
    G(()=>{x.translate(cx,cy);x.scale(sc,sc);circ(0,0,74,hp>0?`rgba(240,138,60,${.25+.75*hp})`:'rgba(245,235,214,.08)','rgba(245,235,214,.75)',3);
      x.setLineDash([3,9]);circ(0,0,64,null,'rgba(245,235,214,.5)',3);x.setLineDash([]);
      if(h&&hp>0){x.globalAlpha=a*hp;icon(h[0],0,-14,.9);x.globalAlpha=a;T(GURU[i],0,42,32,W,{f:'Mukta',w:700,max:120})}
      else T(GURU[i],0,2,34,W,{f:'Mukta',w:700,max:118})})}})}

// ---------- scenes
function draw(u){bg(u);
  // A. hook 0 – 6.6
  let a=ph(u,-1,6.6,.01,.5);
  if(a>0){G(()=>{x.globalAlpha=a;const p=back(P(u,-.9,-.4));G(()=>{x.translate(540,300);x.scale(p,p);T('भगवान के',0,-70,84,W,{st:10});T('24 गुरु!',0,50,150,GOLD,{st:12,glow:'rgba(240,138,60,.6)'})});
    const sub=[['कबूतर',3.3],['मछली',4.2],['मकड़ी भी!',5.1]];let sx=150;
    sub.forEach(([s,t],i)=>{const q=eo(P(u,t-.1,t+.25));x.globalAlpha=a*q;T(s,[230,520,820][i],1640-30+20*(1-q),58,SAF,{f:'Mukta',w:700,st:8})})})}
  grid(u,a);
  // B. title 6.3 – 10.9
  a=ph(u,6.3,10.9,.5,.5);
  if(a>0){const mp=eo(P(u,6.2,7.6));moon(540,L(1350,800,mp),190,a);G(()=>{x.globalAlpha=a;
    const p=back(P(u,6.6,7.2));G(()=>{x.translate(540,330);x.scale(p,p);T('दत्तात्रेय',0,-40,150,GOLD,{st:12,glow:'rgba(255,220,150,.5)'});T('जयंती',0,110,120,W,{st:10})});
    const q=eo(P(u,7.4,7.9));x.globalAlpha=a*q;pill(540,560,700,76,'rgba(240,138,60,.92)');T('23 दिसंबर  •  मार्गशीर्ष पूर्णिमा',540,562,42,'#2A1206',{f:'Mukta',w:700});
    const r=eo(P(u,8.3,8.8));x.globalAlpha=a*r;pill(540,1120+30*(1-r),820,170,'rgba(5,34,40,.78)','rgba(245,235,214,.6)');
    T('अत्रि ऋषि  ✦  माता अनसूया',540,1090+30*(1-r),56,W,{f:'Mukta',w:700,max:760});T('के पुत्र',540,1160+30*(1-r),48,GOLD,{f:'Mukta',w:700})})}
  // C. trinity 10.8 – 14.5
  a=ph(u,10.8,14.5,.4,.45);
  if(a>0)G(()=>{x.globalAlpha=a;moon(540,820,130,.35*a);
    const D3=[['ब्रह्मा','#D9572B',W,10.9],['विष्णु','#2E6FB0',W,11.5],['महेश','#E2DCCD','#1D2B2E',12.2]],m=eio(P(u,13,13.8));
    D3.forEach(([n,c,tc,t],i)=>{const p=back(P(u,t-.1,t+.35));if(p<=0)return;const cx=L(270+i*270,540+(i-1)*70,m),cy=860;
      G(()=>{x.globalAlpha=a*(.92);x.translate(cx,cy);x.scale(p,p);circ(0,0,L(130,150,m),c,'rgba(245,235,214,.9)',5);x.globalAlpha=a*(1-m*.9);T(n,0,4,60,tc,{f:'Mukta',w:700})})});
    if(m>0){x.globalAlpha=a*m;circ(540,860,175,null,GOLD,6);x.setLineDash([4,12]);circ(540,860,205,null,'rgba(247,207,114,.7)',4);x.setLineDash([]);T('॥ दत्त ॥',540,866,90,W,{st:10})}
    const q=eo(P(u,13.1,13.6));x.globalAlpha=a*q;T('त्रिदेव — एक रूप में',540,1180,86,GOLD,{st:10});
    x.globalAlpha=a*eo(P(u,10.8,11.2));T('ब्रह्मा • विष्णु • महेश',540,380,72,W,{st:9})});
  // D. form 14.4 – 21.6
  a=ph(u,14.4,21.6,.4,.45);
  if(a>0)G(()=>{x.globalAlpha=a;T('दत्त भगवान का स्वरूप',540,270,80,GOLD,{st:10});
    const cy=600,f=eo(P(u,14.4,14.9));// three halos = three faces
    for(let i=-1;i<=1;i++){x.globalAlpha=a*f;circ(540+i*70,cy,82,'rgba(240,138,60,.18)','rgba(245,235,214,.9)',4)}
    x.globalAlpha=a*f;circ(540,cy,14,GOLD);
    const AT=['kamandalu','mala','shankh','chakra','trishul','damaru'];
    AT.forEach((k,i)=>{const p=back(P(u,15.3+i*.12,15.7+i*.12));if(p<=0)return;const ang=-Math.PI*.95+i*(Math.PI*.9/5)+(i>2?Math.PI*1.0-Math.PI*.9:0);
      const A=[-2.6,-2.1,-1.55,-1.05,-.5,.05][i]-0+0, R=225;const ax=540+Math.cos(A-0.0)*R*1.15,ay=cy+Math.sin(A)*R*.0+ (i<3?-0:0);
      const px=[220,300,400,680,780,860][i],py=[690,520,430,430,520,690][i];
      G(()=>{x.globalAlpha=a;x.translate(px,py);x.scale(p,p);circ(0,0,58,'rgba(5,34,40,.8)','rgba(247,207,114,.8)',3);icon(k,0,0,.85)})});
    const c1=eo(P(u,14.5,14.9)),c2=eo(P(u,15.3,15.7));
    x.globalAlpha=a*c1;pill(345,880,300,80,'rgba(240,138,60,.9)');T('3 मुख',345,883,48,'#2A1206',{f:'Mukta',w:700});
    x.globalAlpha=a*c2;pill(735,880,300,80,'rgba(240,138,60,.9)');T('6 भुजाएँ',735,883,48,'#2A1206',{f:'Mukta',w:700});
    const cw=eo(P(u,16.1,16.9));if(cw>0){x.globalAlpha=a*cw;cow(L(1250,560,cw),1120,1.15,u*6*(1-cw)+cw*0);T('गौ माता',300,1100,56,W,{f:'Mukta',w:700,st:7})}
    for(let i=0;i<4;i++){const p=back(P(u,18.2+i*.15,18.6+i*.15));if(p<=0)continue;G(()=>{x.globalAlpha=a;x.translate(240+i*200,1330);x.scale(p,p);dog(0,0,1.25,u*4+i)})}
    const v=eo(P(u,19.1,19.6));x.globalAlpha=a*v;pill(540,1470,860,96,'rgba(5,34,40,.85)','rgba(247,207,114,.8)');T('4 श्वान = चार वेदों का प्रतीक',540,1472,52,GOLD,{f:'Mukta',w:700,max:800})});
  // E. Bhagavata lessons 21.6 – 31.4
  a=ph(u,21.6,31.4,.4,.45);
  if(a>0)G(()=>{x.globalAlpha=a;T('श्रीमद्भागवत',540,270,96,GOLD,{st:10});
    x.globalAlpha=a*eo(P(u,22.6,23.1));T('अवधूत के गुरु और उनकी सीख',540,375,50,W,{f:'Mukta',w:700});
    const R=[['earth','धरती','सहनशीलता',24.1],['bee','मधुमक्खी','सार लेना',26.1],['spider','मकड़ी','रचना और समेटना',27.8]];
    R.forEach(([k,n,l,t],i)=>{const p=eo(P(u,t-.15,t+.35));if(p<=0)return;const y=530+i*190,dx=(1-p)*-80;
      G(()=>{x.globalAlpha=a*p;x.translate(dx,0);pill(540,y,900,150,'rgba(5,34,40,.72)','rgba(245,235,214,.45)');circ(180,y,56,'rgba(240,138,60,.9)');icon(k,180,y,.9);
        T(n,280,y-28,48,W,{f:'Mukta',w:700,al:'left'});T('→  '+l,280,y+30,58,GOLD,{f:'Mukta',w:700,al:'left',max:640})})});
    // spider web: spun out, then drawn back in
    const out=eio(P(u,28.4,29.6)),inn=eio(P(u,29.8,30.9)),wv=out*(1-inn);
    if(out>0){const cx=540,cy=1290,R0=220;x.globalAlpha=a*.95;
      for(let i=0;i<12;i++){const an=i/12*6.283+.1;line([cx,cy,cx+Math.cos(an)*R0*wv,cy+Math.sin(an)*R0*wv],2.5,'rgba(245,235,214,.85)')}
      x.beginPath();const turns=6,N=12*turns;for(let j=0;j<=N*wv;j++){const an=j/12*6.283+.1,rr=(30+j/N*(R0-30))*1;const px=cx+Math.cos(an)*rr,py=cy+Math.sin(an)*rr;j?x.lineTo(px,py):x.moveTo(px,py)}
      x.strokeStyle='rgba(245,235,214,.7)';x.lineWidth=2;x.stroke();icon('spider',cx,cy,1.1);
      x.globalAlpha=a*P(u,28.6,29);T(inn>.05?'…और समेट लेती है':'जाला रचती है…',cx,cy+R0+60,46,W,{f:'Mukta',w:700,st:6})}
    x.globalAlpha=a*.85;T('स्रोत: श्रीमद्भागवत पुराण 11.7–11.9',540,1610,32,'rgba(245,235,214,.8)',{f:'Mukta',w:500})});
  // F. everything is a guru 31.3 – 34.7
  a=ph(u,31.3,34.7,.4,.4);
  if(a>0)G(()=>{x.globalAlpha=a;moon(540,880,150,.9*a);
    for(let i=0;i<24;i++){const an=i/24*6.283+u*.25,p=back(P(u,31.4+i*.03,31.8+i*.03));if(p<=0)continue;G(()=>{x.globalAlpha=a;x.translate(540+Math.cos(an)*360,880+Math.sin(an)*360);x.scale(p,p);circ(0,0,30,'rgba(240,138,60,.85)','rgba(245,235,214,.9)',2);T(String(i+1),0,3,26,W,{f:'Mukta',w:700})})}
    x.globalAlpha=a;const p=back(P(u,31.4,32));G(()=>{x.translate(540,380);x.scale(p,p);T('हर चीज़ गुरु है',0,0,112,GOLD,{st:12,glow:'rgba(240,138,60,.5)'})});
    x.globalAlpha=a*eo(P(u,32.8,33.3));T('बस सीखने की नज़र चाहिए',540,1380,64,W,{f:'Mukta',w:700,st:8})});
  // G. CTA 34.6 – end
  a=ph(u,34.6,60,.4,.1);
  if(a>0)G(()=>{x.globalAlpha=a;moon(540,820,210,a);
    const c1=back(P(u,34.7,35.1)),c2=back(P(u,35.6,36));
    G(()=>{x.translate(330,420);x.scale(c1,c1);pill(0,0,360,100,'rgba(240,138,60,.95)');T('सेव करें',0,3,56,'#2A1206',{f:'Mukta',w:700})});
    G(()=>{x.translate(750,420);x.scale(c2,c2);pill(0,0,360,100,'rgba(245,235,214,.95)');T('शेयर करें',0,3,56,'#2A1206',{f:'Mukta',w:700})});
    const g=back(P(u,36.3,36.9));G(()=>{x.translate(540,1230);x.scale(g,g);T('श्री गुरुदेव दत्त!',0,0,124,GOLD,{st:12,glow:'rgba(255,200,120,.7)'})});
    x.globalAlpha=a*eo(P(u,36.9,37.4));T('दत्त जयंती की शुभकामनाएँ',540,1390,52,W,{f:'Mukta',w:700,st:6})});
  band(u)}

window.setT=t=>draw(t-D);
window.ready=Promise.all(['150px Rozha','700 50px Mukta','500 30px Mukta'].map(f=>document.fonts.load(f,'दत्तात्रेय'))).then(()=>{draw(0);return true});
