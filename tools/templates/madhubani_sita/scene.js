// Madhubani (Mithila folk painting) style: "Was there a Sita swayamvar in Valmiki Ramayana?" (made 22 Dec 2026)
const C=document.getElementById('c'),x=C.getContext('2d');
const D=0.4;                                   // voice starts 0.4 s in; u = voice clock
const cl=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)), P=(u,a,b)=>cl((u-a)/(b-a));
const eo=p=>1-Math.pow(1-p,3), eio=p=>p<.5?4*p*p*p:1-Math.pow(-2*p+2,3)/2, L=(a,b,p)=>a+(b-a)*p;
const back=p=>p<=0?0:p>=1?1:1+2.2*Math.pow(p-1,3)+1.2*Math.pow(p-1,2);
const rnd=s=>{const v=Math.sin(s*127.1+311.7)*43758.5453;return v-Math.floor(v)};
const G=f=>{x.save();f();x.restore()};
const K='#1B1410', RED='#C9261C', YEL='#F0B323', GRN='#2F7D3B', IND='#22408F', PNK='#E0578F', PAP='#F6E9CC';
const ph=(u,a,b,fi=.35,fo=.35)=>Math.min(P(u,a-fi/2,a+fi/2),1-P(u,b-fo/2,b+fo/2));

