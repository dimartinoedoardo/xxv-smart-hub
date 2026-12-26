// Arco, l'assistente di XXV Hub: un portico di Portogruaro con braccia e gambe, disegnato a fumetto su canvas.
// Niente immagini: solo forme vettoriali mosse da molle, così ogni gesto si fonde nel successivo senza scatti.
// Unità: y verso l'alto, terra a 0, il personaggio è alto circa 1,75. L'aspetto (colori, trama, accessorio) lo sceglie lo studente.
(function(){
const S=Math.sin,C=Math.cos,PI=Math.PI,mix=(a,b,k)=>a+(b-a)*k,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const INK="#17130f",PAPER="#fffaf0";
const shade=(c,k)=>{const n=parseInt(c.slice(1),16);return "#"+[n>>16,n>>8&255,n&255].map(v=>Math.round(k<0?v*(1+k):v+(255-v)*k).toString(16).padStart(2,"0")).join("")};
// ---------- scelte dello studente ----------
const COLORI={verde:"#2fae74",blu:"#3767f0",azzurro:"#38b6e8",giallo:"#ffc21f",corallo:"#ff5a4e",mattone:"#c9603c",rosa:"#ff7fa6",ghiaccio:"#dfe6ec",notte:"#3b3f5c"};
const SCARPE={bianche:"#fffaf0",nere:"#2b2622",rosse:"#ef4b43",gialle:"#ffc21f",blu:"#3767f0",verdi:"#2fae74"};
const TRAME=["puntini","mattoni","righe","liscio"],ACCESSORI=["niente","occhiali","cuffie","cappellino","sciarpa","papillon"];
const BASE={c:"verde",s:"bianche",t:"puntini",a:"niente"};
const pulisci=o=>{o=o&&typeof o==="object"?o:{};return{c:COLORI[o.c]?o.c:BASE.c,s:SCARPE[o.s]?o.s:BASE.s,t:TRAME.includes(o.t)?o.t:BASE.t,a:ACCESSORI.includes(o.a)?o.a:BASE.a}};
// ---------- forme ----------
const poly=f=>{const p=new Path2D();f(p);return p};
const el=(x,y,a,b,r)=>poly(p=>p.ellipse(x,y,a,b==null?a:b,r||0,0,7));
const line=(...q)=>poly(p=>{p.moveTo(...q[0]);q.length===3?p.quadraticCurveTo(...q[1],...q[2]):q.slice(1).forEach(z=>p.lineTo(...z))});
function limb(a,m,b,r0,r1,rm){const N=20,L=[],R=[];rm=rm||(r0+r1)/2;let e=0;
  for(let i=0;i<=N;i++){const t=i/N,u=1-t,x=u*u*a[0]+2*u*t*m[0]+t*t*b[0],y=u*u*a[1]+2*u*t*m[1]+t*t*b[1];let dx=2*u*(m[0]-a[0])+2*t*(b[0]-m[0]),dy=2*u*(m[1]-a[1])+2*t*(b[1]-m[1]);const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const r=u*u*r0+2*u*t*rm+t*t*r1;L.push([x-dy*r,y+dx*r]);R.push([x+dy*r,y-dx*r]);e=Math.atan2(dy,dx)}
  return poly(p=>{L.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.arc(b[0],b[1],r1,e+PI/2,e-PI/2,true);R.reverse().forEach(q=>p.lineTo(...q));const s=Math.atan2(m[1]-a[1],m[0]-a[0]);p.arc(a[0],a[1],r0,s-PI/2,s+PI/2,true);p.closePath()})}
// arco tubolare: la curva tiene la lunghezza dell'arto. k (da -1 a 1) è il verso del gomito, animato: passa da un lato all'altro distendendosi
function joint(a,b,L,k){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.001,h=Math.min(Math.sqrt(Math.max(0,L*L-d*d))*.74,L*.55)*k;return [(a[0]+b[0])/2-dy/d*h,(a[1]+b[1])/2+dx/d*h]}
// porta ad arco: la firma di tutto (occhi, porticina, segni)
function door(x,y,w,h,r){r=Math.min(r==null?w*.55:r,w);const c=Math.max(y+h-w,y+r),t=Math.min(w,Math.max(.001,y+h-c));return poly(p=>{p.moveTo(x-w,c);p.lineTo(x-w,y+r);p.quadraticCurveTo(x-w,y,x-w+r,y);p.lineTo(x+w-r,y);p.quadraticCurveTo(x+w,y,x+w,y+r);p.lineTo(x+w,c);p.ellipse(x,c,w,t,0,0,PI);p.closePath()})}
// scarpa vista da davanti a di profilo senza salti: k = verso della punta
function shoe(F,k,sole){const a=Math.abs(k),t=.100+.160*a,h=.100+.012*a,s=k<0?-1:1,cs=C(F[2]*s),sn=S(F[2]*s),q=(x,y)=>{x*=s;const Y=y-.10;return [F[0]+x*cs-Y*sn,F[1]+.10+x*sn+Y*cs]};
  return poly(p=>{if(sole){p.moveTo(...q(-h-.004,.056));p.lineTo(...q(-h,.02));p.quadraticCurveTo(...q(-h,0),...q(-h+.025,0));p.lineTo(...q(t-.05,0));p.quadraticCurveTo(...q(t+.005,0),...q(t+.002,.056));p.closePath();return}
    p.moveTo(...q(-h,.02));p.quadraticCurveTo(...q(-h,0),...q(-h+.025,0));p.lineTo(...q(t-.05,0));p.quadraticCurveTo(...q(t+.005,0),...q(t,.062));p.bezierCurveTo(...q(t-.01,.135),...q(mix(.085,.14,a),mix(.175,.13,a)),...q(mix(.072,.090,a),.175));p.bezierCurveTo(...q(.066,.205),...q(.062,.235),...q(.030,.235));p.lineTo(...q(-.055,.235));p.bezierCurveTo(...q(-.115,.23),...q(-h-.012,.10),...q(-h,.02));p.closePath()})}
// mano: pugno morbido; open (0-1) allunga le dita
function hand(x,y,r,a,open,side){return poly(p=>{p.ellipse(x,y,r,r*.95,a,0,PI*2,true);p.closePath();const f=(an,l,w)=>{const c=C(a+an),s=S(a+an);p.addPath(limb([x+c*r*.35,y+s*r*.35],[x+c*r*.8,y+s*r*.8],[x+c*r*l,y+s*r*l],r*w,r*w*.94))};
  const o=cl(open,0,1);if(o>.04){f(-.50,mix(.55,1.72,o),.33);f(0,mix(.55,1.90,o),.34);f(.50,mix(.55,1.72,o),.33)}f(side*mix(1.1,1.42,o),mix(1.08,1.40,o),.35)})}
// ---------- disegno ----------
const f=(p,c,x)=>({p,f:c,...x}),o=(p,c,lw,x)=>({p,o:c,lw,d:1,...x}),d=(p,c,x)=>({p,f:c,d:1,...x});
// i tre archi del logo, stesse proporzioni di icon.svg: h = altezza, sx = quanto si stringe di lato quando si gira, a = rotazione
const TRE=(()=>{const q=[];for(const[x,y]of[[132,262],[256,202],[380,142]])q.push([(x-256)/282,(251-y)/282]);return poly(p=>{for(const[x,y]of q){p.moveTo(x-.1135,-.5);p.lineTo(x-.1135,y);p.arc(x,y,.1135,PI,0,true);p.lineTo(x+.1135,-.5)}})})();
const logo=(x,y,h,c,sx,a)=>{const q=new Path2D(),C0=C(a||0)*h,S0=S(a||0)*h,k=sx==null?1:sx;q.addPath(TRE,new DOMMatrix([C0*k,S0*k,-S0,C0,x,y]));return o(q,c,h*.135)};
const BODY=poly(p=>{p.moveTo(-.45,.50);p.bezierCurveTo(-.45,.44,-.41,.40,-.35,.40);p.lineTo(.35,.40);p.bezierCurveTo(.41,.40,.45,.44,.45,.50);p.lineTo(.45,1.18);p.bezierCurveTo(.45,1.43,.25,1.63,0,1.63);p.bezierCurveTo(-.25,1.63,-.45,1.43,-.45,1.18);p.closePath()});
function trama(t,c){const q=[];if(t==="puntini"){const m=new Path2D();for(let i=0;i<8;i++)for(let j=0;j<16;j++)m.addPath(el(.455-i*.052,.44+j*.070+(i%2)*.035,.0205*(1-i/8.4)*(1-.35*j/15)));q.push(d(m,shade(c,-.27),{clip:BODY}))}
  if(t==="mattoni"){const m=new Path2D();for(let j=0;j<11;j++){const y=.53+j*.112;m.moveTo(-.5,y);m.lineTo(.5,y);for(let i=-2;i<3;i++){const x=i*.26+(j%2)*.13;m.moveTo(x,y);m.lineTo(x,y+.112)}}q.push(o(m,shade(c,-.15),.016,{clip:BODY}))}
  if(t==="righe"){const m=new Path2D();for(let j=0;j<4;j++)m.rect(-.5,.47+j*.115,1,.055);q.push(d(m,shade(c,.62),{clip:BODY}))}return q}
function disegna(g,W,P,O){const T=O.dark,A=O.look,main=COLORI[A.c],sc=SCARPE[A.s],ink=INK,w=.034,F=O.festa||"",L=[],K=W/2.80,add=(s,z,m)=>L.push({s:s.filter(Boolean),w:z||0,m});
  const t=P.turn,at=Math.abs(t),M=P.M,B=P.B,ca=1-.10*at,cx=t*.030;
  // ---- gambe: prima quella lontana
  const leg=s=>{const Q=s<0?P.FL:P.FR,h=B(s*mix(.155,.06,at)+cx,.47),an=[Q[0]-S(Q[2])*.05*(P.fk[s<0?0:1]<0?-1:1),Q[1]+.165];add([f(limb(h,joint(h,an,.40,P.kn[s<0?0:1]),an,.050,.046),ink)],.001);const k=P.fk[s<0?0:1];add([f(shoe(Q,k),sc)],w);add([d(shoe(Q,k,1),sc===PAPER||sc==="#fffaf0"?main:PAPER)],0)};
  // ---- braccia
  const arm=s=>{const H=s<0?P.HL:P.HR,a=B(s*.464+t*(s<0?.36:-.20)*1+cx,.80),m=joint(a,H,.50,P.el[s<0?0:1]),an=Math.atan2(H[1]-m[1],H[0]-m[0]);add([f(limb(a,m,H,mix(.034,.047,Math.min(1,at*2)),.044,.047),ink)],.001);add([f(hand(H[0],H[1],.096,an,s<0?P.oL:P.oR,-s),PAPER)],w)};
  const farS=t>=0?1:-1,back=P.back; // braccio lontano dietro al corpo solo quando è girato
  if(F==="pasqua"){const e=(q,b,r)=>limb([q*.15-t*.08,1.50],[q*.22+P.sway*.4-t*.12,1.82],[q*(.17+b)+P.sway-t*.12,2.03-b*.5],.075-r,.055-r*.8,.112-r);add([f(e(-1,.02,0),PAPER),f(e(1,.13,0),PAPER)],w,1);add([d(e(-1,.02,.046),"#ff9db0"),d(e(1,.13,.046),"#ff9db0")],0,1)}
  if(back)arm(farS);
  leg(farS);leg(-farS);
  // ---- corpo: faccia davanti più lo spessore del muro, che si vede quando si gira
  const tr=(p,x)=>{const q=new Path2D();q.addPath(p,new DOMMatrix([ca,0,0,1,cx+(x||0),0]));return q},side=-t*.135;
  const slab=[];for(let i=1;i<=5;i++)slab.push(f(tr(BODY,side*i/5),shade(main,-.34)));if(at>.03)add(slab,w,1);
  // cuffie: la fascia segue l'arco a metà dello spessore del muro, quindi sta dietro alla faccia; i padiglioni sono fissati ai due fianchi
  const cuf=A.a==="cuffie"&&!F,cufX=cx+side*.5,cufC=A.c==="corallo"?"#3767f0":"#ff5a4e",pad=s=>{const near=s!==farS,x=cufX+s*(.522*ca+(near?-.03*at:.012*at)),r=.074+(near?.030:-.012)*at;add([f(door(x,1.02,r,.29,.066),cufC)],w,1);if(near||at<.4)add([logo(x+.002,1.165,.112*(near?1+.25*at:1),PAPER,near?.84+.16*at:.84-.3*at)],0,1)};
  if(cuf){add([f(poly(p=>{p.ellipse(cufX,1.18,.538*ca,.538,0,0,PI);p.lineTo(cufX-.538*ca,1.10);p.lineTo(cufX-.446*ca,1.10);p.lineTo(cufX-.446*ca,1.18);p.ellipse(cufX,1.18,.446*ca,.446,0,PI,0,true);p.lineTo(cufX+.446*ca,1.10);p.lineTo(cufX+.538*ca,1.10);p.closePath()}),PAPER)],w,1);pad(farS)}
  add([f(tr(BODY),main)],w,1);const fr=tr(BODY),mv=q=>({...q,p:tr(q.p),clip:q.clip?fr:undefined});
  add([...trama(A.t,main).map(mv),d(tr(poly(p=>{p.moveTo(-.352,.98);p.bezierCurveTo(-.352,1.25,-.29,1.43,-.125,1.525);p.quadraticCurveTo(-.10,1.535,-.105,1.51);p.quadraticCurveTo(-.115,1.485,-.145,1.468);p.bezierCurveTo(-.27,1.385,-.310,1.22,-.310,.98);p.quadraticCurveTo(-.310,.955,-.331,.955);p.quadraticCurveTo(-.352,.955,-.352,.98);p.closePath()})),shade(main,A.c==="ghiaccio"?.8:.45)),
    d(door(cx+t*.15,.386,.088*(1-.18*at),.279,.001),ink)],0,1);
  if(cuf)pad(-farS);
  // ---- viso
  const fx=cx+(P.ex*.045+t*.215),fy=1.215+P.ey*.035+P.hy,big=F==="estate";
  const E=[];for(const s of[-1,1]){const far=Math.max(0,s*t),ws=1-.34*far,wd=1+P.wide*(s>0?.16:.05),ew=.122*ws*wd,eh=.27*wd,ex=fx+s*(.140-.012*at)*(1-.12*far),bt=fy-eh*.5,hk=P.hk,op=P.open*(1-sm(.15,.5,hk));
    if(P.brow>.02){const u=P.brow*(s>0?1:.4)*.06+(A.a==="occhiali"&&!F?.045:0);E.push(o(line([ex-ew*.8,bt+eh*1.17+u],[ex,bt+eh*1.30+u*1.25],[ex+ew*.8,bt+eh*1.17+u]),ink,.034*Math.min(1,P.brow*3)))}
    if(big);else if(hk>.5){const k=sm(.5,1,hk);E.push(o(poly(p=>{const y=bt+eh*.26,a=eh*.62*k;p.moveTo(ex-ew*.86,y);p.bezierCurveTo(ex-ew*.74,y+a,ex+ew*.74,y+a,ex+ew*.86,y)}),ink,.044))}
    else if(op<.13)E.push(o(line([ex-ew*.8,bt+eh*.36],[ex,bt+eh*.27],[ex+ew*.8,bt+eh*.36]),ink,.042));
    else{const e=door(ex,bt+eh*.12*(1-op),ew,eh*op,ew*.75),r=ew*.60*(1-.10*P.wide),px=ex+P.ex*ew*.38+t*ew*.12,py=bt+eh*.47+P.ey*eh*.20;E.push(o(e,ink,.058),d(e,"#fffdf8"),d(el(px,py,r,r*1.16),ink,{clip:e}),d(el(px-r*.34,py+r*.44,r*.32),"#fff",{clip:e}))}
    E.push(d(el(ex+s*ew*.98,bt-eh*.215,.054*ws,.032),shade(main,A.c==="ghiaccio"||A.c==="giallo"?-.13:-.17)))}
  const mw=.092*(1-.16*at)*(1-.55*P.oh),mx=fx+t*.012,my=fy-.215-(A.a==="occhiali"&&!F?.030:0),mo=Math.max(P.mo,P.oh*.42);
  if(mo>.07){const m=poly(p=>{const u=.014*(1-P.oh);p.moveTo(mx-mw,my+u);p.quadraticCurveTo(mx,my-u+P.oh*.05,mx+mw,my+u);p.bezierCurveTo(mx+mw*1.0,my-.165*mo,mx-mw*1.0,my-.165*mo,mx-mw,my+u);p.closePath()});E.push(o(m,ink,.034),d(m,"#6d1f22"));if(P.oh<.5)E.push(d(el(mx+mw*.10,my-.132*mo,mw*.62,.052*mo+.004),"#ff7f7a",{clip:m}))}
  else E.push(o(line([mx-mw*.80,my+.020*P.smile],[mx+mw*.08,my-.058*P.smile],[mx+mw*.80,my+.030*P.smile]),ink,.034));
  add(E,0,1);
  // ---- accessorio scelto dallo studente (nelle feste lascia il posto a quello della festa)
  const top=(x,y)=>[cx+x*ca,y];
  if(!F){
    if(A.a==="occhiali"){const G=[],H=[],c=A.c==="giallo"?"#ef4b43":"#ffc21f",R=s=>{const far=Math.max(0,s*t);return el(fx+s*.154*(1-.12*far),fy+.012,.152*(1-.30*far),.160)},asta=s=>line([fx+s*.306*(1-.20*Math.max(0,s*t)),fy+.045],[cx+s*.40*ca,fy+.058],[cx+s*.445*ca,fy+.050]);
      for(const s of[-1,1])if(s*t<.45){G.push(o(asta(s),ink,.066));H.push(o(asta(s),c,.026))}for(const s of[-1,1]){G.push(o(R(s),ink,.082));H.push(o(R(s),c,.034))}add([...G,...H],0,1);for(const s of[-1,1])if(s*t<.25){const x=mix(fx+s*.306,cx+s*.44*ca,.52);add([f(door(x,fy+.005,.050,.092,.022),c)],w*.7,1);add([logo(x,fy+.051,.062,INK,.95)],0,1)}}
    if(A.a==="cappellino"){const c=A.c==="corallo"||A.c==="mattone"?"#3767f0":"#ef4b43",v=t*.30;add([f(tr(poly(p=>{p.moveTo(-.425,1.425);p.bezierCurveTo(-.41,1.63,-.23,1.765,P.lag*.4,1.765);p.bezierCurveTo(.23,1.765,.41,1.63,.425,1.425);p.quadraticCurveTo(0,1.50,-.425,1.425);p.closePath()})),c)],w,1);add([-1,1].map(q=>o(tr(line([q*.05+t*.06,1.755],[q*.21+t*.13,1.66],[q*.235+t*.13,1.48])),shade(c,-.25),.020)).concat([logo(cx+t*.20,1.600,.165,PAPER,1-.28*at),d(el(cx+P.lag*.4,1.77,.036,.026),shade(c,-.25))]),0,1);
      add([f(limb([cx+mix(-.30,t>0?-.06:-.74,at),mix(1.450,t>0?1.462:1.395,at)],[cx+t*.36,mix(1.375,1.445,at)],[cx+mix(.30,t>0?.74:.06,at),mix(1.450,t>0?1.395:1.462,at)],.032,.032,.052),shade(c,-.12))],w,1)}
    if(A.a==="papillon"){const x=cx+t*.17,y=.780,c=A.c==="corallo"?"#ffc21f":"#ef4b43";add([f(poly(p=>{p.moveTo(x,y);p.bezierCurveTo(x-.05,y+.09,x-.16,y+.10,x-.155,y+.02);p.bezierCurveTo(x-.15,y-.02,x-.15,y-.03,x-.155,y-.05);p.bezierCurveTo(x-.16,y-.11,x-.05,y-.08,x,y);p.bezierCurveTo(x+.05,y+.09,x+.16,y+.10,x+.155,y+.02);p.bezierCurveTo(x+.15,y-.02,x+.15,y-.03,x+.155,y-.05);p.bezierCurveTo(x+.16,y-.11,x+.05,y-.08,x,y);p.closePath()}),c),f(el(x,y,.040,.048),shade(c,-.18))],w*.85,1);add([logo(x-.096,y-.012,.082,PAPER,.92),logo(x+.100,y-.012,.082,PAPER,.92)],0,1)}
    if(A.a==="sciarpa"){const c=A.c==="corallo"||A.c==="mattone"?"#ffc21f":"#ef4b43";coda(L,P,c,w);add([f(tr(limb([-.445,.835],[0,.735],[.445,.835],.058,.058,.070)),c)],w,1);add([o(tr(line([-.40,.872],[0,.782],[.40,.872])),shade(c,.35),.020)],0,1)}}
  FESTE[F]&&FESTE[F]({add,P,cx,ca,t,at,tr,fx,fy,w,main});
  // ---- lente: esce dalla mano e arriva davanti all'occhio
  const near=()=>{if(!back)arm(farS);arm(-farS)};
  if(P.lens>.03){if(!back||farS<0)arm(-1);const k=cl(P.lens,0,1),H=P.HR,e0=B(fx+.146,fy+.004),q=sm(0,1,k),x=mix(H[0]-.02,e0[0],q),y=mix(H[1]+.30,e0[1],q),r=.205*mix(.72,1,q)*sm(0,.25,k),an=Math.atan2(H[1]-y,H[0]-x),e=[x+C(an)*(r+.03),y+S(an)*(r+.03)],col="#ffcf33",ey=door(x,y-.115,.104,.235,.08),a=B(.464-t*.20+cx,.80),m=joint(a,H,.50,P.el[1]);
    add([f(limb(a,m,H,.047,.044),ink)],.001);add([f(limb(e,[(e[0]+H[0])/2,(e[1]+H[1])/2],[H[0]+C(an)*.07,H[1]+S(an)*.07],.028,.038),col),f(el(x,y,r+.032),col)],w);
    const cc=el(x,y,r);add([d(cc,"#eaf5fa"),...(P.open<.3?[o(line([x-.09,y-.01],[x,y-.05],[x+.09,y-.01]),ink,.036,{clip:cc})]:[o(ey,ink,.050,{clip:cc}),d(ey,"#fffdf8",{clip:cc}),d(el(x+P.ex*.040,y+P.ey*.035,.062,.073),ink,{clip:cc}),d(el(x+P.ex*.040-.022,y+P.ey*.035+.030,.020),"#fff",{clip:cc})]),o(poly(p=>p.arc(x,y,r*.80,PI*.62,PI*.90)),"#fff",.028)],0);add([f(hand(H[0],H[1],.092,an+PI*.5,0,1),PAPER)],w)}
  else near();
  // ---------- su carta: ombra, bordo adesivo (tema scuro), contorni, colori ----------
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height);const Z=O.zoom||1;
  if(O.peek)g.setTransform(K*Z,0,0,-K*Z,g.canvas.width/2,g.canvas.height+1.02*K*Z);else if(O.head)g.setTransform(K*Z,0,0,-K*Z,W/2-(B(cx,1.20)[0])*K*Z,W*.56+B(cx,1.20)[1]*K*Z);else g.setTransform(K,0,0,-K,g.canvas.width/2,W*.905);
  g.lineJoin=g.lineCap="round";const pen=(m,fn)=>{if(!m)return fn();g.save();g.transform(M.a,M.b,M.c,M.d,M.e,M.f);fn();g.restore()};
  if(!O.head&&!O.peek){g.fillStyle=T?"rgba(0,0,0,.5)":"rgba(23,19,15,.13)";g.beginPath();g.ellipse(P.x*.6,-.012,.42*(1-P.air*.9),.040*(1-P.air*.8),0,0,7);g.fill()}
  if(T&&!O.head){g.strokeStyle=g.fillStyle=PAPER;for(const l of L)if(l.w>0)pen(l.m,()=>{for(const q of l.s){g.lineWidth=2*(l.w+.050);g.stroke(q.p);g.fill(q.p)}})}
  for(const l of L)pen(l.m,()=>{if(l.w>0){g.strokeStyle=ink;g.lineWidth=l.w*2;for(const q of l.s)if(!q.d)g.stroke(q.p)}
    for(const q of l.s){if(q.clip){g.save();g.clip(q.clip)}if(q.o){g.strokeStyle=q.o;g.lineWidth=q.lw;g.stroke(q.p)}else{g.fillStyle=q.f;g.fill(q.p)}if(q.clip)g.restore()}});
  if(!O.head)segni(g,P,T,F==='natale'||F==='pasqua'?2:F==='lavoro'||F==='autunno'||F==='epifania'||(!F&&A.a==='cappellino')||cuf?1:0)}
// code della sciarpa: una catena con peso e vento
function coda(L,P,c,w){const p=P.chain;if(!p)return;const tail=k=>{const q=p.map((z,i)=>[z[0]+k*i*.030,z[1]-k*i*.012]),l=[],r=[];q.forEach((z,i)=>{const e=q[Math.min(i+1,q.length-1)],s=q[Math.max(i-1,0)],dx=e[0]-s[0],dy=e[1]-s[1],n=Math.hypot(dx,dy)||1,W=mix(.045,.078,i/(q.length-1));l.push([z[0]-dy/n*W,z[1]+dx/n*W]);r.push([z[0]+dy/n*W,z[1]-dx/n*W])});const a=[...l,...r.reverse()];return poly(g=>{g.moveTo((a[0][0]+a[a.length-1][0])/2,(a[0][1]+a[a.length-1][1])/2);a.forEach((z,i)=>{const n=a[(i+1)%a.length];g.quadraticCurveTo(...z,(z[0]+n[0])/2,(z[1]+n[1])/2)});g.closePath()})};L.push({s:[f(tail(1),shade(c,-.2))],w},{s:[f(tail(-.4),c)],w});const a=p[3],b=p[4],n=Math.atan2(b[1]-a[1],b[0]-a[0]);L.push({s:[logo(mix(a[0],b[0],.45)-.015,mix(a[1],b[1],.45)+.006,.112,PAPER,.95,n+PI/2)],w:0})}
// ---------- feste: ogni tema ha il suo accessorio ----------
const FESTE={
 // tre pezzi, ognuno col suo contorno: la punta che ricade, il cappello, il bordo di pelo. Il pon-pon resta lontano dal bordo
 natale({add,P,tr,cx,t,at,w}){const s=P.sway,c="#e23b3b",e=[.60+s*1.3,1.665-Math.abs(s)*.2];
  add([f(tr(limb([.06,1.86],[.47+s*.5,2.03],e,.150,.050,.098)),shade(c,-.17))],w,1);
  add([f(tr(el(e[0]+.015,e[1]-.055,.088)),PAPER)],w,1);
  add([f(tr(poly(p=>{p.moveTo(-.405,1.46);p.bezierCurveTo(-.37,1.72,-.22,1.98,.06,2.005);p.bezierCurveTo(.22,2.01,.30,1.93,.315,1.82);p.bezierCurveTo(.34,1.70,.39,1.58,.405,1.46);p.closePath()})),c)],w,1);
  add([d(tr(poly(p=>{p.moveTo(-.30,1.60);p.bezierCurveTo(-.24,1.76,-.14,1.88,.01,1.93);p.bezierCurveTo(-.09,1.85,-.17,1.74,-.215,1.60);p.closePath()})),shade(c,.28))],0,1);
  add([logo(cx+.030+t*.12,1.715,.185,PAPER,1-.22*at)],0,1);
  add([f(tr(limb([-.445,1.435],[0,1.545],[.445,1.435],.068,.068,.072)),PAPER)],w,1);
  add([o(tr(line([-.27,1.462],[-.235,1.487],[-.195,1.483])),"#d9d2c4",.020),o(tr(line([-.02,1.470],[.02,1.492],[.06,1.480])),"#d9d2c4",.020),o(tr(line([.22,1.470],[.255,1.480],[.29,1.458])),"#d9d2c4",.020)],0,1)},
 // fazzoletto della Befana: incornicia il viso e si annoda sotto al mento
 epifania({add,P,tr,cx,ca,t,w}){const c="#a63a7c",v=t*.13,k=[t*.15,.795],s=P.sway;
  add([f(tr(limb([k[0]-.02,k[1]],[k[0]-.09,k[1]-.06],[k[0]-.15+s,k[1]-.15],.034,.040,.056)),shade(c,-.16)),f(tr(limb([k[0]+.02,k[1]],[k[0]+.09,k[1]-.06],[k[0]+.13+s,k[1]-.17],.034,.040,.056)),shade(c,-.16))],w,1);
  add([f(tr(poly(p=>{p.moveTo(-.485,1.14);p.bezierCurveTo(-.485,1.47,-.27,1.68,0,1.68);p.bezierCurveTo(.27,1.68,.485,1.47,.485,1.14);p.bezierCurveTo(.47,.95,.28,.83,k[0]+.04,k[1]-.045);p.lineTo(k[0]-.04,k[1]-.045);p.bezierCurveTo(-.28,.83,-.47,.95,-.485,1.14);p.closePath();
    p.moveTo(v-.372,1.20);p.bezierCurveTo(v-.372,1.00,v-.18,.868,v,.868);p.bezierCurveTo(v+.18,.868,v+.372,1.00,v+.372,1.20);p.bezierCurveTo(v+.372,1.40,v+.21,1.548,v,1.548);p.bezierCurveTo(v-.21,1.548,v-.372,1.40,v-.372,1.20);p.closePath()})),c)],w,1);
  add([[-.425,1.19,1.35],[-.335,1.455,.78],[0,1.614,0],[.335,1.455,-.78],[.425,1.19,-1.35]].map(q=>logo(cx+q[0]*ca+v*.4,q[1],.088,"#ffd23f",1,q[2])),0,1);
  add([f(tr(el(k[0],k[1]-.005,.058,.050)),shade(c,.12))],w,1)},
 carnevale({add,P,cx,t,at,fx,fy,w}){const a=.40*(1-.08*at),z=fx,q=fy+.01,l=cx-t*.02;add([f(poly(p=>{p.moveTo(z,q+.120);p.bezierCurveTo(z+.12,q+.215,z+a*.75,q+.215,mix(z,l,.5)+a+.03,q+.18);p.bezierCurveTo(mix(z,l,.5)+a+.03,q-.06,z+a*.55,q-.22,z+.03,q-.10);p.quadraticCurveTo(z,q-.085,z-.03,q-.10);p.bezierCurveTo(z-a*.55,q-.22,mix(z,l,.5)-a-.03,q-.06,mix(z,l,.5)-a-.03,q+.18);p.bezierCurveTo(z-a*.75,q+.215,z-.12,q+.215,z,q+.120);p.closePath()}),"#7a4bd1",{hole:1})],w,1);const R=[["#ffd23f",.20],["#ff5a4e",.27],["#38b6e8",.33]];const hx=mix(z,l,.5)+a*.86;R.forEach(([c,h],i)=>add([f(limb([hx-.02,q+.15],[hx+.10+i*.05,q+.22+h*.5],[hx+.02+i*.09+P.sway,q+.20+h],.020,.012,.052),c)],w*.7,1));
   add([logo(mix(z,l,.5)-.335*(1-.1*at),q+.075,.092,"#ffd23f",1-.25*Math.max(0,-t))],0,1);
   // gli occhi restano sopra la maschera
   for(const s of[-1,1]){const far=Math.max(0,s*t),ew=.112*(1-.34*far),ex=z+s*.140*(1-.12*far),hk=P.hk,op=P.open*(1-sm(.15,.5,hk));if(hk>.5||op<.13)add([o(line([ex-ew*.85,q-.02],[ex,q+(hk>.5?.10:-.05)],[ex+ew*.85,q-.02]),PAPER,.044)],0,1);else{const e=door(ex,q-.125,ew,.245*op+.005,ew*.75);add([o(e,INK,.050),d(e,"#fffdf8"),d(el(ex+P.ex*ew*.38+t*ew*.12,q-.005+P.ey*.05,ew*.60,ew*.70),INK,{clip:e}),d(el(ex+P.ex*ew*.38+t*ew*.12-ew*.2,q+.028+P.ey*.05,ew*.19),"#fff",{clip:e})],0,1)}}},
 pasqua(){},
 italia({add,cx,t,w}){const x=cx+.245*(1-.3*Math.max(0,t))+t*.08,y=.79;add([f(poly(p=>{p.moveTo(x-.045,y-.06);p.lineTo(x-.095,y-.25);p.lineTo(x-.045,y-.215);p.lineTo(x-.005,y-.26);p.lineTo(x+.012,y-.08);p.closePath()}),"#1f9d55"),f(poly(p=>{p.moveTo(x+.045,y-.06);p.lineTo(x+.095,y-.25);p.lineTo(x+.045,y-.215);p.lineTo(x+.005,y-.26);p.lineTo(x-.012,y-.08);p.closePath()}),"#e23b3b"),f(el(x,y,.120),"#e23b3b")],w*.8,1);add([d(el(x,y,.082),PAPER),d(el(x,y,.044),"#1f9d55")],0,1)},
 lavoro({add,P,tr,cx,t,at,w}){const c="#ffc21f";add([f(tr(poly(p=>{p.moveTo(-.42,1.43);p.bezierCurveTo(-.42,1.68,-.22,1.82,0,1.82);p.bezierCurveTo(.22,1.82,.42,1.68,.42,1.43);p.closePath()})),c)],w,1);add([o(tr(line([-.17+t*.08,1.76],[-.24+t*.08,1.64],[-.25+t*.08,1.50])),shade(c,-.25),.030),o(tr(line([.17+t*.08,1.76],[.24+t*.08,1.64],[.25+t*.08,1.50])),shade(c,-.25),.030)],0,1);add([logo(cx+t*.18,1.640,.170,INK,1-.28*at)],0,1);add([f(tr(limb([-.49+Math.min(0,t)*.10,1.425],[0,1.49],[.49+Math.max(0,t)*.10,1.425],.042,.042)),c)],w,1)},
 estate({add,fx,fy,t,w}){const g=s=>{const far=Math.max(0,s*t);return door(fx+s*.160*(1-.10*far),fy-.135,.148*(1-.28*far),.245,.10)};add([f(limb([fx-.315,fy+.065],[fx,fy+.095],[fx+.315,fy+.065],.024,.024),INK),f(g(-1),INK),f(g(1),INK)],.012,1);add([o(line([fx-.235,fy-.03],[fx-.180,fy+.060]),"#fff",.024),logo(fx+.215*(1-.12*Math.max(0,t)),fy-.055,.080,"#fff",1-.25*Math.max(0,t))],0,1)},
 autunno({add,P,cx,t,w}){const foglia=(x,y,a,k,c)=>{const q=(u,v)=>[x+(u*C(a)-v*S(a))*k,y+(u*S(a)+v*C(a))*k];add([f(limb(q(-.09,-.01),q(-.04,0),q(.04,0),.014,.014),"#7b4a22"),f(poly(p=>{p.moveTo(...q(0,0));p.bezierCurveTo(...q(.05,.15),...q(.24,.17),...q(.40,.02));p.bezierCurveTo(...q(.26,-.12),...q(.08,-.13),...q(0,0));p.closePath()}),c)],w,1);add([o(line(q(.05,.005),q(.18,.03),q(.31,.02)),shade(c,-.3),.020),o(line(q(.15,.022),q(.18,.05),q(.20,.085)),shade(c,-.3),.016),o(line(q(.17,.022),q(.21,-.01),q(.23,-.050)),shade(c,-.3),.016)],0,1)};const s=P.sway,x=cx-t*.06;foglia(x-.02,1.625,2.62-s,.78,"#e0a526");foglia(x+.02,1.630,.52-s*1.4,.95,"#e8702b")},
 patrono({add,P,tr,cx,t,w}){const x=cx+t*.17,c="#f0b429",s=P.sway*1.3,y=.825;add([f(tr(limb([-.445,.885],[0,.785],[.445,.885],.034,.034,.036)),"#c0392b")],w,1);add([f(el(x+s,y-.148,.028),shade(c,-.3)),f(poly(p=>{p.moveTo(x-.028,y);p.bezierCurveTo(x-.080,y-.02,x-.060+s*.6,y-.09,x-.098+s,y-.128);p.quadraticCurveTo(x+s,y-.152,x+.098+s,y-.128);p.bezierCurveTo(x+.060+s*.6,y-.09,x+.080,y-.02,x+.028,y);p.closePath()}),c)],w*.85,1);add([logo(x+s*.6,y-.078,.074,shade(c,-.55),1,s*.6)],0,1)}};
// ---------- segni da fumetto ----------
function segni(g,P,T,cop){const c=T?PAPER:INK,hx=P.top[0],hy=P.top[1],m=P.mk;g.strokeStyle=c;g.lineCap="round";g.globalAlpha=1;
  if(P.mPensa>.05)for(let i=0;i<3;i++){const k=(P.t*1.1+3-i*.26)%2.0,a=sm(0,.22,k)*(1-sm(1.45,1.72,k))*P.mPensa;if(a<.03)continue;const x=hx+.47+.04*cop+i*.135,y=hy-.10+i*.055-(1-a)*.05,H=(.05+i*.035)*a,r=.036;g.lineWidth=.036;g.beginPath();g.moveTo(x-r,y);g.lineTo(x-r,y+H);g.arc(x,y+H,r,PI,0,true);g.lineTo(x+r,y);g.stroke()}
  if(m==="esulta"&&P.air>.03&&cop<2){const a=P.air/.26;g.lineWidth=.030;for(let i=0;i<5;i++){const an=PI*(.28+.44*i/4),r0=.62+.12*cop+.09*a,r1=r0+.12*a*(i%2?.65:1);g.beginPath();g.moveTo(hx+C(an)*r0,hy-.45+S(an)*r0);g.lineTo(hx+C(an)*r1,hy-.45+S(an)*r1);g.stroke()}}
  if(m==="saluta"&&P.oR>.8&&P.wv>0){g.lineWidth=.028;const q=1;g.globalAlpha=sm(.25,.7,P.wv);for(let i=0;i<2;i++){const r=.285+i*.075,b=q>0?-.35:PI-.45;g.beginPath();g.arc(P.HR[0],P.HR[1]+.03,r,b,b+.8);g.stroke()}g.globalAlpha=1}
  if(P.corsa>.3){g.lineWidth=.026;const k=P.turn>0?-1:1;for(let i=0;i<2;i++){const q=(P.t*1.9+i*.5)%1;g.globalAlpha=(1-q)*.9*P.corsa;g.beginPath();g.moveTo(P.x+k*(.38+q*.22),.07+i*.10);g.lineTo(P.x+k*(.48+q*.30),.07+i*.10);g.stroke()}g.globalAlpha=1}
  if(m==="dorme"){for(let i=0;i<3;i++){const q=((P.t*.34+i/3)%1),s=.035+q*.045,x=hx+.40+.05*cop+q*.34+S(q*7+i)*.03,y=hy-.12+q*.44;g.globalAlpha=sm(0,.15,q)*(1-sm(.7,1,q));g.lineWidth=.028;g.beginPath();g.moveTo(x-s,y+s);g.lineTo(x+s,y+s);g.lineTo(x-s,y-s);g.lineTo(x+s,y-s);g.stroke()}g.globalAlpha=1}}
// ---------- comportamento ----------
const UP=.10,DUR={saluta:2.5,sbircia:3.9,esulta:1.9,balla:3.4,capriola:1.0};
class Rig{constructor(){this.c={};this.t=Math.random()*9;this.st="idle";this.s0=this.t;this.nb=this.t+1.2;this.bl=-9;this.ng=this.t+.8;this.gl=[0,0,0];this.act=0;this.px=this.py=0;this.ch=[...Array(5)].map((_,i)=>[-.30-i*.05,1-i*.11]);this.pv=this.ch.map(q=>q.slice());this.bk=false}
 sp(n,to,fr,z,dt){const c=this.c[n]||(this.c[n]={x:to,v:0}),w=fr*6.2832,m=Math.max(1,Math.ceil(dt/.006)),h=dt/m;for(let i=0;i<m;i++){c.v+=(-w*w*(c.x-to)-2*z*w*c.v)*h;c.x+=c.v*h}return c.x}
 set(s){if(this.st!==s||DUR[s]){this.st=s;this.s0=this.t}}
 step(dt){dt=cl(dt,0,.05);this.t+=dt;const t=this.t,still=calm();if(DUR[this.st]&&t-this.s0>DUR[this.st])this.set(this.base||"idle");const s=this.st,u=t-this.s0;
  const G={x:0,y:0,jq:1,sq:1+S(t*2.3)*.009,lean:0,turn:0,ex:0,ey:0,hy:0,wide:0,happy:0,mo:0,oh:0,smile:1,brow:0,lens:0,HL:[-.575,.53+S(t*2.3-.8)*.012],HR:[.575,.53+S(t*2.3-.8)*.012],oL:0,oR:0,FL:[-.165,0,0],FR:[.165,0,0],fq:3.4,z:.60,wv:0,spin:0,pensa:0,corsa:0};
  if(t>this.ng){this.ng=t+1.1+Math.random()*2.2;const r=Math.random(),q=Math.random()<.5?-1:1;this.gl=r<.35?[0,0,0]:r<.72?[q*(.5+Math.random()*.5),Math.random()*1.2-.5,.24]:[q,.1,.52]}
  const L=this.act?[this.px,this.py,Math.abs(this.px)*.45]:this.gl;G.ex=L[0];G.ey=L[1];G.turn=Math.sign(L[0])*L[2];G.lean=-L[0]*.022;let mk="";
  if(s==="saluta"){const w=S(u*12.5);G.wv=C(u*12.5);G.HR=[.74+w*.09,1.36-Math.abs(w)*.02];G.oR=1;G.lean=-.055;G.mo=u<1.9?.8:0;G.happy=u>.35&&u<1.6?1:0;G.ex=.1;G.ey=0;G.turn=.06;G.brow=1;G.fq=4.4;mk=s}
  else if(s==="pensa"){const w=S(u*1.3);G.HR=[.205,.985+S(u*5)*.010];G.HL=[-.13,.70];G.turn=.20+.14*w;G.ex=.8*w;G.ey=.95;G.lean=.035*w;G.smile=.15;G.brow=1;G.wide=.25;G.oh=u%3.4>2.7?1:0;G.FR=[.180,0,Math.max(0,S(u*9))*.40];G.pensa=1;mk=s}
  else if(s==="legge"){const w=S(u*2.6);G.ey=-1;G.ex=this.act?this.px:w*.6;G.lean=.045*w;G.hy=-.045;G.sq=.978;G.wide=.35;G.brow=.6;G.turn=.12*w;G.HL=[-.50,.40];G.HR=[.50,.40];G.smile=.8}
  else if(s==="scrivi"){G.HL=[-.20,.72+Math.max(0,S(u*15))*.075];G.HR=[.20,.72+Math.max(0,S(u*15+2.6))*.075];G.ey=-.9;G.ex=S(u*3)*.5;G.hy=-.03;G.fq=7;G.sq=.985;G.smile=.8}
  else if(s==="sbircia"){const k=sm(.15,.6,u)*(1-sm(3.2,3.6,u));G.turn=.24*k;G.ex=(.25+.7*S(u*2.4))*k;G.ey=-.15*k;G.lean=-.11*k;G.x=.03*k;G.wide=k;G.brow=k;G.oh=u>.6&&u<1.5?.8:0;G.HL=[-.52,.46];G.HR=[mix(.575,.50,k),mix(.53,.90,k)];G.lens=k;mk=s}
  else if(s==="esulta"){const D=.95,c=u%D,n=Math.floor(u/D),a=.22,b=.74;G.fq=7;G.z=.66;G.mo=1;G.happy=1;if(c<a){G.jq=1-.18*sm(0,a,c);G.HL=[-.60,.42];G.HR=[.60,.42]}else if(c<b){const k=(c-a)/(b-a),q=S(k*PI);G.y=.26*4*k*(1-k);G.jq=1+.11*(1-k*1.6);G.HL=[-.70,1.48];G.HR=[.70,1.48];G.FL=[-.165-.09*q,-.01*q,-.45*q];G.FR=[.165+.09*q,.09*q,-.50*q]}else{G.jq=1-.15*S((c-b)/(D-b)*PI);G.HL=[-.66,.70];G.HR=[.66,.70]}G.oL=G.oR=1;G.lean=(n?1:-1)*.05;G.ex=0;G.ey=.2;G.turn=0;mk=s}
  else if(s==="balla"){const w=S(u*6.6),b=Math.abs(S(u*6.6));G.x=w*.055;G.lean=-w*.075;G.sq=1-.05*(1-b);G.HL=[-.60-w*.04,mix(.62,1.02,.5+.5*w)];G.HR=[.60-w*.04,mix(.62,1.02,.5-.5*w)];G.FL=[-.165,Math.max(0,w)*.07,0];G.FR=[.165,Math.max(0,-w)*.07,0];G.happy=u%2.2<1.5?1:0;G.mo=.45;G.fq=6;G.ex=-w*.4;G.ey=.1;G.turn=w*.16}
  else if(s==="corre"){const w=u*9.6,k=[.215,.17],leg=q=>[C(q)*k[0],Math.max(0,S(q))*k[1],-S(q)*.42*(S(q)>0?1:.3)+(C(q)>.6&&S(q)<.3?.20:0)],D=this.dir||1;G.turn=.80*D;const a=leg(w),b=leg(w+PI);G.FL=[a[0]*D-.02,a[1],a[2]];G.FR=[b[0]*D+.02,b[1],b[2]];G.y=Math.abs(S(w))*.05;G.lean=-.09*D;G.HL=[-C(w)*.30*D-.02,.60+Math.abs(C(w))*.08];G.HR=[C(w)*.30*D+.02,.60+Math.abs(C(w))*.08];G.ex=.4*D;G.ey=.1;G.mo=.45;G.fq=9;G.z=.75;G.corsa=1}
  else if(s==="capriola"){const D=.86,c=cl(u/D,0,1);G.fq=8;if(c<.2){G.jq=1-.18*sm(0,.2,c)}else if(c<.86){const k=(c-.2)/.66;G.y=.15*4*k*(1-k);G.spin=-(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2)*PI*2;G.jq=1+.05*S(k*PI)}else G.jq=1-.14*S((c-.86)/.14*PI);G.happy=1;G.mo=.9;G.HL=[-.56,.92];G.HR=[.56,.92];G.oL=G.oR=1;G.turn=0}
  else if(s==="affaccia"){const k=u%5;G.HL=[-.52,1.10];G.HR=[.52,1.10];G.ey=k<1.9?-.95:.15;G.ex=k<1.9?S(u*4.2)*.75:0;G.turn=k<1.9?S(u*2.1)*.12:0;G.brow=k<1.9?.8:0;G.wide=k<1.9?.4:0;G.happy=k>2.3&&k<3.5?1:0;G.mo=k>2.2&&k<3.5?.7:0;if(k>2.0&&k<3.6){G.HR=[.62+S(u*12)*.07,1.50];G.oR=1;G.wv=C(u*12)}G.sq=1}
  else if(s==="dorme"){G.sq=1+S(t*1.15)*.022;G.lean=.05+S(t*1.15)*.012;G.turn=0;G.ex=G.ey=0;G.smile=.35;G.oh=S(t*1.15)>.2?.45:0;G.HL=[-.545,.46];G.HR=[.545,.46];mk=s}
  if(still){G.sq=G.jq=1;G.y=G.x=G.spin=0;G.lean=0;mk=mk==="pensa"?mk:""}
  if(t>this.nb){this.bl=t;this.nb=t+(Math.random()<.25?.24:1.5+Math.random()*2.8)}const bk=t-this.bl,blink=s==="dorme"?0:bk<.15&&bk>=0?Math.abs(bk/.075-1):1;
  const q=(n,v,fr,z)=>this.sp(n,v,fr||G.fq,z||G.z,dt),fast=s==="corre"||s==="esulta"||s==="balla"||s==="capriola";
  const P={t,mk,wv:G.wv,turn:q("tu",G.turn,2.8,.78),ex:q("ex",G.ex,6,.78),ey:q("ey",G.ey,6,.78),wide:cl(q("wi",G.wide,4.5,.6),0,1.2),brow:cl(q("br",G.brow,4.5,.7),0,1.2),open:s==="dorme"?cl(q("op",0,5,1),0,1):blink*cl(q("op",1,7,1),0,1),hk:cl(q("hk",G.happy,8,.95),0,1),mo:cl(q("mo",G.mo,7,.8),0,1.1),oh:cl(q("oh",G.oh,8,.9),0,1),smile:q("sm",G.smile,4,.8),oL:cl(q("oL",G.oL,8,.8),0,1),oR:cl(q("oR",G.oR,8,.8),0,1),lens:cl(q("ln",G.lens,5,.85),0,1),hy:q("hy",G.hy,4,.6),mPensa:cl(q("mp",G.pensa,3,1),0,1),corsa:cl(q("co",G.corsa,4,1),0,1)};
  const x=q("x",G.x,4,.75),y=G.y,sq=q("sq",G.sq*G.jq,G.jq!==1?10:5,G.jq!==1?.78:.42),lean=q("le",G.lean,3,.55)+G.spin;P.x=x;P.air=y;
  P.lag=cl(q("lg",-lean*(G.spin?0:.35)-this.c.tu.v*.018-this.c.x.v*.05,2.6,.24),-.09,.09);P.sway=P.lag*1.7+S(t*1.7)*.012;
  // corpo: si schiaccia da terra e si inclina dal bacino (nella capriola gira attorno al centro)
  const wd=1/Math.sqrt(sq),c=C(lean),n=S(lean),py=G.spin?1.10*sq:.46;P.M={a:wd*c,b:wd*n,c:-sq*n,d:sq*c,e:x-(UP*sq-py)*n,f:(UP*sq-py)*c+py+y};P.B=(a,b)=>[P.M.a*a+P.M.c*b+P.M.e,P.M.b*a+P.M.d*b+P.M.f];P.top=P.B(0,1.63);
  const off=a=>{const X=a[0],Y=a[1]*1-py;return G.spin?[X*c-Y*n+x,X*n+Y*c+py+y]:[X+x-(a[1]-.5)*lean,a[1]+y]},v2=(m,v)=>[q(m+"0",v[0],G.fq,.62),q(m+"1",v[1],G.fq,.62)];
  P.HL=off(v2("hl",G.HL));P.HR=off(v2("hr",G.HR));
  const ft=(m,F)=>{const a=[q(m+"0",F[0],fast?17:6,.95),Math.max(0,q(m+"1",F[1],fast?17:9,.95)),q(m+"2",F[2],fast?14:9,.92)];if(G.spin){const o=off([a[0],a[1]+.1]);return [o[0],o[1]-.1,a[2]+lean]}return [a[0]+x*.5,a[1]+y,a[2]]};P.FL=ft("fl",G.FL);P.FR=ft("fr",G.FR);
  // versi di gomiti, ginocchia e punte: animati, così non scattano mai
  const at=Math.abs(P.turn),sg=Math.sign(P.turn)||1,tw=sm(.30,.62,at),es=(H,s)=>{const a=P.B(s*.435,.80),dx=H[0]-a[0],dy=H[1]-a[1],l=Math.hypot(dx,dy)||1;return (-dy/l*s+dx/l*-.55)>=0?1:-1};
  P.el=[q("eL",mix(es(P.HL,-1),-sg,tw*(s==="corre"?1:0)),6,.9),q("eR",mix(es(P.HR,1),-sg,tw*(s==="corre"?1:0)),6,.9)];P.kn=[q("kL",mix(-.5,sg,tw),5,.95),q("kR",mix(.5,sg,tw),5,.95)];P.fk=[q("fL",mix(-.62,sg,tw),6,.95),q("fR",mix(.62,sg,tw),6,.95)];
  if(at>.46)this.bk=true;else if(at<.36)this.bk=false;P.back=this.bk&&!P.lens;
  const an=P.B(-.235,.83),k=Math.max(1,Math.round(dt/.008));for(let j=0;j<k;j++){this.ch.forEach((z,i)=>{if(!i){z[0]=an[0];z[1]=an[1];return}const p=this.pv[i],wx=-.9+S(t*2.6+i*.9)*.7-P.turn*3.2*G.corsa,nx=z[0]+(z[0]-p[0])*.955+wx*.00006,ny=z[1]+(z[1]-p[1])*.955-.00026;this.pv[i]=[z[0],z[1]];z[0]=nx;z[1]=ny});for(let r=0;r<4;r++)for(let i=1;i<5;i++){const a=this.ch[i-1],b=this.ch[i],dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy)||.001,e=(l-.105)/l*(i===1?1:.5);b[0]-=dx*e;b[1]-=dy*e;if(i>1){a[0]+=dx*e;a[1]+=dy*e}}}P.chain=this.ch.map(z=>z.slice());
  return P}}
