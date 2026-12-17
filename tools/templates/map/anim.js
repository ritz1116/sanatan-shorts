// ---------- assemble ----------
const CH=charSVG();
const seaPat=`<pattern id="seaPat" width="120" height="70" patternUnits="userSpaceOnUse"><rect width="120" height="70" fill="#7EC4E2"/><path d="M10 20 q10 -7 20 0 q10 7 20 0" stroke="#B5E0F2" stroke-width="2" fill="none"/><path d="M70 52 q10 -7 20 0 q10 7 20 0" stroke="#B5E0F2" stroke-width="2" fill="none"/></pattern>`;
const landG=`<linearGradient id="landG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D8E3A8"/><stop offset=".45" stop-color="#C8DB94"/><stop offset=".7" stop-color="#E2D89C"/><stop offset="1" stop-color="#B9D48A"/></linearGradient>`;
let clouds='';for(let k=0;k<5;k++)clouds+=`<g class="cl" opacity=".85">${[[0,0,46],[-40,10,32],[42,12,34],[10,18,36]].map(([x,y,r])=>`<circle cx="${x}" cy="${y}" r="${r}" fill="#FFFFFF"/>`).join('')}</g>`;
let petals='';for(let k=0;k<42;k++)petals+=`<ellipse class="pt" rx="10" ry="6" fill="${['#F39C12','#F7C51E','#E8590C','#C0392B'][k%4]}"/>`;
const banner=(id,inner,y,h)=>`<g id="${id}" opacity="0"><rect x="60" y="${y}" width="960" height="${h}" rx="36" fill="#5a2a12" opacity=".3" transform="translate(5 8)"/><rect x="60" y="${y}" width="960" height="${h}" rx="36" fill="url(#bnG)" stroke="#7A1E12" stroke-width="6"/><rect x="76" y="${y+16}" width="928" height="${h-32}" rx="26" fill="none" stroke="#D9A441" stroke-width="2.5"/>${inner}</g>`;
const div=y=>`<g transform="translate(540 ${y})"><line x1="-230" y1="0" x2="-30" y2="0" stroke="#D9A441" stroke-width="2"/><line x1="30" y1="0" x2="230" y2="0" stroke="#D9A441" stroke-width="2"/><path d="M0 -10 l10 10 l-10 10 l-10 -10z" fill="#D9A441"/></g>`;
const intro=banner('intro',`<text x="540" y="200" font-family="Mukta" font-weight="500" font-size="42" fill="#5C1F0E" text-anchor="middle">Chalo, chhote bhakt ke saath</text><text x="540" y="320" font-family="Rozha" font-size="122" fill="url(#nmG)" stroke="#F3D27A" stroke-width="1.2" text-anchor="middle">१२ ज्योतिर्लिंग यात्रा</text>${div(356)}<text x="540" y="408" font-family="Mukta" font-weight="500" font-size="38" fill="#5C1F0E" text-anchor="middle">Kedarnath se Rameshwaram tak</text>`,130,320);
const outro=banner('outro',`<text x="540" y="200" font-family="Mukta" font-weight="500" font-size="40" fill="#5C1F0E" text-anchor="middle">12 Jyotirling darshan sampann</text><text x="540" y="320" font-family="Rozha" font-size="138" fill="url(#nmG)" stroke="#F3D27A" stroke-width="1.2" text-anchor="middle">हर हर महादेव</text>${div(356)}<text x="540" y="414" font-family="Rozha" font-size="54" fill="#B5400E" text-anchor="middle">ॐ नमः शिवाय</text><text x="540" y="470" font-family="Mukta" font-weight="700" font-size="38" fill="#7A3A1A" text-anchor="middle">@Sanatan-Adventures</text>`,130,380);
document.getElementById('svg').innerHTML=`<defs>${defs}${seaPat}${landG}<linearGradient id="bnG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFF9EC"/><stop offset="1" stop-color="#F6E6C4"/></linearGradient><linearGradient id="nmG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#C2410C"/><stop offset="1" stop-color="#7A1E12"/></linearGradient></defs>
<g id="map">${mapSVG}<g id="dots">${dots}</g><g id="icons">${icons}</g><g id="pins">${pins}</g></g>
<g id="clouds">${clouds}</g>
<g id="chw"><g id="chf">${CH}</g></g>
<g id="cards">${cards}</g>
${intro}${outro}<g id="pet">${petals}</g>`;
const $=id=>document.getElementById(id);
const dEl=[...document.querySelectorAll('.rd')],icEl=[...document.querySelectorAll('.ic')],pinEl=[...document.querySelectorAll('.pin')],pgEl=[...document.querySelectorAll('.pg')],cardEl=[...document.querySelectorAll('.card')],clEl=[...document.querySelectorAll('.cl')],ptEl=[...document.querySelectorAll('.pt')],flEl=[...document.querySelectorAll('.fl')],crayEl=[...document.querySelectorAll('.cray')];
const flagEls=FLAGS.map(id=>$(id)).filter(Boolean);
function win(t,a,b,fi=.3,fo=.3){if(t<a||t>b)return 0;return Math.min(ease((t-a)/fi),1-ease((t-(b-fo))/fo))}
// bhakt position on map
function bhakt(t){ // returns [x,y,moving,dir,legIndex,legFrac]
  if(t<ARR[0])return [STOPS[0].x,STOPS[0].y,0,1,-1,0];
  for(let i=0;i<STOPS.length;i++){if(t<DEP[i]||i==STOPS.length-1)return [STOPS[i].x,STOPS[i].y,0,1,i-1,1];
    const ta=DEP[i],tb=ARR[i+1];if(t<tb){const f=ease((t-ta)/(tb-ta));const p=legAt(LEGS[i],f);return [p[0],p[1],1,p[2]>=0?1:-1,i,f]}}
}
const ZM=2.35, AX=540, AY=1340, FIT=[560,880,1];
function camera(t){const b=bhakt(t);const fol=[b[0],b[1],ZM];
  let z0=ease((t-(T0-1.2))/1.2), z1=ease((t-ENDT)/ZO);
  const mix=(A,B,f)=>A.map((v,k)=>v+(B[k]-v)*f);
  let c=mix(FIT,fol,z0);c=mix(c,FIT,z1);
  const ax=AX, ay=FIT[1]+(AY-FIT[1])*(z0*(1-z1));
  return {cx:c[0],cy:c[1],z:c[2],ax,ay}}