function T(s,cx,cy,size,fill,o={}){x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`;x.textAlign=o.al||'center';x.textBaseline='middle';
  if(o.max){const m=x.measureText(s).width;if(m>o.max){size*=o.max/m;x.font=`${o.w||''} ${size}px ${o.f||'Rozha'}`}}
  if(o.st){x.lineJoin='round';x.lineWidth=o.st;x.strokeStyle=o.sc||PAP;x.strokeText(s,cx,cy)}
  x.fillStyle=fill;x.fillText(s,cx,cy)}
function poly(pts,fill,st=K,lw=5){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.closePath();if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.lineJoin='round';x.stroke()}}
function ln(pts,w=5,c=K){x.beginPath();x.moveTo(pts[0],pts[1]);for(let i=2;i<pts.length;i+=2)x.lineTo(pts[i],pts[i+1]);x.lineWidth=w;x.strokeStyle=c;x.lineCap='round';x.lineJoin='round';x.stroke()}
function circ(cx,cy,r,fill,st=K,lw=5){x.beginPath();x.arc(cx,cy,r,0,7);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
function box(cx,cy,w,h,fill,st=K,lw=6,r=18){x.beginPath();x.roundRect(cx-w/2,cy-h/2,w,h,r);if(fill){x.fillStyle=fill;x.fill()}if(st){x.strokeStyle=st;x.lineWidth=lw;x.stroke()}}
// Madhubani double-line card with hatched border
function card(cx,cy,w,h,fill=PAP,band=RED){box(cx,cy,w,h,band,K,6,10);box(cx,cy,w-28,h-28,fill,K,4,6);
  x.save();x.beginPath();x.rect(cx-w/2,cy-h/2,w,h);x.rect(cx-w/2+14,cy-h/2+14,w-28,h-28);x.clip('evenodd');
  for(let i=-h;i<w;i+=16)ln([cx-w/2+i,cy-h/2,cx-w/2+i+h,cy+h/2],2,'rgba(27,20,16,.35)');x.restore()}
// ---------- motifs
function fish(cx,cy,s,fl=1,col=RED){G(()=>{x.translate(cx,cy);x.scale(s*fl,s);
  x.beginPath();x.moveTo(-70,0);x.quadraticCurveTo(-10,-46,50,0);x.quadraticCurveTo(-10,46,-70,0);x.fillStyle=col;x.fill();x.strokeStyle=K;x.lineWidth=5;x.stroke();
  poly([50,0,86,-30,80,0,86,30],YEL);circ(-44,-4,9,PAP,K,4);circ(-44,-4,3,K,null);
  for(let i=0;i<4;i++){x.beginPath();x.arc(-18+i*16,0,14,-1.1,1.1);x.strokeStyle=K;x.lineWidth=3;x.stroke()}})}
function lotus(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);for(let i=-2;i<=2;i++){G(()=>{x.rotate(i*.42);x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(-24,-40,0,-80);x.quadraticCurveTo(24,-40,0,0);x.fillStyle=i%2?PNK:RED;x.fill();x.strokeStyle=K;x.lineWidth=4;x.stroke()})}
  poly([-50,0,50,0,30,22,-30,22],GRN)})}
function crown(cx,cy,s,col=YEL,rot=0){G(()=>{x.translate(cx,cy);x.rotate(rot);x.scale(s,s);
  poly([-50,30,-56,-26,-28,0,0,-40,28,0,56,-26,50,30],col);ln([-46,16,46,16],4);for(const px of[-56,0,56])circ(px,px?-30:-46,8,RED,K,3)})}
function bow(cx,cy,s,strung=0,broken=0,rot=0){G(()=>{x.translate(cx,cy);x.rotate(rot);x.scale(s,s);
  const half=(sd)=>{G(()=>{if(broken>0){x.translate(sd*broken*70,broken*160);x.rotate(sd*broken*.7)}
    x.beginPath();x.moveTo(0,0);x.quadraticCurveTo(sd*230,10,sd*390,-170);x.lineWidth=34;x.strokeStyle=K;x.lineCap='round';x.stroke();
    x.lineWidth=22;x.strokeStyle=sd<0?RED:IND;x.stroke();for(let i=1;i<6;i++){const t=i/6,px=2*(1-t)*t*sd*230+t*t*sd*390,py=2*(1-t)*t*10+t*t*-170;circ(px,py,6,YEL,K,2)}})};
  half(-1);half(1);circ(0,0,24,YEL,K,5);
  if(!broken){x.beginPath();x.moveTo(-390,-170);x.lineTo(390,-170);x.lineWidth=3;x.strokeStyle='rgba(27,20,16,.18)';x.setLineDash([10,12]);x.stroke();x.setLineDash([]);
    if(strung>0){x.beginPath();x.moveTo(-390,-170);x.lineTo(L(-390,390,strung),-170);x.lineWidth=6;x.strokeStyle=K;x.stroke()}}})}
function fort(cx,cy,s){G(()=>{x.translate(cx,cy);x.scale(s,s);
  for(let i=0;i<7;i++)poly([-280+i*80,-150,-240+i*80,-150,-240+i*80,-120,-280+i*80,-120],YEL);
  box(0,0,560,250,YEL,K,6,4);box(0,40,140,170,RED,K,5,70);
  for(const sx of[-1,1]){box(sx*300,-20,100,330,RED,K,6,4);poly([sx*300-62,-185,sx*300,-260,sx*300+62,-185],GRN)}
  for(let i=0;i<5;i++)for(let j=0;j<2;j++)circ(-220+i*110,-60+j*70,10,j?PNK:IND,K,3);
  T('मिथिला',0,-58,54,K,{})})}
function tent(cx,cy,s,col){G(()=>{x.translate(cx,cy);x.scale(s,s);poly([-60,40,0,-50,60,40],col);poly([-12,40,0,4,12,40],K);ln([0,-50,0,-80],4);poly([0,-80,30,-70,0,-60],RED,K,3)})}
// folk figure: big almond eye, patterned triangle body
function figure(cx,cy,s,o={}){G(()=>{x.translate(cx,cy);x.scale(s,s);const sw=Math.sin(o.ph||0)*10;
  ln([-14,60,-20+sw,130],8);ln([14,60,20-sw,130],8);
  poly([-50,70,0,-60,50,70],o.c||RED);for(let i=0;i<4;i++)ln([-36+i*24,60,-6+i*8,-20],3,'rgba(27,20,16,.5)');
  circ(0,-98,40,o.skin||'#E7B98A',K,5);
  x.beginPath();x.ellipse(14,-102,15,7,0,0,7);x.fillStyle=PAP;x.fill();x.strokeStyle=K;x.lineWidth=3;x.stroke();circ(16,-102,4,K,null);
  if(o.beard){x.beginPath();x.moveTo(-26,-80);x.quadraticCurveTo(0,-20,30,-78);x.fillStyle='#EDE6DA';x.fill();x.stroke();
    poly([-40,-120,0,-170,40,-120],'#EDE6DA',K,4);ln([54,-40,64,130],7,'#7A4A1E')}
  else{crown(0,-146,.55,YEL);if(o.bow){x.beginPath();x.arc(-44,10,70,-1.4,1.4,false);x.lineWidth=7;x.strokeStyle=o.bc||GRN;x.stroke();ln([-30,-58,-30,78],2)}}
  ln([30,-10,58,30+sw],8)})}
// ---------- paper background + frame
const SP=[...Array(260)].map((_,i)=>[rnd(i)*1080,rnd(i+300)*1920,rnd(i+600)*2.4+.4]);
function bg(u){x.fillStyle=PAP;x.fillRect(0,0,1080,1920);x.fillStyle='rgba(160,110,50,.10)';for(const[a,b,r]of SP){x.beginPath();x.arc(a,b,r,0,7);x.fill()}
  const g=x.createRadialGradient(540,900,300,540,960,1200);g.addColorStop(0,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(150,90,30,.22)');x.fillStyle=g;x.fillRect(0,0,1080,1920)}
function frame(u){x.lineWidth=6;x.strokeStyle=K;x.strokeRect(22,22,1036,1876);x.strokeRect(70,70,940,1780);
  x.save();x.beginPath();x.rect(22,22,1036,1876);x.rect(70,70,940,1780);x.clip('evenodd');x.fillStyle=RED;x.fillRect(0,0,1080,1920);
  for(let i=0;i<26;i++){const px=40+i*40;poly([px,22,px+20,70,px+40,22],YEL,K,3);poly([px,1898,px+20,1850,px+40,1898],YEL,K,3)}
  for(let i=0;i<46;i++){const py=40+i*40;poly([22,py,70,py+20,22,py+40],GRN,K,3);poly([1058,py,1010,py+20,1058,py+40],GRN,K,3)}x.restore();
  for(const[cx,cy]of[[46,46],[1034,46],[46,1874],[1034,1874]])circ(cx,cy,30,YEL,K,5),circ(cx,cy,12,RED,K,4);
  // bottom: Mithila wedding fish pair (auspicious motif)
  fish(330,1730,1.1,1,RED);fish(750,1730,1.1,-1,IND);lotus(540,1760,.9)}

// ---------- scenes
function draw(u){let shake=0;const sn=P(u,29.25,29.75);if(sn>0&&sn<1)shake=(1-sn)*18;
  bg(u);x.save();if(shake)x.translate((rnd(Math.floor(u*60))-.5)*shake*2,(rnd(Math.floor(u*60)+9)-.5)*shake*2);
  // A. hook 0 – 4.3
  let a=ph(u,-1,4.3,.01,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const p=back(P(u,-.9,-.4));G(()=>{x.translate(540,520);x.scale(p,p);card(0,0,860,330,PAP,RED);T('सीता',0,-62,120,RED);T('स्वयंवर?',0,70,120,K)});
    lotus(540,860,1.3*eo(P(u,-.9,-.3)));
    const q=eo(P(u,1.3,1.8));x.globalAlpha=a*q;T('वाल्मीकि रामायण में',540,1040,78,IND,{});T('हुआ ही नहीं था!',540,1140,78,K,{});
    const st=back(P(u,3.4,3.75));if(st>0)G(()=>{x.translate(540,1350);x.rotate(-.12);x.scale(st*1.0+(1-st)*2,st*1.0+(1-st)*2);x.globalAlpha=a*Math.min(1,st*1.5);
      box(0,0,420,140,'rgba(201,38,28,.12)',RED,10,14);T('जी हाँ!',0,6,92,RED)})});
  // B. Bal Kand: veerya-shulka 4.3 – 12.3
  a=ph(u,4.3,12.3,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const p=back(P(u,4.3,4.8));G(()=>{x.translate(540,260);x.scale(p,p);box(0,0,620,110,YEL,K,6,55);T('बालकांड • सर्ग 66',0,4,58,K,{f:'Mukta',w:700})});
    const j=eo(P(u,5.0,5.6));if(j>0)G(()=>{x.globalAlpha=a*j;figure(540,640+40*(1-j),1.5,{c:IND,ph:0});T('राजा जनक',540,880,58,K,{f:'Mukta',w:700})});
    const v=back(P(u,7.2,7.7));if(v>0)G(()=>{x.translate(540,1100);x.scale(v,v);card(0,0,880,200,PAP,GRN);T('सीता = “वीर्यशुल्का”',0,-30,74,RED,{max:800});T('विवाह की शर्त: पराक्रम',0,50,48,K,{f:'Mukta',w:700})});
    const b=eo(P(u,10.3,10.9));if(b>0)G(()=>{x.globalAlpha=a*b;bow(540,1430+60*(1-b),.95,P(u,11.0,11.8));T('शिव धनुष पर प्रत्यंचा चढ़ाओ',540,1560,52,K,{f:'Mukta',w:700,st:8})})});
  // C. kings fail + siege 12.3 – 17.9
  a=ph(u,12.3,17.9,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;T('कई राजा आए…',540,250,86,K,{st:8});
    const lift=P(u,13.6,15.2);
    bow(540,620,.95,0,0,Math.sin(lift*40)*.006*(lift>0&&lift<1));
    const CR=[RED,IND,GRN,PNK,YEL];for(let i=0;i<5;i++){const p=back(P(u,12.5+i*.1,12.9+i*.1));if(p<=0)continue;const tl=eo(P(u,14.4+i*.06,14.9+i*.06));
      G(()=>{x.translate(180+i*180,420+tl*20);x.scale(p,p);crown(0,0,1,CR[i],tl*(i%2?.5:-.5))})}
    const n=eo(P(u,13.8,14.3));if(n>0){x.globalAlpha=a*n;T('धनुष हिला तक नहीं!',540,800,64,RED,{st:8})}
    const s=eo(P(u,15.3,15.9));if(s>0)G(()=>{x.globalAlpha=a*s;fort(540,1170,1);for(let i=0;i<6;i++){const an=[-2.7,-2.2,-.9,-.4,2.6,.5][i];tent(540+[ -380,-380,380,380,-380,380][i],1170+[-240,40,-240,40,320,320][i]*.9,1,[RED,GRN,IND,PNK,YEL,RED][i])}
      const c=back(P(u,16.2,16.7));G(()=>{x.translate(540,1520);x.scale(c,c);box(0,0,620,120,RED,K,6,60);T('1 साल तक घेरा!',0,4,64,PAP,{f:'Mukta',w:700})})})});
  // D. arrival 17.9 – 21.0
  a=ph(u,17.9,21.0,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;T('फिर मिथिला पहुँचे…',540,260,82,K,{st:8});
    const F=[['विश्वामित्र',{beard:1,c:YEL},18.1],['राम',{bow:1,c:GRN,skin:'#6C8FC9',bc:RED},18.9],['लक्ष्मण',{bow:1,c:RED,bc:IND},19.4]];
    F.forEach(([n,o,t],i)=>{const p=eo(P(u,t-.2,t+.4));if(p<=0)return;const fx=L(1300,250+i*290,p);
      G(()=>{x.globalAlpha=a*Math.min(1,p*2);figure(fx,900,1.45,{...o,ph:u*7*(1-p)});T(n,fx,1180,56,K,{f:'Mukta',w:700,st:6})})});
    x.globalAlpha=a*eo(P(u,20.1,20.5));fort(540,1450,.55)});
  // E. iron chest on 8 wheels, 5000 men 21.0 – 26.0
  a=ph(u,21.0,26.0,.35,.35);
  if(a>0)G(()=>{x.globalAlpha=a;const m=eo(P(u,21.1,23.5)),cx=L(1250,640,m),cy=900;
    G(()=>{box(cx,cy,520,230,'#6F6A66',K,7,10);for(let i=0;i<5;i++)for(let j=0;j<2;j++)circ(cx-200+i*100,cy-50+j*100,9,'#B8B2AA',K,3);
      T('शिव धनुष',cx,cy,52,PAP,{f:'Mukta',w:700});for(let i=0;i<4;i++){const wx=cx-195+i*130;G(()=>{x.translate(wx,cy+140);x.rotate(-u*3*(m<1));circ(0,0,42,YEL,K,6);for(let k=0;k<4;k++){ln([0,0,Math.cos(k*.785)*40,Math.sin(k*.785)*40],4);ln([0,0,-Math.cos(k*.785)*40,-Math.sin(k*.785)*40],4)}circ(0,0,10,RED,K,3)})}});
    ln([cx-260,cy,cx-420,cy+30],4);for(let i=0;i<6;i++){const fx=cx-330-i*90;if(fx<60)continue;G(()=>{figure(fx,cy+40,.62,{c:[RED,GRN,IND][i%3],ph:u*8+i})})}
    ln([cx-260,cy,90,cy+30],3);
    const w=back(P(u,21.4,21.9));G(()=>{x.translate(540,300);x.scale(w,w);box(0,0,700,120,YEL,K,6,60);T('8 पहियों वाली लोहे की पेटी',0,4,50,K,{f:'Mukta',w:700,max:640})});
    const c=back(P(u,24.1,24.6));if(c>0)G(()=>{x.translate(540,1300);x.scale(c,c);card(0,0,720,240,PAP,RED);
      T(String(Math.round(5000*eo(P(u,24.1,25.2)))),0,-24,130,RED,{});T('लोग खींच रहे थे',0,76,50,K,{f:'Mukta',w:700})})});
  // F. Ram strings and breaks the bow 26.0 – 30.2
  a=ph(u,26.0,30.2,.3,.3);
  if(a>0)G(()=>{x.globalAlpha=a;const up=eo(P(u,26.1,27.0)),st=eio(P(u,27.6,29.0)),br=eo(P(u,29.3,30.1));
    if(st>0&&!br){x.globalAlpha=a*st*.5;const g=x.createRadialGradient(540,900,40,540,900,520);g.addColorStop(0,'rgba(240,179,35,.8)');g.addColorStop(1,'rgba(240,179,35,0)');x.fillStyle=g;x.fillRect(0,300,1080,1200);x.globalAlpha=a}
    bow(540,L(1150,900,up),1.15,st,br,-.04*up);
    if(br>0&&br<1){x.globalAlpha=a*(1-br);x.fillStyle='#FFF7DA';x.fillRect(0,0,1080,1920);x.globalAlpha=a;
      for(let i=0;i<14;i++){const an=i/14*6.283;ln([540+Math.cos(an)*60,900+Math.sin(an)*60,540+Math.cos(an)*(80+br*420),900+Math.sin(an)*(80+br*420)],8,i%2?RED:YEL)}}
    const t1=eo(P(u,26.1,26.5));x.globalAlpha=a*t1;T(st<.5?'राम ने धनुष उठाया…':'प्रत्यंचा चढ़ाई…',540,300,78,K,{st:8});
    const b=back(P(u,29.4,29.9));if(b>0)G(()=>{x.globalAlpha=a;x.translate(540,1400);x.rotate(-.05);x.scale(b,b);box(0,0,760,170,RED,K,8,20);T('धनुष टूट गया!',0,8,96,PAP)})});
  // G. no assembly, no varmala 30.2 – 33.1
  a=ph(u,30.2,33.1,.3,.35);
  if(a>0)G(()=>{x.globalAlpha=a;
    const R=[['न राजाओं की सभा',30.3,crown],['न वरमाला की होड़',31.5,null]];
    R.forEach(([s,t,ic],i)=>{const p=back(P(u,t-.1,t+.3));if(p<=0)return;const y=620+i*420;
      G(()=>{x.translate(540,y);x.scale(p,p);card(0,0,860,300,PAP,i?GRN:IND);
        if(i===0){crown(-250,-20,1.1,YEL)}else{x.beginPath();x.ellipse(-250,-20,80,90,0,0,7);x.lineWidth=16;x.strokeStyle=YEL;x.setLineDash([2,22]);x.lineCap='round';x.stroke();x.setLineDash([]);for(let k=0;k<12;k++){const an=k/12*6.283;circ(-250+Math.cos(an)*80,-20+Math.sin(an)*90,13,k%2?RED:YEL,K,3)}}
        const c=eo(P(u,t+.25,t+.5));if(c>0){x.globalAlpha=a*c;ln([-340,-110,L(-340,-160,c),L(-110,70,c)],14,RED);ln([-160,-110,L(-160,-340,c),L(-110,70,c)],14,RED);x.globalAlpha=a}
        T(s,110,-10,64,K,{max:560})})})});
  // H. Valmiki vs Ramcharitmanas 33.0 – 36.5
  a=ph(u,33.0,36.5,.3,.3);
  if(a>0)G(()=>{x.globalAlpha=a;T('तो स्वयंवर सभा कहाँ है?',540,260,72,K,{st:8});
    const l=back(P(u,33.1,33.5)),r=back(P(u,34.2,34.6));
    if(l>0)G(()=>{x.translate(300,850);x.scale(l,l);card(0,0,420,760,PAP,IND);T('वाल्मीकि',0,-290,66,IND);T('रामायण',0,-210,58,IND);
      ln([-150,-160,150,-160],4);T('वीर्यशुल्का',0,-90,48,K,{f:'Mukta',w:700});T('धनुष-भंग',0,-10,48,K,{f:'Mukta',w:700});T('बिना सभा',0,70,48,K,{f:'Mukta',w:700});bow(0,250,.33,1)});
    if(r>0)G(()=>{x.translate(780,850);x.scale(r,r);card(0,0,420,760,PAP,RED);T('तुलसीदास',0,-290,66,RED);T('रामचरितमानस',0,-210,48,RED,{max:340});
      ln([-150,-160,150,-160],4);T('भव्य स्वयंवर',0,-90,48,K,{f:'Mukta',w:700});T('सभा ✓',0,-10,48,GRN,{f:'Mukta',w:700});for(let i=0;i<3;i++)crown(-110+i*110,150,.7,[RED,IND,GRN][i]);T('दोनों पूज्य',0,270,44,K,{f:'Mukta',w:700})});
    x.globalAlpha=a*.9;T('स्रोत: वाल्मीकि रामायण, बालकांड सर्ग 66–67',540,1340,36,K,{f:'Mukta',w:500})});
  // I. CTA 36.4 – end
  a=ph(u,36.4,60,.3,.1);
  if(a>0)G(()=>{x.globalAlpha=a;lotus(540,880,2.2*back(P(u,36.4,37)));
    const c1=back(P(u,36.5,36.9)),c2=back(P(u,37.2,37.6));
    G(()=>{x.translate(320,360);x.scale(c1,c1);box(0,0,380,110,YEL,K,6,55);T('कमेंट करें',0,4,56,K,{f:'Mukta',w:700})});
    G(()=>{x.translate(760,360);x.scale(c2,c2);box(0,0,380,110,GRN,K,6,55);T('शेयर करें',0,4,56,PAP,{f:'Mukta',w:700})});
    const j=back(P(u,38.0,38.6));G(()=>{x.translate(540,1250);x.scale(j,j);card(0,0,860,240,PAP,RED);T('जय सियाराम!',0,8,120,RED)})});
  x.restore();frame(u)}

window.setT=t=>draw(t-D);
window.ready=Promise.all(['120px Rozha','700 50px Mukta','500 30px Mukta'].map(f=>document.fonts.load(f,'सीता स्वयंवर'))).then(()=>{draw(0);return true});