// ---------- nell'app ----------
const live=new Set();let LOOK={...BASE},FESTA=()=>"",DARK=()=>false;
const opts=x=>({look:LOOK,festa:FESTA(),dark:DARK(),...x});
function size(cv,hi){const k=Math.min(devicePixelRatio||1,3)*(hi||1),w=Math.round(Math.min(900,(cv.clientWidth||34)*k)),h=Math.round(Math.min(900,(cv.clientHeight||34)*k));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}return h}
// ritratto fermo: solo la testa, nel bollino dei messaggi
function still(el){let cv=el.querySelector("canvas");if(!cv){cv=document.createElement("canvas");el.append(cv)}const h=size(cv);if(!still.r){still.r=new Rig();still.r.t=0;still.r.act=1;for(let i=0;i<120;i++){still.r.nb=1e9;still.r.bl=-9;still.p=still.r.step(.016)}}disegna(cv.getContext("2d"),h,still.p,opts({head:1,zoom:2.45,dark:false}));el._arco=1}
// vivo: mode "big" (schermata iniziale, reagisce a tutto), "fly" (corre verso la risposta e pensa), "prova" (personalizzazione)
const GIRO=["balla","sbircia","saluta","esulta"];
function attach(el,mode,o){o=o||{};let cv=el.querySelector("canvas");if(!cv){cv=document.createElement("canvas");el.append(cv)}const g=cv.getContext("2d"),r=new Rig();let raf=0,last=0,next=0,quiet=0,i=Math.floor(Math.random()*4);
  if(o.start)r.set(o.start);const frame=n=>{raf=0;if(!el.isConnected){stop();return}if(document.hidden||!el.offsetParent){me.sleep=true;return} // non si vede: niente consumi
    const dt=last?(n-last)/1000:.016;last=n;const h=size(cv,me.hi),P=r.step(dt);
    if(mode==="big"&&!calm()){quiet+=dt;if(me.busy)quiet=0;if(!next)next=r.t+5+Math.random()*3;if(r.st==="idle"&&r.t>next){r.set(GIRO[i++%4]);next=r.t+8+Math.random()*6}if(quiet>55&&r.st==="idle"){r.base="dorme";r.set("dorme")}}
    if(mode==="prova"&&!calm()){if(!next)next=r.t+3;if(r.st==="idle"&&r.t>next){r.set(GIRO[i++%4]);next=r.t+6}}
    disegna(g,h,P,opts(o.draw));if(!calm()||r.t-t0<1.2)raf=requestAnimationFrame(frame)};
  const t0=r.t,wake=()=>{if(!raf&&el.isConnected){last=0;raf=requestAnimationFrame(frame)}},stop=()=>{live.delete(me);cancelAnimationFrame(raf);raf=0};
  const up=()=>{quiet=0;if(r.st==="dorme"){r.base="idle";r.set("esulta")}};
  const me={el,rig:r,wake,stop,busy:0,look(x,y){up();r.act=1;r.px=x;r.py=-y;clearTimeout(me.lt);me.lt=setTimeout(()=>r.act=0,1800);if(calm())wake()},typing(v){up();me.busy=v;if(v){r.base="legge";if(r.st!=="legge")r.set("legge")}else{r.base="idle";if(r.st==="legge")r.set("idle")}},tap(){up();if(!calm())r.set(Math.random()<.5?"capriola":"esulta")},set(s,b){up();if(b)r.base=b;r.set(s)}};
  live.forEach(m=>{if(!m.el.isConnected)m.stop()});live.add(me);wake();return me}
const wakeAll=()=>live.forEach(m=>{if(!m.el.isConnected)m.stop();else if(m.sleep&&m.el.offsetParent){m.sleep=false;m.wake()}});
document.addEventListener("visibilitychange",()=>{if(!document.hidden)live.forEach(m=>{m.sleep=false;m.wake()})});
const refresh=()=>{document.querySelectorAll("[data-arco]").forEach(e=>{if(e._arco&&e.offsetParent)still(e)});if(calm())live.forEach(m=>m.wake())};
window.Arco={COLORI,SCARPE,TRAME,ACCESSORI,BASE,pulisci,Rig,disegna,attach,still,wakeAll,refresh,setLook(o){LOOK=pulisci(o);refresh();return LOOK},get look(){return LOOK},ambiente(f,d){FESTA=f;DARK=d}};
})();
