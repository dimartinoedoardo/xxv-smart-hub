// Atmosfera delle feste: per ogni festività una scena 3D nel suo riquadro, decorazioni posate sulla barra delle
// sezioni e qualcosa di leggero nell'aria (neve, foglie, petali, coriandoli). Le immagini sono rese in 3D apposta per
// XXV Hub (niente materiale di altri): sfondo, rami e oggetto appeso sono strati separati, ognuno con una passata per
// la luce del cielo e una o due per le lucine. Qui la scheda grafica li ricompone: le luci tremolano, l'oggetto
// dondola, l'aria passa tra uno strato e l'altro e la prospettiva segue il dito.
// Tutto resta sul telefono: nessun dato letto o inviato. Si spegne in Profilo → Aspetto.
(function(){
const root=document.documentElement,$=id=>document.getElementById(id),KEY="ssh-feste";
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const dark=()=>{const t=get("ssh-theme");return t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme:dark)").matches)};
const on=()=>get(KEY)!=="off";
const D="/img/";
// bx = riquadro dell'oggetto appeso, pv = dove è appeso, amb = luce della notte, lk = forza delle lucine (giorno, notte)
// k = cosa c'è nell'aria: 0 neve, 1 foglie e petali, 2 coriandoli, 3 pulviscolo di luce
const TH={
 natale:{d:D+"natale/",f:n=>D+"natale/"+n+".webp",bx:[0.4,0.02,0.72,0.72],pv:[0.55,0.668],amb:[0.17,0.21,0.3],lk:[0.55,1],k:0,q:0.27,v:0.085,c:[[1,1,1]]},
 epifania:{d:D+"feste/epifania/",f:n=>D+(n[0]==="p"?"feste/epifania/":"natale/")+n+".webp",bx:[0.402,0.067,0.722,0.7],pv:[0.55,0.668],amb:[0.17,0.21,0.3],lk:[0.55,1],k:0,q:0.27,v:0.085,c:[[1,1,1]]},
 carnevale:{d:D+"feste/carnevale/",f:n=>/2$/.test(n)?"":D+"feste/carnevale/"+n+".webp",bx:[0.339,0.21,0.782,0.94],pv:[0.556,0.861],amb:[0.2,0.18,0.34],lk:[0.5,1],k:2,q:0.17,v:0.075,c:[[0.86,0.14,0.26],[0.97,0.7,0.14],[0.12,0.54,0.74],[0.5,0.24,0.68]]},
 pasqua:{d:D+"feste/pasqua/",f:n=>/2$/.test(n)?"":D+"feste/pasqua/"+n+".webp",bx:[0.469,0.117,0.702,0.76],pv:[0.573,0.729],amb:[0.3,0.32,0.46],lk:[0.35,1],k:1,q:0.13,v:0.06,c:[[0.98,0.72,0.8],[0.99,0.86,0.9],[0.96,0.62,0.72]]},
 italia:{d:D+"feste/italia/",f:n=>/2$/.test(n)?"":D+"feste/italia/"+n+".webp",bx:[0.457,0.011,0.738,0.751],pv:[0.588,0.721],amb:[0.3,0.32,0.46],lk:[0.35,1],k:2,q:0.10,v:0.075,c:[[0.04,0.5,0.22],[0.97,0.96,0.93],[0.8,0.09,0.11]]},
 lavoro:{d:D+"feste/lavoro/",f:n=>/2$/.test(n)?"":D+"feste/lavoro/"+n+".webp",bx:[0.355,0.186,0.745,1],pv:[0.547,0.936],amb:[0.3,0.32,0.46],lk:[0.35,1],k:3,q:0.15,v:-0.018,c:[[1,0.96,0.78],[0.92,1,0.7],[1,1,0.92]]},
 estate:{d:D+"feste/estate/",f:n=>/2$/.test(n)?"":D+"feste/estate/"+n+".webp",bx:[0.44,0.172,0.752,0.776],pv:[0.588,0.74],amb:[0.3,0.32,0.46],lk:[0.35,1],k:3,q:0.15,v:-0.018,c:[[1,0.95,0.72],[1,1,0.9],[0.8,0.95,1]]},
 autunno:{d:D+"feste/autunno/",f:n=>/2$/.test(n)?"":D+"feste/autunno/"+n+".webp",bx:[0.48,0.086,0.718,0.741],pv:[0.588,0.712],amb:[0.24,0.22,0.32],lk:[0.45,1],k:1,q:0.13,v:0.06,c:[[0.8,0.32,0.06],[0.86,0.52,0.1],[0.62,0.16,0.05]]},
 patrono:{d:D+"feste/patrono/",f:n=>/2$/.test(n)?"":D+"feste/patrono/"+n+".webp",bx:[0.412,0.142,0.714,0.963],pv:[0.557,0.902],amb:[0.17,0.19,0.32],lk:[0.6,1],k:3,q:0.15,v:-0.018,c:[[1,0.8,0.45],[1,0.9,0.65],[1,0.7,0.35]]}
};
// Che atmosfera c'è in una data: dal ponte dell'Immacolata all'Epifania è Natale; le altre partono qualche giorno prima.
const CAL=window.hubCal||{off:[],key:()=>""},add=(d,n)=>{const x=new Date(d+"T12:00");x.setDate(x.getDate()+n);return `${x.getFullYear()}-${String(x.getMonth()+1).padStart(2,"0")}-${String(x.getDate()).padStart(2,"0")}`};
const name=n=>{const k=CAL.key(n);return k==="inverno"?"natale":TH[k]?k:""};
function theme(d){const g=d.slice(5);if(g==="01-06")return "epifania";if(g>="12-07"||g<"01-06")return "natale";
  for(const [a,b,n] of CAL.off)if(d>=a&&d<=b&&name(n))return name(n);return ""}
const TODAY=add(new Date().toLocaleDateString("sv"),0);
function season(){const t=theme(TODAY);if(t)return t;for(const [a,b,n] of CAL.off)if(TODAY>=add(a,a===b?-2:-3)&&TODAY<=b&&name(n))return name(n);
  return CAL.end&&(TODAY>CAL.end||TODAY<CAL.start)?"estate":""}
const SEASON=season();
// Pasqua di qualunque anno (metodo di Gauss), per i saluti
function easter(y){const a=y%19,b=y%4,c=y%7,k=y/100|0,p=(13+8*k)/25|0,q=k/4|0,M=(15-p+k-q)%30,N=(4+k-q)%7,d=(19*a+M)%30,e=(2*b+4*c+6*d+N)%7;let m=22+d+e;if(d===29&&e===6)m=50;if(d===28&&e===6&&(11*M+11)%30<19)m=49;return add(`${y}-03-01`,m-1)}

// ---------- scena 3D ----------
const VS=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;
// S = sfondo, R = rami, P = palla rossa; 0 luce del cielo, 1 e 2 lucine, A trasparenza
uniform sampler2D S0,S1,S2,R0,R1,R2,RA,P0,P1,P2,PA;uniform vec2 R,T,F;uniform float t,N,L,W,V,Q,G;uniform vec3 AM,C[4];uniform vec4 BX;uniform vec2 PV,LK;uniform int K;
const float AR=16./9.;
vec3 g22(vec3 c){return pow(c,vec3(2.2));}
vec3 lg(vec3 c){c=g22(c);return c/max(vec3(.06),1.-c);}
float h1(vec2 q){q=fract(q*vec2(123.34,456.21));q+=dot(q,q+45.32);return fract(q.x*q.y);}
void neve(inout vec3 c,vec2 g,vec3 sc,int a,int b){
  for(int i=a;i<b;i++){
    float k=float(i)/11.,z=mix(1.18,.04,k);           // 1 = vicino, 0 = lontano
    float s=mix(2.6,21.,pow(k,.9)),sp=mix(1.,.34,k);
    vec2 pg=g-T*(z-.7)*vec2(AR,1.);
    vec2 c0=pg*s+vec2(W*sp*s+float(i)*7.31,V*sp*s+float(i)*3.7);
    c0.x+=.35*sin(t*.6+c0.y*.8+float(i));
    vec2 id=floor(c0),f=fract(c0)-.5;float r=h1(id+float(i)*17.);
    if(r>Q)continue;
    vec2 of=(vec2(h1(id+3.1),h1(id+9.7))-.5)*.5;of.x+=.12*sin(t*(.9+r)+r*40.);
    float bl=abs(z-.78),h=h1(id+5.5),ed=.02+bl*.17,dim=mix(.95,.40,clamp(bl*1.6,0.,1.));vec2 p=f-of;
    if(K==0){
      float rad=mix(.045,.095,h),ds=length(p*vec2(1.,1.+.12*sin(t+r*20.)));
      c=mix(c,sc*mix(1.,1.25,r),smoothstep(rad+ed,max(0.,rad-ed),ds)*dim);
    }else{
      vec3 q=C[int(h1(id+1.7)*3.99)];q*=q;
      if(K==3){ // pulviscolo: puntini di luce che si accendono e si spengono
        float ds=length(p),rad=mix(.05,.11,h);
        c+=q*(sc*.7+.25)*smoothstep(rad+ed*1.4,0.,ds)*(.35+.65*sin(t*(.6+r*2.)+r*60.)*sin(t*.37+r*9.))*dim*.9;
      }else{ // foglie, petali e coriandoli: girano su se stessi
        float an=t*(.5+r*3.)+r*40.,fl=max(.16,abs(cos(an*1.3+h*9.)));p=mat2(cos(an*.6),-sin(an*.6),sin(an*.6),cos(an*.6))*p;p.y/=fl;
        float rad=K==1?mix(.09,.15,h):mix(.06,.10,h),ds=K==1?length(p*vec2(1.,1.75+p.x*4.)):max(abs(p.x)*1.25,abs(p.y));
        c=mix(c,q*(sc*.95+.05)*mix(.72,1.2,fl),smoothstep(rad+ed,max(0.,rad-ed),ds)*dim);
      }
    }
  }
}
void main(){
  float ra=R.x/R.y;vec2 u=v-.5;
  if(ra<AR)u.x*=ra/AR;else u.y*=AR/ra;                // riempie il riquadro
  u=u*.92+F;vec2 g=(u-.5)*vec2(AR,1.);
  // ogni strato si sposta in base alla distanza: vicini di più, lontani al contrario
  vec2 us=u+T*.62,ur=u-T*.02,up=u-T*.16;
  // la palla dondola attorno al ramo
  vec2 e=(up-PV)*vec2(AR,1.);float cs=cos(G),sn=sin(G);up=PV+vec2(cs*e.x+sn*e.y,-sn*e.x+cs*e.y)/vec2(AR,1.);
  vec2 b=(up-BX.xy)/(BX.zw-BX.xy);float in_=step(0.,b.x)*step(b.x,1.)*step(0.,b.y)*step(b.y,1.);
  float w1=L*(.80+.20*sin(t*1.7+u.x*19.)*sin(t*1.1-u.y*13.)),w2=L*(.80+.20*sin(t*1.3+2.1-u.x*17.)*sin(t*1.9+u.y*15.));
  vec3 amb=mix(vec3(1.6),AM*1.6,N);float lk=mix(LK.x,LK.y,N);
  vec3 gl=lg(textureLod(S1,u,6.).rgb)*w1+lg(textureLod(S2,u,6.).rgb)*w2+(lg(textureLod(R1,u,6.).rgb)*w1+lg(textureLod(R2,u,6.).rgb)*w2)*.6;
  vec3 sc=mix(vec3(1.,1.02,1.05),AM*1.2,N)+gl*mix(.25,.9,N);
  vec3 c=g22(texture(S0,us).rgb)*amb+(lg(texture(S1,us).rgb)*w1+lg(texture(S2,us).rgb)*w2)*lk;
  neve(c,g,sc,5,12);
  float a=texture(RA,ur).r;
  c=c*(1.-a)+g22(texture(R0,ur).rgb)*amb+(lg(texture(R1,ur).rgb)*w1+lg(texture(R2,ur).rgb)*w2)*lk;
  neve(c,g,sc,3,5);
  a=texture(PA,b).r*in_;
  c=c*(1.-a)+(g22(texture(P0,b).rgb)*amb+(lg(texture(P1,b).rgb)*w1+lg(texture(P2,b).rgb)*w2)*lk)*in_;
  neve(c,g,sc,0,3);
  c*=1.-.28*dot(v-.5,v-.5)*N;
  c=max(c,vec3(0.));c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(h1(gl_FragCoord.xy+fract(t))-.5)/255.,1.);
}`;
let SC=null; // la scena è una sola e si sposta dove serve; ogni tema carica le sue immagini la prima volta
function scene(){
  if(SC)return SC;
  const el=document.createElement("div");el.className="xs";el.setAttribute("aria-hidden","true");
  const cv=document.createElement("canvas");el.appendChild(cv);let key="",M=null;
  SC={el,poster(){if(key)el.style.backgroundImage=`url(${TH[key].d}${dark()?"notte":"giorno"}.webp)`},use(k){if(k===key)return;key=k;M=TH[k];cv.classList.remove("on");SC.poster();pick&&pick()}};let pick=null;
  const gl=cv.getContext("webgl2",{alpha:false,antialias:false,powerPreference:"low-power"});if(!gl)return SC;
  let U={},P=null,ready=0,raf=0,vis=false,last=0,t=0,W=0,V=0,gx=0,gy=.0,flash=0,N=dark()?1:0,px=0,py=0,tx=0,ty=0,q=1,slow=0,frames=0,G=0,Gv=0,lx=0,ly=0;
  const sh=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  const TX=["s0","s1","s2","r0","r1","r2","ra","p0","p1","p2","pa"],TU=["S0","S1","S2","R0","R1","R2","RA","P0","P1","P2","PA"],IMG={},TEX={};
  function setup(){
    P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(P));gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,"p");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    [...TU,"R","T","F","t","N","L","W","V","Q","G","AM","C","BX","PV","LK","K"].forEach(k=>U[k]=gl.getUniformLocation(P,k));TU.forEach((k,i)=>gl.uniform1i(U[k],i));gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true)}
  // immagini e misure del tema scelto
  function bind(k){
    if(!TEX[k])TEX[k]=IMG[k].map(im=>{const x=gl.createTexture();gl.activeTexture(gl.TEXTURE0);gl.bindTexture(gl.TEXTURE_2D,x);
      if(im)gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);else gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([0,0,0,255]));
      gl.generateMipmap(gl.TEXTURE_2D);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);return x});
    TEX[k].forEach((x,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,x)});
    const m=TH[k],c=m.c;gl.uniform3fv(U.AM,m.amb);gl.uniform2fv(U.LK,m.lk);gl.uniform4fv(U.BX,m.bx);gl.uniform2fv(U.PV,m.pv);gl.uniform1i(U.K,m.k);gl.uniform3fv(U.C,[0,1,2,3].flatMap(i=>c[i%c.length]))}
  pick=()=>{const k=key;ready=0;if(IMG[k]){try{bind(k);ready=1;go()}catch(e){}return}
    Promise.all(TX.map(n=>new Promise((ok,no)=>{const u=TH[k].f(n);if(!u)return ok(null);const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=u}))).then(a=>{IMG[k]=a;if(!P)setup();if(key===k){bind(k);ready=1;go()}}).catch(e=>{console.warn("scena",e)})};
  function size(){const r=el.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1)*q,w=Math.max(1,Math.round(r.width*k)),h=Math.max(1,Math.round(r.height*k));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}return r}
  function draw(){
    gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.T,px,py);gl.uniform2f(U.F,.5,cv.width/cv.height>1.9?.5+((M.bx[1]+M.bx[3])/2-.5)*.45:.52);gl.uniform1f(U.t,t);gl.uniform1f(U.N,N);gl.uniform1f(U.L,1+flash*.7);gl.uniform1f(U.W,W);gl.uniform1f(U.V,V);gl.uniform1f(U.Q,M.q);gl.uniform1f(U.G,G);
    gl.drawArrays(gl.TRIANGLES,0,3);if(!cv.classList.contains("on"))cv.classList.add("on")}
  function tick(ms){
    raf=0;if(!vis||document.hidden||!ready)return;
    const dt=Math.max(0,Math.min(.05,(ms-(last||ms))/1000));last=ms;t+=dt;
    // un valore non valido resterebbe per sempre e farebbe diventare nera la scena: si riparte dalla posa di riposo
    if(![px,py,tx,ty,G,Gv,gx,gy,W,V,N,flash,lx,ly].every(Number.isFinite)){px=py=tx=ty=G=Gv=gx=gy=W=V=flash=lx=0;ly=scrollY;N=dark()?1:0}
    if(frames++>30&&dt>.045){if(++slow>30&&q>.65){q-=.15;slow=0}}else if(slow>0)slow-=.5; // telefono lento (sotto i 22 al secondo): meno pixel. A 30, come in risparmio energetico, resta nitida
    const r=size();if(r.width<2){raf=requestAnimationFrame(tick);return}const mid=(r.top+r.height/2)/innerHeight-.5;
    const f=1-Math.pow(.0025,dt);
    const ax=tx+.014*Math.sin(t*.31),ay=ty+.007*Math.sin(t*.43)-mid*.045;px+=(ax-px)*f;py+=(ay-py)*f;
    // pendolo: la spinta arriva da dito, scorrimento della pagina e folate
    const sy=scrollY;if(last&&dt>0){Gv+=((px-lx)*9-(sy-ly)*.0009)+gx*.9*dt;lx=px;ly=sy;for(let k=0;k<2;k++){Gv+=(-22*G-1.1*Gv)*dt/2+.06*Math.sin(t*.9)*dt/2;G+=Gv*dt/2}G=Math.max(-.32,Math.min(.32,G))}
    gx*=Math.pow(.32,dt);gy*=Math.pow(.32,dt);flash*=Math.pow(.18,dt);
    W-=(.012+.010*Math.sin(t*.23)+gx)*dt;V+=(M.v+gy)*dt;
    const n=dark()?1:0;N+=(n-N)*(1-Math.pow(.02,dt));
    draw();raf=requestAnimationFrame(tick)}
  const go=()=>{if(!raf&&vis&&ready&&!document.hidden){last=0;if(calm()){size();t=2.2;V=.4;N=dark()?1:0;draw();return}raf=requestAnimationFrame(tick)}};
  new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;go()}).observe(el);
  document.addEventListener("visibilitychange",go);
  // dito o mouse: la prospettiva segue; un tocco alza una folata e ravviva le luci
  // se la pagina si ridisegna mentre il dito è premuto il riquadro può misurare 0: quel movimento non conta
  const lim=v=>Math.max(-.5,Math.min(.5,v)),mv=e=>{const r=el.getBoundingClientRect();if(r.width<2||r.height<2)return;tx=lim((e.clientX-r.left)/r.width-.5)*-.07;ty=lim((e.clientY-r.top)/r.height-.5)*.045};
  el.addEventListener("pointermove",mv);["pointerleave","pointerup","pointercancel"].forEach(k=>el.addEventListener(k,e=>{if(k!=="pointerup"||e.pointerType!=="mouse")tx=ty=0}));
  el.addEventListener("click",e=>{e.stopPropagation();if(calm())return;const r=el.getBoundingClientRect();gx=(e.clientX-r.left<r.width/2?-1:1)*.55;gy=-.22;flash=1;Gv+=(e.clientX-r.left<r.width*.56?1:-1)*1.5;go()});
  cv.addEventListener("webglcontextlost",e=>{e.preventDefault();ready=0;cv.classList.remove("on")});cv.addEventListener("webglcontextrestored",()=>{try{Object.keys(TEX).forEach(k=>delete TEX[k]);setup();bind(key);ready=1;go()}catch(e){}});
  matchMedia("(prefers-color-scheme:dark)").addEventListener("change",()=>{SC.poster();go()});
  new MutationObserver(()=>{SC.poster();go()}).observe(root,{attributes:true,attributeFilter:["data-theme","style","class"]});
  SC.go=go;
  return SC}
function mount(){const h=on()&&document.querySelector(".view.on .xslot");if(!h)return;const s=scene();s.use(h.dataset.k);if(s.el.parentNode!==h){h.appendChild(s.el);s.go&&s.go()}}

// ---------- aria leggera dietro alle schede ----------
let SN=null,AK="";
function air(){
  if(SN||calm())return;
  const c=document.createElement("canvas");c.className="xsnow";c.setAttribute("aria-hidden","true");document.body.prepend(c);const x=c.getContext("2d");let w=0,h=0,k=1,raf=0,last=0,t=0,sy=scrollY,F=[],spr=[],m=TH[AK];
  const rgb=a=>a.map(v=>Math.round(v*255)).join(",");
  // le figure si disegnano una volta sola, poi si spostano e si girano
  const mk=()=>{m=TH[AK];const D=dark(),S=(n,f)=>{const s=document.createElement("canvas");s.width=s.height=n;f(s.getContext("2d"),n/2);return s};
    if(m.k===0||m.k===3)spr=[0,1,2].map(i=>S(64,(g,o)=>{const q=g.createRadialGradient(o,o,0,o,o,o),co=m.k===3?(D?rgb(m.c[i%m.c.length]):"214,160,70"):D?"235,241,255":"206,216,231",e=m.k===3?.02:[.0,.35,.62][i];q.addColorStop(0,`rgba(${co},1)`);q.addColorStop(Math.max(.01,e),`rgba(${co},${[.75,.9,.9][i]})`);q.addColorStop(1,`rgba(${co},0)`);g.fillStyle=q;g.beginPath();g.arc(o,o,o-6,0,7);g.fill()}));
    else spr=m.c.map(a=>S(48,(g,o)=>{const co=rgb(a);if(m.k===2){g.fillStyle=`rgb(${co})`;g.fillRect(o-15,o-11,30,22)}else{const q=g.createLinearGradient(4,0,44,0);q.addColorStop(0,`rgb(${co})`);q.addColorStop(1,`rgba(${co},.72)`);g.fillStyle=q;g.beginPath();g.moveTo(3,o);g.bezierCurveTo(14,o-15,34,o-13,45,o);g.bezierCurveTo(34,o+13,14,o+15,3,o);g.fill()}}))};
  const fit=()=>{k=Math.min(2,devicePixelRatio||1);w=innerWidth;h=innerHeight+(parseFloat(document.documentElement.style.getPropertyValue("--vgap"))||0);c.width=w*k;c.height=h*k;const n=Math.round(Math.min(90,26+w*h/16000)*(m.k===0?1:m.k===3?.7:.5));while(F.length<n){const z=Math.pow(Math.random(),1.7);F.push({x:Math.random(),y:Math.random(),z,p:Math.random()*6.3,s:.6+Math.random()*.8,i:Math.random()})}F.length=n};
  const tick=ms=>{raf=0;if(document.hidden||!SN)return;const d=Math.min(.05,(ms-(last||ms))/1000);last=ms;t+=d;const ds=scrollY-sy;sy=scrollY;x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);const D=dark(),al=D?.72:1,vy=m.k===3?-.35:m.k===0?1:.8;
    for(const f of F){f.y+=(d*(14+f.z*46)*f.s*vy-ds*(.08+f.z*.35))/h;f.x+=d*(4*Math.sin(t*.5+f.p)+3)*(.4+f.z)/w;if(f.y>1.03){f.y-=1.06;f.x=Math.random()}else if(f.y<-.04)f.y+=1.06;if(f.x>1.03)f.x-=1.06;
      const X=f.x*w+Math.sin(t*(.7+f.s*.4)+f.p)*(5+f.z*9),Y=f.y*h;
      if(m.k===0||m.k===3){const R=(1.1+f.z*4.6)*1.35;x.globalAlpha=al*(f.z>.72?.42:.28+f.z*.8)*(m.k===3?(D?.75:.5)*(.4+.6*Math.abs(Math.sin(t*.5*f.s+f.p))):1);x.drawImage(spr[f.z>.72?0:f.z>.3?1:2],X-R,Y-R,2*R,2*R)}
      else{const R=(m.k===1?5:3.4)+f.z*(m.k===1?7:4),a=t*(.5+f.s)+f.p,fl=Math.cos(a*1.3+f.p);x.globalAlpha=al*(.34+f.z*.4);const cs=Math.cos(a*.6),sn=Math.sin(a*.6);x.setTransform(k*cs,k*sn,-k*sn*fl,k*cs*fl,k*X,k*Y);x.drawImage(spr[f.i*spr.length|0],-R,-R,2*R,2*R);x.setTransform(k,0,0,k,0,0)}}
    raf=requestAnimationFrame(tick)};
  const go=()=>{if(!raf&&!document.hidden&&SN){last=0;raf=requestAnimationFrame(tick)}},me=SN={c,off(){SN=null;cancelAnimationFrame(raf);c.remove()},set(){mk();F.length=0;fit()}};mk();fit();
  addEventListener("resize",()=>SN===me&&fit());document.addEventListener("visibilitychange",()=>SN===me&&go());matchMedia("(prefers-color-scheme:dark)").addEventListener("change",()=>SN===me&&mk());new MutationObserver(()=>SN===me&&mk()).observe(root,{attributes:true,attributeFilter:["data-theme"]});go()}

// ---------- interruttore e avvio ----------
// Toccando una festa nel calendario tutta l'app ne prende l'atmosfera, finché si resta su quel giorno.
function apply(){
  const s=on()?(document.querySelector("#v-agenda.on #calDay .xslot")||{dataset:{}}).dataset.k||SEASON:"";
  if(s!==AK){AK=s;root.classList.toggle("festa",!!s);if(s)root.dataset.festa=s;else delete root.dataset.festa;
    const n=document.querySelector("nav.lg .xcap");if(n&&s){n.style.setProperty("--cap",`url(/img/feste/barra-${s}.webp)`);if(!calm())n.getAnimations&&n.animate([{opacity:0,transform:"translateY(-10px)"},{opacity:1,transform:"none"}],{duration:600,easing:"cubic-bezier(.2,.8,.2,1)"})}
    if(!s){if(SN)SN.off()}else if(SN)SN.set();else air()}
  mount();
  document.querySelectorAll("#festeSeg button").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.f==="on")===on()))}
// saluto del giorno, con il nome
window.festaSaluto=(d,nm)=>{if(!on())return "";const g=d.slice(5),y=+d.slice(0,4),E=easter(y);
  const t={"11-01":"Buon Ognissanti","11-30":"Buona festa del patrono","12-08":"Buona Immacolata","12-24":"Buona vigilia","12-25":"Buon Natale","12-26":"Buon Santo Stefano","12-31":"Buon ultimo dell'anno","01-01":"Buon "+y,"01-06":"Buona Epifania","04-25":"Buon XXV Aprile","05-01":"Buon Primo Maggio","06-02":"Buona festa della Repubblica"}[g]||(d===E?"Buona Pasqua":d===add(E,1)?"Buona Pasquetta":d===add(E,-47)?"Buon martedì grasso":"");
  const n=(nm||"").trim().split(/\s+/)[0];return t?t+(n?", "+n:""):""};
// tema della scena per un giorno senza scuola ("" se spenta o se quel giorno non ne ha una)
window.festaTema=(d,n)=>on()?theme(d)||name(n):"";
if($("themeSeg")){const seg=$("themeSeg"),b=document.createElement("div");
  b.innerHTML='<p class="lbl" style="margin-top:18px">Atmosfera delle feste</p><div class="seg" id="festeSeg" style="grid-template-columns:1fr 1fr" role="group" aria-label="Atmosfera delle feste"><button type="button" data-f="on" aria-pressed="true">Accesa</button><button type="button" data-f="off" aria-pressed="false">Spenta</button></div><p class="note">Scene 3D e decorazioni per Natale, Carnevale, Pasqua e le altre feste. Spegnila se preferisci l\'app di sempre o vuoi risparmiare batteria.</p>';
  let at=seg;[...b.childNodes].forEach(n=>{at.after(n);at=n});
  $("festeSeg").addEventListener("click",e=>{const x=e.target.closest("[data-f]");if(!x)return;set(KEY,x.dataset.f);apply();if(window.hubRedraw)hubRedraw()})}
const nav=document.querySelector("nav.lg");if(nav){const s=document.createElement("i");s.className="xcap";s.setAttribute("aria-hidden","true");nav.appendChild(s)}
let due=0;const soon=()=>{if(!due)due=requestAnimationFrame(()=>{due=0;apply()})};
[$("v-oggi"),$("calDay")].forEach(o=>o&&new MutationObserver(soon).observe(o,{childList:true,subtree:true}));
document.querySelectorAll(".view").forEach(v=>new MutationObserver(soon).observe(v,{attributes:true,attributeFilter:["class"]}));
if(window.hubRedraw)hubRedraw();apply();
})();
