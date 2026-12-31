// Comportamenti dello stile nativo: Profilo a pagine, titoli che salgono nella barra, fogli da trascinare,
// gesto per tornare indietro, «+» per aggiungere, aggiorna trascinando.
(function(){
const $=id=>document.getElementById(id),root=document.documentElement;
const get=k=>{try{return localStorage.getItem(k)}catch(e){return null}},set=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
const mk=(h)=>{const t=document.createElement("template");t.innerHTML=h.trim();return t.content.firstChild};
const svg=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const calm=()=>matchMedia("(prefers-reduced-motion:reduce)").matches,phone=()=>matchMedia("(max-width:699px)").matches,wide=()=>matchMedia("(min-width:1024px)").matches;

// --- Profilo: elenco e pagine -------------------------------------------------
const P=$("v-prof"),pages={},order=[];P.classList.add("natp");
const box=mk('<div class="npages"></div>'),rootL=mk('<div class="nroot"></div>');
const withLbl=el=>{const o=[];const a=el.previousElementSibling;if(a&&a.classList.contains("lbl"))o.push(a);o.push(el);const n=el.nextElementSibling;if(n&&n.classList.contains("note"))o.push(n);return o};
const blk=id=>{const b=$(id).closest(".pblk");return [...b.children].filter(c=>!c.classList.contains("sect"))};
const SETS={
  classe:["Classe e orario",[...withLbl($("classBtn")),...withLbl($("holWarnSeg")),...blk("termInfo"),...blk("icsBtn")]],
  conn:["Connessioni",(()=>{$("accinfo").hidden=true;$("cnCred").append(P.querySelector("details.cvupd"));return [$("accinfo"),$("connPage")]})()],
  notif:["Notifiche",blk("notifOn")],
  aspetto:["Aspetto",[...withLbl($("themeSeg")),...withLbl($("arcoBtn")),...withLbl($("arcoVisSeg"))]],
  account:["Account e sicurezza",[P.querySelector(".acctcard"),...blk("secPw")]],
  dati:["Privacy e dati",[...blk("ckManage"),...blk("expBtn"),...blk("wipeBtn")]],
  aiuto:["Assistenza",[mk('<div id="helpHub"></div>'),(()=>{const h=mk("<div hidden></div>");h.append($("tkBtns"));return h})()]],
  home:["App sulla Home",[$("a2hsPage")]],
  info:["Informazioni",[...P.querySelector(".pblk.monly").children]]
};
const I={classe:["#3a6ea5",'<path d="M3 9.5 12 5l9 4.5-9 4.5z"/><path d="M7 12v4.5c2.8 2 7.2 2 10 0V12"/>'],conn:["#1f8a4c",'<path d="M20.5 12a8.5 8.5 0 1 1-2.5-6L20.5 8.5"/><path d="M20.5 3.5v5h-5"/>'],notif:["#e5484d",'<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 20a1.9 1.9 0 0 0 3.4 0"/>'],aspetto:["#5d5863",'<circle cx="12" cy="12" r="8"/><path d="M12 4a8 8 0 0 1 0 16z" fill="currentColor"/>'],
  account:["#6b7280",'<rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/>'],fam:["#9a5b36",'<circle cx="8.5" cy="7" r="3"/><circle cx="17" cy="9.5" r="2.3"/><path d="M2.5 19.5c0-3.4 2.7-5.6 6-5.6s6 2.2 6 5.6M14.6 19.5c.2-2.6 1.4-4.1 3.3-4.1 1.9 0 3.4 1.5 3.6 4.1"/>'],dati:["#2a8a7e",'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/>'],
  disc:["#c4622d",'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5Z"/>'],guida:["#d18a12",'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17h.01"/>'],aiuto:["#3b82c4",'<path d="M21 11.5a8.4 8.4 0 0 1-9.8 8.3A9 9 0 0 1 7 19l-4 1.3L4.3 16A8.4 8.4 0 1 1 21 11.5Z"/>'],home:["#4a443b",'<rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/>'],info:["#868074",'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5h.01"/>']};
const GO={fam:["Genitori e tutori","famOpen"],disc:["Scopri XXV Hub","discOpen"],guida:["Guida","helpOpen"]};
[["classe","conn","notif","aspetto"],["account","fam","dati"],["disc","guida","aiuto"],["home","info"]].forEach(g=>{
  const l=mk('<div class="nlist"></div>');
  g.forEach(k=>{const go=GO[k],t=go?go[0]:SETS[k][0];
    l.appendChild(mk(`<button type="button" class="nrow" ${go?`data-go="${go[1]}"`:""} data-p="${k}"><i style="--c:${I[k][0]}">${svg(I[k][1])}</i><span>${t}</span><em></em><b class="nchev"></b></button>`));
    if(!go){const s=mk(`<section class="npage" data-p="${k}" hidden><h1>${t}</h1></section>`);SETS[k][1].filter(n=>n&&!(n.classList.contains("lbl")&&n.id!=="accinfo"&&(n.textContent===t||n.textContent==="Aiuto e assistenza"))).forEach(n=>s.appendChild(n));pages[k]=s;box.appendChild(s);order.push(k)}});
  rootL.appendChild(l)});
P.append(rootL,box);
const heads=[P.querySelector(":scope>h1"),P.querySelector(":scope>.pcard"),rootL];
const backB=mk(`<button type="button" class="npback lg" aria-label="Torna al Profilo">${svg('<path d="m14.5 5.5-6.5 6.5 6.5 6.5"/>')}<span>Profilo</span></button>`);
document.querySelector(".top .brand").prepend(backB);
let cur=null,y0=0;
function paint(k){cur=k;const w=wide();
  order.forEach(x=>pages[x].hidden=x!==k);heads.forEach(h=>h.classList.toggle("npoff",!!k&&!w));box.hidden=!k;
  heads.forEach(h=>{h.style.display=k&&!w?"none":""});
  rootL.querySelectorAll(".nrow").forEach(r=>r.classList.toggle("on",w&&r.dataset.p===k));
  document.body.classList.toggle("npsub",!!k&&!w&&P.classList.contains("on"))}
function vt(dir,fn){if(calm()||wide()||!document.startViewTransition||document.hidden){fn();return}
  root.dataset.vt=dir;const t=document.startViewTransition(fn);t.finished.finally(()=>{delete root.dataset.vt})}
function open(k,quick){if(!pages[k]||cur===k)return;if(k==="aiuto"&&window.helpHubCheck)helpHubCheck();if(!cur)y0=scrollY;const f=()=>{paint(k);scrollTo(0,0);bar()};quick?f():vt("push",f)}
function close(quick){if(!cur||wide())return;const f=()=>{paint(null);scrollTo(0,y0);bar()};quick?f():vt("pop",f)}
window.natOpen=k=>open(k,true);
backB.addEventListener("click",()=>close());
rootL.addEventListener("click",e=>{const r=e.target.closest(".nrow");if(!r)return;r.dataset.go?$(r.dataset.go).click():open(r.dataset.p)});
heads[1].addEventListener("click",e=>{if(e.target.closest("button,input"))return;open("account")});
const sync=()=>{const em=k=>rootL.querySelector(`.nrow[data-p="${k}"] em`),put=(k,v,b)=>{const e=em(k);v=v||"";if(e.textContent!==v)e.textContent=v;e.classList.toggle("bdg",!!b);e.hidden=!v};
  put("classe",get("ssh-classe"));put("aspetto",{light:"Chiaro",dark:"Scuro"}[get("ssh-theme")]||"Auto");
  const n=$("notifOn").textContent;put("notif",/^Disattiva/.test(n)?"Attive":/bloccate/.test(n)?"Bloccate":"");
  const m=/alle (\d+\.\d+)/.exec($("accinfo").textContent);put("conn",m?"ore "+m[1]:"");
  const b=$("myTkBadge"),nb=!b.hidden&&b.textContent?b.textContent:"";put("aiuto",nb,1);const mt=document.querySelector('#helpHub [data-h="mine"] em');if(mt&&mt.textContent!==nb){mt.textContent=nb;mt.classList.add("bdg")}if(mt)mt.hidden=!nb;
  const v=/Versione ([\d.]+)/.exec(P.querySelector(".verbadge").textContent);put("info",v?v[1]:"");
  put("fam","");["disc","guida","dati","account","home"].forEach(k=>put(k,""));
  const row=k=>rootL.querySelector(`.nrow[data-p="${k}"]`);
  row("fam").hidden=$("famBlk").hidden;row("home").hidden=$("a2hsSect").hidden;
  const fo=$("famOpen").querySelector("b");if(fo&&fo.textContent.trim())row("fam").querySelector("span").textContent=/genitore/i.test(fo.textContent)?fo.textContent.trim():"Genitori e tutori";
  rootL.querySelectorAll(".nlist").forEach(l=>{const r=[...l.children].filter(x=>!x.hidden);[...l.children].forEach(x=>x.classList.toggle("last",x===r[r.length-1]))})};
let st=0;new MutationObserver(()=>{if(!st)st=requestAnimationFrame(()=>{st=0;sync()})}).observe(P,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:["hidden","aria-pressed","disabled"]});
sync();
const enter=()=>{if(wide()){if(!cur)paint("classe");else paint(cur)}else paint(null)};
document.addEventListener("click",e=>{const b=e.target.closest("nav button[data-v],#settBtn");if(!b)return;
  if(b.dataset.v==="prof"&&P.classList.contains("on")&&cur&&!wide()){vt("pop",()=>{paint(null);scrollTo(0,0);bar()});return}
  setTimeout(()=>{if(P.classList.contains("on")){if(!document.body.classList.contains("npsub"))enter()}else{if(!wide())paint(null);document.body.classList.remove("npsub")}bar()},0)},true);
matchMedia("(min-width:1024px)").addEventListener("change",()=>{const k=cur;paint(k||(wide()?"classe":null))});
if(wide())paint("classe");else paint(null);
window.natOpen=(k,q)=>open(k,q!==false);

// --- titolo grande che sale nella barra ---
// Nessun calcolo durante lo scorrimento: è il browser ad avvisare quando il titolo passa sotto la barra.
const top=document.querySelector(".top"),b1=top.querySelector(".brand>b"),brt=mk('<span class="brt"></span>'),t2=mk('<b class="t2" aria-hidden="true"></b>'),nct=mk('<div class="nct" aria-hidden="true"></div>');
b1.classList.add("t1");b1.before(brt);brt.append(b1,t2);top.appendChild(nct);
let io=null,seenH=null;
function bar(){const v=document.querySelector(".view.on"),pg=cur&&!wide()&&v===P?pages[cur]:v,h=pg&&pg.querySelector("h1");
  if(!h){top.classList.remove("tt");return}
  const tx=h.id==="title"?h.textContent.split(",")[0]:h.textContent;
  // la scritta cambia solo mentre è nascosta o è davvero un'altra pagina
  if(t2.textContent!==tx)t2.textContent=tx;if(nct.textContent!==tx)nct.textContent=tx;
  if(h===seenH)return;seenH=h;if(io)io.disconnect();top.classList.remove("tt");
  io=new IntersectionObserver(e=>{const x=e[e.length-1];top.classList.toggle("tt",!x.isIntersecting&&x.boundingClientRect.height>0&&x.boundingClientRect.top<120)},{rootMargin:`-${Math.max(40,Math.round(top.offsetHeight-18))}px 0px 0px 0px`,threshold:0});io.observe(h)}
new MutationObserver(bar).observe($("title"),{childList:true,characterData:true,subtree:true});

// --- «+»: aggiungere un impegno o un compito in un foglio ---
function adder(form,h,title,btn,where){
  const d=mk(`<dialog id="${form.id}Dlg" class="natadd"><h3>${title}</h3></dialog>`);
  const holder=form.closest(".addbox")||form,mark=document.createComment("form");holder.before(mark);
  const b=mk(`<button type="button" class="natplus lg" id="${form.id}Plus" aria-label="${title}">${svg('<path d="M12 5v14M5 12h14"/>')}</button>`);
  const put=()=>{if(wide()){if(holder.parentNode===d)mark.after(holder)}else if(holder.parentNode!==d)d.appendChild(holder)};
  document.body.appendChild(d);where(b);put();matchMedia("(min-width:1024px)").addEventListener("change",put);
  b.addEventListener("click",()=>{put();if(wide()){form.scrollIntoView({behavior:"smooth",block:"center"});return}try{d.showModal()}catch(e){d.setAttribute("open","")}});
  form.addEventListener("submit",()=>{if(!d.open)return;setTimeout(()=>{try{d.close()}catch(e){}if(typeof hubToast==="function")hubToast(btn)},0)});
  return b}
{const f=$("f"),h=document.querySelector("#v-agenda>h1"),w=mk('<div class="nath"></div>');
 adder(f,h,"Nuovo impegno","Aggiunto in Agenda",b=>{const l=$("agTitle").closest(".lhd"),fb=l.querySelector(".fbtn"),g=mk('<div style="display:flex;gap:8px;align-items:center"></div>');fb.before(g);g.append(fb,b)});
 const nf=$("nf");adder(nf,null,"Nuovo compito","Compito aggiunto",b=>{const l=document.querySelector("#reg-compiti .lhd"),fb=l.querySelector(".fbtn"),g=mk('<div style="display:flex;gap:8px;align-items:center"></div>');fb.before(g);g.append(fb,b)})}

// --- fogli: maniglia e chiusura trascinando in basso ---
const SK="dialog:not(.hask,.accdlg,.bcdlg,.tfx,.imgview,#cvLoginDlg)";
const fixed=d=>d.id==="cookieDlg"||d.id==="subjChoice";
const dress=d=>{if(d.matches(SK)&&!fixed(d)&&!d.querySelector(":scope>.natgrab"))d.prepend(mk('<i class="natgrab" aria-hidden="true"></i>'))};
document.querySelectorAll("dialog").forEach(dress);
// si chiude come toccando fuori: così ogni finestra fa la sua pulizia
function dismiss(d){const o={bubbles:true,cancelable:true,clientX:-9,clientY:-9};d.dispatchEvent(new PointerEvent("pointerdown",o));d.dispatchEvent(new MouseEvent("click",o))}
let G=null;
document.addEventListener("touchstart",e=>{G=null;if(!phone()||e.touches.length>1)return;const d=e.target.closest&&e.target.closest(SK);if(!d||!d.open||fixed(d))return;
  if(e.target.closest("input[type=range],textarea,#avStage,.seg,.lgcopy"))return;
  let n=e.target,sc=false;for(;n&&n!==d.parentNode;n=n.parentElement)if(n.scrollTop>0){sc=true;break}
  if(sc)return;const t=e.touches[0];G={d,x:t.clientX,y:t.clientY,on:false,h:[[e.timeStamp,t.clientY]]}},{passive:true});
document.addEventListener("touchmove",e=>{if(!G)return;const t=e.touches[0],dy=t.clientY-G.y,dx=t.clientX-G.x;
  if(!G.on){if(dy<0||Math.abs(dx)>Math.abs(dy)&&Math.abs(dx)>8){G=null;return}if(dy<8)return;G.on=true;G.y=t.clientY;G.d.classList.add("natdrag")}
  e.preventDefault();const m=Math.max(0,t.clientY-G.y);G.m=m;G.h.push([e.timeStamp,t.clientY]);if(G.h.length>6)G.h.shift();G.d.style.transform=`translateY(${m}px)`},{passive:false});
const endG=()=>{const g=G;G=null;if(!g||!g.on)return;const a=g.h[0],b=g.h[g.h.length-1],v=(b[1]-a[1])/Math.max(1,b[0]-a[0]),d=g.d,H=d.offsetHeight,m=g.m||0;
  const out=m+v*180>H*.42,done=()=>{d.style.transform="";d.classList.remove("natdrag")};
  if(!out){const an=d.animate([{transform:`translateY(${m}px)`},{transform:"none"}],{duration:calm()?0:380,easing:"cubic-bezier(.32,.72,0,1)"});d.style.transform="";an.finished.finally(done);return}
  const an=d.animate([{transform:`translateY(${m}px)`},{transform:`translateY(${H+40}px)`}],{duration:calm()?0:Math.max(140,Math.min(300,(H-m)/Math.max(v,1.2))),easing:"cubic-bezier(.2,.6,.4,1)",fill:"forwards"});
  an.finished.finally(()=>{dismiss(d);if(d.open){an.cancel();d.animate([{transform:`translateY(${H}px)`},{transform:"none"}],{duration:320,easing:"cubic-bezier(.32,.72,0,1)"});done()}else{an.cancel();done()}})};
document.addEventListener("touchend",endG);document.addEventListener("touchcancel",endG);
// tastiera: il foglio sale sopra
if(window.visualViewport){const kb=()=>{const k=Math.max(0,innerHeight-visualViewport.height-visualViewport.offsetTop),a=document.activeElement,t=a&&a.matches&&a.matches("input,textarea");root.style.setProperty("--kb",(t&&k>80&&document.querySelector("dialog[open]")?k:0)+"px")};visualViewport.addEventListener("resize",kb);visualViewport.addEventListener("scroll",kb);document.addEventListener("focusout",()=>setTimeout(kb,60))}

// iPhone, app sulla Home: quando la tastiera si chiude iOS può lasciare lo schermo utile accorciato quanto la barra di stato
// (la barra in basso resta sollevata). Succede se la pagina non può scorrere, come in Chat. In ordine: un pixel di scorrimento,
// che fa rifare i conti a iOS; poi il viewport riscritto; se non basta, --vgap riporta giù barra e Chat della misura mancante.
(()=>{
  if(Math.min(screen.width,screen.height)>=600||!(navigator.standalone===true||matchMedia("(display-mode:standalone)").matches))return;
  const full={},wait=n=>new Promise(r=>setTimeout(r,n)),meta=document.querySelector('meta[name="viewport"]');let busy=false,timers=[];
  const typing=()=>{const a=document.activeElement;return !!(a&&a.matches&&a.matches('input,textarea,select,[contenteditable="true"]'))};
  const gap=()=>{const g=(full[innerWidth]||0)-innerHeight;return g>=20&&g<=130?g:0},put=g=>{const v=g+"px";if(root.style.getPropertyValue("--vgap")!==v&&(g||root.style.getPropertyValue("--vgap"))){root.style.setProperty("--vgap",v);dispatchEvent(new Event("resize"))}};
  const note=()=>{full[innerWidth]=Math.max(full[innerWidth]||0,innerHeight);if(!gap())put(0)};
  async function fix(){
    if(busy||typing()||document.hidden||!gap())return;busy=true;
    try{
      const y=scrollY;root.classList.add("vfix");scrollTo(0,y+1);await wait(40);scrollTo(0,y);root.classList.remove("vfix");await wait(60);
      if(gap()&&!typing()&&meta){const c=meta.content;meta.content=c.replace("viewport-fit=cover","viewport-fit=auto");await wait(40);meta.content=c;await wait(160)}
      if(!typing())put(gap())
    }finally{root.classList.remove("vfix");busy=false}}
  const plan=()=>{timers.forEach(clearTimeout);timers=[120,450,1000].map(n=>setTimeout(fix,n))};
  note();addEventListener("resize",()=>{note();if(gap()&&!typing())plan()});addEventListener("pageshow",()=>{note();plan()});document.addEventListener("visibilitychange",()=>{if(!document.hidden)plan()});
  document.addEventListener("focusout",plan);if(window.visualViewport)visualViewport.addEventListener("resize",()=>{note();if(!typing())plan()});
})();

// --- finestre: escono come sono entrate ---
// close() resta immediato (il resto dell'app conta su quello): a uscire è una copia, che sparisce a fine animazione.
{const D=HTMLDialogElement.prototype,shut=D.close,NO=".accdlg,.bcdlg,.imgview,.tfx,#cvLoginDlg,.natdrag";
 D.close=function(v){
  if(!this.open||calm()||document.hidden||root.classList.contains("sp")||!this.showPopover||this.matches(NO))return shut.apply(this,arguments);
  let g=null;try{const b=this.getBoundingClientRect(),c=getComputedStyle(this),y=this.scrollTop;if(b.width>2&&b.height>2){g=this.cloneNode(true);g.removeAttribute("open");g.classList.add("dghost");g.setAttribute("popover","manual");g.setAttribute("aria-hidden","true");g.inert=true;
    g.style.cssText=`position:fixed;inset:auto;left:${b.left}px;top:${b.top}px;width:${b.width}px;height:${b.height}px;max-width:none;max-height:none;margin:0;box-sizing:border-box;padding:${c.padding};border-radius:${c.borderRadius};display:${c.display};animation:none;overflow:hidden`;g._y=y}}catch(e){g=null}
  shut.apply(this,arguments);if(!g)return;
  document.body.appendChild(g);try{g.showPopover()}catch(e){g.remove();return}g.scrollTop=g._y;
  const ph=phone()&&!g.matches(".hask"),a=g.animate(ph?[{transform:"none"},{transform:"translateY(calc(100% + 40px))"}]:[{opacity:1,transform:"none"},{opacity:0,transform:"scale(.96)"}],{duration:ph?300:170,easing:ph?"cubic-bezier(.4,0,.7,.4)":"ease-out",fill:"forwards"});
  const end=()=>g.remove();a.finished.then(end,end)};
 document.addEventListener("cancel",e=>{const d=e.target;if(d.tagName!=="DIALOG"||fixed(d))return;if(!e.defaultPrevented&&d.open){e.preventDefault();d.close()}},true)}

// --- risposte e sezioni che si aprono: l'altezza cresce invece di saltare ---
document.addEventListener("click",e=>{const sm=e.target.closest&&e.target.closest("summary");if(!sm||e.defaultPrevented||calm())return;const d=sm.parentElement;if(!d||d.tagName!=="DETAILS")return;
  e.preventDefault();const h0=d.offsetHeight,opening=!d.open||d.classList.contains("dcl");if(d._an)d._an.cancel();d.classList.remove("dcl");
  d.open=opening;const h1=d.offsetHeight;if(!opening){d.open=true;d.classList.add("dcl")}
  d.style.overflow="hidden";const an=d._an=d.animate([{height:h0+"px"},{height:h1+"px"}],{duration:Math.min(420,220+Math.abs(h1-h0)*.35),easing:"cubic-bezier(.32,.72,0,1)"});
  an.onfinish=()=>{d._an=null;d.style.overflow="";if(d.classList.contains("dcl")){d.classList.remove("dcl");d.open=false}}});

// --- pagine a comparsa: escono da dove sono entrate, anche col gesto dal bordo sinistro ---
function slideOut(s,from,ms){if(s._out)return;s._out=1;const an=s.animate([{transform:`translateX(${from||0}px)`},{transform:"translateX(100%)"}],{duration:calm()?0:ms||320,easing:"cubic-bezier(.32,.72,0,1)",fill:"forwards"});
  an.finished.finally(()=>{s.hidden=true;s.style.transform="";s.classList.remove("natdrag");an.cancel();s._out=0})}
["subjBack","evBack"].forEach(id=>$(id)&&$(id).addEventListener("click",e=>{const s=$(id).closest(".sheet");if(!s)return;e.stopImmediatePropagation();slideOut(s)},true));
const APP=navigator.standalone===true||matchMedia("(display-mode:standalone)").matches;let E=null;
if(APP){ // nel browser il gesto dal bordo è già «indietro»
  document.addEventListener("touchstart",e=>{E=null;const t=e.touches[0];if(e.touches.length>1||t.clientX>26||document.querySelector("dialog[open]"))return;
    const s=[...document.querySelectorAll(".sheet:not([hidden])")].pop();if(s)E={s,x:t.clientX,y:t.clientY,h:[[e.timeStamp,t.clientX]]};else if(cur&&!wide()&&P.classList.contains("on"))E={p:pages[cur],x:t.clientX,y:t.clientY,h:[[e.timeStamp,t.clientX]]}},{passive:true});
  document.addEventListener("touchmove",e=>{if(!E)return;const t=e.touches[0],dx=t.clientX-E.x;if(!E.on){if(Math.abs(t.clientY-E.y)>Math.abs(dx)&&Math.abs(t.clientY-E.y)>8){E=null;return}if(dx<6)return;E.on=true;(E.s||E.p).classList.add("natdrag")}
    e.preventDefault();E.m=Math.max(0,dx);E.h.push([e.timeStamp,t.clientX]);if(E.h.length>6)E.h.shift();(E.s||E.p).style.transform=`translateX(${E.m}px)`},{passive:false});
  const fin=()=>{const g=E;E=null;if(!g||!g.on)return;const el=g.s||g.p,a=g.h[0],b=g.h[g.h.length-1],v=(b[1]-a[1])/Math.max(1,b[0]-a[0]),m=g.m||0;
    if(m+v*180>innerWidth*.45){if(g.s)slideOut(g.s,m,240);else el.animate([{transform:`translateX(${m}px)`},{transform:"translateX(100%)"}],{duration:200,easing:"cubic-bezier(.32,.72,0,1)"}).finished.finally(()=>{el.style.transform="";el.classList.remove("natdrag");close(true)});return}
    el.animate([{transform:`translateX(${m}px)`},{transform:"none"}],{duration:320,easing:"cubic-bezier(.32,.72,0,1)"});el.style.transform="";setTimeout(()=>el.classList.remove("natdrag"),330)};
  document.addEventListener("touchend",fin);document.addEventListener("touchcancel",fin)}

// --- aggiorna trascinando: usa il rimbalzo vero di iOS (la pagina scende oltre l'inizio) ---
if(/iPhone|iPad/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1)){
  const p=mk(`<div class="ptr" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round">${[...Array(8)].map((_,i)=>`<path d="M12 3v4" transform="rotate(${i*45} 12 12)" opacity="${(.25+i*.1).toFixed(2)}"/>`).join("")}</svg></div>`);const seat=()=>{const w=wide();p.classList.toggle("free",w);(w?document.body:top).appendChild(p)};seat();matchMedia("(min-width:1024px)").addEventListener("change",seat);
  let busy=0,arm=false;const ok=()=>{const v=document.querySelector(".view.on");return v&&/^v-(oggi|agenda|voti|reg)$/.test(v.id)&&!document.querySelector("dialog[open],.sheet:not([hidden])")};
  addEventListener("scroll",()=>{if(busy)return;const o=-scrollY;if(o<=0||!ok()){p.style.opacity=0;arm=false;return}p.style.opacity=Math.min(1,o/70);p.firstChild.style.transform=`rotate(${Math.min(180,o*2)}deg)`;arm=o>72},{passive:true});
  document.addEventListener("touchend",()=>{if(!arm||busy)return;arm=false;busy=1;p.classList.add("spin");p.firstChild.style.transform="";
    try{if(typeof cvSync==="function")cvSync()}catch(e){}try{if(typeof cvWake==="function")cvWake()}catch(e){}
    setTimeout(()=>{p.classList.remove("spin");p.style.opacity=0;busy=0;if(navigator.onLine===false&&typeof hubToast==="function")hubToast("Sei offline")},1500)})}

