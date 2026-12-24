// Pichwai (Nathdwara temple-cloth painting) style: "Tulsi Pujan Diwas: why Tulsi is sacred" (made 24 Dec 2026)
// Deep forest-green cloth, gold outlines, lotus-pond border, pink lotuses, kadamb-style trees, cream cards.
const C=document.getElementById('c'),x=C.getContext('2d');
const D=0.5;                                   // voice starts 0.5 s in; u = voice clock (tightened voice)
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(u,a,b)=>cl((u-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), L=(a,b,p)=>a+(b-a)*p;
const back=p=>p<=0?0:p>=1?1:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
const rnd=s=>{const v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G=f=>{x.save();f();x.restore()};
const ph=(u,a,b,fi=.35,fo=.35)=>Math.min(P(u,a-fi/2,a+fi/2),1-P(u,b-fo/2,b+fo/2));
const BG='#0F3B2E', BG2='#0A2A21', GOLD='#E2B54A', GOLD2='#F7D98A', PINK='#E77F9C', PNK2='#F6B8C8', CRM='#FBF1DC', LEAF='#3E9B4F', LEAF2='#7CC46A', RED='#B8282E', IND='#1E2E5C', K='#2A1A0E', SAF='#EE8A1E';

function T(s,cx,cy,size,fill,o={}){x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`;x.textAlign=o.al||'center';x.textBaseline='middle';
  if(o.max){const m=x.measureText(s).width;if(m>o.max){size*=o.max/m;x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`}}
  if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||BG2;x.strokeText(s,cx,cy)}
  x.fillStyle=fill;x.fillText(s,cx,cy)}
function circ(cx,cy,r,fill,st,lw=4){x.beginPath();x.arc(cx,cy,r,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function box(cx,cy,w,h,fill,st,lw=5,r=22){x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function ln(pts,w=4,c=GOLD){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';x.stroke()}
// cream card with gold double rule and scalloped corners
function card(cx,cy,w,h,fill=CRM){G(()=>{x.shadowColor='rgba(0,0,0,.35)';x.shadowBlur=24;x.shadowOffsetY=10;box(cx,cy,w,h,fill,null,0,26)});
  box(cx,cy,w,h,null,GOLD,7,26);box(cx,cy,w-26,h-26,null,'rgba(184,40,46,.55)',2.5,18);
  for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]])G(()=>{x.translate(cx+sx*(w/2-30),cy+sy*(h/2-30));for(let i=0;i<4;i++){x.rotate(1.5708);x.beginPath();x.ellipse(0,-9,4,9,0,0,7);x.fillStyle=RED;x.fill()}})}
function pill(cx,cy,w,h,fill,tc,s,size){box(cx,cy,w,h,fill,GOLD,5,h/2);T(s,cx,cy+3,size,tc,{f:'Mukta',w:700,max:w-40})}
// ---------- motifs
function leaf(cx,cy,s,rot,col=LEAF){G(()=>{x.translate(cx,cy);x.rotate(rot);x.scale(s,s);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-26,-18,-22,-58,0,-74);x.bezierCurveTo(22,-58,26,-18,0,0);
  x.fillStyle=col;x.fill();x.strokeStyle=GOLD;x.lineWidth=2.4/s;x.stroke();ln([0,-4,0,-66],1.6/s,'rgba(247,217,138,.8)');
  for(let i=1;i<4;i++){ln([0,-i*16,-12,-i*16-8],1.2/s,'rgba(247,217,138,.6)');ln([0,-i*16,12,-i*16-8],1.2/s,'rgba(247,217,138,.6)')}})}
// tulsi plant: stems with paired leaves and purple manjari spikes; g = growth 0..1
function tulsi(cx,cy,s,g,sw=0){G(()=>{x.translate(cx,cy);x.scale(s,s);
  const br=[[0,-1,0],[-.5,-.75,1],[.5,-.75,2],[-.85,-.5,3],[.85,-.5,4],[-.25,-.95,5],[.25,-.95,6]];
  for(const[dx,dy,i]of br){const gg=eo(cl(g*1.6-i*.08));if(gg<=0)continue;const ex=dx*170*gg+Math.sin(sw+i)*6*gg,ey=dy*330*gg;
    x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(ex*.3,ey*.55,ex,ey);x.lineWidth=9;x.strokeStyle='#5B3A1E';x.lineCap='round';x.stroke();
    for(let k=1;k<=4;k++){const t=k/4.6;if(gg<t)continue;const px=2*(1-t)*t*ex*.3+t*t*ex,py=2*(1-t)*t*ey*.55+t*t*ey,ang=Math.atan2(ey,ex)+1.5708;
      leaf(px,py,.62,ang-1.1,k%2?LEAF:LEAF2);leaf(px,py,.62,ang+1.1,k%2?LEAF2:LEAF)}
    if(gg>.9){for(let k=0;k<6;k++)circ(ex+Math.sin(k)*3,ey-10-k*11,6-k*.5,'#8E4FA8',GOLD,1.5)}}})}
