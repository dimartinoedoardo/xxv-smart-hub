// Lem, l'assistente di XXV Hub: una gru di carta (le gru sono nello stemma di Portogruaro).
// Un foglio quadrato con la stessa topologia dell'origami vero: i quattro angoli diventano becco, coda e punte delle ali.
(function(){
const V=[],F=[];const add=(k,fl,p3,ex)=>{V.push({k,fl,p3,...(ex||{})});return V.length-1},id={};
// fl = posizione sul foglio (diagonali: x testa/coda, y ali); p3 = posizione piegata; w = ala (lato, campata)
const P=(k,fl,p3,ex)=>id[k]=add(k,fl,p3,ex);
P("P",[0,0],[0,.17,0]);
for(const d of[1,-1]){const n=d>0?"h":"t";
  P(n+"A",[.34*d,0],[.36*d,.02,0]);
  P(n+"H",[.76*d,0],d>0?[.86,.80,0]:[-.80,.34,0],{neck:d>0?1:0});
  P(n+"N",[1*d,0],d>0?[1.17,.66,0]:[-1.20,.52,0],{neck:d>0?2:0});
  for(const s of[1,-1]){
    P(n+"G"+s,[.30*d,.26*s],[.15*d,.13,.075*s]);
    P(n+"g"+s,[.78*d,.22*s],d>0?[.775,.825,.05*s]:[-.77,.44,.05*s],{neck:d>0?1:0});
    P(n+"E"+s,[.5*d,.5*s],[.46*d,-.02,.10*s]);
  }}
for(const s of[1,-1]){P("M"+s,[0,.38*s],null,{w:s,x:.0,v:.42});P("Q"+s,[0,.72*s],null,{w:s,x:-.06,v:.84});P("W"+s,[0,1*s],null,{w:s,x:-.30,v:1.42})}
const t=(a,b,c)=>F.push([id[a],id[b],id[c]]);
for(const n of["h","t"])for(const s of[1,-1]){
  t("P",n+"A",n+"G"+s);t("P",n+"G"+s,"M"+s);t(n+"A",n+"H",n+"g"+s);t(n+"A",n+"g"+s,n+"G"+s);t(n+"H",n+"N",n+"g"+s);
  t(n+"G"+s,n+"g"+s,n+"E"+s);t(n+"G"+s,n+"E"+s,"M"+s);t("M"+s,n+"E"+s,"Q"+s);t("Q"+s,n+"E"+s,"W"+s)}
P("K",[0,0],[.02,-.30,0],{body:1});for(const s of[1,-1])for(const n of["h","t"])P("k"+n+"E"+s,[n=="h"?.5:-.5,.5*s],[n=="h"?.46:-.46,-.02,.10*s],{body:1});
P("khA",[.34,0],[.36,.02,0],{body:1});P("ktA",[-.34,0],[-.36,.02,0],{body:1});
for(const s of[1,-1]){t("khE"+s,"ktE"+s,"K");t("khA","khE"+s,"K");t("ktE"+s,"ktA","K")}
const N=F.length*3,pos=new Float32Array(N*3),nor=new Float32Array(N*3),uv=new Float32Array(N*2),bar=new Float32Array(N*3),bod=new Float32Array(N);
F.forEach((f,i)=>f.forEach((v,j)=>{const o=i*3+j;uv.set(V[v].fl,o*2);bar[o*3+j]=1;bod[o]=V[v].body?1:0}));
const VS=`attribute vec3 p,n,b;attribute vec2 u;attribute float k;uniform mat3 R;uniform vec3 O;uniform float Z,W;varying vec3 vn,vb,vp;varying vec2 vu;varying float vk;
void main(){vec3 q=R*p+O;vn=R*n;vb=b;vu=u;vk=k;vp=q;float w=5.2-q.z;gl_Position=vec4(q.x*Z*5.2*W,q.y*Z*5.2,(-q.z*.25)*w,w);}`;
const FS=`precision highp float;varying vec3 vn,vb,vp;varying vec2 vu;varying float vk;uniform float D,G,C;
float h(vec2 p){return fract(sin(dot(p,vec2(41.3,289.1)))*43758.5);}
float ns(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
void main(){vec3 n=normalize(vn);bool back=!gl_FrontFacing;if(n.z<0.)n=-n;
 vec3 cream=vec3(.99,.965,.92),brick=vec3(.84,.30,.155);
 float a=abs(vu.y),x=vu.x;vec3 c=cream;
 float ed=.004;
 if(C<.5){ // tinta immersa: gli angoli del foglio sfumano nel mattone
  float w=smoothstep(.40,.98,a),hd=smoothstep(.60,.86,x),tl=smoothstep(.58,1.,-x);c=mix(c,mix(vec3(.97,.60,.40),brick,smoothstep(.45,1.,max(w,max(hd,tl)))),clamp(max(w,max(hd,tl))*1.05,0.,1.));}
 else c=vec3(1.,.985,.96);   // tutta bianca: sul bollino degli avatar
 if(vk>.5)c=cream*.97;
 vec3 l=normalize(vec3(-.38,.80,.80)),l2=normalize(vec3(.9,-.1,.6));
 float d=max(dot(n,l),0.),e=max(dot(n,l2),0.);
 vec3 lt=vec3(.50,.475,.465)+vec3(1.,.975,.94)*.60*d+vec3(1.,.74,.58)*.17*e;
 float g=ns(vu*90.)*.5+ns(vu*230.)*.5;c*=1.+(g-.5)*.035;
 vec3 o=c*lt;vec3 hv=normalize(l+vec3(0,0,1));o+=vec3(1.,.96,.9)*pow(max(dot(n,hv),0.),26.)*.13;
 float m=min(vb.x,min(vb.y,vb.z));o+=(1.-smoothstep(0.,.022,m))*.05*G;            // piega: filo di luce
 o*=mix(.80,1.,smoothstep(-.42,.25,vp.y+.3*abs(vp.z)));                           // ombra verso la pancia
 gl_FragColor=vec4(clamp(o,0.,1.)*D,D);}`;
const ease=x=>x<0?0:x>1?1:x<.5?4*x*x*x:1-Math.pow(-2*x+2,3)/2;
function pose(o){ // o: fold 0..1, flap, bend, neck
  const X=V.map(v=>{let q;
    if(v.w){const a=o.flap+(v.v>.5?0:0),b=a+o.bend,v1=Math.min(v.v,.5),v2=Math.max(0,v.v-.5);q=[v.x-(o.sweep||0)*v.v,.02+Math.sin(a)*v1+Math.sin(b)*v2,v.w*(.06+Math.cos(a)*v1+Math.cos(b)*v2)]}
    else{q=v.p3.slice();if(v.neck){const an=o.neck*(v.neck>1?1.5:1),cx=.33,cy=.03,dx=q[0]-cx,dy=q[1]-cy;q[0]=cx+dx*Math.cos(an)-dy*Math.sin(an);q[1]=cy+dx*Math.sin(an)+dy*Math.cos(an)}}
    if(o.fold>=1)return q;
    // dal foglio alla gru: prima si alzano le ali, poi collo e coda
    const f=[v.fl[0]*1.02,0,v.fl[1]*1.02],dl=v.w?0:v.body?.45:Math.abs(v.fl[0])*.28+.08,k=ease((o.fold-dl)/(1-.45));
    const lift=Math.sin(k*Math.PI)*.18*(v.w?1:-.4);if(v.body&&o.fold<.5)return [0,.1,0];
    return [f[0]+(q[0]-f[0])*k,f[1]+(q[1]-f[1])*k+lift,f[2]+(q[2]-f[2])*k]});
  F.forEach((f,i)=>{const[a,b,c]=f.map(j=>X[j]),u=[b[0]-a[0],b[1]-a[1],b[2]-a[2]],w=[c[0]-a[0],c[1]-a[1],c[2]-a[2]];
    let n=[u[1]*w[2]-u[2]*w[1],u[2]*w[0]-u[0]*w[2],u[0]*w[1]-u[1]*w[0]];const l=Math.hypot(...n)||1;n=n.map(z=>z/l);
    [a,b,c].forEach((q,j)=>{pos.set(q,(i*3+j)*3);nor.set(n,(i*3+j)*3)})})}
function make(c,S){const g=c.getContext("webgl",{alpha:true,antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:!!S.keep});if(!g)return null;
  const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x},p=g.createProgram();
  g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);g.useProgram(p);
  const bf=(n,d,s)=>{const b=g.createBuffer(),a=g.getAttribLocation(p,n);g.bindBuffer(g.ARRAY_BUFFER,b);g.bufferData(g.ARRAY_BUFFER,d,g.DYNAMIC_DRAW);if(a>=0){g.enableVertexAttribArray(a);g.vertexAttribPointer(a,s,g.FLOAT,false,0,0)}return b};
  bf("u",uv,2);bf("b",bar,3);bf("k",bod,1);const bp=bf("p",pos,3),bn=bf("n",nor,3),U=n=>g.getUniformLocation(p,n),uR=U("R"),uO=U("O"),uZ=U("Z"),uD=U("D"),uG=U("G"),uC=U("C"),uW=U("W");
  g.enable(g.DEPTH_TEST);
  return o=>{const w=c.width;g.viewport(0,0,w,c.height);g.clearColor(0,0,0,0);g.clear(g.COLOR_BUFFER_BIT|g.DEPTH_BUFFER_BIT);pose(o);
    g.bindBuffer(g.ARRAY_BUFFER,bp);g.bufferSubData(g.ARRAY_BUFFER,0,pos);g.bindBuffer(g.ARRAY_BUFFER,bn);g.bufferSubData(g.ARRAY_BUFFER,0,nor);
    const cy=Math.cos(o.yaw),sy=Math.sin(o.yaw),cx=Math.cos(o.pitch),sx=Math.sin(o.pitch),cz=Math.cos(o.roll||0),sz=Math.sin(o.roll||0);
    // R = Rx(pitch) * Ry(yaw) * Rx'(roll attorno al corpo)
    const A=[[cy,0,sy],[0,1,0],[-sy,0,cy]],B=[[1,0,0],[0,cx,-sx],[0,sx,cx]],C=[[1,0,0],[0,cz,-sz],[0,sz,cz]],mu=(a,b)=>a.map(r=>[0,1,2].map(j=>r[0]*b[0][j]+r[1]*b[1][j]+r[2]*b[2][j])),M=mu(B,mu(A,C));
    g.uniformMatrix3fv(uR,false,[M[0][0],M[1][0],M[2][0],M[0][1],M[1][1],M[2][1],M[0][2],M[1][2],M[2][2]]);
    g.uniform3f(uO,o.x||0,(o.y||0),0);g.uniform1f(uZ,o.zoom||.72);g.uniform1f(uD,o.alpha==null?1:o.alpha);g.uniform1f(uG,1);g.uniform1f(uC,o.c||0);g.uniform1f(uW,c.height/c.width);g.drawArrays(g.TRIANGLES,0,N)}}