// --- Assistenza: stato dei servizi, problemi comuni, a chi scrivere ---
{const H=$("helpHub"),base="https://smarthub-cv-bridge.edoardodimartinomusic.workers.dev",par=()=>typeof isParent==="function"&&isParent();
 const row=(k,c,ic,t)=>`<button type="button" class="nrow" data-h="${k}"><i style="--c:${c}">${svg(ic)}</i><span>${t}</span><em></em><b class="nchev"></b></button>`;
 H.innerHTML=`<div class="svst" id="svSt" role="status"><i class="svd"></i><div><b id="svT">Controllo in corso…</b><span id="svD">Verifico i servizi</span></div><button type="button" class="svbtn" id="svGo">Ricontrolla</button></div>
  <div class="nlist svl" id="svL"></div>
  <p class="lbl">Risolvi subito</p><div class="nlist nfaq" id="svQ"></div>
  <p class="lbl">Scrivi a chi sviluppa l'app</p><div class="nlist">${row("bug","#d9623b",'<path d="M12 8v5M12 16.5v.01"/><path d="M10.3 3.9 2.6 17.5A2 2 0 0 0 4.3 20.5h15.4a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',"Segnala un problema")}${row("idea","#3a6ea5",'<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.7 10.7c.7.6 1.2 1.4 1.2 2.3h5c0-.9.5-1.7 1.2-2.3A6 6 0 0 0 12 3z"/>',"Proponi un'idea")}${row("privacy","#1f8a4c",'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/>',"Domanda su privacy e dati")}${row("mine","#6b7280",'<path d="M21 11.5a8.4 8.4 0 0 1-9.8 8.3A9 9 0 0 1 7 19l-4 1.3L4.3 16A8.4 8.4 0 1 1 21 11.5Z"/><path d="M8.5 10h7M8.5 13.5h4.5"/>',"I miei ticket")}</div>
  <p class="note">Le risposte arrivano qui, in «I miei ticket».</p>
  <p class="lbl">Altri modi</p><div class="nlist">${row("mail","#9a5b36",'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7.5 8 6 8-6"/>',"Email")}${row("copy","#5d5863",'<rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M5 15a2 2 0 0 1-1-1.7V6a2 2 0 0 1 2-2h7.3A2 2 0 0 1 15 5"/>',"Copia le informazioni tecniche")}</div>
  <p class="note">Versione, dispositivo, browser, classe e ora degli aggiornamenti. Mai password, voti o altri dati personali.</p>`;
 H.querySelectorAll(".nlist").forEach(l=>{const c=l.querySelectorAll(".nrow");if(c.length)c[c.length-1].classList.add("last")});
 const it=window.hubFaq||[],stt=()=>window.hubState?hubState():{};
 $("svQ").innerHTML=it.map(([t,a])=>`<details><summary>${t}</summary><div class="ha">${a}</div></details>`).join("")+`<button type="button" class="nrow last" data-h="guide"><span>Tutta la guida</span><b class="nchev"></b></button>`;
 const ago=u=>{const d=new Date(u),n=new Date(),k=Math.round((new Date(n.getFullYear(),n.getMonth(),n.getDate())-new Date(d.getFullYear(),d.getMonth(),d.getDate()))/864e5),h=`${d.getHours()}.${String(d.getMinutes()).padStart(2,"0")}`;return k<=0?"oggi alle "+h:k===1?"ieri alle "+h:`${k} giorni fa`};
 let run=0;
 async function check(){const me=++run,L=[],J=async(p,h)=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);try{const r=await fetch(base+p,{cache:"no-store",signal:c.signal,headers:h||{}});return r.ok?await r.json():null}catch(e){return null}finally{clearTimeout(t)}};
  const put=()=>{$("svL").innerHTML=L.map(([n,v,s],i)=>`<div class="nrow svr${i===L.length-1?" last":""}"><i class="svd ${s}"></i><span>${n}</span><em>${v}</em></div>`).join("")};
  if(!$("svL").children.length){[["Connessione"],["Server di XXV Hub"],["ClasseViva"],...(par()?[]:[["Arco, l'assistente"]])].forEach(x=>L.push([x[0],"…","no"]));put();L.length=0}
  const net=navigator.onLine!==false;L.push(["Connessione",net?"Attiva":"Assente",net?"ok":"ko"]);
  $("svSt").className="svst run";$("svT").textContent="Controllo in corso…";$("svD").textContent="Verifico i servizi";$("svGo").disabled=true;
  const [srv,ai]=net?await Promise.all([J("/feedback/cfg"),par()||!window.hubAi?null:hubAi()]):[null,null];if(me!==run)return;
  L.push(["Server di XXV Hub",srv?"Funziona":net?"Non risponde":"Serve la rete",srv?"ok":net?"ko":"no"]);
  const {cv:cu,gc:gu}=stt(),co=cu&&Date.now()-new Date(cu)<36*36e5;L.push(["ClasseViva",cu?"Aggiornato "+ago(cu):"Non ancora aggiornato",co?"ok":"wa"]);
  if(!par()&&gu)L.push(["Google Classroom","Aggiornato "+ago(gu),Date.now()-new Date(gu)<864e5?"ok":"wa"]);
  if(!par())L.push(["Arco, l'assistente",ai?(ai.chat?"Attivo":"In pausa"):net?"Non risponde":"Serve la rete",ai?(ai.chat?"ok":"wa"):net?"ko":"no"]);
  put();const bad=L.filter(x=>x[2]==="ko"),wa=L.filter(x=>x[2]==="wa"),S=$("svSt");S.className="svst "+(!net||bad.length?"ko":wa.length?"wa":"ok");$("svGo").disabled=false;
  $("svT").textContent=!net?"Sei senza connessione":bad.length?bad[0][0]+": non risponde":wa.length?wa[0][0]+": da controllare":"Funziona tutto";
  $("svD").textContent=!net?"L'app mostra gli ultimi dati scaricati":bad.length?"Riprova tra qualche minuto: se continua, segnalalo qui sotto":wa.length&&wa[0][0]==="ClasseViva"?"Aggiorna o ricontrolla la password in Connessioni":wa.length?"Il resto funziona":"Controllato adesso"}
 const info=()=>{const n=navigator,m=n.userAgent,os=/iPhone/.test(m)?"iPhone":/iPad/.test(m)?"iPad":/Android/.test(m)?"Android":/Mac/.test(m)?"Mac":/Windows/.test(m)?"Windows":"altro",br=/EdgA?\//.test(m)?"Edge":/SamsungBrowser/.test(m)?"Samsung Internet":/Firefox|FxiOS/.test(m)?"Firefox":/Chrome|CriOS/.test(m)?"Chrome":/Safari/.test(m)?"Safari":"altro";
  return [`XXV Hub ${APP_VER}`,`Dispositivo: ${os}, ${br}${APP?", app sulla Home":""}`,`Schermo: ${innerWidth}×${innerHeight}`,`Classe: ${get("ssh-classe")||"non scelta"}`,`ClasseViva: ${stt().cv?ago(stt().cv):"mai aggiornato"}`,`Rete: ${n.onLine===false?"assente":"attiva"}`].join("\n")};
 H.addEventListener("click",async e=>{if(e.target.closest("#svGo")){check();return}const b=e.target.closest("[data-h]");if(!b)return;const k=b.dataset.h;
  if(k==="guide")$("helpOpen").click();else if(k==="mine"){$("myTk").hidden?(typeof hubToast==="function"&&hubToast("Non hai ancora aperto ticket",b)):$("myTk").click()}
  else if(k==="mail")location.href="mailto:"+window.hubMail+"?subject="+encodeURIComponent("XXV Hub");
  else if(k==="copy"){let ok=false;try{await navigator.clipboard.writeText(info());ok=true}catch(x){}if(typeof hubToast==="function")hubToast(ok?"Copiate: incollale nel messaggio":"Copia non riuscita",b)}
  else{$("fbOpen").click();const c=document.querySelector(`#fbCat [data-c="${k}"]`);if(c)c.click()}});
 window.helpHubCheck=check}

// barra di stato dello stesso colore della pagina
document.querySelectorAll('meta[name="theme-color"]').forEach(m=>{m.content=/dark/.test(m.media)?"#121015":"#f2f0ea"});
bar();
})();
