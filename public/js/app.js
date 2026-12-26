// ritorno dalla verifica Google del pannello admin: passa subito il risultato a /admin
if(location.hostname==="xxvhub.edoardodimartinomusic.workers.dev")throw new Error("trasloco");
if(/[#&]state=xadml?(&|$)/.test(location.hash)){location.replace("/admin/"+location.hash);throw new Error("redirect admin")}
{
const C={"Storia/Filosofia":"#ea6ff0","Storia":"#ea6ff0","Filosofia":"#b56fef","Italiano":"#ec79b4","Scienze":"#a59bf5","Scienze motorie":"#c9c59a","Inglese":"#ef5a4e","Fisica":"#8fecf2","Disegno":"#f7f39a","Matematica":"#a8f08d","IRC":"#5fb85a","Informatica":"#ec7468","Educazione civica":"#f4b27a"};
// Una piccola iconcina per materia, stesso stile lineare delle altre icone
// dell'app, da riusare ovunque compaia il colore della materia.
const SUBJ_ICON_PATHS={
  "Matematica":'<circle cx="12" cy="5.5" r="1.4"/><path d="M12 6.8 7 19M12 6.8l5 12.2M7.3 19h9.4"/>',
  "Storia":'<path d="M6 3h12M6 21h12M8 3c0 5.5 3 6.5 4 8-1 1.5-4 2.5-4 8M16 3c0 5.5-3 6.5-4 8 1 1.5 4 2.5 4 8"/>',
  "Filosofia":'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.2 11.1c.5.3.7.9.7 1.5V16h5v-.4c0-.6.2-1.2.7-1.5A6 6 0 0 0 12 3Z"/>',
  "Storia/Filosofia":'<rect x="5" y="3.5" width="14" height="17" rx="2.2"/><path d="M8.5 9h7M8.5 13h7M8.5 17h4"/>',
  "Italiano":'<path d="M12 6.5c-2-1.6-5-2.1-8.5-1v13c3.5-1.1 6.5-.6 8.5 1 2-1.6 5-2.1 8.5-1v-13c-3.5-1.1-6.5-.6-8.5 1Z"/><path d="M12 6.5V19.5"/>',
  "Scienze":'<path d="M10 3h4M10 3v5.3l-5.2 9a1.9 1.9 0 0 0 1.7 2.9h10.9a1.9 1.9 0 0 0 1.7-2.9l-5.1-9V3"/><path d="M8.3 14.5h7.4"/>',
  "Scienze motorie":'<path d="M4.5 9.5v5M19.5 9.5v5M2.5 10.8v2.4M21.5 10.8v2.4M7 12h10"/>',
  "Inglese":'<rect x="4" y="5" width="16" height="10.5" rx="3"/><path d="M8.5 15.5 6 20v-4.5"/>',
  "Fisica":'<circle cx="12" cy="12" r="1.5"/><ellipse cx="12" cy="12" rx="9" ry="3.6"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.6" transform="rotate(120 12 12)"/>',
  "Disegno":'<path d="M4 20.2 5 16 17 4l3 3L8 19l-4 1.2Z"/><path d="M14.3 6.7l3 3"/>',
  "IRC":'<path d="M12 3.2c2 2.9 3.3 4.7 3.3 7.3a3.3 3.3 0 1 1-6.6 0c0-1 .3-1.8 1-2.7"/><path d="M8.5 20.8h7M10 14.5h4v6.3h-4Z"/>',
  "Educazione civica":'<path d="M3 9.5 12 4l9 5.5M5 10.5v7.5M9.7 10.5v7.5M14.3 10.5v7.5M19 10.5v7.5M3 20.5h18"/>',
  "Informatica":'<rect x="3" y="4.5" width="18" height="12" rx="2.2"/><path d="M8 20.5h8M12 16.5v4"/>',
  "Arte":'<path d="M4 20.2 5 16 17 4l3 3L8 19l-4 1.2Z"/><path d="M14.3 6.7l3 3"/>',
  "Geostoria":'<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  "Latino":'<path d="M3 9.5 12 4l9 5.5M5 10.5v7.5M9.7 10.5v7.5M14.3 10.5v7.5M19 10.5v7.5M3 20.5h18"/>',"Greco":'<path d="M3 9.5 12 4l9 5.5M5 10.5v7.5M9.7 10.5v7.5M14.3 10.5v7.5M19 10.5v7.5M3 20.5h18"/>',
  "Tecnologie musicali":'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',"Teoria e composizione":'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',"Laboratorio musicale":'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',"Storia della musica":'<path d="M9 18V5l11-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/>',
};
function subjIcon(m,cls){
  const p=SUBJ_ICON_PATHS[m]||SUBJ_ICON_PATHS[String(m||"").split(/ \/ |\//)[0]]||SUBJ_ICON_PATHS["Storia/Filosofia"];
  return `<svg class="${cls||"sicon"}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;
}
// Orario della classe scelta (salvato sul dispositivo da orari.json); 4Csa se non è ancora stata scelta.
const D_4CSA=[
 [["08:05","09:10","Storia/Filosofia","Ciavarella"],["09:10","11:00","Italiano","Moretto"],["11:15","12:10","Scienze","Bandiziol"],["12:10","14:00","Scienze motorie","Capasso · Palestra Mecchia"]],
 [["08:05","09:10","Inglese","Pepe"],["09:10","10:05","Fisica","Franchetti"],["10:05","11:00","Disegno","Pitaccolo"],["11:15","12:10","Matematica","Baraviera"],["12:10","13:05","IRC","Peritore"]],
 [["08:05","09:10","Scienze","Bandiziol"],["09:10","10:05","Inglese","Pepe"],["10:05","11:00","Matematica","Baraviera"],["11:15","12:10","Storia/Filosofia","Ciavarella"],["12:10","13:05","Italiano","Moretto"]],
 [["08:05","10:05","Fisica","Franchetti"],["10:05","11:00","Storia/Filosofia","Ciavarella"],["11:15","13:05","Scienze","Bandiziol"]],
 [["08:05","10:05","Matematica","Baraviera"],["10:05","11:00","Italiano","Moretto"],["11:15","12:10","Inglese","Pepe"]],
 [["08:05","09:10","Storia/Filosofia","Ciavarella"],["09:10","11:00","Informatica","Malvezzi"],["11:15","12:10","Scienze","Bandiziol"],["12:10","13:05","Disegno","Pitaccolo"]]
];
const D=(()=>{try{const o=JSON.parse(localStorage.getItem("ssh-orario")||"null");if(o&&Array.isArray(o.d)&&o.d.length===6){
  Object.entries(o.c||{}).forEach(([k,v])=>{if(!C[k])C[k]=v});return o.d}}catch(e){}return D_4CSA})();
// Ricreazione 11:00–11:15: la lezione della 3ª ora finisce alle 11:00 (anche negli orari salvati prima).
D.forEach(day=>day.forEach(r=>{if(r[1]==="11:15"&&r[0]<"11:00")r[1]="11:00"}));
// Materie in parallelo ("Latino / Scienze"): prendono il colore della prima.
D.flat().forEach(r=>{if(!C[r[2]]){const f=r[2].split(/ \/ |\//)[0];C[r[2]]=C[f]||"#c8c8d0"}});
const N=["Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato"],S=["Lun","Mar","Mer","Gio","Ven","Sab"];
const MESI=["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"];
const MESI_FULL=["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno","Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"];
const DOW=["L","M","M","G","V","S","D"];
const $=id=>document.getElementById(id);
// Niente "refresh" visibili: se un contenitore riceve lo stesso HTML che ha già, non viene
// ricostruito (niente animazioni d'ingresso che ripartono, niente elementi che spariscono un attimo).
// Se qualcos'altro ne ha cambiato il contenuto, la volta dopo si ricostruisce normalmente; le parti
// che cambiano col tempo (minuti, barre) stanno in [data-live] e si aggiornano sul posto.
const HTML_D=Object.getOwnPropertyDescriptor(Element.prototype,"innerHTML");
function stableHTML(el){
  if(!el||el._stab)return;el._stab=1;let last=null;
  const mo=new MutationObserver(rs=>{if(rs.some(r=>!(r.target.closest&&r.target.closest("[data-live]"))))last=null});
  mo.observe(el,{childList:true,subtree:true,attributes:true,characterData:true});
  Object.defineProperty(el,"innerHTML",{configurable:true,get(){return HTML_D.get.call(this)},
    set(v){v=String(v);if(v===last)return;HTML_D.set.call(this,v);mo.takeRecords();last=v}});
}
// animazione d'ingresso degli elementi solo nel momento in cui la sezione si apre
function viewAnim(v){if(!v)return;v.classList.add("anim");clearTimeout(v._at);v._at=setTimeout(()=>v.classList.remove("anim"),900)}
viewAnim(document.querySelector(".view.on"));
["list","soon","tabs","all","voti","consigli","pagella","chips","grid","wkLegend","reg-ass","reg-lez","reg-note","note","agTitle","calTitle","calGrid","calDay","holList","termInfo","cvstat"].forEach(id=>stableHTML($(id)));
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const mins=t=>{const[h,m]=t.split(":");return +h*60+ +m};
const AB={"Storia/Filosofia":"St/Filo","Italiano":"Ital.","Scienze":"Scienze","Scienze motorie":"Sc.Mot.","Inglese":"Inglese","Fisica":"Fisica","Disegno":"Disegno","Matematica":"Matem.","IRC":"IRC","Informatica":"Inform.","Educazione civica":"Ed.Civica"};
const AB3={"Storia/Filosofia":"St/F","Italiano":"Ita","Scienze":"Sci","Scienze motorie":"Mot","Inglese":"Ing","Fisica":"Fis","Disegno":"Dis","Matematica":"Mat","IRC":"IRC","Informatica":"Inf","Educazione civica":"Civ"};
const TEACH={},WEEKMIN={};let DAY_START=24*60,DAY_END=0;
D.forEach(day=>day.forEach(([a,b,m,t])=>{
  if(!TEACH[m])TEACH[m]=t;
  WEEKMIN[m]=(WEEKMIN[m]||0)+(mins(b)-mins(a));
  DAY_START=Math.min(DAY_START,mins(a));DAY_END=Math.max(DAY_END,mins(b));
}));
// Materie che condividono lo stesso blocco in orario (stesso prof, ore decise di volta in volta):
// Storia/Filosofia, Italiano/Latino, Latino/Greco, Italiano/Geostoria, Matematica/Fisica…
// Si ricavano dall'orario della classe: i voti restano separati per materia.
const COMBINED_SUBJ={"Storia/Filosofia":["Storia","Filosofia"]};
D.flat().forEach(r=>{const m=r[2];if(m.includes("/")&&!m.includes(" / "))COMBINED_SUBJ[m]=m.split("/")});
const SHARED_SLOT={},SIBLING={};
Object.entries(COMBINED_SUBJ).forEach(([cm,[a,b]])=>{SHARED_SLOT[a]=SHARED_SLOT[a]||cm;SHARED_SLOT[b]=SHARED_SLOT[b]||cm;SIBLING[a]=SIBLING[a]||b;SIBLING[b]=SIBLING[b]||a;
  [a,b].forEach(x=>{if(!TEACH[x]&&TEACH[cm])TEACH[x]=TEACH[cm];if(!C[x])C[x]=C[cm]||"#c8c8d0"})});
// Parole che riconoscono ogni materia nei nomi di ClasseViva/Classroom e nei testi.
const SUBJ_KW={"Storia":{test:t=>/STORIA/.test(String(t).replace(/GEOSTORIA|STORIA DELL/g,""))},"Filosofia":/FILOSOF/,"Italiano":/ITALIAN/,"Latino":/LATIN/,"Greco":/GREC/,"Geostoria":/GEOSTOR|GEOGRAF/,"Matematica":/MATEMAT/,"Fisica":/FISICA/};
const comboOf=m=>COMBINED_SUBJ[m]?m:SHARED_SLOT[m]||null;
function sizeWeekGrid(){
  const g=$("grid");if(!g||!g.offsetParent)return;
  const nav=document.querySelector("nav");
  const top=g.getBoundingClientRect().top;
  const navTop=nav&&!matchMedia("(min-width:1024px)").matches?nav.getBoundingClientRect().top:window.innerHeight-24;
  const avail=navTop-top-14;
  g.style.height=Math.max(420,avail)+"px";
  g.querySelectorAll(".cell").forEach(c=>{const h=c.offsetHeight;c.classList.toggle("tall",h>=78);c.classList.toggle("tiny",h<46)});
}
// Altezza del riquadro chat: dalla sua cima fino al menu (o alla tastiera, se è aperta).
// La pagina è bloccata, quindi la barra di scrittura non si muove mai.
function sizeChatArea(fitting){
  const el=$("chatArea");if(!el||!el.offsetParent)return;
  const nav=document.querySelector("nav"),vv=window.visualViewport,desk=matchMedia("(min-width:1024px)").matches;
  // tastiera a schermo: vale anche per l'iPad, che ha il layout largo (con una tastiera fisica lo spazio non cambia)
  const kb=!!(vv&&vv.height<window.innerHeight-120&&document.activeElement===$("c_in"));
  // con la tastiera aperta il riquadro finisce al bordo della tastiera (parte visibile dello schermo)
  if(!kb&&window.scrollY)window.scrollTo(0,0);
  // posizioni "a riposo": durante l'animazione d'entrata le coordinate a schermo sarebbero spostate
  let top=-(kb?0:window.scrollY);for(let n=el;n;n=n.offsetParent)top+=n.offsetTop;
  if(kb)top=el.getBoundingClientRect().top;
  const bottom=kb?vv.offsetTop+vv.height-(desk?16:8):nav&&!desk?nav.offsetTop-12:window.innerHeight-24;
  el.style.height=Math.max(kb?160:240,bottom-top)+"px";
  // iPad: anche la cronologia accanto si accorcia fino alla tastiera, così la pagina non scorre
  const side=document.querySelector("#v-chat .chatside");if(side)side.style.height=kb&&desk?Math.max(160,bottom-side.getBoundingClientRect().top)+"px":"";
  if(!fitting)fitChatEmpty();
}
function fitChatEmpty(){
  const box=$("chatlog"),e=box&&box.querySelector(".chatEmpty"),v=$("v-chat");
  if(!e){v.classList.remove("tight");return}
  e.classList.remove("fe1","fe2","fe3","fe4","fe5");v.classList.remove("tight");sizeChatArea(1);
  const fits=()=>box.scrollHeight<=box.clientHeight+1;
  for(const c of["fe1","fe2","fe3","tight","fe4","fe5"]){if(fits())return;
    if(c==="tight"){v.classList.add("tight");sizeChatArea(1)}else e.classList.add(c)}
}
// tastiera: aperta o chiusa ridimensiona il riquadro e mostra l'ultimo messaggio
document.addEventListener("focusin",e=>{if(e.target&&e.target.id==="c_in")[60,300].forEach(t=>setTimeout(()=>{sizeChatArea(1);const b=$("chatlog");if(b)b.scrollTop=b.scrollHeight},t))});
document.addEventListener("focusout",e=>{if(e.target&&e.target.id==="c_in")setTimeout(()=>sizeChatArea(),80)});
// il font vero arriva dopo e manda a capo i testi: si rimisura quando è pronto e a ogni cambio di misura
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>{if($("v-chat")?.classList.contains("on"))sizeChatArea()});
if(window.ResizeObserver){let fq=0,lastW=0;new ResizeObserver(en=>{const w=Math.round(en[0].contentRect.width);if(w===lastW||fq)return;lastW=w;fq=requestAnimationFrame(()=>{fq=0;if($("v-chat")?.classList.contains("on"))sizeChatArea()})}).observe($("chatlog"))}
if(window.visualViewport){const vvf=()=>{if($("v-chat")?.classList.contains("on"))sizeChatArea(1)};visualViewport.addEventListener("resize",vvf);visualViewport.addEventListener("scroll",vvf)}
function nextLesson(m){
  for(let k=0;k<8;k++){
    const di=(wd+k)%7;if(di===6)continue;
    for(const[a,b,mat,t]of(D[di]||[])){
      if(mat!==m)continue;
      if(k===0&&mins(b)<=cur)continue;
      return{di,a,b,t,k};
    }
  }
  return null;
}
const hh=t=>t.replace(":",".");
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;

// --- agenda (locale) ---
let E=[];try{E=JSON.parse(localStorage.getItem("ssh-agenda")||"[]")}catch(e){E=[]}
const save=()=>{try{localStorage.setItem("ssh-agenda",JSON.stringify(E))}catch(e){};udPush()};
const ls=(k,v)=>{try{if(v===undefined)return localStorage.getItem(k);if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v)}catch(e){return null}};
// --- Google Classroom ---
// Client ID OAuth (pubblico, non è un segreto). Si può anche inserire dall'app.
const GCID_DEFAULT="402310944919-ie9nv4r8sharn4t1lh29shqdle4j57om.apps.googleusercontent.com";
const GSCOPE="https://www.googleapis.com/auth/classroom.courses.readonly https://www.googleapis.com/auth/classroom.coursework.me.readonly";
const MAT=[[/CIVIC/,"Educazione civica"],[/DISEGNO/,"Disegno"],[/STORIA DELL.?ARTE/,"Arte"],[/STORIA DELLA MUSICA/,"Storia della musica"],[/TECNOLOGIE MUSICAL/,"Tecnologie musicali"],[/TEORIA|COMPOSIZIONE/,"Teoria e composizione"],[/LABORATORIO/,"Laboratorio musicale"],[/FILOSOF/,"Filosofia"],[/GEOSTOR|GEOGRAF/,"Geostoria"],[/STORIA/,"Storia"],[/LATIN/,"Latino"],[/GREC/,"Greco"],[/ITALIAN/,"Italiano"],[/MOTORI|SPORTIV|EDUCAZIONE FISICA/,"Scienze motorie"],[/SCIENZE|BIOLOG|CHIMIC/,"Scienze"],[/INGLES|ENGLISH/,"Inglese"],[/FISICA|PHYSICS/,"Fisica"],[/DISEGNO|ARTE/,"Disegno"],[/MATEMAT/,"Matematica"],[/RELIGION|IRC/,"IRC"],[/INFORMAT/,"Informatica"]];
const VER=/verific|compito in classe|test\b|interrogaz|prova|scritt[oa]\b|quiz|esame/i;
// Sia Classroom che ClasseViva, per Edoardo, trattano Storia e Filosofia come
// un'unica voce (stesso corso/stessa colonna nel registro, stesso prof). Questa
// funzione individua quella situazione a prescindere dalla fonte dei dati: se un
// nome di corso o una materia già pronta nominano entrambe, è un caso "combinato".
const combinedOfName=s=>{for(const[cm,[a,b]]of Object.entries(COMBINED_SUBJ))if(SUBJ_KW[a]&&SUBJ_KW[b]&&SUBJ_KW[a].test(s)&&SUBJ_KW[b].test(s))return cm;return null};
const isCombinedName=s=>!!combinedOfName(s);
const subjOf=n=>{const s=String(n||"").toUpperCase();
  const cm=combinedOfName(s);if(cm)return cm; // corso unico per entrambe: non forzare su una sola
  for(const[r,m]of MAT)if(r.test(s))return m;return n||"Altro"};
// Quando la materia è quella combinata, prova a capire di quale delle due si
// tratta leggendo un testo più specifico (titolo del compito Classroom,
// argomento/descrizione ClasseViva). Se neanche quello basta, resta combinata
// finché l'utente non la assegna a mano (vedi reconcileSubj più sotto).
const splitCombinedSubj=(rawM,text)=>{
  const base=subjOf(rawM);
  const parts=COMBINED_SUBJ[base];if(!parts)return base;
  const t=String(text||"").toUpperCase(),hit=parts.filter(p=>SUBJ_KW[p]&&SUBJ_KW[p].test(t));
  return hit.length===1?hit[0]:base;
};
const subjOfItem=(courseName,title)=>splitCombinedSubj(courseName,title);
// Hash breve e stabile, usato per dare un id ai voti/eventi ClasseViva quando
// la fonte esterna non ne fornisce uno già suo (serve solo per ricordare le
// assegnazioni manuali Storia/Filosofia, non deve essere univoco nel mondo).
function hashId(str){let h=0;for(let i=0;i<str.length;i++)h=(h*31+str.charCodeAt(i))|0;return "cv"+(h>>>0).toString(36)}
let CV={events:[],grades:[],absences:[],periods:[],notes:[],notices:[],updated:null};try{CV=JSON.parse(ls("ssh-cv")||"null")||CV}catch(e){}
// Il vecchio "dispositivo proprietario" non esiste più: ogni dispositivo accede
// con il proprio account (credenziali ClasseViva). Ripulisce i residui vecchi,
// tra cui l'indirizzo di sync che conteneva la chiave del server.
try{localStorage.removeItem("ssh-cvsyncurl");localStorage.removeItem("ssh-cv-owner");localStorage.removeItem("ssh-adminkey")}catch(e){}
let GC={events:[],grades:[],updated:null};try{GC=JSON.parse(ls("ssh-gc")||"null")||GC}catch(e){}
let syncState=GC.updated?"ok":"off",syncMsg="";
// Materia scelta a mano dall'utente per un singolo voto/compito del corso
// combinato Storia+Filosofia, quando il titolo da solo non basta a capire
// di quale delle due si tratta. Chiave: id dell'elemento (es. "gc12345").
let SUBJ_OVERRIDE={};try{SUBJ_OVERRIDE=JSON.parse(ls("ssh-subjov")||"{}")}catch(e){}
// Pop-up "Storia o Filosofia?": id rimandati con "Più tardi" in questa sessione
// (solo in memoria: si ripresentano alla prossima apertura dell'app).
let subjAskDismissed=new Set();
function saveSubjOverride(){ls("ssh-subjov",JSON.stringify(SUBJ_OVERRIDE));if(typeof udPush==="function")udPush()}
// Note personali su avvisi/verifiche/compiti (anche quelli sincronizzati, che
// non si possono modificare alla fonte). Chiave: id dell'evento.
let EV_NOTE={};try{EV_NOTE=JSON.parse(ls("ssh-evnote")||"{}")}catch(e){}
let STAR={};try{STAR=JSON.parse(ls("ssh-star")||"{}")||{}}catch(e){}
function saveStar(){ls("ssh-star",JSON.stringify(STAR));if(typeof udPush==="function")udPush()}
const isStar=id=>!!STAR[id];
const STARSVG='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/></svg>';
function starBtn(id){if(isParent())return "";return `<button type="button" class="star${isStar(id)?" on":""}" data-star="${esc(id)}" aria-pressed="${isStar(id)}" aria-label="${isStar(id)?"Togli dall'evidenza":"Metti in evidenza"}">${STARSVG}</button>`}
// Filtri e ordinamenti (salvati solo su questo dispositivo)
let FS={};try{FS=JSON.parse(ls("ssh-fs")||"{}")||{}}catch(e){}
function saveEvNote(){ls("ssh-evnote",JSON.stringify(EV_NOTE));if(typeof udPush==="function")udPush()}
// Riapplica subito eventuali correzioni (anche a dati già sincronizzati prima
// di questa versione, salvati nel telefono con la materia ancora unita).
// Funziona sia sui dati Classroom (hanno già un id e il nome del corso) sia su
// quelli ClasseViva (arrivano dal ponte esterno così come sono: diamo loro un
// id stabile al volo se non ne hanno già uno, calcolato dal contenuto stesso).
// per genitori e tutori: le materie scelte dallo studente per i voti delle materie accorpate
var KID_SOV={};try{const f=JSON.parse(localStorage.getItem("ssh-fam")||"null");if(f&&f.role==="parent"&&f.sov)KID_SOV=f.sov}catch(e){}
function reconcileSubj(store){
  (store.events||[]).forEach(e=>{
    if(!e.id)e.id=hashId("ev|"+e.m+"|"+e.d+"|"+(e.n||""));
    e.m=SUBJ_OVERRIDE[e.id]||KID_SOV[e.id]||splitCombinedSubj(e.m,e.n||e.corso||"");
  });
  (store.grades||[]).forEach(g=>{
    if(!g.id)g.id=hashId("gr|"+g.m+"|"+g.d+"|"+g.v+"|"+(g.n||""));
    if(COMBINED_SUBJ[g.m]&&!g.m0)g.m0=g.m; // ricorda che il voto era di una materia accorpata
    g.m=SUBJ_OVERRIDE[g.id]||KID_SOV[g.id]||splitCombinedSubj(g.m,g.n||g.corso||"");
  });
}
reconcileSubj(GC);if(GC.updated)ls("ssh-gc",JSON.stringify(GC));
reconcileSubj(CV);if(CV.updated)ls("ssh-cv",JSON.stringify(CV));
// --- profilo, note, tema ---
let PROFILE={name:"",classe:localStorage.getItem("ssh-classe")||"",scuola:"Liceo XXV Aprile"};try{PROFILE={...PROFILE,...JSON.parse(ls("ssh-profile")||"null")}}catch(e){}
// Anno scolastico in corso oggi, come anno di inizio (es. per nov 2026 o mar 2027 è
// comunque 2026, cioè l'anno in cui è iniziato: settembre-dicembre è lo stesso anno,
// gennaio-agosto è l'anno precedente).
function schoolYearStartYear(){const n=new Date();return n.getMonth()>=8?n.getFullYear():n.getFullYear()-1}
// Calendario del Liceo XXV Aprile (liceoxxv.edu.it → Calendario scolastico, DGR Veneto 712/2026).
// Uguale per tutti: niente più date da scegliere a mano.
const SCHOOL_CAL={year:"2026/2027",start:"2026-09-10",end:"2027-06-08",source:"https://www.liceoxxv.edu.it/pagine/calendario-scolastico",
  off:[["2026-10-04","2026-10-04","San Francesco d'Assisi"],["2026-11-01","2026-11-01","Tutti i Santi"],["2026-11-30","2026-11-30","Festa del Santo Patrono"],
    ["2026-12-07","2026-12-07","Ponte dell'Immacolata"],["2026-12-08","2026-12-08","Immacolata Concezione"],["2026-12-24","2027-01-05","Vacanze di Natale"],
    ["2027-01-06","2027-01-06","Epifania"],["2027-02-08","2027-02-10","Carnevale e Mercoledì delle Ceneri"],["2027-03-25","2027-03-30","Vacanze di Pasqua"],
    ["2027-04-25","2027-04-25","Festa della Liberazione"],["2027-04-29","2027-04-30","Ponte della Festa del Lavoro"],["2027-05-01","2027-05-01","Festa del Lavoro"],
    ["2027-06-02","2027-06-02","Festa della Repubblica"]]};
// Motivo per cui in quella data non c'è scuola (null = giorno di lezione).
function noSchool(d){
  d=String(d).slice(0,10);
  for(const[a,b,n]of SCHOOL_CAL.off)if(d>=a&&d<=b)return n;
  if(new Date(d+"T12:00").getDay()===0)return "Domenica";
  if(d<SCHOOL_CAL.start||d>SCHOOL_CAL.end)return "Vacanze estive";
  return null;
}
function nextSchoolDay(d){const x=new Date(String(d).slice(0,10)+"T12:00");for(let k=0;k<400;k++){x.setDate(x.getDate()+1);const s=iso(x);if(s>SCHOOL_CAL.end)return null;if(!noSchool(s))return s}return null}
function relDay(d){const t=new Date(todayIso+"T12:00"),x=new Date(d+"T12:00"),n=Math.round((x-t)/864e5);const dn=["domenica","lunedì","martedì","mercoledì","giovedì","venerdì","sabato"][x.getDay()];return n===0?"oggi":n===1?"domani":n<7?dn:`${dn} ${x.getDate()} ${MESI[x.getMonth()]}`}
// --- Festività a tema: icona animata, colori e decorazioni per ogni ricorrenza ---
function holKey(n){n=String(n||"").toLowerCase();
  return /natale/.test(n)?"natale":/immacolata/.test(n)?"inverno":/epifania/.test(n)?"epifania":/carnevale|ceneri/.test(n)?"carnevale":/pasqua/.test(n)?"pasqua":
    /liberazione|repubblica/.test(n)?"italia":/lavoro/.test(n)?"lavoro":/patrono/.test(n)?"patrono":/francesco|santi/.test(n)?"autunno":/estiv/.test(n)?"estate":"sole"}
// Ogni festa ha un'icona a tratto e un colore (classe th-*). La scena 3D di Natale sta in /js/feste.js.
const HOL_LN={natale:'<path d="M12 3 7.5 9H10l-4 5h3l-4 5h14l-4-5h3l-4-5h2.5z"/><path d="M12 19v2.5"/>',inverno:'<path d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9"/><path d="M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/>',epifania:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.500 9.700l5.900-.9z"/>',
  carnevale:'<path d="M3 8c3-1.800 6-1.600 9 0 3-1.600 6-1.800 9 0 0 5-2.300 8.500-5.500 8.500-1.800 0-2.800-1.500-3.500-2.700-.700 1.200-1.700 2.700-3.500 2.700C5.300 16.500 3 13 3 8z"/><path d="M7 11h2M15 11h2"/>',pasqua:'<path d="M12 3c3.600 0 6.500 5.300 6.500 10a6.500 6.500 0 0 1-13 0C5.500 8.300 8.400 3 12 3z"/><path d="m6 11 3 2 3-2 3 2 3-2"/>',italia:'<path d="M5 21V4M5 4.500h13l-2.500 4 2.500 4H5"/>',lavoro:'<rect x="3" y="7.500" width="18" height="12" rx="2.500"/><path d="M9 7.500V5.500a1.500 1.500 0 0 1 1.500-1.500h3A1.500 1.500 0 0 1 15 5.500v2M3 12.500h18"/>',
  patrono:'<path d="M6 17V11a6 6 0 0 1 12 0v6l1.500 2h-15z"/><path d="M12 5V3M10.300 21.500h3.400"/>',autunno:'<path d="M5 19C5 10 10 5 20 4c0 10-5 15-13 14"/><path d="M5 20.500C7 15 10 12 14 10"/>',estate:'<circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2M12 19.500v2M2.500 12h2M19.500 12h2M5.300 5.300l1.400 1.400M17.300 17.300l1.400 1.400M5.300 18.700l1.400-1.400M17.300 6.700l1.400-1.400"/>'};
HOL_LN.sole=HOL_LN.estate;
function holIcon(n){return `<svg class="holico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${HOL_LN[holKey(n)]||HOL_LN.sole}</svg>`}
function holCls(n){return " th-"+holKey(n)}
function holSpan(d){for(const[a,b]of SCHOOL_CAL.off)if(d>=a&&d<=b)return[a,b];
  if(d>SCHOOL_CAL.end){const x=new Date(SCHOOL_CAL.end+"T12:00");x.setDate(x.getDate()+1);return[iso(x),null]}return[d,d]}
// Giorno senza scuola in Oggi: quanto manca al rientro, a che punto è la pausa e cosa c'è il primo giorno.
// tema della scena 3D per quel giorno senza scuola (js/feste.js), "" se non ce n'è una o se l'atmosfera è spenta
window.hubCal={off:SCHOOL_CAL.off,start:SCHOOL_CAL.start,end:SCHOOL_CAL.end,key:holKey};window.hubRedraw=()=>{try{render();calRender(0)}catch(e){}};
function holXmas(d){return window.festaTema?festaTema(d,noSchool(d)||""):""}
function holDayHTML(off,d){
  const [a,b0]=holSpan(d),before=d<SCHOOL_CAL.start,summer=!b0||before,b=before?d:b0||d,N=summer?0:holDays(a,b),nx=nextSchoolDay(b),t=todayIso,inside=t>=a&&(summer||t<=b);
  const DN=["domenica","lunedì","martedì","mercoledì","giovedì","venerdì","sabato"],x=y=>new Date(y+"T12:00"),long=y=>`${DN[x(y).getDay()]} ${x(y).getDate()} ${MESI_FULL[x(y).getMonth()].toLowerCase()}`,gap=(p,q)=>Math.round((x(q)-x(p))/864e5);
  const left=nx?gap(t,nx):0,big=summer&&!nx?["Estate","si torna a settembre"]:inside&&nx?(left===1?["Domani","si torna a scuola"]:[left,"giorni al rientro"]):[N,N===1?"giorno libero":"giorni di pausa"];
  const i=holDays(a,d);let seg="";if(inside&&N>1&&N<=21)for(let k=1;k<=N;k++){const o=new Date(x(a));o.setDate(o.getDate()+k-1);const q=iso(o);seg+=`<i${q<t?' class="hnp"':q===t?' class="hnt"':""}></i>`}
  const rows=[];if(nx){const L=D[(x(nx).getDay()+6)%7]||[],w=new Date(x(nx));w.setDate(w.getDate()+6);const T=ALL().filter(e=>isTest(e.k)&&e.d>=nx&&e.d<=iso(w)).length;
    rows.push(["Rientro",long(nx)]);if(L.length)rows.push(["Prima ora",`${L[0][2]}, ${hh(L[0][0])}`]);if(T)rows.push(["Prima settimana",T===1?"1 verifica o orale":`${T} tra verifiche e orali`])}
  const sc=holXmas(d),hi=sc&&window.festaSaluto?festaSaluto(d,isParent()?"":dispName()):"";
  return `<li class="holday"><div class="hnat${holCls(off)}${sc?" xs1":""}">${sc?`<div class="xslot" data-k="${sc}"></div>`:""}<div class="hnh"><span class="hnic">${holIcon(off)}</span><div><b>${esc(hi||off)}</b><span>${hi?esc(off)+" · ":""}${before?`fino a ${long(iso(new Date(+x(SCHOOL_CAL.start)-864e5)))}`:summer?`dal ${x(a).getDate()} ${MESI_FULL[x(a).getMonth()].toLowerCase()}`:esc(holRange(a,b))+(N>1&&!hi?` · ${N} giorni`:"")}</span></div></div>
    <p class="hnbig"><b>${big[0]}</b><span>${big[1]}</span></p>${seg?`<div class="hnseg" role="img" aria-label="Giorno ${i} di ${N}">${seg}</div>`:""}
    ${rows.length?`<dl class="hnrows">${rows.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>`:""}</div></li>`}
// Prossimo periodo senza scuola (escluse le domeniche), per il riquadro in Oggi e per l'assistente.
function nextHolidays(n){const t=todayIso;return SCHOOL_CAL.off.filter(([a,b])=>b>=t).slice(0,n||99)}
function holRange(a,b){const f=d=>{const x=new Date(d+"T12:00");return x.getDate()+" "+MESI[x.getMonth()]};return a===b?f(a):`${f(a)} – ${f(b)}`}
function holDays(a,b){return Math.round((new Date(b+"T12:00")-new Date(a+"T12:00"))/864e5)+1}
function renderHolList(){
  const el=$("holList");if(!el)return;const t=todayIso,W=termWindows(),f=d=>{const x=new Date(d+"T12:00");return x.getDate()+" "+MESI[x.getMonth()]};
  $("holSub").textContent=`Anno ${SCHOOL_CAL.year} · lezioni dal ${f(SCHOOL_CAL.start)} all'${f(SCHOOL_CAL.end)} · trimestre fino al ${f(W.T.end)}, pentamestre dal ${f(W.P.start)}`;
  const nx=nextHolidays(1)[0];
  const row=([a,b,n])=>{const past=b<t,now=a<=t&&b>=t,dw=new Date(a+"T12:00").getDay(),sun=a===b&&dw===0;
    const k=Math.round((new Date(a+"T12:00")-new Date(t+"T12:00"))/864e5),nd=holDays(a,b);
    const when=past?"passata":now?"in corso":k===1?"domani":`tra ${k} giorni`;
    return `<button type="button" class="holrow${past?" past":""}${nx&&nx[0]===a?" next":""}" data-hd="${a}"><span class="holdate"><b>${new Date(a+"T12:00").getDate()}</b><i>${MESI[new Date(a+"T12:00").getMonth()]}</i></span><span class="holtxt"><span class="holbadge${holCls(n)}">${holIcon(n)}</span><b>${esc(n)}</b><em>${holRange(a,b)}${nd>1?` · ${nd} giorni`:""}${sun?" · cade di domenica":""}</em></span><span class="holwhen">${when}</span></button>`},gone=SCHOOL_CAL.off.filter(h=>h[1]<t);
  el.innerHTML=SCHOOL_CAL.off.filter(h=>h[1]>=t).map(row).join("")+
    (gone.length?`<details class="holgone"><summary>Già passate <b>${gone.length}</b><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary><div class="hollist">${gone.map(row).join("")}</div></details>`:"")+
    `<p class="note" style="margin-top:10px">Dal calendario ufficiale del Liceo XXV Aprile. Le domeniche non c'è mai scuola.</p>`;
}
document.addEventListener("click",e=>{const r=e.target.closest&&e.target.closest(".holrow[data-hd]");if(!r)return;const d=new Date(r.dataset.hd+"T12:00");calMonth=new Date(d.getFullYear(),d.getMonth(),1,12);calSel=r.dataset.hd;calRender(0);window.scrollTo({top:0,behavior:reduced()?"auto":"smooth"})});
function openHolidays(){document.querySelector('nav button[data-v="agenda"]').click();setTimeout(()=>{const b=document.querySelector('#agSeg button[data-w="cal"]');if(b)b.click();setTimeout(()=>$("holSec")?.scrollIntoView({behavior:reduced()?"auto":"smooth",block:"start"}),350)},350)}
setTimeout(()=>{const b=$("holNext");if(b)b.addEventListener("click",openHolidays)},0);
// Quanti giorni prima mostrare l'avviso delle vacanze in Oggi (impostazione nel Profilo, di base 2 settimane).
function holWarnDays(){const v=ls("ssh-holwarn");return v==null||v===""?14:+v}
function paintHolWarn(){const v=String(holWarnDays());document.querySelectorAll("#holWarnSeg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.hw===v))}
setTimeout(()=>{paintHolWarn();$("holWarnSeg").addEventListener("click",e=>{const b=e.target.closest("[data-hw]");if(!b)return;ls("ssh-holwarn",b.dataset.hw);paintHolWarn();renderHolNext()})},0);
function renderHolNext(){
  const el=$("holNext");if(!el)return;const h=nextHolidays(1)[0];
  if(!h||noSchool(todayIso)&&h[0]<=todayIso){el.hidden=true;return}
  const n=Math.round((new Date(h[0]+"T12:00")-new Date(todayIso+"T12:00"))/864e5);
  const lim=holWarnDays();if(!lim||n>lim||noSchool(dateOf(sel))===h[2]){el.hidden=true;return}
  el.hidden=false;el.className="holnext"+holCls(h[2]);const sc=h[2]&&holXmas(h[0]);el.classList.toggle("xs1",!!sc);el.innerHTML=`${sc?`<div class="xslot" data-k="${sc}"></div>`:""}<span class="hnic">${holIcon(h[2])}</span><div><b>${esc(h[2])}</b><span>${n===0?"Oggi":n===1?"Da domani":`Tra ${n} giorni`} · ${holRange(h[0],h[1])}</span></div><svg class="chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="m9 6 6 6-6 6"/></svg>`;
}
// Trimestre fino al 31 dicembre compreso, pentamestre dal 1 gennaio: regola fissa della scuola.
// Il confine NON si prende da ClasseViva, che chiude il primo periodo qualche giorno prima: i voti
// degli ultimi giorni di dicembre finirebbero nel pentamestre. Da ClasseViva arrivano solo inizio e fine anno.
function cvPeriods(){const P=(CV.periods||[]).filter(p=>p.start&&p.end).sort((a,b)=>a.start.localeCompare(b.start));return P.length>=2?P:null}
function defaultTermCutoff(){return SCHOOL_CAL.start.slice(0,4)+"-12-31"}
function defaultPentEnd(){const P=cvPeriods();return P?P[P.length-1].end:SCHOOL_CAL.end}
let TERM_CUTOFF=defaultTermCutoff();
let PENT_END=defaultPentEnd();
try{ls("ssh-termcut",null);ls("ssh-pentend",null)}catch(e){}
function termOf(d){return String(d)<=TERM_CUTOFF?"T":"P"}
function termWindows(){
  const P=cvPeriods();
  return{T:{start:P?P[0].start:SCHOOL_CAL.start,end:TERM_CUTOFF},P:{start:SCHOOL_CAL.end.slice(0,4)+"-01-01",end:PENT_END}};
}
let votiTerm=termOf(iso(new Date())); // "T" trimestre, "P" pentamestre, "ALL" tutto l'anno
let regTab="ass"; // sezione attiva nel Registro: "ass" assenze, "circ" circolari, "note" note
let regFilter="all"; // filtro assenze nel Registro: "all" o "warn" (da giustificare)
let HW=[];try{HW=JSON.parse(ls("ssh-hw")||"[]")}catch(e){HW=[]}
let hwFilter="";
const saveHW=()=>{ls("ssh-hw",JSON.stringify(HW));udPush()};
// --- chat: più conversazioni salvate, come una cronologia ---
let CHATS=[];try{CHATS=JSON.parse(ls("ssh-chats")||"[]")}catch(e){CHATS=[]}
let activeChatId=ls("ssh-chats-active")||null;
if(!CHATS.length){
  let oldFlat=[];try{oldFlat=JSON.parse(ls("ssh-chat")||"[]")}catch(e){}
  if(oldFlat.length){
    const firstU=oldFlat.find(m=>m.role==="user");
    CHATS=[{id:Date.now().toString(36),title:firstU?firstU.text.slice(0,42):"Conversazione",msgs:oldFlat,updated:new Date().toISOString()}];
    activeChatId=CHATS[0].id;
  }
}
if(!activeChatId||!CHATS.find(c=>c.id===activeChatId)){
  const nc0={id:Date.now().toString(36),title:"Nuova chat",msgs:[],updated:new Date().toISOString()};
  CHATS=[nc0,...CHATS];activeChatId=nc0.id;
}
function curChat(){return CHATS.find(c=>c.id===activeChatId)||CHATS[0]}
CHATS.forEach(c=>{c.msgs=(c.msgs||[]).filter(m=>!m.pending)}); // app chiusa mentre Arco pensava: niente attese infinite
let CHAT=curChat().msgs;
function saveChats(){
  const c=curChat();
  if(c){c.msgs=CHAT;if((!c.title||c.title==="Nuova chat")){const fu=CHAT.find(m=>m.role==="user");if(fu)c.title=fu.text.slice(0,42)}c.updated=new Date().toISOString()}
  CHATS.sort((a,b)=>b.updated.localeCompare(a.updated));
  ls("ssh-chats",JSON.stringify(CHATS.slice(0,25)));ls("ssh-chats-active",activeChatId);
}
const saveChat=saveChats;
function switchChat(id){activeChatId=id;CHAT=curChat().msgs;saveChats();renderChat()}
function newChat(){
  const nc={id:Date.now().toString(36),title:"Nuova chat",msgs:[],updated:new Date().toISOString()};
  CHATS=[nc,...CHATS];activeChatId=nc.id;CHAT=nc.msgs;suggCache=null;saveChats();renderChat()
}
let NOTIFIED=new Set();try{NOTIFIED=new Set(JSON.parse(ls("ssh-notified")||"[]"))}catch(e){}
let theme=ls("ssh-theme")||"auto";
function applyTheme(){document.documentElement.dataset.theme=theme==="auto"?"":theme;if(theme==="auto")delete document.documentElement.dataset.theme}
const gcid=()=>(ls("ssh-gcid")||GCID_DEFAULT).trim();
const tok=()=>{try{const t=JSON.parse(ls("ssh-gctok")||"null");return t&&Date.now()<t.exp-60e3?t.t:null}catch(e){return null}};
// per genitori e tutori: compiti e impegni che lo studente ha scelto di mostrare (sola lettura)
var KIDX=[];try{const f=JSON.parse(localStorage.getItem("ssh-fam")||"null");if(f&&f.role==="parent"&&Array.isArray(f.shared))KIDX=kidItems(f.shared)}catch(e){}
function kidItems(L){return (L||[]).filter(it=>!it.done).map((it,i)=>({id:"kid:"+i+":"+it.d+":"+String(it.n).slice(0,20),src:"kid",via:it.s,k:it.k,m:it.m||"",d:it.d,n:it.n}))}
const ALL=()=>E.concat((GC.events||[]).filter(e=>!e.done)).concat(CV.events||[]).concat(KIDX);
// Import dati da ClasseViva (via script Scriptable su iPhone, che apre l'hub con #cv=...)
// Vecchio canale via hash: resta per compatibilità, ma su iPhone l'app aggiunta
// alla Home e Safari hanno due "memorie" separate, quindi i dati arrivano
// soprattutto dal ponte su Cloudflare (cvSync, sotto) che li legge dalla rete.
// Ponte Cloudflare: legge i dati ClasseViva via rete (funziona sia da Safari
// che dalla web app installata in Home, perché non dipende da localStorage condiviso)
const CV_BRIDGE="https://smarthub-cv-bridge.edoardodimartinomusic.workers.dev/cv";
const CV_ACCT="https://smarthub-cv-bridge.edoardodimartinomusic.workers.dev/account";
let cvSyncing=false;
// Multi-utente: se questo dispositivo ha collegato un proprio account
// ClasseViva (diverso da quello originale di Edoardo), questo id individua
// la sua area dati separata sul ponte, e basta da solo a far partire il sync
// automatico ad ogni apertura (nessun indirizzo da incollare a mano).
let CV_USER_ID=ls("ssh-cvuserid")||"";
// Sessione dell'account: chiave che scade e si chiude con «Esci». CV_USER_ID resta solo come
// identità (per indirizzi e dati locali); le vecchie installazioni la scambiano con una sessione.
let CV_TOK=ls("ssh-tok")||"";
const HK=()=>CV_TOK||CV_USER_ID;
// testi brevi automatici (titoli delle chat, commento alla media): passano dal ponte con la sessione
const AUX=(prompt)=>CV_USER_ID?fetch(CV_ACCT.replace(/\/account$/,"/ai/aux"),{method:"POST",headers:{"content-type":"application/json","x-hub-key":HK()},body:JSON.stringify({message:prompt})}):Promise.reject(new Error("no_user"));
// Nessuna chiamata "al buio": se il dispositivo non è né quello originale di
// Edoardo né già registrato, non c'è nessuna identità da usare (torna null) e
// l'app mostra la schermata di accesso invece di leggere/scrivere dati di
// qualcun altro per sbaglio.
const cvIdentity=()=>CV_USER_ID||null;
const cvBridgeUrl=()=>{const id=cvIdentity();return id?CV_BRIDGE+"?user="+encodeURIComponent(id):null};
let cvWokenAt=0;
function cvWake(){
  const now=Date.now();
  if(now-cvWokenAt<5*60*1000)return; // non più di una volta ogni 5 minuti
  if(CV_USER_ID){
    cvWokenAt=now;
    fetch(CV_ACCT+"/sync",{method:"POST",headers:{"x-hub-key":HK()},cache:"no-store"}).catch(()=>{});
    setTimeout(cvSync,5000);
  }
}
async function cvSync(){
  if(cvSyncing)return;
  const url=cvBridgeUrl();
  if(!url)return; // nessuna identità: niente da leggere finché non si collega un account
  cvSyncing=true;
  try{
    const r=await fetch(url,{headers:{"x-hub-key":HK()},cache:"no-store"});
    if(r.status===401){sessionEnded();return}
    if(r.status===403){const j=await r.json().catch(()=>null);if(j&&j.access)accShow(j.access);return}
    if(!r.ok)return;
    const data=await r.json();
    if(data&&(data.updated||data.events||data.grades)&&data.updated!==CV.updated){
      CV={events:(data.events||[]).map(e=>({...e,src:"cv"})),grades:data.grades||[],absences:data.absences||[],periods:data.periods||[],notes:data.notes||[],notices:data.notices||[],lessons:Array.isArray(data.lessons)?data.lessons:undefined,updated:data.updated||new Date().toISOString()};
      reconcileSubj(CV);ls("ssh-cv",JSON.stringify(CV));
      render();connPaint();return 2;
    }
    return 1;
  }catch(e){/* offline o ponte non raggiungibile: nessun problema, si riprova dopo */}
  finally{cvSyncing=false;}
}

// Login Google con redirect: funziona anche nella web app aggiunta alla Home (niente popup)
function gcAuth(){
  const p=new URLSearchParams({client_id:gcid(),redirect_uri:location.origin+"/",response_type:"token",scope:GSCOPE,include_granted_scopes:"true",state:"gc",prompt:"select_account"});
  location.href="https://accounts.google.com/o/oauth2/v2/auth?"+p;
}
function gcFromHash(){
  if(!location.hash.includes("state=gc"))return false;
  const q=new URLSearchParams(location.hash.slice(1));
  if(q.get("error")){syncState="err";syncMsg=q.get("error")==="access_denied"?"Accesso negato. Se usi l'account della scuola, potrebbe averlo bloccato l'amministratore.":"Errore Google: "+q.get("error")}
  else if(q.get("access_token")){ls("ssh-gctok",JSON.stringify({t:q.get("access_token"),exp:Date.now()+(+q.get("expires_in")||3600)*1000}))}
  history.replaceState(null,"",location.pathname);
  return true;
}
async function gapi(path){
  const t=tok();if(!t){const e=new Error("Serve accedere di nuovo");e.auth=true;throw e}
  const r=await fetch("https://classroom.googleapis.com/v1/"+path,{headers:{Authorization:"Bearer "+t}});
  const j=await r.json().catch(()=>({}));
  if(r.status===401){ls("ssh-gctok",null);const e=new Error("Sessione scaduta");e.auth=true;throw e}
  if(!r.ok)throw new Error((j.error&&j.error.message)||("Classroom "+r.status));
  return j;
}
const dueIso=w=>{const D=w.dueDate,T=w.dueTime||{};const x=new Date(Date.UTC(D.year,D.month-1,D.day,T.hours??22,T.minutes??59));return iso(x)};
let gcBusy=false;
async function gcSync(interactive){
  if(gcBusy)return;
  if(!gcid()){openKey();return}
  if(!tok()){if(interactive)return gcAuth();paintSync();return}
  syncState="load";syncMsg="";paintSync();gcBusy=true;
  try{
    const {courses=[]}=await gapi("courses?studentId=me&courseStates=ACTIVE&pageSize=100");
    const ev=[],gr=[];
    await Promise.all(courses.map(async c=>{
      const [cw,sb]=await Promise.all([
        gapi(`courses/${c.id}/courseWork?pageSize=100`).catch(()=>({})),
        gapi(`courses/${c.id}/courseWork/-/studentSubmissions?userId=me&pageSize=300`).catch(()=>({}))]);
      const S={};(sb.studentSubmissions||[]).forEach(s=>S[s.courseWorkId]=s);
      (cw.courseWork||[]).forEach(w=>{
        const s=S[w.id]||{},done=s.state==="TURNED_IN"||s.state==="RETURNED";
        const id0="gc"+w.id,im=SUBJ_OVERRIDE[id0]||subjOfItem(c.name,w.title);
        if(w.dueDate)ev.push({id:id0,src:"gc",k:VER.test(w.title)?"verifica":"compito",m:im,d:dueIso(w),n:w.title,done,url:w.alternateLink,corso:c.name});
        if(s.assignedGrade!=null&&w.maxPoints)gr.push({id:id0,m:im,d:String(s.updateTime||w.updateTime||"").slice(0,10),v:Math.round(s.assignedGrade/w.maxPoints*100)/10,show:`${s.assignedGrade}/${w.maxPoints}`,tipo:"Classroom",n:w.title,corso:c.name});
      });
    }));
    GC={events:ev,grades:gr,updated:new Date().toISOString(),corsi:courses.length};ls("ssh-gc",JSON.stringify(GC));if(window.FAM_READY)setTimeout(famShareCheck,0);syncState="ok";
  }catch(e){
    if(e.auth){if(interactive)return gcAuth();syncState=GC.updated?"ok":"off"}
    else{syncState="err";syncMsg=e instanceof TypeError?"Non riesco a raggiungere Google. Controlla la rete e riprova.":e.message}
  }
  gcBusy=false;paintSync();render();
}
async function sync(force){
  if(force)return gcSync(true);
  if(tok()&&(!GC.updated||Date.now()-Date.parse(GC.updated)>10*60e3))return gcSync(false);
  paintSync();
}
function paintSync(){const go=$("gcoff");if(go)go.hidden=syncState==="off"&&!GC.updated&&!tok();const b=$("sync"),t=$("synct");b.className="sync lg "+(syncState==="ok"?"old":syncState);
  const u=GC.updated?new Date(GC.updated):null,hm=u?`${u.getHours()}.${String(u.getMinutes()).padStart(2,"0")}`:"";
  // In alto il pulsante compare solo se c'è qualcosa da fare: un errore, oppure dati di Classroom fermi da più di un giorno
  // (l'accesso Google dura un'ora). Collegamento, stato e aggiornamento normale stanno in Profilo → Connessioni.
  const old=!!u&&!tok()&&Date.now()-u>864e5,todo=!isParent()&&syncState!=="load"&&(syncState==="err"||old);
  b.hidden=!todo;document.body.classList.toggle("gcpill",todo);t.textContent=syncState==="err"?"Riprova Classroom":"Aggiorna Classroom";
  const g=$("gcGo");if(g){g.hidden=isParent();g.disabled=syncState==="load";g.textContent=syncState==="load"?"Aggiorno Classroom…":u||tok()?"Aggiorna Classroom":"Collega Google Classroom"}
  const gs=$("gcSt");if(gs){gs.hidden=isParent();const day=u&&iso(u)===iso(new Date())?"oggi":u?"il "+u.getDate()+" "+MESI[u.getMonth()]:"";
    gs.textContent=syncState==="err"?"Classroom non risponde. "+syncMsg:u?`Classroom collegato · ${GC.corsi?GC.corsi+(GC.corsi===1?" corso":" corsi")+" · ":""}aggiornato ${day} alle ${hm}`:"Classroom non è collegato. Serve l'account della scuola: compiti e scadenze arrivano in Agenda da soli."}
  const ce=$("cverr");ce.hidden=syncState!=="err";if(syncState==="err")ce.innerHTML=`<b>Classroom non risponde.</b> ${esc(syncMsg)}`;connPaint()}
// ---------- Profilo → Connessioni ----------
// Stato vero dei collegamenti: quando sono arrivati i dati, quanti sono, cosa manca. ClasseViva fermo = più di 36 ore, come in Assistenza.
let connBusy=false;
function fa(d){const t=new Date(d),m=Math.round((Date.now()-t)/6e4),h=`${t.getHours()}.${String(t.getMinutes()).padStart(2,"0")}`,g=iso(t);
  if(m<2)return "adesso";if(m<60)return m+" minuti fa";if(g===iso(new Date()))return "oggi alle "+h;const y=new Date();y.setDate(y.getDate()-1);return g===iso(y)?"ieri alle "+h:`il ${t.getDate()} ${MESI[t.getMonth()]} alle ${h}`}
function connPaint(){
  if(!$("connPage"))return;const par=isParent(),net=navigator.onLine!==false,cu=CV.updated,gu=GC.updated,co=cu&&Date.now()-new Date(cu)<36*36e5,gl=syncState==="load",ge=syncState==="err",go=gu||tok(),old=gu&&!tok()&&Date.now()-new Date(gu)>864e5;
  const put=(id,v)=>{const e=$(id);if(e.innerHTML!==v)e.innerHTML=v},cls=(id,v)=>{const e=$(id);if(e.getAttribute("class")!==v)e.setAttribute("class",v)},num=a=>a.map(([n,t])=>`<div><b>${n}</b><span>${t}</span></div>`).join("");
  const L1=connBusy?"load":!cu?"off":co?"on":"old",L2=gl?"load":ge?"err":!go?"off":old?"old":"on";
  $("cnArt").setAttribute("viewBox",par?"-65 0 340 172":"0 0 340 172");cls("cnArt","cnArt"+(connBusy||gl?" load":""));cls("cnL1","lk "+L1);cls("cnL2","lk "+L2);cls("cnN1",L1==="off"?"off":"");cls("cnN2",L2==="off"?"off":"");
  const [t,d]=connBusy||gl?["Aggiorno…","Chiedo le ultime novità."]:!net?["Sei senza rete",cu?`Vedi i dati scaricati ${fa(cu)}.`:"I dati arrivano appena torna la connessione."]:!cu?["In attesa di ClasseViva","Il primo aggiornamento può richiedere qualche minuto."]:!co?["ClasseViva è fermo",`Ultimi dati ${fa(cu)}. Se hai cambiato la password, aggiornala qui sotto.`]:ge&&!par?["Classroom non risponde",esc(syncMsg)||"Riprova tra poco."]:["Tutto aggiornato","ClasseViva si aggiorna da solo, circa ogni mezz'ora."];
  put("cnT",t);put("cnD",d);const b=$("syncAll");b.disabled=connBusy||gl;b.classList.toggle("load",connBusy||gl);
  cls("cnS1","cnS "+(!cu?"":co?"ok":"old"));put("cnS1",cu?"Aggiornato "+fa(cu):"Non ancora aggiornato");
  const oggi=iso(new Date());put("cnN",cu?num([[(CV.grades||[]).length,"Voti"],[(CV.events||[]).filter(e=>e.d>=oggi).length,"In agenda"],[(CV.absences||[]).length,"Assenze"]]):"");
  const u=ls("ssh-cvuname")||"";$("cnU").hidden=!u;put("cnUv",esc(u));
  if(par)return;
  cls("cnS2","cnS "+(ge?"err":!go?"":old?"old":"ok"));put("cnS2",ge?"Non risponde":gu?"Aggiornato "+fa(gu):go?"Collegato":"Non collegato");
  put("cnP2",ge?esc(syncMsg):!go?"Compiti e scadenze di Classroom arrivano in Agenda da soli. Serve l'account della scuola.":!tok()?"Google chiede di rientrare dopo un'ora: tocca «Aggiorna Classroom» quando vuoi le novità.":"");
  put("cnN3",gu?num([[GC.corsi||0,"Corsi"],[(GC.events||[]).filter(e=>e.d>=oggi&&!e.done).length,"Da fare"],[(GC.grades||[]).length,"Voti"]]):"");$("gcGo").classList.toggle("pri",!go)}
setInterval(()=>{if(!document.hidden&&$("connPage")&&$("connPage").offsetParent)connPaint()},3e4);
for(const k of["online","offline"])addEventListener(k,()=>connPaint());
function openKey(){$("gcid").value=gcid();try{$("dlg").showModal()}catch(e){$("dlg").setAttribute("open","")}}

let wd,cur,def,todayIso,sel,lastDef;
function clock(){const n=new Date();wd=(n.getDay()+6)%7;cur=n.getHours()*60+n.getMinutes();todayIso=iso(n);
 def=wd;if(wd===6||cur>=14*60)def=(wd+1)%7;if(def===6)def=0}
// data (iso) del prossimo giorno della settimana i, a partire da oggi
function dateOf(i){const n=new Date();n.setHours(12);let k=(i-wd+7)%7;if(i===wd&&(cur>=14*60))k=7;if(k===0&&i!==wd)k=7;n.setDate(n.getDate()+k);return iso(n)}
const label=i=>i===wd&&wd<6&&cur<14*60?"Oggi":i===def&&def!==wd?(def===(wd+1)%7?"Domani":""):"";
const rel=s=>{const a=new Date(todayIso+"T12:00"),b=new Date(s+"T12:00"),d=Math.round((b-a)/864e5);
 return d===0?"oggi":d===1?"domani":d<7?`tra ${d} giorni`:`${b.getDate()} ${MESI[b.getMonth()]}`};
const fmt=s=>{const b=new Date(s+"T12:00");return `${["dom","lun","mar","mer","gio","ven","sab"][b.getDay()]} ${b.getDate()} ${MESI[b.getMonth()]}`};

const KN={verifica:"Verifica di ",interrogazione:"Interrogazione di ",compito:"Compito di ",avviso:"Avviso · "};
const KL={verifica:"Verifica",interrogazione:"Interrogazione",compito:"Compito"};
const isTest=k=>k==="verifica"||k==="interrogazione";
function evRow(e,del){const tag=e.src==="gc"?"Classroom":e.src==="cv"?"ClasseViva":e.src==="kid"?(e.via==="gc"?"Classroom":"Studente"):"",ext=!!tag;
  // Per avvisi/verifiche/compiti non chiediamo mai Storia o Filosofia: il
  // testo da Classroom/ClasseViva di solito la rende già chiara da sola, e
  // il pop-up/le scelte manuali restano solo per i voti (vedi gradeCard).
  const hasNote=!!(EV_NOTE[e.id]&&EV_NOTE[e.id].trim());
  return `<div class="ev ${isTest(e.k)?"vf":""}${isStar(e.id)?" starred":""}" data-ev="${esc(e.id)}" role="button" tabindex="0"><i class="dot" style="background:${C[e.m]||"#999"}">${subjIcon(e.m,"dico")}</i><div><strong>${KN[e.k]||""}${esc(e.m)}</strong><span>${esc(e.n||(ext?"":fmt(e.d)))}${hasNote?(e.n?" · 📝":"📝"):""}</span>${ext?`<span class="src">${e.n||hasNote?" · ":""}${e.url?`<a href="${esc(e.url)}" style="color:inherit">apri in ${tag}</a>`:tag}</span>`:""}</div>${del?(ext?"<span></span>":`<button class="x" type="button" data-del="${esc(e.id)}" aria-label="Elimina">×</button>`):`<div class="when">${rel(e.d)}<small>${fmt(e.d)}</small></div>`}${starBtn(e.id)}</div>`}
const upcoming=()=>ALL().filter(e=>e.d>=todayIso).sort((a,b)=>a.d.localeCompare(b.d)||(isTest(a.k)?-1:1));

// --- Dettaglio di un avviso/verifica/compito in agenda: apre un foglio con
// più info, permette di correggere materia (sempre, come per i voti ambigui)
// e data/testo (solo per quelli aggiunti a mano) e di scrivere una nota
// personale (sempre, anche su quelli sincronizzati, senza toccare la fonte).
function findEvent(id){return ALL().find(e=>e.id===id)}
function openEventSheet(id){
  const e=findEvent(id);if(!e)return;
  const tag=e.src==="gc"?"Classroom":e.src==="cv"?"ClasseViva":e.src==="kid"?(e.via==="gc"?"Classroom (dallo studente)":"lo studente"):"",ext=!!tag,local=!ext;
  $("evBody").dataset.id=id;
  $("evBody").innerHTML=`
    <div class="subjhead"><div class="subjdot" style="background:${C[e.m]||"#999"}">${subjIcon(e.m)}</div><div><h1 style="font-size:22px">${KN[e.k]||""}${esc(e.m)}</h1><span>${fmt(e.d)}${ext?` · da ${tag}`:" · aggiunto a mano"}</span></div></div>
    ${ext?`<div class="evorig" style="--c:${C[e.m]||"#999"}"><span>Scritto su ${tag}</span><p>${esc(e.n||"Nessun testo.")}</p></div>`:""}
    <button type="button" class="ghost evstar${isStar(id)?" on":""}" data-star="${esc(id)}" aria-pressed="${isStar(id)}" style="margin-top:16px;width:100%">${STARSVG}<span>${isStar(id)?"In evidenza · tocca per togliere":"Metti in evidenza"}</span></button>
    <div class="evsubj"><p class="lbl" style="margin-top:18px">Materia</p>
    <button type="button" class="customField" id="evMBtn">${esc(e.m||"—")}</button></div><input type="hidden" id="evM" value="${esc(e.m||"")}">
    <p class="lbl" style="margin-top:16px">Giorno</p>
    ${local?`<button type="button" class="customField" id="evDBtn">${fmt(e.d)}</button><input type="hidden" id="evD" value="${esc(e.d)}">`:`<p class="note" style="margin:0">${fmt(e.d)} (data da ${tag}, non modificabile qui)</p>`}
    ${local?`<p class="lbl" style="margin-top:16px">Testo</p><textarea id="evN" style="width:100%;min-height:80px">${esc(e.n||"")}</textarea>`:""}
    <p class="lbl" style="margin-top:16px">${isParent()?"La tua annotazione · la vedi solo tu":"La tua nota personale"}</p>
    <textarea id="evPNote" placeholder="Es. promemoria, cosa studiare, a che punto sei..." style="width:100%;min-height:80px">${esc(EV_NOTE[id]||"")}</textarea>
    <button class="go" type="button" id="evSave" style="margin-top:18px">Salva</button>`;
  $("evSheet").hidden=false;$("evSheet").scrollTop=0;
}
$("evBody").addEventListener("click",e=>{
  if(e.target.closest("#evMBtn"))openSubjPicker("evMBtn","evM",true);
  if(e.target.closest("#evDBtn"))openDatePicker("evDBtn","evD",false,d=>{if(d)$("evDBtn").textContent=fmt(d)});
  if(e.target.closest("#evSave")){
    const id=$("evBody").dataset.id,ev=findEvent(id);if(!ev)return;
    const newM=$("evM").value||ev.m;
    const pnote=$("evPNote").value.trim();
    if(pnote)EV_NOTE[id]=pnote;else delete EV_NOTE[id];
    saveEvNote();
    if(!ev.src){ // elemento aggiunto a mano: modifichiamo direttamente
      const i=E.findIndex(x=>x.id===id);
      if(i>=0){E[i].m=newM;E[i].d=$("evD").value||E[i].d;E[i].n=$("evN").value.trim();save()}
    } else if(newM!==ev.m){ // sincronizzato: solo la materia si può correggere, via override
      SUBJ_OVERRIDE[id]=newM;saveSubjOverride();
      reconcileSubj(GC);if(GC.updated)ls("ssh-gc",JSON.stringify(GC));
      reconcileSubj(CV);if(CV.updated)ls("ssh-cv",JSON.stringify(CV));
    }
    $("evSheet").hidden=true;render();
  }
});
$("evBack").addEventListener("click",()=>{$("evSheet").hidden=true});
// Solo nella lista "Prossimi" dell'Agenda: nella preview di Oggi (#soon) un tap
// continua a portare all'Agenda, invariato, per non far scontrare i due comportamenti.
$("all").addEventListener("click",e=>{
  const row=e.target.closest("[data-ev]");
  if(!row||e.target.closest("[data-del]")||e.target.closest("a"))return;
  openEventSheet(row.dataset.ev);
});
$("all").addEventListener("keydown",e=>{
  if(e.key!=="Enter"&&e.key!==" ")return;
  const row=e.target.closest("[data-ev]");if(!row)return;
  e.preventDefault();openEventSheet(row.dataset.ev);
});

function render(){
  const dIso=dateOf(sel),evs=ALL().filter(e=>e.d===dIso);
  const vfDays=new Set(ALL().filter(e=>isTest(e.k)).map(e=>e.d));
  $("tabs").innerHTML=S.map((s,i)=>`<button type="button" aria-pressed="${i===sel}" data-i="${i}"${noSchool(dateOf(i))?' class="hol"':""}>${s}${label(i)?`<small>${label(i)}</small>`:""}${vfDays.has(dateOf(i))?"<i></i>":""}</button>`).join("");
  const off=noSchool(dIso);
  const l=label(sel);
  $("title").textContent=l?`${l}, ${N[sel].toLowerCase()}`:N[sel];
  const nvf=evs.filter(e=>isTest(e.k)).length;
  $("lbl").textContent=off?`Niente scuola · ${dIso===todayIso?"oggi":fmt(dIso)}`:`${new Set(D[sel].map(r=>r[2])).size} materie · uscita alle ${hh(D[sel].at(-1)[1])}${nvf?` · ${nvf} verific${nvf>1?"he":"a"}`:""}`;
  const today=sel===wd;
  const T=noSchool(todayIso)?[]:(D[wd]||[]),on=T.find(r=>cur>=mins(r[0])&&cur<mins(r[1])),nx=T.find(r=>cur<mins(r[0])),nb=$("nowbar");
  if(on){const a=T[T.indexOf(on)+1];nb.hidden=false;nb.innerHTML=`Adesso<strong>${esc(on[2])}</strong>fino alle ${hh(on[1])}${a?` · poi ${esc(a[2])}`:" · poi esci"}`}
  else if(nx&&cur>=11*60&&cur<11*60+15&&T.some(r=>r[1]==="11:00")){nb.hidden=false;nb.innerHTML=`Adesso<strong>Ricreazione</strong>fino alle 11.15 · poi ${esc(nx[2])}`}
  else if(nx&&cur>=7*60){nb.hidden=false;nb.innerHTML=`Tra poco<strong>${esc(nx[2])}</strong>alle ${hh(nx[0])}`}
  else nb.hidden=true;
  const tm=new Date(todayIso+"T12:00");tm.setDate(tm.getDate()+1);
  const dv=ALL().filter(e=>isTest(e.k)&&(e.d===iso(tm)||(e.d===todayIso&&cur<14*60)));
  const al=$("alert");al.hidden=!dv.length;
  al.textContent=dv.map(e=>`${e.d===todayIso?"Oggi":"Domani"}: ${KN[e.k].replace(" di ","").toLowerCase()} di ${e.m}`).join(" · ");
  if(off)$("list").innerHTML=holDayHTML(off,dIso);
  else $("list").innerHTML=D[sel].map(([a,b,m,p])=>{
    const st=today&&cur>=mins(a)&&cur<mins(b)?"now":today&&cur>=mins(b)?"done":"";
    const tags=evs.filter(e=>e.m===m&&e.k!=="avviso").map(e=>`<span class="tag">${KL[e.k]||""}</span>`).join("");
    const live=st==="now"?`<span class="lpill" data-live data-a="${a}" data-b="${b}"><i></i><span class="lpt"></span></span><span class="lprog" data-live data-a="${a}" data-b="${b}"><i></i></span>`:"";
    return `<li class="${st}"><div class="t">${hh(a)}<span>${hh(b)}</span></div><button type="button" class="b" data-m="${esc(m)}" style="background:${C[m]};--c:${C[m]};min-height:${Math.max(64,(mins(b)-mins(a))*1.05)}px">${subjIcon(m,"sicon b-icon")}<strong>${esc(m)}</strong><em>${esc(p)}</em>${tags}${live}</button></li>`}).join("");
  updLive();
  renderHolNext();
  const up=upcoming();
  $("soon").innerHTML=up.length?up.slice(0,4).map(e=>evRow(e,false)).join(""):`<p class="empty">Niente in agenda. Aggiungi verifiche e compiti dalla sezione Agenda.</p>`;
  renderVoti();
  renderAgendaList();
  const cs=$("cvstat");
  if(CV.updated){const u=new Date(CV.updated);cs.hidden=false;cs.textContent=`ClasseViva aggiornato alle ${u.getHours()}.${String(u.getMinutes()).padStart(2,"0")} `}
  else cs.hidden=true;
  renderConsigli();renderProfilo();renderNotes();renderReg();renderOggiAbs();
  maybeAskSubj();
}

// Scala colori voti: <5 rosso, 5-6 arancione, 6-8 verde chiaro, da 8 verde scuro
function gscale(v){
  if(v==null)return{c:"#d6d6dc",fg:"#16171b"};
  if(v<5)return{c:"#e5484d",fg:"#fff"};
  if(v<6)return{c:"#f5a623",fg:"#16171b"};
  if(v<8)return{c:"#7fda93",fg:"#16171b"};
  return{c:"#1f8a4c",fg:"#fff"};
}
const gcol=v=>gscale(v).c;
const avg=a=>a.reduce((s,g)=>s+g.v,0)/a.length;
const reduced=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
function trendOf(a){ // a: voti di UNA materia, ordinati per data crescente
  if(a.length<3)return null;
  const sorted=[...a].sort((x,y)=>String(x.d).localeCompare(String(y.d)));
  const mid=Math.ceil(sorted.length/2),prev=sorted.slice(0,mid),rec=sorted.slice(mid);
  if(!prev.length||!rec.length)return null;
  const d=avg(rec)-avg(prev);
  return Math.abs(d)<.3?"flat":d>0?"up":"down";
}
let openSubj=null,votiTab="and",votiQuery="";
let lastAvgOffset=null,lastAvgVal=null;
const RINGC=2*Math.PI*52;
function gradeCard(g,withSubj,i){const{c,fg}=gscale(g.v);
  const title=withSubj?g.m:(g.tipo||"Voto");
  const sub=withSubj?[g.tipo,g.n].filter(Boolean).join(" · "):(g.n||"");
  const needPick=COMBINED_SUBJ[g.m]&&g.id&&!isParent();
  // voto già assegnato a mano (o in automatico) a una delle materie accorpate: si può spostare nell'altra
  const cb=!needPick&&g.id&&!isParent()&&(g.m0||SUBJ_OVERRIDE[g.id])?(g.m0&&COMBINED_SUBJ[g.m0]?g.m0:comboOf(g.m)):null,alt=cb&&COMBINED_SUBJ[cb]?COMBINED_SUBJ[cb].filter(p=>p!==g.m):[];
  const pick=needPick?`<div class="assignRow">Di che materia è?${COMBINED_SUBJ[g.m].map(p=>`<button type="button" class="chip" data-assign="${esc(g.id)}" data-to="${esc(p)}">${esc(p)}</button>`).join("")}</div>`
    :alt.length?`<div class="assignRow moveRow">${alt.map(p=>`<button type="button" class="chip" data-assign="${esc(g.id)}" data-to="${esc(p)}">Sposta in ${esc(p)}</button>`).join("")}</div>`:"";
  const delay=i!=null?` style="animation-delay:${Math.min(i,10)*35}ms"`:"";
  return `<div class="gr"${delay}><div class="gv" style="background:${c};color:${fg}">${esc(g.show||"")}</div><div><strong>${esc(title||"Voto")}</strong><span>${esc(sub)}</span>${pick}</div><time>${g.d?fmt(String(g.d).slice(0,10)):""}</time></div>`}
// Colore dell'anello della media generale (stesso calcolo di renderVoti):
// la frequenza "regolare" usa lo stesso verde, per coerenza tra le due viste.
function mediaRingColor(){
  const{by}=getGradesBySubject();const ms=Object.values(by).map(a=>avg(a));
  if(!ms.length)return gcol(10);
  const a=avg(ms.map(v=>({v})));
  return a>=6?gscale(a).c:gcol(10);
}
// Breve commento alla media generale scritto dall'assistente AI, modulato sul
// valore. Si mostra subito un testo locale, poi arriva quello dell'AI; il
// risultato è salvato per media+numero materie+periodo, così non si richiama
// l'AI a ogni apertura.
function avgBriefLocal(a){
  if(a<5)return "Media sotto la sufficienza: serve un recupero mirato.";
  if(a<6)return "Quasi alla sufficienza: punta sulle materie più deboli.";
  if(a<7)return "Media sufficiente, con margine per crescere.";
  if(a<8)return "Buona media: continua così.";
  return "Ottima media, ottimo lavoro!";
}
function avgBrief(a,rows){
  const key=a.toFixed(1)+"|"+rows.length+"|"+votiTerm;
  let c=null;try{c=JSON.parse(ls("ssh-avgbrief")||"null")}catch(e){}
  if(c&&c.k===key)return c.t;
  const weak=rows[0],strong=rows[rows.length-1];
  const prompt=`Scrivi una sola frase breve (massimo 14 parole), in italiano, rivolta allo studente, che commenti la sua media generale di ${a.toFixed(2)} su ${rows.length} materie. Materia più debole: ${weak[0]} (${weak[1].toFixed(1)}); più forte: ${strong[0]} (${strong[1].toFixed(1)}). Tono onesto e incoraggiante. Niente virgolette, niente emoji, niente saluti.`;
  AUX(prompt)
    .then(r=>r.json()).then(j=>{
      const txt=String(j&&j.reply||"").replace(/\*\*|__|`/g,"").replace(/^["'«“\s]+|["'»”\s]+$/g,"").split("\n")[0].trim();
      if(!txt||txt.length>160)return;
      ls("ssh-avgbrief",JSON.stringify({k:key,t:txt}));
      const el=$("avgBrief");if(el&&el.dataset.k===key){el.style.opacity=0;setTimeout(()=>{el.textContent=txt;el.style.opacity=1},200)}
    }).catch(()=>{});
  return avgBriefLocal(a);
}
function renderVoti(){
  const ALLG=(GC.grades||[]).concat(CV.grades||[]).filter(g=>g.v!=null);
  if(!GC.updated&&!CV.updated&&!ALLG.length){$("voti").innerHTML=emptyState("grade","Ancora nessun voto","Accedi con ClasseViva o collega Classroom da Profilo → Connessioni: i voti arrivano da soli, con medie e andamento.");return}
  if(!ALLG.length){$("voti").innerHTML=emptyState("grade","Nessun voto per ora","Appena arriva il primo voto, qui trovi la media generale, le materie e l'andamento nel tempo.");return}
  const{G,by}=getGradesBySubject();
  if(!G.length){$("voti").innerHTML=termSegHTML()+emptyState("grade","Nessun voto in questo periodo","Prova l'altro periodo oppure «Tutto l'anno».");return}
  const f=x=>x.toFixed(2).replace(".",",");
  let rows=Object.entries(by).map(([m,a])=>[m,avg(a),a.length,trendOf(a)]).sort((a,b)=>a[1]-b[1]);
  const allMedia=avg(rows.map(r=>({v:r[1]})));
  const allPag=avg(rows.map(r=>({v:pagRound(r[1])})));
  const pagMode=false,all=allMedia;
  const q=votiQuery.trim().toLowerCase(),F=fsGet("voti"),band=v=>v<6?"ins":v<8?"suf":"buo";
  const okM=m=>(!q||m.toLowerCase().includes(q))&&(!F.subj.length||F.subj.includes(m));
  const rowsF=rows.filter(([m,a])=>okM(m)&&(!F.band.length||F.band.includes(band(a))));
  const MS={low:(a,b)=>a[1]-b[1],high:(a,b)=>b[1]-a[1],az:(a,b)=>a[0].localeCompare(b[0],"it"),n:(a,b)=>b[2]-a[2]||a[1]-b[1]};rowsF.sort(MS[F.msort]||MS.low);
  const GS={recent:(a,b)=>String(b.d).localeCompare(String(a.d)),old:(a,b)=>String(a.d).localeCompare(String(b.d)),high:(a,b)=>b.v-a.v||String(b.d).localeCompare(String(a.d)),low:(a,b)=>a.v-b.v||String(b.d).localeCompare(String(a.d))};
  const lastAll=G.filter(g=>okM(g.m)&&(!F.band.length||F.band.includes(band(g.v)))&&(!F.tipo.length||F.tipo.includes(g.tipo||"Voto"))).sort(GS[F.sort]||GS.recent);
  const lastF=fsCount("voti")||matchMedia("(min-width:1024px)").matches?lastAll:lastAll.slice(0,8);
  const TR={up:["▲","up","in crescita"],down:["▼","down","in calo"],flat:["→","flat","stabile"]};
  const pct=Math.max(0,Math.min(1,all/10)),target=RINGC*(1-pct);
  const start=lastAvgOffset==null||reduced()?target:lastAvgOffset;
  const ringColor=gscale(all).c;
  $("voti").innerHTML=termSegHTML()+`<div class="vcols"><div class="vmain"><div class="avg"><div class="ring-wrap"><svg viewBox="0 0 120 120"><circle class="ring-bg" cx="60" cy="60" r="52" stroke-width="12" fill="none"/><circle class="ring-fg" cx="60" cy="60" r="52" stroke-width="12" fill="none" stroke="${ringColor}" stroke-dasharray="${RINGC}" stroke-dashoffset="${start}" transform="rotate(-90 60 60)"/><path class="ring6" d="M60 1.5v13" transform="rotate(216 60 60)"/></svg><div class="ring-num" id="ringNum">${f(lastAvgVal==null||reduced()?all:lastAvgVal)}</div></div><div><div class="avglbl">Media generale</div><div class="avgbrief" id="avgBrief" data-k="${all.toFixed(1)}|${rows.length}|${votiTerm}">${esc(avgBrief(all,rows))}</div>
</div></div>
  <h2>Per materia <span class="src">· tocca per aprire</span></h2><div class="subj">${rowsF.length?rowsF.map(([m,a,n,tr],i)=>{
    const t=tr&&TR[tr];
    return `<div class="sr" data-m="${esc(m)}" style="--sc:${C[m]||C[SHARED_SLOT[m]]||"#c8c8d0"};animation-delay:${i*35}ms"><span class="srname">${subjIcon(m,"sicon sm")}${esc(m)} <span class="src">· ${n} vot${n>1?"i":"o"}</span></span><b class="gtx" style="--gc:${gcol(a)}">${t?`<span class="trend ${t[1]}" title="${t[2]}" aria-label="${t[2]}">${t[0]}</span>`:""}${f(a)}</b><div class="bar"><i data-w="${Math.min(100,a*10)}" style="background:${gcol(a)}"></i></div>
    </div>`}).join(""):emptyState("filter",fsCount("voti")?"Nessuna materia con questi filtri":"Nessuna materia trovata",votiQuery?"Controlla cosa hai scritto nella ricerca.":"",{sm:1,reset:fsCount("voti")?"voti":""})}</div>
  </div><div class="vside"><h2>${fsCount("voti")?`Voti filtrati <span class="src">· ${lastAll.length}</span>`:"Ultimi voti"}</h2><div class="up">${lastF.length?lastF.map((g,i)=>gradeCard(g,true,i)).join(""):emptyState("filter","Nessun voto trovato",fsCount("voti")?"Nessun voto corrisponde ai filtri scelti.":"",{sm:1,reset:fsCount("voti")?"voti":""})}</div></div></div>`;
  renderPagella();
  // Le barre partono da zero e "crescono" fino al loro valore: tocco più vivo,
  // ma senza farlo se l'utente preferisce meno movimento sullo schermo.
  if(!reduced()){
    document.querySelectorAll("#voti .bar i[data-w]").forEach(el=>{const w=el.dataset.w;el.style.width="0%";requestAnimationFrame(()=>requestAnimationFrame(()=>{el.style.width=w+"%"}))});
  }else{
    document.querySelectorAll("#voti .bar i[data-w]").forEach(el=>{el.style.width=el.dataset.w+"%"});
  }
  const ring=$("ringNum"),fg=document.querySelector(".ring-fg");
  if(ring&&fg&&!reduced()){
    requestAnimationFrame(()=>{
      fg.style.strokeDashoffset=target+"";
      const from=lastAvgVal==null?0:lastAvgVal,dur=700,t0=performance.now();
      function step(t){const p=Math.min(1,(t-t0)/dur),v=from+(all-from)*(1-Math.pow(1-p,3));ring.textContent=f(v);if(p<1)requestAnimationFrame(step)}
      requestAnimationFrame(step);
    });
  }
  lastAvgOffset=target;lastAvgVal=all;
}

// --- consigli automatici (calcolati sul telefono, nessun dato esce da qui) ---
function renderConsigli(){
  const box=$("consigli");if(!box)return;
  const{G,by}=getGradesBySubject();
  if(!G.length){box.innerHTML=emptyState("bulb",votiTerm==="ALL"?"Ancora niente da consigliare":"Nessun voto in questo periodo",votiTerm==="ALL"?"Appena ci saranno dei voti, qui trovi consigli su cosa ripassare e su cosa stai andando forte.":"Prova l'altro periodo oppure «Tutto l'anno».");return}
  const rows=Object.entries(by).map(([m,a])=>({m,avg:avg(a),n:a.length,tr:trendOf(a)}));
  const cards=[];
  const weak=rows.filter(r=>r.avg<6).sort((a,b)=>a.avg-b.avg);
  if(weak.length)cards.push({t:"warn",h:`Da recuperare: ${weak.map(r=>r.m).join(", ")}`,s:`La media è sotto il 6. Prova a ripassare gli argomenti di base e fai qualche esercizio in più prima della prossima verifica${weak.length>1?" di queste materie":""}.`});
  const down=rows.filter(r=>r.tr==="down"&&r.avg<8);
  if(down.length)cards.push({t:"warn",h:`${down.map(r=>r.m).join(", ")}: media in calo`,s:`Gli ultimi voti sono più bassi dei precedenti. Vale la pena dedicarci un ripasso extra questa settimana.`});
  const up=rows.filter(r=>r.tr==="up");
  if(up.length)cards.push({t:"good",h:`${up.map(r=>r.m).join(", ")}: in miglioramento`,s:`Il trend è positivo, continua così.`});
  const best=rows.slice().sort((a,b)=>b.avg-a.avg)[0];
  if(best&&best.avg>=8)cards.push({t:"good",h:`Punto di forza: ${best.m}`,s:`Media ${best.avg.toFixed(2).replace(".",",")}. Qui puoi permetterti di andare un po' più spedito.`});
  const soon=upcoming().filter(e=>isTest(e.k)&&rel(e.d)!=="")
    .filter(e=>{const d=Math.round((new Date(e.d+"T12:00")-new Date(todayIso+"T12:00"))/864e5);return d>=0&&d<=6});
  if(soon.length){const bym={};soon.forEach(e=>bym[e.m]=(bym[e.m]||0)+1);
    cards.push({t:"info",h:`In arrivo questa settimana`,s:Object.keys(bym).map(m=>`${m} (${rel(soon.find(e=>e.m===m).d)})`).join(" · ")});}
  if(!cards.length)cards.push({t:"good",h:"Tutto in ordine",s:"Nessuna materia sotto il 6 e nessun calo recente. Continua così."});
  box.innerHTML=cards.map(c=>`<div class="adv ${c.t}"><i></i><div><strong>${esc(c.h)}</strong><span>${esc(c.s)}</span></div></div>`).join("");
}

// --- profilo ---
function dispName(){return (ls("ssh-acctname")||"").trim()||(PROFILE.name||"").trim()}
function renderProfilo(){
  if($("secPw"))$("secPw").textContent=ls("ssh-acctpw")==="0"?"Imposta password":"Cambia password";
  const nm=dispName();
  $("editNameBtn").hidden=!!(ls("ssh-acctname")||"").trim();
  const disp=nm||"Studente";
  $("pavTxt").textContent=disp[0].toUpperCase();paintAvatar($("pav"),$("pavTxt"));
  $("pnm").textContent=disp;
  $("psb").textContent=`${PROFILE.classe||""}${PROFILE.classe&&PROFILE.scuola?" · ":""}${PROFILE.scuola||""}`;
  {const W=termWindows(),f=d=>{const x=new Date(d+"T12:00");return x.getDate()+" "+MESI[x.getMonth()]};
   $("termInfo").innerHTML=`<div><span>Trimestre</span><b>${f(W.T.start)} – ${f(W.T.end)}</b></div><div><span>Pentamestre</span><b>${f(W.P.start)} – ${f(W.P.end)}</b></div><p class="note">Date uguali per tutta la scuola: ogni voto fino al 31 dicembre conta nel trimestre.</p>`}
  $("acctName").textContent=ls("ssh-acctname")||"—";
  $("acctMail").textContent=ls("ssh-acctemail")||"";
  $("acctCv").textContent=ls("ssh-cvuname")?`Utente ClasseViva: ${ls("ssh-cvuname")}`:"";
  {const c=consentOf(),set=!!ls("ssh-consent");$("ckStatus").textContent=!set?"Non hai ancora scelto: per ora nessun cookie statistico.":`Google Analytics: ${c.ga?"consentito":"rifiutato"} · Uso delle sezioni: ${c.pv?"consentito":"rifiutato"}.${+ls("ssh-consent-at")?` Scelta del ${new Date(+ls("ssh-consent-at")).toLocaleDateString("it-IT",{day:"numeric",month:"long",year:"numeric"})}, vale 12 mesi.`:""}`}
  const accinfo=[];
  if(!isParent())accinfo.push(GC.updated||tok()?"Classroom collegato":"Classroom non collegato");
  accinfo.push(CV.updated?`ClasseViva aggiornato alle ${new Date(CV.updated).getHours()}.${String(new Date(CV.updated).getMinutes()).padStart(2,"0")}`:"ClasseViva non ancora sincronizzato");
  $("accinfo").textContent=accinfo.join(" · ");connPaint();
  if(window.FAM_READY){famRender();famLoad(false)}
  renderNotif();
}
function renderNotes(){
  const box=$("note");if(!box)return;
  const synced=upcoming().filter(e=>e.k==="compito");
  const subs=[...new Set(HW.map(n=>n.m).filter(Boolean).concat(synced.map(e=>e.m)))];
  const CF=fsGet("comp");fsPaint("comp");
  const okS=m=>!CF.subj.length||CF.subj.includes(m||"Senza materia");
  const hwList=CF.src.length&&!CF.src.includes("me")?[]:HW.filter(n=>okS(n.m)&&(CF.stato==="any"||(CF.stato==="done")===!!n.done));
  const syncList=(CF.src.length&&!CF.src.includes("sync"))||CF.stato==="done"?[]:synced.filter(e=>okS(e.m));
  if(!hwList.length&&!syncList.length){box.innerHTML=fsCount("comp")&&(HW.length||synced.length)?emptyState("filter","Nessun compito con questi filtri","",{sm:1,reset:"comp"}):emptyState("check","Tutto in pari","Nessun compito da fare. Quelli di Classroom e ClasseViva arrivano da soli; quelli dati a voce aggiungili qui sopra.",{sm:1});return}
  const due=(a,b)=>(a.d||"9999").localeCompare(b.d||"9999");
  const manual=[...hwList].sort((a,b)=>(a.done===b.done?0:a.done?1:-1)||(CF.sort==="due"?due(a,b):b.id.localeCompare(a.id)))
    .map(n=>`<div class="nt${n.done?" done":""}" style="--sc:${n.m&&C[n.m]?C[n.m]:"var(--mute)"};border-left:4px solid ${n.m&&C[n.m]?C[n.m]:"var(--line)"}"><button class="x" type="button" data-delnote="${esc(n.id)}" aria-label="Elimina">×</button><time>${n.d?fmt(n.d):"senza data"}${n.m?" · "+esc(n.m):""}</time><label style="display:flex;gap:10px;align-items:flex-start;margin-top:2px;cursor:pointer"><input type="checkbox" data-donehw="${esc(n.id)}" ${n.done?"checked":""} style="min-height:auto;width:20px;height:20px;margin-top:2px;flex-shrink:0"><p style="margin:0">${esc(n.b)}</p></label></div>`).join("");
  const sync=syncList.map(e=>`<div class="nt" style="--sc:${C[e.m]||"var(--mute)"};border-left:4px solid ${C[e.m]||"var(--line)"}"><time>${fmt(e.d)}${e.m?" · "+esc(e.m):""} · ${e.src==="gc"?"Classroom":e.src==="cv"?"ClasseViva":e.src==="kid"?(e.via==="gc"?"Classroom":"aggiunto dallo studente"):"dal telefono"}</time><p>${esc(e.n||"Compito")}</p></div>`).join("");
  box.innerHTML=manual+sync;
}
function toICS(events){
  const esc2=s=>String(s||"").replace(/([,;])/g,"\\$1").replace(/\n/g,"\\n");
  const stamp=new Date().toISOString().replace(/[-:]/g,"").split(".")[0]+"Z";
  const lines=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//XXV Hub//IT","CALSCALE:GREGORIAN"];
  events.forEach(e=>{
    const d=e.d.replace(/-/g,"");
    const nd=new Date((e.end||e.d)+"T12:00");nd.setDate(nd.getDate()+1);
    const dEnd=iso(nd).replace(/-/g,"");
    const title=e.title||`${KN[e.k]||""}${e.m}`.trim();
    lines.push("BEGIN:VEVENT",`UID:${e.id||Date.now()+Math.random()}@xxvhub`,`DTSTAMP:${stamp}`,`DTSTART;VALUE=DATE:${d}`,`DTEND;VALUE=DATE:${dEnd}`,`SUMMARY:${esc2(title)}`);
    if(e.n)lines.push(`DESCRIPTION:${esc2(e.n)}`);
    lines.push("END:VEVENT");
  });
  lines.push("END:VCALENDAR");
  return lines.join("\r\n");
}
function exportICS(withHol){
  const events=ALL().filter(e=>e.k!=="avviso");
  if(withHol===true)SCHOOL_CAL.off.forEach(([a,b,n])=>{if(new Date(a+"T12:00").getDay()!==0||a!==b)events.push({id:"hol-"+a,d:a,end:b,title:`Niente scuola: ${n}`})});
  if(!events.length){hubSay("Nessun evento in agenda da esportare.");return}
  const blob=new Blob([toICS(events)],{type:"text/calendar;charset=utf-8"});
  const url=URL.createObjectURL(blob);
  const a=document.createElement("a");a.href=url;a.download="xxv-hub-agenda.ics";document.body.appendChild(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(url),2000);
}

// --- notifiche ---
// Le manda il server (workers/bridge, "Notifiche push"), quindi arrivano anche con l'app chiusa: voti e circolari appena
// ClasseViva si aggiorna, il promemoria di domani all'ora scelta. Solo dove le push non sono disponibili restano i
// promemoria locali, ad app aperta. ssh-push: "1" attive su questo dispositivo, "0" no.
const NPREF_LIST=[["test","Verifiche e interrogazioni","il giorno prima"],["hw","Compiti","il giorno prima della consegna"],["grade","Nuovi voti","appena arrivano da ClasseViva"],["notice","Nuove circolari","appena pubblicate"],["hol","Vacanze e festività","il giorno prima"],["tk","Risposte ai ticket","quando l'assistenza ti scrive"],["full","Mostra il voto","si legge anche a schermo bloccato"]];
function nPrefs(){let o={};try{o=JSON.parse(ls("ssh-nprefs")||"{}")||{}}catch(e){}return{test:true,hw:false,grade:true,notice:false,hol:true,tk:true,full:false,...o}}
const PUSH_CAN="serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const N_OK=()=>"Notification" in window&&Notification.permission==="granted";
// chi le aveva già accese con il vecchio sistema resta acceso; su un accesso nuovo si riparte da spente
if(ls("ssh-push")==null&&CV_USER_ID)ls("ssh-push",N_OK()&&ls("ssh-seengr")?"1":"0");
const nOn=()=>N_OK()&&ls("ssh-push")==="1";
let pushLive=ls("ssh-pushok")==="1",pushBusy=false; // pushLive: il server ha confermato questo dispositivo
const pushCall=b=>fetch(CV_ACCT.replace(/\/account$/,"/push"),{method:"POST",headers:{"content-type":"application/json","x-hub-key":HK()},body:JSON.stringify(b)});
const pushDev=()=>{const u=navigator.userAgent;return /iPhone/.test(u)?"iPhone":/iPad/.test(u)||(/Macintosh/.test(u)&&navigator.maxTouchPoints>1)?"iPad":/Android/.test(u)?"Android":"Computer"};
const pushKeyU8=k=>{k=k.replace(/-/g,"+").replace(/_/g,"/");k+="===".slice((k.length+3)%4);return Uint8Array.from(atob(k),c=>c.charCodeAt(0))};
// iscrive (o aggiorna) questo dispositivo sul server; silenzioso, si riprova a ogni apertura
async function pushSync(at){
  if(!PUSH_CAN||!nOn()||!CV_USER_ID||!String(HK()).startsWith("s1."))return false;
  try{
    const reg=await navigator.serviceWorker.ready;let sub=await reg.pushManager.getSubscription();
    if(!sub){const k=await fetch(CV_ACCT.replace(/\/account$/,"/push"),{headers:{"x-hub-key":HK()},cache:"no-store"});if(!k.ok)throw 0;
      sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:pushKeyU8((await k.json()).key)})}
    const off=SCHOOL_CAL.off.filter(([a,b])=>b>=todayIso&&(a!==b||new Date(a+"T12:00").getDay()!==0)).map(([a,,n])=>[a,"",n]);
    const r=await pushCall({sub:sub.toJSON(),prefs:nPrefs(),off,dev:pushDev(),...(at?{at}:{})});if(!r.ok)throw 0;
    const j=await r.json();if(j.at)ls("ssh-pushat",String(j.at));pushLive=true;
  }catch(e){pushLive=false}
  ls("ssh-pushok",pushLive?"1":null);renderNotif();return pushLive}
window.pushSync=pushSync;
async function pushOff(){try{const reg=await navigator.serviceWorker.getRegistration("/"),sub=reg&&await reg.pushManager.getSubscription();
  if(sub){await pushCall({sub:sub.toJSON(),act:"del"}).catch(()=>{});await sub.unsubscribe()}}catch(e){}pushLive=false;ls("ssh-pushok",null)}
function renderNotif(){
  const ns=$("notifStatus"),b=$("notifOn");if(!ns||!b)return;renderNPrefs();
  const no="Notification" in window,den=no&&Notification.permission==="denied",on=nOn(),ios=pushDev()==="iPhone"||pushDev()==="iPad";
  b.hidden=!no;b.disabled=den||pushBusy;b.classList.toggle("go",!on&&!den);b.classList.toggle("ghost",on||den);
  b.textContent=den?"Notifiche bloccate":pushBusy?"Un attimo…":on?"Disattiva su questo dispositivo":"Attiva notifiche";
  ns.textContent=!no?(ios?"Su iPhone e iPad aggiungi prima XXV Hub alla schermata Home e aprila da lì.":"Questo browser non supporta le notifiche."):den?"Le hai rifiutate: qui sotto trovi come riattivarle.":on?(pushLive?"Attive su questo dispositivo: arrivano anche con l'app chiusa.":PUSH_CAN?"Attive, ma non riesco a collegarmi al server: finché non torna la connessione arrivano solo ad app aperta.":"Attive, ma questo browser le mostra solo ad app aperta."):"Voti, circolari e il promemoria di domani, anche con l'app chiusa.";
  $("notifMore").hidden=!(on&&pushLive);const at=ls("ssh-pushat")||"17";if($("notifAt").value!==at)$("notifAt").value=at}
function renderNPrefs(){
  const el=$("nPrefs");if(!el)return;const P=nPrefs(),on=nOn();
  el.classList.toggle("off",!on);
  const h=NPREF_LIST.map(([k,t,d])=>`<label><span>${t}<small>${d}</small></span><input type="checkbox" data-np="${k}"${P[k]?" checked":""}${on?"":" disabled"} aria-label="${t}"></label>`).join("");
  if(el._h!==h){el._h=h;el.innerHTML=h}
}
// Promemoria locali: solo se le push non ci sono.
function notify(id,title,body){
  if(NOTIFIED.has(id))return;NOTIFIED.add(id);ls("ssh-notified",JSON.stringify([...NOTIFIED].slice(-400)));
  const o={body:body||"",icon:"/icon-192.png",tag:id};
  if("serviceWorker" in navigator)navigator.serviceWorker.getRegistration("/").then(r=>r?r.showNotification(title,o):new Notification(title,o)).catch(()=>{});else try{new Notification(title,o)}catch(err){}
}
function checkReminders(){
  if(!nOn()||pushLive||pushBusy)return;
  const P=nPrefs(),days=d=>Math.round((new Date(d+"T12:00")-new Date(todayIso+"T12:00"))/864e5),recent=d=>!d||days(String(d).slice(0,10))>=-3;
  upcoming().forEach(e=>{
    if(days(e.d)!==1)return;
    if(isTest(e.k)&&P.test)notify(e.id,`Domani: ${(KN[e.k]||"").toLowerCase()}${e.m}`,e.n);
    else if(e.k==="compito"&&P.hw)notify(e.id,`Domani si consegna: compito di ${e.m}`,e.n);
  });
  if(P.hol)SCHOOL_CAL.off.forEach(([a,b,n])=>{const k=days(a);if(k===1&&new Date(a+"T12:00").getDay()!==0)notify("hol:"+a,`Domani niente scuola: ${n}`,holRange(a,b))});
  // Voti e circolari nuovi: al primo controllo si segnano come già visti; quelli vecchi non si notificano.
  const seen=k=>{let o=null;try{o=JSON.parse(ls(k)||"null")}catch(e){}return o};
  const G=(CV.grades||[]).filter(g=>g.v!=null),gk=g=>"g:"+(g.id||[g.m,g.d,g.show||g.v].join("|"));
  const sg=seen("ssh-seengr");
  if(!sg)ls("ssh-seengr",JSON.stringify(G.map(gk)));
  else{const S=new Set(sg),fresh=G.filter(g=>!S.has(gk(g)));
    if(P.grade)fresh.filter(g=>recent(g.d)).slice(-5).forEach(g=>notify(gk(g),`Nuovo voto in ${g.m}`,P.full?[g.show||g.v,g.tipo].filter(Boolean).join(" · "):"Tocca per vederlo."));
    if(fresh.length)ls("ssh-seengr",JSON.stringify([...S,...fresh.map(gk)].slice(-600)))}
  const N=CV.notices||[],nk=c=>"c:"+(c.id||[c.d,c.t||c.title].join("|"));
  const sn=seen("ssh-seencirc");
  if(!sn)ls("ssh-seencirc",JSON.stringify(N.map(nk)));
  else{const S=new Set(sn),fresh=N.filter(c=>!S.has(nk(c)));
    if(P.notice)fresh.filter(c=>recent(c.d)).slice(-3).forEach(c=>notify(nk(c),"Nuova circolare",c.t||c.title||""));
    if(fresh.length)ls("ssh-seencirc",JSON.stringify([...S,...fresh.map(nk)].slice(-400)))}
}
// numerino sull'icona: si azzera quando l'app è davanti agli occhi
{const cl=()=>{if(!document.hidden&&navigator.clearAppBadge)navigator.clearAppBadge().catch(()=>{})};cl();document.addEventListener("visibilitychange",cl)}
if("serviceWorker" in navigator)navigator.serviceWorker.addEventListener("message",e=>{const d=e.data||{};if("push" in d)setTimeout(cvSync,400);if(typeof d.go==="string"&&d.go)location.hash=d.go});
// Guida per riattivare le notifiche rifiutate.
const NOTIF_HELP={
  ios:{s:["Apri l'app <b>Impostazioni</b> dell'iPhone.","Tocca <b>Notifiche</b>.","Scorri e tocca <b>XXV Hub</b>.","Attiva <b>Consenti notifiche</b>. Poi riapri XXV Hub."],
    n:"Su iPhone le notifiche funzionano solo con XXV Hub aggiunto alla Home (iOS 16.4 o successivo), non da Safari. Se XXV Hub non compare in Notifiche, togli l'app dalla Home, aggiungila di nuovo e premi «Attiva notifiche»."},
  android:{s:["Apri XXV Hub (o il sito in Chrome).","Tocca il <b>lucchetto</b> a sinistra dell'indirizzo, oppure tieni premuta l'icona dell'app e scegli <b>Informazioni app</b>.","Apri <b>Autorizzazioni</b> → <b>Notifiche</b>.","Scegli <b>Consenti</b> e riapri XXV Hub."],
    n:"In alternativa: Impostazioni del telefono → App → Chrome (o XXV Hub) → Notifiche → attiva. Su Samsung la voce è in Impostazioni → Notifiche → Notifiche app."},
  pc:{s:["Apri XXV Hub nel browser.","Clicca il <b>lucchetto</b> (o l'icona delle impostazioni del sito) a sinistra dell'indirizzo.","Alla voce <b>Notifiche</b> scegli <b>Consenti</b>.","Ricarica la pagina."],
    n:"Su Safari per Mac: Safari → Impostazioni → Siti web → Notifiche → xxvhub.pages.dev → Consenti."}};
function notifHelpRender(p){document.querySelectorAll("#notifSeg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p===p));const h=NOTIF_HELP[p];$("notifSteps").innerHTML=h.s.map(x=>`<li><span>${x}</span></li>`).join("");$("notifNote").textContent=h.n}

// --- assistente (Claude, via il ponte Cloudflare) ---

// Limiti della chat (li decide il ponte; qui servono solo per avvisare prima).
const AI_URL="https://smarthub-cv-bridge.edoardodimartinomusic.workers.dev/ai",AI_MAX=12,AI_WORDS=120,AI_WIN_H=5;
const aiTime=t=>new Date(t).toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"});
const aiWords=t=>(t.trim().match(/\S+/g)||[]).length;
function aiQuota(){const d={left:AI_MAX,reset:0,max:AI_MAX,words:AI_WORDS,hours:AI_WIN_H,unl:false,off:false};try{const q=JSON.parse(ls("ssh-aiq")||"null");if(!q)return d;const o={...d,...q};if(!o.unl&&!(o.reset>Date.now()))o.left=o.max;return o}catch(e){return d}}
function aiSave(j){if(j&&("left" in j||"unl" in j))ls("ssh-aiq",JSON.stringify({left:j.left,reset:j.reset,max:j.max,words:j.words,hours:j.hours,unl:!!j.unl,off:!!j.off,adm:!!j.adm}))}
function renderAiq(){
  const el=$("aiq"),inp=$("c_in");if(!el||!inp)return;
  const w=aiWords(inp.value),q=aiQuota(),btn=document.querySelector("#cf .sendbtn");
  let h,warn=false,block=false;
  if(q.off){h="L'assistente non è attivo per il tuo account";warn=block=true}
  else if(w>q.words){h=`<b>${w}/${q.words}</b> parole · accorcia il messaggio`;warn=block=true}
  else if(!q.unl&&q.left<=0){h=`Messaggi finiti · di nuovo disponibili alle <b>${aiTime(q.reset)}</b>`;warn=block=true}
  else if(!q.unl&&w>q.words*.75)h=`<b>${w}/${q.words}</b> parole`;
  else if(q.unl)h="Arco è un'AI e può sbagliare · messaggi illimitati";
  else h="Arco è un'AI e può sbagliare · "+(q.reset&&q.left<q.max?`<b>${q.left}</b> messagg${q.left===1?"io":"i"} fino alle ${aiTime(q.reset)}`:`<b>${q.max}</b> messaggi ogni ${q.hours} ore`);
  $("cf").classList.toggle("has",!!inp.value.trim()&&!block);
  if(el.innerHTML!==h)el.innerHTML=h;el.classList.toggle("warn",warn);if(btn)btn.disabled=block;
}
function syncAiq(){if(!CV_USER_ID)return;fetch(AI_URL+"/quota",{headers:{"x-hub-key":HK()},cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{if(j){aiSave(j);renderAiq();if("chat" in j&&window.applyChatOn)applyChatOn(!!j.chat)}}).catch(()=>{})}
// Domande di esempio: cambiano ogni volta, mescolando idee generali e i dati veri dello studente.
let suggCache=null;
function chatSuggest(){
  if(suggCache)return suggCache;
  const G=(GC.grades||[]).concat(CV.grades||[]).filter(g=>g.v!=null),by={};G.forEach(g=>(by[g.m]=by[g.m]||[]).push(g));
  const rows=Object.entries(by).map(([m,a])=>[m,avg(a)]).sort((a,b)=>a[1]-b[1]);
  const pick=a=>a[Math.floor(Math.random()*a.length)],subj=rows.length?pick(rows)[0]:null;
  const test=upcoming().find(e=>isTest(e.k)),dl=e=>{const d=new Date(e.d+"T12:00");return ["domenica","lunedì","martedì","mercoledì","giovedì","venerdì","sabato"][d.getDay()]};
  const data=[];
  if(rows.length){data.push(`Come posso migliorare in ${rows[0][0]}?`,`Cosa sto facendo bene in ${rows[rows.length-1][0]}?`,`Quanto devo prendere per arrivare a 7 in ${rows[0][0]}?`,"Come vado in generale questo periodo?","Qual è la materia su cui concentrarmi adesso?");}
  if(subj)data.push(`Fammi 3 domande di ripasso di ${subj}`,`Spiegami un argomento di ${subj} in modo semplice`);
  if(test)data.push(`Aiutami a prepararmi per la verifica di ${test.m} di ${dl(test)}`);
  const gen=["Fammi un piano di studio per questa settimana","Cosa ho in agenda nei prossimi giorni?","Dammi un metodo per studiare meglio","Come organizzo i compiti di domani?","Un consiglio per l'ansia da verifica","Come preparo un'interrogazione in poco tempo?","Fammi uno schema per ripassare veloce","Come mi organizzo con lo studio dopo la scuola?"];
  const pool=[...new Set(data)].sort(()=>Math.random()-.5).slice(0,2).concat([...gen].sort(()=>Math.random()-.5));
  return suggCache=[...new Set(pool)].slice(0,4);
}
// Arco, l'assistente: un arco che cammina, disegnato e animato da js/arco.js. Lo studente ne sceglie l'aspetto
// (ssh-arco, salvato anche nei dati dell'account): colore, scarpe, trama e accessorio. Nelle feste indossa quello della festa.
const AI_ORB=(cls="")=>`<span class="aimas ${cls}" data-arco aria-hidden="true"></span>`;
const BOT_AV=AI_ORB("ar-sm");
var chatSeen={id:null,n:0,pend:false};
let arcoBig=null,arcoFly=null;
Arco.ambiente(()=>{const h=document.documentElement;return h.classList.contains("festa")?h.dataset.festa||"":""},()=>theme==="dark"||(theme!=="light"&&matchMedia("(prefers-color-scheme:dark)").matches));
{let o=null;try{o=JSON.parse(ls("ssh-arco")||"null")}catch(e){}Arco.setLook(o)}
// segue il puntatore o il dito, legge quello che scrivi e, se lo tocchi, fa una capriola
function arcoLook(x,y){if(!arcoBig)return;if(x==null)return;const r=arcoBig.el.getBoundingClientRect(),c=v=>Math.max(-1,Math.min(1,v));arcoBig.look(c((x-r.left-r.width/2)/260),c((y-r.top-r.height*.42)/260))}
{let q=0;$("v-chat").addEventListener("pointermove",e=>{if(q||!arcoBig)return;q=requestAnimationFrame(()=>{q=0;arcoLook(e.clientX,e.clientY)})});
 const L=$("chatlog");L.addEventListener("click",e=>{if(arcoBig&&e.target.closest(".ar-lg"))arcoBig.tap()});
 // tenendolo premuto si apre la personalizzazione; il clic che segue al rilascio non conta
 let ht=0,hx=0,hy=0,he=null,held=false;const via=()=>{clearTimeout(ht);ht=0;if(he)he.classList.remove("hold");he=null};
 L.addEventListener("pointerdown",e=>{held=false;const a=e.target.closest(".ar-lg");if(!a||e.button)return;via();he=a;hx=e.clientX;hy=e.clientY;a.classList.add("hold");ht=setTimeout(()=>{held=true;via();try{navigator.vibrate&&navigator.vibrate(12)}catch(x){}arcoDlg()},480)});
 addEventListener("pointermove",e=>{if(he&&Math.hypot(e.clientX-hx,e.clientY-hy)>12)via()},{passive:true});
 for(const t of["pointerup","pointercancel"])addEventListener(t,()=>{via();if(held)setTimeout(()=>held=false,350)});
 addEventListener("click",e=>{if(held){held=false;e.stopPropagation();e.preventDefault()}},true);
 L.addEventListener("contextmenu",e=>{if(e.target.closest(".ar-lg"))e.preventDefault()});
 const ty=()=>arcoBig&&arcoBig.typing(document.activeElement===$("c_in"));for(const t of["focus","blur"])$("c_in").addEventListener(t,()=>setTimeout(ty,0));
 $("c_in").addEventListener("input",()=>{if(arcoBig)arcoBig.typing(true)})}
// Formattazione leggera delle risposte di Arco (stile Markdown): **grassetto**, *corsivo*,
// `codice`, titoletti con #, elenchi puntati e numerati. Il testo viene prima "ripulito"
// (niente HTML dall'esterno), poi si applicano solo questi stili.
function mdLite(t){
  const inl=x=>x.replace(/\*\*(?=\S)([\s\S]*?\S)\*\*/g,"<b>$1</b>").replace(/__(?=\S)([^_]*?\S)__/g,"<b>$1</b>")
    .replace(/(^|[^*\w])\*(?=\S)([^*\n]*?\S)\*(?!\w)/g,"$1<i>$2</i>").replace(/`([^`\n]+)`/g,"<code>$1</code>");
  const out=[];let list=null,par=[];
  const flush=()=>{if(par.length){out.push(`<p>${par.join("<br>")}</p>`);par=[]}
    if(list){out.push(`<${list.t} class="mdl"${list.t==="ol"&&list.s>1?` start="${list.s}"`:""}>${list.items.map(x=>`<li>${x}</li>`).join("")}</${list.t}>`);list=null}};
  let gap=false;
  for(const raw of esc(String(t||"")).split("\n")){
    const ul=raw.match(/^\s*[-*•]\s+(.*)$/),ol=raw.match(/^\s*(\d+)[.)]\s+(.*)$/),h=raw.match(/^\s*#{1,4}\s+(.*)$/);
    if(!raw.trim()){if(par.length)flush();gap=true;continue} // riga vuota: chiude il paragrafo, non l'elenco
    if(ul||ol){const tp=ul?"ul":"ol";if(!list||list.t!==tp){flush();list={t:tp,s:ol?+ol[1]:1,items:[]}}list.items.push(inl(ul?ul[1]:ol[2]));gap=false;continue}
    if(list&&!gap&&/^\s{2,}/.test(raw)){list.items[list.items.length-1]+="<br>"+inl(raw.trim());continue} // continua il punto
    if(list||h)flush();gap=false;
    if(h)out.push(`<b class="mdh">${inl(h[1])}</b>`);else par.push(inl(raw.trim()))}
  flush();
  return out.join("")}
const mdPlain=t=>String(t||"").replace(/\*\*|__|`/g,"").replace(/^\s*#{1,4}\s+/gm,"").replace(/^(\s*)[*•]\s+/gm,"$1- ");
const SGI={
  voti:'<path d="M5 20v-6M12 20V5M19 20v-9"/>',
  agenda:'<rect x="4" y="5.5" width="16" height="14.5" rx="3.5"/><path d="M4 10.5h16M8.5 3.5v3.5M15.5 3.5v3.5"/>',
  studio:'<path d="M12 7.5c-1.8-1.6-4.3-2-8-2v12.5c3.7 0 6.2.4 8 2 1.8-1.6 4.3-2 8-2V5.5c-3.7 0-6.2.4-8 2ZM12 7.5V20"/>',
  idea:'<path d="M9 17.5h6M10 20.5h4M8.7 14.6A6 6 0 1 1 15.3 14.6c-.6.5-.9 1-.9 1.7v1.2H9.6v-1.2c0-.7-.3-1.2-.9-1.7Z"/>'};
const sgKind=q=>/media|vado|prendere|bene in|migliorare|concentrarmi|vot/i.test(q)?"voti":/agenda|piano|compiti|settimana|dopo la scuola/i.test(q)?"agenda":/ripasso|spiegami|verifica di|interrogazione|schema|domande/i.test(q)?"studio":"idea";
const svgI=(d,w)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
function chatSub(){const el=$("chatSub");if(!el)return;const c=curChat(),t=!CHAT.length?"Il tuo assistente di studio":c&&c.title&&c.title!=="Nuova chat"?c.title:"Conversazione";
  if(el.textContent!==t){el.textContent=t;el.classList.remove("subsw");void el.offsetWidth;el.classList.add("subsw")}}
function chatBusy(){const p=!!(CHAT[CHAT.length-1]||{}).pending;$("cf").classList.toggle("busy",p);return p}
// le parole della risposta appena arrivata compaiono una dopo l'altra (solo aspetto: il testo è già tutto lì)
function wordsIn(el){let i=0;const W=document.createTreeWalker(el,NodeFilter.SHOW_TEXT),T=[];while(W.nextNode())T.push(W.currentNode);
  for(const n of T){if(i>150)break;const li=n.parentElement.closest("li");if(li&&!li.classList.contains("w")){li.classList.add("w");li.style.setProperty("--i",i)}const f=document.createDocumentFragment();
    n.data.split(/(\s+)/).forEach(x=>{if(!x)return;if(!x.trim()||i>150){f.append(x);return}const k=document.createElement("span");k.className="w";k.style.setProperty("--i",i++);k.textContent=x;f.append(k)});n.replaceWith(f)}}
function renderChat(){
  renderChatHistList();renderAiq();chatSub();chatBusy();
  const box=$("chatlog");if(!box)return;
  if(!CHAT.length){
    const nm=(dispName()||"").split(" ")[0],h=new Date().getHours(),hi=h<5?"Ancora in piedi":h<13?"Buongiorno":h<18?"Buon pomeriggio":"Buonasera";
    box.innerHTML=`<div class="chatEmpty${document.documentElement.classList.contains("anim")?" in":""}"><div class="ceH"><div class="arBox">${AI_ORB("ar-lg")}</div><h2>${hi}${nm&&nm!=="Studente"?", "+esc(nm):""}${h<5?"?":""}</h2><p>Conosco il tuo orario, i voti, l'agenda e il calendario. Da dove partiamo?</p></div><div class="sugg">${chatSuggest().map(q=>`<button type="button" data-q="${esc(q)}"><i>${svgI(SGI[sgKind(q)])}</i><span>${esc(q)}</span>${svgI('<path d="M7 17 17 7M8.5 7H17v8.5"/>',2.2)}</button>`).join("")}</div></div>`;
    box.classList.add("isempty");chatSeen={id:activeChatId,n:0,pend:false};requestAnimationFrame(()=>sizeChatArea());chatEdge();
    arcoBig=null;arcoShow();
    // l'entrata si vede una volta sola: senza togliere «in» ripartirebbe a ogni tocco
    {const e=box.firstElementChild;setTimeout(()=>e.classList.remove("in"),950)}
    return;
  }
  // animati solo i messaggi appena aggiunti (e la risposta che prende il posto dell'attesa)
  const same=chatSeen.id===activeChatId,fr=(m,i)=>same&&(i>=chatSeen.n||(i===chatSeen.n-1&&chatSeen.pend&&!m.pending))?" fresh":"";
  const anyNew=same&&CHAT.length>chatSeen.n,landed=same&&chatSeen.pend&&!(CHAT[CHAT.length-1]||{}).pending;
  const last=CHAT.length-1;
  // dalla schermata iniziale Arco corre fino al posto della risposta
  const from=arcoBig&&arcoBig.el.isConnected&&arcoBig.el.offsetParent?arcoBig.el.getBoundingClientRect():null;arcoBig=null;
  box.innerHTML=CHAT.map((m,i)=>m.role==="user"
    ?`<div class="msg user${fr(m,i)}">${esc(m.text).replace(/\n/g,"<br>")}</div>`
    :m.pending?`<div class="msg bot wait${fr(m,i)}"><div class="mhd">${BOT_AV}<span role="status">Ci penso…</span></div></div>`
    :`<div class="msg bot${m.err?" mfail":""}${landed&&i===last?" fresh":fr(m,i)}"><div class="mhd">${BOT_AV}<span>Arco</span></div><div class="bubble">${mdLite(m.text)}</div><div class="mact">${m.err?(m.retry&&i===last?`<button type="button" data-retry>${svgI('<path d="M20.5 12a8.5 8.5 0 1 1-2.5-6l2.5 2.5"/><path d="M20.5 3.5v5h-5"/>')}Riprova</button>`:""):`<button type="button" data-copy="${i}" aria-label="Copia la risposta">${svgI('<rect x="8.5" y="8.5" width="11.5" height="11.5" rx="3"/><path d="M15.5 8.5V7a3 3 0 0 0-3-3H7a3 3 0 0 0-3 3v5.5a3 3 0 0 0 3 3h1.5"/>')}</button>`}</div></div>`
  ).join("");
  chatSeen={id:activeChatId,n:CHAT.length,pend:!!(CHAT[last]||{}).pending};
  box.classList.remove("isempty");$("v-chat").classList.remove("tight");
  const lm=box.lastElementChild;let top=box.scrollHeight;
  if(landed&&lm){const u=lm.previousElementSibling;if(u)top=Math.min(top,u.offsetTop-box.offsetTop-16); // risposta lunga: si parte dall'inizio, non dalla fine
    if(!reduced()&&!CHAT[last].err){wordsIn(lm.querySelector(".bubble"));arcoLand(lm.querySelector(".aimas"))}}
  box.scrollTo({top,behavior:(anyNew||landed)&&!reduced()?"smooth":"auto"});chatEdge();
  const run=(CHAT[last]||{}).pending||(landed&&!reduced()&&!CHAT[last].err);box.querySelectorAll(".ar-sm").forEach((e,i,a)=>{if(!run||i<a.length-1)Arco.still(e)});
  if((CHAT[last]||{}).pending)arcoWait(lm.querySelector(".aimas"),from);
}
// quello grande parte solo quando la Chat è davvero a schermo
function arcoShow(){Arco.wakeAll();const el=document.querySelector("#v-chat.on .chatEmpty .aimas");if(el&&el.offsetParent&&!(arcoBig&&arcoBig.el===el))arcoBig=Arco.attach(el,"big",{start:reduced()?"":"saluta"});document.querySelectorAll("#v-chat.on .ar-sm:not(.ar-fly)").forEach(e=>{if(!e._arco)Arco.still(e)})}
// mentre pensa è intero e in piedi accanto a «Ci penso…»; dalla schermata iniziale ci arriva di corsa
function arcoWait(el,from){if(!el)return;el.classList.add("ar-fly");arcoFly=Arco.attach(el,"fly",{start:"pensa"});arcoFly.rig.base="pensa";
  if(!from||reduced())return;const to=el.querySelector("canvas").getBoundingClientRect();if(!to.width)return;
  const dx=from.left+from.width/2-to.left-to.width/2,dy=from.bottom-to.bottom,k=from.height/to.height,c=el.querySelector("canvas");
  arcoFly.rig.dir=dx>0?-1:1;arcoFly.set("corre");arcoFly.hi=k;const a=c.animate([{transform:`translate(${dx}px,${dy}px) scale(${k})`},{transform:"none"}],{duration:900,easing:"cubic-bezier(.45,.05,.35,1)"});a.onfinish=()=>{arcoFly.hi=1;if(arcoFly.rig.st==="corre")arcoFly.set("pensa")}}
// la risposta è arrivata: un salto di gioia, poi torna nel suo bollino
function arcoLand(el){if(!el)return;el.classList.add("ar-fly");const g=Arco.attach(el,"fly",{start:"esulta"});setTimeout(()=>{g.stop();if(!el.isConnected)return;el.classList.remove("ar-fly");el.classList.add("ar-in");Arco.still(el)},2050)}
// ---------- personalizzazione ----------
const ARN={f:{pilastri:"Pilastri",portico:"Portico",tratto:"Tratto"},c:{verde:"Verde",blu:"Blu",azzurro:"Azzurro",giallo:"Giallo",corallo:"Corallo",mattone:"Mattone",rosa:"Rosa",ghiaccio:"Ghiaccio",notte:"Notte"},s:{tinta:"Come Arco",bianche:"Pietra",nere:"Nero",rosse:"Rosso",gialle:"Giallo",blu:"Blu",verdi:"Verde"},t:{liscio:"Liscio",mattoni:"Mattoni",righe:"Righe",conci:"Conci"},a:{niente:"Niente",occhiali:"Occhiali",cuffie:"Cuffie",cappellino:"Cappellino",sciarpa:"Sciarpa",papillon:"Papillon"}};
let arcoPv=null;
function arcoOpt(){const L=Arco.look,sw=(k,M)=>`<div class="arSw" role="group" aria-label="${k==="c"?"Colore":"Base"}">${Object.keys(M).map(v=>`<button type="button" data-ar="${k}:${v}" style="--c:${M[v]||"var(--arc)"}"${M[v]?"":" class=\"uno\""} aria-label="${ARN[k][v]}" aria-pressed="${L[k]===v}"></button>`).join("")}</div>`,ch=(k,A)=>`<div class="arCh${A.length===4?" q":""}" role="group" aria-label="${k==="t"?"Trama":"Accessorio"}">${A.map(v=>`<button type="button" data-ar="${k}:${v}" aria-pressed="${L[k]===v}">${ARN[k][v]}</button>`).join("")}</div>`;
  $("arcoOpt").innerHTML=`<p class="lbl">Forma</p><div class="arFo" role="group" aria-label="Forma">${Arco.FORME.map(v=>`<button type="button" data-ar="f:${v}" aria-pressed="${L.f===v}"><i aria-hidden="true"></i><span>${ARN.f[v]}</span></button>`).join("")}</div><p class="lbl">Colore</p>${sw("c",Arco.COLORI)}<p class="lbl">Base</p>${sw("s",Arco.SCARPE)}<p class="lbl">Trama</p>${ch("t",Arco.TRAME)}<p class="lbl">Accessorio</p>${ch("a",Arco.ACCESSORI)}`}
// le tre miniature seguono colore, base e trama scelti
function arcoForme(){$("arcoOpt").style.setProperty("--arc",Arco.COLORI[Arco.look.c]);$("arcoOpt").querySelectorAll(".arFo i").forEach((e,i)=>Arco.figura(e,{f:Arco.FORME[i]}))}
function arcoSave(o){ls("ssh-arco",JSON.stringify(Arco.setLook(o)));udPush();const L=Arco.look;$("arcoOpt").querySelectorAll("[data-ar]").forEach(b=>{const[k,v]=b.dataset.ar.split(":");b.setAttribute("aria-pressed",L[k]===v)});arcoForme()}
function arcoDlg(){arcoOpt();const f=document.documentElement.classList.contains("festa");$("arcoNote").hidden=!f;try{$("arcoDlg").showModal()}catch(e){$("arcoDlg").setAttribute("open","")}requestAnimationFrame(()=>{arcoForme();arcoPv=Arco.attach($("arcoPv"),"prova",{start:"saluta",draw:{festa:""}})})}
$("arcoOpt").addEventListener("click",e=>{const b=e.target.closest("[data-ar]");if(!b)return;const[k,v]=b.dataset.ar.split(":");arcoSave({...Arco.look,[k]:v});if(arcoPv)arcoPv.set(k==="s"?"balla":k==="a"?"sbircia":"esulta")});
$("arcoCaso").addEventListener("click",()=>{const p=a=>a[Math.floor(Math.random()*a.length)];arcoSave({f:Arco.look.f,c:p(Object.keys(Arco.COLORI)),s:p(Object.keys(Arco.SCARPE)),t:p(Arco.TRAME),a:p(Arco.ACCESSORI)});if(arcoPv)arcoPv.set("capriola")});
$("arcoPv").addEventListener("click",()=>arcoPv&&arcoPv.tap());
$("arcoFine").addEventListener("click",()=>$("arcoDlg").close());$("arcoDlg").addEventListener("close",()=>{if(arcoPv){arcoPv.stop();arcoPv=null}});
$("arcoBtn").addEventListener("click",arcoDlg);
// il ritratto nella riga di Profilo si disegna quando la pagina si apre
if(window.ResizeObserver)new ResizeObserver(()=>{if($("arcoMini").clientWidth)Arco.still($("arcoMini"))}).observe($("arcoMini"));
const arcoVisOn=()=>ls("ssh-arcovis")!=="0",arcoVisP=()=>$("arcoVisSeg").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",(b.dataset.av==="1")===arcoVisOn()));
$("arcoVisSeg").addEventListener("click",e=>{const b=e.target.closest("[data-av]");if(!b)return;ls("ssh-arcovis",b.dataset.av);arcoVisP();udPush()});arcoVisP();
// ---------- ogni tanto fa capolino nei consigli ----------
// Appeso al bordo di sotto della scheda, dove non copre testo: legge, saluta e se ne va. Una volta all'apertura, poi non prima di 6 minuti.
let arcoVis=0,arcoOspite=null;
function arcoCapolino(){if(!arcoVisOn()||reduced()||isParent()||document.body.classList.contains("nochat")||arcoOspite||document.hidden||document.querySelector("dialog[open]")||document.getElementById("tour")||Date.now()-arcoVis<36e4)return;
  const sheet=!$("subjSheet").hidden,T=sheet?["#subjBody .adv.info"]:["#v-voti.on #consigli .adv:last-child","#v-voti.on #voti .avg"];
  const card=T.map(q=>document.querySelector(q)).find(e=>{if(!e||!e.offsetParent&&!sheet)return false;const r=e.getBoundingClientRect();return r.width>0&&r.bottom>90&&r.bottom<innerHeight-(sheet?84:150)});if(!card)return;
  const host=sheet?$("subjSheet"):document.body,r=card.getBoundingClientRect(),h=sheet?host.getBoundingClientRect():{left:0,top:0},b=document.createElement("button");
  b.type="button";b.className="arcoVis";b.setAttribute("aria-label","Chiedi ad Arco");b.innerHTML='<span></span>';b.style.left=(r.right-h.left+(sheet?host.scrollLeft:scrollX)-92)+"px";b.style.top=(r.bottom-h.top+(sheet?host.scrollTop:scrollY))+"px";
  host.append(b);arcoVis=Date.now();const g=Arco.attach(b.firstChild,"ospite",{start:"affaccia",draw:{peek:1,zoom:1.95}});g.rig.base="affaccia";arcoOspite=b;
  const via=()=>{if(!b.isConnected)return;b.classList.remove("on");setTimeout(()=>{g.stop();b.remove();arcoOspite=null},520)};requestAnimationFrame(()=>requestAnimationFrame(()=>b.classList.add("on")));
  const tm=setTimeout(via,5600);b.addEventListener("click",()=>{clearTimeout(tm);via();const c=document.querySelector('nav button[data-v="chat"]');if(c&&!c.hidden){if(sheet)$("subjSheet").hidden=true;c.click()}});
  const io=setInterval(()=>{if(!b.isConnected)return clearInterval(io);if(!card.isConnected||!b.offsetParent&&!sheet||(sheet&&$("subjSheet").hidden)||(!sheet&&!$("v-voti").classList.contains("on"))){clearInterval(io);clearTimeout(tm);g.stop();b.remove();arcoOspite=null}},250)}
setInterval(arcoCapolino,2200);
// freccia per tornare in fondo, quando si è scorso in su
function chatEdge(){const b=$("chatlog"),d=$("chatDown");if(!b||!d)return;d.classList.toggle("on",!b.classList.contains("isempty")&&b.scrollHeight-b.scrollTop-b.clientHeight>120)}
$("chatlog").addEventListener("scroll",chatEdge,{passive:true});
$("chatDown").addEventListener("click",()=>$("chatlog").scrollTo({top:$("chatlog").scrollHeight,behavior:reduced()?"auto":"smooth"}));
function chatHasHistory(){return CHATS.filter(c=>c.msgs.length||c.id===activeChatId).length>=2}
function renderChatHistList(){
  const b=$("chatHistList");if(b)b.innerHTML=chatSideHTML();
  const side=$("chatSideList");if(side)side.innerHTML=chatSideHTML();
  const has=chatHasHistory();
  $("v-chat").classList.toggle("hasHist",has);
  $("cHist").hidden=!has;$("v-chat").querySelector(".pillsep").hidden=!has;
  CHATS.forEach(c=>{if(!c.aiTitle&&c.msgs.some(m=>m.role==="bot"&&!m.pending&&m.text))aiChatTitle(c)});
}
function chatWhen(iso){
  const d=new Date(iso),now=new Date(),day=86400000;
  const t=d.toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"});
  const sd=new Date(d.getFullYear(),d.getMonth(),d.getDate()),sn=new Date(now.getFullYear(),now.getMonth(),now.getDate());
  const diff=Math.round((sn-sd)/day);
  return diff===0?"Oggi, "+t:diff===1?"Ieri, "+t:diff<7?["Domenica","Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato"][d.getDay()]:d.toLocaleDateString("it-IT",{day:"numeric",month:"short"});
}
const TRASH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/></svg>';
function chatSideHTML(){ // la stessa lista, divisa per data, nel pannello (computer) e nella finestra (telefono)
  const now=new Date(),d0=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()),grp=u=>{const k=Math.round((d0(now)-d0(new Date(u)))/864e5);return k<=0?"Oggi":k===1?"Ieri":k<7?"Questa settimana":k<30?"Ultimi 30 giorni":"Prima"};let g="";
  return [...CHATS].filter(c=>c.msgs.length||c.id===activeChatId).sort((a,b)=>b.updated.localeCompare(a.updated)).map(c=>{const k=grp(c.updated),hd=k!==g?`<div class="chgrp">${g=k}</div>`:"";
    return hd+`<div class="hrow${c.id===activeChatId?" on":""}" role="button" tabindex="0"${c.id===activeChatId?' aria-current="true"':""} data-open="${esc(c.id)}"><div class="htxt"><b>${esc(c.title&&c.title!=="Nuova chat"?c.title:(c.msgs.length?"Conversazione":"Nuova chat"))}</b><span>${chatWhen(c.updated)}</span></div>${c.msgs.length?`<button class="hdel" type="button" data-delchat="${esc(c.id)}" aria-label="Elimina questa chat">${TRASH}</button>`:""}</div>`}).join("");
}
// Titolo della chat generato dall'assistente in base al contenuto (una volta
// per chat, dopo la prima risposta); finché non arriva resta l'inizio della domanda.
const aiTitling=new Set();
function aiChatTitle(c){
  if(aiTitling.has(c.id)||c.aiTitle)return;
  const u=c.msgs.find(m=>m.role==="user"),b=c.msgs.find(m=>m.role==="bot"&&!m.pending&&m.text);
  if(!u||!b)return;
  aiTitling.add(c.id);
  const prompt=`Dai un titolo a questa conversazione tra uno studente e l'assistente scolastico. Massimo 5 parole, in italiano, senza virgolette, senza punto finale, niente emoji. Rispondi solo con il titolo.\n\nStudente: ${u.text.slice(0,400)}\nAssistente: ${b.text.slice(0,400)}`;
  AUX(prompt)
    .then(r=>r.json()).then(j=>{
      let t=String(j&&j.reply||"").split("\n")[0].replace(/^(titolo\s*:\s*)/i,"").replace(/^["'«“*\s]+|["'»”*.\s]+$/g,"").trim();
      if(!t||t.length>48)return;
      t=t.charAt(0).toUpperCase()+t.slice(1);
      const cc=CHATS.find(x=>x.id===c.id);if(!cc)return;
      cc.title=mdPlain(t);cc.aiTitle=true;
      ls("ssh-chats",JSON.stringify(CHATS.slice(0,25)));renderChatHistList();chatSub();
    }).catch(()=>{}).finally(()=>aiTitling.delete(c.id));
}
// Tutto quello che l'app sa, in forma compatta, per l'assistente (il server ne legge al massimo 4000 caratteri).
function chatContext(){
  const now=new Date(),fd=d=>{const x=new Date(d+"T12:00");return x.getDate()+" "+MESI[x.getMonth()]};
  const parts=[];
  parts.push(`Oggi è ${["domenica","lunedì","martedì","mercoledì","giovedì","venerdì","sabato"][now.getDay()]} ${fd(todayIso)} ${now.getFullYear()}, ore ${now.getHours()}:${String(now.getMinutes()).padStart(2,"0")}. Studente: ${dispName()||"—"}, classe ${ls("ssh-classe")||PROFILE.classe||"non indicata"}, ${PROFILE.scuola||"Liceo XXV Aprile"} di Portogruaro.`);
  if(isParent()){const k=FAM&&FAM.child&&FAM.child.name;parts.push(`Chi scrive è un genitore o tutore${k?` di ${k}`:""}, non lo studente: i dati qui sotto sono di suo figlio o sua figlia. Rivolgiti al genitore (dai del tu), parla dello studente in terza persona, non dare consigli di studio come se fosse lui a studiare. Il genitore in XXV Hub vede tutto in sola lettura e può scrivere solo annotazioni private in Agenda → Le tue annotazioni.`);if(PN.length)parts.push("Annotazioni del genitore: "+PN.slice(-15).map(n=>(n.d?n.d+" ":"")+(n.m?"["+n.m+"] ":"")+n.t.slice(0,140)).join(" | ")+".")}
  const off=noSchool(todayIso);if(off)parts.push(`Oggi niente scuola (${off}).`);
  parts.push("Orario settimanale: "+D.map((day,i)=>`${S[i]} `+day.map(([a,b,m,t])=>`${a}-${b} ${m}${t?" ("+String(t).split(" · ")[0]+")":""}`).join(", ")).join("; ")+".");
  const W=termWindows(),inT=todayIso<=W.T.end;
  parts.push(`Calendario ${SCHOOL_CAL.year}: lezioni dal ${fd(SCHOOL_CAL.start)} all'${fd(SCHOOL_CAL.end)}; trimestre ${fd(W.T.start)}-${fd(W.T.end)}, pentamestre ${fd(W.P.start)}-${fd(W.P.end)}; ora siamo nel ${inT?"trimestre":"pentamestre"}. Giorni senza scuola: `+SCHOOL_CAL.off.filter(([a,b])=>b>=todayIso).map(([a,b,n])=>`${n} ${holRange(a,b)}`).join("; ")+".");
  const G=(GC.grades||[]).concat(CV.grades||[]).filter(g=>g.v!=null),by={},byT={};
  G.forEach(g=>{(by[g.m]=by[g.m]||[]).push(g);if(termOf(g.d)===(inT?"T":"P"))(byT[g.m]=byT[g.m]||[]).push(g)});
  const med=o=>Object.entries(o).map(([m,a])=>`${m} ${avg(a).toFixed(2)} (${a.length})`).join(", ");
  if(G.length){const rows=Object.values(byT);const gen=rows.length?avg(rows.map(a=>({v:avg(a)}))):null;
    parts.push(`Medie ${inT?"trimestre":"pentamestre"} (numero voti): ${med(byT)||"nessun voto"}${gen!=null?`; media generale ${gen.toFixed(2)}, media in pagella ${avg(rows.map(a=>({v:pagRound(avg(a))}))).toFixed(2)}`:""}. Medie anno: ${med(by)}.`);
    parts.push("Ultimi voti: "+G.slice().sort((a,b)=>String(b.d).localeCompare(String(a.d))).slice(0,8).map(g=>`${g.m} ${g.show||g.v} ${g.tipo||""} ${fd(String(g.d).slice(0,10))}`.replace(/ +/g," ")).join("; ")+".");
  }else parts.push("Voti: nessun voto registrato.");
  const up=upcoming().slice(0,10);
  parts.push("Prossimi impegni: "+(up.length?up.map(e=>`${fd(e.d)} ${KL[e.k]||e.k||"impegno"} ${e.m||""}${e.n?" – "+String(e.n).slice(0,50):""}`).join("; "):"nessuno")+".");
  const A=ABS();if(A.length){const nj=A.filter(a=>!a.just).length;parts.push(`Assenze/ritardi registrati: ${A.length}, da giustificare ${nj}.`)}
  // stato dell'app, per aiutare con i problemi
  const std=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true,ua=navigator.userAgent;
  const dev=/iPhone/.test(ua)?"iPhone":/iPad/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?"iPad":/Android/.test(ua)?"Android":/Mac/.test(ua)?"Mac":/Windows/.test(ua)?"Windows":"computer";
  const cvUpd=CV.updated?new Date(CV.updated):null;
  parts.push(`App: XXV Hub versione ${APP_VER} (Beta) su ${dev}, ${std?"installata sulla Home":"aperta nel browser"}. ClasseViva: ${CV_USER_ID?(cvUpd?`ultimo aggiornamento ${cvUpd.toLocaleDateString("it-IT",{day:"numeric",month:"long"})} alle ${cvUpd.toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"})}`:"collegato, non ancora aggiornato"):"non collegato"}. Google Classroom: ${tok()?"collegato":"non collegato"}. Notifiche: ${nOn()?(pushLive?"attive, anche ad app chiusa":"attive solo ad app aperta"):"Notification" in window&&Notification.permission==="denied"?"bloccate nelle impostazioni":"non attive"}. Tema: ${ls("ssh-theme")||"automatico"}.`);
  try{const T=(typeof TICKETS!=="undefined"?TICKETS:[]).slice(0,4);
    parts.push(T.length?"Ticket di assistenza dello studente: "+T.map(t=>{const f=(t.thread[0]||{}).t||"",l=t.thread[t.thread.length-1]||{};return `"${String(f).replace(/\s+/g," ").slice(0,70)}" – ${({open:"aperto",progress:"in lavorazione",done:"risolto"})[t.status]||"aperto"}${l.by==="admin"?", ultima risposta dell'assistenza: "+String(l.t).replace(/\s+/g," ").slice(0,80):""}`}).join("; ")+".":"Ticket di assistenza: nessuno aperto.")}catch(e){}
  return parts.join("\n").slice(0,6900);
}
async function askBot(msg){
  // Storico della conversazione corrente (senza i messaggi ancora in sospeso),
  // inviato al server così l'assistente ricorda cosa è stato già detto.
  const C=CHAT; // la conversazione da cui parte la domanda, anche se nel frattempo se ne apre un'altra
  if((C[C.length-1]||{}).pending)return;
  const history=C.filter((m,i)=>!m.pending&&!m.err&&!(m.role==="user"&&(C[i+1]||{}).err)).slice(-16).map(m=>({role:m.role==="user"?"user":"assistant",content:m.text}));
  C.push({role:"user",text:msg});
  C.push({role:"bot",text:"",pending:true});
  saveChat();renderChat();
  try{
    if(!CV_USER_ID){C.pop();C.push({role:"bot",err:true,text:"Accedi al tuo account XXV Hub per usare l'assistente."});saveChat();renderChat();return}
    let r=await fetch(AI_URL+"/chat",{method:"POST",headers:{"content-type":"application/json","x-hub-key":HK()},body:JSON.stringify({message:msg,context:chatContext(),history})});
    const j=await r.json().catch(()=>({}));
    C.pop();
    aiSave(j);
    if(j.error==="quota"){C.push({role:"bot",err:true,text:`Hai usato tutti i ${j.max||AI_MAX} messaggi disponibili. Potrai scrivere di nuovo alle ${aiTime(j.reset)}.`})}
    else if(j.error==="busy"){C.push({role:"bot",err:true,text:"Oggi l'assistente ha raggiunto il limite per tutta l'app. Torna domani: medie e commenti sui voti continuano a funzionare."})}
    else if(j.error==="too_long"){C.push({role:"bot",err:true,text:`Il messaggio è troppo lungo: scrivi al massimo ${j.words||AI_WORDS} parole.`})}
    else if(j.error==="off"){C.push({role:"bot",err:true,text:"L'assistente non è attivo per il tuo account."})}
    else if(j.reply)C.push({role:"bot",text:j.reply});
    else if(j.error==="missing_binding")C.push({role:"bot",err:true,text:"L'assistente non è ancora attivo: manca il collegamento a Workers AI sul server (si attiva una volta sola nelle impostazioni del Worker su Cloudflare)."});
    else C.push({role:"bot",err:true,retry:true,text:"Non sono riuscito a rispondere, riprova tra poco."});
  }catch(e){
    C.pop();
    C.push({role:"bot",err:true,retry:true,text:"Connessione non riuscita: controlla la rete e riprova."});
  }
  saveChat();renderChat();
}

// --- avvio ---
clock();sel=def;lastDef=def;
const subjects=Object.keys(C).filter(s=>!COMBINED_SUBJ[s]&&!s.includes(" / "));
$("fm").value=subjects[0];$("fmBtn").textContent=subjects[0];
$("fd").value=dateOf(def);$("fdBtn").textContent=fmt(dateOf(def));
renderWeek();
applyTheme();
document.querySelectorAll("#themeSeg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.t===theme));
render();

$("tabs").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;sel=+b.dataset.i;render()});
let kind="verifica";
const TPL={
  verifica:["Capitoli da ripassare: ","Formule + esercizi","Verifica scritta"],
  interrogazione:["Ripasso capitolo: ","Interrogazione orale","Da ripetere tutto"],
  compito:["Esercizi pag. ","Da consegnare scritto","Finire per la prossima lezione"]
};
function paintChips(){$("chips").innerHTML=(TPL[kind]||[]).map(t=>`<button type="button" class="chip" data-t="${esc(t)}">${esc(t)}</button>`).join("")}
$("chips").addEventListener("click",e=>{const b=e.target.closest(".chip");if(!b)return;const f=$("fn"),t=b.dataset.t,cur2=f.value.trim();
  let sep=", ";if(!cur2)sep="";else if(/[:,-]$/.test(cur2))sep=" ";
  f.value=cur2+sep+t.trim();f.focus()});
document.querySelector("#f .seg").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;kind=b.dataset.k;document.querySelectorAll("#f .seg button").forEach(x=>x.setAttribute("aria-pressed",x===b));paintChips()});
paintChips();
$("f").addEventListener("submit",e=>{e.preventDefault();const d=$("fd").value;if(!d)return;
  E.push({id:Date.now().toString(36),k:kind,m:$("fm").value,d,n:$("fn").value.trim()});save();$("fn").value="";render()});

// --- campi custom: selettore materia e calendario, a tema con l'app ---
let pickerTarget=null;
function openSubjPicker(btnId,hiddenId,allowEmpty,cb){
  pickerTarget={btn:btnId,hidden:hiddenId,cb};
  const cur=$(hiddenId).value;
  const opts=(allowEmpty?[""]:[]).concat(subjects);
  $("subjPickList").innerHTML=opts.map(m=>`<button type="button" class="chip${cur===m?" on":""}" data-m="${esc(m)}">${esc(m||"—")}</button>`).join("");
  try{$("subjPickDlg").showModal()}catch(e){$("subjPickDlg").setAttribute("open","")}
}
$("subjPickList").addEventListener("click",e=>{const b=e.target.closest("[data-m]");if(!b)return;
  const m=b.dataset.m;$(pickerTarget.hidden).value=m;
  const btn=$(pickerTarget.btn);btn.textContent=m||"—";btn.classList.toggle("placeholder",!m);
  $("subjPickDlg").close();
  pickerTarget.cb&&pickerTarget.cb(m);
});
$("subjPickClose").addEventListener("click",()=>$("subjPickDlg").close());
$("fmBtn").addEventListener("click",()=>openSubjPicker("fmBtn","fm",false));
$("n_mBtn").addEventListener("click",()=>openSubjPicker("n_mBtn","n_m",true));

let dpState={};
function openDatePicker(btnId,hiddenId,allowClear,cb){
  dpState={btn:btnId,hidden:hiddenId,allowClear,cb};
  const cur=$(hiddenId).value;
  const base=cur?new Date(cur+"T12:00"):new Date();
  dpState.y=base.getFullYear();dpState.m=base.getMonth();
  renderDP();
  $("dpClear").hidden=!allowClear;
  try{$("datePickDlg").showModal()}catch(e){$("datePickDlg").setAttribute("open","")}
}
function renderDP(){
  const{y,m}=dpState;
  $("dpTitle").textContent=`${MESI_FULL[m]} ${y}`;
  const first=new Date(y,m,1),startW=(first.getDay()+6)%7;
  const daysInMonth=new Date(y,m+1,0).getDate(),daysPrev=new Date(y,m,0).getDate();
  const todayStr=iso(new Date()),selVal=$(dpState.hidden).value;
  let cells=[];
  for(let i=0;i<startW;i++)cells.push({d:daysPrev-startW+1+i,other:true});
  for(let d=1;d<=daysInMonth;d++)cells.push({d,other:false});
  let nextD=1;while(cells.length%7!==0)cells.push({d:nextD++,other:true});
  const evd=new Set();try{ALL().forEach(e=>evd.add(e.d))}catch(e){}
  $("dpGrid").innerHTML=DOW.map(d=>`<div class="dow">${d}</div>`).join("")+cells.map((c,i)=>{
    if(c.other)return `<button type="button" class="other" disabled tabindex="-1">${c.d}</button>`;
    const ds=`${y}-${String(m+1).padStart(2,"0")}-${String(c.d).padStart(2,"0")}`,we=i%7>=5;
    return `<button type="button" class="${ds===todayStr?"today ":""}${ds===selVal?"sel ":""}${we?"we":""}" data-d="${ds}" aria-label="${fmt(ds)}">${c.d}${evd.has(ds)?"<i></i>":""}</button>`;
  }).join("");
  const t0=new Date();t0.setHours(12,0,0,0);const add=n=>{const d=new Date(t0);d.setDate(d.getDate()+n);return iso(d)};
  const nm=(8-t0.getDay())%7||7;
  const Q=[["Oggi",add(0)],["Domani",add(1)],["Lunedì",add(nm)],["+7 giorni",add(7)]];
  $("dpQuick").innerHTML=Q.map(([l,d])=>`<button type="button" data-d="${d}" class="${selVal===d?"on":""}">${l}</button>`).join("");
}
$("dpPrev").addEventListener("click",()=>{dpState.m--;if(dpState.m<0){dpState.m=11;dpState.y--}renderDP()});
$("dpNext").addEventListener("click",()=>{dpState.m++;if(dpState.m>11){dpState.m=0;dpState.y++}renderDP()});
$("dpQuick").addEventListener("click",e=>{const b=e.target.closest("[data-d]");if(b){const g=document.createElement("button");g.dataset.d=b.dataset.d;$("dpGrid").append(g);g.click();g.remove()}});
$("dpGrid").addEventListener("click",e=>{const b=e.target.closest("[data-d]");if(!b)return;
  $(dpState.hidden).value=b.dataset.d;
  const btn=$(dpState.btn);btn.textContent=fmt(b.dataset.d);btn.classList.remove("placeholder");
  $("datePickDlg").close();
  dpState.cb&&dpState.cb(b.dataset.d);
});
$("dpClear").addEventListener("click",()=>{
  $(dpState.hidden).value="";
  const btn=$(dpState.btn);btn.textContent="Nessuna data";btn.classList.add("placeholder");
  $("datePickDlg").close();
  dpState.cb&&dpState.cb("");
});
$("dpClose").addEventListener("click",()=>$("datePickDlg").close());
$("fdBtn").addEventListener("click",()=>openDatePicker("fdBtn","fd",false));
$("n_dBtn").addEventListener("click",()=>openDatePicker("n_dBtn","n_d",true));

$("editNameBtn").addEventListener("click",()=>{
  $("editNameInput").value=PROFILE.name||"";
  try{$("editNameDlg").showModal()}catch(e){$("editNameDlg").setAttribute("open","")}
  setTimeout(()=>$("editNameInput").focus(),50);
});
$("editNameCancel").addEventListener("click",()=>$("editNameDlg").close());
// --- Scrivici: i messaggi arrivano nel pannello admin (scheda Messaggi) ---
// Indirizzo email di contatto: si cambia solo qui (e in privacy.html).
const CONTACT_MAIL="info.xxvhub@gmail.com";
document.querySelectorAll(".cmail").forEach(a=>{a.textContent=CONTACT_MAIL;a.href="mailto:"+CONTACT_MAIL});
const FB_URL=CV_ACCT.replace(/\/account$/,"/feedback");
// lunghezza minima e massima dei messaggi: la decide il pannello admin
let FBC=(()=>{try{return JSON.parse(ls("ssh-fbcfg")||"null")||{min:3,max:3000}}catch(e){return{min:3,max:3000}}})();
function fbLoadCfg(){fetch(FB_URL+"/cfg",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.min&&j.max){FBC={min:j.min,max:j.max};ls("ssh-fbcfg",JSON.stringify(FBC));fbCount()}}).catch(()=>{})}
function fbCount(){const n=$("fbMsg").value.trim().length,el=$("fbCount");$("fbMsg").maxLength=FBC.max;$("tkReply").maxLength=FBC.max;
  el.textContent=n<FBC.min?(n?`Ancora ${FBC.min-n} ${FBC.min-n===1?"carattere":"caratteri"} (minimo ${FBC.min})`:`Minimo ${FBC.min} caratteri`):`${n} / ${FBC.max}`;
  el.classList.toggle("warn",n>0&&n<FBC.min||n>FBC.max*.95)}
const fbSay=(t,k)=>{const o=$("fbOut");o.classList.remove("err","ok");void o.offsetWidth;o.textContent=t;if(k)o.classList.add(k)};
$("fbMsg").addEventListener("input",()=>{fbCount();if($("fbOut").classList.contains("err"))fbSay("")});
$("fbX").addEventListener("click",()=>$("fbClose").click());
$("fbOpen").addEventListener("click",()=>{
  fbSay("");$("fbSend").disabled=false;fbCount();fbLoadCfg();
  if(!$("fbReply").value)$("fbReply").value=ls("ssh-acctemail")||"";
  try{$("fbDlg").showModal()}catch(e){$("fbDlg").setAttribute("open","")}});
$("fbClose").addEventListener("click",()=>$("fbDlg").close());
$("fbCat").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;$("fbCat").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b))});
$("fbSend").addEventListener("click",async()=>{
  const msg=$("fbMsg").value.trim(),reply=$("fbReply").value.trim(),out=$("fbOut");
  if(msg.length<FBC.min){fbSay(msg.length?`Il messaggio è troppo corto: scrivi almeno ${FBC.min} caratteri.`:"Scrivi il messaggio prima di inviarlo.","err");$("fbMsg").focus();return}
  if(msg.length>FBC.max){fbSay(`Il messaggio è troppo lungo: al massimo ${FBC.max} caratteri.`,"err");$("fbMsg").focus();return}
  if(reply&&!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(reply)){fbSay("Controlla l'email per la risposta.","err");$("fbReply").focus();return}
  const cat=($("fbCat").querySelector('[aria-pressed="true"]')||{}).dataset?.c||"altro";
  const page=(document.querySelector(".view.on")||{}).id||"";
  $("fbSend").disabled=true;fbSay("Invio…");
  try{
    const r=await fetch(FB_URL,{method:"POST",headers:{"content-type":"application/json",...(CV_USER_ID?{"x-hub-key":HK()}:{})},body:JSON.stringify({msg,cat,reply,ver:APP_VER,page:page.replace(/^v-/,""),imgs:FB_IMGS.slice()})});
    const j=await r.json().catch(()=>({}));
    if(r.ok&&j.ok){$("fbMsg").value="";fbAtt.clear();
      fbCount();
      if(j.ticket){TICKETS.unshift(j.ticket);tkBadges();fbSay("Ticket aperto! Trovi la risposta in Profilo → Assistenza.","ok");
        setTimeout(()=>{if($("fbDlg").open)$("fbDlg").close();if(!$("helpDlg").open)openHelp("tk");else helpTab("tk");openThread(j.ticket.id)},1100)}
      else{fbSay("Messaggio inviato, grazie! Ti risponderemo all'email indicata.","ok");setTimeout(()=>{if($("fbDlg").open)$("fbDlg").close()},1600)}
      return}
    if(j.error==="short"||j.error==="long"){if(j.min||j.max){FBC={min:j.min||FBC.min,max:j.max||FBC.max};ls("ssh-fbcfg",JSON.stringify(FBC));fbCount()}
      fbSay(j.error==="short"?`Il messaggio è troppo corto: scrivi almeno ${FBC.min} caratteri.`:`Il messaggio è troppo lungo: al massimo ${FBC.max} caratteri.`,"err")}
    else fbSay(j.error==="rate"||j.error==="busy"?"Hai già scritto da poco: riprova tra un po'.":"Non è stato possibile inviarlo. Riprova o scrivi a "+CONTACT_MAIL+".","err");
  }catch(e){fbSay("Sei offline? Riprova o scrivi a "+CONTACT_MAIL+".","err")}
  $("fbSend").disabled=false});

// --- Aiuto: guida (domande frequenti) e "I miei ticket" collegati al pannello admin ---
const HELP=[
 ["Per iniziare",[
  ["Voglio vedere tutto quello che fa l'app","<p>Vai in <b>Profilo → Scopri XXV Hub</b>: trovi il <b>tour guidato</b> delle sezioni e l'elenco completo di tutte le funzioni, con una ricerca.</p>"],
  ["Cos'è XXV Hub?","<p>È l'organizer scolastico del Liceo XXV Aprile: mette insieme <b>orario</b>, <b>agenda</b> (verifiche, interrogazioni, compiti), <b>voti</b>, <b>registro</b> (assenze, lezioni, note) e una <b>chat</b> con l'assistente Arco. I dati arrivano da ClasseViva e, se vuoi, da Google Classroom.</p>"],
  ["Come creo l'account e collego ClasseViva?","<ol><li>Accedi con Google oppure crea un account con email e password.</li><li>Inserisci nome utente e password di ClasseViva: servono solo per scaricare i tuoi dati dal registro e sono salvati cifrati.</li><li>Dopo qualche secondo trovi voti, agenda e registro già compilati.</li></ol><p>Puoi cambiarle quando vuoi da <b>Profilo → Connessioni</b>.</p>"],
  ["Come scelgo la mia classe e l'orario?","<p>Vai in <b>Profilo → Classe e orario → Scegli la tua classe</b>. L'orario di tutte le classi viene preso dal sito della scuola e si aggiorna da solo quando la scuola lo cambia. Lo vedi in <b>Settimana</b> (il pulsante in alto a destra).</p>"],
  ["Come la metto sulla schermata Home come un'app?","<p><b>iPhone</b>: apri il sito in Safari, tocca Condividi e poi <b>Aggiungi alla schermata Home</b>.</p><p><b>Android</b>: in Chrome apri il menu ⋮ e tocca <b>Installa app</b> o <b>Aggiungi a schermata Home</b>.</p><p>Trovi la guida con le immagini in <b>Profilo → App sulla Home</b>.</p>"]]],
 ["Le sezioni",[
  ["Oggi","<p>Il riepilogo della giornata: le lezioni di oggi (o del prossimo giorno di scuola), cosa c'è in arrivo, le ultime novità e gli avvisi delle vacanze in arrivo. Tocca un impegno per aprirlo in Agenda.</p>"],
  ["Agenda: elenco e calendario","<p>In alto scegli tra <b>Elenco</b> (i prossimi impegni, con <b>Filtra</b> per materia e tipo) e <b>Calendario</b> (il mese intero: tocca un giorno per vedere impegni e lezioni).</p><p>Per aggiungere una verifica, un'interrogazione o un compito tocca <b>+</b> accanto a Filtra (sul computer c'è <b>Aggiungi</b> a destra): scegli tipo, materia e giorno. Tocca la stellina per tenere un impegno in evidenza.</p>"],
  ["Voti: andamento, consigli e pagella","<p><b>Andamento</b>: medie per materia e voti uno per uno; scegli il periodo (trimestre o pentamestre). Tocca un cerchio per l'animazione e i dettagli.</p><p><b>Consigli</b>: analisi automatica di voti e agenda, calcolata sul telefono.</p><p><b>Pagella</b>: una simulazione con le medie arrotondate.</p>"],
  ["Registro: assenze, lezioni, note e compiti","<p>Tutto quello che c'è su ClasseViva: assenze e ritardi con la frequenza, gli argomenti delle lezioni, le note e i compiti. In <b>Compiti</b>, con <b>+</b>, aggiungi anche quelli dati a voce.</p>"],
  ["Chat con Arco","<p>Arco è l'assistente: conosce il tuo orario, l'agenda e le medie e ti aiuta a organizzarti e a ripassare. È un'intelligenza artificiale e può sbagliare: controlla le cose importanti.</p><p>Il suo aspetto lo scegli tu in <b>Profilo → Aspetto → Personalizza Arco</b>, o tenendolo premuto nella Chat: forma (pilastri, portico o tratto), colore, base, trama e accessorio. Nella stessa pagina puoi spegnere <b>Arco nei consigli</b>, cioè le sue brevi visite nelle schede di Voti e delle materie. C'è un numero massimo di messaggi ogni qualche ora e una lunghezza massima per messaggio: li vedi sotto la chat.</p>"],
  ["Vacanze e calendario scolastico","<p>Le date di inizio e fine scuola e le vacanze arrivano dal sito del liceo. Le trovi in <b>Agenda → Calendario</b>, in fondo. In <b>Profilo → Classe e orario</b>, con <b>Avviso vacanze in Oggi</b>, scegli quanto prima vederle annunciate.</p>"]]],
 ["Impostazioni utili",[
  ["Come attivo le notifiche?","<ol><li>Su iPhone aggiungi prima l'app alla schermata Home e aprila da lì (Safari non manda notifiche ai siti normali).</li><li>Vai in <b>Profilo → Notifiche → Attiva notifiche</b> e consenti.</li><li>Scegli cosa ricevere (verifiche, compiti, voti, circolari, vacanze, risposte ai ticket) e a che ora vuoi il promemoria di domani.</li></ol><p>Arrivano anche con l'app chiusa: voti e circolari appena ClasseViva si aggiorna, circa ogni mezz'ora dalla mattina alla sera.</p><p>Se le avevi rifiutate, tocca <b>Come riattivarle</b> lì sotto.</p>"],
  ["Collegare Google Classroom","<p>Vai in <b>Profilo → Connessioni</b>, tocca <b>Collega Google Classroom</b> e accedi con l'account della scuola: compiti e scadenze di Classroom compaiono in Agenda. Classroom viene letto solo dal tuo telefono. Lo aggiorni e lo scolleghi dallo stesso posto. Google chiede di rifare l'accesso dopo un'ora: se i dati sono fermi da più di un giorno in alto compare <b>Aggiorna Classroom</b>.</p>"],
  ["Esportare l'agenda nel calendario del telefono","<p>In <b>Agenda → Calendario</b> tocca <b>Esporta (.ics)</b> e apri il file: verifiche, interrogazioni e compiti finiscono nel Calendario di iPhone, Android o Google. <b>Come importarlo</b> ti mostra i passaggi.</p>"],
  ["Tema, stile, backup, account","<p>In <b>Profilo → Aspetto</b> scegli il tema chiaro o scuro; con <b>Atmosfera delle feste</b> accendi o spegni scene 3D e decorazioni.</p><p>In <b>Profilo → Privacy e dati</b> esporti o importi un backup (è un file) e scarichi una copia completa con <b>Scarica i miei dati</b>.</p><p>In <b>Profilo → Account e sicurezza</b> cambi password, vedi i <b>Dispositivi collegati</b> o elimini l'account (cancella tutto in modo definitivo).</p>"]]],
 ["Problemi comuni",[
  ["I voti o l'agenda non si aggiornano","<ol><li>Tocca <b>Profilo → Connessioni → Aggiorna tutto</b>.</li><li>Controlla che le credenziali di ClasseViva siano giuste in <b>Profilo → Connessioni</b> (se hai cambiato la password su ClasseViva va aggiornata anche qui).</li><li>Se ClasseViva è in manutenzione i dati arrivano appena torna attivo.</li></ol>"],
  ["Non vedo le ultime novità dell'app","<p>Chiudi l'app del tutto (scorri via dal multitasking) e riaprila: si aggiorna da sola. La versione è scritta in <b>Profilo → Informazioni</b>.</p>"],
  ["Sono senza connessione","<p>L'app si apre lo stesso e mostra gli ultimi dati scaricati: orario, voti, agenda e registro. Serve invece la rete per aggiornare ClasseViva, per la chat con Arco e per i ticket.</p>"],
  ["Le notifiche non arrivano","<p>In <b>Profilo → Notifiche</b> tocca <b>Invia una prova</b> e chiudi l'app: deve arrivare dopo pochi secondi. Se non arriva, disattivale e riattivale da lì e controlla le impostazioni del telefono (iPhone: Impostazioni → Notifiche → XXV Hub, e che non sia attiva una Full immersion). Su iPhone funzionano solo con l'app aggiunta alla Home.</p>"],
  ["L'orario è sbagliato o manca","<p>Controlla di aver scelto la classe giusta in <b>Profilo → Classe e orario</b>. Se la scuola ha appena cambiato l'orario, l'app lo aggiorna entro un giorno. Se è ancora sbagliato, apri un ticket.</p>"],
  ["Mi segna assente ma sono a scuola","<p>ClasseViva segna assente chiunque finché non passa il badge all'ingresso (entro le 8:10). Per questo l'app <b>mostra l'assenza di oggi solo dalle 9:30</b>, e mai se oggi risulta già un ritardo o un'uscita anticipata: se passi il badge diventa un ritardo o sparisce, se manchi davvero compare alle 9:30.</p><p>Se dopo le 9:30 risulti ancora assente ma eri a scuola, parlane con la segreteria: l'app mostra quello che c'è su ClasseViva.</p>"],
  ["Ho dimenticato la password","<p>Nella schermata di accesso tocca <b>Password dimenticata?</b>. Se non riesci, apri un ticket indicando l'email dell'account.</p>"],
  ["Ho perso la password di ClasseViva","<p>XXV Hub non può recuperarla: usa il recupero password sul sito di ClasseViva o chiedi alla segreteria. Poi scrivi quella nuova in <b>Profilo → Connessioni</b>.</p>"]]]];
// per la pagina Assistenza (native.js): solo ora degli aggiornamenti e stato della chat, mai chiavi o dati
window.hubFaq=HELP.find(g=>g[0]==="Problemi comuni")[1];window.hubMail=CONTACT_MAIL;
window.hubState=()=>({cv:CV.updated||null,gc:GC.updated||null});
window.hubAi=async()=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),8000);try{const q=await fetch(CV_ACCT.replace(/\/account$/,"/ai/status"),{cache:"no-store",signal:c.signal,headers:CV_USER_ID?{"x-hub-key":HK()}:{}});return q.ok?await q.json():null}catch(e){return null}finally{clearTimeout(t)}};
function renderHelp(){
  const q=$("helpQ").value.trim().toLowerCase(),strip=h=>h.replace(/<[^>]+>/g," ");
  let html="";
  HELP.forEach(([g,items])=>{const it=items.filter(([t,a])=>!q||(t+" "+strip(a)).toLowerCase().includes(q));if(!it.length)return;
    html+=`<p class="hgrp">${esc(g)}</p>`+it.map(([t,a])=>`<details class="hq"${q?" open":""}><summary>${esc(t)}</summary><div class="ha">${a}</div></details>`).join("")});
  $("helpList").innerHTML=html||`<p class="note">Nessun risultato per "${esc(q)}". Prova con altre parole o apri un ticket.</p>`}
$("helpQ").addEventListener("input",renderHelp);
let TICKETS=[],tkOpen=null;
const TKST={open:"Aperto",progress:"In lavorazione",done:"Risolto"},TKCAT={bug:"Problema",idea:"Idea",privacy:"Privacy",altro:"Altro"};
const tkWhen=t=>{const d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"}):d.toLocaleDateString("it-IT",{day:"numeric",month:"short"})};
function tkBadges(){const n=TICKETS.filter(t=>t.unread).length,has=TICKETS.length>0;
  // "I miei ticket" compare solo se ne hai aperti: allora i due pulsanti stanno affiancati
  $("myTk").hidden=!has;$("fbOpen").style.gridColumn=has?"auto":"1/-1";$("myTkBadge").hidden=!n;$("myTkBadge").textContent=n;

  const nb=document.querySelector('nav>button[data-v="prof"]');if(nb){let d=nb.querySelector(".ndot");if(n&&!d){d=document.createElement("i");d.className="ndot";nb.appendChild(d)}else if(!n&&d)d.remove()}}
async function loadTickets(){if(!CV_USER_ID){TICKETS=[];tkBadges();return}
  try{const r=await fetch(FB_URL,{headers:{"x-hub-key":HK()},cache:"no-store"});if(!r.ok)return;TICKETS=(await r.json()).tickets||[];tkBadges();
    if(!$("helpTk").hidden)renderTickets();
    // conversazione aperta: i messaggi nuovi compaiono subito, con l'animazione, e risultano letti
    if(tkOpen&&!$("helpThread").hidden&&$("helpDlg").open){const t=TICKETS.find(x=>x.id===tkOpen);
      if(t){const had=$("tkMsgs").querySelectorAll(".tkm:not(.tktyp)").length,grew=t.thread.length>had;
        if(grew||!had||$("tkHead").dataset.st!==t.status){const ty=$("tkTyp");if(ty)ty.remove();renderThread(t,grew&&had>0);if(grew)$("tkMsgs").lastElementChild?.scrollIntoView({block:"nearest",behavior:"smooth"})}
        if(t.unread){t.unread=false;tkBadges();fetch(FB_URL+"/seen",{method:"POST",headers:{"content-type":"application/json","x-hub-key":HK()},body:JSON.stringify({id:t.id})}).catch(()=>{})}}}}catch(e){}}
function renderTickets(){
  if(!CV_USER_ID){$("tkList").innerHTML=`<p class="note" style="margin-top:14px">Accedi al tuo account per vedere i ticket e le risposte. Puoi comunque aprirne uno: per riceverne la risposta lascia la tua email.</p>`;return}
  $("tkList").innerHTML=TICKETS.length?TICKETS.map(t=>{const last=t.thread[t.thread.length-1]||{};
    return `<button class="tkcard" type="button" data-id="${esc(t.id)}"><span class="tkt"><span class="tkst ${esc(t.status)}">${TKST[t.status]||"Aperto"}</span><b>${esc(TKCAT[t.cat]||"Ticket")} · ${esc(tkWhen(t.at))}</b>${t.unread?'<b class="hbadge">Nuova risposta</b>':""}</span><p>${last.by==="admin"?"XXV Hub: ":""}${esc(last.t||"")}</p></button>`}).join(""):`<p class="note" style="margin-top:14px">Non hai ancora aperto ticket. Se qualcosa non va, toccando "Nuovo ticket" ci scrivi direttamente.</p>`}
// spunte come su WhatsApp: una grigia inviato, due grigie arrivato all'assistenza, due blu letto
const TK_DEL='<span class="tkdel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/></svg>Messaggio eliminato</span>';
function tkTicks(st){const one='<path d="M2.5 8.5 6 12l7.5-8"/>',two='<path d="M1.5 8.5 5 12l7.5-8"/><path d="m9.2 10.8 1.2 1.2 7.5-8"/>';
  return `<svg class="tkck ${st}" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-label="${st==="read"?"Letto":st==="deliv"?"Consegnato":"Inviato"}">${st==="sent"?one:two}</svg>`}
function renderThread(t,fresh){$("tkHead").dataset.st=t.status;
  $("tkHead").innerHTML=`<div class="tkt" style="display:flex;gap:8px;align-items:center"><span class="tkst ${esc(t.status)}">${TKST[t.status]||"Aperto"}</span><b>${esc(TKCAT[t.cat]||"Ticket")}</b><span class="note" style="margin:0 0 0 auto">aperto il ${esc(new Date(t.at).toLocaleDateString("it-IT",{day:"numeric",month:"long"}))}</span></div>`;
  $("tkMsgs").innerHTML=t.thread.map((m,i)=>`<div class="tkm ${m.by==="admin"?"admin":"user"}${m.del?" del":""}${fresh&&i===t.thread.length-1?" fresh":""}" data-at="${m.at}">${m.by==="admin"?'<span class="tkwho"><span class="tksup" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 13v-1.5a7.5 7.5 0 0 1 15 0V13"/><rect x="3.5" y="12.5" width="4" height="6" rx="1.6"/><rect x="16.5" y="12.5" width="4" height="6" rx="1.6"/><path d="M18.5 18.5c0 1.5-1.5 2.5-4 2.5h-1.5"/></svg></span><span>Assistenza XXV Hub</span></span>':""}${m.del?TK_DEL:esc(m.t)}${!m.del&&(m.imgs||[]).length?`<div class="tkimgs">${m.imgs.map(k=>`<button class="tkimg" type="button" data-k="${esc(k)}" aria-label="Apri foto"><img alt=""></button>`).join("")}</div>`:""}<small>${esc(tkWhen(m.at))}${m.by==="admin"||m.del?"":tkTicks(m.at<=(t.aseen||0)?"read":m.at<=(t.adel||0)?"deliv":"sent")}</small></div>`).join("")+(t.status==="done"?`<p class="note" style="text-align:center">Ticket risolto. Se il problema torna, rispondi qui e lo riapriamo.</p>`:"");
  loadTkImgs($("tkMsgs"));tkSendState()}
function openThread(id){const t=TICKETS.find(x=>x.id===id);if(!t)return;tkOpen=id;
  $("helpTk").hidden=true;$("helpThread").hidden=false;$("tkOut").textContent="";renderThread(t);slideIn($("helpThread"));
  if(t.unread){t.unread=false;tkBadges();fetch(FB_URL+"/seen",{method:"POST",headers:{"content-type":"application/json","x-hub-key":HK()},body:JSON.stringify({id})}).catch(()=>{})}}
function slideIn(el,back){el.classList.remove("hslide","back");void el.offsetWidth;el.classList.add("hslide");if(back)el.classList.add("back")}
function helpTab(h,back){$("helpTitle").textContent=h==="tk"?"I miei ticket":"Guida";
  const was=$("helpGuide").hidden?"tk":"guide";
  $("helpGuide").hidden=h!=="guide";$("helpTk").hidden=h!=="tk";$("helpThread").hidden=true;tkOpen=null;if(h==="tk"){renderTickets();loadTickets()}
  if($("helpDlg").open)slideIn(h==="guide"?$("helpGuide"):$("helpTk"),back||h==="guide"&&was==="tk")}
function openHelp(h){renderHelp();helpTab(h||"guide");try{$("helpDlg").showModal()}catch(e){$("helpDlg").setAttribute("open","")}}
$("helpOpen").addEventListener("click",()=>openHelp("guide"));
$("helpClose").addEventListener("click",()=>$("helpDlg").close());
$("helpNew").addEventListener("click",()=>$("fbOpen").click());
$("myTk").addEventListener("click",()=>openHelp("tk"));
$("tkNew").addEventListener("click",()=>$("fbOpen").click());
$("tkList").addEventListener("click",e=>{const b=e.target.closest(".tkcard");if(b)openThread(b.dataset.id)});
$("tkBack").addEventListener("click",()=>helpTab("tk",true));
$("tkSend").addEventListener("click",async()=>{const t=$("tkReply").value.trim();if(!tkOpen)return;if(!t&&!TK_IMGS.length){$("tkReply").focus();return}$("tkSend").disabled=true;$("tkOut").textContent="";
  try{const r=await fetch(FB_URL+"/reply",{method:"POST",headers:{"content-type":"application/json","x-hub-key":HK()},body:JSON.stringify({id:tkOpen,msg:t,imgs:TK_IMGS.slice()})});const j=await r.json().catch(()=>({}));
    if(r.ok&&j.ticket){$("tkReply").value="";$("tkReply").style.height="40px";tkAtt.clear();const i=TICKETS.findIndex(x=>x.id===tkOpen);if(i>=0)TICKETS[i]=j.ticket;renderThread(j.ticket,true);$("tkMsgs").lastElementChild?.scrollIntoView({block:"nearest",behavior:reduced()?"auto":"smooth"})}
    else $("tkOut").textContent=j.error==="rate"?"Hai scritto tanti messaggi: riprova tra un po'.":j.error==="long"?`Il messaggio è troppo lungo: al massimo ${j.max||FBC.max} caratteri.`:"Non è stato possibile inviarlo. Riprova."}catch(e){$("tkOut").textContent="Sei offline? Riprova."}
  $("tkSend").disabled=false});
// --- foto allegate ai ticket: rimpicciolite sul telefono (JPEG, ~500 KB al massimo) ---
async function shrinkImg(file){
  let src=null;try{src=await createImageBitmap(file)}catch(e){src=await new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=URL.createObjectURL(file)}).catch(()=>null)}
  if(!src)return null;let max=1600,q=.82,out="";
  for(let k=0;k<7;k++){const w=src.width,h=src.height,sc=Math.min(1,max/Math.max(w,h)),c=document.createElement("canvas");c.width=Math.round(w*sc);c.height=Math.round(h*sc);
    c.getContext("2d").drawImage(src,0,0,c.width,c.height);out=c.toDataURL("image/jpeg",q);if(out.length<=600000)return out;max*=.8;q=Math.max(.6,q-.06)}
  return out.length<=690000?out:null}
function attacher(btn,input,prev,arr,onChange){
  const draw=()=>{prev.innerHTML=arr.map((d,i)=>`<div class="ap" style="background-image:url('${d}')"><button type="button" data-i="${i}" aria-label="Togli foto">×</button></div>`).join("");onChange&&onChange()};
  btn.addEventListener("click",()=>{if(arr.length>=3)return;input.click()});
  input.addEventListener("change",async()=>{for(const f of [...input.files].slice(0,3-arr.length)){if(!/^image\//.test(f.type))continue;const d=await shrinkImg(f);if(d)arr.push(d)}input.value="";draw()});
  prev.addEventListener("click",e=>{const b=e.target.closest("[data-i]");if(b){arr.splice(+b.dataset.i,1);draw()}});
  return{clear(){arr.length=0;draw()},draw}}
const FB_IMGS=[],TK_IMGS=[];
const fbAtt=attacher($("fbAtt"),$("fbFile"),$("fbPrev"),FB_IMGS);
const tkAtt=attacher($("tkAtt"),$("tkFile"),$("tkPrev"),TK_IMGS,()=>tkSendState());
const IMGC=new Map();
function loadTkImgs(root){root.querySelectorAll(".tkimg[data-k]:not([data-l])").forEach(b=>{b.dataset.l="1";const k=b.dataset.k,img=b.querySelector("img"),show=u=>{img.src=u;img.onload=()=>img.classList.add("ok")};
  if(IMGC.has(k))return show(IMGC.get(k));
  fetch(FB_URL+"/img?k="+encodeURIComponent(k),{headers:CV_USER_ID?{"x-hub-key":HK()}:{}}).then(r=>r.ok?r.blob():Promise.reject(r.status)).then(bl=>{const u=URL.createObjectURL(bl);IMGC.set(k,u);show(u)})
    .catch(()=>{b.textContent="Foto scaduta";b.style.cursor="default";b.removeAttribute("data-k")})})}
document.addEventListener("click",e=>{const b=e.target.closest(".tkimg[data-k]");if(!b||!IMGC.has(b.dataset.k))return;$("imgViewI").src=IMGC.get(b.dataset.k);try{$("imgView").showModal()}catch(x){}});
$("imgViewX").addEventListener("click",()=>$("imgView").close());$("imgView").addEventListener("click",e=>{if(e.target.id!=="imgViewX")$("imgView").close()});
// "XXV Hub sta scrivendo…" sotto la conversazione aperta (sparisce dopo qualche secondo)
let tkTypT=0;
window.tkTyping=id=>{if(id!==tkOpen||$("helpThread").hidden)return;let el=$("tkTyp");
  if(!el){el=document.createElement("div");el.id="tkTyp";el.className="tkm admin tktyp fresh";el.innerHTML='<span class="tkwho"><span class="tksup" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 13v-1.5a7.5 7.5 0 0 1 15 0V13"/><rect x="3.5" y="12.5" width="4" height="6" rx="1.6"/><rect x="16.5" y="12.5" width="4" height="6" rx="1.6"/><path d="M18.5 18.5c0 1.5-1.5 2.5-4 2.5h-1.5"/></svg></span><span>Assistenza XXV Hub</span></span><span class="dots"><i></i><i></i><i></i></span>';$("tkMsgs").appendChild(el);el.scrollIntoView({block:"nearest",behavior:"smooth"})}
  clearTimeout(tkTypT);tkTypT=setTimeout(()=>el.remove(),4500)};
// tieni premuto un tuo messaggio per eliminarlo (sparisce per te; l'assistenza lo vede ancora)
function tkShowDel(b){$("tkMsgs").querySelectorAll(".tkdelbtn").forEach(x=>{if(x.closest(".tkm")!==b)x.remove()});
  if(!b||b.querySelector(".tkdelbtn"))return;if(navigator.vibrate)navigator.vibrate(12);
  const btn=document.createElement("button");btn.type="button";btn.className="tkdelbtn";
  btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg><span>Elimina</span>';b.appendChild(btn)}
(()=>{let t=0,x0=0,y0=0;const box=$("tkMsgs");
  box.addEventListener("pointerdown",e=>{const b=e.target.closest(".tkm.user:not(.del):not(.tktyp)");if(!b||e.target.closest(".tkdelbtn,.tkimg"))return;x0=e.clientX;y0=e.clientY;clearTimeout(t);t=setTimeout(()=>tkShowDel(b),480)});
  box.addEventListener("pointermove",e=>{if(Math.abs(e.clientX-x0)>8||Math.abs(e.clientY-y0)>8)clearTimeout(t)});
  ["pointerup","pointercancel","pointerleave"].forEach(k=>box.addEventListener(k,()=>clearTimeout(t)));
  box.addEventListener("contextmenu",e=>{const b=e.target.closest(".tkm.user:not(.del):not(.tktyp)");if(b){e.preventDefault();tkShowDel(b)}})})();
$("tkMsgs").addEventListener("click",e=>{
  const del=e.target.closest(".tkdelbtn");
  if(del){const b=del.closest(".tkm"),at=+b.dataset.at;
    if(!del.dataset.sure){del.dataset.sure="1";del.lastChild.textContent="Tocca di nuovo per eliminare";return}
    del.disabled=true;fetch(FB_URL+"/delmsg",{method:"POST",headers:{"content-type":"application/json","x-hub-key":HK()},body:JSON.stringify({id:tkOpen,at})})
      .then(r=>r.json()).then(j=>{if(j&&j.ticket){const i=TICKETS.findIndex(x=>x.id===tkOpen);if(i>=0)TICKETS[i]=j.ticket;renderThread(j.ticket)}}).catch(()=>{del.disabled=false});return}
  if(!e.target.closest(".tkm"))$("tkMsgs").querySelectorAll(".tkdelbtn").forEach(x=>x.remove())});
let tkTypSent=0;
$("tkReply").addEventListener("input",()=>{if(tkOpen&&Date.now()-tkTypSent>2500&&window.presenceSend){tkTypSent=Date.now();presenceSend({t:"typing",id:tkOpen})}});
function tkSendState(){$("tkSend").disabled=!$("tkReply").value.trim()&&!TK_IMGS.length}
$("tkReply").addEventListener("input",e=>{const t=e.target;t.style.height="40px";t.style.height=Math.min(140,t.scrollHeight)+"px";tkSendState()});
$("tkReply").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey&&!/iPhone|iPad|Android/.test(navigator.userAgent)){e.preventDefault();$("tkSend").click()}});

// --- Chat con Arco accesa o spenta dal pannello admin, per tutti o per il singolo account:
// se è spenta sparisce dalla barra.
// Consigli, commenti automatici sui voti e il resto continuano a funzionare.
window.applyChatOn=applyChatOn;
function applyChatOn(on){
  if(isParent())on=false; // genitori e tutori: niente chat con Arco
  ls("ssh-chaton",on?"1":"0");document.body.classList.toggle("nochat",!on);const nav=document.querySelector("nav"),b=nav.querySelector(':scope>button[data-v="chat"]');if(!b)return;
  if(b.hidden===!on)return;b.hidden=!on;
  nav.style.setProperty("--nb",[...nav.querySelectorAll(":scope>button")].filter(x=>!x.hidden).length);
  if(!on&&$("v-chat").classList.contains("on"))nav.querySelector(':scope>button[data-v="oggi"]').click();
  const cur=nav.querySelector(':scope>button[aria-current="true"]');if(cur){cur.setAttribute("aria-current","false");cur.setAttribute("aria-current","true")}}
applyChatOn(ls("ssh-chaton")!=="0");
function syncChatOn(){fetch(AI_URL+"/status",{cache:"no-store",headers:CV_USER_ID?{"x-hub-key":HK()}:{}}).then(r=>r.ok?r.json():null).then(j=>{if(j&&"chat" in j)applyChatOn(!!j.chat)}).catch(()=>{})}
setTimeout(syncChatOn,800);document.addEventListener("visibilitychange",()=>{if(!document.hidden)syncChatOn()});

// i ticket si ricontrollano all'avvio e ogni 5 minuti con l'app aperta
setTimeout(loadTickets,2500);setInterval(()=>{if(!document.hidden)loadTickets()},300000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)loadTickets()});

// --- Presenza in tempo reale: con l'account e l'app aperta e visibile, il pannello admin vede
// che sei online; la sezione aperta solo se hai consentito "Uso delle sezioni".
// Connessione WebSocket leggera: si chiude appena l'app va in secondo piano.
(function(){
  const URLW=CV_ACCT.replace(/^https:/,"wss:").replace(/\/account$/,"/presence");
  let ws=null,retry=0,timer=0,ping=0,sent="";
  const page=()=>consentFor("pv")?((document.querySelector(".view.on")||{}).id||"").replace(/^v-/,""):"";
  function close(){clearInterval(ping);clearTimeout(timer);if(ws){try{ws.onclose=null;ws.close()}catch(e){}ws=null}}
  function open(){
    if(ws||document.hidden||!CV_USER_ID||!("WebSocket" in window))return;
    try{ws=new WebSocket(URLW)}catch(e){ws=null;return}
    ws.onopen=()=>{sent=page();ws.send(JSON.stringify({t:"auth",k:HK(),page:sent}));retry=0;
      clearInterval(ping);ping=setInterval(()=>{if(ws&&ws.readyState===1)ws.send("ping")},25000)};
    // in tempo reale: risposte e stati dei ticket, "sta scrivendo…" dell'assistenza
    ws.onmessage=e=>{let m=null;try{m=JSON.parse(e.data)}catch(x){return}
      if(m.t==="ok"){loadTickets();return}
      if(m.t==="tk"){loadTickets();return}
      if(m.t==="chat"){syncChatOn();syncAiq();return}
      if(m.t==="access"){accCheck(true);return}
      if(m.t==="bcast"){bcCheck(true);return}
      if(m.t==="typing"&&window.tkTyping)tkTyping(m.id)};
    ws.onclose=()=>{clearInterval(ping);ws=null;if(!document.hidden&&CV_USER_ID){timer=setTimeout(open,Math.min(30000,1500*2**retry++))}};
    ws.onerror=()=>{};
  }
  function update(){const p=page();if(ws&&ws.readyState===1&&p!==sent){sent=p;ws.send(JSON.stringify({t:"pg",page:p}))}}
  const mo=new MutationObserver(update);document.querySelectorAll(".view").forEach(v=>mo.observe(v,{attributes:true,attributeFilter:["class"]}));
  window.presenceUpdate=update;
  document.addEventListener("visibilitychange",()=>{if(document.hidden)close();else open()});
  window.addEventListener("pagehide",close);
  window.presenceRestart=()=>{close();retry=0;open()};
  window.presenceSend=o=>{if(ws&&ws.readyState===1)ws.send(JSON.stringify(o))};
  setTimeout(open,1200);setInterval(()=>{if(!ws)open()},20000);
})();

$("editNameSave").addEventListener("click",()=>{
  PROFILE.name=$("editNameInput").value.trim();ls("ssh-profile",JSON.stringify(PROFILE));udPush();
  $("editNameDlg").close();renderProfilo();
});
$("all").addEventListener("click",e=>{const b=e.target.closest("[data-del]");if(!b)return;E=E.filter(x=>x.id!==b.dataset.del);save();render()});
document.querySelector("nav").addEventListener("click",e=>{const b=e.target.closest("button[data-v]");if(!b)return;
  document.querySelectorAll("nav button[data-v]").forEach(x=>x.setAttribute("aria-current",x===b));$("settBtn").removeAttribute("aria-current");
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id==="v-"+b.dataset.v));viewAnim($("v-"+b.dataset.v));window.scrollTo(0,0);
  $("subjSheet").hidden=true;
  if(b.dataset.v==="chat"){suggCache=null;if(!CHAT.length)renderChat();arcoShow();sizeChatArea();syncAiq()}
  if(b.dataset.v==="reg")renderReg();});

["sync","gcGo"].forEach(k=>$(k).addEventListener("click",()=>{gcid()?gcSync(true):openKey()}));
$("kno")?.addEventListener("click",()=>$("dlg").close());

// --- quaderno, chat, tema, backup ---
$("nf").addEventListener("submit",e=>{e.preventDefault();const b=$("n_b").value.trim();if(!b)return;
  HW.push({id:Date.now().toString(36),m:$("n_m").value,d:$("n_d").value||"",b,done:false});saveHW();
  $("n_d").value="";$("n_dBtn").textContent="Nessuna data";$("n_dBtn").classList.add("placeholder");
  $("n_m").value="";$("n_mBtn").textContent="—";$("n_mBtn").classList.add("placeholder");
  $("n_b").value="";renderNotes()});
$("note").addEventListener("click",e=>{const b=e.target.closest("[data-delnote]");if(!b)return;
  HW=HW.filter(n=>n.id!==b.dataset.delnote);saveHW();renderNotes()});
$("note").addEventListener("change",e=>{const b=e.target.closest("[data-donehw]");if(!b)return;
  const it=HW.find(n=>n.id===b.dataset.donehw);if(it){it.done=b.checked;saveHW();renderNotes()}});
$("cf").addEventListener("submit",e=>{e.preventDefault();const t=$("c_in").value.trim();if(!t||chatBusy())return;{const q=aiQuota();if(q.off||aiWords(t)>q.words||(!q.unl&&q.left<=0)){renderAiq();return}}$("c_in").value="";$("c_in").style.height="";askBot(t)});
// Altezza della casella di scrittura: misurata su una copia nascosta, così la casella vera non
// si "schiaccia" a ogni lettera (su iPad faceva saltare giù la barra mentre scrivevi).
// La pagina si ricalcola solo quando l'altezza cambia davvero (a capo in più o in meno).
const cInMirror=(()=>{const m=document.createElement("textarea");m.setAttribute("aria-hidden","true");m.tabIndex=-1;m.rows=1;
  Object.assign(m.style,{position:"absolute",left:"-9999px",top:"0",visibility:"hidden",height:"0",minHeight:"0",overflow:"hidden",pointerEvents:"none"});document.body.appendChild(m);return m})();
function fitChatInput(){const t=$("c_in"),cs=getComputedStyle(t);
  for(const k of ["width","fontSize","fontFamily","fontWeight","lineHeight","letterSpacing","paddingTop","paddingBottom","paddingLeft","paddingRight","borderTopWidth","borderBottomWidth","boxSizing","wordBreak","whiteSpace"])cInMirror.style[k]=cs[k];
  const bd=cs.boxSizing==="border-box"?(parseFloat(cs.borderTopWidth)||0)+(parseFloat(cs.borderBottomWidth)||0):0;
  cInMirror.value="";const one=cInMirror.scrollHeight;cInMirror.value=t.value;const need=cInMirror.scrollHeight;
  // finché sta su una riga resta l'altezza normale; poi cresce fino a 120px
  const h=need>one+2?Math.min(120,need+bd)+"px":"";
  if(t.style.height!==h){t.style.height=h;requestAnimationFrame(()=>sizeChatArea())}}
$("c_in").addEventListener("input",()=>{renderAiq();fitChatInput()});
$("c_in").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("cf").requestSubmit()}});
$("cNew").addEventListener("click",()=>{if(!CHAT.length)return;newChat()});
$("cHist").addEventListener("click",()=>{renderChatHistList();try{$("chatHistDlg").showModal()}catch(e){$("chatHistDlg").setAttribute("open","")}});
$("chatHistNew").addEventListener("click",()=>{if(CHAT.length)newChat();$("chatHistDlg").close()});
$("chatHistClose").addEventListener("click",()=>$("chatHistDlg").close());
function chatHistClick(e){
  const del=e.target.closest("[data-delchat]");
  if(del){
    if((CHAT[CHAT.length-1]||{}).pending&&activeChatId===del.dataset.delchat)return;
    CHATS=CHATS.filter(c=>c.id!==del.dataset.delchat);
    if(!CHATS.length){newChat();return}
    if(activeChatId===del.dataset.delchat){activeChatId=CHATS[0].id;CHAT=curChat().msgs;renderChat()}
    saveChats();renderChatHistList();return;
  }
  const op=e.target.closest("[data-open]");if(!op)return;
  switchChat(op.dataset.open);$("chatHistDlg").close();
}
$("chatHistList").addEventListener("click",chatHistClick);
$("chatSideList").addEventListener("click",chatHistClick);

$("chatlog").addEventListener("click",e=>{
  const q=e.target.closest("[data-q]");if(q){askBot(q.dataset.q);return}
  const cp=e.target.closest("[data-copy]");if(cp){const m=CHAT[+cp.dataset.copy];if(m&&navigator.clipboard)navigator.clipboard.writeText(mdPlain(m.text)).then(()=>{const o=cp.innerHTML;cp.innerHTML=svgI('<path d="m5 12.5 4.5 4.5L19 7.5"/>',2.4)+"Copiata";setTimeout(()=>{if(cp.isConnected)cp.innerHTML=o},1500)}).catch(()=>{});return}
  if(e.target.closest("[data-retry]")){const u=CHAT[CHAT.length-2];if(!u||u.role!=="user")return;CHAT.splice(-2);chatSeen.n=CHAT.length;askBot(u.text)}
});
$("settBtn").addEventListener("click",()=>{
  document.querySelectorAll("nav button[data-v]").forEach(x=>x.setAttribute("aria-current","false"));
  document.querySelectorAll(".view").forEach(v=>v.classList.toggle("on",v.id==="v-sett"));viewAnim($("v-sett"));
  $("settBtn").setAttribute("aria-current","true");
  window.scrollTo(0,0);renderWeek();$("subjSheet").hidden=true});
window.addEventListener("resize",()=>{if($("v-sett")?.classList.contains("on"))sizeWeekGrid();if($("v-chat")?.classList.contains("on"))sizeChatArea()});
function openSubjectOrChoice(m){
  const combo=COMBINED_SUBJ[m];
  if(!combo){openSubjectPage(m);return}
  $("subjChoiceTxt").textContent=`Questo blocco dell'orario è condiviso tra ${combo[0]} e ${combo[1]}.`;
  $("subjChoiceBtns").innerHTML=combo.map(p=>`<button class="ghost" type="button" data-pick="${esc(p)}">${esc(p)}</button>`).join("");
  try{$("subjChoice").showModal()}catch(e){$("subjChoice").setAttribute("open","")}
}
$("subjChoice").addEventListener("click",e=>{
  if(e.target===$("subjChoice")){$("subjChoice").close();return}
  const b=e.target.closest("[data-pick]");if(!b)return;
  $("subjChoice").close();openSubjectPage(b.dataset.pick);
});
$("grid").addEventListener("click",e=>{const bd=e.target.closest(".cbadge");if(bd){e.stopPropagation();openDayList(bd.dataset.day,bd.dataset.sm);return}const b=e.target.closest(".cell");if(!b)return;openSubjectOrChoice(b.dataset.m)});
$("list").addEventListener("click",e=>{const b=e.target.closest(".b[data-m]");if(!b)return;openSubjectOrChoice(b.dataset.m)});
$("soon").addEventListener("click",e=>{const b=e.target.closest(".ev");if(!b||e.target.closest("a"))return;document.querySelector('nav button[data-v="agenda"]').click()});
$("subjBack").addEventListener("click",()=>{$("subjSheet").hidden=true});
function getGradesBySubject(){
  let G=(GC.grades||[]).concat(CV.grades||[]).filter(g=>g.v!=null);
  if(votiTerm!=="ALL")G=G.filter(g=>termOf(g.d)===votiTerm);
  const by={};G.forEach(g=>(by[g.m]=by[g.m]||[]).push(g));
  return{G,by};
}
// Il pentamestre non ancora iniziato: pulsante attenuato con lucchetto e data d'inizio,
// al tocco un avviso invece di aprire un periodo vuoto
function pentStart(){try{return termWindows().P.start}catch(e){return null}}
function pentLocked(){const st=pentStart();return !!st&&iso(new Date())<st}
function termSegHTML(){
  if(votiTerm==="P"&&pentLocked())votiTerm="T";
  const lk=pentLocked(),f=d=>{const x=new Date(d+"T12:00");return x.getDate()+" "+MESI_FULL[x.getMonth()].toLowerCase()};
  return `<div class="seg seg3" id="termSeg" role="group" aria-label="Periodo">
    <button type="button" data-term="T" aria-pressed="${votiTerm==="T"}">Trimestre</button>
    ${lk?`<button type="button" data-term="P" class="tlock" aria-pressed="false" aria-disabled="true" title="Inizia il ${f(pentStart())}" aria-label="Pentamestre, inizia il ${f(pentStart())}">${'<svg class="tlk" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="5" y="11" width="14" height="9.5" rx="2.5"/><path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3"/></svg>'}Pentamestre</button>`:`<button type="button" data-term="P" aria-pressed="${votiTerm==="P"}">Pentamestre</button>`}
    <button type="button" data-term="ALL" aria-pressed="${votiTerm==="ALL"}">Tutto l'anno</button>
  </div>`;
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-term]");if(!b)return;
  if(b.getAttribute("aria-disabled")==="true"){const x=new Date(pentStart()+"T12:00");hubToast(`Il pentamestre non è ancora iniziato: parte il ${x.getDate()} ${MESI_FULL[x.getMonth()].toLowerCase()}.`,b);return}
  votiTerm=b.dataset.term;
  const wasOpenM=!$("subjSheet").hidden&&$("subjBody").dataset.m;
  renderVoti();renderConsigli();renderReg();renderPagella();
  if(wasOpenM)openSubjectPage(wasOpenM);
});
// avviso breve che compare vicino al pulsante toccato (o in basso) e sparisce da solo
function hubToast(msg,near){let t=$("hubToast");if(!t){t=document.createElement("div");t.id="hubToast";t.className="htoast";t.setAttribute("role","status");t.setAttribute("aria-live","polite");document.body.appendChild(t)}
  t.textContent=msg;const r=near&&near.getBoundingClientRect();
  if(r){const w=Math.min(340,innerWidth-24);t.style.width=w+"px";t.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+"px";t.style.top=(r.bottom+10)+"px";t.style.bottom="auto"}
  else{t.style.cssText=""}
  t.classList.remove("on");void t.offsetWidth;t.classList.add("on");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("on"),2800)}
// --- Grafico andamento voti -------------------------------------------------
// Disegnato in pixel reali (niente deformazioni su schermi larghi), asse del
// tempo vero (voti distanziati per data), curva che passa esattamente dai voti, linea del 6,
// linea della media progressiva, animazione d'ingresso e tooltip che segue il dito.
function gradeChartHTML(asc){
  if(asc.length<2)return "";
  const data=asc.map(g=>({v:+g.v,d:String(g.d).slice(0,10),t:g.tipo||"",s:g.show||String(g.v)}));
  const vs=data.map(x=>x.v),mean=vs.reduce((a,b)=>a+b,0)/vs.length;
  const best=Math.max(...vs),worst=Math.min(...vs),last=vs[vs.length-1],prev=vs[vs.length-2];
  const f=v=>(Math.round(v*100)/100).toString().replace(".",",");
  const delta=last-prev;
  return `<div class="gcwrap">
    <div class="gcstats">
      <div><span>Media</span><b class="gtx" style="--gc:${gcol(mean)}">${f(mean)}</b></div>
      <div><span>Ultimo <em class="${delta>0?"up":delta<0?"down":"flat"}">${delta>0?"▲":delta<0?"▼":"="}${delta?" "+f(Math.abs(delta)):""}</em></span><b class="gtx" style="--gc:${gcol(last)}">${f(last)}</b></div>
      <div><span>Migliore</span><b class="gtx" style="--gc:${gcol(best)}">${f(best)}</b></div>
      <div><span>Peggiore</span><b class="gtx" style="--gc:${gcol(worst)}">${f(worst)}</b></div>
    </div>
    <div class="gchart" tabindex="0" role="img" aria-label="Andamento di ${data.length} voti, media ${f(mean)}" data-g='${esc(JSON.stringify(data))}'></div>
    <div class="gclegend"><span><i class="lg1"></i>Voti</span><span><i class="lg2"></i>Media progressiva</span><span><i class="lg3"></i>Sufficienza</span></div>
  </div>`;
}
function initGradeCharts(root){
  (root||document).querySelectorAll(".gchart[data-g]").forEach(el=>{
    if(el._gc)return;el._gc=1;
    let data=[];try{data=JSON.parse(el.dataset.g)}catch(e){return}
    let first=true;
    const draw=()=>{const w=Math.round(el.clientWidth);if(!w||w===el._w)return;el._w=w;drawGradeChart(el,data,first);first=false};
    draw();
    if(window.ResizeObserver){const ro=new ResizeObserver(()=>draw());ro.observe(el)}
  });
}
function drawGradeChart(el,data,animate){
  const W=el.clientWidth,H=W<520?224:268,L=4,R=26,T=30,B=26,iw=W-L-R,ih=H-T-B,pad=12; // pad: aria ai lati, così il primo e l'ultimo punto non toccano i bordi
  const ms=d=>Date.parse(d+"T12:00"),t0=ms(data[0].d),t1=ms(data[data.length-1].d),span=Math.max(864e5,t1-t0),day=span/864e5;
  // scala verticale: solo la parte che serve, sempre con il 6 dentro e numeri interi
  const vs=data.map(d=>d.v);let lo=Math.max(0,Math.min(5,Math.floor(Math.min(...vs)-.4))),hi=Math.min(10,Math.max(8,Math.ceil(Math.max(...vs)+.2)));
  const stepV=hi-lo>5?2:1;if(stepV===2&&(hi-lo)%2)lo>0?lo--:hi++;hi=Math.min(10,hi);
  const X=t=>L+pad+(iw-2*pad)*((t-t0)/span),Y=v=>T+ih*(1-(v-lo)/(hi-lo)),n1=x=>x.toFixed(1),px=y=>Math.round(y)+.5;
  const pts=data.map((d,i)=>({...d,x:X(ms(d.d)),y:Y(d.v),i}));
  for(let k=1;k<pts.length;k++)if(pts[k].x-pts[k-1].x<9)pts[k].x=pts[k-1].x+9; // voti dello stesso giorno affiancati
  const over=pts[pts.length-1].x-(L+iw-pad);if(over>0)pts.forEach((p,k)=>{p.x-=over*k/(pts.length-1)});
  let sum=0;const run=pts.map((p,k)=>{sum+=p.v;return{x:p.x,y:Y(sum/(k+1)),v:sum/(k+1)}});
  // curva monotona (Fritsch–Carlson): passa esattamente dai voti, senza rimbalzi oltre i valori veri
  const smooth=P=>{
    if(P.length<3)return "M"+P.map(p=>n1(p.x)+","+n1(p.y)).join("L");
    const n=P.length,dx=[],m=[],tg=[];
    for(let k=0;k<n-1;k++){dx[k]=P[k+1].x-P[k].x||1e-6;m[k]=(P[k+1].y-P[k].y)/dx[k]}
    tg[0]=m[0];tg[n-1]=m[n-2];
    for(let k=1;k<n-1;k++)tg[k]=m[k-1]*m[k]<=0?0:(3*(dx[k-1]+dx[k]))/((2*dx[k]+dx[k-1])/m[k-1]+(dx[k]+2*dx[k-1])/m[k]);
    let d="M"+n1(P[0].x)+","+n1(P[0].y);
    for(let k=0;k<n-1;k++){const h=dx[k]/3;d+=`C${n1(P[k].x+h)},${n1(P[k].y+tg[k]*h)} ${n1(P[k+1].x-h)},${n1(P[k+1].y-tg[k+1]*h)} ${n1(P[k+1].x)},${n1(P[k+1].y)}`}
    return d};
  const line=smooth(pts),base=n1(T+ih),area=line+`L${n1(pts[pts.length-1].x)},${base}L${n1(pts[0].x)},${base}Z`;
  let grid="";for(let v=lo;v<=hi;v+=stepV)grid+=`<line x1="${L}" x2="${L+iw}" y1="${px(Y(v))}" y2="${px(Y(v))}" class="gcgrid${v===lo?" gcbase":""}"/><text x="${W-2}" y="${n1(Y(v)+4)}" class="gcy${v===6?" gc6":""}">${v}</text>`;
  if(stepV===2&&lo%2)grid+=`<text x="${W-2}" y="${n1(Y(6)+4)}" class="gcy gc6">6</text>`;
  // asse del tempo: mesi interi, oppure date precise quando i voti sono vicini
  const xl=[],gapX=W<520?40:52;
  if(day>45){let c=new Date(new Date(t0).getFullYear(),new Date(t0).getMonth()+1,1);while(+c<=t1){const x=X(+c);if(x>L+pad+18&&(!xl.length||x-xl[xl.length-1].x>=gapX)&&x<L+iw-16)xl.push({x,l:MESI[c.getMonth()],g:1});c=new Date(c.getFullYear(),c.getMonth()+1,1)}
    if(!xl.length||xl[0].x-L>=gapX+6)xl.unshift({x:L,l:MESI[new Date(t0).getMonth()]})}
  else{const k=Math.max(2,Math.min(4,Math.floor(iw/84),Math.floor(day)+1));for(let q=0;q<k;q++){const t=t0+span*q/(k-1),d=new Date(t);xl.push({x:X(+t),l:d.getDate()+" "+MESI[d.getMonth()],a:q===0?"start":q===k-1?"end":"middle",g:q>0&&q<k-1})}}
  const xlab=xl.map(m=>`${m.g?`<line x1="${px(m.x)}" x2="${px(m.x)}" y1="${T}" y2="${T+ih+5}" class="gcv"/>`:""}<text x="${n1(m.g&&!m.a?m.x+5:m.a==="start"?L:m.x)}" y="${H-6}" class="gcx" style="text-anchor:${m.a||"start"}">${m.l}</text>`).join("");
  const y6=px(Y(6)),uid="gc"+Math.random().toString(36).slice(2,7),last=pts[pts.length-1];
  const dots=pts.map(p=>`<g class="gcdot" style="--d:${(.35+.5*(p.x-L)/iw).toFixed(2)}s"><circle cx="${n1(p.x)}" cy="${n1(p.y)}" r="${p===last?5.5:4.5}" fill="${gcol(p.v)}"/></g>`).join("");
  el.innerHTML=`<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" class="${animate&&!reduced()?"gcanim":""}">
    <defs><linearGradient id="${uid}a" gradientUnits="userSpaceOnUse" x1="0" y1="${T}" x2="0" y2="${T+ih}"><stop offset="0" stop-color="var(--ink)" stop-opacity=".13"/><stop offset="1" stop-color="var(--ink)" stop-opacity="0"/></linearGradient>
      <clipPath id="${uid}c"><rect class="gcrev" x="0" y="0" width="${W}" height="${H}"/></clipPath></defs>
    ${grid}${xlab}
    <line x1="${L}" x2="${L+iw}" y1="${y6}" y2="${y6}" class="gcsix"/>
    <g clip-path="url(#${uid}c)"><path d="${area}" fill="url(#${uid}a)"/><path d="${smooth(run)}" class="gcrun"/><path d="${line}" class="gcline"/></g>
    <line class="gcguide" x1="0" x2="0" y1="${T-6}" y2="${T+ih}" opacity="0"/>
    ${dots}<circle class="gcfocus" r="8.5" cx="0" cy="0" opacity="0"/>
  </svg><div class="gctip" hidden></div>`;
  const svg=el.querySelector("svg"),tip=el.querySelector(".gctip"),guide=el.querySelector(".gcguide"),focus=el.querySelector(".gcfocus");
  let cur=-1,off=0;
  const show=k=>{
    if(k<0||k>=pts.length)return;clearTimeout(off);if(k===cur&&!tip.hidden)return;cur=k;const p=pts[k],first=tip.hidden;
    guide.setAttribute("x1",px(p.x));guide.setAttribute("x2",px(p.x));guide.setAttribute("opacity","1");
    focus.setAttribute("cx",p.x);focus.setAttribute("cy",p.y);focus.style.stroke=gcol(p.v);focus.setAttribute("opacity","1");
    const dd=new Date(p.d+"T12:00");
    tip.innerHTML=`<b class="gtx" style="--gc:${gcol(p.v)}">${esc(String(p.s).replace(".",","))}</b><span>${esc(dd.getDate()+" "+MESI[dd.getMonth()])}${p.t?" · "+esc(p.t):""}<br>media ${run[k].v.toFixed(2).replace(".",",")}</span>`;
    // il riquadro sta sempre in alto: il dito non lo copre
    tip.hidden=false;if(first){tip.style.transition="none"}
    const tw=tip.offsetWidth;tip.style.transform=`translate(${Math.max(0,Math.min(W-tw,p.x-tw/2)).toFixed(1)}px,-12px)`;if(first){tip.offsetWidth;tip.style.transition=""}
  };
  const hide=()=>{cur=-1;tip.hidden=true;guide.setAttribute("opacity","0");focus.setAttribute("opacity","0")};
  const nearest=e=>{const r=svg.getBoundingClientRect(),x=e.clientX-r.left;let bi=0,bd=1e9;pts.forEach((p,k)=>{const d=Math.abs(p.x-x);if(d<bd){bd=d;bi=k}});return bi};
  svg.addEventListener("pointermove",e=>{if(e.pointerType==="mouse"||e.buttons)show(nearest(e))});
  svg.addEventListener("pointerdown",e=>show(nearest(e)));
  ["pointerup","pointercancel"].forEach(t=>svg.addEventListener(t,e=>{if(e.pointerType!=="mouse"){clearTimeout(off);off=setTimeout(hide,1800)}}));
  svg.addEventListener("pointerleave",e=>{if(e.pointerType==="mouse")hide()});
  el.onkeydown=e=>{if(e.key==="ArrowRight"||e.key==="ArrowLeft"){e.preventDefault();show(Math.max(0,Math.min(pts.length-1,(cur<0?pts.length-1:cur+(e.key==="ArrowRight"?1:-1)))))}};
  el.onblur=hide;
}
function openSubjectPage(m){
  const{by}=getGradesBySubject();
  const raw=by[m]||[];
  const list=raw.slice().sort((x,y)=>String(y.d).localeCompare(String(x.d)));
  const asc=raw.slice().sort((x,y)=>String(x.d).localeCompare(String(y.d)));
  const a=list.length?avg(list):null;
  const tr=list.length?trendOf(raw):null;
  const TR={up:["▲","up","in crescita"],down:["▼","down","in calo"],flat:["→","flat","stabile"]};
  const t=tr&&TR[tr];
  const shared=SHARED_SLOT[m];
  const nl=nextLesson(shared||m);
  const nlTxt=nl?`${nl.k===0?"Oggi":nl.k===1?"Domani":N[nl.di]}, ${nl.a}–${nl.b}${shared?" (slot condiviso)":""}`:"Nessuna lezione in programma";
  const ore=shared?"Variabile":(WEEKMIN[m]?String(Math.round(WEEKMIN[m]/60)):"—");
  const pct=list.length?Math.max(0,Math.min(1,a/10)):0,ringOff=RINGC*(1-pct),ringColor=list.length?gcol(a):"var(--line)";
  let advice;
  if(!list.length)advice="Non ci sono ancora voti per questa materia: appena arrivano da Classroom o ClasseViva, qui trovi un consiglio su cosa ripassare.";
  else if(a<6)advice="La media è sotto il 6: vale la pena ripassare gli argomenti di base e fare qualche esercizio in più prima della prossima verifica.";
  else if(tr==="down")advice="Gli ultimi voti sono più bassi dei precedenti: un ripasso extra questa settimana può aiutare a invertire la tendenza.";
  else if(a>=8)advice="Media solida: qui puoi permetterti di andare un po' più spedito e dedicare tempo alle materie più deboli.";
  else advice="Andamento regolare: continua così, senza cali di attenzione prima delle verifiche.";
  $("subjBody").dataset.m=m;
  $("subjBody").innerHTML=`
    <div class="subjhead"><div class="subjdot" style="background:${C[m]}">${subjIcon(m)}</div><div><h1>${esc(m)}</h1><span>${esc(TEACH[m]||"")}${TEACH[m]?" · ":""}${SIBLING[m]?`stesso slot di ${esc(SIBLING[m])}`:(m==="Educazione civica"?"insegnamento trasversale":`${ore} ore/sett.`)}</span></div></div>
    ${termSegHTML()}
    <div class="avg"><div class="ring-wrap"><svg viewBox="0 0 120 120"><circle class="ring-bg" cx="60" cy="60" r="52" stroke-width="12" fill="none"/><circle class="ring-fg" cx="60" cy="60" r="52" stroke-width="12" fill="none" stroke="${ringColor}" stroke-dasharray="${RINGC}" stroke-dashoffset="${ringOff}" transform="rotate(-90 60 60)"/><path class="ring6" d="M60 1.5v13" transform="rotate(216 60 60)"/></svg><div class="ring-num">${list.length?a.toFixed(2).replace(".",","):"—"}</div></div><div><div class="avglbl">Media di ${esc(m)}</div><div class="src">${list.length?`${list.length} vot${list.length>1?"i":"o"}`:"nessun voto"}${t?` · ${t[2]} ${t[0]}`:""}</div></div></div>
    <div class="kv">
      <div class="card"><b style="font-size:16px">${esc(nlTxt)}</b><span>Prossima lezione</span></div>
      <div class="card"><b${shared?' style="font-size:16px"':""}>${ore}</b><span>Ore a settimana${shared?" (decise di volta in volta)":""}</span></div>
    </div>
    <h2 style="margin-top:22px">Andamento</h2>
    <div class="gccard">${gradeChartHTML(asc)||`<p class="empty" style="margin:0">Serve almeno un altro voto per vedere l'andamento nel tempo.</p>`}</div>
    <div class="adv info" style="margin-top:14px"><i></i><div><strong>Come andare meglio</strong><span>${esc(advice)}</span></div></div>
    <h2 style="margin-top:22px">Voti</h2>
    <div class="up">${list.length?list.map((g,i)=>gradeCard(g,false,i)).join(""):`<p class="empty">Nessun voto registrato per ${esc(m)}${votiTerm!=="ALL"?" in questo periodo":""}.</p>`}</div>`;
  $("subjSheet").hidden=false;$("subjSheet").scrollTop=0;
  requestAnimationFrame(()=>initGradeCharts($("subjBody")));
}
// --- Registro: assenze, circolari e note, lette da ClasseViva (via bridge) ---
// Codici osservati per questa scuola (dal bridge reale): "ABA0" = assenza per
// l'intera giornata, "ABR0"/"ABR1" = assenza breve (ritardo o uscita anticipata,
// ClasseViva non li distingue sempre col codice: guardiamo anche la descrizione).
function absType(a){
  const c=String(a&&a.k||"").toUpperCase(),n=String(a&&a.n||"").toLowerCase();
  if(n.includes("uscita"))return"usc";
  if(n.includes("ritardo"))return"rit";
  if(c.startsWith("ABA"))return"ass";
  if(c.startsWith("ABR"))return"rit";
  return"ass";
}
function absLabel(t){return t==="rit"?"Ritardo":t==="usc"?"Uscita anticipata":"Assenza"}
// ClasseViva segna assente chiunque finché non passa il badge all'ingresso: un'assenza di oggi
// non giustificata si mostra solo dalle 9:30 (prima potrebbe essere solo il badge non ancora passato),
// e mai se oggi c'è già un ritardo o un'uscita anticipata (vuol dire che eri a scuola).
function absPending(a){
  const t=iso(new Date());
  if(!a||a.just||absType(a)!=="ass"||a.d!==t)return false;
  if((CV.absences||[]).some(x=>x!==a&&x.d===t&&absType(x)!=="ass"))return true;
  const n=new Date();return n.getHours()*60+n.getMinutes()<9*60+30; // prima delle 9:30
}
function ABS(){return (CV.absences||[]).filter(a=>!absPending(a))}
// "1 ritardo da giustificare", "2 assenze e 1 ritardo da giustificare"...
function warnText(list){
  const c={ass:0,rit:0,usc:0};list.forEach(a=>c[absType(a)]++);
  const W={ass:["assenza","assenze"],rit:["ritardo","ritardi"],usc:["uscita anticipata","uscite anticipate"]};
  const p=["ass","rit","usc"].filter(k=>c[k]).map(k=>`${c[k]} ${W[k][c[k]>1?1:0]}`);
  return p.length>1?p.slice(0,-1).join(", ")+" e "+p.at(-1):p[0]||"";
}
function fmtPeriodRange(p){return `${fmt(p.start)} – ${fmt(p.end)}`}
// Le assenze sono sempre nel passato: rel() (fatta per l'agenda, solo futuro/oggi)
// darebbe frasi assurde tipo "tra -9 giorni", quindi usiamo questa variante.
function relPast(s){
  const a=new Date(todayIso+"T12:00"),b=new Date(s+"T12:00"),d=Math.round((a-b)/864e5);
  return d===0?"oggi":d===1?"ieri":d>0&&d<7?`${d} giorni fa`:`${b.getDate()} ${MESI[b.getMonth()]}`;
}
function absRow(a){
  const t=absType(a),color=t==="ass"?"var(--red)":"#f5a623";
  const sub=a.just?(a.n?esc(a.n):"Giustificata"):`<span class="pillwarn">Da giustificare</span>${a.n?" · "+esc(a.n):""}`;
  return `<div class="ev" id="absrow-${esc(a.id)}"><i class="dot" style="background:${color}"></i><div><strong>${esc(absLabel(t))}</strong><span>${sub}</span></div><div class="when">${relPast(a.d)}<small>${fmt(a.d)}</small></div></div>`;
}
// Mesi dall'inizio dell'anno scolastico (settembre) fino al mese corrente incluso:
// non mostriamo mesi futuri, di cui non abbiamo ancora dati di presenza reali.
function schoolYearMonths(){
  const y=schoolYearStartYear(),today=new Date();
  const months=[];
  let cur=new Date(y,8,1);
  const cap=new Date(today.getFullYear(),today.getMonth(),1);
  while(cur<=cap){months.push(new Date(cur));cur=new Date(cur.getFullYear(),cur.getMonth()+1,1)}
  return months;
}
// Giorno di lezione vero: dentro l'anno scolastico, non festivo e con almeno un'ora nell'orario della classe.
function isLessonDay(ds){if(noSchool(ds))return false;const i=(new Date(ds+"T12:00").getDay()+6)%7,any=D.some(x=>x&&x.length);return any?!!(D[i]&&D[i].length):i<5}
function absByDate(){const m={};ABS().forEach(a=>{if(!m[a.d])m[a.d]=a});return m}
function calMonthHTML(monthDate,absMap,todayIsoStr){
  const y=monthDate.getFullYear(),mo=monthDate.getMonth();
  const daysInMonth=new Date(y,mo+1,0).getDate();
  const startOffset=(new Date(y,mo,1).getDay()+6)%7; // lunedì=0
  let cells="";
  for(let i=0;i<startOffset;i++)cells+='<div class="calday pad"></div>';
  for(let d=1;d<=daysInMonth;d++){
    const ds=`${y}-${String(mo+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
    const dow=new Date(y,mo,d).getDay();
    let cls="calday",rec=null;
    if(ds<=todayIsoStr)rec=absMap[ds]||null;
    const off=!rec&&noSchool(ds);
    if(!rec&&!isLessonDay(ds))cls+=off&&off!=="Domenica"&&dow&&(dow!==6||(D[5]&&D[5].length))?" weekend hol":" weekend";
    else if(ds>todayIsoStr)cls+=" future";
    else{cls+=rec?(absType(rec)==="ass"?" red":" orange"):" green"}
    cells+=`<div class="${cls}"${off&&cls.includes("hol")?` title="${esc(off)}"`:""}${rec?` data-absid="${esc(rec.id)}" role="button" tabindex="0"`:""}>${d}</div>`;
  }
  return `<div class="calmonth"><h3>${esc(MESI_FULL[mo])} ${y}</h3><div class="calwk"><span>L</span><span>M</span><span>M</span><span>G</span><span>V</span><span>S</span><span>D</span></div><div class="calgrid">${cells}</div></div>`;
}
function attendanceStats(){
  const todayIsoStr=iso(new Date());
  let schoolDays=0;
  schoolYearMonths().forEach(m=>{
    const y=m.getFullYear(),mo=m.getMonth(),dim=new Date(y,mo+1,0).getDate();
    for(let d=1;d<=dim;d++){
      const ds=`${y}-${String(mo+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
      if(ds>todayIsoStr)continue;
      if(isLessonDay(ds))schoolDays++;
    }
  });
  const assDays=ABS().filter(a=>absType(a)==="ass").length;
  const present=Math.max(0,schoolDays-assDays);
  return{schoolDays,present,pct:schoolDays?present/schoolDays:1};
}
function renderRegAss(){
  const box=$("reg-ass");if(!box)return;
  if(!CV.updated){box.innerHTML=emptyState("sync","Assenze in arrivo","Compariranno qui dopo la prima sincronizzazione con ClasseViva, insieme alla percentuale di frequenza e al calendario.");return}
  const stats=attendanceStats(),pct=stats.pct;
  // Il limite di legge è un terzo di assenze (pct minima ≈0,667): verde finché
  // si è lontani da quel limite, arancione solo quando ci si avvicina davvero.
  const ringOff=RINGC*(1-pct),ringColor=pct>=0.75?gcol(10):pct>=0.667?gcol(5.5):gcol(4); // verde scuro dei voti alti (≥8)
  const all=ABS().sort((x,y)=>String(y.d).localeCompare(String(x.d)));
  const inTerm=votiTerm==="ALL"?all:all.filter(a=>termOf(a.d)===votiTerm);
  const nAss=inTerm.filter(a=>absType(a)==="ass").length;
  const nRit=inTerm.filter(a=>absType(a)!=="ass").length;
  const nWarn=all.filter(a=>!a.just).length; // da giustificare: conta tutto l'anno, anche se si guarda un solo periodo
  const AF=fsGet("ass"),mot=a=>(a.n||"").trim()||"Senza motivo";
  const filtered=inTerm.filter(a=>(!AF.tipo.length||AF.tipo.includes(absType(a)))&&(AF.stato==="any"||(AF.stato==="warn")===!a.just)&&(!AF.mot.length||AF.mot.includes(mot(a))));
  if(AF.sort==="old")filtered.reverse();
  let advice;
  if(!all.length)advice="Non ci sono ancora assenze registrate: appena arrivano da ClasseViva, qui trovi un riepilogo.";
  else if(pct<0.667)advice="La frequenza si avvicina al limite di un terzo di assenze: vale la pena parlarne con i tuoi insegnanti prima che diventi un problema.";
  else if(pct<0.75)advice="La frequenza è un po' bassa: tienila d'occhio, ma sei ancora lontano dal limite di un terzo di assenze.";
  else if(nWarn>0)advice=`Hai ancora ${warnText(all.filter(a=>!a.just))} da giustificare: ricordati di farlo su ClasseViva prima che scada il tempo utile.`;
  else advice="Frequenza regolare e tutto giustificato: continua così.";
  const curNow=termOf(iso(new Date())),w=termWindows();
  box.innerHTML=`<div class="amain">
    <div class="avg"><div class="ring-wrap"><svg viewBox="0 0 120 120"><circle class="ring-bg" cx="60" cy="60" r="52" stroke-width="12" fill="none"/><circle class="ring-fg" cx="60" cy="60" r="52" stroke-width="12" fill="none" stroke="${ringColor}" stroke-dasharray="${RINGC}" stroke-dashoffset="${ringOff}" transform="rotate(-90 60 60)"/></svg><div class="ring-num${Math.round(pct*100)>=100?" ring-sm":""}">${Math.round(pct*100)}%</div></div><div><div class="avglbl">Frequenza</div><div class="src">${stats.present}/${stats.schoolDays} giorni di scuola finora</div></div></div>
    <div class="kv" style="grid-template-columns:1fr">
      <div class="card${curNow==="T"?" pcur":""}"><b style="font-size:16px">Trimestre</b><span>${fmtPeriodRange(w.T)}${curNow==="T"?" · in corso":""}</span></div>
      <div class="card${curNow==="P"?" pcur":""}"><b style="font-size:16px">Pentamestre</b><span>${fmtPeriodRange(w.P)}${curNow==="P"?" · in corso":""}</span></div>
    </div>
    <div class="kv">
      <div class="card"><b style="font-size:22px;color:var(--red)">${nAss}</b><span>Assenze</span></div>
      <div class="card"><b style="font-size:22px;color:#f5a623">${nRit}</b><span>Ritardi/uscite</span></div>
    </div>
    <div class="adv ${nWarn?"warn":"good"}"><i></i><div><strong>Come va</strong><span>${esc(advice)}</span></div></div>
    <div style="margin-top:18px">${termSegHTML()}</div>
    <div class="lhd" style="margin-top:10px"><h2>Elenco <span class="src">· ${filtered.length}${filtered.length!==inTerm.length?" di "+inTerm.length:""}</span></h2>${fbtnHTML("ass")}</div>
    <div class="up">${filtered.length?filtered.map(a=>absRow(a)).join(""):(fsCount("ass")?emptyState("filter","Nessuna assenza con questi filtri","",{sm:1,reset:"ass"}):emptyState("shield","Nessuna assenza in questo periodo","Presenza perfetta.",{sm:1,good:1}))}</div>
    </div><div class="aside">
    <h2 style="margin-top:22px">Calendario</h2>
    <div class="calkey"><span><i style="background:#30a46c"></i>presente</span><span><i style="background:var(--red)"></i>assenza</span><span><i style="background:#f5a623"></i>ritardo/uscita</span><span><i class="kh"></i>vacanza</span></div>
    ${schoolYearMonths().map(m=>calMonthHTML(m,absByDate(),iso(new Date()))).join("")}</div>`;
}
function renderRegCirc(){
  const box=$("reg-circ");if(!box)return;
  const list=(CV.notices||[]).slice().sort((x,y)=>String(y.d).localeCompare(String(x.d)));
  box.innerHTML=!CV.updated?emptyState("sync","Circolari in arrivo","Compariranno qui dopo la prima sincronizzazione con ClasseViva."):
    !list.length?emptyState("bell","Nessuna circolare","Quando la scuola pubblica una circolare, la trovi qui."):
    `<div class="up" style="margin-top:14px">${list.map(c=>`<div class="ev"><i class="dot" style="background:var(--accent)"></i><div><strong>${esc(c.title||"Circolare")}</strong><span>${c.cat?esc(c.cat):""}</span></div><div class="when">${fmt(c.d)}</div></div>`).join("")}</div>`;
}
function renderRegNote(){
  const box=$("reg-note");if(!box)return;
  const list=(CV.notes||[]).slice().sort((x,y)=>String(y.d).localeCompare(String(x.d)));
  box.innerHTML=!CV.updated?emptyState("sync","Note in arrivo","Compariranno qui dopo la prima sincronizzazione con ClasseViva."):
    !list.length?emptyState("shield","Nessuna nota disciplinare","Registro pulito: nessuna nota a tuo nome. Continua così.",{good:1}):
    `<div class="up" style="margin-top:14px">${list.map(n=>`<div class="ev"><i class="dot" style="background:var(--red)"></i><div><strong>${esc(n.k||"Nota")}</strong><span class="seltxt">${esc(n.n||"")}${n.author?" · "+esc(n.author):""}</span></div><div class="when">${fmt(n.d)}</div></div>`).join("")}</div>`;
}
function renderReg(){
  if(regTab==="ass")renderRegAss();
  else if(regTab==="note")renderRegNote();
  else if(regTab==="lez")renderRegLez();
  // "compiti" è già tenuto aggiornato da renderNotes(), chiamata da render() a ogni giro.
}
function renderOggiAbs(){
  const btn=$("oggiAbsBtn");if(!btn)return;
  if(!CV.updated||!ABS().length){btn.hidden=true;return}
  const stats=attendanceStats();
  const warn=ABS().filter(a=>!a.just),nWarn=warn.length;
  btn.hidden=false;
  $("oggiAbsB").textContent=`${Math.round(stats.pct*100)}% di frequenza`;
  $("oggiAbsSpan").textContent=nWarn?`${warnText(warn)} da giustificare`:"Tutto giustificato";
}
$("regSeg").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  regTab=b.dataset.t;document.querySelectorAll("#regSeg button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  $("reg-ass").hidden=regTab!=="ass";$("reg-lez").hidden=regTab!=="lez";$("reg-note").hidden=regTab!=="note";$("reg-compiti").hidden=regTab!=="compiti";
  renderReg();
});
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-regf]");if(!b)return;
  regFilter=b.dataset.regf;renderRegAss();
});
$("reg-ass").addEventListener("click",e=>{
  const cell=e.target.closest(".calday[data-absid]");if(!cell)return;
  const id=cell.dataset.absid;
  if(regFilter!=="all"){regFilter="all";renderRegAss();}
  requestAnimationFrame(()=>{
    const row=document.getElementById("absrow-"+id);if(!row)return;
    row.scrollIntoView({behavior:"smooth",block:"center"});
    row.classList.remove("flash");void row.offsetWidth;row.classList.add("flash");
    setTimeout(()=>row.classList.remove("flash"),1600);
  });
});
$("reg-ass").addEventListener("keydown",e=>{
  if(e.key!=="Enter"&&e.key!==" ")return;
  const cell=e.target.closest(".calday[data-absid]");if(!cell)return;
  e.preventDefault();cell.click();
});
$("oggiAbsBtn").addEventListener("click",()=>{document.querySelector('nav button[data-v="reg"]').click()});
// Classroom si aggiorna solo se è già stato collegato: altrimenti il pulsante porterebbe alla pagina di accesso di Google
$("syncAll").addEventListener("click",async()=>{if(connBusy)return;if(navigator.onLine===false){hubToast("Sei senza rete");return}
  connBusy=true;connPaint();const t=Date.now(),gc=!isParent()&&gcid()&&tok();let r=0;try{[r]=await Promise.all([cvSync(),gc?gcSync(false):0])}catch(e){}
  await new Promise(k=>setTimeout(k,Math.max(0,900-(Date.now()-t))));connBusy=false;connPaint();
  hubToast(r===2?"Novità scaricate":r===1?"Hai già gli ultimi dati":"Il server non risponde, riprova tra poco")});
let npT=0;$("nPrefs").addEventListener("change",e=>{const i=e.target.closest("[data-np]");if(!i)return;const P=nPrefs();P[i.dataset.np]=i.checked;ls("ssh-nprefs",JSON.stringify(P));clearTimeout(npT);npT=setTimeout(()=>pushSync(),500)});
$("notifAt").addEventListener("change",()=>{ls("ssh-pushat",$("notifAt").value);pushSync(+$("notifAt").value)});
$("notifTest").addEventListener("click",async()=>{const b=$("notifTest");b.disabled=true;
  try{const reg=await navigator.serviceWorker.ready,sub=await reg.pushManager.getSubscription(),r=await pushCall({sub:sub.toJSON(),act:"test"});
    if(r.status===429)hubToast("Hai già fatto diverse prove: riprova tra un'ora",b);else if(!r.ok)throw 0;else{let n=8;const t0=b.textContent,k=setInterval(()=>{b.textContent=n>0?`Chiudi l'app: arriva tra ${n--}…`:"Inviata";if(n<0){clearInterval(k);setTimeout(()=>{b.textContent=t0;b.disabled=false},2500)}},1000);b.textContent="Chiudi l'app: arriva tra 8…";n=7;return}
  }catch(e){hubToast("Non riesco a inviarla: riprova",b)}b.disabled=false});
$("notifHelp").addEventListener("click",()=>{const ua=navigator.userAgent;notifHelpRender(/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?"ios":/Android/.test(ua)?"android":"pc");try{$("notifDlg").showModal()}catch(e){$("notifDlg").setAttribute("open","")}});
$("notifSeg").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b)notifHelpRender(b.dataset.p)});
$("notifClose").addEventListener("click",()=>$("notifDlg").close());
$("notifOn").addEventListener("click",async()=>{
  if(!("Notification" in window)||pushBusy)return;
  if(nOn()){pushBusy=true;renderNotif();ls("ssh-push","0");await pushOff();pushBusy=false;renderNotif();return}
  const p=await Notification.requestPermission();if(p!=="granted"){renderNotif();return}
  ls("ssh-push","1");pushBusy=true;renderNotif();const ok=await pushSync();pushBusy=false;renderNotif();if(!ok)checkReminders()});
// Tocco su un cerchio della media (Voti, pagina materia): animazione di ridisegno e conteggio.
document.addEventListener("click",e=>{
  const w=e.target.closest&&e.target.closest(".ring-wrap");if(!w)return;
  const fg=w.querySelector(".ring-fg"),num=w.querySelector(".ring-num");if(!fg||!num)return;
  const target=+(fg.dataset.off||fg.getAttribute("stroke-dashoffset")),full=+fg.getAttribute("stroke-dasharray");
  fg.dataset.off=target;w.style.setProperty("--rc",fg.getAttribute("stroke"));
  const txt=num.dataset.txt||num.textContent;num.dataset.txt=txt;
  const val=parseFloat(txt.replace(",","."));
  w.classList.remove("tap");void w.offsetWidth;w.classList.add("tap");
  try{navigator.vibrate&&navigator.vibrate(8)}catch(_){}
  if(reduced()||!isFinite(val))return;
  fg.style.transition="none";fg.setAttribute("stroke-dashoffset",full);void fg.getBoundingClientRect();
  fg.style.transition="stroke-dashoffset 1.1s cubic-bezier(.22,1,.36,1)";fg.setAttribute("stroke-dashoffset",target);
  const dec=(txt.split(/[,.]/)[1]||"").length,t0=performance.now(),D=1000;cancelAnimationFrame(w._raf);
  const step=t=>{const k=Math.min(1,(t-t0)/D),ez=1-Math.pow(1-k,3);num.textContent=(val*ez).toFixed(dec).replace(".",",");if(k<1)w._raf=requestAnimationFrame(step);else num.textContent=txt};
  w._raf=requestAnimationFrame(step);
});
$("voti").addEventListener("click",e=>{const b=e.target.closest(".sr");if(!b)return;
  openSubjectPage(b.dataset.m)});
// Assegnazione manuale Storia/Filosofia per un singolo voto/compito del corso combinato
function assignSubj(id,to){
  SUBJ_OVERRIDE[id]=to;saveSubjOverride();
  reconcileSubj(GC);if(GC.updated)ls("ssh-gc",JSON.stringify(GC));
  reconcileSubj(CV);if(CV.updated)ls("ssh-cv",JSON.stringify(CV));
  const wasOpen=!$("subjSheet").hidden;
  render();
  if(wasOpen)openSubjectPage(comboOf(to)||to);
  if($("subjAskDlg").open)renderSubjAsk();
}
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-assign]");if(!b)return;
  assignSubj(b.dataset.assign,b.dataset.to);
});
// Pop-up automatico: appena c'è un VOTO del corso combinato Storia+Filosofia
// (da Classroom o da ClasseViva) non ancora assegnato, lo chiede subito invece
// di lasciarlo "in disordine" nella lista voti. Solo i voti: per avvisi,
// verifiche e compiti il testo di Classroom/ClasseViva di solito dice già
// chiaramente di quale materia si tratta, quindi niente pop-up né richiesta.
function pendingAmbiguous(){
  const grades=(GC.grades||[]).concat(CV.grades||[]).filter(g=>COMBINED_SUBJ[g.m]);
  return{grades};
}
function renderSubjAsk(){
  const{grades}=pendingAmbiguous();
  const items=grades.map(g=>({id:g.id,d:g.d,m:g.m,label:`Voto ${esc(g.show||g.v)} · ${esc(g.m)}${g.n?" · "+esc(g.n):""}`}));
  if(!items.length){try{$("subjAskDlg").close()}catch(e){$("subjAskDlg").removeAttribute("open")}return false}
  items.sort((a,b)=>String(b.d).localeCompare(String(a.d)));
  $("subjAskBody").innerHTML=items.map(it=>`<div class="nt"><time>${it.d?fmt(String(it.d).slice(0,10)):""}</time><p>${it.label}</p><div class="assignRow">Di che materia è?${(COMBINED_SUBJ[it.m]||[]).map(p=>`<button type="button" class="chip" data-assign="${esc(it.id)}" data-to="${esc(p)}">${esc(p)}</button>`).join("")}</div></div>`).join("");
  return true;
}
function maybeAskSubj(){
  if(isParent()||$("subjAskDlg").open)return;
  const{grades}=pendingAmbiguous();
  const ids=grades.map(it=>it.id);
  if(!ids.length)return;
  if(ids.every(id=>subjAskDismissed.has(id)))return;
  if(renderSubjAsk()){try{$("subjAskDlg").showModal()}catch(e){$("subjAskDlg").setAttribute("open","")}}
}
$("subjAskLater").addEventListener("click",()=>{
  const{grades}=pendingAmbiguous();
  grades.forEach(it=>subjAskDismissed.add(it.id));
  $("subjAskDlg").close();
});
$("votiSeg").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  votiTab=b.dataset.t;document.querySelectorAll("#votiSeg button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  $("voti-and").hidden=votiTab!=="and";$("voti-cons").hidden=votiTab!=="cons";$("voti-pag").hidden=votiTab!=="pag";if(votiTab==="pag")renderPagella()});
$("votiSearch").addEventListener("input",e=>{votiQuery=e.target.value;renderVoti()});
$("themeSeg").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  theme=b.dataset.t;ls("ssh-theme",theme);applyTheme();udPush();
  document.querySelectorAll("#themeSeg button").forEach(x=>x.setAttribute("aria-pressed",x===b))});
$("gcoff").addEventListener("click",async()=>{if(!await hubAsk({t:"Disconnettere Classroom?",b:"Corsi e compiti di Google Classroom spariscono da questo dispositivo. Puoi ricollegarlo quando vuoi.",ok:"Disconnetti"}))return;
  ls("ssh-gctok",null);GC={events:[],grades:[],updated:null};ls("ssh-gc",null);syncState="off";paintSync();render();connPaint()});
$("cvoff").addEventListener("click",async()=>{if(!await hubAsk({t:"Dimenticare i dati ClasseViva?",b:"Voti, assenze e agenda scaricati su questo dispositivo vengono cancellati e riscaricati alla prossima sincronizzazione.",ok:"Dimentica"}))return;
  CV={events:[],grades:[],absences:[],periods:[],notes:[],notices:[],updated:null};ls("ssh-cv",null);render()});
$("cvRegGo").addEventListener("click",async()=>{
  const cvUid=$("cvRegUid").value.trim(),cvPass=$("cvRegPass").value;
  if(!cvUid||!cvPass){hubSay("Inserisci nome utente e password di ClasseViva.");return}
  const btn=$("cvRegGo");btn.disabled=true;btn.textContent="Verifica…";
  try{
    const r=await fetch(CV_ACCT+"/cv",{method:"POST",headers:{"Content-Type":"application/json","x-hub-key":HK()},body:JSON.stringify({cvUid,cvPass})});
    const d=await r.json().catch(()=>({}));
    if(r.status===401&&d.error==="bad_credentials"){hubSay("Nome utente o password di ClasseViva non corretti.");return}
    if(r.status===409){hubSay("Questo ClasseViva è già collegato a un altro account XXV Hub.");return}
    if(r.status===429){hubSay("Troppi tentativi. Riprova più tardi.");return}
    if(!r.ok)throw new Error();
    ls("ssh-cvuname",cvUid);$("cvRegUid").value="";$("cvRegPass").value="";$("cvRegGo").closest("details").open=false;
    renderProfilo();cvWokenAt=0;cvWake();hubSay("Credenziali ClasseViva aggiornate.");
  }catch(e){hubSay("Non riesco a raggiungere il server in questo momento. Riprova.")}
  finally{btn.disabled=false;btn.textContent="Salva credenziali"}
});
$("cvRegOff").addEventListener("click",async()=>{
  if(!await hubAsk({t:"Uscire dall'account?",b:"Agenda, compiti e profilo restano salvati: li ritrovi al prossimo accesso.",ok:"Esci"}))return;
  signOutLocal(true);
});
// Esce da questo dispositivo: la sessione viene chiusa anche sul server (se c'è rete).
// Uscendo, sul dispositivo non resta niente dell'utente: si cancella tutto ciò che è suo (dati di
// ClasseViva e Classroom, chat con Arco, commenti AI, foto, note, classe e orario, preferenze personali)
// e restano solo le scelte del dispositivo (tema, cookie, tour già visto). Poi si ricarica da zero,
// così anche la memoria della pagina è pulita e dietro l'accesso non si vede niente di nessuno.
const DEVICE_KEYS=new Set(["ssh-theme","ssh-consent","ssh-consent-cat","ssh-consent-v","ssh-consent-at","ssh-feste","ssh-tour","ssh-fbcfg"]);
function wipeUserData(){try{Object.keys(localStorage).filter(k=>k.startsWith("ssh-")&&!DEVICE_KEYS.has(k)).forEach(k=>localStorage.removeItem(k));sessionStorage.clear()}catch(e){}}
function signOutLocal(serverToo,msg){
  if(serverToo&&CV_TOK)fetch(CV_ACCT+"/logout",{method:"POST",keepalive:true,headers:{"x-hub-key":CV_TOK}}).catch(()=>{});
  if(typeof pushOff==="function"&&PUSH_CAN)navigator.serviceWorker.getRegistration("/").then(r=>r&&r.pushManager.getSubscription()).then(s=>s&&s.unsubscribe()).catch(()=>{});
  CV_TOK="";CV_USER_ID="";wipeUserData();
  try{if(msg)sessionStorage.setItem("xh-msg",msg)}catch(e){}
  setTimeout(()=>location.reload(),serverToo?150:0);
}
try{const m=sessionStorage.getItem("xh-msg");if(m){sessionStorage.removeItem("xh-msg");setTimeout(()=>hubSay(m),600)}}catch(e){}
// Sessione scaduta o chiusa da un altro dispositivo (cambio password, account eliminato):
// si esce da qui e si chiede di accedere di nuovo.
let sessEndedShown=false;
function sessionEnded(){if(sessEndedShown||!CV_USER_ID)return;sessEndedShown=true;signOutLocal(false,"La sessione è scaduta o è stata chiusa: accedi di nuovo per continuare.")}
// Vecchie installazioni: la chiave permanente viene scambiata una volta con una sessione.
if(CV_USER_ID&&!CV_TOK)fetch(CV_ACCT+"/session",{method:"POST",headers:{"x-hub-key":CV_USER_ID}}).then(r=>r.ok?r.json():null).then(j=>{if(j&&j.token&&!CV_TOK&&CV_USER_ID){CV_TOK=j.token;ls("ssh-tok",CV_TOK);window.presenceRestart&&presenceRestart()}}).catch(()=>{});
// Schermata di accesso a tutto schermo: un dispositivo nuovo (non quello di
// Edoardo, non già collegato) la vede subito all'apertura e non può chiuderla
// senza prima collegare un account ClasseViva — niente dati mostrati "alla
// cieca" prima che l'identità sia nota.
function cvLoginNeeded(){return !CV_USER_ID||ls("ssh-acct")!=="1"}
function cvShowLoginIfNeeded(){
  if(cvLoginNeeded()&&!$("cvLoginDlg").open){auShow(CV_USER_ID?"auSignup":"auLogin");try{$("cvLoginDlg").showModal()}catch(e){$("cvLoginDlg").setAttribute("open","")}}
}
// Accesso con account XXV Hub. Alla creazione si collegano le credenziali
// ClasseViva (verificate dal server). Password dimenticata: si reimposta con
// le credenziali ClasseViva collegate all'account.
function auShow(id){["auLogin","auSignup","auReset","auGoogle"].forEach(x=>$(x).hidden=x!==id);$("auMsg").textContent="";
  const f=$(id).querySelector("input");if(f)setTimeout(()=>f.focus(),60)}
$("cvLoginDlg").addEventListener("cancel",e=>{if(cvLoginNeeded())e.preventDefault()});
$("auToSignup").addEventListener("click",()=>auShow("auSignup"));
$("auToReset").addEventListener("click",()=>{$("auREmail").value=$("auLEmail").value;auShow("auReset")});
$("auBack1").addEventListener("click",()=>auShow("auLogin"));
$("auBack2").addEventListener("click",()=>auShow("auLogin"));
$("auBack3").addEventListener("click",()=>{gTicket=null;auShow("auLogin")});
// --- Accesso con Google: redirect a Google e ritorno con un ID token (verificato dal server) ---
var gTicket=null,gSecTok=null;
function gStart(state){
  const n=[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,"0")).join("");
  try{sessionStorage.setItem("ssh-gnonce",n);localStorage.setItem("ssh-gnonce",n)}catch(e){}
  const p=new URLSearchParams({client_id:"402310944919-ie9nv4r8sharn4t1lh29shqdle4j57om.apps.googleusercontent.com",redirect_uri:location.origin+"/",response_type:"id_token",scope:"openid email profile",nonce:n,state,prompt:"select_account"});
  location.href="https://accounts.google.com/o/oauth2/v2/auth?"+p;
}
$("auGLogin").addEventListener("click",()=>gStart("xgl"));
$("auGSignup").addEventListener("click",()=>gStart("xgl"));
$("secG").addEventListener("click",()=>gStart(secMode==="pw"?"xgs-pw":"xgs-rv"));
async function gReturn(){
  const m=location.hash.match(/[#&]state=(xgl|xgs-pw|xgs-rv)(&|$)/);if(!m)return;
  const q=new URLSearchParams(location.hash.slice(1)),st=m[1];
  history.replaceState(null,"",location.pathname);
  let n=null;try{n=sessionStorage.getItem("ssh-gnonce")||localStorage.getItem("ssh-gnonce");sessionStorage.removeItem("ssh-gnonce");localStorage.removeItem("ssh-gnonce")}catch(e){}
  const idToken=q.get("id_token");
  if(st!=="xgl"){ // conferma identità per Sicurezza
    if(!idToken||!n||cvLoginNeeded())return;
    gSecTok={idToken,nonce:n};secOpen(st==="xgs-pw"?"pw":"reveal");secVerified();return;
  }
  if(!cvLoginNeeded())return;
  auShow("auLogin");try{$("cvLoginDlg").showModal()}catch(e){$("cvLoginDlg").setAttribute("open","")}
  if(!idToken||!n){$("auMsg").textContent=q.get("error")==="access_denied"?"Accesso con Google annullato.":"Accesso con Google non riuscito. Riprova.";return}
  const d=await auCall($("auGLogin"),"/google",{idToken,nonce:n});if(!d)return;
  if(d.needSignup){
    gTicket=d.ticket;$("auGEmail").textContent=d.email||"";$("auGName").value=d.given||"";$("auGSurname").value=d.family||"";
    auShow("auGoogle");return;
  }
  auDone(d);
}
$("auGGo").addEventListener("click",async()=>{
  const nm=$("auGName").value.trim(),sn=$("auGSurname").value.trim(),cvUid=$("auGCvUid").value.trim(),cvPass=$("auGCvPass").value;
  if(!nm||!sn){$("auMsg").textContent="Scrivi nome e cognome.";return}
  if(!cvUid||!cvPass){$("auMsg").textContent=AU_ERR.cv_missing;return}
  if(!gTicket){$("auMsg").textContent="Verifica scaduta: tocca di nuovo «Continua con Google».";return}
  const d=await auCall($("auGGo"),"/google/signup",{ticket:gTicket,name:nm+" "+sn,cvUid,cvPass,role:SU_ROLE});
  if(d){gTicket=null;auDone(d,cvUid)}
});
const AU_ERR={parents_off:"Al momento non si possono creare nuovi account da genitore o tutore.",role_is_student:"Queste sono credenziali ClasseViva da studente: per un account da genitore o tutore usa le tue credenziali da genitore (di solito il nome utente inizia con G), oppure scegli «Studente».",role_is_parent:"Queste sono credenziali ClasseViva da genitore: scegli «Genitore o tutore» qui sopra, oppure usa le credenziali da studente.",google_only:"Questo account usa l'accesso con Google: tocca «Continua con Google».",google_failed:"Verifica con Google non riuscita o scaduta. Riprova.",ticket:"Verifica scaduta: tocca di nuovo «Continua con Google».",name:"Scrivi nome e cognome.",bad_login:"Email o password non corrette.",bad_credentials:"Nome utente o password di ClasseViva non corretti.",email_taken:"Esiste già un account con questa email: accedi.",cv_taken:"Questo ClasseViva è già collegato a un altro account XXV Hub. Accedi con quello o reimposta la password. Se sei un genitore o tutore, scegli «Genitore o tutore» e usa le tue credenziali ClasseViva da genitore.",weak:"La password deve avere almeno 8 caratteri.",email:"Controlla l'indirizzo email.",name:"Scrivi nome e cognome.",cv_missing:"Inserisci le credenziali ClasseViva.",reset_failed:"Dati non corretti: controlla email e credenziali ClasseViva.",rate_limited:"Troppi tentativi. Riprova tra qualche minuto."};
async function auCall(btn,path,body){
  const old=btn.textContent;btn.disabled=true;btn.textContent="Attendi…";$("auMsg").textContent="";
  try{
    const r=await fetch(CV_ACCT+path,{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
    const d=await r.json().catch(()=>({}));
    if(!r.ok){$("auMsg").textContent=AU_ERR[d.error]||"Qualcosa non ha funzionato. Riprova.";return null}
    return d;
  }catch(e){$("auMsg").textContent="Non riesco a raggiungere il server. Controlla la connessione.";return null}
  finally{btn.disabled=false;btn.textContent=old}
}
async function auDone(d,cvUid){
  const switching=CV_USER_ID&&CV_USER_ID!==d.userId;
  if(switching){E=[];HW=[];try{localStorage.setItem("ssh-agenda","[]")}catch(e){};ls("ssh-hw","[]");ls("ssh-udts",null);CV={events:[],grades:[],absences:[],periods:[],notes:[],notices:[],updated:null};ls("ssh-cv",null)}
  CV_USER_ID=d.userId;ls("ssh-cvuserid",CV_USER_ID);CV_TOK=d.token||"";ls("ssh-tok",CV_TOK||null);
  if(d.role)setRole(d.role);
  if(ls("ssh-tour")!=="done")ls("ssh-tour-pend","1"); // primo accesso: tour guidato appena chiuse le altre finestre
  setTimeout(()=>window.presenceRestart&&presenceRestart(),0);ls("ssh-acct","1");ls("ssh-acctname",d.name||"");ls("ssh-acctemail",d.email||"");
  if(cvUid)ls("ssh-cvuname",cvUid);
  if(d.name&&(!PROFILE.name||PROFILE.name==="Studente")){PROFILE.name=d.name.split(" ")[0];ls("ssh-profile",JSON.stringify(PROFILE))}
  if(d.access&&!d.access.ok){try{$("cvLoginDlg").close()}catch(e){};document.querySelectorAll("#cvLoginDlg input").forEach(x=>x.value="");renderProfilo();accShow(d.access);return}
  await udPull(true);
  try{const m=await (await fetch(CV_ACCT+"/me",{headers:{"x-hub-key":HK()},cache:"no-store"})).json();if(m&&m.cvUid)ls("ssh-cvuname",m.cvUid);if(m&&m.name){ls("ssh-acctname",m.name);renderProfilo()}if(m){ls("ssh-acctpw",m.hasPw?"1":"0");ls("ssh-acctg",m.google?"1":"0")}}catch(e){}
  document.querySelectorAll("#cvLoginDlg input").forEach(x=>x.value="");
  try{$("cvLoginDlg").close()}catch(e){$("cvLoginDlg").removeAttribute("open")}
  renderProfilo();render();cvWokenAt=0;cvWake();setTimeout(()=>bcCheck(true),1200);
}
$("auLGo").addEventListener("click",async()=>{
  const email=$("auLEmail").value.trim(),password=$("auLPass").value;
  if(!email||!password){$("auMsg").textContent="Inserisci email e password.";return}
  const d=await auCall($("auLGo"),"/login",{email,password});
  if(d){await auDone(d);if(d.mustChange){ls("ssh-acctpw","1");secOpen("pw");$("secCur").value=password;$("secCur").closest("label").hidden=true;$("secGWrap").hidden=true;$("secTitle").textContent="Scegli una nuova password";$("secText").textContent="La tua password è stata reimpostata con una password temporanea. Scegline una nuova per continuare.";$("secClose").hidden=true;setTimeout(()=>$("secNew").focus(),80)}}
});
$("auLPass").addEventListener("keydown",e=>{if(e.key==="Enter")$("auLGo").click()});
$("auSGo").addEventListener("click",async()=>{
  const nm=$("auSName").value.trim(),sn=$("auSSurname").value.trim();
  const b={name:(nm+" "+sn).trim(),email:$("auSEmail").value.trim(),password:$("auSPass").value,cvUid:$("auSCvUid").value.trim(),cvPass:$("auSCvPass").value,role:SU_ROLE};
  if(!nm||!sn){$("auMsg").textContent="Scrivi nome e cognome.";return}
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(b.email)){$("auMsg").textContent=AU_ERR.email;return}
  if(b.password.length<8){$("auMsg").textContent=AU_ERR.weak;return}
  if(!b.cvUid||!b.cvPass){$("auMsg").textContent=AU_ERR.cv_missing;return}
  const d=await auCall($("auSGo"),"/signup",b);if(d)auDone(d,b.cvUid);
});
$("auRGo").addEventListener("click",async()=>{
  const b={email:$("auREmail").value.trim(),cvUid:$("auRCvUid").value.trim(),cvPass:$("auRCvPass").value,password:$("auRPass").value};
  if(!b.email||!b.cvUid||!b.cvPass){$("auMsg").textContent="Compila tutti i campi.";return}
  if(b.password.length<8){$("auMsg").textContent=AU_ERR.weak;return}
  const d=await auCall($("auRGo"),"/reset",b);
  if(d){$("auLEmail").value=b.email;auShow("auLogin");$("auMsg").style.color="var(--green)";$("auMsg").textContent="Password aggiornata. Ora accedi.";setTimeout(()=>{$("auMsg").style.color=""},4000)}
});
$("icsBtn").addEventListener("click",()=>exportICS(false));
$("icsCal").addEventListener("click",()=>exportICS($("icsHol").checked));
// Guida per importare il file nel calendario del telefono o del computer.
const ICS_HELP={
  ios:{s:["Tocca <b>Esporta</b>: si scarica il file <b>xxv-hub-agenda.ics</b>.","Tocca il file appena scaricato (in alto in Safari, oppure nell'app <b>File</b> → Download).","Tocca <b>Aggiungi tutto</b> e scegli il calendario dove metterli.","Fatto: verifiche, compiti e vacanze sono nel Calendario dell'iPhone."],
    n:"Se lo importi di nuovo dopo qualche giorno, gli eventi già presenti vengono aggiornati, non duplicati."},
  android:{s:["Tocca <b>Esporta</b>: il file <b>xxv-hub-agenda.ics</b> finisce in Download.","Su Samsung: apri il file da <b>I miei file</b> → Download, scegli <b>Calendario Samsung</b> e tocca <b>Salva</b>.","Con Google Calendar: da un computer apri calendar.google.com → ingranaggio → <b>Impostazioni</b> → <b>Importa ed esporta</b>.","Scegli il file, il calendario e premi <b>Importa</b>: arriva anche sul telefono."],
    n:"L'app Google Calendar sul telefono non importa file .ics: serve il sito da computer (basta farlo una volta per ogni aggiornamento)."},
  pc:{s:["Clicca <b>Esporta</b>: si scarica <b>xxv-hub-agenda.ics</b>.","Google Calendar: calendar.google.com → ingranaggio → <b>Impostazioni</b> → <b>Importa ed esporta</b> → scegli il file → <b>Importa</b>.","Mac: fai doppio clic sul file e scegli il calendario.","Outlook: <b>File</b> → <b>Apri ed esporta</b> → <b>Importa/Esporta</b> → scegli il file."],
    n:"Il file contiene gli eventi di oggi: quando ne aggiungi di nuovi, esportalo di nuovo."}};
function icsHelpRender(p){document.querySelectorAll("#icsSeg button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p===p));const h=ICS_HELP[p];$("icsSteps").innerHTML=h.s.map(x=>`<li><span>${x}</span></li>`).join("");$("icsNote").textContent=h.n}
$("icsHelp").addEventListener("click",()=>{const ua=navigator.userAgent;icsHelpRender(/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?"ios":/Android/.test(ua)?"android":"pc");try{$("icsDlg").showModal()}catch(e){$("icsDlg").setAttribute("open","")}});
$("icsSeg").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b)icsHelpRender(b.dataset.p)});
$("icsClose").addEventListener("click",()=>$("icsDlg").close());
// Backup: un file da tenere (o da condividere, sul telefono) e da ricaricare qui.
async function saveFile(name,text,type){
  const blob=new Blob([text],{type:type||"application/json"});let file=null;try{file=new File([blob],name,{type:blob.type})}catch(e){}
  if(file&&/iPhone|iPad|iPod|Android/.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file]});return true}catch(e){if(e&&e.name==="AbortError")return false}}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);return true}
$("expBtn").addEventListener("click",()=>saveFile(`xxv-hub-backup-${iso(new Date())}.json`,JSON.stringify({app:"XXV Hub",v:APP_VER,d:new Date().toISOString(),arco:Arco.look,agenda:E,compiti:HW,profile:PROFILE,theme,star:STAR,evnote:EV_NOTE,subjov:SUBJ_OVERRIDE},null,1)));
$("impBtn").addEventListener("click",()=>$("impFile").click());
$("impFile").addEventListener("change",async()=>{
  const f=$("impFile").files[0];$("impFile").value="";if(!f)return;
  const obj=x=>x&&typeof x==="object"&&!Array.isArray(x);
  let d=null;try{if(f.size<4e6)d=JSON.parse(await f.text())}catch(e){}
  if(!obj(d)||!(Array.isArray(d.agenda)||Array.isArray(d.compiti)||obj(d.profile))){hubSay("File non valido","Scegli il file «xxv-hub-backup» creato con Esporta backup.");return}
  const n=(d.agenda||[]).length,m=(d.compiti||[]).length;
  if(!await hubAsk({t:"Ripristinare questo backup?",b:`Contiene ${n} ${n===1?"impegno":"impegni"} e ${m} ${m===1?"compito":"compiti"}${d.d?", salvati il "+new Date(d.d).toLocaleDateString("it-IT",{day:"numeric",month:"long",year:"numeric"}):""}. Sostituisce quello che hai aggiunto a mano.`,ok:"Ripristina"}))return;
  if(Array.isArray(d.agenda)){E=d.agenda.filter(e=>obj(e)&&e.id&&/^\d{4}-\d\d-\d\d$/.test(e.d));save()}
  if(Array.isArray(d.compiti)){HW=d.compiti.filter(e=>obj(e)&&e.id);saveHW()}
  if(obj(d.star)){STAR=d.star;saveStar()}
  if(obj(d.evnote)){EV_NOTE=d.evnote;saveEvNote()}
  if(obj(d.subjov)){SUBJ_OVERRIDE=d.subjov;saveSubjOverride();reconcileSubj(GC);reconcileSubj(CV)}
  if(obj(d.profile)){const keep=isParent()?PROFILE.classe:null;PROFILE={...PROFILE,...d.profile};if(keep!=null)PROFILE.classe=keep;ls("ssh-profile",JSON.stringify(PROFILE));if(typeof classFromProfile==="function")classFromProfile()}
  if(d.arco&&typeof d.arco==="object")ls("ssh-arco",JSON.stringify(Arco.setLook(d.arco)));
  if(["light","dark","auto"].includes(d.theme)){theme=d.theme;ls("ssh-theme",theme);applyTheme();document.querySelectorAll("#themeSeg button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.t===theme))}
  render();hubToast("Backup ripristinato")});
// Copia completa dei dati conservati sul server (diritto di accesso e portabilità).
$("dataBtn").addEventListener("click",async()=>{
  const b=$("dataBtn"),tx=b.querySelector("span")||b,old=tx.textContent;b.disabled=true;tx.textContent="Preparo il file…";
  try{const r=await fetch(CV_ACCT+"/export",{headers:{"x-hub-key":HK()},cache:"no-store"});
    if(r.status===429){hubSay("Hai già scaricato i dati più volte","Riprova tra un'ora.");return}
    if(!r.ok)throw 0;
    const t=JSON.stringify(await r.json(),null,1);
    // il foglio di condivisione dell'iPhone vuole un tocco «fresco»: se il file ci ha messo troppo, lo si chiede di nuovo
    if(navigator.userActivation&&!navigator.userActivation.isActive&&!await hubAsk({t:"I tuoi dati sono pronti",b:"È un file di testo leggibile (JSON) con tutto quello che il server conserva sul tuo account.",ok:"Salva il file",no:"Annulla"}))return;
    await saveFile(`xxv-hub-i-miei-dati-${iso(new Date())}.json`,t);
  }catch(e){hubSay("Non riesco a scaricare i dati","Controlla la connessione e riprova.")}
  finally{b.disabled=false;tx.textContent=old}});
// Dispositivi collegati: le sessioni aperte del proprio account, da chiudere una per una o tutte insieme.
async function sessLoad(){
  const L=$("sessList");L.innerHTML='<p class="note">Caricamento…</p>';$("sessAll").hidden=true;
  try{const r=await fetch(CV_ACCT+"/sessions",{headers:{"x-hub-key":HK()},cache:"no-store"});if(!r.ok)throw 0;
    const S=(await r.json()).sessions||[],PH='<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>',PC='<rect x="3" y="5" width="18" height="11" rx="2"/><path d="M8 20h8M12 16v4"/>',TB='<rect x="5" y="3" width="14" height="18" rx="2.5"/><path d="M11 18h2"/>';
    const d=t=>{const n=Math.round((new Date(todayIso+"T12:00")-new Date(iso(new Date(t))+"T12:00"))/864e5);return n<=0?"oggi":n===1?"ieri":n<7?`${n} giorni fa`:new Date(t).toLocaleDateString("it-IT",{day:"numeric",month:"short"})};
    L.innerHTML=S.length?S.map(x=>`<div class="sessit"><span class="sessic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${/iPad/.test(x.dev)?TB:/iPhone|Android/.test(x.dev)?PH:PC}</svg></span><div><b>${x.dev==="altro"?"Altro dispositivo":esc(x.dev)}</b><span>${x.me?"Questo dispositivo":`Usato ${d(x.last)}`} · accesso del ${new Date(x.at).toLocaleDateString("it-IT",{day:"numeric",month:"short"})}</span></div>${x.me?'<em class="sessme">Attivo</em>':`<button type="button" class="ghost" data-sess="${esc(x.id)}">Esci</button>`}</div>`).join(""):'<p class="note">Nessun dispositivo trovato.</p>';
    $("sessAll").hidden=S.filter(x=>!x.me).length<2;
  }catch(e){L.innerHTML='<p class="note">Non riesco a caricare l\'elenco: controlla la connessione.</p>'}}
async function sessEnd(body){try{const r=await fetch(CV_ACCT+"/sessions",{method:"POST",headers:{"x-hub-key":HK(),"Content-Type":"application/json"},body:JSON.stringify(body)});if(!r.ok)throw 0}catch(e){hubSay("Non riesco a farlo ora","Controlla la connessione e riprova.")}sessLoad()}
$("sessBtn").addEventListener("click",()=>{try{$("sessDlg").showModal()}catch(e){$("sessDlg").setAttribute("open","")}sessLoad()});
$("sessClose").addEventListener("click",()=>$("sessDlg").close());
$("sessList").addEventListener("click",e=>{const b=e.target.closest("[data-sess]");if(b){b.disabled=true;sessEnd({id:b.dataset.sess})}});
$("sessAll").addEventListener("click",async()=>{if(await hubAsk({t:"Uscire dagli altri dispositivi?",b:"Resti collegato solo su questo. Sugli altri bisognerà rifare l'accesso.",ok:"Esci dagli altri"}))sessEnd({others:true})});
$("wipeBtn").addEventListener("click",async()=>{if(!await hubAsk({t:"Cancellare le tue aggiunte?",b:"Verifiche, impegni e compiti aggiunti a mano spariscono da tutti i tuoi dispositivi. Quelli di ClasseViva e Classroom restano. Non si può annullare.",ok:"Cancella",danger:true}))return;
  E=[];HW=[];save();saveHW();render()});
$("kf").addEventListener("submit",e=>{const v=$("gcid").value.trim();if(!/apps\.googleusercontent\.com$/.test(v)){e.preventDefault();$("gcid").setCustomValidity("Deve finire con apps.googleusercontent.com");$("gcid").reportValidity();return}$("gcid").setCustomValidity("");ls("ssh-gcid",v);setTimeout(gcAuth,50)});
// --- immagine del profilo: colore a scelta oppure foto ---------------------
// Salvata solo su questo dispositivo (memoria del browser). La foto viene
// ritagliata al centro e ridotta a 256px, così occupa pochi KB.
var AV_COLORS=["#201c16","#9a5b36","#1f8a4c","#3a6ea5","#7b5ea7","#c2416b","#e5484d","#f5a623","#2a9d8f","#6b7280"];
var AVATAR=AVATAR||null;if(!AVATAR){AVATAR={color:"",img:""};try{AVATAR=Object.assign(AVATAR,JSON.parse(ls("ssh-avatar")||"{}"))}catch(e){}}
function saveAvatar(){try{ls("ssh-avatar",JSON.stringify(AVATAR))}catch(e){hubSay("Immagine troppo grande per essere salvata su questo dispositivo.")}udPush()}
function inkOn(hex){const h=hex.replace("#","");const r=parseInt(h.slice(0,2),16),g=parseInt(h.slice(2,4),16),b=parseInt(h.slice(4,6),16);return (r*299+g*587+b*114)/1000>150?"#201c16":"#fff"}
function paintAvatar(el,txt){
  if(!AVATAR){AVATAR={color:"",img:""};try{AVATAR=Object.assign(AVATAR,JSON.parse(ls("ssh-avatar")||"{}"))}catch(e){}}
  if(AVATAR.img){el.style.background=`center/cover no-repeat url("${AVATAR.img}")`;txt.style.visibility="hidden"}
  else if(AVATAR.color){el.style.background=AVATAR.color;el.style.color=inkOn(AVATAR.color);txt.style.visibility=""}
  else{el.style.background="";el.style.color="";txt.style.visibility=""}
}
function renderAvatarDlg(){
  $("avPrevTxt").textContent=$("pavTxt").textContent;paintAvatar($("avPrev"),$("avPrevTxt"));
  $("avSwatches").innerHTML=AV_COLORS.map(c=>`<button type="button" class="sw${!AVATAR.img&&(AVATAR.color||AV_COLORS[0])===c?" on":""}" data-c="${c}" style="background:${c}" aria-label="Colore ${c}"></button>`).join("");
  $("avRemove").hidden=!AVATAR.img;
}
$("pav").addEventListener("click",()=>{renderAvatarDlg();try{$("avatarDlg").showModal()}catch(e){$("avatarDlg").setAttribute("open","")}});
$("avSwatches").addEventListener("click",e=>{const b=e.target.closest("[data-c]");if(!b)return;AVATAR.color=b.dataset.c;AVATAR.img="";saveAvatar();renderAvatarDlg();renderProfilo()});
$("avPhoto").addEventListener("click",()=>$("avFile").click());
$("avRemove").addEventListener("click",()=>{AVATAR.img="";saveAvatar();renderAvatarDlg();renderProfilo()});
$("avDone").addEventListener("click",()=>$("avatarDlg").close());
// Ritaglio della foto: si sposta trascinando, si ingrandisce con il cursore,
// con due dita (pinch) o con la rotella; il cerchio mostra cosa resterà.
var avC={im:null,url:"",V:260,bs:1,z:1,ox:0,oy:0,pts:new Map(),pinch:null};
function avCropLayout(){
  const im=avC.im;if(!im)return;const dw=im.naturalWidth*avC.bs*avC.z,dh=im.naturalHeight*avC.bs*avC.z,V=avC.V;
  const mx=Math.max(0,(dw-V)/2),my=Math.max(0,(dh-V)/2);
  avC.ox=Math.max(-mx,Math.min(mx,avC.ox));avC.oy=Math.max(-my,Math.min(my,avC.oy));
  const el=$("avCropImg");el.style.width=dw+"px";el.style.height=dh+"px";el.style.left=(V/2-dw/2+avC.ox)+"px";el.style.top=(V/2-dh/2+avC.oy)+"px";
  $("avZoom").value=avC.z;
}
function avSetZoom(z,cx,cy){ // ingrandisce tenendo fermo il punto (cx,cy) dello schermo
  z=Math.max(1,Math.min(4,z));const k=z/avC.z,V=avC.V;
  if(cx!=null){const px=cx-V/2,py=cy-V/2;avC.ox=px-(px-avC.ox)*k;avC.oy=py-(py-avC.oy)*k}else{avC.ox*=k;avC.oy*=k}
  avC.z=z;avCropLayout();
}
function avCropClose(){if(avC.url)URL.revokeObjectURL(avC.url);avC.im=null;avC.url="";$("avCrop").hidden=true;$("avMain").hidden=false;$("avFile").value=""}
$("avFile").addEventListener("change",()=>{
  const f=$("avFile").files&&$("avFile").files[0];if(!f)return;
  const url=URL.createObjectURL(f),im=new Image();
  im.onload=()=>{
    avC.im=im;avC.url=url;$("avCropImg").src=url;
    $("avMain").hidden=true;$("avCrop").hidden=false;
    avC.V=$("avStage").clientWidth||260;avC.bs=Math.max(avC.V/im.naturalWidth,avC.V/im.naturalHeight);avC.z=1;avC.ox=avC.oy=0;avCropLayout();
  };
  im.onerror=()=>{URL.revokeObjectURL(url);$("avFile").value="";hubSay("Non riesco ad aprire questa immagine. Prova con una foto JPG o PNG.")};
  im.src=url;
});
$("avZoom").addEventListener("input",e=>avSetZoom(+e.target.value));
$("avStage").addEventListener("wheel",e=>{e.preventDefault();const r=$("avStage").getBoundingClientRect();avSetZoom(avC.z*Math.exp(-e.deltaY*.0018),e.clientX-r.left,e.clientY-r.top)},{passive:false});
$("avStage").addEventListener("pointerdown",e=>{$("avStage").setPointerCapture(e.pointerId);avC.pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(avC.pts.size===2){const[a,b]=[...avC.pts.values()];avC.pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z:avC.z}}});
$("avStage").addEventListener("pointermove",e=>{
  const p=avC.pts.get(e.pointerId);if(!p)return;
  if(avC.pts.size===1){avC.ox+=e.clientX-p.x;avC.oy+=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;avCropLayout();return}
  p.x=e.clientX;p.y=e.clientY;const[a,b]=[...avC.pts.values()],r=$("avStage").getBoundingClientRect();
  if(avC.pinch)avSetZoom(avC.pinch.z*Math.hypot(a.x-b.x,a.y-b.y)/avC.pinch.d,(a.x+b.x)/2-r.left,(a.y+b.y)/2-r.top);
});
const avUp=e=>{avC.pts.delete(e.pointerId);if(avC.pts.size<2)avC.pinch=null};
$("avStage").addEventListener("pointerup",avUp);$("avStage").addEventListener("pointercancel",avUp);
$("avCropNo").addEventListener("click",avCropClose);
$("avCropOk").addEventListener("click",()=>{
  const im=avC.im;if(!im)return;const sc=avC.bs*avC.z,V=avC.V,dw=im.naturalWidth*sc,dh=im.naturalHeight*sc;
  const sx=(dw/2-avC.ox-V/2)/sc,sy=(dh/2-avC.oy-V/2)/sc,ss=V/sc;
  const S=256,c=document.createElement("canvas");c.width=c.height=S;
  const x=c.getContext("2d");x.imageSmoothingQuality="high";x.drawImage(im,sx,sy,ss,ss,0,0,S,S);
  AVATAR.img=c.toDataURL("image/jpeg",.85);avCropClose();
  saveAvatar();renderAvatarDlg();renderProfilo();
});
$("avatarDlg").addEventListener("close",()=>{if(avC.im)avCropClose()});

// --- Lezioni: storico degli argomenti trattati, per materia ----------------
// Arriva da ClasseViva insieme al resto (sincronizzazione automatica). Le ore
// consecutive della stessa materia nello stesso giorno con lo stesso argomento
// vengono unite ("2 ore"). Con "Tutte" si vedono le ultime 3 per materia;
// toccando una materia si apre il suo storico completo, diviso per mese.
var lezSubj="",lezQuery="";
function lessonsMerged(){
  // nomi arrivati in maiuscolo da ClasseViva (es. "SUPPLENZA"): resi leggibili
  const norm=m=>/^SUPPLENZ/i.test(m)?"Supplenze":(m&&m===m.toUpperCase()?m[0]+m.slice(1).toLowerCase():m);
  // Storia e Filosofia hanno lo stesso docente: le separa il nome materia di ClasseViva
  const split=l=>{if(l.sd&&/CIVIC/i.test(l.sd))return "Educazione civica";const P=COMBINED_SUBJ[l.m];if(!P||!l.sd)return l.m;const t=String(l.sd).toUpperCase(),hit=P.filter(p=>SUBJ_KW[p]&&SUBJ_KW[p].test(t));return hit.length===1?hit[0]:l.m};
  const L=(CV.lessons||[]).map(l=>({...l,m:norm(split(l))})).sort((a,b)=>String(b.d).localeCompare(String(a.d))||(a.h-b.h));
  const out=[];
  for(const l of L){
    const last=out[out.length-1];
    if(last&&last.d===l.d&&last.m===l.m&&last.a===l.a&&Math.abs(l.h-last.hEnd)===1){last.hEnd=l.h;last.n++;continue}
    out.push({...l,hEnd:l.h,n:1});
  }
  return out;
}
function lezRow(l,showSubj){
  const ore=l.n>1?`${Math.min(l.h,l.hEnd)}ª–${Math.max(l.h,l.hEnd)}ª ora`:(l.h?`${l.h}ª ora`:"");
  const arg=l.a?esc(l.a):`<em class="lezna">Argomento non indicato</em>`;
  const sub=[showSubj?esc(l.m):"",l.t&&!/^lezione$/i.test(l.t)?esc(l.t):"",ore].filter(Boolean).join(" · ");
  return `<div class="ev lez">${showSubj?subjIcon(l.m,"sicon sm"):`<i class="dot" style="background:${C[l.m]||C[SHARED_SLOT[l.m]]||"var(--mute)"}"></i>`}<div><strong class="seltxt">${arg}</strong><span>${sub}</span></div><div class="when">${fmt(l.d).replace(/^\S+ /,"")}</div></div>`;
}
function renderRegLez(){
  const box=$("reg-lez");if(!box)return;
  if(!CV.updated){box.innerHTML=emptyState("sync","Lezioni in arrivo","Gli argomenti spiegati in classe compariranno qui dopo la prima sincronizzazione con ClasseViva.");return}
  if(!Array.isArray(CV.lessons)){box.innerHTML=emptyState("sync","Lezioni in arrivo","Lo storico delle lezioni arriverà con la prossima sincronizzazione con ClasseViva.");return}
  const all=lessonsMerged();
  if(!all.length){box.innerHTML=emptyState("book","Nessuna lezione registrata","Appena i prof firmano le lezioni su ClasseViva, qui trovi gli argomenti spiegati, divisi per materia.");return}
  const by={};all.forEach(l=>{(by[l.m]=by[l.m]||[]).push(l)});
  const subs=Object.keys(by).sort((a,b)=>a.localeCompare(b,"it"));
  if(lezSubj&&!by[lezSubj])lezSubj="";
  const q=lezQuery.trim().toLowerCase();
  const chips=`<div class="chips lezchips"><button type="button" class="chip${!lezSubj?" on":""}" data-lezs="">Tutte</button>${subs.map(m=>`<button type="button" class="chip${lezSubj===m?" on":""}" data-lezs="${esc(m)}">${esc(m)}</button>`).join("")}</div>`;
  const search=`<div class="srch" style="margin:12px 0 4px"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="lezQ" type="search" placeholder="Cerca un argomento…" value="${esc(lezQuery)}" autocomplete="off"></div>`;
  let body="";
  if(q){
    const hits=all.filter(l=>(!lezSubj||l.m===lezSubj)&&(l.a.toLowerCase().includes(q)||l.m.toLowerCase().includes(q)));
    body=hits.length?`<div class="up" style="margin-top:12px">${hits.slice(0,80).map(l=>lezRow(l,!lezSubj)).join("")}</div>`:emptyState("filter","Nessuna lezione trovata","Prova con un'altra parola o un'altra materia.",{sm:1});
  }else if(!lezSubj){
    body=subs.map(m=>{const ls=by[m];return `<div class="lezgrp"><div class="lezgrp-h">${subjIcon(m,"sicon sm")}<b>${esc(m)}</b><span>${ls.length} lezion${ls.length>1?"i":"e"}</span></div><div class="up">${ls.slice(0,3).map(l=>lezRow(l,false)).join("")}</div>${ls.length>3?`<button type="button" class="lezmore" data-lezs="${esc(m)}">Vedi tutte le ${ls.length} lezioni</button>`:""}</div>`}).join("");
  }else{
    const ls=by[lezSubj],months={};
    ls.forEach(l=>{const k=l.d.slice(0,7);(months[k]=months[k]||[]).push(l)});
    body=Object.keys(months).sort().reverse().map(k=>{const[y,mo]=k.split("-");return `<h2 class="lezmonth">${MESI_LONG[+mo-1]} ${y}</h2><div class="up">${months[k].map(l=>lezRow(l,false)).join("")}</div>`}).join("");
  }
  box.innerHTML=search+chips+body;
}
var MESI_LONG=["Gennaio","Febbraio","Marzo","Aprile","Maggio","Giugno","Luglio","Agosto","Settembre","Ottobre","Novembre","Dicembre"];
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-lezs]");if(!b)return;
  lezSubj=b.dataset.lezs;renderRegLez();
  if(b.classList.contains("lezmore"))$("reg-lez").scrollIntoView({behavior:"smooth",block:"start"});
});
document.addEventListener("input",e=>{
  if(e.target.id!=="lezQ")return;
  lezQuery=e.target.value;const pos=e.target.selectionStart;renderRegLez();
  const n=$("lezQ");n.focus();try{n.setSelectionRange(pos,pos)}catch(_){}
});

// --- Mostra/nascondi password ---------------------------------------------
// Ogni campo password ha un pulsante "occhio" per vedere cosa si sta scrivendo.
var EYE_ON='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>';
var EYE_OFF='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.9 17.9A10.4 10.4 0 0 1 12 19c-6.4 0-10-7-10-7a18 18 0 0 1 4.1-5M9.9 5.2A9.6 9.6 0 0 1 12 5c6.4 0 10 7 10 7a18.2 18.2 0 0 1-2.2 3.2M14.1 14.1a3 3 0 1 1-4.2-4.2"/><path d="m2 2 20 20"/></svg>';
function pwEyes(){
  document.querySelectorAll('input[type="password"]:not([data-eye]),input.cvmask:not([data-eye])').forEach(inp=>{
    inp.dataset.eye="1";
    const w=document.createElement("span");w.className="pwwrap";inp.parentNode.insertBefore(w,inp);w.appendChild(inp);
    const b=document.createElement("button");b.type="button";b.className="pweye";b.setAttribute("aria-label","Mostra password");b.innerHTML=EYE_ON;
    b.addEventListener("click",()=>{if(inp.classList.contains("cvmask")){const show=!inp.classList.contains("cvshow");inp.classList.toggle("cvshow",show);b.innerHTML=show?EYE_OFF:EYE_ON;b.setAttribute("aria-label",show?"Nascondi password":"Mostra password");inp.focus();return}
      const show=inp.type==="password";inp.type=show?"text":"password";b.innerHTML=show?EYE_OFF:EYE_ON;b.setAttribute("aria-label",show?"Nascondi password":"Mostra password");inp.focus()});
    w.appendChild(b);
  });
}
pwEyes();

// --- Dati dell'account (agenda, compiti, profilo, tema, immagine) -----------
// Salvati sul server sotto l'id dell'account, così chi entra da un altro
// dispositivo li ritrova. Vince l'ultima modifica (marca temporale).
var CV_UD="https://smarthub-cv-bridge.edoardodimartinomusic.workers.dev/ud";
var udTimer=null;
function udPush(now){
  if(!CV_USER_ID)return;
  if(window.FAM_READY)setTimeout(famShareCheck,0);
  clearTimeout(udTimer);
  udTimer=setTimeout(()=>{
    const ts=Date.now();
    const body=JSON.stringify({v:1,ts,agenda:E,compiti:HW,profile:PROFILE,theme,avatar:typeof AVATAR==="object"&&AVATAR?AVATAR:null,subjov:SUBJ_OVERRIDE,evnote:EV_NOTE,star:STAR,arco:Arco.look,arcov:arcoVisOn(),pnotes:window.FAM_READY?PN:undefined,famsp:window.FAM_READY?FAMSP:undefined});
    fetch(CV_UD+"?user="+encodeURIComponent(CV_USER_ID),{method:"PUT",keepalive:true,headers:{"x-hub-key":HK(),"content-type":"application/json"},body})
      .then(r=>{if(r.ok)ls("ssh-udts",String(ts))}).catch(()=>{});
  },now?0:1500);
}
async function udPull(isLogin){
  if(!CV_USER_ID)return;
  try{
    const r=await fetch(CV_UD+"?user="+encodeURIComponent(CV_USER_ID),{headers:{"x-hub-key":HK()},cache:"no-store"});
    if(!r.ok)return;
    const d=await r.json();
    const localTs=+(ls("ssh-udts")||0);
    if(!d){if(isLogin)udPush();return}
    if(!(d.ts>localTs))return;
    if(Array.isArray(d.agenda)){E=d.agenda;try{localStorage.setItem("ssh-agenda",JSON.stringify(E))}catch(e){}}
    if(Array.isArray(d.compiti)){HW=d.compiti;ls("ssh-hw",JSON.stringify(HW))}
    if(d.profile){PROFILE={...PROFILE,...d.profile};ls("ssh-profile",JSON.stringify(PROFILE));if(typeof classFromProfile==="function")classFromProfile()}
    if(d.theme){theme=d.theme;ls("ssh-theme",theme);applyTheme();document.querySelectorAll("#themeSeg button").forEach(x=>x.setAttribute("aria-pressed",x.dataset.t===theme))}
    if(d.avatar&&typeof d.avatar==="object"){AVATAR=Object.assign({color:"",img:""},d.avatar);try{ls("ssh-avatar",JSON.stringify(AVATAR))}catch(e){}}
    if(d.subjov&&typeof d.subjov==="object"){SUBJ_OVERRIDE={...SUBJ_OVERRIDE,...d.subjov};ls("ssh-subjov",JSON.stringify(SUBJ_OVERRIDE));reconcileSubj(GC);if(GC.updated)ls("ssh-gc",JSON.stringify(GC));reconcileSubj(CV);if(CV.updated)ls("ssh-cv",JSON.stringify(CV))}
    if(d.evnote&&typeof d.evnote==="object"){EV_NOTE={...EV_NOTE,...d.evnote};ls("ssh-evnote",JSON.stringify(EV_NOTE))}
    if(d.star&&typeof d.star==="object"){STAR=d.star;ls("ssh-star",JSON.stringify(STAR))}
    if(d.arco&&typeof d.arco==="object")ls("ssh-arco",JSON.stringify(Arco.setLook(d.arco)));
    if(typeof d.arcov==="boolean"){ls("ssh-arcovis",d.arcov?"1":"0");arcoVisP()}
    if(Array.isArray(d.pnotes)){ls("ssh-pnotes",JSON.stringify(d.pnotes));if(window.FAM_READY){PN=d.pnotes;pnRender()}}
    if(Array.isArray(d.famsp)){ls("ssh-famsp",JSON.stringify(d.famsp));if(window.FAM_READY)FAMSP=d.famsp}
    ls("ssh-udts",String(d.ts));
    renderProfilo();render();
  }catch(e){}
}
$("acctDel").addEventListener("click",async()=>{
  if(!CV_USER_ID)return;
  if(!await hubAsk({t:"Eliminare l'account?",b:"Dal server vengono cancellati per sempre credenziali, dati scolastici, agenda, compiti, profilo e ticket. Non si può annullare.",ok:"Elimina",danger:true}))return;
  try{
    const r=await fetch(CV_UD+"?user="+encodeURIComponent(CV_USER_ID)+"&del=1",{method:"POST",headers:{"x-hub-key":HK()}});
    if(!r.ok)throw new Error();
  }catch(e){hubSay("Non sono riuscito a eliminare l'account. Riprova tra poco.");return}
  wipeUserData();
  location.reload();
});

// --- Consenso cookie e Google Analytics ------------------------------------
// Conforme alle linee guida del Garante: "Accetta" e "Rifiuta" con lo stesso
// peso, nessun cookie di analisi prima del consenso, scelta modificabile.
// GA_ID va impostato con l'ID di misurazione della proprietà GA4 (G-XXXXXXX);
// finché è vuoto non viene caricato nulla e il banner non compare.
var GA_ID="G-TB7V57561K";
var gaLoaded=false;
function loadGA(){
  if(gaLoaded||!GA_ID)return;gaLoaded=true;
  window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};
  gtag("js",new Date());gtag("config",GA_ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
  const s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(GA_ID);document.head.appendChild(s);
}
function clearGACookies(){
  document.cookie.split(";").map(c=>c.split("=")[0].trim()).filter(n=>/^_ga/.test(n)).forEach(n=>{
    const h=location.hostname;
    [h,"."+h,""].forEach(d=>{document.cookie=`${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${d?"; domain="+d:""}`});
  });
}
// Consenso per categoria: {ga: Google Analytics, pv: conteggio delle sezioni}.
// "ssh-consent" resta "yes" (tutto), "no" (niente) o "some" (solo alcune).
function consentOf(){let o=null;try{o=JSON.parse(ls("ssh-consent-cat")||"null")}catch(e){}const c=ls("ssh-consent");
  if(o&&typeof o==="object")return{ga:!!o.ga,pv:!!o.pv};return{ga:c==="yes",pv:c==="yes"}}
// Versione delle condizioni: quando cambia, a tutti viene richiesto di confermare le scelte.
const CONSENT_VER="2026-12-15";
// La scelta (anche il rifiuto) vale 12 mesi: prima non la si richiede, dopo sì.
const consentCurrent=()=>!!ls("ssh-consent")&&ls("ssh-consent-v")===CONSENT_VER&&!(+ls("ssh-consent-at")&&Date.now()-ls("ssh-consent-at")>365*864e5);
if(ls("ssh-consent")&&!ls("ssh-consent-at"))ls("ssh-consent-at",String(Date.now()));
function consentFor(k){return !!ls("ssh-consent")&&consentOf()[k]}
function setConsent(ga,pv){
  const was=consentOf().ga;
  ls("ssh-consent-cat",JSON.stringify({ga:!!ga,pv:!!pv}));ls("ssh-consent",ga&&pv?"yes":!ga&&!pv?"no":"some");ls("ssh-consent-v",CONSENT_VER);ls("ssh-consent-at",String(Date.now()));
  if(!pv)ls("ssh-pv",null);
  try{$("cookieDlg").close()}catch(e){$("cookieDlg").removeAttribute("open")}
  if(ga)loadGA();else if(gaLoaded||was){clearGACookies();if(gaLoaded){location.reload();return}}
  renderProfilo();cvShowLoginIfNeeded();if(window.presenceUpdate)presenceUpdate();
}
// Finestra cookie in due livelli, come nei siti veri: prima una scelta rapida (Accetta / Rifiuta con
// lo stesso peso, come chiedono le linee guida del Garante) e «Personalizza»; poi le categorie una per una.
// Da Profilo → Gestisci cookie si apre direttamente sulle preferenze.
function ckLayer(prefs){$("ckMain").hidden=!!prefs;$("ckPrefs").hidden=!prefs;$("cookieDlg").scrollTop=0}
function openCookieDlg(prefs){const c=consentOf(),set=!!ls("ssh-consent");$("ckNew").hidden=!(set&&!consentCurrent());if(set&&ls("ssh-consent-v")===CONSENT_VER)$("ckNew").innerHTML="<b>Sono passati 12 mesi</b> dalla tua ultima scelta: confermala o cambiala.";$("ckGa").checked=set&&c.ga;$("ckPv").checked=set&&c.pv;ckLayer(prefs===true);try{$("cookieDlg").showModal()}catch(e){$("cookieDlg").setAttribute("open","")}}
$("ckYes").addEventListener("click",()=>setConsent(true,true));
$("ckNo").addEventListener("click",()=>setConsent(false,false));
$("ckYes2").addEventListener("click",()=>setConsent(true,true));
$("ckNo2").addEventListener("click",()=>setConsent(false,false));
$("ckCustom").addEventListener("click",()=>ckLayer(true));
$("ckBack").addEventListener("click",()=>ckLayer(false));
$("ckSave").addEventListener("click",()=>setConsent($("ckGa").checked,$("ckPv").checked));
$("ckX").addEventListener("click",()=>{if(consentCurrent()){$("cookieDlg").close();return}setConsent(false,false)}); // chiudere con la X = nessun cookie statistico
$("cookieDlg").addEventListener("cancel",e=>{e.preventDefault();if(consentCurrent())$("cookieDlg").close()});
$("ckManage").addEventListener("click",()=>{if(!GA_ID){hubSay("Al momento XXV Hub non usa cookie di analisi: c'è solo la memoria del browser strettamente necessaria all'accesso.");return}openCookieDlg(true)});
function consentThenLogin(){
  if(!consentCurrent()){openCookieDlg();return} // prima volta o condizioni aggiornate
  if(consentFor("ga"))loadGA();
  cvShowLoginIfNeeded();
}
document.addEventListener("click",e=>{const b=e.target.closest("nav button[data-v]");if(b&&gaLoaded&&window.gtag)gtag("event","screen_view",{screen_name:b.dataset.v})});
// --- Statistiche d'uso per l'amministrazione ------------------------------------
// Sempre: tipo di dispositivo/browser, app installata, numero di aperture (per
// sicurezza e funzionamento). Solo con il consenso ai cookie: quante volte apri
// ogni sezione. Inviate al massimo ogni 6 ore (o al cambio di giorno).
var APP_VER="0.9.56";
// Animazioni di comparsa attive solo all'apertura e subito dopo un'azione dell'utente.
(function(){const h=document.documentElement;let t=0;const on=ms=>{h.classList.add("anim");clearTimeout(t);t=setTimeout(()=>h.classList.remove("anim"),ms)};
  on(2500);["pointerdown","keydown"].forEach(ev=>addEventListener(ev,()=>on(1500),{capture:true,passive:true}))})();
function pvBump(k){if(!consentFor("pv")||!/^[a-z-]+$/.test(k))return;let o={};try{o=JSON.parse(ls("ssh-pv")||"{}")||{}}catch(e){}o[k]=(o[k]||0)+1;ls("ssh-pv",JSON.stringify(o))}
document.addEventListener("click",e=>{const b=e.target.closest("nav button[data-v],#settBtn,#regSeg [data-t]");if(!b)return;pvBump(b.id==="settBtn"?"sett":b.dataset.v||("reg-"+b.dataset.t))});
function devInfo(){
  const ua=navigator.userAgent,touch=navigator.maxTouchPoints>1;
  const ios=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&touch);
  const os=ios?(/iPad/.test(ua)||(/Macintosh/.test(ua)&&touch)?"iPadOS":"iOS"):/Android/.test(ua)?"Android":/Windows/.test(ua)?"Windows":/Mac OS X/.test(ua)?"macOS":/CrOS/.test(ua)?"ChromeOS":/Linux/.test(ua)?"Linux":"Altro";
  const br=/Edg\//.test(ua)?"Edge":/OPR\//.test(ua)?"Opera":/SamsungBrowser/.test(ua)?"Samsung":/Firefox|FxiOS/.test(ua)?"Firefox":/Chrome|CriOS/.test(ua)?"Chrome":/Safari/.test(ua)?"Safari":"Altro";
  const type=/iPad/.test(ua)||(/Macintosh/.test(ua)&&touch)||(/Android/.test(ua)&&!/Mobile/.test(ua))?"tablet":/Mobi|iPhone|Android/.test(ua)?"phone":"desktop";
  const pwa=matchMedia("(display-mode: standalone)").matches||navigator.standalone===true;
  return{os,br,type,pwa,scr:screen.width+"x"+screen.height};
}
(function(){const last=+ls("ssh-seslast")||0;if(Date.now()-last>30*60e3)ls("ssh-ses",String((+ls("ssh-ses")||0)+1));ls("ssh-seslast",String(Date.now()))})();
document.addEventListener("visibilitychange",()=>{if(document.visibilityState!=="visible")return;const last=+ls("ssh-seslast")||0;if(Date.now()-last>30*60e3)ls("ssh-ses",String((+ls("ssh-ses")||0)+1));ls("ssh-seslast",String(Date.now()));statPing()});
async function statPing(){
  if(cvLoginNeeded()||!navigator.onLine)return;
  const last=+ls("ssh-pinglast")||0,now=Date.now();
  if(now-last<6*3600e3&&new Date(last).toDateString()===new Date(now).toDateString())return;
  let views=null;if(consentFor("pv")){try{views=JSON.parse(ls("ssh-pv")||"{}")}catch(e){}}
  const body={sessions:+ls("ssh-ses")||1,dev:devInfo(),ver:APP_VER,lang:navigator.language,theme:typeof theme==="string"?theme:"",chats:typeof CHATS!=="undefined"?CHATS.length:0};
  if(views)body.views=views;
  try{const r=await fetch(CV_ACCT+"/ping",{method:"POST",headers:{"Content-Type":"application/json","x-hub-key":HK()},body:JSON.stringify(body)});
    if(r.ok){ls("ssh-pinglast",String(now));ls("ssh-ses","0");ls("ssh-pv",null)}}catch(e){}
}
setTimeout(statPing,4000);

// --- Pannello amministratore -------------------------------------------------
if(gcFromHash()&&tok())setTimeout(()=>gcSync(false),0);
paintSync();sync(false);render();renderChat();
// Primo accesso su questo dispositivo: l'animazione d'apertura continua finché arrivano i dati (boot.js, al massimo 12 secondi).
if(CV_USER_ID&&!CV.updated&&navigator.onLine!==false)window.hubHold=new Promise(ok=>{const t0=Date.now(),t=setInterval(()=>{if(CV.updated||(Date.now()-t0>700&&!cvSyncing)){clearInterval(t);ok()}},60)});

// Desktop: "Settimana" e lo stato di Classroom vanno in fondo alla barra laterale.
(function(){
  const mq=matchMedia("(min-width:1024px)");
  const place=()=>{
    const foot=$("navFoot"),st=$("settBtn"),sy=$("sync");if(!foot||!st||!sy)return;
    if(mq.matches){foot.append(st,sy)}else{document.querySelector(".top .brand").append(st);document.querySelector(".top").append(sy)}
    if(typeof sizeChatArea==="function"){sizeChatArea();sizeWeekGrid()}
  };
  place();(mq.addEventListener?mq.addEventListener("change",place):mq.addListener(place));
})();

// --- Sicurezza: cambio password e credenziali ClasseViva (con verifica) -----
// La password di XXV Hub non è mai salvata in chiaro (solo un hash), quindi
// non si può mostrare: si può solo cambiare. Quelle di ClasseViva sono salvate
// cifrate e si possono rivedere dopo aver confermato la password dell'account.
let secMode="";
function secOpen(mode){
  secMode=mode;$("secCur").value="";$("secNew").value="";$("secMsg").textContent="";$("secOut").hidden=true;$("secOut").innerHTML="";
  const hasPw=ls("ssh-acctpw")!=="0",hasG=ls("ssh-acctg")==="1";
  $("secNewL").hidden=mode!=="pw";$("secGo").hidden=false;$("secCur").closest("label").hidden=!hasPw;
  $("secGWrap").hidden=!hasG;$("secGSep").hidden=!hasPw;$("secG").classList.remove("ok");$("secG").disabled=false;
  $("secTitle").textContent=mode==="pw"?(hasPw?"Cambia password":"Imposta una password"):"Credenziali ClasseViva";
  $("secText").textContent=mode==="pw"?(hasPw?"Inserisci la password attuale e quella nuova"+(hasG?", oppure conferma con Google.":"."):"Il tuo account usa Google. Conferma con Google e scegli una password, così potrai accedere anche con email."):(hasPw?"Per vederle, conferma la password del tuo account XXV Hub"+(hasG?" oppure con Google":"")+". La password di XXV Hub invece non si può mostrare: è salvata solo in forma non leggibile, puoi cambiarla.":"Per vederle, conferma la tua identità con Google.");
  if(!hasPw)$("secGo").hidden=mode!=="pw";
  gSecTok=null;
  try{$("secDlg").showModal()}catch(e){$("secDlg").setAttribute("open","")}
  setTimeout(()=>$("secCur").focus(),60);
}
function secVerified(){
  $("secCur").closest("label").hidden=true;$("secGSep").hidden=true;$("secGWrap").hidden=false;
  $("secG").classList.add("ok");$("secG").disabled=true;$("secG").lastChild.textContent="Identità confermata con Google";
  if(secMode==="reveal")$("secGo").click();else{$("secGo").hidden=false;setTimeout(()=>$("secNew").focus(),60)}
}
$("secPw").addEventListener("click",()=>secOpen("pw"));
$("secReveal").addEventListener("click",()=>secOpen("reveal"));
$("secClose").addEventListener("click",()=>{$("secOut").innerHTML="";$("secDlg").close()});
$("secDlg").addEventListener("close",()=>{$("secClose").hidden=false;$("secOut").innerHTML="";$("secCur").value="";$("secNew").value=""});
$("secCur").addEventListener("keydown",e=>{if(e.key==="Enter")$("secGo").click()});
$("secGo").addEventListener("click",async()=>{
  const current=$("secCur").value,password=$("secNew").value,gt=gSecTok;
  if(!current&&!gt){$("secMsg").textContent=ls("ssh-acctpw")==="0"?"Prima conferma con Google.":"Inserisci la password attuale.";return}
  if(secMode==="pw"&&password.length<8){$("secMsg").textContent="La nuova password deve avere almeno 8 caratteri.";return}
  const b=$("secGo");b.disabled=true;$("secMsg").textContent="";
  try{
    const r=await fetch(CV_ACCT+(secMode==="pw"?"/password":"/reveal"),{method:"POST",headers:{"Content-Type":"application/json","x-hub-key":HK()},body:JSON.stringify(gt?{idToken:gt.idToken,nonce:gt.nonce,password}:{current,password})});
    if(gt)gSecTok=null;
    const d=await r.json().catch(()=>({}));
    if(r.status===401&&d.error==="bad_password"){$("secMsg").textContent="Password non corretta.";return}
    if(r.status===401&&d.error==="google_failed"){$("secMsg").textContent="Conferma con Google scaduta. Riprova.";$("secG").classList.remove("ok");$("secG").disabled=false;$("secG").lastChild.textContent="Conferma con Google";return}
    if(r.status===429){$("secMsg").textContent="Troppi tentativi. Riprova più tardi.";return}
    if(!r.ok){$("secMsg").textContent="Qualcosa non ha funzionato. Riprova.";return}
    $("secCur").value="";$("secNew").value="";
    if(secMode==="pw"){ls("ssh-acctpw","1");$("secMsg").style.color="var(--green)";$("secMsg").textContent="Password salvata.";setTimeout(()=>{$("secMsg").style.color="";try{$("secDlg").close()}catch(e){}},1400);return}
    $("secCur").closest("label").hidden=true;$("secGo").hidden=true;$("secGWrap").hidden=true;
    $("secOut").innerHTML=`<div><span>Nome utente</span><b>${esc(d.cvUid||"—")}</b></div><div><span>Password</span><b>${esc(d.cvPass||"—")}</b></div>`;
    $("secOut").hidden=false;
    setTimeout(()=>{if($("secDlg").open){$("secOut").innerHTML="";try{$("secDlg").close()}catch(e){}}},60000);
  }catch(e){$("secMsg").textContent="Non riesco a raggiungere il server."}
  finally{b.disabled=false}
});

// Logo/nome "XXV Hub" (barra in alto su telefono, barra laterale su desktop): torna a Oggi.
function goHome(){document.querySelectorAll("dialog[open]").forEach(d=>{if(d.id!=="cvLoginDlg"&&d.id!=="cookieDlg")try{d.close()}catch(e){}});
  $("subjSheet").hidden=true;const eb=$("evSheet");if(eb)eb.hidden=true;document.querySelector('nav button[data-v="oggi"]').click()}
document.querySelector(".top .brand").addEventListener("click",e=>{if(e.target.closest("#settBtn"))return;if(e.target.closest("img,b"))goHome()});
document.querySelector(".navbrand").addEventListener("click",goHome);
document.querySelector(".navbrand").addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();goHome()}});

// Telefono: scorrendo in giù la barra schede si rimpicciolisce in modo graduale (come Safari).
// Lo scorrimento decide solo il "bersaglio" (0 = grande, 1 = piccola); la barra lo raggiunge con
// una molla smorzata, fotogramma per fotogramma, così anche scorrendo velocissimo non scatta mai.
(function(){
  const nav=document.querySelector("nav"),mq=matchMedia("(max-width:1023px)");
  // l'etichetta di ogni scheda va in uno <span> così può sfumare separatamente dall'icona
  nav.querySelectorAll(":scope>button").forEach(b=>{[...b.childNodes].forEach(n=>{if(n.nodeType===3&&n.textContent.trim()){const sp=document.createElement("span");sp.className="nl";sp.textContent=n.textContent.trim();n.replaceWith(sp)}})});
  // indice della scheda attiva per l'indicatore calcolato dal CSS
  const setTi=()=>{const bs=[...nav.querySelectorAll(":scope>button:not([hidden])")],i=bs.findIndex(b=>b.getAttribute("aria-current")==="true");if(i<0)return;
    if(nav.dataset.drag){nav.style.transition="none";nav.style.setProperty("--ti",i);nav.offsetWidth;nav.style.transition=""}
    else nav.style.setProperty("--ti",i)};
  setTi();new MutationObserver(setTi).observe(nav,{attributes:true,subtree:true,attributeFilter:["aria-current"]});
  const RANGE=90;           // px di scorrimento per passare da grande a piccola
  const W=2*Math.PI/.32;    // molla: risposta ~0,32 s, smorzamento critico (nessun rimbalzo)
  let last=window.scrollY,target=0,x=0,vel=0,raf=0,prevT=0,idle=0;
  const moveThumb=()=>{
    const th=nav.querySelector(".thumb"),a=nav.querySelector('button[aria-current="true"]');
    if(th&&a&&!nav.dataset.drag){th.style.transition="none";th.style.translate=`${a.offsetLeft}px ${a.offsetTop}px`;th.style.width=a.offsetWidth+"px";th.style.height=a.offsetHeight+"px"}
    return th};
  const step=t=>{
    const dt=Math.min(.05,prevT?(t-prevT)/1000:1/60);prevT=t;
    // a passi piccoli: con fotogrammi lenti (telefono sotto sforzo) la molla a passo intero diventava instabile e la barra si gonfiava
    for(let n=Math.max(1,Math.ceil(dt*120)),h=dt/n;n>0;n--){vel+=(-2*W*vel-W*W*(x-target))*h;x+=vel*h}
    x=Math.min(1.02,Math.max(-.02,x));
    const done=Math.abs(x-target)<.002&&Math.abs(vel)<.01;
    if(done){x=target;vel=0}
    nav.style.setProperty("--np",x.toFixed(4));nav.classList.toggle("mini",x>.5);
    const th=moveThumb();
    if(done){raf=0;prevT=0;delete nav.dataset.resizing;if(th)requestAnimationFrame(()=>{th.style.transition=""})}
    else raf=requestAnimationFrame(step)};
  const aim=v=>{target=Math.min(1,Math.max(0,v));
    if(!raf&&target!==x){nav.dataset.resizing="1";raf=requestAnimationFrame(step)}};
  const snap=()=>aim(target>.5?1:0);
  window.addEventListener("scroll",()=>{
    // il rimbalzo elastico di iOS (oltre l'inizio o la fine della pagina) non conta come scorrimento
    const max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
    const y=Math.min(Math.max(window.scrollY,0),max),d=y-last;last=y;
    if(!d)return;
    clearTimeout(idle);
    if(!mq.matches||y<30){aim(0);return}
    // in giù segue lo scorrimento; in su si riallarga un po' più in fretta
    aim(target+(d>0?d/RANGE:d/(RANGE*.7)));
    idle=setTimeout(snap,140);
  },{passive:true});
  nav.addEventListener("click",()=>{clearTimeout(idle);aim(0)});
  mq.addEventListener?mq.addEventListener("change",()=>aim(0)):0;
})();

// --- Orario della settimana ---------------------------------------------------
// Griglia con asse delle ore, intestazioni con la data, linea dell'ora attuale,
// lezione in corso evidenziata, legenda con le ore settimanali (tocca per
// evidenziare una materia) e stampa/PDF in orizzontale.
var wkFocus="";
function renderWeek(){
  const g=$("grid");if(!g)return;
  const start=Math.floor(DAY_START/60)*60,end=Math.ceil(DAY_END/60)*60,span=end-start;
  const pct=t=>((t-start)/span*100).toFixed(3)+"%";
  const now=new Date(),dow=(now.getDay()+6)%7,mon=new Date(now);mon.setDate(now.getDate()-dow);mon.setHours(0,0,0,0);
  const nm=now.getHours()*60+now.getMinutes();
  let hours="",lines="";
  for(let t=start;t<=end;t+=60){hours+=`<span style="top:${pct(t)}"><span class="full">${String(t/60).padStart(2,"0")}:00</span><span class="short">${t/60}</span></span>`;lines+=`<i style="top:${pct(t)}"></i>`}
  const head=D.map((_,i)=>{const d=new Date(mon);d.setDate(mon.getDate()+i);return `<div class="wkdh${i===dow?" today":""}"><b><span class="full">${N[i]}</span><span class="short">${S[i]}</span></b><span>${d.getDate()} ${MESI[d.getMonth()]}</span></div>`}).join("");
  const cols=D.map((day,i)=>{const dd=new Date(mon);dd.setDate(mon.getDate()+i);const off=noSchool(iso(dd));if(off)return `<div class="wkday${i===dow?" today":""} wkoff"><span class="wkofft">${esc(off)}</span></div>`;return `<div class="wkday${i===dow?" today":""}">${day.map(([a,b,m,t])=>{
    const live=i===dow&&nm>=mins(a)&&nm<mins(b);
    return `<button type="button" class="cell${live?" live":""}${wkFocus&&wkFocus!==m?" dim":""}" data-m="${esc(m)}" style="--c:${C[m]||"#ddd"};top:${pct(mins(a))};height:calc(${((mins(b)-mins(a))/span*100).toFixed(3)}% - 4px)" title="${esc(m)} · ${a}–${b} · ${esc(t)}">
      <span class="cn">${live?'<i class="cdot" aria-hidden="true"></i>':""}${subjIcon(m,"cii")}<span class="full">${esc(m).replace(/\//g,"/<wbr>")}</span><span class="short">${esc(AB[m]||m)}</span><span class="mini">${esc(AB3[m]||m.slice(0,3))}</span></span>
      <span class="ct">${a}–${b}<span class="cwi"> · <i>${esc(String(t).split(" · ")[0])}</i></span></span><span class="cw">${esc(String(t).split(" · ")[0])}</span>${subjIcon(m,"ci")}${wkBadge(i,m,mon)}${live?`<span class="clive" data-live data-a="${a}" data-b="${b}"><i></i></span>`:""}</button>`}).join("")}</div>`}).join("");
  g.innerHTML=`<div class="wkcorner"></div>${head}<div class="wkaxis">${hours}</div><div class="wkbody"><div class="wklines">${lines}</div>${cols}</div>`;
  const tot=Object.values(WEEKMIN).reduce((a,b)=>a+b,0);
  const fh=m=>{const h=Math.floor(m/60),r=m%60;return h+" h"+(r?" "+r+"′":"")};
  $("wkLegend").innerHTML=Object.keys(WEEKMIN).sort((a,b)=>WEEKMIN[b]-WEEKMIN[a]).map(m=>`<button type="button" class="wkchip${wkFocus===m?" on":""}" data-f="${esc(m)}"><i style="background:${C[m]}"></i>${esc(m)}<em>${fh(WEEKMIN[m])}</em></button>`).join("")+`<span class="wktot">Totale ${fh(tot)} a settimana</span>`;
  sizeWeekGrid();updLive();
}
$("wkLegend").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;wkFocus=wkFocus===b.dataset.f?"":b.dataset.f;renderWeek()});
// --- Stampa / PDF brandizzato: l'orario viene disegnato su un foglio A4 ---
// (orizzontale o verticale) e diventa un vero PDF, uguale su ogni browser.
var prOri="l";
function wkCanvas(o){
  const P=o==="p",Wm=P?210:297,Hm=P?297:210,K=12;
  const c=document.createElement("canvas");c.width=Wm*K;c.height=Hm*K;
  const x=c.getContext("2d");x.scale(K,K);
  const INK="#201c16",MUTE="#7a7468",LINE="#ebe7df",FF="Archivo,system-ui,sans-serif";
  const f=(w,sz)=>x.font=`${w} ${sz}px ${FF}`;
  const ell=(t,mw)=>{if(x.measureText(t).width<=mw)return t;while(t.length>1&&x.measureText(t+"…").width>mw)t=t.slice(0,-1);return t.trimEnd()+"…"};
  x.fillStyle="#fff";x.fillRect(0,0,Wm,Hm);
  const M=P?11:12;
  // intestazione: logo, titolo, studente
  const ls=11/512;x.save();x.translate(M,M);x.scale(ls,ls);x.strokeStyle=INK;x.lineWidth=34;x.lineCap="round";x.lineJoin="round";
  [[100,262,164],[224,202,288],[348,142,412]].forEach(([a,y,b])=>{x.beginPath();x.moveTo(a,392);x.lineTo(a,y);x.arc((a+b)/2,y,32,Math.PI,0);x.lineTo(b,392);x.stroke()});x.restore();
  x.fillStyle=INK;f(800,6.4);x.textBaseline="alphabetic";x.fillText("XXV Hub",M+13.5,M+6.2);
  x.fillStyle=MUTE;f(600,3.1);x.fillText("Orario settimanale",M+13.5,M+10.6);
  const who=dispName(),cls=`${PROFILE.classe||""}${PROFILE.classe&&PROFILE.scuola?" · ":""}${PROFILE.scuola||""}`;
  x.textAlign="right";
  if(who){x.fillStyle=INK;f(800,3.9);x.fillText(who,Wm-M,M+5.8);x.fillStyle=MUTE;f(600,3.1);x.fillText(cls,Wm-M,M+10.6)}
  else{x.fillStyle=INK;f(800,3.9);x.fillText(cls,Wm-M,M+5.8)}
  x.textAlign="left";
  x.fillStyle=LINE;x.fillRect(M,M+15,Wm-2*M,.35);
  // legenda (misurata prima, per sapere quanto spazio resta alla griglia)
  const fh=m=>{const h=Math.floor(m/60),r=m%60;return h+" h"+(r?" "+r+"′":"")};
  const subs=Object.keys(WEEKMIN).sort((a,b)=>WEEKMIN[b]-WEEKMIN[a]);
  const chips=[];let cx=M,cy=0;
  subs.forEach(m=>{f(700,2.9);const w1=x.measureText(m).width;f(600,2.9);const w2=x.measureText(fh(WEEKMIN[m])).width;const w=2+2.2+1.6+w1+1.6+w2+2.4;
    if(cx+w>Wm-M){cx=M;cy++}chips.push({m,cx,cy,w,w1});cx+=w+1.8});
  const rows=cy+1,FOOT=Hm-M,legTop=FOOT-6-rows*6-(rows-1)*1.8;
  // griglia
  const ax=P?10:11,gy=M+20,hdr=7,top=gy+hdr,bot=legTop-5,bh=bot-top;
  const start=Math.floor(DAY_START/60)*60,end=Math.ceil(DAY_END/60)*60,span=end-start,yy=t=>top+(t-start)/span*bh;
  const colW=(Wm-2*M-ax)/6,X0=M+ax;
  f(800,P?3.1:3.4);x.fillStyle=INK;x.textAlign="center";
  N.slice(0,6).forEach((n,i)=>x.fillText(P?n.slice(0,3):n,X0+i*colW+colW/2,gy+4.6));
  x.textAlign="right";f(600,2.6);
  for(let t=start;t<=end;t+=60){const y=yy(t);x.fillStyle=LINE;x.fillRect(X0,y,Wm-M-X0,.25);x.fillStyle=MUTE;x.fillText(String(t/60).padStart(2,"0")+":00",X0-1.8,y+(t===start?2.2:t===end?0:1))}
  x.textAlign="left";
  D.slice(0,6).forEach((day,i)=>day.forEach(([a,b,m,t])=>{
    const cX=X0+i*colW+.8,cW=colW-1.6,cY=yy(mins(a))+.6,cH=yy(mins(b))-yy(mins(a))-1.2,pad=P?1.8:2.2,mw=cW-2*pad;
    x.fillStyle=C[m]||"#ddd";x.beginPath();x.roundRect?x.roundRect(cX,cY,cW,cH,2.4):x.rect(cX,cY,cW,cH);x.fill();
    x.fillStyle=INK;let fs=P?3.3:3.6;f(800,fs);while(x.measureText(m).width>mw&&fs>2.6){fs-=.1;f(800,fs)}
    const nm=x.measureText(m).width>mw?(AB[m]||m):m;x.fillText(ell(nm,mw),cX+pad,cY+pad+fs*.8);
    const tea=String(t).split(" · ")[0],tm=`${a}–${b}`,ly=cY+pad+fs*.8;
    f(600,2.6);x.globalAlpha=.78;
    if(cH>=11.5){x.fillText(ell(tm,mw),cX+pad,ly+3.6);x.fillText(ell(tea,mw),cX+pad,ly+6.9)}
    else x.fillText(ell(tm+" · "+tea,mw),cX+pad,ly+3.6);
    x.globalAlpha=1;
  }));
  // legenda + piè di pagina
  chips.forEach(({m,cx,cy,w,w1})=>{const y=legTop+cy*7.8;x.fillStyle="#f3f0ea";x.beginPath();x.roundRect?x.roundRect(cx,y,w,6,3):x.rect(cx,y,w,6);x.fill();
    x.fillStyle=C[m];x.beginPath();x.arc(cx+3.1,y+3,1.1,0,7);x.fill();
    x.fillStyle=INK;f(700,2.9);x.fillText(m,cx+5.8,y+4);x.fillStyle=MUTE;f(600,2.9);x.fillText(fh(WEEKMIN[m]),cx+5.8+w1+1.6,y+4)});
  const tot=Object.values(WEEKMIN).reduce((a,b)=>a+b,0),nw=new Date();
  x.fillStyle=MUTE;f(600,2.6);x.fillText(`XXV Hub · xxvhub.pages.dev · Totale ${fh(tot)} a settimana`,M,FOOT);
  x.textAlign="right";x.fillText(`Creato il ${nw.getDate()} ${MESI_FULL[nw.getMonth()].toLowerCase()} ${nw.getFullYear()}`,Wm-M,FOOT);
  return c;
}
async function wkPdf(c,P){
  const b=await new Promise(r=>c.toBlob(r,"image/jpeg",.92)),img=new Uint8Array(await b.arrayBuffer());
  const W=P?595.28:841.89,H=P?841.89:595.28,te=new TextEncoder(),parts=[],xr=[];let off=0;
  const push=v=>{const u=typeof v==="string"?te.encode(v):v;parts.push(u);off+=u.length};
  const obj=(n,body)=>{xr[n]=off;push(n+" 0 obj\n");[].concat(body).forEach(push);push("\nendobj\n")};
  const cs=`q ${W} 0 0 ${H} 0 0 cm /Im0 Do Q`;
  push("%PDF-1.4\n");
  obj(1,"<< /Type /Catalog /Pages 2 0 R >>");
  obj(2,"<< /Type /Pages /Kids [3 0 R] /Count 1 >>");
  obj(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
  obj(4,[`<< /Type /XObject /Subtype /Image /Width ${c.width} /Height ${c.height} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${img.length} >>\nstream\n`,img,"\nendstream"]);
  obj(5,`<< /Length ${cs.length} >>\nstream\n${cs}\nendstream`);
  obj(6,"<< /Title (Orario - XXV Hub) /Producer (XXV Hub) >>");
  const xo=off;let t="xref\n0 7\n0000000000 65535 f \n";for(let i=1;i<=6;i++)t+=String(xr[i]).padStart(10,"0")+" 00000 n \n";
  push(t+`trailer\n<< /Size 7 /Root 1 0 R /Info 6 0 R >>\nstartxref\n${xo}\n%%EOF\n`);
  return new Blob(parts,{type:"application/pdf"});
}
async function prPreview(){try{await document.fonts.load("800 12px Archivo");await document.fonts.ready}catch(e){}$("prImg").src=wkCanvas(prOri).toDataURL("image/jpeg",.8)}
$("wkPrint").addEventListener("click",()=>{prPreview();try{$("prDlg").showModal()}catch(e){$("prDlg").setAttribute("open","")}});
$("prOri").addEventListener("click",e=>{const b=e.target.closest("[data-o]");if(!b)return;prOri=b.dataset.o;$("prOri").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));prPreview()});
$("prClose").addEventListener("click",()=>$("prDlg").close());
$("prPdf").addEventListener("click",async()=>{
  const P=prOri==="p",blob=await wkPdf(wkCanvas(prOri),P),name=`Orario XXV Hub (${P?"verticale":"orizzontale"}).pdf`;
  const file=window.File?new File([blob],name,{type:"application/pdf"}):null;
  if(file&&/iPhone|iPad|iPod|Android/.test(navigator.userAgent)&&navigator.canShare&&navigator.canShare({files:[file]})){try{await navigator.share({files:[file],title:"Orario XXV Hub"});return}catch(e){if(e&&e.name==="AbortError")return}}
  const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);
});
$("prPrint").addEventListener("click",async()=>{
  const P=prOri==="p",im=$("printImg");im.src=wkCanvas(prOri).toDataURL("image/jpeg",.92);im.style.width=(P?209:296)+"mm";
  try{await im.decode()}catch(e){}
  let st=$("prPage");if(!st){st=document.createElement("style");st.id="prPage";document.head.appendChild(st)}
  st.textContent=`@media print{@page{size:A4 ${P?"portrait":"landscape"};margin:0}}`;
  document.documentElement.classList.add("pimg");$("prDlg").close();
  setTimeout(()=>{window.print();},50);
});
window.addEventListener("afterprint",()=>{document.documentElement.classList.remove("pimg");const st=$("prPage");if(st)st.textContent=""});
setInterval(()=>{if($("v-sett")?.classList.contains("on"))renderWeek()},60000);
// minuti rimasti e barre della lezione in corso: aggiornati sul posto, senza ricostruire le liste
function updLive(){const n=new Date(),cur=n.getHours()*60+n.getMinutes()+n.getSeconds()/60;
  document.querySelectorAll("[data-live][data-a]").forEach(el=>{const a=mins(el.dataset.a),b=mins(el.dataset.b),pc=Math.max(0,Math.min(100,(cur-a)/(b-a)*100)).toFixed(1)+"%";
    if(el.classList.contains("lpill")){const left=Math.ceil(b-cur),t=left<=1?"In corso · ultimo minuto":`In corso · mancano ${left} min`,x=el.querySelector(".lpt");if(x&&x.textContent!==t)x.textContent=t}
    else{const i=el.querySelector("i");if(i&&i.style.width!==pc)i.style.width=pc}})}
setInterval(updLive,15000);

// --- Bollini sull'orario: compiti e verifiche di quella materia in quel giorno ---
function subjMatch(evM,cellM){return evM===cellM||(COMBINED_SUBJ[cellM]||[]).includes(evM)||(COMBINED_SUBJ[evM]||[]).includes(cellM)}
function evOn(dateStr,cellM){return ALL().filter(e=>e.d===dateStr&&(!cellM||subjMatch(e.m,cellM)))}
function wkBadge(i,m,mon){
  const d=new Date(mon);d.setDate(mon.getDate()+i);const ev=evOn(iso(d),m);if(!ev.length)return "";
  const hot=ev.some(e=>e.k==="verifica"||e.k==="interrogazione");
  return `<span class="cbadge${hot?" hot":""}" data-day="${iso(d)}" data-sm="${esc(m)}" title="${esc(ev.map(e=>(KN[e.k]||"")+e.m).join(" · "))}">${ev.length>1?ev.length:(hot?"!":"✓").replace("✓","")}${ev.length===1&&!hot?`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h10M4 17h7"/></svg>`:""}</span>`;
}
function calEvRow(e){
  const k=e.k==="verifica"||e.k==="interrogazione"?"hot":e.k==="compito"?"hw":"info";
  return `<button type="button" class="mcev ${k}" data-evid="${esc(e.id)}"><i style="background:${C[e.m]||"#999"}"></i><span><b>${esc((KN[e.k]||"")+e.m)}</b>${e.n?`<em>${esc(e.n)}</em>`:""}</span></button>`;
}
function openDayList(dateStr,m){
  const ev=evOn(dateStr,m);if(!ev.length)return;
  if(ev.length===1){openEventSheet(ev[0].id);return}
  $("dayTitle").textContent=(m?m+" · ":"")+fmt(dateStr);
  $("dayList").innerHTML=ev.map(calEvRow).join("");
  try{$("dayDlg").showModal()}catch(e){$("dayDlg").setAttribute("open","")}
}
$("dayClose").addEventListener("click",()=>$("dayDlg").close());
$("dayList").addEventListener("click",e=>{const b=e.target.closest("[data-evid]");if(!b)return;$("dayDlg").close();openEventSheet(b.dataset.evid)});

// --- Calendario mensile (stile Calendario di Apple) ---------------------------
var calMonth=null,calSel=null;
function calRender(dir){
  const now=new Date();now.setHours(12,0,0,0);
  if(!calMonth)calMonth=new Date(now.getFullYear(),now.getMonth(),1,12);
  if(!calSel)calSel=iso(now);
  const y=calMonth.getFullYear(),mo=calMonth.getMonth();
  $("calTitle").innerHTML=`${MESI_FULL[mo]} <span>${y}</span>`;
  const first=new Date(y,mo,1,12),lead=(first.getDay()+6)%7,days=new Date(y,mo+1,0).getDate();
  const cells=Math.ceil((lead+days)/7)*7,today=iso(now);
  const byDay={};ALL().forEach(e=>{(byDay[e.d]=byDay[e.d]||[]).push(e)});
  let h="";
  for(let k=0;k<cells;k++){
    const d=new Date(y,mo,1-lead+k,12),ds=iso(d),out=d.getMonth()!==mo,ev=(byDay[ds]||[]).slice().sort((a,b)=>(a.k==="verifica"?0:1)-(b.k==="verifica"?0:1));
    const wd=(d.getDay()+6)%7,school=wd<6&&D[wd]&&D[wd].length;
    const hol=wd<6&&noSchool(ds);
    h+=`<button type="button" class="mcc${out?" out":""}${ds===today?" today":""}${ds===calSel?" sel":""}${wd===6?" sun":""}${hol?" hol":""}" data-d="${ds}"${hol?` title="${esc(hol)}"`:""}><span class="mcnum">${d.getDate()}</span>
      <span class="mcdots">${ev.slice(0,3).map(e=>`<i style="background:${C[e.m]||"#999"}"></i>`).join("")}</span>
      <span class="mcchips">${ev.slice(0,3).map(e=>`<span class="mcchip${e.k==="verifica"||e.k==="interrogazione"?" hot":""}${isStar(e.id)?" star":""}" style="--c:${C[e.m]||"#999"}">${esc((e.k==="verifica"?"Verifica":e.k==="interrogazione"?"Interr.":e.k==="compito"?"Compito":"Avviso")+" · "+(AB[e.m]||e.m))}</span>`).join("")}${ev.length>3?`<span class="mcmore">+${ev.length-3}</span>`:""}</span></button>`;
  }
  const g=$("calGrid");g.innerHTML=h;renderHolList();
  if(dir&&!reduced()){g.animate([{opacity:0,transform:`translateX(${dir*24}px)`},{opacity:1,transform:"none"}],{duration:320,easing:"cubic-bezier(.2,.8,.2,1)"})}
  calDayRender();
}
function calDayRender(){
  const ds=calSel,d=new Date(ds+"T12:00"),wd=(d.getDay()+6)%7;
  const ev=ALL().filter(e=>e.d===ds);
  const hol=noSchool(ds),les=wd<6&&!hol?(D[wd]||[]):[];
  $("calDay").innerHTML=`<h3>${["Domenica","Lunedì","Martedì","Mercoledì","Giovedì","Venerdì","Sabato"][d.getDay()]} <span>${d.getDate()} ${MESI_FULL[d.getMonth()].toLowerCase()}</span></h3>${hol&&hol!=="Domenica"?(sc=>sc?`<div class="hnat xs1 calx${holCls(hol)}"><div class="xslot" data-k="${sc}"></div><div class="hnh"><span class="hnic">${holIcon(hol)}</span><div><b>${esc(hol)}</b><span>Niente scuola</span></div></div></div>`:`<div class="holcard sm${holCls(hol)}">${holIcon(hol)}<div><b>Niente scuola</b><span>${esc(hol)}</span></div></div>`)(holXmas(iso(d))):""}
    <p class="lbl">Impegni</p>${ev.length?`<div class="mcevs">${ev.map(calEvRow).join("")}</div>`:`<p class="empty" style="margin:0 0 6px">Nessun compito o verifica.</p>`}
    ${les.length?`<p class="lbl" style="margin-top:16px">Lezioni</p><div class="mclessons">${les.map(([a,b,m])=>`<button type="button" class="mcles" data-m="${esc(m)}"><time>${a}</time><i style="background:${C[m]}"></i><span>${esc(m)}</span><em>${b}</em></button>`).join("")}</div>`:`<p class="empty" style="margin-top:12px">${d.getDay()===0?"Domenica, niente scuola.":""}</p>`}`;
}
function calShift(n){calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()+n,1,12);calRender(n)}
$("calPrev").addEventListener("click",()=>calShift(-1));
$("calNext").addEventListener("click",()=>calShift(1));
$("calToday").addEventListener("click",()=>{const n=new Date();calMonth=new Date(n.getFullYear(),n.getMonth(),1,12);calSel=iso(n);calRender(0)});
$("calGrid").addEventListener("click",e=>{const c=e.target.closest(".mcc");if(!c)return;calSel=c.dataset.d;
  const d=new Date(calSel+"T12:00");if(d.getMonth()!==calMonth.getMonth()){calShift(d<calMonth?-1:1);return}
  document.querySelectorAll("#calGrid .mcc.sel").forEach(x=>x.classList.remove("sel"));c.classList.add("sel");calDayRender();
  if(matchMedia("(max-width:1023px)").matches)$("calDay").scrollIntoView({behavior:reduced()?"auto":"smooth",block:"nearest"})});
$("calDay").addEventListener("click",e=>{const ev=e.target.closest("[data-evid]");if(ev){openEventSheet(ev.dataset.evid);return}const l=e.target.closest(".mcles");if(l)openSubjectOrChoice(l.dataset.m)});
(function(){let x0=null,y0=0;const g=$("calGrid");
  g.addEventListener("touchstart",e=>{x0=e.touches[0].clientX;y0=e.touches[0].clientY},{passive:true});
  g.addEventListener("touchend",e=>{if(x0==null)return;const dx=e.changedTouches[0].clientX-x0,dy=e.changedTouches[0].clientY-y0;x0=null;if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(dy)*1.4)calShift(dx<0?1:-1)},{passive:true});
})();
document.addEventListener("keydown",e=>{if($("wkCal").hidden||!$("v-agenda").classList.contains("on")||e.target.closest("input,textarea"))return;if(e.key==="ArrowLeft")calShift(-1);if(e.key==="ArrowRight")calShift(1)});
// Agenda: Elenco (prossimi + aggiungi) o Calendario del mese, vacanze ed esportazione
$("agSeg").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;
  document.querySelectorAll("#agSeg button").forEach(x=>x.setAttribute("aria-pressed",x===b));
  const cal=b.dataset.w==="cal";$("wkCal").hidden=!cal;$("v-agenda").classList.toggle("agc",cal);
  if(cal)calRender(0)});
// --- Pagella simulata: media di ogni materia arrotondata all'intero più vicino
// (7,53 -> 8; 7,5 -> 8), poi la media di questi voti = "media in pagella".
function pagRound(v){return Math.min(10,Math.max(1,Math.round(v+1e-9)))}
function renderPagella(){
  const PAG_W=["","uno","due","tre","quattro","cinque","sei","sette","otto","nove","dieci"];
  const box=$("pagella");if(!box)return;
  const ALLG=(GC.grades||[]).concat(CV.grades||[]).filter(g=>g.v!=null);
  if(!ALLG.length){box.innerHTML=emptyState("grade","Pagella in arrivo","Appena ci sono dei voti, qui vedi la tua pagella simulata con la media di ogni materia arrotondata.");return}
  const{by}=getGradesBySubject();
  const rows=Object.entries(by).map(([m,a])=>{const v=avg(a);return{m,v,r:pagRound(v),n:a.length}}).sort((a,b)=>a.m.localeCompare(b.m,"it"));
  if(!rows.length){box.innerHTML=termSegHTML()+emptyState("grade","Nessun voto in questo periodo","Prova l'altro periodo oppure «Tutto l'anno».");return}
  const mp=avg(rows.map(x=>({v:x.r}))),mg=avg(rows.map(x=>({v:x.v})));
  const ins=rows.filter(x=>x.r<6).length;
  const f=x=>x.toFixed(2).replace(".",",");
  const term={T:"Primo periodo · Trimestre",P:"Secondo periodo · Pentamestre",ALL:"Tutto l'anno"}[votiTerm];
  const who=(typeof dispName==="function"&&dispName())||"Studente";
  const yr=(()=>{const d=new Date(),y=d.getMonth()>=8?d.getFullYear():d.getFullYear()-1;return y+"/"+String(y+1).slice(2)})();
  box.innerHTML=termSegHTML()+`<div class="pagcard">
    <div class="paghd"><div><span class="pagk">Pagella simulata</span><b>${esc(who)}</b><span>${esc([PROFILE.classe,PROFILE.scuola].filter(Boolean).join(" · "))}${PROFILE.classe||PROFILE.scuola?" · ":""}A.S. ${yr}</span></div>
      <div class="pagavg"><span>Media in pagella</span><b class="gtx" style="--gc:${gcol(mp)}">${f(mp)}</b><small>media reale ${f(mg)}</small></div></div>
    <div class="pagterm">${term}</div>
    <div class="pagrows">${rows.map((x,i)=>`<div class="pagrow" data-m="${esc(x.m)}" style="animation-delay:${i*30}ms">${subjIcon(x.m,"sicon sm")}<span class="pagm">${esc(x.m)}<small>media ${f(x.v)} · ${x.n} vot${x.n>1?"i":"o"}</small></span><span class="pagw">${PAG_W[x.r]}</span><b class="pagv" style="background:${gscale(x.r).c};color:${gscale(x.r).fg}">${x.r}</b></div>`).join("")}</div>
    <div class="pagft"><span>${rows.length} materie${ins?` · <b style="color:var(--red)">${ins} insufficient${ins>1?"i":"e"}</b>`:" · nessuna insufficienza"}</span><span>Ogni media è arrotondata all'intero più vicino (da ,50 in su si arrotonda per eccesso).</span></div>
  </div>
  <p class="note" style="margin-top:12px">È una simulazione calcolata dai tuoi voti: il voto in pagella lo decide il consiglio di classe e può tenere conto anche di altro.</p>`;
}
document.addEventListener("click",e=>{
  const am=e.target.closest("#avgMode [data-am]");if(am){if((ls("ssh-avgmode")==="pag")!==(am.dataset.am==="pag")){ls("ssh-avgmode",am.dataset.am);renderVoti()}return}
  const r=e.target.closest(".pagrow[data-m]");if(r)openSubjectPage(r.dataset.m);
});
// --- Icone sui pulsanti di Profilo / impostazioni ---------------------------
(function(){
  const I={
    cvRegGo:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    secPw:'<circle cx="8" cy="15" r="4"/><path d="M11 12l8-8M16 7l2.5 2.5M14 9l2 2"/>',
    secReveal:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/>',
    cvRegOff:'<path d="M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 17l5-5-5-5M15 12H3"/>',
    acctDel:'<circle cx="9" cy="8" r="4"/><path d="M2 20c0-3.8 3.1-6 7-6s7 2.2 7 6M17 8.5l4 4M21 8.5l-4 4"/>',
    notifOn:'<path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    icsBtn:'<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.5 3v4M15.5 3v4M12 13v5M9.5 15.5 12 18l2.5-2.5"/>',
    expBtn:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    dataBtn:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="M12 8.5v6M9.5 12l2.5 2.5 2.5-2.5"/>',
    sessBtn:'<rect x="3" y="5" width="13" height="10" rx="2"/><path d="M7 19h6"/><rect x="15" y="10" width="6" height="10" rx="1.6"/>',
    impBtn:'<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
    exCopy:'<rect x="8" y="8" width="12" height="12" rx="2.5"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
    classBtn:'<path d="M2.5 9.5 12 5l9.5 4.5L12 14z"/><path d="M6.5 11.5V16c0 1.5 2.5 3 5.5 3s5.5-1.5 5.5-3v-4.5M21.5 9.5V15"/>',
    privOpen:'<path d="M12 3 5 6v5c0 4.5 3 8.3 7 10 4-1.7 7-5.5 7-10V6z"/><path d="M9.5 12l2 2 3.5-4"/>',
    fbOpen:'<path d="M3.5 8.5V7a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v1.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-1.5a2.5 2.5 0 0 0 0-5Z"/><path d="M14.5 5.5v2M14.5 11v2M14.5 16.5v2"/>',
    icsCal:'<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.5 3v4M15.5 3v4M12 13v5M9.5 15.5 12 18l2.5-2.5"/>',
    icsHelp:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6M12 17h.01"/>',
    exClose:'<path d="M6 6l12 12M18 6 6 18"/>',imClose:'<path d="M6 6l12 12M18 6 6 18"/>',imGo:'<path d="M12 20V9M7 14l5-5 5 5M5 4h14"/>',
    myTk:'<rect x="4" y="3.5" width="16" height="17" rx="2.5"/><path d="M8 8h8M8 12h8M8 16h5"/>',
    tkNew:'<path d="M12 5v14M5 12h14"/>',helpNew:'<path d="M3.5 8.5V7a2 2 0 0 1 2-2h13a2 2 0 0 1 2 2v1.5a2.5 2.5 0 0 0 0 5V17a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-1.5a2.5 2.5 0 0 0 0-5Z"/><path d="M14.5 5.5v2M14.5 11v2M14.5 16.5v2"/>',
    fbSend:'<path d="M4 12 20 4l-4 16-4-7z"/><path d="m12 13 8-9"/>',fbAtt:'<rect x="3" y="5" width="18" height="14" rx="3"/><circle cx="9" cy="10" r="1.6"/><path d="m21 15-4.5-4.5L8 19"/>',
    ckManage:'<path d="M12 3a9 9 0 1 0 9 9 3 3 0 0 1-3.5-3A3 3 0 0 1 14 5.5 3 3 0 0 1 12 3z"/><path d="M8.5 10.5h.01M9.5 15h.01M14 14h.01"/>',
    wipeBtn:'<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>'
  };
  const url=b=>`url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`)}")`;
  for(const[id,b]of Object.entries(I)){const el=document.getElementById(id);if(el){el.style.setProperty("--ico",url(b));el.dataset.ico="1"}}
  const T={auto:'<circle cx="12" cy="12" r="8"/><path d="M12 4v16" /><path d="M12 4a8 8 0 0 1 0 16z" fill="black"/>',light:'<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5.3 5.3l1.4 1.4M17.3 17.3l1.4 1.4M5.3 18.7l1.4-1.4M17.3 6.7l1.4-1.4"/>',dark:'<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5z"/>'};
  document.querySelectorAll("#themeSeg button[data-t]").forEach(b=>{if(T[b.dataset.t]){b.style.setProperty("--ico",url(T[b.dataset.t]));b.dataset.ico="1"}});
})();
// --- App sulla Home: capisce se sei nell'app installata o nel sito, e spiega come aggiungerla ---
(function(){
  const ua=navigator.userAgent,touch=navigator.maxTouchPoints>1;
  const isIOS=/iPhone|iPad|iPod/.test(ua)||(/Macintosh/.test(ua)&&touch);
  const isSamsung=/SamsungBrowser/.test(ua),isAndroid=/Android/.test(ua);
  const mobile=isIOS||isAndroid||matchMedia("(hover:none) and (pointer:coarse)").matches;
  const standalone=()=>matchMedia("(display-mode: standalone)").matches||matchMedia("(display-mode: fullscreen)").matches||navigator.standalone===true;
  const SH='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/></svg>',DOTS='<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>',
        MENU='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 7h16M4 12h16M4 17h16"/></svg>',
        PLUS='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="4" width="16" height="16" rx="4"/><path d="M12 8.5v7M8.5 12h7"/></svg>';
  const K=(t,ic)=>`<span class="k">${ic||""}${t}</span>`;
  const STEPS={
    ios:[`Apri <b>xxvhub.pages.dev</b> in <b>Safari</b> (su iPhone funziona anche da Chrome).`,
         `Tocca ${K("Condividi",SH)}: su iPhone è in basso, su iPad in alto. Se non lo vedi, tocca prima ${K("•••")}.`,
         `Scorri e tocca ${K("Aggiungi alla schermata Home",PLUS)}.`,
         `Lascia attivo <b>Apri come app web</b> e tocca ${K("Aggiungi")}. Poi apri XXV Hub dall'icona sulla Home.`],
    android:[`Apri <b>xxvhub.pages.dev</b> in <b>Chrome</b>.`,
         `Tocca il menu ${K("",DOTS)} in alto a destra.`,
         `Tocca ${K("Installa app",PLUS)} oppure ${K("Aggiungi a schermata Home")}.`,
         `Conferma con ${K("Installa")}. Poi apri XXV Hub dall'icona sulla Home.`],
    samsung:[`Apri <b>xxvhub.pages.dev</b> in <b>Samsung Internet</b>.`,
         `Tocca il menu ${K("",MENU)} in basso a destra.`,
         `Tocca ${K("Aggiungi pagina a")} e poi ${K("Schermata Home",PLUS)}.`,
         `Conferma con ${K("Aggiungi")}. Poi apri XXV Hub dall'icona sulla Home.`]
  };
  const NOTE={ios:"I tuoi dati restano gli stessi: dopo aver aperto l'app dalla Home basta accedere di nuovo con il tuo account.",
    android:"Se compare in basso il messaggio «Installa XXV Hub», puoi toccare direttamente quello.",
    samsung:"In alcune versioni puoi anche toccare l'icona di download nella barra dell'indirizzo."};
  let deferred=null,plat=isIOS?"ios":isSamsung?"samsung":"android";
  window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();deferred=e;paint()});
  window.addEventListener("appinstalled",()=>{deferred=null;ls("ssh-a2hs-done","1");paint()});
  function show(p){plat=p;$("a2hsSeg").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.p===p));
    $("a2hsSteps").innerHTML=STEPS[p].map(t=>`<li><span>${t}</span></li>`).join("");$("a2hsNote").textContent=NOTE[p];
    $("a2hsInstall").hidden=!(deferred&&p!=="ios"&&!isIOS)}
  function open(){show(plat);try{$("a2hsDlg").showModal()}catch(e){$("a2hsDlg").setAttribute("open","")}}
  // Pagina in Profilo: dal browser mostra subito i passi giusti per il telefono; dall'app installata lo stato e cosa ci puoi fare
  const IC=(c,d)=>`<i style="--c:${c}"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg></i>`;
  const RI={full:IC("#3a6ea5",'<path d="M9 4H5.5a1.5 1.5 0 0 0-1.5 1.5V9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15M15 20h3.5a1.5 1.5 0 0 0 1.5-1.5V15"/>'),bell:IC("#d9464a",'<path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>'),off:IC("#1f8a4c",'<path d="M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5z"/><path d="m9.5 13.5 2 2 3.5-3.800"/>'),share:IC("#c9622f",'<path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/>'),how:IC("#6b7280",'<rect x="7" y="3" width="10" height="18" rx="2.5"/><path d="M11 18h2"/>')};
  let pk="",arc=null;
  function page(st){
    const P=$("a2hsPage"),inst=!!(deferred&&!isIOS),k=[st,plat,inst].join();if(k===pk)return;pk=k;if(arc){arc.stop();arc=null}
    const voce=(ic,t,d,x)=>`${x?`<button type="button" data-ho="${x}">`:"<div>"}${ic}<span><b>${t}</b><small>${d}</small></span>${x?'<b class="nchev"></b></button>':"</div>"}`;
    const tiles=Array.from({length:12},(_,i)=>i===5?`<i class="io${st?"":" vuoto"}"><img src="/icon.svg" alt=""></i>`:"<i></i>").join("");
    P.innerHTML=`<div class="hoArt" aria-hidden="true"><div class="hoTel"><div class="hoSch"><div class="hoG">${tiles}</div></div></div><span class="hoArc"></span></div>`+(st?
      `<div class="hoT"><span class="ok"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>Installata</span><h3>XXV Hub è sulla tua Home</h3><p>La stai usando a tutto schermo, come un'app. Gli aggiornamenti arrivano da soli.</p></div>
       <div class="hoL"><p class="lbl">Qui puoi anche</p><div class="hoB">${voce(RI.bell,"Ricevere le notifiche","Verifiche, compiti e voti, anche ad app chiusa.","notif")}${voce(RI.off,"Usarla senza rete","Orario, agenda e voti già scaricati restano leggibili.")}</div></div>
       <div class="hoL"><p class="lbl">Altri dispositivi</p><div class="hoB">${voce(RI.how,"Installarla su un altro telefono","I passi per iPhone, Android e Samsung.","how")}${voce(RI.share,"Mandare il link a un compagno","xxvhub.pages.dev","share")}</div></div>`:
      `<div class="hoT"><h3>Mettila sulla Home</h3><p>Ora la stai usando nel browser. Con l'icona sulla Home diventa un'app vera, in pochi tocchi.</p></div>
       ${inst?`<button class="go" type="button" data-ho="inst" style="width:100%;margin-top:18px">Installa adesso</button>`:""}
       <div class="seg seg3" role="group" aria-label="Dispositivo">${[["ios","iPhone"],["android","Android"],["samsung","Samsung"]].map(([v,t])=>`<button type="button" data-p="${v}" aria-pressed="${plat===v}">${t}</button>`).join("")}</div>
       <ol class="a2hssteps">${STEPS[plat].map(t=>`<li><span>${t}</span></li>`).join("")}</ol><p class="note">${NOTE[plat]}</p>
       <div class="hoL"><p class="lbl">Cosa cambia</p><div class="hoB">${voce(RI.full,"Tutto schermo","Senza la barra del browser, si apre con un tocco.")}${voce(RI.bell,"Notifiche",isIOS?"Su iPhone arrivano solo dall'app sulla Home.":"Verifiche, compiti e voti, anche ad app chiusa.")}${voce(RI.off,"Anche senza rete","Orario, agenda e voti già scaricati restano leggibili.")}</div></div>`)}
  // Arco si anima solo quando la pagina è aperta
  if(window.ResizeObserver)new ResizeObserver(()=>{const e=$("a2hsPage").querySelector(".hoArc");if(!e||!e.clientWidth)return;if(arc&&arc.el===e)Arco.wakeAll();else arc=Arco.attach(e,"prova",{start:"saluta"})}).observe($("a2hsPage"));
  $("a2hsPage").addEventListener("click",async e=>{if(e.target.closest(".hoArc")){if(arc)arc.tap();return}const q=e.target.closest("button[data-p]"),x=e.target.closest("[data-ho]");
    if(q){plat=q.dataset.p;const n=$("a2hsPage").querySelector(".a2hssteps");$("a2hsPage").querySelectorAll("[data-p]").forEach(b=>b.setAttribute("aria-pressed",b===q));n.innerHTML=STEPS[plat].map(t=>`<li><span>${t}</span></li>`).join("");n.nextElementSibling.textContent=NOTE[plat];pk=[false,plat,!!(deferred&&!isIOS)].join();return}
    if(!x)return;const v=x.dataset.ho;if(v==="notif")natOpen("notif");else if(v==="how")open();else if(v==="inst")$("a2hsInstall").click();
    else if(v==="share"){const d={title:"XXV Hub",text:"XXV Hub, l'organizer del Liceo XXV Aprile",url:"https://xxvhub.pages.dev"};try{if(navigator.share)await navigator.share(d);else{await navigator.clipboard.writeText(d.url);hubToast("Link copiato")}}catch(er){}}});
  function paint(){
    const st=standalone();
    $("a2hsSect").hidden=!mobile;
    page(st);
    const later=+ls("ssh-a2hs-later")||0;
    $("a2hsBanner").hidden=!(mobile&&!st&&Date.now()-later>3*864e5);
  }
  $("a2hsOpen").addEventListener("click",open);
  $("a2hsLater").addEventListener("click",()=>{ls("ssh-a2hs-later",String(Date.now()));paint()});
  $("a2hsSeg").addEventListener("click",e=>{const b=e.target.closest("[data-p]");if(b)show(b.dataset.p)});
  $("a2hsClose").addEventListener("click",()=>$("a2hsDlg").close());
  $("a2hsInstall").addEventListener("click",async()=>{if(!deferred)return;deferred.prompt();try{await deferred.userChoice}catch(e){}deferred=null;$("a2hsDlg").close();paint()});
  matchMedia("(display-mode: standalone)").addEventListener?.("change",paint);
  paint();
})();
// --- Informativa completa (privacy e cookie) dentro l'app ---
var privLoaded=false;
async function openPrivacy(){
  try{$("privDlg").showModal()}catch(e){$("privDlg").setAttribute("open","")}
  if(privLoaded)return;
  try{const t=await (await fetch("/privacy.html",{cache:"no-cache"})).text();const d=new DOMParser().parseFromString(t,"text/html");const m=d.querySelector("main");
    m.querySelectorAll("script,style,iframe").forEach(x=>x.remove());
    $("privBody").innerHTML=m.innerHTML;privLoaded=true;
    $("privBody").querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener("click",e=>{e.preventDefault();const el=$("privBody").querySelector(a.getAttribute("href"));if(el)el.scrollIntoView({behavior:reduced()?"auto":"smooth"})}));
    $("privBody").querySelectorAll('a[href^="http"]').forEach(a=>{a.target="_blank";a.rel="noopener"});
  }catch(e){$("privBody").innerHTML='<p class="note">Non riesco a caricare l\'informativa. La trovi anche su xxvhub.pages.dev/privacy.</p>'}
}
document.addEventListener("click",e=>{if(e.target.closest("#privOpen,.privlink")){e.preventDefault();openPrivacy()}});
$("privClose").addEventListener("click",()=>$("privDlg").close());
// --- Stati vuoti: illustrazione animata + titolo + spiegazione -------------
var ES_N=0;
function emptyState(kind,title,text,o){
  o=o||{};
  const IC={
    shield:'<path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6z"/><path d="m8.6 12 2.4 2.4 4.4-4.6"/>',
    sync:'<path d="M7 18a4 4 0 0 1-.6-7.95A6 6 0 0 1 18 9.5a4.25 4.25 0 0 1-.5 8.5z"/><path d="M12 10.5V15m-2-2 2 2 2-2"/>',
    grade:'<path d="M5 20v-7M10 20V6M15 20v-9M20 20V9"/>',
    check:'<path d="M9 3.5h6v3H9z"/><path d="M8 5H6.5a1 1 0 0 0-1 1v13.5a1 1 0 0 0 1 1h11a1 1 0 0 0 1-1V6a1 1 0 0 0-1-1H16"/><path d="m9 13.5 2 2 4-4"/>',
    cal:'<rect x="4" y="5" width="16" height="15" rx="2.5"/><path d="M4 10h16M8.5 3v4M15.5 3v4"/><path d="m9.5 15 1.8 1.8 3.4-3.6"/>',
    book:'<path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H11v16H5.5A1.5 1.5 0 0 1 4 18.5z"/><path d="M20 5.5A1.5 1.5 0 0 0 18.5 4H13v16h5.5a1.5 1.5 0 0 0 1.5-1.5z"/>',
    filter:'<circle cx="11" cy="11" r="6.5"/><path d="m20 20-4.2-4.2"/>',
    bell:'<path d="M6 16v-5a6 6 0 1 1 12 0v5l1.5 2h-15z"/><path d="M10 20.5a2 2 0 0 0 4 0"/>',
    bulb:'<path d="M9.5 18h5M10.5 21h3"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.4 1 1.1 1 1.9v.2h5v-.2c0-.8.4-1.5 1-1.9A6 6 0 0 0 12 3z"/>'};
  // Ogni tipo ha il suo colore; il disegno resta trasparente sullo sfondo della pagina.
  const COL={shield:"#2f9e5b",sync:"#5b6b84",grade:"#3a6ea5",check:"#d9623b",cal:"#d9623b",book:"#2f8f83",filter:"#6b5b95",bell:"#9b59d0",bulb:"#e0a21b"};
  const col=o.good?"#2f9e5b":COL[kind]||"#5b6b84",u="es"+(++ES_N);
  const spark=(x,y,r,c,cl)=>`<path class="esspark ${cl}" d="M${x} ${y-r}c${r*.18} ${r*.7} ${r*.3} ${r*.82} ${r} ${r}c-${r*.7} ${r*.18}-${r*.82} ${r*.3}-${r} ${r}c-${r*.18}-${r*.7}-${r*.3}-${r*.82}-${r}-${r}c${r*.7}-${r*.18} ${r*.82}-${r*.3} ${r}-${r}Z" fill="${c}"/>`;
  const art=`<svg class="esart" viewBox="0 0 160 160" aria-hidden="true" style="--esc:${col}">
    <defs><radialGradient id="${u}h"><stop offset="0" stop-color="${col}" stop-opacity=".22"/><stop offset="1" stop-color="${col}" stop-opacity="0"/></radialGradient>
      <linearGradient id="${u}c" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${col}" stop-opacity=".82"/><stop offset="1" stop-color="${col}"/></linearGradient></defs>
    <circle cx="80" cy="80" r="78" fill="url(#${u}h)"/>
    <circle class="esring" cx="80" cy="80" r="66" fill="none" stroke="${col}" stroke-opacity=".35" stroke-width="1.6" stroke-dasharray="2 8" stroke-linecap="round"/>
    <circle cx="80" cy="80" r="50" fill="var(--chip)"/>
    <g class="escore"><circle cx="80" cy="80" r="32" fill="url(#${u}c)"/><circle cx="80" cy="80" r="32" fill="none" stroke="#fff" stroke-opacity=".25" stroke-width="1.5"/>
    <g transform="translate(58.4 58.4) scale(1.8)" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${IC[kind]||IC.filter}</g></g>
    <circle class="esdot" cx="27" cy="58" r="5" fill="#f5a623"/>
    <circle class="esdot d3" cx="134" cy="118" r="6" fill="${col}" fill-opacity=".55"/>
    <circle class="esdot d4" cx="38" cy="126" r="3.2" fill="#e5484d" fill-opacity=".8"/>
    ${spark(128,40,7,"#f5a623","s1")}${spark(30,96,4.5,col,"s2")}
  </svg>`;
  return `<div class="es${o.sm?" sm":""}">${art}<h3>${esc(title)}</h3>${text?`<p>${esc(text)}</p>`:""}${o.reset?`<button type="button" class="ghost" data-fsreset="${o.reset}">Azzera i filtri</button>`:""}</div>`;
}
document.addEventListener("click",e=>{const b=e.target.closest("[data-fsreset]");if(!b)return;fsKey=b.dataset.fsreset;delete FS[fsKey];fsApply()});

// --- Filtra e ordina: un'unica finestra, usata da Agenda, Voti, Assenze e Compiti ---
function fsSubjOpts(list){return [...new Set(list.filter(Boolean))].sort((a,b)=>a.localeCompare(b,"it")).map(m=>[m,m,C[m]])}
function fsSpec(k){
  if(k==="agenda")return{title:"Agenda",groups:[
    {id:"sort",label:"Ordina per",def:"date",opts:[["date","Data"],["star","In evidenza prima"],["kind","Verifiche prima"],["subj","Materia (A–Z)"]]},
    {id:"when",label:"Quando",def:"next",opts:[["next","Prossimi"],["week","Prossimi 7 giorni"],["past","Passati"],["all","Tutti"]]},
    {id:"star",label:"Evidenza",def:"any",opts:[["any","Tutti"],["only","Solo in evidenza ★"]]},
    {id:"kind",label:"Tipo",many:1,opts:[["verifica","Verifiche"],["interrogazione","Interrogazioni"],["compito","Compiti"],["avviso","Avvisi"]]},
    {id:"subj",label:"Materia",many:1,opts:fsSubjOpts(ALL().map(e=>e.m))},
    {id:"src",label:"Origine",many:1,opts:[["me","Aggiunti da te"],["gc","Classroom"],["cv","ClasseViva"]]}]};
  if(k==="voti"){const{G}=getGradesBySubject();return{title:"Voti",groups:[
    {id:"sort",label:"Ordina i voti",def:"recent",opts:[["recent","Più recenti"],["old","Meno recenti"],["high","Voto più alto"],["low","Voto più basso"]]},
    {id:"msort",label:"Ordina le materie",def:"low",opts:[["low","Media più bassa"],["high","Media più alta"],["az","Alfabetico"],["n","Più voti"]]},
    {id:"band",label:"Fascia",many:1,opts:[["ins","Sotto il 6"],["suf","Da 6 a 8"],["buo","Da 8 in su"]]},
    {id:"tipo",label:"Tipo di prova",many:1,opts:[...new Set(G.map(g=>g.tipo||"Voto"))].sort().map(t=>[t,t])},
    {id:"subj",label:"Materia",many:1,opts:fsSubjOpts(G.map(g=>g.m))}]}}
  if(k==="ass")return{title:"Assenze",groups:[
    {id:"sort",label:"Ordina per",def:"recent",opts:[["recent","Più recenti"],["old","Meno recenti"]]},
    {id:"stato",label:"Giustificazione",def:"any",opts:[["any","Tutte"],["warn","Da giustificare"],["ok","Giustificate"]]},
    {id:"tipo",label:"Tipo",many:1,opts:[["ass","Assenze"],["rit","Ritardi"],["usc","Uscite anticipate"]]},
    {id:"mot",label:"Motivo",many:1,opts:[...new Set(ABS().map(a=>(a.n||"").trim()||"Senza motivo"))].sort((a,b)=>a.localeCompare(b,"it")).map(t=>[t,t])}]};
  if(k==="comp")return{title:"Compiti",groups:[
    {id:"sort",label:"Ordina per",def:"new",opts:[["new","Aggiunti di recente"],["due","Scadenza"]]},
    {id:"stato",label:"Stato",def:"any",opts:[["any","Tutti"],["todo","Da fare"],["done","Fatti"]]},
    {id:"subj",label:"Materia",many:1,opts:fsSubjOpts(HW.map(n=>n.m||"Senza materia").concat(upcoming().filter(e=>e.k==="compito").map(e=>e.m)))},
    {id:"src",label:"Origine",many:1,opts:[["me","Aggiunti da te"],["sync","Classroom / ClasseViva"]]}]};
  return{title:"",groups:[]};
}
function fsGet(k){const o={},cur=FS[k]||{};fsSpec(k).groups.forEach(g=>{o[g.id]=g.many?(Array.isArray(cur[g.id])?cur[g.id]:[]):(cur[g.id]||g.def)});return o}
function fsCount(k){const cur=fsGet(k);return fsSpec(k).groups.filter(g=>g.many?cur[g.id].length:cur[g.id]!==g.def).length}
function fbtnHTML(k){const n=fsCount(k);return `<button type="button" class="fbtn${n?" act":""}" data-fk="${k}" aria-label="Filtra e ordina"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M7 12h10M10 18h4"/></svg><span>Filtra</span><b class="fcount"${n?"":" hidden"}>${n||""}</b></button>`}
function fsPaint(k){document.querySelectorAll(`.fbtn[data-fk="${k}"]`).forEach(b=>{const n=fsCount(k);b.classList.toggle("act",!!n);const c=b.querySelector(".fcount");c.hidden=!n;c.textContent=n||""})}
var fsKey="";
function fsRender(){
  const sp=fsSpec(fsKey),cur=fsGet(fsKey);
  $("fsTitle").textContent="Filtra e ordina · "+sp.title;
  $("fsBody").innerHTML=sp.groups.filter(g=>g.opts.length).map(g=>`<p class="lbl">${g.label}${g.many?' <span class="src">· anche più di uno</span>':""}</p><div class="chips">${g.opts.map(([v,l,col])=>{const on=g.many?cur[g.id].includes(v):cur[g.id]===v;return `<button type="button" class="chip${on?" on":""}" data-g="${g.id}" data-v="${esc(v)}" aria-pressed="${on}">${col?`<i style="background:${col}"></i>`:""}${esc(l)}</button>`}).join("")}</div>`).join("");
  $("fsReset").disabled=!fsCount(fsKey);
}
function fsApply(){fsPaint(fsKey);ls("ssh-fs",JSON.stringify(FS));if(fsKey==="agenda")renderAgendaList();else if(fsKey==="voti")renderVoti();else if(fsKey==="ass")renderRegAss();else if(fsKey==="comp")renderNotes()}
document.addEventListener("click",e=>{const b=e.target.closest(".fbtn[data-fk]");if(!b)return;fsKey=b.dataset.fk;fsRender();try{$("fsDlg").showModal()}catch(x){$("fsDlg").setAttribute("open","")}});
$("fsBody").addEventListener("click",e=>{
  const b=e.target.closest("[data-g]");if(!b)return;
  const g=fsSpec(fsKey).groups.find(x=>x.id===b.dataset.g),cur=fsGet(fsKey),v=b.dataset.v;
  if(g.many){const a=cur[g.id];cur[g.id]=a.includes(v)?a.filter(x=>x!==v):a.concat(v)}else cur[g.id]=v;
  FS[fsKey]=cur;fsRender();fsApply();
});
$("fsReset").addEventListener("click",()=>{delete FS[fsKey];fsRender();fsApply()});
$("fsDone").addEventListener("click",()=>$("fsDlg").close());

function renderAgendaList(){
  const F=fsGet("agenda");fsPaint("agenda");
  const wk=new Date(todayIso+"T12:00");wk.setDate(wk.getDate()+7);const wkIso=iso(wk);
  let L=ALL().filter(e=>F.when==="all"||(F.when==="past"?e.d<todayIso:e.d>=todayIso&&(F.when!=="week"||e.d<=wkIso)))
    .filter(e=>(F.star!=="only"||isStar(e.id))&&(!F.kind.length||F.kind.includes(e.k))&&(!F.subj.length||F.subj.includes(e.m))&&(!F.src.length||F.src.includes(e.src||"me")));
  const byD=(a,b)=>F.when==="past"?b.d.localeCompare(a.d):a.d.localeCompare(b.d);
  const tst=(a,b)=>(isTest(a.k)?0:1)-(isTest(b.k)?0:1);
  const ttl={next:"Prossimi",week:"Prossimi 7 giorni",past:"Passati",all:"Tutti"}[F.when];
  $("agTitle").innerHTML=`${ttl}${fsCount("agenda")?` <span class="src">· ${L.length}</span>`:""}`;
  if(!L.length){$("all").innerHTML=fsCount("agenda")?emptyState("filter","Niente con questi filtri","",{sm:1,reset:"agenda"}):emptyState("cal","Agenda libera","Nessuna verifica, interrogazione o compito in arrivo. Aggiungili da «Aggiungi», oppure arriveranno da Classroom e ClasseViva.");return}
  if(F.sort==="date"){
    L.sort((a,b)=>byD(a,b)||(isStar(b.id)-isStar(a.id))||tst(a,b));
    const map=new Map();L.forEach(e=>{if(!map.has(e.d))map.set(e.d,[]);map.get(e.d).push(e)});
    $("all").innerHTML=[...map].map(([d,es])=>`<div class="daygrp"><div class="daygrp-h"><b>${fmt(d)}</b><span>${(n=>n<7?rel(d):`tra ${n} giorni`)(Math.round((new Date(d+"T12:00")-new Date(todayIso+"T12:00"))/864e5))}</span></div><div class="daybox">${es.map(e=>evRow(e,true)).join("")}</div></div>`).join("");
    return;
  }
  const SO={star:(a,b)=>(isStar(b.id)-isStar(a.id))||byD(a,b),kind:(a,b)=>tst(a,b)||byD(a,b),subj:(a,b)=>String(a.m).localeCompare(String(b.m),"it")||byD(a,b)};
  L.sort(SO[F.sort]);
  $("all").innerHTML=`<div class="up">${L.map(e=>evRow(e,false)).join("")}</div>`;
}
// Stellina: mette in evidenza verifiche, compiti, avvisi (ovunque compaiano).
// Aggiorna solo le stelline e le righe interessate (niente ridisegno della pagina).
document.addEventListener("click",e=>{
  const b=e.target.closest("[data-star]");if(!b)return;
  e.preventDefault();e.stopPropagation();
  const id=b.dataset.star,on=!STAR[id];if(on)STAR[id]=1;else delete STAR[id];saveStar();
  if(navigator.vibrate)try{navigator.vibrate(on?[6,30,10]:6)}catch(x){}
  document.querySelectorAll(`[data-star="${CSS.escape(id)}"]`).forEach(s=>{
    s.classList.toggle("on",on);s.setAttribute("aria-pressed",on);
    if(s.classList.contains("star")){s.setAttribute("aria-label",on?"Togli dall'evidenza":"Metti in evidenza");s.classList.remove("pop","unpop");void s.offsetWidth;s.classList.add(on?"pop":"unpop");setTimeout(()=>s.classList.remove("pop","unpop"),650)}
    else{const t=s.querySelector("span");if(t)t.textContent=on?"In evidenza · tocca per togliere":"Metti in evidenza"}
  });
  document.querySelectorAll(`.ev[data-ev="${CSS.escape(id)}"]`).forEach(r=>r.classList.toggle("starred",on));
  const F=fsGet("agenda");if(F.sort==="star"||F.star==="only")setTimeout(renderAgendaList,600);
  if(!$("wkCal").hidden)setTimeout(()=>calRender(),600);
},true);

// Desktop: nelle pagine a due colonne l'intestazione (titolo, selettori, filtri) resta ferma
// e ogni colonna scorre per conto suo, in base a dove si trova il puntatore.
(function(){
  const mq=matchMedia("(min-width:1024px)");let raf=0;
  function fit(){
    raf=0;const v=document.querySelector(".view.on");
    const cols=v?[...v.querySelectorAll(".dmain,.dside,.vmain,.vside,.amain,.aside")].filter(c=>c.offsetParent):[];
    const on=mq.matches&&cols.length>=2;
    document.documentElement.classList.toggle("fixv",on);
    document.querySelectorAll(".dcol").forEach(c=>{if(!on||!cols.includes(c)){c.classList.remove("dcol");c.style.maxHeight=""}});
    if(!on)return;
    if(window.scrollY)window.scrollTo(0,0);
    cols.forEach(c=>{if(!c.classList.contains("dcol"))c.classList.add("dcol");const t=c.getBoundingClientRect().top;c.style.maxHeight=Math.max(220,window.innerHeight-t)+"px"});
  }
  const go=()=>{if(!raf)raf=requestAnimationFrame(fit)};
  window.addEventListener("resize",go);mq.addEventListener?mq.addEventListener("change",go):mq.addListener(go);
  new MutationObserver(go).observe(document.querySelector(".wrap")||document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class","hidden"]});
  go();
})();
consentThenLogin();udPull(false);gReturn();
// --- classe e orario ---
// Gli orari di tutte le classi stanno in /orari.json (trascritti dall'orario pubblico della scuola).
// Scelta la classe, il suo orario resta salvato sul dispositivo e l'app si ricarica.
let ORARI=null;
async function loadOrari(){if(ORARI)return ORARI;const r=await fetch("/orari.json",{cache:"no-store"});if(!r.ok)throw 0;return ORARI=await r.json()}
// Prima dell'accesso, dietro la finestra sfocata: l'orario pubblico di una classe a caso, ogni volta
// diverso. Mai dati di un utente: senza account l'app non ha né scarica niente di personale.
if(!CV_USER_ID&&!ls("ssh-orario"))loadOrari().then(o=>{
  if(CV_USER_ID||ls("ssh-orario"))return;const ks=Object.keys(o.classes||{}).filter(k=>Array.isArray(o.classes[k])&&o.classes[k].length===6);if(!ks.length)return;
  const d=o.classes[ks[Math.floor(Math.random()*ks.length)]];
  Object.entries(o.colors||{}).forEach(([k,v])=>{if(!C[k])C[k]=v});
  d.flat().forEach(r=>{if(!C[r[2]]){const f=r[2].split(/ \/ |\//)[0];C[r[2]]=C[f]||"#c8c8d0"}});
  D.splice(0,D.length,...d);render();
}).catch(()=>{});
function classLabel(){const c=ls("ssh-classe"),par=isParent(),b=$("classBtn");b.disabled=par;b.classList.toggle("locked",par);
  b.textContent=par?(c?`Classe ${c} · quella di ${(ls("ssh-kidname")||"tuo figlio").split(" ")[0]}`:"Sarà la classe scelta da tuo figlio o tua figlia"):c?`Classe ${c} · Cambia`:"Scegli la tua classe";const ps=$("wkPrintSub");if(ps)ps.textContent=`Orario ${c||"4Csa"} · Liceo XXV Aprile`}
async function openClassPicker(){
  const dlg=$("classDlg");if(dlg.open||isParent())return;
  try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}
  classPick=null;$("classOk").disabled=true;$("classOk").textContent="Conferma";
  try{const o=await loadOrari(),cur=ls("ssh-classe"),by={};
    Object.keys(o.classes).forEach(k=>(by[k[0]]=by[k[0]]||[]).push(k));
    $("classGrid").innerHTML=Object.keys(by).sort().map(y=>`<div class="classrow"><b>${y}ª</b><div>${by[y].map(k=>`<button type="button" data-cls="${esc(k)}" aria-pressed="${k===cur}">${esc(k)}</button>`).join("")}</div></div>`).join("");
  }catch(e){$("classGrid").innerHTML='<p class="note">Non riesco a caricare gli orari. Controlla la connessione e riprova.</p>'}
}
async function setClass(k){
  const o=await loadOrari(),d=o.classes[k];if(!d)return;
  ls("ssh-classe",k);ls("ssh-orario",JSON.stringify({k,v:o.updated,d,c:o.colors||{}}));
  PROFILE.classe=k;PROFILE.classeSet=true;ls("ssh-profile",JSON.stringify(PROFILE));
  try{udPush(true)}catch(e){}
  setTimeout(()=>location.reload(),700);
}
let classPick=null;
$("classGrid").addEventListener("click",e=>{const b=e.target.closest("[data-cls]");if(!b)return;classPick=b.dataset.cls;$("classGrid").querySelectorAll("[data-cls]").forEach(x=>x.setAttribute("aria-pressed",x===b));$("classOk").disabled=false;$("classOk").textContent=`Conferma ${classPick}`});
$("classOk").addEventListener("click",()=>{if(!classPick)return;$("classOk").disabled=true;$("classOk").textContent="Salvataggio…";setClass(classPick)});
$("classClose").addEventListener("click",()=>{ls("ssh-classlater",String(Date.now()));$("classDlg").close()});
$("classBtn").addEventListener("click",openClassPicker);
classLabel();
// Orario aggiornato in automatico (la scuola l'ha cambiato): si scarica e si applica da solo.
setTimeout(()=>{const k=ls("ssh-classe");if(!k)return;loadOrari().then(o=>{const d=o.classes[k];if(!d)return;let cur=null;try{cur=JSON.parse(ls("ssh-orario")||"null")}catch(e){}
  if(cur&&JSON.stringify(cur.d)!==JSON.stringify(d)){ls("ssh-orario",JSON.stringify({k,v:o.updated,d,c:o.colors||{}}));if(!document.querySelector("dialog[open]"))location.reload()}}).catch(()=>{})},2500);
// Classe scelta su un altro dispositivo (arriva col profilo sincronizzato): applica il suo orario.
function classFromProfile(){if(isParent())return;const k=PROFILE.classeSet&&PROFILE.classe;if(k&&k!==ls("ssh-classe"))loadOrari().then(o=>{if(o.classes[k])setClass(k)}).catch(()=>{})}
// Primo accesso: chiede la classe (non più di una volta al giorno se si sceglie «Più tardi»).
function askClass(){if(!CV_USER_ID||isParent()||ls("ssh-classe")||PROFILE.classeSet)return;if(Date.now()-(+ls("ssh-classlater")||0)<864e5)return;if(document.querySelector("dialog[open]"))return setTimeout(askClass,1500);openClassPicker()}
setTimeout(()=>{classFromProfile();askClass()},1800);
// --- Accesso su invito: finché l'account non è approvato (o se è sospeso) l'app mostra solo lo stato ---
let ACC=null,accTimer=0;
function accFmt(t){const d=new Date(t);return d.toLocaleDateString("it-IT",{day:"numeric",month:"long"})+" alle "+d.toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"})}
function accShow(a){
  const was=ACC&&!ACC.ok;ACC=a||null;const dlg=$("accDlg");
  if(!a||a.ok){clearInterval(accTimer);accTimer=0;if(dlg.open){try{dlg.close()}catch(e){}}
    if(was){udPull(true).finally(()=>{renderProfilo();render();cvWokenAt=0;cvWake();cvSync();askClass();setTimeout(()=>bcCheck(true),1500)})}return}
  const st=a.st,ic=$("accIc");ic.className="accic "+st;
  const nm=ls("ssh-acctname")||"",em=ls("ssh-acctemail")||"";
  if(st==="pending"){$("accT").textContent="Richiesta inviata";$("accP").textContent="Per entrare in XXV Hub il tuo account deve essere approvato. Appena succede l'app si apre da sola, anche se la tieni chiusa ti basta riaprirla.";}
  else if(st==="ban"&&a.until){$("accT").textContent="Accesso sospeso";$("accP").textContent=`Il tuo accesso a XXV Hub è sospeso fino al ${accFmt(a.until)}. Dopo potrai rientrare normalmente.`}
  else{$("accT").textContent="Accesso non consentito";$("accP").textContent="Il tuo account non è abilitato a usare XXV Hub. Se pensi che sia un errore, scrivi all'assistenza."}
  $("accR").hidden=!a.reason;$("accR").textContent=a.reason?"Motivo: "+a.reason:"";
  $("accWho").textContent=[nm,em].filter(Boolean).join(" · ");$("accWho").hidden=!nm&&!em;
  $("accCheck").hidden=st!=="pending";
  if(!dlg.open){document.querySelectorAll("dialog[open]").forEach(d=>{if(d!==dlg)try{d.close()}catch(e){}});try{dlg.showModal()}catch(e){dlg.setAttribute("open","")}}
  clearInterval(accTimer);accTimer=setInterval(()=>accCheck(true),st==="pending"?20000:60000);
}
async function accCheck(fresh){if(!CV_USER_ID)return;try{const r=await fetch(CV_ACCT+"/me"+(fresh?"?fresh=1":""),{headers:{"x-hub-key":HK()},cache:"no-store"});if(r.status===401){sessionEnded();return}
  const m=await r.json();if(m&&m.role)setRole(m.role);if(m&&m.access)accShow(m.access)}catch(e){}}
$("accCheck").addEventListener("click",async()=>{const b=$("accCheck");b.disabled=true;await accCheck(true);setTimeout(()=>{b.disabled=false},1500)});
$("accOut").addEventListener("click",()=>signOutLocal(true));
$("accDlg").addEventListener("cancel",e=>e.preventDefault());
if(CV_USER_ID)accCheck(false);
// --- Genitori e tutori -------------------------------------------------------
// Il ruolo arriva dal server (login, registrazione, /me). Il genitore vede i dati ClasseViva del
// figlio in sola lettura: niente eventi, preferiti o compiti aggiunti, solo annotazioni sue.
function isParent(){return ls("ssh-role")==="parent"}
function setRole(r){if(r!=="parent"&&r!=="student")return;const was=ls("ssh-role");ls("ssh-role",r==="parent"?"parent":null);applyRole();if((was==="parent")!==(r==="parent")){try{render();renderAgendaList&&renderAgendaList()}catch(e){}}}
function applyRole(){const p=isParent();document.body.classList.toggle("parent",p);try{classLabel()}catch(e){}if(p)applyChatOn(false);const b=$("pnBox");if(b)b.hidden=!p;if(p)pnRender();}
let PN=[];try{PN=JSON.parse(ls("ssh-pnotes")||"[]")||[]}catch(e){PN=[]}
function pnSave(){ls("ssh-pnotes",JSON.stringify(PN));udPush()}
function pnRender(){const L=$("pnList");if(!L)return;
  const fd=d=>{const x=new Date(d+"T12:00");return ["dom","lun","mar","mer","gio","ven","sab"][x.getDay()]+" "+x.getDate()+" "+MESI[x.getMonth()]};
  const items=PN.slice().sort((a,b)=>(a.d||"9999")<(b.d||"9999")?-1:(a.d||"9999")>(b.d||"9999")?1:b.at-a.at);
  L.innerHTML=items.length?items.map(n=>`<div class="pnit" style="--pc:${n.m&&C[n.m]?C[n.m]:"#9a5b36"}"><p>${esc(n.t)}</p><span>${[n.d?fd(n.d):"",n.m?esc(n.m):"","scritta "+fd(new Date(n.at).toISOString().slice(0,10))].filter(Boolean).join(" · ")}</span><button type="button" data-pn="${esc(n.id)}" aria-label="Elimina annotazione">×</button></div>`).join(""):`<p class="pnempty">Nessuna annotazione per ora.</p>`}
$("pnDBtn").addEventListener("click",()=>openDatePicker("pnDBtn","pnD",true));
$("pnMBtn").addEventListener("click",()=>openSubjPicker("pnMBtn","pnM",true));
$("pnf").addEventListener("submit",e=>{e.preventDefault();const t=$("pnT").value.trim();if(!t)return;
  PN.push({id:"pn"+Date.now().toString(36),t:t.slice(0,600),d:$("pnD").value||"",m:$("pnM").value||"",at:Date.now()});PN=PN.slice(-200);pnSave();
  $("pnT").value="";$("pnD").value="";$("pnDBtn").textContent="—";$("pnDBtn").classList.add("placeholder");$("pnM").value="";$("pnMBtn").textContent="—";$("pnMBtn").classList.add("placeholder");pnRender()});
$("pnList").addEventListener("click",async e=>{const b=e.target.closest("[data-pn]");if(!b)return;if(!await hubAsk({t:"Eliminare questa annotazione?",ok:"Elimina",danger:true}))return;PN=PN.filter(n=>n.id!==b.dataset.pn);pnSave();pnRender()});
// scelta del ruolo nella registrazione
let SU_ROLE="student";
function suRole(r){SU_ROLE=r;document.querySelectorAll(".rolepick button").forEach(b=>b.setAttribute("aria-checked",b.dataset.role===r));
  document.querySelectorAll("#cvLoginDlg [data-for]").forEach(x=>x.hidden=x.dataset.for!==r);
  ["auSCvUid","auGCvUid"].forEach(id=>{const i=$(id);if(i)i.placeholder=r==="parent"?"Di solito inizia con G":""})}
document.querySelectorAll(".rolepick").forEach(g=>g.addEventListener("click",e=>{const b=e.target.closest("[data-role]");if(b)suRole(b.dataset.role)}));
// sezione "Genitori e tutori" nel profilo
let FAM=null,famAt=0;try{FAM=JSON.parse(ls("ssh-fam")||"null")}catch(e){}
let FAMSP=[];try{FAMSP=JSON.parse(ls("ssh-famsp")||"[]")||[]}catch(e){}
async function famLoad(force){if(!CV_USER_ID||(ACC&&!ACC.ok))return;if(!force&&Date.now()-famAt<120000)return;famAt=Date.now();
  try{const r=await fetch(CV_ACCT+"/family",{headers:{"x-hub-key":HK()},cache:"no-store"});if(!r.ok)return;const j=await r.json();
    if(j.role)setRole(j.role);if(j.role==="student"&&FAM&&FAM.cfg&&j.cfg&&FAM.dirty)j.cfg=FAM.cfg;FAM=j;ls("ssh-fam",JSON.stringify(j));
    if(j.role==="parent"&&j.child){ls("ssh-kidname",j.child.name||"");const kc=j.child.cls;if(kc&&kc!==ls("ssh-classe"))setClass(kc);else classLabel()}
        if(j.role==="parent"&&j.sov&&JSON.stringify(j.sov)!==JSON.stringify(KID_SOV)){KID_SOV=j.sov;reconcileSubj(CV);reconcileSubj(GC);if(CV.updated)ls("ssh-cv",JSON.stringify(CV));try{render();renderVoti&&renderVoti()}catch(e){}}
        if(j.role==="parent"){const nk=kidItems(j.shared);if(JSON.stringify(nk)!==JSON.stringify(KIDX)){KIDX=nk;try{render();renderAgendaList();renderNotes()}catch(e){}}}
    famRender();if(j.role==="student"&&j.linked)famPushSoon()}catch(e){}}
const FAM_PC=["#9a5b36","#ec4899","#0ea5e9","#22a06b","#e8892b","#e5484d"];
const ini=n=>String(n||"?").trim().split(/\s+/).map(w=>w[0]).slice(0,2).join("").toUpperCase();
const FAM_IC='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="8.5" cy="7" r="3"/><circle cx="17" cy="9.5" r="2.3"/><path d="M2.5 19.5c0-3.4 2.7-5.6 6-5.6s6 2.2 6 5.6M14.6 19.5c.2-2.6 1.4-4.1 3.3-4.1 1.9 0 3.4 1.5 3.6 4.1"/></svg>';
function famBlock(cfg){const out=new Set(),add=(d,eve)=>{out.add(d);if(eve){const x=new Date(d+"T12:00");x.setDate(x.getDate()-1);out.add(iso(x))}};
  const t=new Date(todayIso+"T12:00"),max=new Date(t);max.setDate(max.getDate()+190);const mx=iso(max);
  if(cfg.hol){SCHOOL_CAL.off.forEach(([a,b])=>{const x=new Date(a+"T12:00");let first=true;while(iso(x)<=b){if(iso(x)>=todayIso&&iso(x)<=mx)add(iso(x),first);first=false;x.setDate(x.getDate()+1)}})}
  if(cfg.ev){ALL().forEach(e=>{if(isStar(e.id)&&e.d>=todayIso&&e.d<=mx)add(e.d,true)});
    FAMSP.forEach(sp=>{[t.getFullYear(),t.getFullYear()+1].forEach(y=>{const d=y+"-"+sp.md;if(d>=todayIso&&d<=mx)add(d,true)})})}
  return [...out].sort()}
function famLim(){return Object.assign({delay:true,maxDays:7,cap:10,share:true},FAM&&FAM.limits||{})}
function famRelease(first,cfg){const blk=new Set(famBlock(cfg)),f=new Date(first+"T12:00"),cap=new Date(f);cap.setDate(cap.getDate()+famLim().cap);
  const r=new Date(f);r.setDate(r.getDate()+Math.min(+cfg.days||1,famLim().maxDays));
  const bad=x=>{const w=x.getDay();return (cfg.we&&(w===5||w===6||w===0))||blk.has(iso(x))};
  while(bad(r)&&r<cap)r.setDate(r.getDate()+1);
  if(bad(r)){const x=new Date(cap);while(x>f){if(!bad(x))return iso(x);x.setDate(x.getDate()-1)}}
  return iso(r)}
// cosa mostrare ai genitori: quello che aggiungi tu (agenda e compiti a voce) e i compiti di Classroom
function famItems(c){const out=[],from=iso(new Date(Date.now()-14*864e5));
  if(c.own){E.forEach(e=>{if(e.d&&e.d>=from)out.push({s:"me",k:e.k,d:e.d,m:e.m,n:e.n||""})});HW.forEach(n=>{if(n.d&&n.d>=from)out.push({s:"me",k:"compito",d:n.d,m:n.m||"",n:n.b||n.n||"",done:!!n.done})})}
  if(c.hw!==false)(GC.events||[]).forEach(e=>{if(e.d&&e.d>=from&&!e.done)out.push({s:"gc",k:e.k,d:e.d,m:e.m,n:e.n||""})});
  return out.slice(0,300)}
function famSov(){const ids=new Set((CV.grades||[]).map(g=>g.id).concat((CV.events||[]).map(e=>e.id))),o={};for(const k in SUBJ_OVERRIDE)if(ids.has(k))o[k]=SUBJ_OVERRIDE[k];return o}
let famT=0;function famPushSoon(){clearTimeout(famT);famT=setTimeout(famPush,700)}
let famSig="";function famShareCheck(){if(isParent()||!FAM||!FAM.cfg||!FAM.linked)return;const sg=JSON.stringify([famItems(FAM.cfg),famSov()]);if(sg!==famSig){famSig=sg;famPushSoon()}}
async function famPush(){if(!FAM||!FAM.cfg)return;const c=FAM.cfg;
  try{const r=await fetch(CV_ACCT+"/family",{method:"POST",headers:{"x-hub-key":HK(),"content-type":"application/json"},body:JSON.stringify({on:c.on,days:c.days,we:c.we,hol:c.hol,ev:c.ev,own:!!c.own,hw:c.hw!==false,block:famBlock(c),items:famItems(c),sov:famSov()})});if(r.ok){FAM.dirty=false;ls("ssh-fam",JSON.stringify(FAM))}}catch(e){}}
function famRender(){const el=$("famSec");if(!el)return;
  const fb=$("famBlk");if(fb)fb.hidden=!(CV_USER_ID&&FAM);
  if(!CV_USER_ID||!FAM)return;
  if(FAM.role==="parent"){$("famOpenT").textContent="Account da genitore o tutore";$("famOpenS").textContent=FAM.child?`Collegato a ${FAM.child.name}`:"Nessuno studente collegato"}
  else{const n=(FAM.parents||[]).length,on=FAM.cfg&&FAM.cfg.on;$("famOpenT").textContent="Genitori e tutori";$("famOpenS").textContent=(n?`${n} ${n===1?"collegato":"collegati"}`:"Nessuno collegato")+((FAM.limits&&FAM.limits.delay===false)?"":" · voti con calma "+(on?"attivo":"spento"))}
  const DN=["dom","lun","mar","mer","gio","ven","sab"],DNL=["domenica","lunedì","martedì","mercoledì","giovedì","venerdì","sabato"];
  if(FAM.role==="parent"){const k=FAM.child;
    el.innerHTML=`<div class="famhd"><span class="famic">${FAM_IC}</span><div><h2>Account da genitore o tutore</h2><p>Vedi orario, agenda, voti e assenze in sola lettura. Le annotazioni che scrivi le vedi solo tu.</p></div></div>
      ${k?`<div class="famchild"><i>${esc(ini(k.name))}</i><div><b>${esc(k.name)}</b><span>Collegato al suo profilo ClasseViva</span></div></div>`:`<div class="famempty"><b>Nessuno studente collegato su XXV Hub</b>I dati arrivano comunque dal tuo ClasseViva da genitore. Quando tuo figlio o tua figlia entra in XXV Hub, comparirà qui.</div>`}`;return}
  const c=FAM.cfg||{on:false,days:3,we:true,hol:true,ev:true,own:false,hw:true},P=FAM.parents||[],L=famLim();
  const first=todayIso,rel=famRelease(first,c),t0=new Date(first+"T12:00"),blk=new Set(famBlock(c));
  let strip="";for(let k=0;k<11;k++){const x=new Date(t0);x.setDate(x.getDate()+k);const d=iso(x),w=x.getDay();const b=(c.we&&(w===5||w===6||w===0))||blk.has(d);
    strip+=`<span class="${k===0?"today ":""}${d===rel&&c.on?"hit":b&&c.on?"blk":""}" title="${DNL[w]} ${x.getDate()}">${DN[w]}<b>${x.getDate()}</b></span>`}
  const rd=new Date(rel+"T12:00");
  el.innerHTML=`<div class="famgrid"><div>
    <div class="famhd"><span class="famic">${FAM_IC}</span><div><h2>Chi è collegato</h2><p>Chi segue i tuoi dati scolastici con il proprio account.</p></div></div>
    ${P.length?`<div class="fampeople">${P.map((p,i)=>`<span class="fampp" style="--pc:${FAM_PC[i%FAM_PC.length]};animation-delay:${i*60}ms"><i>${esc(ini(p.name))}</i>${esc(p.name)}</span>`).join("")}</div>`
      :`<div class="famempty"><b>Nessun genitore o tutore collegato</b>Per collegarsi, un genitore o tutore crea il suo account XXV Hub scegliendo «Genitore o tutore» ed entra con le proprie credenziali ClasseViva da genitore: il collegamento avviene da solo.</div>`}
    ${FAM.linked===false?`<p class="famnote">Non riesco ancora a riconoscere il tuo profilo ClasseViva: riprova più tardi.</p>`:""}
  </div>
  <div class="famdelay">
    <span class="famlab" style="margin-top:0">Cosa vedono</span>
    <div class="nprefs"><label><span>Compiti<small>Quelli di ClasseViva${L.share?" e, se l'hai collegato, di Classroom":""}</small></span><input type="checkbox" id="fmHw"${c.hw!==false?" checked":""}></label>
      <label${L.share?"":" hidden"}><span>Quello che aggiungi tu<small>Verifiche, compiti e impegni aggiunti a mano in Agenda e Registro</small></span><input type="checkbox" id="fmOwn"${c.own?" checked":""}></label></div>
    ${L.delay?"":'<div hidden>'}<span class="famlab">Voti</span>
    <div class="nprefs"><label><span>Voti con calma<small>I nuovi voti arrivano a genitori e tutori qualche giorno dopo, mai nei momenti sbagliati</small></span><input type="checkbox" id="fmOn"${c.on?" checked":""}></label></div>
    <div class="famdis${c.on?"":" off"}">
      <span class="famlab">Ritardo</span>
      <div class="seg" id="fmDays" role="group" aria-label="Giorni di ritardo" style="grid-template-columns:repeat(${[1,2,3,5,7,10,14].filter(n=>n<=L.maxDays).length},1fr)">${[1,2,3,5,7,10,14].filter(n=>n<=L.maxDays).map(n=>`<button type="button" data-d="${n}" aria-pressed="${+c.days===n}" aria-label="${n} ${n===1?"giorno":"giorni"}"><b>${n}</b><small>${n===1?"giorno":"giorni"}</small></button>`).join("")}</div>
      <span class="famlab">Non farli arrivare</span>
      <div class="nprefs"><label><span>Nel weekend<small>Né il venerdì, il sabato o la domenica</small></span><input type="checkbox" id="fmWe"${c.we?" checked":""}></label>
        <label><span>In vacanza e alla vigilia<small>Festività e vacanze del calendario del liceo</small></span><input type="checkbox" id="fmHol"${c.hol?" checked":""}></label>
        <label><span>Nei giorni speciali e alla vigilia<small>Eventi in evidenza ★ e le date qui sotto (compleanni…)</small></span><input type="checkbox" id="fmEv"${c.ev?" checked":""}></label></div>
      <span class="famlab">Giorni speciali</span>
      <div class="famsp">${FAMSP.map((sp,i)=>{const[m,d]=sp.md.split("-");return `<div><b>${esc(sp.n)}</b><span>${+d} ${MESI[+m-1]} · ogni anno</span><button type="button" data-spdel="${i}" aria-label="Togli">×</button></div>`}).join("")}</div>
      <div class="famadd"><input type="text" id="fmSpN" maxlength="40" placeholder="Es. il mio compleanno"><button type="button" class="customField placeholder" id="fmSpDBtn">Data</button><input type="hidden" id="fmSpD"><button type="button" class="go" id="fmSpAdd">Aggiungi</button></div>
      <span class="famlab">Anteprima</span>
      <div class="famstrip" aria-hidden="true">${strip}</div>
      <p class="famsum">Un voto preso oggi arriverebbe <b>${DNL[rd.getDay()]} ${rd.getDate()} ${MESI[rd.getMonth()]}</b>. Al massimo il ritardo è di ${L.cap} giorni.</p>
    </div>
    <p class="famnote">I voti arrivano comunque tutti, solo un po' dopo. Il registro ufficiale resta ClasseViva.</p>${L.delay?"":"</div>"}
  </div></div>`;
}
function famSet(k,v){if(!FAM||!FAM.cfg)FAM={...(FAM||{}),cfg:{on:false,days:3,we:true,hol:true,ev:true,own:false,hw:true}};FAM.cfg[k]=v;FAM.dirty=true;ls("ssh-fam",JSON.stringify(FAM));famRender();famPushSoon()}
$("famSec").addEventListener("change",e=>{const id=e.target.id;const m={fmOn:"on",fmWe:"we",fmHol:"hol",fmEv:"ev",fmOwn:"own",fmHw:"hw"}[id];if(m)famSet(m,e.target.checked)});
$("famSec").addEventListener("click",e=>{
  const d=e.target.closest("#fmDays [data-d]");if(d){famSet("days",+d.dataset.d);return}
  if(e.target.closest("#fmSpDBtn")){openDatePicker("fmSpDBtn","fmSpD",false,v=>{if(v){const x=new Date(v+"T12:00");$("fmSpDBtn").textContent=x.getDate()+" "+MESI[x.getMonth()];$("fmSpDBtn").classList.remove("placeholder")}});return}
  if(e.target.closest("#fmSpAdd")){const n=$("fmSpN").value.trim(),v=$("fmSpD").value;if(!n||!v){$("fmSpN").focus();return}
    FAMSP.push({n:n.slice(0,40),md:v.slice(5)});FAMSP=FAMSP.slice(-30);ls("ssh-famsp",JSON.stringify(FAMSP));udPush();famRender();famPushSoon();return}
  const x=e.target.closest("[data-spdel]");if(x){FAMSP.splice(+x.dataset.spdel,1);ls("ssh-famsp",JSON.stringify(FAMSP));udPush();famRender();famPushSoon()}});
$("famOpen").addEventListener("click",()=>{famRender();famLoad(true);try{$("famDlg").showModal()}catch(e){$("famDlg").setAttribute("open","")}$("famDlg").scrollTop=0});
$("famClose").addEventListener("click",()=>$("famDlg").close());
window.FAM_READY=true;applyRole();famRender();
if(CV_USER_ID)setTimeout(()=>famLoad(true),1800);

// --- Messaggi a tutto schermo dall'amministratore: ognuno si vede una volta, appena entri ---
let BCQ=[],bcAt=0,bcBusy=false;
async function bcCheck(force){
  if(!CV_USER_ID||(ACC&&!ACC.ok)||bcBusy)return;if(!force&&Date.now()-bcAt<60000)return;bcAt=Date.now();
  try{const r=await fetch(CV_ACCT+"/bcast",{headers:{"x-hub-key":HK()},cache:"no-store"});if(!r.ok)return;
    const j=await r.json(),have=new Set(BCQ.map(m=>m.id));(j.list||[]).forEach(m=>{if(!have.has(m.id))BCQ.push(m)});bcShow()}catch(e){}}
function bcShow(){
  const d=$("bcDlg");if(d.open||!BCQ.length)return;
  // aspetta che non ci siano altre finestre, il tour o la lente aperti
  if(document.querySelector("dialog[open]")||document.getElementById("tour")){clearTimeout(bcShow.t);bcShow.t=setTimeout(bcShow,1500);return}
  const m=BCQ[0];d.dataset.tone=m.tone||"ink";
  $("bcTitle").textContent=m.title;$("bcBody").textContent=m.body;
  $("bcDate").textContent=new Date(m.at).toLocaleDateString("it-IT",{day:"numeric",month:"long"});
  $("bcN").textContent=BCQ.length>1?`1 di ${BCQ.length}`:"";$("bcN").hidden=BCQ.length<2;
  $("bcOk").textContent=BCQ.length>1?"Avanti":"Ho letto";
  try{d.showModal()}catch(e){d.setAttribute("open","")}d.scrollTop=0;
}
$("bcOk").addEventListener("click",()=>{const m=BCQ.shift(),d=$("bcDlg");if(m)fetch(CV_ACCT+"/bcast",{method:"POST",headers:{"x-hub-key":HK(),"content-type":"application/json"},body:JSON.stringify({seen:m.id})}).catch(()=>{});
  if(BCQ.length){d.classList.remove("swap");void d.offsetWidth;d.classList.add("swap");const sv=d.open;try{d.close()}catch(e){}if(sv)bcShow()}else{try{d.close()}catch(e){}}});
$("bcDlg").addEventListener("cancel",e=>e.preventDefault());
if(CV_USER_ID)setTimeout(()=>bcCheck(true),2500);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)bcCheck(false)});
// Nome dell'account aggiornato a ogni avvio (l'amministratore può correggerlo).
if(CV_USER_ID&&ls("ssh-acct"))fetch(CV_ACCT+"/me",{headers:{"x-hub-key":HK()},cache:"no-store"}).then(r=>r.ok?r.json():null).then(m=>{if(m&&m.name&&m.name!==ls("ssh-acctname")){ls("ssh-acctname",m.name);renderProfilo()}}).catch(()=>{});
cvWake();cvSync();checkReminders();
function tick(){clock();if(def!==lastDef){sel=def;lastDef=def}render();sync(false);cvWake();cvSync();checkReminders()}
setInterval(tick,30000);
document.addEventListener("visibilitychange",()=>{if(!document.hidden)tick()});
window.addEventListener("pageshow",tick);
}

// --- Indicatore scorrevole (controlli segmentati e barra schede) -----------
// Una "goccia" sotto il pulsante attivo che scivola verso il nuovo con una
// molla leggera e si allunga un attimo mentre si muove, come su iOS. Le
// transizioni CSS ripartono dal valore attuale, quindi è interrompibile.
// Alcuni segmentati vengono ricreati a ogni render (es. Trimestre/Pentamestre):
// la posizione precedente è ricordata per id, così scorrono comunque.
(function(){
  const lastPos=new Map();
  const reduce=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
  function attach(g){
    g.dataset.th="1";
    const th=document.createElement("span");th.className="thumb";th.setAttribute("aria-hidden","true");
    g.prepend(th);
    let prev=g.id&&lastPos.get(g.id)||null;
    function place(){
      if(g.dataset.drag)return; // mentre il dito tiene premuto, l'indicatore lo guida la lente
      const a=g.querySelector('button[aria-pressed="true"],button[aria-current="true"]');
      if(!a||!g.getClientRects().length){th.classList.toggle("off",!a);return}
      th.classList.remove("off");
      const p={x:a.offsetLeft,y:a.offsetTop,w:a.offsetWidth,h:a.offsetHeight};
      if(!p.w)return;
      const moved=!!prev&&(prev.x!==p.x||prev.y!==p.y||prev.w!==p.w);
      if(!th.style.translate){ // indicatore nuovo (anche se il gruppo è stato ricreato): parte da dov'era
        const s=prev||p;
        th.style.transition="none";
        th.style.translate=`${s.x}px ${s.y}px`;th.style.width=s.w+"px";th.style.height=s.h+"px";
        th.offsetWidth;th.style.transition="";
      }
      if(g.dataset.resizing){th.style.transition="none";th.style.translate=`${p.x}px ${p.y}px`;th.style.width=p.w+"px";th.style.height=p.h+"px";prev=p;return}
      if(moved&&!reduce()&&prev.x!==p.x&&th.animate){
        th.animate([{scale:"1 1"},{scale:"1.1 .92"},{scale:"1 1"}],{duration:300,easing:"cubic-bezier(.3,.7,.4,1)"});
      }
      th.style.translate=`${p.x}px ${p.y}px`;th.style.width=p.w+"px";th.style.height=p.h+"px";
      prev=p;if(g.id)lastPos.set(g.id,p);
    }
    th._place=place;
    new MutationObserver(place).observe(g,{attributes:true,subtree:true,attributeFilter:["aria-pressed","aria-current"]});
    if(window.ResizeObserver)new ResizeObserver(place).observe(g);
    place();
  }
  const scan=()=>document.querySelectorAll(".seg:not([data-th]),nav:not([data-th])").forEach(attach);
  scan();
  new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
})();

// iPhone: senza un ascoltatore "touchstart" Safari non mostra lo stato premuto (:active) dei
// pulsanti al tocco, ma solo dopo; con questo la risposta visiva è immediata.
document.addEventListener("touchstart",()=>{},{passive:true});
// Finestre: toccando lo sfondo sfocato attorno si chiudono e si torna dove eri, come col
// pulsante di chiusura. Non per quelle obbligatorie (accesso, cookie). Si usa il pulsante di
// chiusura della finestra (Annulla, Più tardi, Fatto…) così ogni finestra fa la sua pulizia.
(function(){
  const NOBACK=new Set(["cvLoginDlg", "cookieDlg", "subjChoice", "accDlg", "bcDlg"]);
  const CLOSER={"sessDlg": "sessClose", "a2hsDlg": "a2hsClose", "privDlg": "privClose", "fsDlg": "fsDone", "prDlg": "prClose", "icsDlg": "icsClose", "notifDlg": "notifClose", "classDlg": "classClose", "dayDlg": "dayClose", "secDlg": "secClose", "dlg": "kno", "subjPickDlg": "subjPickClose", "datePickDlg": "dpClose", "editNameDlg": "editNameCancel", "chatHistDlg": "chatHistClose", "arcoDlg": "arcoFine", "fbDlg": "fbClose", "helpDlg": "helpClose", "discDlg": "discClose", "famDlg": "famClose", "imgView": "imgViewX", "subjAskDlg": "subjAskLater"};
  let downOut=false;
  const outside=(d,e)=>{if(e.target!==d)return false;const r=d.getBoundingClientRect();
    return e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom};
  // il tocco deve iniziare e finire sullo sfondo: trascinare fuori da un campo non chiude niente
  document.addEventListener("pointerdown",e=>{const d=e.target;downOut=d&&d.tagName==="DIALOG"&&d.open&&outside(d,e)},true);
  document.addEventListener("click",e=>{
    const d=e.target;if(!d||d.tagName!=="DIALOG"||!d.open||NOBACK.has(d.id))return;
    if(!outside(d,e)||!downOut)return;downOut=false;
    const b=CLOSER[d.id]&&document.getElementById(CLOSER[d.id]);
    if(b){if(b.hidden||b.disabled||!b.offsetParent)return;b.click();return}
    const ev=new Event("cancel",{cancelable:true});d.dispatchEvent(ev);
    if(!ev.defaultPrevented)d.close()},true);
})();
// --- Lente di vetro trascinabile (schede e segmentati, solo dita) -------------
// Come nelle app iOS: tieni premuto su una scheda o su un segmentato e l'indicatore si solleva
// diventando una lente di vetro più grande; trascinando segue il dito (e si allunga con la
// velocità), al rilascio scivola con una molla sull'opzione più vicina e la seleziona.
// Dentro la lente c'è una copia dei pulsanti piegata da un filtro SVG (lib/liquid-glass.js,
// MIT) che funziona anche su Safari/iPhone: la lente ingrandisce e curva icone e scritte.
(function(){
  let LGE=null;import("/lib/liquid-glass.js").then(m=>{LGE=m}).catch(()=>{});
  const B=16; // margine attorno al gruppo: la lente può crescere oltre i bordi
  const spring=(v,cb,k,c)=>{let x=v,vel=0,t=v,raf=0,last=0;
    const step=n=>{let r=Math.min(.1,(n-last)/1000||1/60);last=n;
      while(r>1e-6){const dt=Math.min(1/120,r);vel+=(-k*(x-t)-c*vel)*dt;x+=vel*dt;r-=dt}
      if(Math.abs(vel)<.02&&Math.abs(x-t)<.01){x=t;vel=0;raf=0;cb(x,0);return}
      cb(x,vel);raf=requestAnimationFrame(step)};
    return{set(n){t=n;if(!raf){last=performance.now();raf=requestAnimationFrame(step)}},get value(){return x},get busy(){return!!raf},stop(){cancelAnimationFrame(raf);raf=0}}};
  let S=null;
  const btnsOf=g=>[...g.children].filter(b=>b.tagName==="BUTTON"&&b.offsetWidth);
  function widthAt(list,x){
    let i=0;while(i<list.length-2&&x>list[i+1].offsetLeft)i++;
    const a=list[i],b=list[i+1]||a,f=Math.min(1,Math.max(0,(x-a.offsetLeft)/((b.offsetLeft-a.offsetLeft)||1)));
    return a.offsetWidth+(b.offsetWidth-a.offsetWidth)*f}
  function nearest(list,x){let bi=0,bd=1e9;list.forEach((b,i)=>{const d=Math.abs(b.offsetLeft-x);if(d<bd){bd=d;bi=i}});return bi}
  // Copia dei pulsanti dentro la lente: ogni pulsante è messo esattamente dove sta l'originale e
  // ne copia lo stile calcolato (così è identico in ogni layout: barra in basso su telefono,
  // barra in alto su tablet orizzontale e computer, selettori).
  const STY=["display","flexDirection","alignItems","justifyContent","gap","rowGap","columnGap","paddingTop","paddingRight","paddingBottom","paddingLeft",
    "fontFamily","fontSize","fontWeight","lineHeight","letterSpacing","textAlign","whiteSpace","width","height","boxSizing","borderRadius","opacity","textTransform"];
  function styleLike(src,dst){const cs=getComputedStyle(src);for(const k of STY)dst.style[k]=cs[k];dst.style.margin="0";dst.style.transform="none";dst.style.transition="none";dst.style.animation="none";
    const a=[...src.children],b=[...dst.children];a.forEach((x,i)=>{if(b[i])styleLike(x,b[i])})}
  function makeCopy(g){
    const c=document.createElement("div");
    c.className="lgcopy";c.setAttribute("aria-hidden","true");c.inert=true;
    Object.assign(c.style,{left:-(B+g.clientLeft)+"px",top:-(B+g.clientTop)+"px",width:g.offsetWidth+2*B+"px",height:g.offsetHeight+2*B+"px",display:"block",padding:"0"});
    [...g.children].forEach(ch=>{if(ch.tagName!=="BUTTON"||!ch.offsetWidth)return;
      const k=ch.cloneNode(true);[k,...k.querySelectorAll("*")].forEach(n=>{n.removeAttribute("id");n.removeAttribute("name");n.removeAttribute("for");
        [...n.attributes].forEach(a=>{if(a.name.startsWith("data-")&&a.name!=="data-ico")n.removeAttribute(a.name)})});
      k.tabIndex=-1;styleLike(ch,k);
      // icona disegnata con ::before (es. Auto/Chiaro/Scuro): stessa misura dell'originale
      if(ch.dataset.ico){const bw=getComputedStyle(ch,"::before").width;if(bw&&bw!=="auto")k.style.setProperty("--icw",bw)}
      Object.assign(k.style,{position:"absolute",left:ch.offsetLeft+g.clientLeft+B+"px",top:ch.offsetTop+g.clientTop+B+"px",width:ch.offsetWidth+"px",height:ch.offsetHeight+"px",minWidth:"0",maxWidth:"none",minHeight:ch.offsetHeight+"px",maxHeight:ch.offsetHeight+"px",boxSizing:"border-box"});
      c.appendChild(k)});
    return c}
  function render(){
    if(!S)return;const{g,th,list,rim,copy}=S,p=S.ps.value,x=S.xs.value;
    const a=list[0],w=widthAt(list,x),h0=a.offsetHeight,t0=a.offsetTop;
    const st=Math.min(14,Math.abs(S.xv)*.02);
    const W=w+w*.12*p+st,H=h0+h0*.26*p-st*.2,L=x+w/2-W/2,T=t0+h0/2-H/2,R=H/2;
    th.style.translate=`${L}px ${T}px`;th.style.width=W+"px";th.style.height=H+"px";
    // l'indicatore pieno sparisce mentre la lente è sollevata: su Safari il vetro arriva un
    // fotogramma dopo, e trascinando veloce il nero spuntava ai lati. Ricompare quando si appoggia.
    th.style.opacity=Math.max(0,1-p*3);
    rim.style.translate=`${L}px ${T}px`;rim.style.width=W+"px";rim.style.height=H+"px";rim.style.borderRadius=R+"px";rim.style.opacity=p;
    // copia ingrandita attorno al centro della lente; il ritaglio è nelle coordinate della copia
    const M=1+.14*p,cx=L+W/2+B,cy=T+H/2+B,lw=W/M,lh=H/M,lx=cx-lw/2,ly=cy-lh/2;
    copy.style.opacity=Math.min(1,p*1.6);copy.style.transformOrigin=`${cx}px ${cy}px`;copy.style.transform=`scale(${M})`;
    if(S.glass)S.glass.update({x:lx,y:ly,width:lw,height:lh,radius:lh/2});
    else{const CW=copy.offsetWidth,CH=copy.offsetHeight;copy.style.clipPath=`inset(${ly}px ${CW-lx-lw}px ${CH-ly-lh}px ${lx}px round ${lh/2}px)`}
    if(S.ending&&!S.ps.busy&&!S.xs.busy)finish()}
  function finish(){
    const s=S;S=null;if(!s)return;
    s.glass&&s.glass.destroy();s.copy.remove();s.rim.remove();
    delete s.g.dataset.drag;delete s.g.dataset.lens;s.th.style.borderRadius="";s.th.style.opacity="";
    requestAnimationFrame(()=>{if(s.g.dataset.drag)return;s.th.style.transition="";s.th._place&&s.th._place()})}
  // La lente compare solo se tieni premuto un attimo o se trascini: un tocco veloce resta un
  // tocco normale, istantaneo, senza niente che cambi sullo schermo prima del click.
  const HOLD=280;let P=null;
  function down(e){
    const g=e.currentTarget;
    // un nuovo tocco chiude la "finestra" in cui il click nativo del tocco precedente va ignorato:
    // così i tocchi rapidi uno dopo l'altro vengono sempre presi
    g._noclick=0;
    if(e.pointerType==="mouse"||!e.isPrimary)return;
    if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    // lente precedente che sta ancora tornando a posto: la chiudiamo subito
    let from=null;
    if(S){if(!S.ending||S.g!==g)return;from=S.xs.value;S.xs.stop();S.ps.stop();finish()}
    const b=e.target.closest("button");
    if(!b||b.parentElement!==g||b.disabled)return;
    const th=g.querySelector(":scope>.thumb");if(!th||th.classList.contains("off"))return;
    const list=btnsOf(g);if(list.length<2||list.some(x=>x.offsetTop!==list[0].offsetTop))return;
    if(P)clearTimeout(P.timer);
    P={g,b,th,list,from,pid:e.pointerId,sx:e.clientX};
    P.timer=setTimeout(()=>{if(P&&P.pid===e.pointerId)activate()},HOLD)}
  function activate(){
    const{g,b,th,list,from,pid,sx}=P;clearTimeout(P.timer);P=null;
    g.dataset.drag="1";g.dataset.lens="on";th.style.transition="none";
    const copy=makeCopy(g),rim=document.createElement("span");rim.className="lensrim";rim.setAttribute("aria-hidden","true");
    g.append(copy,rim);
    const cur=list.find(x=>x.getAttribute("aria-pressed")==="true"||x.getAttribute("aria-current")==="true")||b;
    S={g,th,list,copy,rim,pid,sx,moved:false,ending:false,xv:0,start:list.indexOf(cur),tap:list.indexOf(b)};
    const isNav=g.tagName==="NAV";
    if(LGE)try{S.glass=LGE.createGlass(copy,{clip:true,refraction:isNav?9:5,bezel:isNav?.6:.35,curvature:3,chroma:0,specular:.7,specularWidth:1.5})}catch(err){S.glass=null}
    S.xs=spring(from??cur.offsetLeft,(v,vel)=>{if(S){S.xv=vel;render()}},700,50);
    S.ps=spring(0,()=>render(),900,58);
    S.xs.set(b.offsetLeft);S.ps.set(1);render()}
  function move(e){
    if(P&&e.pointerId===P.pid&&!S){if(Math.abs(e.clientX-P.sx)<7)return;activate()}
    if(!S||e.pointerId!==S.pid||S.ending)return;
    const{g,list}=S;
    if(!S.moved){if(Math.abs(e.clientX-S.sx)<7)return;S.moved=true;try{g.setPointerCapture(e.pointerId)}catch(err){}}
    const r=g.getBoundingClientRect(),w=widthAt(list,S.xs.value);
    const x=e.clientX-r.left-g.clientLeft-w/2;
    S.tx=Math.min(list[list.length-1].offsetLeft,Math.max(list[0].offsetLeft,x));S.xs.set(S.tx)}
  function up(e){
    // tocco veloce: niente lente, ci pensa il click normale
    if(P&&e.pointerId===P.pid){clearTimeout(P.timer);P=null;return}
    if(!S||e.pointerId!==S.pid||S.ending)return;
    const{g,list}=S;S.ending=true;delete g.dataset.lens;
    const cancel=e.type==="pointercancel";
    // tocco semplice: l'opzione toccata; trascinamento: quella dove hai lasciato la lente
    let i=cancel?S.start:S.moved?nearest(list,S.tx??S.xs.value):S.tap;
    // opzione bloccata (es. pentamestre non iniziato): la lente torna dov'era e parte l'avviso
    const lk=list[i]&&list[i].getAttribute("aria-disabled")==="true"?list[i]:null;if(lk)i=S.start;
    S.xs.set(list[i].offsetLeft);S.ps.set(0);
    if(!cancel){
      // Il click lo facciamo partire noi anche per il tocco semplice: Safari su iPhone non manda
      // il click nativo se al tocco qualcosa cambia sullo schermo (la lente che compare).
      // Se il click nativo arriva comunque, viene ignorato per non selezionare due volte.
      g._noclick=1;clearTimeout(g._nct);g._nct=setTimeout(()=>{g._noclick=0},600);
      (lk||list[i]).click()}
    render()}
  function bind(g){
    if(g.dataset.lensb)return;g.dataset.lensb="1"; // gruppo già collegato alla lente
    g.addEventListener("pointerdown",down);g.addEventListener("pointermove",move);
    g.addEventListener("pointerup",up);g.addEventListener("pointercancel",up);
    // dopo un trascinamento il "click" nativo del dito non deve scegliere un'altra opzione
    g.addEventListener("click",ev=>{if(g._noclick&&ev.isTrusted){ev.stopImmediatePropagation();ev.preventDefault()}},true)}
  const scan=()=>document.querySelectorAll(".seg,nav").forEach(bind);
  scan();new MutationObserver(scan).observe(document.body,{childList:true,subtree:true});
})();

// --- Liquid Glass: rifrazione reale ai bordi (solo Chromium) ----------------
// backdrop-filter con un filtro SVG (feDisplacementMap) piega lo sfondo vicino
// ai bordi come una lente. Safari legge la regola ma non la disegna (e
// @supports mente), quindi si attiva solo su Chromium; altrove resta il vetro
// CSS con bordo speculare.
(function(){
  const ua=navigator.userAgent;
  if(!/Chrome\/|Chromium\//.test(ua)||/iPhone|iPad|iPod/.test(ua))return;
  if(matchMedia("(prefers-reduced-transparency: reduce)").matches)return;
  const NS="http://www.w3.org/2000/svg";
  const svg=document.createElementNS(NS,"svg");
  svg.setAttribute("aria-hidden","true");svg.setAttribute("width","0");svg.setAttribute("height","0");
  svg.style.cssText="position:absolute;width:0;height:0;overflow:hidden";
  document.body.appendChild(svg);
  document.documentElement.classList.add("lg-refract");
  let n=0;
  // Mappa di spostamento: neutra al centro, spinge verso l'interno vicino al bordo
  // (rettangolo arrotondato), con intensità che cresce verso il bordo.
  function mapURL(w,h,r,bez){
    const c=document.createElement("canvas");c.width=w;c.height=h;
    const ctx=c.getContext("2d"),img=ctx.createImageData(w,h),d=img.data;
    const hw=w/2,hh=h/2,ri=Math.max(r,.001);
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){
      const px=i+.5-hw,py=j+.5-hh,ax=Math.abs(px),ay=Math.abs(py),qx=ax-(hw-ri),qy=ay-(hh-ri);
      let nx=0,ny=0,dist;
      if(qx>0&&qy>0){const l=Math.hypot(qx,qy)||1;nx=qx/l*Math.sign(px);ny=qy/l*Math.sign(py);dist=ri-l}
      else if(qx>qy){nx=Math.sign(px);dist=hw-ax}else{ny=Math.sign(py);dist=hh-ay}
      const t=dist<bez?Math.min(1,1-dist/bez):0,m=t*t*(3-2*t);
      const k=(j*w+i)*4;d[k]=128-nx*m*127;d[k+1]=128-ny*m*127;d[k+2]=128;d[k+3]=255;
    }
    ctx.putImageData(img,0,0);return c.toDataURL();
  }
  function build(el){
    const w=Math.round(el.offsetWidth),h=Math.round(el.offsetHeight);if(!w||!h)return;
    const key=w+"x"+h;if(el.dataset.lgk===key)return;el.dataset.lgk=key;
    const r=Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius)||0,w/2,h/2);
    const bez=Math.min(18,h/2.2),scale=Math.round(bez*2.4);
    if(el._lgf)el._lgf.remove();
    const f=document.createElementNS(NS,"filter"),id="lg"+(n++);
    f.setAttribute("id",id);f.setAttribute("x","0");f.setAttribute("y","0");f.setAttribute("width",w);f.setAttribute("height",h);
    f.setAttribute("filterUnits","userSpaceOnUse");f.setAttribute("color-interpolation-filters","sRGB");
    f.innerHTML=`<feImage href="${mapURL(w,h,r,bez)}" x="0" y="0" width="${w}" height="${h}" preserveAspectRatio="none" result="map"/>`+
      `<feGaussianBlur in="SourceGraphic" stdDeviation="4" result="b"/>`+
      `<feDisplacementMap in="b" in2="map" scale="${scale}" xChannelSelector="R" yChannelSelector="G" result="d"/>`+
      `<feColorMatrix in="d" type="saturate" values="1.9" result="s"/>`+
      `<feComponentTransfer in="s"><feFuncR type="linear" slope="1.05"/><feFuncG type="linear" slope="1.05"/><feFuncB type="linear" slope="1.05"/></feComponentTransfer>`;
    svg.appendChild(f);el._lgf=f;el.dataset.lg=id;
    el.style.setProperty("--lg-filter",`url(#${id})`);
  }
  const all=()=>document.querySelectorAll(".lg").forEach(build);
  if(window.ResizeObserver){const ro=new ResizeObserver(es=>es.forEach(e=>build(e.target)));document.querySelectorAll(".lg").forEach(el=>ro.observe(el))}
  all();
})();
// Scorciatoie dell'icona (tieni premuto sull'icona, su Android): aprono direttamente una sezione.
(function(){const $=i=>document.getElementById(i),go=()=>{const h=location.hash.slice(1);if(!/^(agenda|voti|reg|chat|prof|sett|ticket)$/.test(h))return;history.replaceState(null,"",location.pathname);
  setTimeout(()=>{const b=h==="sett"?$("settBtn"):document.querySelector(`nav button[data-v="${h==="ticket"?"prof":h}"]`);if(b&&!b.hidden)b.click();if(h==="ticket")setTimeout(()=>{window.natOpen&&natOpen("aiuto");if(!$("myTk").hidden)$("myTk").click()},500)},60)};go();addEventListener("hashchange",go)})();
// Copia dei file dell'app sul dispositivo: si apre anche senza rete (vedi /sw.js). Nessun dato personale.
if("serviceWorker" in navigator)addEventListener("load",()=>{navigator.serviceWorker.register("/sw.js").then(()=>setTimeout(()=>window.pushSync&&pushSync(),1500)).catch(()=>{})});
// Senza rete: un avviso discreto, i dati già scaricati restano consultabili.
(function(){const p=document.createElement("div");p.className="offpill";p.setAttribute("role","status");p.hidden=true;p.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 3l18 18M8.5 16.4a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 5.2-2.7M19 12.9a10 10 0 0 0-3.3-2.2M2 9.3a15 15 0 0 1 4.6-2.9M22 9.3A15 15 0 0 0 11 5.1M12 20h.01"/></svg><span>Sei offline: vedi gli ultimi dati salvati</span>';document.body.appendChild(p);
  const up=()=>{p.hidden=navigator.onLine!==false};addEventListener("online",()=>{up();if(typeof cvWake==="function"){cvWokenAt=0;cvWake()}});addEventListener("offline",up);up()})();
