// Atmosfera di Natale (dall'8 dicembre al 6 gennaio): scena 3D nel riquadro delle vacanze, neve leggera dietro
// alle schede e neve posata sulla barra. Le immagini sono rese in 3D apposta per XXV Hub (niente materiale di altri):
// sfondo, rami e palla sono strati separati, ognuno con una passata per la luce del cielo e due per le lucine.
// Qui la scheda grafica li ricompone: le luci tremolano, la neve passa tra uno strato e l'altro, la palla dondola
// e la prospettiva segue il dito.
// Tutto resta sul telefono: nessun dato letto o inviato. Si spegne in Profilo → Aspetto.
(function(){
const root=document.documentElement,$=id=>document.getElementById(id),KEY="ssh-feste";
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const now=new Date(),mmdd=(now.getMonth()+1)*100+now.getDate(),SEASON=mmdd>=1208||mmdd<=106;
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
const dark=()=>{const t=get("ssh-theme");return t==="dark"||(t!=="light"&&matchMedia("(prefers-color-scheme:dark)").matches)};
const on=()=>SEASON&&get(KEY)!=="off";
const DIR="/img/natale/";

// ---------- scena 3D ----------
const VS=`#version 300 es
in vec2 p;out vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FS=`#version 300 es
precision highp float;in vec2 v;out vec4 o;
// S = sfondo, R = rami, P = palla rossa; 0 luce del cielo, 1 e 2 lucine, A trasparenza
uniform sampler2D S0,S1,S2,R0,R1,R2,RA,P0,P1,P2,PA;uniform vec2 R,T,F;uniform float t,N,L,W,V,Q,G;
const float AR=16./9.;const vec4 BX=vec4(.40,.02,.72,.72);const vec2 PV=vec2(.550,.668);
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
    float bl=abs(z-.78),rad=mix(.045,.095,h1(id+5.5)),ed=.02+bl*.17;
    float ds=length((f-of)*vec2(1.,1.+.12*sin(t+r*20.)));
    c=mix(c,sc*mix(1.,1.25,r),smoothstep(rad+ed,max(0.,rad-ed),ds)*mix(.95,.40,clamp(bl*1.6,0.,1.)));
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
  vec3 amb=mix(vec3(1.6),vec3(.17,.21,.30)*1.6,N);float lk=mix(.55,1.,N);
  vec3 gl=lg(textureLod(S1,u,6.).rgb)*w1+lg(textureLod(S2,u,6.).rgb)*w2+(lg(textureLod(R1,u,6.).rgb)*w1+lg(textureLod(R2,u,6.).rgb)*w2)*.6;
  vec3 sc=mix(vec3(1.,1.02,1.05),vec3(.20,.25,.36),N)+gl*mix(.25,.9,N);
  vec3 c=g22(texture(S0,us).rgb)*amb+(lg(texture(S1,us).rgb)*w1+lg(texture(S2,us).rgb)*w2)*lk;
  neve(c,g,sc,5,12);
  float a=texture(RA,ur).r;
  c=c*(1.-a)+g22(texture(R0,ur).rgb)*amb+(lg(texture(R1,ur).rgb)*w1+lg(texture(R2,ur).rgb)*w2)*lk;
  neve(c,g,sc,3,5);
  a=texture(PA,b).r*in_;
  c=c*(1.-a)+(g22(texture(P0,b).rgb)*amb+(lg(texture(P1,b).rgb)*w1+lg(texture(P2,b).rgb)*w2)*lk)*in_;
  neve(c,g,sc,0,3);
  c*=1.-.28*dot(v-.5,v-.5)*N;
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14);
  o=vec4(pow(clamp(c,0.,1.),vec3(1./2.2))+(h1(gl_FragCoord.xy+fract(t))-.5)/255.,1.);
}`;
let SC=null; // la scena è una sola e si sposta dove serve
function scene(){
  if(SC)return SC;
  const el=document.createElement("div");el.className="xs";el.setAttribute("aria-hidden","true");
  const cv=document.createElement("canvas");el.appendChild(cv);
  SC={el,poster(){el.style.backgroundImage=`url(${DIR}${dark()?"notte":"giorno"}.webp)`}};SC.poster();
  const gl=cv.getContext("webgl2",{alpha:false,antialias:false,powerPreference:"low-power"});if(!gl)return SC;
  let U={},ready=0,raf=0,vis=false,t0=0,last=0,t=0,W=0,V=0,gx=0,gy=.0,flash=0,N=dark()?1:0,px=0,py=0,tx=0,ty=0,q=1,slow=0,frames=0;
  const sh=(k,s)=>{const x=gl.createShader(k);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw new Error(gl.getShaderInfoLog(x));return x};
  const TX=["s0","s1","s2","r0","r1","r2","ra","p0","p1","p2","pa"],TU=["S0","S1","S2","R0","R1","R2","RA","P0","P1","P2","PA"];let G=0,Gv=0,lx=0,ly=0;let IM=null;
  function setup(){
    const P=gl.createProgram();gl.attachShader(P,sh(gl.VERTEX_SHADER,VS));gl.attachShader(P,sh(gl.FRAGMENT_SHADER,FS));gl.linkProgram(P);if(!gl.getProgramParameter(P,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(P));gl.useProgram(P);
    gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const a=gl.getAttribLocation(P,"p");gl.enableVertexAttribArray(a);gl.vertexAttribPointer(a,2,gl.FLOAT,false,0,0);
    [...TU,"R","T","F","t","N","L","W","V","Q","G"].forEach(k=>U[k]=gl.getUniformLocation(P,k));
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
    IM.forEach((im,i)=>{gl.activeTexture(gl.TEXTURE0+i);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,im);gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR_MIPMAP_LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.uniform1i(U[TU[i]],i)});
    ready=1}
  function size(){const r=el.getBoundingClientRect(),k=Math.min(2,devicePixelRatio||1)*q,w=Math.max(1,Math.round(r.width*k)),h=Math.max(1,Math.round(r.height*k));if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}return r}
  function draw(){
    gl.viewport(0,0,cv.width,cv.height);gl.uniform2f(U.R,cv.width,cv.height);gl.uniform2f(U.T,px,py);gl.uniform2f(U.F,.5,cv.width/cv.height>1.9?.45:.52);gl.uniform1f(U.t,t);gl.uniform1f(U.N,N);gl.uniform1f(U.L,1+flash*.7);gl.uniform1f(U.W,W);gl.uniform1f(U.V,V);gl.uniform1f(U.Q,.27);gl.uniform1f(U.G,G);
    gl.drawArrays(gl.TRIANGLES,0,3);if(!cv.classList.contains("on"))cv.classList.add("on")}
  function tick(ms){
    raf=0;if(!vis||document.hidden||!ready)return;
    const dt=Math.min(.05,(ms-(last||ms))/1000);last=ms;t+=dt;
    if(frames++>30&&dt>.045){if(++slow>30&&q>.65){q-=.15;slow=0}}else if(slow>0)slow-=.5; // telefono lento (sotto i 22 al secondo): meno pixel. A 30, come in risparmio energetico, resta nitida
    const r=size(),mid=(r.top+r.height/2)/innerHeight-.5;
    const f=1-Math.pow(.0025,dt);
    const ax=tx+.014*Math.sin(t*.31),ay=ty+.007*Math.sin(t*.43)-mid*.045;px+=(ax-px)*f;py+=(ay-py)*f;
    // pendolo: la spinta arriva da dito, scorrimento della pagina e folate
    const sy=scrollY;if(last&&dt>0){Gv+=((px-lx)*9-(sy-ly)*.0009)+gx*.9*dt;lx=px;ly=sy;for(let k=0;k<2;k++){Gv+=(-22*G-1.1*Gv)*dt/2+.06*Math.sin(t*.9)*dt/2;G+=Gv*dt/2}G=Math.max(-.32,Math.min(.32,G))}
    gx*=Math.pow(.32,dt);gy*=Math.pow(.32,dt);flash*=Math.pow(.18,dt);
    W-=(.012+.010*Math.sin(t*.23)+gx)*dt;V+=(.085+gy)*dt;
    const n=dark()?1:0;N+=(n-N)*(1-Math.pow(.02,dt));
    draw();raf=requestAnimationFrame(tick)}
  const go=()=>{if(!raf&&vis&&ready&&!document.hidden){last=0;if(calm()){size();t=2.2;V=.4;N=dark()?1:0;draw();return}raf=requestAnimationFrame(tick)}};
  new IntersectionObserver(e=>{vis=e[e.length-1].isIntersecting;go()}).observe(el);
  document.addEventListener("visibilitychange",go);
  // dito o mouse: la prospettiva segue; un tocco alza una folata e ravviva le luci
  const mv=e=>{const r=el.getBoundingClientRect();tx=((e.clientX-r.left)/r.width-.5)*-.07;ty=((e.clientY-r.top)/r.height-.5)*.045};
  el.addEventListener("pointermove",mv);["pointerleave","pointerup","pointercancel"].forEach(k=>el.addEventListener(k,e=>{if(k!=="pointerup"||e.pointerType!=="mouse")tx=ty=0}));
  el.addEventListener("click",e=>{e.stopPropagation();if(calm())return;const r=el.getBoundingClientRect();gx=(e.clientX-r.left<r.width/2?-1:1)*.55;gy=-.22;flash=1;Gv+=(e.clientX-r.left<r.width*.56?1:-1)*1.5;go()});
  cv.addEventListener("webglcontextlost",e=>{e.preventDefault();ready=0;cv.classList.remove("on")});cv.addEventListener("webglcontextrestored",()=>{try{setup();go()}catch(e){}});
  matchMedia("(prefers-color-scheme:dark)").addEventListener("change",()=>{SC.poster();go()});
  new MutationObserver(()=>{SC.poster();go()}).observe(root,{attributes:true,attributeFilter:["data-theme","style","class"]});
  Promise.all(TX.map(n=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=DIR+n+".webp"}))).then(a=>{IM=a;setup();go()}).catch(e=>{console.warn("scena",e)});
  SC.go=go;SC.gust=()=>{gx=.5;gy=-.2;flash=1};
  SC.debug=(a)=>{t=a;V=a*.085;W=-a*.012;N=dark()?1:0;size();if(ready)draw();return ready};
  return SC}
function mount(){if(!on())return;const h=document.querySelector(".view.on .xslot")||document.querySelector(".xslot");if(!h)return;const s=scene();if(s.el.parentNode!==h){h.appendChild(s.el);s.go&&s.go()}}

// ---------- neve leggera dietro alle schede ----------
let SN=null;
function snow(){
  if(SN||calm())return;
  const c=document.createElement("canvas");c.className="xsnow";c.setAttribute("aria-hidden","true");document.body.prepend(c);const x=c.getContext("2d");let w=0,h=0,k=1,raf=0,last=0,t=0,sy=scrollY,F=[],spr=[];
  const mk=()=>{spr=[0,1,2].map(i=>{const s=document.createElement("canvas"),n=64;s.width=s.height=n;const g=s.getContext("2d"),q=g.createRadialGradient(n/2,n/2,0,n/2,n/2,n/2),co=dark()?"235,241,255":"206,216,231",e=[.0,.35,.62][i];q.addColorStop(0,`rgba(${co},1)`);q.addColorStop(Math.max(.01,e),`rgba(${co},${[.75,.9,.9][i]})`);q.addColorStop(1,`rgba(${co},0)`);
    g.fillStyle=q;g.beginPath();g.arc(n/2,n/2,n/2-6,0,7);g.fill();return s})};
  const fit=()=>{k=Math.min(2,devicePixelRatio||1);w=innerWidth;h=innerHeight;c.width=w*k;c.height=h*k;const n=Math.round(Math.min(90,26+w*h/16000));while(F.length<n){const z=Math.pow(Math.random(),1.7);F.push({x:Math.random(),y:Math.random(),z,p:Math.random()*6.3,s:.6+Math.random()*.8})}F.length=n};
  const tick=ms=>{raf=0;if(document.hidden||!SN)return;const d=Math.min(.05,(ms-(last||ms))/1000);last=ms;t+=d;const ds=scrollY-sy;sy=scrollY;x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);const al=dark()?.72:1;
    for(const f of F){const r=1.1+f.z*4.6;f.y+=(d*(14+f.z*46)*f.s-ds*(.08+f.z*.35))/h;f.x+=d*(4*Math.sin(t*.5+f.p)+3)*(.4+f.z)/w;if(f.y>1.03){f.y-=1.06;f.x=Math.random()}else if(f.y<-.04)f.y+=1.06;if(f.x>1.03)f.x-=1.06;
      const X=f.x*w+Math.sin(t*(.7+f.s*.4)+f.p)*(5+f.z*9);x.globalAlpha=al*(f.z>.72?.42:.28+f.z*.8);const R=r*1.35;x.drawImage(spr[f.z>.72?0:f.z>.3?1:2],X-R,f.y*h-R,2*R,2*R)}
    raf=requestAnimationFrame(tick)};
  const go=()=>{if(!raf&&!document.hidden&&SN){last=0;raf=requestAnimationFrame(tick)}};
  SN={c,off(){SN=null;cancelAnimationFrame(raf);c.remove()},mk};mk();fit();addEventListener("resize",()=>SN&&fit());document.addEventListener("visibilitychange",go);matchMedia("(prefers-color-scheme:dark)").addEventListener("change",()=>SN&&mk());new MutationObserver(()=>SN&&mk()).observe(root,{attributes:true,attributeFilter:["data-theme","style"]});go()}

// ---------- interruttore e avvio ----------
function apply(){const a=on();root.classList.toggle("xmas",a);if(a){mount();snow()}else if(SN)SN.off();
  document.querySelectorAll("#festeSeg button").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.f==="on")===a))}
// saluto del giorno, con il nome
window.festaSaluto=(d,name)=>{if(!on())return "";const g=d.slice(5),y=d.slice(0,4),t={"12-24":"Buona vigilia","12-25":"Buon Natale","12-26":"Buon Santo Stefano","12-31":"Buon ultimo dell'anno","01-01":"Buon "+y,"01-06":"Buona Epifania"}[g];const n=(name||"").trim().split(/\s+/)[0];return t?t+(n?", "+n:""):""};
window.festaOn=on;
if(SEASON&&$("themeSeg")){const seg=$("themeSeg"),b=document.createElement("div");
  b.innerHTML='<p class="lbl" style="margin-top:18px">Atmosfera di Natale</p><div class="seg" id="festeSeg" style="grid-template-columns:1fr 1fr" role="group" aria-label="Atmosfera di Natale"><button type="button" data-f="on" aria-pressed="true">Accesa</button><button type="button" data-f="off" aria-pressed="false">Spenta</button></div><p class="note">Neve e scena 3D fino all\'Epifania. Spegnila se preferisci l\'app di sempre o vuoi risparmiare batteria.</p>';
  let at=seg;[...b.childNodes].forEach(n=>{at.after(n);at=n});
  $("festeSeg").addEventListener("click",e=>{const x=e.target.closest("[data-f]");if(!x)return;set(KEY,x.dataset.f);apply();if(typeof render==="function")try{render()}catch(_){}})}
const nav=document.querySelector("nav.lg");if(nav&&SEASON){const s=document.createElement("i");s.className="xcap";s.setAttribute("aria-hidden","true");nav.appendChild(s)}
const O=$("v-oggi");if(O&&SEASON)new MutationObserver(()=>{if(on())mount()}).observe(O,{childList:true,subtree:true});
apply();
window.festaScena=()=>SC;
})();
