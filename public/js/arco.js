// Arco, l'assistente di XXV Hub: un arco di Portogruaro che cammina. Forme piatte, due toni, nessun contorno.
// Tre corpi sullo stesso scheletro: pilastri (predefinito), portico, tratto. Niente immagini: solo vettori mossi da molle,
// così ogni gesto si fonde nel successivo. Unità: y verso l'alto, terra a 0. L'aspetto lo sceglie lo studente.
(function(){
const S=Math.sin,C=Math.cos,PI=Math.PI,mix=(a,b,k)=>a+(b-a)*k,cl=(v,a,b)=>Math.max(a,Math.min(b,v)),sm=(a,b,x)=>{x=cl((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const INK="#201c16",PAPER="#fffaf0";
const rgb=c=>{const n=parseInt(c.slice(1),16);return[n>>16,n>>8&255,n&255]},hex=v=>"#"+v.map(q=>Math.round(q).toString(16).padStart(2,"0")).join("");
const shade=(c,k)=>hex(rgb(c).map(v=>k<0?v*(1+k):v+(255-v)*k)),tra=(a,b,k)=>{const A=rgb(a),B=rgb(b);return hex(A.map((v,i)=>mix(v,B[i],k)))};
// ---------- scelte dello studente ----------
const FORME=["pilastri","portico","tratto"];
const COLORI={verde:"#2fae74",blu:"#3767f0",azzurro:"#38b6e8",giallo:"#ffc21f",corallo:"#ff5a4e",mattone:"#cf5b34",rosa:"#f27a9f",ghiaccio:"#cfd9e2",notte:"#454b70"};
const SCARPE={tinta:"",bianche:"#d8cebb",nere:"#2b2622",rosse:"#ef4b43",gialle:"#ffc21f",blu:"#3767f0",verdi:"#2fae74"};
const TRAME=["liscio","mattoni","righe","conci"],ACCESSORI=["niente","occhiali","cuffie","cappellino","sciarpa","papillon"];
const BASE={f:"pilastri",c:"verde",s:"tinta",t:"liscio",a:"niente"};
// chi aveva salvato l'aspetto con il disegno di prima parte dalle nuove scelte predefinite, tenendo colore e accessorio
const pulisci=o=>{o=o&&typeof o==="object"?{...o}:{};if(!FORME.includes(o.f)){if(o.s==="bianche")o.s="tinta";if(o.t==="puntini")o.t="liscio"}return{f:FORME.includes(o.f)?o.f:BASE.f,c:COLORI[o.c]?o.c:BASE.c,s:o.s in SCARPE&&Object.hasOwn(SCARPE,o.s)?o.s:BASE.s,t:TRAME.includes(o.t)?o.t:BASE.t,a:ACCESSORI.includes(o.a)?o.a:BASE.a}};
// ---------- forme ----------
const poly=f=>{const p=new Path2D();f(p);return p};
const el=(x,y,a,b,r)=>poly(p=>p.ellipse(x,y,a,b==null?a:b,r||0,0,PI*2));
const line=(...q)=>poly(p=>{p.moveTo(...q[0]);q.length===3?p.quadraticCurveTo(...q[1],...q[2]):q.slice(1).forEach(z=>p.lineTo(...z))});
function limb(a,m,b,r0,r1,rm){const N=20,L=[],R=[];rm=rm||(r0+r1)/2;let e=0;
  for(let i=0;i<=N;i++){const t=i/N,u=1-t,x=u*u*a[0]+2*u*t*m[0]+t*t*b[0],y=u*u*a[1]+2*u*t*m[1]+t*t*b[1];let dx=2*u*(m[0]-a[0])+2*t*(b[0]-m[0]),dy=2*u*(m[1]-a[1])+2*t*(b[1]-m[1]);const l=Math.hypot(dx,dy)||1;dx/=l;dy/=l;const r=u*u*r0+2*u*t*rm+t*t*r1;L.push([x-dy*r,y+dx*r]);R.push([x+dy*r,y-dx*r]);e=Math.atan2(dy,dx)}
  return poly(p=>{L.forEach((q,i)=>i?p.lineTo(...q):p.moveTo(...q));p.arc(b[0],b[1],r1,e+PI/2,e-PI/2,true);R.reverse().forEach(q=>p.lineTo(...q));const s=Math.atan2(m[1]-a[1],m[0]-a[0]);p.arc(a[0],a[1],r0,s-PI/2,s+PI/2,true);p.closePath()})}
// la curva tiene la lunghezza dell'arto. k (da -1 a 1) è il verso del gomito, animato: passa da un lato all'altro distendendosi
function joint(a,b,L,k){const dx=b[0]-a[0],dy=b[1]-a[1],d=Math.hypot(dx,dy)||.001,h=Math.min(Math.sqrt(Math.max(0,L*L-d*d))*.74,L*.55)*k;return [(a[0]+b[0])/2-dy/d*h,(a[1]+b[1])/2+dx/d*h]}
// porta ad arco: la firma di tutto (occhi, finestre, segni). r = raggio degli angoli in basso
function door(x,y,w,h,r){r=Math.min(r==null?w*.55:r,w);const c=Math.max(y+h-w,y+r),t=Math.min(w,Math.max(.001,y+h-c));return poly(p=>{p.moveTo(x-w,c);p.lineTo(x-w,y+r);p.quadraticCurveTo(x-w,y,x-w+r,y);p.lineTo(x+w-r,y);p.quadraticCurveTo(x+w,y,x+w,y+r);p.lineTo(x+w,c);p.ellipse(x,c,w,t,0,0,PI);p.closePath()})}
const f=(p,c,x)=>({p,f:c,...x}),o=(p,c,lw,x)=>({p,o:c,lw,...x});
// i tre archi del logo, stesse proporzioni di icon.svg: h = altezza, sx = quanto si stringe di lato quando si gira, a = rotazione
const TRE=(()=>{const q=[];for(const[x,y]of[[132,262],[256,202],[380,142]])q.push([(x-256)/282,(251-y)/282]);return poly(p=>{for(const[x,y]of q){p.moveTo(x-.1135,-.5);p.lineTo(x-.1135,y);p.arc(x,y,.1135,PI,0,true);p.lineTo(x+.1135,-.5)}})})();
const logo=(x,y,h,c,sx,a)=>{const q=new Path2D(),C0=C(a||0)*h,S0=S(a||0)*h,k=sx==null?1:sx;q.addPath(TRE,new DOMMatrix([C0*k,S0*k,-S0,C0,x,y]));return o(q,c,h*.135)};
// ---------- il corpo ----------
// iw = metà del vano, iy = altezza da cui parte il suo arco, th = spessore del muro, base = dove finisce il blocco (se le gambe sono a parte)
const CORPI={pilastri:{iw:.155,iy:.55,th:1},portico:{iw:.155,iy:.66,th:1,base:.42},tratto:{iw:.288,iy:1.19,th:0}},R=.45,CY=1.19;
function disegna(g,W,P,O){const T=O.dark,A=O.look,K=W/2.80,F=O.festa||"",L=[],Z=O.zoom||1,fm=CORPI[A.f],pil=A.f==="pilastri",por=A.f==="portico",tra3=A.f==="tratto";
  const main=T&&A.c==="notte"?shade(COLORI[A.c],.14):COLORI[A.c],dk=shade(main,-.42),segno=T?"#efe9dd":INK,su=A.c==="notte"?PAPER:INK; // segno = linee sullo sfondo, su = linee sul corpo
  const add=(s,z,m,al)=>L.push({s:s.filter(Boolean),m,al});
  const t=P.turn,at=Math.abs(t),M=P.M,B=P.B,ca=1-.12*at,cx=t*.03,sd=fm.th?-(t*.17)-.070*(1-at):0,w=0;
  const tr=(p,x)=>{const q=new Path2D();q.addPath(p,new DOMMatrix([ca,0,0,1,cx+(x||0),0]));return q};
  // appoggi: il piede sta sotto al suo pilastro e oscilla quando cammina; nella capriola gira col corpo
  const px=(R+fm.iw)/2,pw=(R-fm.iw)/2,passo=s=>{const Q=s<0?P.FL:P.FR,k=pil?.66:tra3?.80:1;if(P.giro){const q=B(s*px*ca+cx,-.10);return[q[0],q[1],Q[2]]}return[s*px*ca+cx+P.x*.5+(Q[0]-P.x*.5-s*mix(.165,.02,P.corsa))*k,Q[1]*(pil?.85:1),Q[2]*(por?1:.55)]},FL=passo(-1),FR=passo(1);
  // blocco con il vano: un solo profilo, dalle suole all'arco. dx = copia spostata, per lo spessore
  const blocco=dx=>{const q=new Path2D(),b=(x,y)=>{const z=B(cx+x*ca+dx,y);return z},ar=(cy,r,a0,a1,n)=>{for(let i=0;i<=n;i++){const a=mix(a0,a1,i/n);q.lineTo(...b(C(a)*r,cy+S(a)*r))}};
    if(fm.base){q.moveTo(...b(-R,fm.base));q.lineTo(...b(-fm.iw,fm.base));ar(fm.iy,fm.iw,PI,0,18);q.lineTo(...b(fm.iw,fm.base));q.lineTo(...b(R,fm.base));ar(CY,R,0,PI,36);q.closePath();return q}
    const hw=pw*ca,pi=(Q,x,y)=>{const c=C(Q[2]),n=S(Q[2]);return[Q[0]+dx+x*c-y*n,Q[1]+x*n+y*c]},an=.50,as=(Q,s,x,y,k)=>{const h=b(s*px,an),v=[h[0]-Q[0]-dx,h[1]-Q[1]],e=y==null?pi(Q,x,tra3?hw:0):b(x,y);if(y==null)return[e[0]+v[0]*k,e[1]+v[1]*k];const g=b(x,y-.17);return[mix(g[0],e[0]-v[0]*k,.55),mix(g[1],e[1]-v[1]*k,.55)]};
    const sotto=(Q,d)=>{if(tra3){const c=pi(Q,0,hw);q.arc(c[0],c[1],hw,PI+Q[2],2*PI+Q[2],false)}else q.lineTo(...pi(Q,hw,0))};
    q.moveTo(...pi(FL,-hw,tra3?hw:0));sotto(FL);q.bezierCurveTo(...as(FL,-1,hw,null,.36),...as(FL,-1,-fm.iw,an,.36),...b(-fm.iw,an));ar(fm.iy,fm.iw,PI,0,24);q.lineTo(...b(fm.iw,an));q.bezierCurveTo(...as(FR,1,fm.iw,an,.36),...as(FR,1,-hw,null,.36),...pi(FR,-hw,tra3?hw:0));sotto(FR);q.bezierCurveTo(...as(FR,1,hw,null,.36),...as(FR,1,R,an,.36),...b(R,an));ar(CY,R,0,PI,36);q.lineTo(...b(-R,an));q.bezierCurveTo(...as(FL,-1,-R,an,.36),...as(FL,-1,-hw,null,.36),...pi(FL,-hw,tra3?hw:0));q.closePath();return q};
  // ---- braccia: dietro quando pendono di fianco, davanti quando passano sul corpo. Le due versioni si fondono, senza scatti
  const LB=por?.062:tra3?.092:.108;
  const braccio=(s,k)=>{const H=s<0?P.HL:P.HR,near=s*t<0,a=B(s*(R-(por?.01:.035))*ca+cx+(near?t*.30:-t*.14),.93),c=por?segno:tra3?main:tra(shade(main,-.17),dk,sm(-.22,.30,s*t)),m=joint(a,H,.52,P.el[s<0?0:1]),hx=Math.abs(H[0]-B(cx,.9)[0]);
    const av=near?Math.max(sm(.50,.38,hx),sm(.08,.18,at)):Math.max(sm(.50,.38,hx)*(1-sm(.45,.62,at)),s>0?sm(.02,.25,P.lens):0),q=[o(line(a,m,H),c,LB)];if(por)q.push(f(el(H[0],H[1],.056),c));if(k?av>.01:av<.99)add(q,0,0,k?av:1)};
  // ---- orecchie di Pasqua: spuntano da dietro
  if(F==="pasqua"){const e=(q,b,r)=>limb([q*.17-t*.08,1.50],[q*.23+P.sway*.4-t*.12,1.84],[q*(.18+b)+P.sway-t*.12,2.05-b*.5],.080-r,.058-r*.8,.112-r);add([f(e(-1,.02,0),dk),f(e(1,.13,0),dk),f(e(-1,.02,.050),shade(main,.45)),f(e(1,.13,.050),shade(main,.45))],0,1)}
  braccio(-1,0);braccio(1,0);
  // ---- gambe a linea del portico
  const sc=A.s==="tinta"?"":SCARPE[A.s];
  if(por)for(const s of[t>=0?1:-1,t>=0?-1:1]){const Q=s<0?FL:FR,h=B(s*px*ca+cx+sd*.4,.45),k=P.fk[s<0?0:1],d=k<0?-1:1,a=Math.abs(k),rw=mix(.112,.150,a),u=[-S(Q[2]),C(Q[2])],an=[Q[0]+u[0]*.06,Q[1]+u[1]*.06];add([o(line(h,joint(h,an,.36,P.kn[s<0?0:1]*(P.giro?0:1)),an),segno,.062)]);const q=new Path2D();q.addPath(poly(p=>{p.moveTo(-rw,0);p.ellipse(0,0,rw,.098,0,PI,0,true);p.closePath()}),new DOMMatrix([C(Q[2]),S(Q[2]),-S(Q[2]),C(Q[2]),Q[0]+d*a*.050,Q[1]]));add([f(q,sc||segno)])}
  // ---- muro: lo spessore, poi la faccia con la sua trama
  const faccia=blocco(0);if(fm.th)add(Array.from({length:8},(_,i)=>f(blocco(sd*(8-i)/8),dk)));
  const basi=[];if(sc&&!por)for(const Q of[FL,FR]){const hb=tra3?.150:.118,hw=pw*ca+(tra3?0:.020),z=new DOMMatrix([C(Q[2]),S(Q[2]),-S(Q[2]),C(Q[2]),Q[0],Q[1]]),pt=x=>{const q=new Path2D();q.addPath(poly(p=>{if(tra3){p.moveTo(-hw-.01,hb);p.lineTo(-hw-.01,-.02);p.lineTo(hw+.01,-.02);p.lineTo(hw+.01,hb);p.closePath()}else p.rect(-hw,0,hw*2,hb)}),new DOMMatrix([1,0,0,1,x,0]).multiply(z));return q};
    if(tra3)basi.push(f(pt(0),sc,{clip:faccia}));else{for(let i=8;i;i--)basi.push(f(pt(sd*i/8),shade(sc,-.36)));basi.push(f(pt(0),sc))}}
  const W2=new DOMMatrix([M.a,M.b,M.c,M.d,M.e,M.f]).multiply(new DOMMatrix([ca,0,0,1,cx,0])),inW=p=>{const q=new Path2D();q.addPath(p,W2);return q};
  const cuf=A.a==="cuffie"&&!F,cufC=A.c==="corallo"||A.c==="mattone"?"#3767f0":"#ef4b43",pad=s=>{const near=s*t<=0,x=cx+sd*.5+s*(.520*ca+(near?-.03*at:.012*at)),r=.070+(near?.032:-.012)*at;add([f(door(x,1.02,r,.29,.050),cufC)],0,1);if(near||at<.4)add([logo(x+.002,1.165,.112*(near?1+.25*at:1),PAPER,near?.84+.16*at:.84-.3*at)],0,1)};
  if(cuf){const X=cx+sd*.5,e=.527,i=.458;add([f(poly(p=>{p.ellipse(X,CY,e*ca,e,0,0,PI);p.lineTo(X-e*ca,1.10);p.lineTo(X-i*ca,1.10);p.lineTo(X-i*ca,CY);p.ellipse(X,CY,i*ca,i,0,PI,0,true);p.lineTo(X+i*ca,1.10);p.lineTo(X+e*ca,1.10);p.closePath()}),segno)],0,1);pad(t>=0?1:-1)}
  add([f(faccia,main),...trama(A.t,main,fm).map(q=>({...q,p:inW(q.p),clip:faccia})),...basi]);
  if(cuf)pad(t>=0?-1:1);
  // ---- occhi
  const fx=cx+(pil?0:P.ex*.045)+t*.20,fy=1.205+(pil?0:P.ey*.040)+P.hy;
  const occhi=mc=>{const E=[];for(const s of[-1,1]){const far=Math.max(0,s*t),op=P.open*(1-sm(.1,.5,P.hk)),hk=sm(.35,1,P.hk),alza=P.brow*(s<0?.30:0);
    if(pil){const x=fx+s*.148*(1-.16*far),ww=.079*(1-.30*far),h=.250+.022*P.wide,y=fy-.125,win=door(x,y,ww,h,.004),cp={clip:win};
      // finestra: stipite in ombra, luce, figura, serranda che scende. Quando è contento il davanzale sale ad arco
      const su2=hk>.01?poly(p=>{const yb=mix(y-.02,y+.120,hk),ri=ww*.50,g=.068*hk;p.moveTo(x-.3,yb);p.lineTo(x-ri,yb);p.ellipse(x,yb,ri,g,0,PI,0,true);p.lineTo(x+.3,yb);p.lineTo(x+.3,y+h+.1);p.lineTo(x-.3,y+h+.1);p.closePath()}):null,cq={clip:win,clip2:su2};
      E.push(f(win,dk,{clip2:su2}),f(door(x+sd*.26*(1-hk),y,ww+.004*hk,h,.004),PAPER,cq),f(door(x+P.ex*.032+t*.012,y-.016+P.ey*.050-hk*.16,ww*.56,h*.64,.004),INK,cq));
      const giu=cl(1-P.open+(.10+alza)*(1-P.wide*.8)*P.open*(1-hk),0,1);if(giu>.01)E.push(f(poly(p=>p.rect(x-ww-.02,y+h*(1-giu),ww*2+.04,h*giu+.03)),mc||shade(main,-.20),cq))}
    else{const x=fx+s*(tra3?.108:.126)*(1-.18*far),c=tra3?segno:su,ww=.043*(1-.26*far),h=.200*(1+.10*P.wide);
      if(hk>.3){const k=sm(.3,1,hk);E.push(o(line([x-.060,fy-.022],[x,fy-.022+.110*k],[x+.060,fy-.022]),c,.046))}
      else if(op<.16)E.push(o(line([x-.046,fy-.03],[x+.046,fy-.03]),c,.044));else E.push(f(door(x,fy-h*.5,ww,h*op*(1-alza*.6),ww),c))}}
    add(E,0,1)};
  if(F!=="estate"&&F!=="carnevale")occhi();
  // ---- accessorio scelto dallo studente (nelle feste lascia il posto a quello della festa)
  const rosso=A.c==="corallo"||A.c==="mattone"?"#ffc21f":"#ef4b43";
  if(!F){
    if(A.a==="occhiali"){const c=tra3?segno:su,ri=c===INK?PAPER:INK,G=[];for(const s of[-1,1]){const far=Math.max(0,s*t);if(s*t<.45)G.push(o(line([fx+s*.30*(1-.2*far),fy+.045],[cx+s*.43*ca,fy+.055]),c,.034));G.push(o(el(fx+s*.156*(1-.12*far),fy+.004,.142*(1-.30*far),.162),c,.036))}add(G,0,1);for(const s of[-1,1])if(s*t<.25){const x=mix(fx+s*.306,cx+s*.44*ca,.55);add([f(door(x,fy+.004,.050,.092,.016),c),logo(x,fy+.050,.060,ri,.95)],0,1)}}
    if(A.a==="cappellino"){const c=rosso==="#ffc21f"?"#3767f0":rosso;add([f(tr(poly(p=>{p.moveTo(-.472,1.40);p.bezierCurveTo(-.472,1.62,-.25,1.752,0,1.752);p.bezierCurveTo(.25,1.752,.472,1.62,.472,1.40);p.closePath()})),c),f(tr(el(P.lag*.3,1.752,.040,.026)),shade(c,-.28)),logo(cx+t*.19,1.585,.165,PAPER,1-.26*at),o(line([cx+mix(-.30,t>0?-.04:-.76,at),mix(1.402,t>0?1.412:1.372,at)],[cx+mix(.30,t>0?.76:.04,at),mix(1.402,t>0?1.372:1.412,at)]),shade(c,-.28),.062)],0,1)}
    if(A.a==="papillon"){const x=cx+t*.17,y=.815,c=rosso;add([f(poly(p=>{for(const s of[-1,1]){p.moveTo(x,y+.030);p.lineTo(x+s*.165,y+.090);p.lineTo(x+s*.165,y-.090);p.lineTo(x,y-.030);p.closePath()}}),c),f(poly(p=>p.rect(x-.034,y-.046,.068,.092)),shade(c,-.28)),logo(x-.107,y-.003,.080,PAPER,.92),logo(x+.107,y-.003,.080,PAPER,.92)],0,1)}
    if(A.a==="sciarpa"){coda(L,P,rosso);add([f(tr(limb([-.450,.870],[0,.780],[.450,.870],.060,.060,.068)),rosso)],0,1)}}
  FESTE[F]&&FESTE[F]({add,P,cx,ca,t,at,tr,fx,fy,main,dk,T,segno,occhi,tra3});
  // ---- lente: ingrandisce davvero quello che c'è sotto
  braccio(t>=0?1:-1,1);braccio(t>=0?-1:1,1);
  if(P.lens>.03){const k=cl(P.lens,0,1),H=P.HR,e0=B(fx+.150,fy+.004),q=sm(0,1,k),x=mix(H[0]-.02,e0[0],q),y=mix(H[1]+.30,e0[1],q),r=.200*mix(.72,1,q)*sm(0,.25,k),an=Math.atan2(H[1]-y,H[0]-x),col=A.c==="giallo"?"#ef4b43":"#ffc21f",cc=el(x,y,r),cp={clip:cc};
    add([o(line([x+C(an)*(r+.02),y+S(an)*(r+.02)],[H[0]+C(an)*.05,H[1]+S(an)*.05]),shade(col,-.30),.062),f(el(x,y,r+.034),col),f(cc,shade(main,tra3?.70:.22))]);const op=P.open;
    if(pil){const win=door(x,y-.150,.112,.300,.004);add([f(win,PAPER,cp),{...f(door(x+P.ex*.045,y-.165+P.ey*.05,.062,.195,.004),INK),clip:cc},op<.98&&f(poly(p=>p.rect(x-.13,y+.155-.31*(1-op),.26,.31*(1-op))),shade(main,.02),cp)])}
    else add([f(door(x+P.ex*.045,y-.150+P.ey*.04,.064,Math.max(.05,.290*op),.064),tra3&&T?INK:su,cp)]);
    add([o(poly(p=>p.arc(x,y,r*.78,PI*.60,PI*.86)),"#ffffff",.022)]);if(por)add([f(el(H[0],H[1],.056),segno)]);else add([f(el(H[0],H[1],LB*.5),tra3?main:tra(shade(main,-.17),dk,sm(-.22,.30,t)))])}
  // ---------- su carta ----------
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,g.canvas.width,g.canvas.height);
  if(O.peek)g.setTransform(K*Z,0,0,-K*Z,g.canvas.width/2,g.canvas.height+1.02*K*Z);else if(O.head)g.setTransform(K*Z,0,0,-K*Z,W/2-(B(cx+sd*.5,1.20)[0])*K*Z,W*.56+B(cx,1.20)[1]*K*Z);else g.setTransform(K,0,0,-K,g.canvas.width/2,W*.905);
  g.lineJoin="round";g.lineCap="round";
  if(!O.head&&!O.peek){g.fillStyle=T?"rgba(0,0,0,.42)":"rgba(32,28,22,.09)";g.beginPath();g.ellipse(P.x*.6+sd*.4,-.004,.50*(1-P.air*.9),.030*(1-P.air*.8),0,0,7);g.fill()}
  for(const l of L){g.save();if(l.m)g.transform(M.a,M.b,M.c,M.d,M.e,M.f);if(l.al!=null)g.globalAlpha=l.al;
    for(const q of l.s){if(q.clip||q.clip2){g.save();if(q.clip)g.clip(q.clip);if(q.clip2)g.clip(q.clip2)}if(q.o){g.strokeStyle=q.o;g.lineWidth=q.lw;g.stroke(q.p)}else{g.fillStyle=q.f;g.fill(q.p)}if(q.clip||q.clip2)g.restore()}g.restore()}
  if(!O.head)pensieri(g,P,segno,F==="natale"||F==="pasqua"?.10:0)}
// ---------- trame: da muratore, un tono sotto al colore ----------
function trama(t,c,fm){const s=shade(c,-.13),q=[];
  if(t==="mattoni"){const m=new Path2D();for(const[x,j,l]of[[-.45,2,.13],[.24,3,.21],[-.40,5,.22],[.10,6,.20],[.30,8,.20],[-.34,9,.18],[-.45,11,.16],[.27,12,.20],[-.06,13,.20],[.18,15,.20],[-.28,15,.20],[.02,1,.0]])if(l)m.rect(x,-.06+j*.108,l,.074);q.push(f(m,s))}
  if(t==="righe"){const m=new Path2D();for(let j=0;j<9;j++)m.rect(-.6,-.10+j*.224,1.2,.112);q.push(f(m,s))}
  if(t==="conci"){const m=new Path2D(),r0=fm.iw,r1=fm.th?fm.iw+.150:.46,n=9;for(let i=0;i<n;i+=2){const a=PI*i/n,b=PI*(i+1)/n;m.moveTo(C(a)*r0,fm.iy+S(a)*r0);m.lineTo(C(a)*r1,fm.iy+S(a)*r1);m.arc(0,fm.iy,r1,a,b);m.lineTo(C(b)*r0,fm.iy+S(b)*r0);m.arc(0,fm.iy,r0,b,a,true);m.closePath()}for(let y=fm.iy-.26,i=0;y>-.3;y-=.26)for(const k of[-1,1])m.rect(k<0?-r1:r0,y,r1-r0,.13);q.push(f(m,s))}return q}
// code della sciarpa: una catena con peso e vento, tagliata dritta
function coda(L,P,c){const p=P.chain;if(!p)return;const tail=k=>{const q=p.map((z,i)=>[z[0]+k*i*.030,z[1]-k*i*.012]),l=[],r=[];q.forEach((z,i)=>{const e=q[Math.min(i+1,q.length-1)],s=q[Math.max(i-1,0)],dx=e[0]-s[0],dy=e[1]-s[1],n=Math.hypot(dx,dy)||1,W=mix(.050,.078,i/(q.length-1));l.push([z[0]-dy/n*W,z[1]+dx/n*W]);r.push([z[0]+dy/n*W,z[1]-dx/n*W])});
    return poly(g=>{const giro=v=>{for(let i=1;i<v.length-1;i++)g.quadraticCurveTo(...v[i],(v[i][0]+v[i+1][0])/2,(v[i][1]+v[i+1][1])/2);g.lineTo(...v[v.length-1])};g.moveTo(...l[0]);giro(l);g.lineTo(...r[r.length-1]);giro(r.slice().reverse());g.closePath()})};
  const a=p[3],b=p[4],n=Math.atan2(b[1]-a[1],b[0]-a[0]);L.push({s:[f(tail(1.1),shade(c,-.28)),f(tail(-.4),c),logo(mix(a[0],b[0],.35)-.012,mix(a[1],b[1],.35)+.006,.108,PAPER,.95,n+PI/2)]})}
// ---------- feste: ogni tema ha il suo accessorio ----------
const FESTE={
 natale({add,P,tr,cx,t,at,T,main}){const s=P.sway,c=main===COLORI.corallo?"#c22a2a":"#e23b3b",pelo=T?PAPER:"#efe5d3",e=[.60+s*1.3,1.665-Math.abs(s)*.2];
  add([f(tr(limb([.08,1.86],[.47+s*.5,2.03],e,.140,.046,.094)),shade(c,-.28)),f(tr(el(e[0]+.012,e[1]-.050,.084)),pelo),
   f(tr(poly(p=>{p.moveTo(-.440,1.43);p.bezierCurveTo(-.39,1.72,-.22,1.985,.07,2.005);p.bezierCurveTo(.23,2.01,.31,1.93,.330,1.82);p.bezierCurveTo(.36,1.70,.42,1.56,.440,1.43);p.closePath()})),c),logo(cx+.010+t*.12,1.720,.190,PAPER,1-.22*at),
   f(tr(limb([-.445,1.432],[0,1.492],[.445,1.432],.064,.064,.064)),pelo)],0,1)},
 // fazzoletto della Befana: incornicia il viso e si annoda sotto al mento
 epifania({add,P,tr,cx,ca,t}){const c="#a63a7c",v=t*.13,k=[t*.15,.800],s=P.sway;
  add([f(tr(limb([k[0]-.02,k[1]],[k[0]-.09,k[1]-.06],[k[0]-.15+s,k[1]-.15],.034,.040,.056)),shade(c,-.28)),f(tr(limb([k[0]+.02,k[1]],[k[0]+.09,k[1]-.06],[k[0]+.13+s,k[1]-.17],.034,.040,.056)),shade(c,-.28)),
   f(tr(poly(p=>{p.moveTo(-.485,1.16);p.bezierCurveTo(-.485,1.47,-.27,1.69,0,1.69);p.bezierCurveTo(.27,1.69,.485,1.47,.485,1.16);p.bezierCurveTo(.47,.95,.28,.83,k[0]+.04,k[1]-.045);p.lineTo(k[0]-.04,k[1]-.045);p.bezierCurveTo(-.28,.83,-.47,.95,-.485,1.16);p.closePath();
    p.moveTo(v-.360,1.20);p.bezierCurveTo(v-.360,1.02,v-.18,.900,v,.900);p.bezierCurveTo(v+.18,.900,v+.360,1.02,v+.360,1.20);p.bezierCurveTo(v+.360,1.40,v+.21,1.530,v,1.530);p.bezierCurveTo(v-.21,1.530,v-.360,1.40,v-.360,1.20);p.closePath()})),c),
   ...[[-.423,1.19,1.35],[-.332,1.450,.78],[0,1.610,0],[.332,1.450,-.78],[.423,1.19,-1.35]].map(q=>logo(cx+q[0]*ca+v*.4,q[1],.088,"#ffd23f",1,q[2])),f(tr(el(k[0],k[1]-.005,.056,.048)),shade(c,.18))],0,1)},
 carnevale({add,P,cx,t,at,fx,fy,occhi,main}){const a=.40*(1-.08*at),z=fx,q=fy+.005,l=cx-t*.02,k=mix(z,l,.5),c=main===COLORI.notte?"#ff5a4e":"#5b3bb0";
  const hx=k+a*.86;add([["#ffc21f",.20],["#ff5a4e",.27],["#38b6e8",.33]].map(([e,h],i)=>f(limb([hx-.02,q+.13],[hx+.10+i*.05,q+.22+h*.5],[hx+.02+i*.09+P.sway,q+.20+h],.020,.012,.054),e)),0,1);
  add([f(poly(p=>{p.moveTo(z,q+.130);p.bezierCurveTo(z+.12,q+.225,z+a*.75,q+.225,k+a+.03,q+.19);p.bezierCurveTo(k+a+.03,q-.07,z+a*.55,q-.235,z+.03,q-.115);p.quadraticCurveTo(z,q-.100,z-.03,q-.115);p.bezierCurveTo(z-a*.55,q-.235,k-a-.03,q-.07,k-a-.03,q+.19);p.bezierCurveTo(z-a*.75,q+.225,z-.12,q+.225,z,q+.130);p.closePath()}),c),logo(k-.340*(1-.1*at),q+.095,.092,"#ffc21f",1-.25*Math.max(0,-t))],0,1);occhi(shade(c,-.25))},
 pasqua(){},
 italia({add,cx,t}){const x=cx+.265*(1-.3*Math.max(0,t))+t*.08,y=.86;add([f(poly(p=>{p.moveTo(x-.050,y);p.lineTo(x-.095,y-.25);p.lineTo(x-.045,y-.215);p.lineTo(x-.002,y-.26);p.lineTo(x+.012,y);p.closePath()}),"#1b8a4b"),f(poly(p=>{p.moveTo(x+.050,y);p.lineTo(x+.095,y-.25);p.lineTo(x+.045,y-.215);p.lineTo(x+.002,y-.26);p.lineTo(x-.012,y);p.closePath()}),"#d8322f"),f(el(x,y,.128),PAPER),f(el(x,y,.114),"#d8322f"),f(el(x,y,.078),PAPER),f(el(x,y,.042),"#1b8a4b")],0,1)},
 lavoro({add,tr,cx,t,at,main}){const g=main===COLORI.giallo,c=g?"#ef4b43":"#ffc21f";add([f(tr(poly(p=>{p.moveTo(-.44,1.42);p.bezierCurveTo(-.44,1.68,-.24,1.82,0,1.82);p.bezierCurveTo(.24,1.82,.44,1.68,.44,1.42);p.closePath()})),c),logo(cx+t*.18,1.620,.165,g?PAPER:INK,1-.28*at),o(tr(line([-.485+Math.min(0,t)*.10,1.432],[.485+Math.max(0,t)*.10,1.432])),shade(c,-.24),.070)],0,1)},
 estate({add,fx,fy,t,cx,ca,segno,tra3}){const c=tra3?segno:INK,r=c===INK?PAPER:INK,g=s=>{const far=Math.max(0,s*t);return door(fx+s*.160*(1-.10*far),fy-.135,.146*(1-.28*far),.245,.075)};add([o(line([cx-.435*ca,fy+.075],[cx+.435*ca,fy+.075]),c,.042),f(g(-1),c),f(g(1),c),o(line([fx-.225,fy-.03],[fx-.175,fy+.050]),r,.020),logo(fx+.205*(1-.12*Math.max(0,t)),fy-.055,.080,r,1-.25*Math.max(0,t))],0,1)},
 autunno({add,P,cx,t}){const foglia=(x,y,a,k,c)=>{const q=(u,v)=>[x+(u*C(a)-v*S(a))*k,y+(u*S(a)+v*C(a))*k];add([o(line(q(-.08,-.01),q(.06,0)),shade(c,-.40),.026),f(poly(p=>{p.moveTo(...q(0,0));p.bezierCurveTo(...q(.05,.15),...q(.24,.17),...q(.40,.02));p.lineTo(...q(0,0));p.closePath()}),c),f(poly(p=>{p.moveTo(...q(0,0));p.lineTo(...q(.40,.02));p.bezierCurveTo(...q(.26,-.12),...q(.08,-.13),...q(0,0));p.closePath()}),shade(c,-.20))],0,1)};const s=P.sway,x=cx-t*.06;foglia(x-.02,1.640,2.62-s,.80,"#e0a526");foglia(x+.02,1.645,.52-s*1.4,.98,"#e8702b")},
 patrono({add,P,tr,cx,t,main}){const x=cx+t*.17,c=main===COLORI.giallo?"#d98a12":"#ffc21f",s=P.sway*1.3,y=.850;add([f(tr(limb([-.450,.910],[0,.815],[.450,.910],.036,.036,.036)),main===COLORI.corallo||main===COLORI.mattone?"#3767f0":"#c0392b"),f(el(x+s,y-.158,.030),shade(c,-.35)),f(poly(p=>{p.moveTo(x-.034,y);p.bezierCurveTo(x-.090,y-.02,x-.068+s*.6,y-.09,x-.110+s,y-.142);p.lineTo(x+.110+s,y-.142);p.bezierCurveTo(x+.068+s*.6,y-.09,x+.090,y-.02,x+.034,y);p.closePath()}),c),logo(x+s*.6,y-.086,.076,INK,1,s*.6)],0,1)}};
// l'unico segno a parte: tre archi che salgono mentre pensa, come nel logo
function pensieri(g,P,c,su){if(P.mPensa<.05)return;const hx=P.top[0],hy=P.top[1];g.strokeStyle=c;g.lineCap="butt";for(let i=0;i<3;i++){const k=(P.t*1.0+3-i*.26)%2.1,a=sm(0,.24,k)*(1-sm(1.55,1.85,k))*P.mPensa;if(a<.03)continue;const x=hx+.50+su+i*.128,y=hy-.13,H=(.05+i*.060)*a,r=.036;g.globalAlpha=cl(a*2,0,1);g.lineWidth=.038;g.beginPath();g.moveTo(x-r,y);g.lineTo(x-r,y+H);g.arc(x,y+H,r,PI,0,true);g.lineTo(x+r,y);g.stroke()}g.globalAlpha=1}
// ---------- comportamento ----------
const UP=.10,DUR={saluta:2.5,sbircia:3.9,esulta:1.9,balla:3.4,capriola:1.0};
class Rig{constructor(){this.c={};this.t=Math.random()*9;this.st="idle";this.s0=this.t;this.nb=this.t+1.2;this.bl=-9;this.ng=this.t+.8;this.gl=[0,0,0];this.act=0;this.px=this.py=0;this.ch=[...Array(5)].map((_,i)=>[-.30-i*.05,1-i*.11]);this.pv=this.ch.map(q=>q.slice());this.bk=false}
 sp(n,to,fr,z,dt){const c=this.c[n]||(this.c[n]={x:to,v:0}),w=fr*6.2832,m=Math.max(1,Math.ceil(dt/.006)),h=dt/m;for(let i=0;i<m;i++){c.v+=(-w*w*(c.x-to)-2*z*w*c.v)*h;c.x+=c.v*h}return c.x}
 set(s){if(this.st!==s||DUR[s]){this.st=s;this.s0=this.t}}
 step(dt){dt=cl(dt,0,.05);this.t+=dt;const t=this.t,still=calm();if(DUR[this.st]&&t-this.s0>DUR[this.st])this.set(this.base||"idle");const s=this.st,u=t-this.s0;
  const G={x:0,y:0,jq:1,sq:1+S(t*2.3)*.009,lean:0,turn:0,ex:0,ey:0,hy:0,wide:0,happy:0,mo:0,oh:0,smile:1,brow:0,lens:0,HL:[-.575,.53+S(t*2.3-.8)*.012],HR:[.575,.53+S(t*2.3-.8)*.012],oL:0,oR:0,FL:[-.165,0,0],FR:[.165,0,0],fq:3.4,z:.60,wv:0,spin:0,pensa:0,corsa:0};
  if(t>this.ng){this.ng=t+1.1+Math.random()*2.2;const r=Math.random(),q=Math.random()<.5?-1:1;this.gl=r<.35?[0,0,0]:r<.72?[q*(.5+Math.random()*.5),Math.random()*1.2-.5,.24]:[q,.1,.52]}
  const L=this.act?[this.px,this.py,Math.abs(this.px)*.45]:this.gl;G.ex=L[0];G.ey=L[1];G.turn=Math.sign(L[0])*L[2];G.lean=-L[0]*.022;let mk="";
  if(s==="saluta"){const w=S(u*9.5);G.wv=C(u*9.5);G.HR=[.76+w*.065,1.34-Math.abs(w)*.012];G.oR=1;G.lean=-.055;G.mo=u<1.9?.8:0;G.happy=u>.35&&u<1.6?1:0;G.ex=.1;G.ey=0;G.turn=.06;G.brow=1;G.fq=4.4;mk=s}
  else if(s==="pensa"){const w=S(u*1.3);G.HR=[.205,.985+S(u*5)*.010];G.HL=[-.13,.70];G.turn=.20+.14*w;G.ex=.8*w;G.ey=.95;G.lean=.035*w;G.smile=.15;G.brow=1;G.wide=.25;G.oh=u%3.4>2.7?1:0;G.FR=[.180,0,Math.max(0,S(u*9))*.40];G.pensa=1;mk=s}
  else if(s==="legge"){const w=S(u*2.6);G.ey=-1;G.ex=this.act?this.px:w*.6;G.lean=.045*w;G.hy=-.045;G.sq=.978;G.wide=.35;G.brow=.6;G.turn=.12*w;G.HL=[-.50,.40];G.HR=[.50,.40];G.smile=.8}
  else if(s==="scrivi"){G.HL=[-.20,.72+Math.max(0,S(u*15))*.075];G.HR=[.20,.72+Math.max(0,S(u*15+2.6))*.075];G.ey=-.9;G.ex=S(u*3)*.5;G.hy=-.03;G.fq=7;G.sq=.985;G.smile=.8}
  else if(s==="sbircia"){const k=sm(.15,.6,u)*(1-sm(3.2,3.6,u));G.turn=.24*k;G.ex=(.25+.7*S(u*2.4))*k;G.ey=-.15*k;G.lean=-.11*k;G.x=.03*k;G.wide=k;G.brow=k;G.oh=u>.6&&u<1.5?.8:0;G.HL=[-.52,.46];G.HR=[mix(.575,.50,k),mix(.53,.90,k)];G.lens=k;mk=s}
  else if(s==="esulta"){const D=.95,c=u%D,n=Math.floor(u/D),a=.22,b=.74;G.fq=7;G.z=.66;G.mo=1;G.happy=1;if(c<a){G.jq=1-.18*sm(0,a,c);G.HL=[-.60,.42];G.HR=[.60,.42]}else if(c<b){const k=(c-a)/(b-a),q=S(k*PI);G.y=.19*4*k*(1-k);G.jq=1+.11*(1-k*1.6);G.HL=[-.70,1.48];G.HR=[.70,1.48];G.FL=[-.165-.09*q,-.01*q,-.45*q];G.FR=[.165+.09*q,.09*q,-.50*q]}else{G.jq=1-.15*S((c-b)/(D-b)*PI);G.HL=[-.66,.70];G.HR=[.66,.70]}G.oL=G.oR=1;G.lean=(n?1:-1)*.05;G.ex=0;G.ey=.2;G.turn=0;mk=s}
  else if(s==="balla"){const w=S(u*6.6),b=Math.abs(S(u*6.6));G.x=w*.055;G.lean=-w*.075;G.sq=1-.05*(1-b);G.HL=[-.60-w*.04,mix(.62,1.02,.5+.5*w)];G.HR=[.60-w*.04,mix(.62,1.02,.5-.5*w)];G.FL=[-.165,Math.max(0,w)*.07,0];G.FR=[.165,Math.max(0,-w)*.07,0];G.happy=u%2.2<1.5?1:0;G.mo=.45;G.fq=6;G.ex=-w*.4;G.ey=.1;G.turn=w*.16}
  else if(s==="corre"){const w=u*9.0,k=[.215,.15],leg=q=>[C(q)*k[0],Math.max(0,S(q))*k[1],-S(q)*.42*(S(q)>0?1:.3)+(C(q)>.6&&S(q)<.3?.20:0)],D=this.dir||1;G.turn=.72*D;const a=leg(w),b=leg(w+PI);G.FL=[a[0]*D-.02,a[1],a[2]];G.FR=[b[0]*D+.02,b[1],b[2]];G.y=Math.abs(S(w))*.05;G.lean=-.09*D;G.HL=[-C(w)*.30*D-.02,.60+Math.abs(C(w))*.08];G.HR=[C(w)*.30*D+.02,.60+Math.abs(C(w))*.08];G.ex=.4*D;G.ey=.1;G.mo=.45;G.fq=9;G.z=.75;G.corsa=1}
  else if(s==="capriola"){const D=.86,c=cl(u/D,0,1);G.fq=8;if(c<.2){G.jq=1-.18*sm(0,.2,c)}else if(c<.86){const k=(c-.2)/.66;G.y=.15*4*k*(1-k);G.spin=-(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2)*PI*2;G.jq=1+.05*S(k*PI)}else G.jq=1-.14*S((c-.86)/.14*PI);G.happy=1;G.mo=.9;G.HL=[-.56,.92];G.HR=[.56,.92];G.oL=G.oR=1;G.turn=0}
  else if(s==="affaccia"){const k=u%5;G.HL=[-.52,1.10];G.HR=[.52,1.10];G.ey=k<1.9?-.95:.15;G.ex=k<1.9?S(u*4.2)*.75:0;G.turn=k<1.9?S(u*2.1)*.12:0;G.brow=k<1.9?.8:0;G.wide=k<1.9?.4:0;G.happy=k>2.3&&k<3.5?1:0;G.mo=k>2.2&&k<3.5?.7:0;if(k>2.0&&k<3.6){G.HR=[.62+S(u*12)*.07,1.50];G.oR=1;G.wv=C(u*12)}G.sq=1}
  else if(s==="dorme"){G.sq=1+S(t*1.15)*.022;G.lean=.05+S(t*1.15)*.012;G.turn=0;G.ex=G.ey=0;G.smile=.35;G.oh=S(t*1.15)>.2?.45:0;G.HL=[-.545,.46];G.HR=[.545,.46];mk=s}
  if(still){G.sq=G.jq=1;G.y=G.x=G.spin=0;G.lean=0;mk=mk==="pensa"?mk:""}
  if(t>this.nb){this.bl=t;this.nb=t+(Math.random()<.25?.24:1.5+Math.random()*2.8)}const bk=t-this.bl,blink=s==="dorme"?0:bk<.15&&bk>=0?Math.abs(bk/.075-1):1;
  const q=(n,v,fr,z)=>this.sp(n,v,fr||G.fq,z||G.z,dt),fast=s==="corre"||s==="esulta"||s==="balla"||s==="capriola";
  const P={t,mk,wv:G.wv,turn:q("tu",G.turn,2.8,.78),ex:q("ex",G.ex,6,.78),ey:q("ey",G.ey,6,.78),wide:cl(q("wi",G.wide,4.5,.6),0,1.2),brow:cl(q("br",G.brow,4.5,.7),0,1.2),open:s==="dorme"?cl(q("op",0,5,1),0,1):blink*cl(q("op",1,7,1),0,1),hk:cl(q("hk",G.happy,8,.95),0,1),mo:cl(q("mo",G.mo,7,.8),0,1.1),oh:cl(q("oh",G.oh,8,.9),0,1),smile:q("sm",G.smile,4,.8),oL:cl(q("oL",G.oL,8,.8),0,1),oR:cl(q("oR",G.oR,8,.8),0,1),lens:cl(q("ln",G.lens,5,.85),0,1),hy:q("hy",G.hy,4,.6),mPensa:cl(q("mp",G.pensa,3,1),0,1),corsa:cl(q("co",G.corsa,11,1),0,1)};
  G.jq=1+(G.jq-1)*.5;G.sq=1+(G.sq-1)*.6;const x=q("x",G.x,4,.75),y=G.y,sq=q("sq",G.sq*G.jq,G.jq!==1?10:5,G.jq!==1?.78:.42),lean=q("le",G.lean,3,.55)+G.spin;P.x=x;P.air=y;P.giro=G.spin!==0;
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
// figura intera e ferma, per le miniature nella personalizzazione
function figura(el,look){let cv=el.querySelector("canvas");if(!cv){cv=document.createElement("canvas");el.append(cv)}const h=size(cv);if(!still.r){const e=document.createElement("i");still(e)}disegna(cv.getContext("2d"),h,still.p,opts({look:pulisci({...LOOK,...look,a:"niente"}),festa:""}))}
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
window.Arco={FORME,COLORI,SCARPE,TRAME,ACCESSORI,BASE,pulisci,Rig,disegna,attach,still,figura,wakeAll,refresh,setLook(o){LOOK=pulisci(o);refresh();return LOOK},get look(){return LOOK},ambiente(f,d){FESTA=f;DARK=d}};
})();