let lastDir=1;
window.setT=function(t){
  const cm=camera(t);
  $('map').setAttribute('transform',`translate(${fx(cm.ax)} ${fx(cm.ay)}) scale(${cm.z.toFixed(4)}) translate(${fx(-cm.cx)} ${fx(-cm.cy)})`);
  // pins & icons appear in intro
  STOPS.forEach((s,i)=>{const a=ease((t-.35-i*.12)/.35);const pop=a<1?(.4+.6*a+Math.sin(a*Math.PI)*.25):1;
    pinEl[i].setAttribute('opacity',a.toFixed(2));pinEl[i].setAttribute('transform',`scale(${pop.toFixed(3)})`);
    icEl[i].setAttribute('opacity',a.toFixed(2));icEl[i].setAttribute('transform',`scale(${pop.toFixed(3)})`);
    const vis=t>=ARR[i]?ease((t-ARR[i])/.3):0;pgEl[i].setAttribute('opacity',(vis*(.55+.25*Math.sin(t*5))).toFixed(2));});
  // route dots
  const b=bhakt(t);
  DOTS.forEach((d,k)=>{let on=0;if(t>=ARR[d.i+1])on=1;else if(b[4]===d.i&&b[5]>=d.f)on=1;dEl[k].setAttribute('opacity',on)});
  // character
  const sx=cm.ax+(b[0]-cm.cx)*cm.z, sy=cm.ay+(b[1]-cm.cy)*cm.z;
  const chA=ease((t-(T0-.5))/.4)*(1-ease((t-ENDT-.2)/.5));
  if(b[2])lastDir=b[3];
  let amt=0;for(let k=-3;k<=3;k++){amt+=bhakt(t+k/30)[2]}amt/=7;
  const ph=t*2*Math.PI*1.9,sw=Math.sin(ph)*amt,bob=-Math.abs(Math.sin(ph))*10*amt;
  let nm=0;for(let i=0;i<STOPS.length;i++)nm=Math.max(nm,win(t,ARR[i]+.1,DEP[i],.25,.25));
  $('chw').setAttribute('transform',`translate(${fx(sx-48*(1-b[2]))} ${fx(sy+6)}) scale(${(.46).toFixed(3)})`);$('chw').setAttribute('opacity',chA.toFixed(2));
  $('chf').setAttribute('transform',`scale(${lastDir} 1)`);
  $('body').setAttribute('transform',`translate(0 ${fx(bob)})`);
  $('legF').setAttribute('transform',`rotate(${fx(-sw*26)})`);$('legB').setAttribute('transform',`rotate(${fx(sw*26)})`);
  $('armF').setAttribute('transform',`rotate(${fx(sw*28)})`);$('armB').setAttribute('transform',`rotate(${fx(-sw*12)})`);
  $('armF').setAttribute('opacity',(1-nm).toFixed(2));$('nam').setAttribute('opacity',nm.toFixed(2));
  $('eyesO').setAttribute('opacity',(1-nm).toFixed(2));$('eyesC').setAttribute('opacity',nm.toFixed(2));
  // cards
  cardEl.forEach((e,i)=>{const a=win(t,ARR[i]+.05,DEP[i]+.05,.3,.25);e.setAttribute('opacity',a.toFixed(3));const sc=.82+.18*a;e.setAttribute('transform',`translate(${fx(540*(1-sc))} ${fx(640*(1-sc)+(1-a)*60)}) scale(${sc.toFixed(3)})`)});
  crayEl.forEach(e=>e.setAttribute('transform',`translate(500 760) rotate(${(t*10).toFixed(1)})`));
  flagEls.forEach((e,k)=>e.setAttribute('transform',`skewY(${(5*Math.sin(t*4+k)).toFixed(2)})`));
  clEl.forEach((e,k)=>{const x=((k*260+t*22)%1500)-200,y=560+k*170;e.setAttribute('transform',`translate(${fx(x)} ${y}) scale(${.8+(k%3)*.25})`);e.setAttribute('opacity',(.75*(1-ease((t-(T0-1.2))/1))+.75*ease((t-ENDT)/ZO)).toFixed(2))});
  const ia=win(t,.1,T0-.5,.4,.4);$('intro').setAttribute('opacity',ia.toFixed(2));$('intro').setAttribute('transform',`translate(0 ${fx((1-ia)*-30)})`);
  const oa=ease((t-ENDT-ZO*.6)/.5);$('outro').setAttribute('opacity',oa.toFixed(2));$('outro').setAttribute('transform',`translate(0 ${fx((1-oa)*-30)})`);
  ptEl.forEach((e,k)=>{const st=ENDT+ZO*.6+(k*0.071)%1.6;if(t<st){e.setAttribute('opacity',0);return}const y=-20+(t-st)*(280+k*7%160),x=(k*211)%1080+40*Math.sin((t-st)*3+k);e.setAttribute('opacity',y<1700?1:0);e.setAttribute('transform',`translate(${fx(x)} ${fx(y)}) rotate(${fx((t-st)*200+k*30)})`)});
  return true};
window.DUR=DUR;window.ready=document.fonts.ready.then(()=>true);