// ---------- vita: posa di riposo, volo mentre pensa, sguardo che segue dito e scrittura ----------
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,REST={fold:1,flap:.62,bend:-.34,neck:0,yaw:-.62,pitch:.30,roll:0};
const live=new Set();
// el: contenitore con dentro l'immagine di riserva; big: la gru grande della pagina, altrimenti quella piccola che vola mentre pensa
function attach(el,big,o){o=o||{};let c,draw;const dpr=Math.min(devicePixelRatio||1,2.5);
  try{c=document.createElement("canvas");const w=el.clientWidth||32,h=el.clientHeight||32,k=big?dpr:dpr*(o.hi||1.4);c.width=Math.round(w*k);c.height=Math.round(h*k);draw=make(c,{})}catch(e){draw=null}
  if(!draw)return null;
  const st={x:0,y:0,look:0,roll:0,vr:0,on:true},cur={yaw:big?-2.4:-.7,pitch:big?.95:.3,neck:0,amp:big?.2:.5};let t0=0,last=0,first=true,raf=0,ph=0,rollT=0;
  const frame=n=>{raf=0;if(!el.isConnected){stop();return}
    if(document.hidden||!el.offsetParent){me.sleep=true;return} // non si vede: niente consumi
    if(!t0)t0=last=n;const dt=Math.min(.05,(n-last)/1000);last=n;const t=(n-t0)/1000,f=1-Math.exp(-dt*5);
    const still=calm(),fold=big&&!still&&!o.ready?Math.min(1,t/1.45):1,fly=!big&&!st.rest;
    cur.yaw+=((big?REST.yaw+st.x*.55:-.78)-cur.yaw)*f*(big&&t<1.6?.55:1);cur.pitch+=((big?.30+st.y*.28+st.look*.10:.30)-cur.pitch)*f*(big&&t<1.6?.7:1);
    cur.neck+=((big?-st.look*.34:0)-cur.neck)*f;cur.amp+=((fly?.62:big?.17+st.gust*.4:.12)-cur.amp)*f;st.gust*=Math.exp(-dt*1.6);
    ph+=dt*(fly?8.5:1.7+st.gust*7);let roll=0;if(rollT>0){rollT=Math.max(0,rollT-dt/.95);const k=1-rollT;roll=(k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2)*Math.PI*2}
    const s=still?0:Math.sin(ph),q=still?0:Math.sin(ph-1.1);
    draw({fold,flap:(big?.62:.60)+s*cur.amp,bend:-.34+q*cur.amp*.75,neck:cur.neck+(still?0:Math.sin(ph*.5)*.03),yaw:cur.yaw,pitch:cur.pitch,roll,x:big?0:.09,y:(big?-.16:-.27)-s*cur.amp*.09,zoom:big?.98:.74,c:big?0:3});
    if(first){first=false;el.classList.add("live");el.append(c)}
    if(!still||f<0)raf=requestAnimationFrame(frame);else if(t<.1)raf=requestAnimationFrame(frame)};
  st.gust=0;const wake=()=>{if(!raf&&el.isConnected){last=performance.now();raf=requestAnimationFrame(frame)}};
  const stop=()=>{live.delete(me);cancelAnimationFrame(raf);const g=c.getContext("webgl"),x=g&&g.getExtension("WEBGL_lose_context");x&&x.loseContext();c.remove();el.classList.remove("live")};
  const me={el,wake,stop,look(x,y){st.x=x;st.y=y;if(calm())wake()},typing(v){st.look=v?1:0},tap(){if(!calm()){st.gust=1;if(!rollT)rollT=1}},rest(){st.rest=true},gust(v){st.gust=Math.max(st.gust,v)}};
  live.forEach(m=>{if(!m.el.isConnected)m.stop()});live.add(me);wake();return me}
document.addEventListener("visibilitychange",()=>{if(!document.hidden)live.forEach(m=>m.wake())});
const wakeAll=()=>live.forEach(m=>{if(!m.el.isConnected)m.stop();else if(m.sleep&&m.el.offsetParent){m.sleep=false;m.wake()}});
window.Gru={make,attach,wakeAll};
})();