// tulsi chaura (vrindavan planter)
function chaura(cx,cy,s,dec=0){G(()=>{x.translate(cx,cy);x.scale(s,s);
  x.beginPath();x.moveTo(-170,0);x.lineTo(170,0);x.lineTo(130,260);x.lineTo(-130,260);x.closePath();x.fillStyle=SAF;x.fill();x.strokeStyle=GOLD;x.lineWidth=6;x.stroke();
  box(0,-14,380,46,RED,GOLD,6,10);box(0,270,320,40,RED,GOLD,6,10);
  G(()=>{x.beginPath();x.moveTo(-140,40);x.lineTo(140,40);x.lineTo(115,230);x.lineTo(-115,230);x.closePath();x.fillStyle='#F6A54A';x.fill()});
  // swastik-free simple motif: om + lotus
  T('ॐ',0,110,96,RED,{});for(let i=-1;i<=1;i+=2)G(()=>{x.translate(i*80,180);lotus(0,0,.45)});
  if(dec>0){x.globalAlpha*=dec;for(let i=0;i<9;i++){const px=-160+i*40;circ(px,-40+Math.sin(i*.9)*10,11,i%2?SAF:'#FFD34D',GOLD,2)}}})}
function lotus(cx,cy,s,open=1){G(()=>{x.translate(cx,cy);x.scale(s,s);
  for(let i=-3;i<=3;i++){G(()=>{x.rotate(i*.36*open);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-26,-46,0,-96);x.quadraticCurveTo(26,-46,0,0);x.fillStyle=Math.abs(i)%2?PNK2:PINK;x.fill();x.strokeStyle=GOLD;x.lineWidth=3/s>3?3:3;x.stroke()})}
  circ(0,-10,12,GOLD2,GOLD,2)})}
function lilypad(cx,cy,r){x.beginPath();x.ellipse(cx,cy,r,r*.38,0,.25,6.1);x.lineTo(cx,cy);x.closePath();x.fillStyle='#2E7D46';x.fill();x.strokeStyle=GOLD;x.lineWidth=2.5;x.stroke()}
function diya(cx,cy,s,t){G(()=>{x.translate(cx,cy);x.scale(s,s);const f=1+Math.sin(t*19)*.08+Math.sin(t*31)*.05;
  const g=x.createRadialGradient(0,-60,4,0,-60,170);g.addColorStop(0,'rgba(255,214,110,.55)');g.addColorStop(1,'rgba(255,214,110,0)');x.fillStyle=g;x.fillRect(-180,-240,360,300);
  x.beginPath();x.moveTo(-90,-10);x.quadraticCurveTo(0,70,90,-10);x.quadraticCurveTo(110,-30,130,-34);x.lineTo(90,-22);x.closePath();x.fillStyle='#C56A2A';x.fill();x.strokeStyle=GOLD;x.lineWidth=4;x.stroke();
  G(()=>{x.translate(96,-34);x.scale(1,f);x.beginPath();x.moveTo(0,0);x.bezierCurveTo(-26,-30,-6,-70,0,-96);x.bezierCurveTo(6,-70,26,-30,0,0);x.fillStyle='#FFB531';x.fill();
    x.beginPath();x.moveTo(0,-4);x.bezierCurveTo(-12,-24,-3,-50,0,-62);x.bezierCurveTo(3,-50,12,-24,0,-4);x.fillStyle='#FFF2B8';x.fill()})})}
function lota(cx,cy,s,tilt){G(()=>{x.translate(cx,cy);x.rotate(tilt);x.scale(s,s);
  x.beginPath();x.ellipse(0,20,80,70,0,0,7);x.fillStyle='#D39A3A';x.fill();x.strokeStyle=GOLD2;x.lineWidth=5;x.stroke();
  box(0,-58,70,30,'#D39A3A',GOLD2,5,6);x.beginPath();x.ellipse(0,-76,58,14,0,0,7);x.fillStyle='#B57C24';x.fill();x.stroke();
  ln([-50,10,50,10],4,GOLD2)})}
function shaligram(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);x.beginPath();x.ellipse(0,0,90,72,0,0,7);x.fillStyle='#17171C';x.fill();x.strokeStyle=GOLD;x.lineWidth=5;x.stroke();
  x.beginPath();for(let a=0;a<14;a+=.2){const r=4+a*3.6;x.lineTo(Math.cos(a)*r*1.1,Math.sin(a)*r*.85)}x.strokeStyle='rgba(226,181,74,.75)';x.lineWidth=3;x.stroke();
  circ(-30,-26,9,null,'rgba(255,255,255,.25)',3);box(0,-58,26,40,'#F4E4BC',null,0,8);ln([-6,-74,-6,-44],3,RED);ln([6,-74,6,-44],3,RED)})}
function sun(cx,cy,r,t){G(()=>{x.translate(cx,cy);x.rotate(t*.3);for(let i=0;i<16;i++){x.rotate(.3927);x.beginPath();x.moveTo(-10,r*.95);x.lineTo(0,r*1.4);x.lineTo(10,r*.95);x.fillStyle=GOLD2;x.fill()}});circ(cx,cy,r,'#F5A623',GOLD2,5)}
function moon(cx,cy,r){circ(cx,cy,r,'#F3EBD2',GOLD,4);circ(cx+r*.45,cy-r*.2,r*.85,BG,null)}
function strike(cx,cy,r,p){if(p<=0)return;x.globalAlpha*=1;ln([cx-r,cy-r,L(cx-r,cx+r,p),L(cy-r,cy+r,p)],12,RED);if(p>.5)ln([cx+r,cy-r,L(cx+r,cx-r,(p-.5)*2),L(cy-r,cy+r,(p-.5)*2)],12,RED)}
// ---------- cloth background + Pichwai frame
const DOTS=[...Array(220)].map((_,i)=>[rnd(i)*1080,rnd(i+400)*1920,rnd(i+800)*2+.6]);
function bg(u){const g=x.createLinearGradient(0,0,0,1920);g.addColorStop(0,BG);g.addColorStop(1,BG2);x.fillStyle=g;x.fillRect(0,0,1080,1920);
  x.fillStyle='rgba(226,181,74,.10)';for(const[a,b,r]of DOTS){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
  // faint kadamb trees left & right
  for(const sx of[150,930])G(()=>{x.globalAlpha=.18;x.fillStyle='#6FB56C';for(let i=0;i<7;i++){x.beginPath();x.arc(sx+Math.cos(i)*70,520+Math.sin(i*1.7)*60-i*8,70,0,7);x.fill()}
    x.fillStyle='#7A4C25';x.fillRect(sx-12,560,24,560);for(let i=0;i<14;i++)circ(sx+Math.cos(i*2.3)*110,500+Math.sin(i*1.3)*90,9,'#F2C14E',null)})}
function frame(u){
  // top toran of mango leaves + marigold
  for(let i=0;i<14;i++){const px=60+i*74,sw=Math.sin(u*1.6+i)*.05;leaf(px,60,.75,3.1416+sw,i%2?LEAF:LEAF2);circ(px+37,70,13,i%2?SAF:'#FFD34D',GOLD,2)}
  ln([30,52,1050,52],5,GOLD);
  // lotus pond strip bottom
  G(()=>{x.fillStyle='#163F5C';x.fillRect(0,1720,1080,200);x.strokeStyle='rgba(247,217,138,.35)';x.lineWidth=2;
    for(let r=0;r<5;r++){x.beginPath();for(let px=0;px<=1080;px+=20)x.lineTo(px,1750+r*36+Math.sin(px*.03+u*1.5+r)*5);x.stroke()}
    for(let i=0;i<7;i++){lilypad(80+i*155,1800+(i%2)*50,48)}for(let i=0;i<4;i++)lotus(160+i*250,1790+(i%2)*40,.62+.05*Math.sin(u*2+i))});
  ln([0,1720,1080,1720],5,GOLD);
  x.lineWidth=5;x.strokeStyle=GOLD;x.strokeRect(18,18,1044,1884);x.lineWidth=2;x.strokeRect(30,30,1020,1860)}

// ---------- scenes (u = seconds on the tightened voice)
function draw(u){bg(u);
  // A. hook 0 – 6.4: bhog thali with one empty leaf slot
  let a=ph(u,-1,6.45,.01,.35);
  if(a>0)G(()=>{x.globalAlpha=a;
    const t1=back(P(u,-.8,-.3));G(()=>{x.translate(540,300);x.scale(t1,t1);T('विष्णु जी का भोग',0,0,118,GOLD2,{st:12,max:920});T('इस 1 चीज़ के बिना अधूरा!',0,120,62,CRM,{f:'Mukta',w:700,st:8,max:900})});
    const p=eo(P(u,-.6,.4));G(()=>{x.translate(540,880+60*(1-p));x.globalAlpha=a*p;
      x.beginPath();x.ellipse(0,0,380,190,0,0,7);x.fillStyle='#C9A24A';x.fill();x.strokeStyle=GOLD2;x.lineWidth=8;x.stroke();
      x.beginPath();x.ellipse(0,0,330,160,0,0,7);x.strokeStyle='rgba(120,80,20,.5)';x.lineWidth=3;x.stroke();
      const bowls=[[-200,-40,'#F4E0B0','खीर'],[0,-80,'#E8B04A','लड्डू'],[200,-40,'#D9643A','फल'],[-110,70,'#FFF4E0','माखन'],[110,70,null,'?']];
      bowls.forEach(([bx,by,c,n],i)=>{const q=back(P(u,-.7+i*.18,-.3+i*.18));if(q<=0)return;G(()=>{x.translate(bx,by);x.scale(q,q);
        if(c){x.beginPath();x.ellipse(0,0,74,40,0,0,7);x.fillStyle='#8A5A1E';x.fill();x.strokeStyle=GOLD2;x.lineWidth=4;x.stroke();x.beginPath();x.ellipse(0,-6,62,28,0,0,7);x.fillStyle=c;x.fill();
          if(n==='लड्डू')for(let k=0;k<3;k++)circ(-24+k*24,-14,16,'#F0A93A','#B9741E',2);if(n==='फल')for(let k=0;k<3;k++)circ(-22+k*22,-12,14,['#D9341E','#F2C14E','#7DB343'][k],null)}
        else{const bl=.5+.5*Math.sin(u*8);x.beginPath();x.ellipse(0,0,74,40,0,0,7);x.setLineDash([10,10]);x.strokeStyle=`rgba(247,217,138,${.5+.5*bl})`;x.lineWidth=5;x.stroke();x.setLineDash([]);T('?',0,0,70,GOLD2,{})}})});
    });
    const q=eo(P(u,1.9,2.4));if(q>0){x.globalAlpha=a*q;T('एक पत्ता भूल गए…',540,1240,74,CRM,{st:10})}
    const s=back(P(u,3.6,4.0));if(s>0)G(()=>{x.translate(540,1430);x.rotate(-.05);x.scale(s,s);box(0,0,720,150,RED,GOLD,7,24);T('भोग अधूरा!',0,6,96,CRM)});
    const k=eo(P(u,5.4,5.8));if(k>0){x.globalAlpha=a*k;T('कौन सा?',540,1600,64,GOLD2,{f:'Mukta',w:700})}});
  // B. reveal 6.4 – 10.0: tulsi grows in its chaura
  a=ph(u,6.45,10.0,.3,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const g=P(u,6.4,8.4);
    const halo=x.createRadialGradient(540,820,40,540,820,560);halo.addColorStop(0,`rgba(247,217,138,${.45*eo(P(u,6.4,7))})`);halo.addColorStop(1,'rgba(247,217,138,0)');x.fillStyle=halo;x.fillRect(0,200,1080,1300);
    tulsi(540,1060,1.25,g,u*2);chaura(540,1080,1.05,0);
    const t=back(P(u,6.5,6.9));G(()=>{x.translate(540,300);x.scale(t,t);T('तुलसी!',0,0,170,GOLD2,{st:12})});
    const v=back(P(u,8.2,8.6));if(v>0)G(()=>{x.translate(540,1500);x.scale(v,v);card(0,0,760,170);T('विष्णुप्रिया',0,6,96,RED)})});
  // C. Vrinda katha 10.0 – 17.0
  a=ph(u,10.0,17.0,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const p=back(P(u,10.0,10.4));G(()=>{x.translate(540,250);x.scale(p,p);pill(0,0,560,100,RED,CRM,'पौराणिक कथा',56)});
    // medallion: devotee in profile with folded hands, turning into tulsi leaves
    const m=eo(P(u,10.2,10.9)),tr=eo(P(u,12.3,13.1));
    G(()=>{x.translate(540,760);x.scale(m,m);circ(0,0,300,'#134A39',GOLD,8);circ(0,0,276,null,'rgba(247,217,138,.5)',2);
      for(let i=0;i<24;i++){const an=i/24*6.283;G(()=>{x.rotate(an);x.beginPath();x.ellipse(0,-300,9,20,0,0,7);x.fillStyle=i%2?PINK:GOLD;x.fill()})}
      G(()=>{x.globalAlpha*=1-tr;T('वृंदा',0,-10,190,GOLD2,{st:10,sc:'#0B3326'});lotus(0,190,.8)});
      if(tr>0){tulsi(0,190,.85,tr,u*2)}});
    const n1=eo(P(u,11.1,11.6));if(n1>0){x.globalAlpha=a*n1;T('पतिव्रता वृंदा',540,1160,80,CRM,{st:10});T('↓',540,1240,60,GOLD2,{f:'Mukta',w:700});T('बनीं तुलसी',540,1320,80,LEAF2,{st:10})}
    const b=back(P(u,14.4,14.9));if(b>0)G(()=>{x.globalAlpha=a;x.translate(540,1530);x.scale(b,b);card(0,0,880,190);T('श्री हरि का वरदान',0,-36,52,IND,{f:'Mukta',w:700});T('“सबसे प्रिय”',0,38,74,RED,{})})});
  // D. Tulsi vivah 17.0 – 20.9
  a=ph(u,17.0,20.9,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const p=back(P(u,17.0,17.4));G(()=>{x.translate(540,260);x.scale(p,p);pill(0,0,620,110,GOLD,K,'कार्तिक मास',60)});
    const l=eo(P(u,17.6,18.4)),r=eo(P(u,18.4,19.2));
    G(()=>{x.globalAlpha=a*l;tulsi(L(200,330,l),1060,.9,1,u*2);chaura(L(200,330,l),1075,.65,1);
    });
    G(()=>{x.globalAlpha=a*r;shaligram(L(900,760,r),1060,1.3);T('शालिग्राम जी',L(900,760,r),1220,52,CRM,{f:'Mukta',w:700,st:8})});
    const gm=eo(P(u,19.0,19.8));for(let i=0;i<=22;i++){const t=i/22;if(t>gm)break;const px=L(400,690,t),py=L(840,960,t)+Math.sin(t*3.1416)*130;circ(px,py,15,i%2?SAF:'#FFD34D',GOLD,2)}
    const v=back(P(u,19.4,19.9));if(v>0)G(()=>{x.translate(540,1480);x.scale(v,v);card(0,0,760,170);T('तुलसी विवाह',0,6,90,RED)})});
  // E. 25 December 20.9 – 25.1
  a=ph(u,20.9,25.1,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const c=back(P(u,20.9,21.4));
    G(()=>{x.translate(540,760);x.scale(c,c);G(()=>{x.shadowColor='rgba(0,0,0,.4)';x.shadowBlur=30;box(0,0,560,620,CRM,null,0,30)});box(0,-230,560,160,RED,null,0,30);x.fillStyle=RED;x.fillRect(-280,-230,560,80);
      for(const sx of[-160,160]){box(sx,-310,30,90,GOLD,K,3,12)}T('दिसंबर',0,-225,72,CRM,{});
      T(String(Math.round(L(1,25,eo(P(u,21.2,22.2))))),0,40,300,RED,{});T('शुक्रवार',0,230,52,K,{f:'Mukta',w:700});box(0,0,560,620,null,GOLD,8,30)});
    const t=eo(P(u,22.4,23.0));if(t>0){x.globalAlpha=a*t;T('कई घरों में',540,1210,60,GOLD2,{f:'Mukta',w:700})}
    const b=back(P(u,23.2,23.7));if(b>0)G(()=>{x.translate(540,1380);x.scale(b,b);card(0,0,880,200);T('तुलसी पूजन दिवस',0,8,98,RED,{max:800})});
    for(let i=0;i<10;i++){const pp=P(u,23.3+i*.05,25.1);if(pp<=0||pp>=1)continue;leaf(100+i*95,L(1100,1700,pp)+rnd(i)*80,.6,pp*8+i,i%2?LEAF:LEAF2)}});
  // F. morning water / evening diya 25.1 – 28.5
  a=ph(u,25.1,28.5,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;
    const m=eo(P(u,25.1,25.6));G(()=>{x.globalAlpha=a*m;box(540,540,940,620,'rgba(251,241,220,.10)',GOLD,4,30);sun(250,400,70,u);T('सुबह',250,560,60,GOLD2,{});
      tulsi(760,760,.5,1,u*2);chaura(760,770,.36,0);const tt=P(u,25.5,26.2);lota(620,420,.85,L(0,-1.0,eo(tt)));
      if(tt>.6)for(let i=0;i<8;i++){const dy=((u*900+i*60)%340);circ(560+dy*.25,440+dy,6,'#9ED8FF',null)}
      T('जल चढ़ाइए',330,700,62,CRM,{f:'Mukta',w:700,st:8})});
    const e=eo(P(u,26.4,26.9));G(()=>{x.globalAlpha=a*e;box(540,1300,940,620,'rgba(30,46,92,.55)',GOLD,4,30);moon(250,1150,64);T('शाम',250,1300,60,GOLD2,{});
      tulsi(760,1500,.5,1,u*2);chaura(760,1510,.36,0);const dd=back(P(u,27.0,27.5));if(dd>0)G(()=>{x.translate(600,1560);x.scale(dd,dd);diya(0,0,.9,u)});
      T('घी का दीपक',330,1440,62,CRM,{f:'Mukta',w:700,st:8})})});
  // G. rules 28.5 – 34.3
  a=ph(u,28.5,34.35,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const h=back(P(u,28.5,28.9));G(()=>{x.translate(540,280);x.scale(h,h);box(0,0,760,130,RED,GOLD,7,65);T('याद रखिए',0,6,74,CRM,{})});
    T('इन समय तुलसी के पत्ते न तोड़ें',540,420,48,GOLD2,{f:'Mukta',w:700,max:900});
    const R=[['रविवार',29.4,''],['एकादशी',30.2,'११'],['सूर्यास्त के बाद',31.2,'']];
    R.forEach(([s,t,ic],i)=>{const p=back(P(u,t-.1,t+.3));if(p<=0)return;const y=640+i*300;
      G(()=>{x.translate(540,y);x.scale(p,p);card(0,0,880,230);G(()=>{leaf(-300,70,1.3,0,LEAF);strike(-300,20,58,eo(P(u,t+.3,t+.8)))});T(s,90,6,80,K,{max:560})})});
    const n=eo(P(u,32.6,33.2));if(n>0){x.globalAlpha=a*n;T('पत्ते सिर्फ़ ज़रूरत भर, प्रणाम करके लें',540,1560,44,CRM,{f:'Mukta',w:500,max:900})}});
  // H. CTA 34.3 – end
  a=ph(u,34.35,60,.3,.1);
  if(a>0)G(()=>{x.globalAlpha=a;const g=back(P(u,34.4,35.2));
    const halo=x.createRadialGradient(540,900,40,540,900,600);halo.addColorStop(0,'rgba(247,217,138,.35)');halo.addColorStop(1,'rgba(247,217,138,0)');x.fillStyle=halo;x.fillRect(0,300,1080,1300);
    G(()=>{tulsi(540,1060,1.05*g,1,u*2);chaura(540,1075,.85*g,1)});diya(250,1340,.7,u);diya(830,1340,.7,u+1);
    const c1=back(P(u,34.4,34.8)),c2=back(P(u,35.5,35.9));
    G(()=>{x.translate(310,300);x.scale(c1,c1);pill(0,0,380,110,GOLD,K,'सेव करें',54)});
    G(()=>{x.translate(770,300);x.scale(c2,c2);pill(0,0,380,110,RED,CRM,'शेयर करें',54)});
    const j=back(P(u,36.4,36.9));if(j>0)G(()=>{x.translate(540,1520);x.scale(j,j);card(0,0,880,170);T('जय तुलसी माता!',0,6,92,RED)});
    const k=eo(P(u,37.6,38.0));if(k>0){x.globalAlpha=a*k;T('जय श्री हरि!',540,500,96,GOLD2,{st:10})}});
  frame(u)}

window.setT=t=>draw(t-D);
window.ready=Promise.all(['120px Rozha','700 50px Mukta','500 30px Mukta'].map(f=>document.fonts.load(f,'तुलसी पूजन'))).then(()=>{draw(0);return true});
