(function(){const ok=e=>false;["gesturestart","gesturechange","gestureend"].forEach(t=>document.addEventListener(t,e=>e.preventDefault(),{passive:false}));document.addEventListener("touchmove",e=>{if(e.touches&&e.touches.length>1)e.preventDefault()},{passive:false})})();
(()=>{
const B="https://smarthub-cv-bridge.edoardodimartinomusic.workers.dev";
const GID="402310944919-ie9nv4r8sharn4t1lh29shqdle4j57om.apps.googleusercontent.com";
const $=id=>document.getElementById(id);
const esc=s=>String(s==null?"":s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
// Sessione admin salvata sul dispositivo (dura 14 giorni sul server; «Esci» la chiude subito).
// Prima stava in sessionStorage, che su iPhone si svuota a ogni chiusura dell'app.
const ss={get:k=>{try{return localStorage.getItem(k)||sessionStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{sessionStorage.removeItem(k);v==null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){}}};
const D=864e5,MESI=["gen","feb","mar","apr","mag","giu","lug","ago","set","ott","nov","dic"];
const hm=t=>new Date(t).toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"});
const dm=t=>{const d=new Date(t);return d.getDate()+" "+MESI[d.getMonth()]};
const when=t=>{if(!t)return "mai";const d=new Date(t);return dm(d)+(d.getFullYear()!==new Date().getFullYear()?" "+d.getFullYear():"")+", "+hm(d)};
const ago=t=>{if(!t)return "mai";const s=(Date.now()-t)/1000;if(s<90)return "adesso";if(s<3600)return Math.round(s/60)+" min fa";if(s<86400)return Math.round(s/3600)+" h fa";const g=Math.round(s/86400);return g===1?"ieri":g<30?g+" giorni fa":dm(t)};
const dayKey=t=>new Date(t+3600e3).toISOString().slice(0,10);
const PAL=["#201c16","#9a5b36","#3a6ea5","#30a46c","#7b5ea7","#f5a623","#2a9d8f","#e5484d"];
const ink=()=>getComputedStyle(document.body).color;
const avColor=s=>{let h=0;for(const c of String(s))h=(h*31+c.charCodeAt(0))>>>0;return ["#9a5b36","#3a6ea5","#1f8a4c","#7b5ea7","#c2416b","#2a9d8f","#b7791f","#4a5568"][h%8]};
function avHTML(u,cls){const nm=u.name||u.cvUid,a=u.avatar||{};if(a.img)return `<span class="av${cls?" "+cls:""}" style="background:var(--chip) url('${a.img}') center/cover no-repeat"></span>`;return `<span class="av${cls?" "+cls:""}" style="background:${/^#[0-9a-f]{3,8}$/i.test(a.color||"")?a.color:avColor(nm)}">${esc(initials(nm))}</span>`}
const initials=n=>String(n||"?").split(" ").filter(Boolean).slice(0,2).map(x=>x[0]).join("").toUpperCase()||"?";
const VIEWN={oggi:"Oggi",agenda:"Agenda",voti:"Voti",reg:"Registro",chat:"Chat",prof:"Profilo",sett:"Settimana","reg-ass":"Assenze","reg-lez":"Lezioni","reg-note":"Note","reg-compiti":"Compiti","reg-circ":"Circolari"};

const views=["vLoad","vLogin","vSet","vDash","vUsers","vVer","vAi","vMsgs"];
let tab="dash",USERS=[],AT=0,filt="all",sel=null,AIS=null,ACCCFG=null,FAMCFG=null;
function show(v){if(v!=="vLoad"){$("noServ").hidden=true;holdOk()}views.forEach(x=>$(x).hidden=x!==v);const inApp=v==="vDash"||v==="vUsers"||v==="vVer"||v==="vAi"||v==="vMsgs";$("tabs").hidden=$("acts").hidden=!inApp;if(inApp)requestAnimationFrame(moveThumb)}
const msg=(id,t,ok)=>{const m=$(id);m.textContent=t||"";m.className="msg"+(t?(ok?" ok":" err"):"")};
// l'animazione d'apertura (boot.js) resta finché c'è qualcosa da mostrare: dati, accesso o errore
let holdOk;window.hubHold=new Promise(r=>holdOk=r);
const offline=()=>{show("vLoad");$("noServ").hidden=false;holdOk()};
const post=(p,body,h)=>fetch(B+p,{method:"POST",headers:Object.assign({"content-type":"application/json"},h||{}),body:JSON.stringify(body||{})});
const tokH=()=>({"x-hub-key":"adm:"+ss.get("xxv-adm")});

// occhio sulle password
const eyeOn='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>';
const eyeOff='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 3l18 18"/><path d="M10.6 5.1A10.8 10.8 0 0 1 12 5c6.5 0 10 7 10 7a17 17 0 0 1-3.2 4.1M6.6 6.6A17 17 0 0 0 2 12s3.5 7 10 7a10 10 0 0 0 5.4-1.6"/><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2"/></svg>';
document.querySelectorAll(".pw input").forEach(inp=>{const b=document.createElement("button");b.type="button";b.className="eye";b.setAttribute("aria-label","Mostra password");b.innerHTML=eyeOn;b.onclick=()=>{const v=inp.type==="password";inp.type=v?"text":"password";b.innerHTML=v?eyeOff:eyeOn};inp.parentNode.appendChild(b)});

// --- schede con indicatore che scorre ---
// sul telefono la barra schede esce dalla barra in alto e diventa una capsula in basso, come nell'app
const mqM=matchMedia("(max-width:1023px)");
function placeTabs(){const t=$("tabs");if(mqM.matches){if(t.parentNode!==document.body)document.body.appendChild(t)}else if(t.parentNode!==$("bar"))$("bar").insertBefore(t,$("acts"));requestAnimationFrame(moveThumb)}
mqM.addEventListener?mqM.addEventListener("change",placeTabs):mqM.addListener(placeTabs);placeTabs();
function moveThumb(){const b=document.querySelector("#tabs button[aria-current]");if(!b)return;$("thumb").style.width=b.offsetWidth+"px";$("thumb").style.transform=`translateX(${b.offsetLeft}px)`}
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(()=>moveThumb());
let rzT=0;window.addEventListener("resize",()=>{moveThumb();clearTimeout(rzT);rzT=setTimeout(()=>{if(USERS.length&&!$("vDash").hidden)renderDash()},200)});
$("tabs").addEventListener("click",e=>{const b=e.target.closest("button[data-t]");if(!b)return;setTab(b.dataset.t)});
function setTab(t){tab=t;document.querySelectorAll("#tabs button").forEach(x=>x.toggleAttribute("aria-current",x.dataset.t===t));moveThumb();show(t==="dash"?"vDash":t==="ver"?"vVer":t==="ai"?"vAi":t==="msg"?"vMsgs":"vUsers");if(t==="users")renderTable();if(t==="msg"){renderMsgs();loadBc()}if(t==="ver")renderVer();if(t==="ai")renderAi();window.scrollTo({top:0})}
// --- Notifiche push su questo dispositivo (service worker /admin/sw.js) ---
const NT_OK="serviceWorker" in navigator&&"PushManager" in window&&"Notification" in window;
const ntPrefs=()=>{const o={};document.querySelectorAll("#ntDlg [data-p]").forEach(i=>o[i.dataset.p]=i.checked);return o};
const isIOS=/iPhone|iPad/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const standalone=matchMedia("(display-mode: standalone)").matches||navigator.standalone;
async function ntSub(){if(!NT_OK)return null;const r=await navigator.serviceWorker.getRegistration("/admin/");return r?await r.pushManager.getSubscription():null}
const u8key=s=>{s=s.replace(/-/g,"+").replace(/_/g,"/");s+="===".slice((s.length+3)%4);return Uint8Array.from(atob(s),c=>c.charCodeAt(0))};
async function ntSync(test){const sub=await ntSub();if(!sub)return false;
  const r=await post("/admin/push",{sub:sub.toJSON(),prefs:ntPrefs(),dev:(isIOS?"iPhone/iPad":/Android/.test(navigator.userAgent)?"Android":"Computer"),test:!!test},tokH());return r.ok}
async function ntRender(){const sub=await ntSub().catch(()=>null),on=!!sub&&Notification.permission==="granted",b=$("ntOn");
  $("ntDot").hidden=!on;
  if(!NT_OK){$("ntState").textContent=isIOS&&!standalone?"Su iPhone e iPad le notifiche funzionano solo con il pannello aggiunto alla schermata Home.":"Questo browser non supporta le notifiche push.";b.hidden=true}
  else if(Notification.permission==="denied"){$("ntState").textContent="Le notifiche sono bloccate per questo sito: riattivale dalle impostazioni del browser o del telefono.";b.hidden=true}
  else{b.hidden=false;$("ntState").textContent=on?"Attive su questo dispositivo. Scegli cosa ricevere:":"Ricevi un avviso su questo dispositivo quando serve. Scegli cosa ricevere e attivale:";
    b.textContent=on?"Disattiva qui":"Attiva qui";b.className="btn i-bell "+(on?"danger":"go")}
  $("ntHelp").innerHTML=isIOS&&!standalone?"<b>iPhone/iPad:</b> apri il pannello in Safari, tocca Condividi → <b>Aggiungi alla schermata Home</b>, poi aprilo dall'icona \"XXV Admin\" e attiva le notifiche da qui (serve iOS 16.4 o successivo).":"Le notifiche arrivano anche a pannello chiuso. Puoi attivarle su più dispositivi."}
$("ntBtn").addEventListener("click",()=>{msg("ntMsg","");try{const p=JSON.parse(ss.get("xxv-adm-np")||"null");if(p)document.querySelectorAll("#ntDlg [data-p]").forEach(i=>i.checked=p[i.dataset.p]!==false)}catch(e){}ntRender();$("ntDlg").showModal()});
$("ntClose").addEventListener("click",()=>$("ntDlg").close());
document.querySelectorAll("#ntDlg [data-p]").forEach(i=>i.addEventListener("change",async()=>{ss.set("xxv-adm-np",JSON.stringify(ntPrefs()));if(await ntSub().catch(()=>null)){const ok=await ntSync().catch(()=>false);msg("ntMsg",ok?"Preferenze salvate.":"Non riesco a salvare: riprova.",ok)}}));
$("ntOn").addEventListener("click",async()=>{const b=$("ntOn");b.disabled=true;msg("ntMsg","");
  try{let sub=await ntSub();
    if(sub&&Notification.permission==="granted"){await post("/admin/push",{sub:sub.toJSON(),action:"remove"},tokH()).catch(()=>{});await sub.unsubscribe();msg("ntMsg","Notifiche disattivate su questo dispositivo.",true)}
    else{
      const perm=await Notification.requestPermission();if(perm!=="granted"){msg("ntMsg","Permesso non concesso.");return}
      const reg=await navigator.serviceWorker.register("/admin/sw.js",{scope:"/admin/"});await navigator.serviceWorker.ready;
      const kr=await fetch(B+"/admin/push/key",{headers:tokH(),cache:"no-store"});if(!kr.ok)throw 0;const {key}=await kr.json();
      sub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:u8key(key)});
      ss.set("xxv-adm-np",JSON.stringify(ntPrefs()));
      if(!(await ntSync(true)))throw 0;msg("ntMsg","Fatto! Ti ho mandato una notifica di prova.",true)}
  }catch(e){msg("ntMsg","Non è stato possibile attivarle. Riprova.")}
  finally{b.disabled=false;ntRender()}});
// toccando una notifica a pannello aperto: vai alla scheda indicata (#msg, #ai, #users)
const goHash=h=>{const t={"#msg":"msg","#ai":"ai","#users":"users"}[h];if(t&&ss.get("xxv-adm"))setTab(t)};
if(NT_OK)navigator.serviceWorker.addEventListener("message",e=>{if(e.data&&e.data.open)goHash(new URL(e.data.open).hash)});
window.addEventListener("hashchange",()=>goHash(location.hash));
// il service worker si registra di nuovo a ogni apertura (così si aggiorna), l'iscrizione resta
if(NT_OK)navigator.serviceWorker.getRegistration("/admin/").then(r=>{if(r)r.update().catch(()=>{});ntRender().catch(()=>{})});

// --- Online in tempo reale: WebSocket con il ponte (Durable Object "Presence") ---
let ONLINE={},pws=null,pRetry=0,pTimer=0,pPing=0,pPaint=0;
const PWS=B.replace(/^https:/,"wss:")+"/presence";
function paintOnline(){clearTimeout(pPaint);pPaint=setTimeout(()=>{
  const live=!!(pws&&pws.readyState===1&&pws._ok),list=Object.values(ONLINE).sort((a,b)=>a.since-b.since);
  const box=$("onl"),was=paintOnline.seen,n0=paintOnline.n;document.documentElement.style.setProperty("--pd",-Math.round(performance.now()%2800)+"ms");
  if(box)box.innerHTML=`<div class="onlhd"><span class="onln${n0!=null&&n0!==list.length?" chg":""}">${list.length}</span><h2>${list.length===1?"persona online ora":"persone online ora"}</h2><span class="live${live?" on":""}"><i${live?' class="ondot"':""}></i>${live?"In tempo reale":"Connessione…"}</span></div>`+
    (list.length?`<div class="onll">${list.map(o=>{const u=USERS.find(x=>x.id===o.h)||{name:"Account",id:o.h};return `<button class="onlu${was&&!was.has(o.h)?" new":""}" type="button" data-u="${esc(o.h)}">${avHTML(u)}<span><b>${esc(u.name||u.cvUid||"Account")}</b> <small>${o.page?"in "+esc(VIEWN[o.page]||o.page)+" · ":""}${esc(o.dev||"")} · da ${esc(ago(o.since).replace(" fa",""))}</small></span></button>`}).join("")}</div>`:`<p class="onl-empty">Nessuno sta usando l'app in questo momento.</p>`);
  paintOnline.seen=new Set(list.map(o=>o.h));paintOnline.n=list.length;
  if(!$("vUsers").hidden)renderTable();
  if(sel){const u=USERS.find(x=>x.id===sel);if(u)openUser(u.id,true)}
},120)}
function presenceConnect(){
  if(pws||!ss.get("xxv-adm")||document.hidden)return;
  try{pws=new WebSocket(PWS)}catch(e){pws=null;return}
  pws.onopen=()=>{pws.send(JSON.stringify({t:"auth",k:"adm:"+ss.get("xxv-adm")}));clearInterval(pPing);pPing=setInterval(()=>{if(pws&&pws.readyState===1)pws.send("ping")},25000)};
  pws.onmessage=e=>{let m=null;try{m=JSON.parse(e.data)}catch(x){return}
    if(m.t==="all"){pws._ok=true;pRetry=0;ONLINE={};(m.list||[]).forEach(o=>ONLINE[o.h]=o)}
    else if(m.t==="on"&&m.u)ONLINE[m.u.h]=m.u;
    else if(m.t==="pg"&&ONLINE[m.h])ONLINE[m.h].page=m.page;
    else if(m.t==="off"){delete ONLINE[m.h];const u=USERS.find(x=>x.id===m.h);if(u)u.seen=Math.max(u.seen||0,m.at||Date.now())}
    else if(m.t==="tk"){loadMsgs();return}
    else if(m.t==="acc"){load();return}
    else if(m.t==="typing"){mTyping(m.id);return}
    paintOnline()};
  pws.onclose=()=>{clearInterval(pPing);pws=null;paintOnline();if(!document.hidden&&ss.get("xxv-adm"))pTimer=setTimeout(presenceConnect,Math.min(30000,1500*2**pRetry++))};
  pws.onerror=()=>{};
}
document.addEventListener("visibilitychange",()=>{if(document.hidden){clearTimeout(pTimer);if(pws){pws.onclose=null;pws.close();pws=null}}else presenceConnect()});
setInterval(()=>{if(!pws)presenceConnect();else if(Object.keys(ONLINE).length)paintOnline()},30000);
document.addEventListener("click",e=>{const b=e.target.closest(".onlu");if(b){setTab("users");openUser(b.dataset.u)}});

$("chatOn").addEventListener("change",async e=>{const on=e.target.checked;e.target.disabled=true;
  try{const r=await post("/admin/chat",{on},tokH());if(!r.ok)throw 0;AIS=Object.assign(AIS||{},{chatOff:!on});renderAi()}
  catch(x){e.target.checked=!on;hubSay("Non riesco a salvare: riprova.")}finally{e.target.disabled=false}});

// --- Messaggi "Scrivici" dall'app (cifrati sul server, solo admin) ---
let MSGS=[],mFilt="all";
const MCAT={bug:"Problema",idea:"Idea",privacy:"Privacy",altro:"Altro"};
const uaShort=ua=>{ua=String(ua||"");const os=/iPhone/.test(ua)?"iPhone":/iPad/.test(ua)?"iPad":/Android/.test(ua)?"Android":/Mac OS X/.test(ua)?"Mac":/Windows/.test(ua)?"Windows":/Linux/.test(ua)?"Linux":"";
  const br=/EdgA?\//.test(ua)?"Edge":/CriOS|Chrome\//.test(ua)?"Chrome":/FxiOS|Firefox\//.test(ua)?"Firefox":/Safari\//.test(ua)?"Safari":"";return [os,br].filter(Boolean).join(" · ")||"—"};
let FBCFG=null;
async function loadMsgs(){try{const r=await fetch(B+"/admin/msgs",{headers:tokH(),cache:"no-store"});if(!r.ok)return;const jj=await r.json();
    // messaggi nuovi nella conversazione aperta: compaiono con l'animazione
    const prev={};MSGS.forEach(m=>prev[m.id]=(m.thread||[]).length);MSGS=jj.msgs||[];
    MSGS.forEach(m=>{if(prev[m.id]!=null&&(m.thread||[]).length>prev[m.id])m._fresh=true});
    if(jj.cfg){FBCFG=jj.cfg;if(document.activeElement!==$("fbMin")&&document.activeElement!==$("fbMax")){$("fbMin").value=FBCFG.min;$("fbMax").value=FBCFG.max}}msgBadge();
    if(tab!=="msg")return;
    if(!document.activeElement?.closest?.("#msgList textarea"))renderMsgs();
    else if(mOpen){ // stai scrivendo una risposta: si aggiorna solo la conversazione, il testo resta
      const m=MSGS.find(x=>x.id===mOpen),card=document.querySelector(`#msgList .mcard[data-id="${CSS.escape(mOpen)}"]`);
      if(m&&card){const tmp=document.createElement("div");tmp.innerHTML=msgDetail(m);const nth=tmp.querySelector(".mth"),oth=card.querySelector(".mth");if(nth&&oth){oth.replaceWith(nth);loadMImgs(card)}delete m._fresh}}
  }catch(e){}}
// "sta scrivendo…": quello dell'utente compare nella conversazione aperta; il tuo lo vede l'utente
let mTypT=0;
function mTyping(id){const card=document.querySelector(`#msgList .mcard.open[data-id="${CSS.escape(id)}"]`);if(!card)return;const th=card.querySelector(".mth");if(!th)return;
  let el=th.querySelector(".mtyp");if(!el){el=document.createElement("div");el.className="mb user mtyp fresh";el.innerHTML='<span class="dots"><i></i><i></i><i></i></span>';th.appendChild(el)}
  clearTimeout(mTypT);mTypT=setTimeout(()=>el.remove(),4500)}
let mTypSent=0;
$("msgList").addEventListener("input",e=>{const ta=e.target.closest("textarea");if(!ta||!pws||pws.readyState!==1||Date.now()-mTypSent<2500)return;
  const m=MSGS.find(x=>x.id===ta.closest(".mcard").dataset.id);if(!m||!m.from)return;mTypSent=Date.now();pws.send(JSON.stringify({t:"typing",h:m.from,id:m.id}))});
function msgBadge(){try{renderTodo()}catch(e){}const n=MSGS.filter(m=>!m.read).length,b=$("msgBadge");b.hidden=!n;b.textContent=n>99?"99+":n}
let mOpen=null;
const MSTN={open:"Aperto",progress:"In lavorazione",done:"Risolto"};
// spunte come su WhatsApp sulle tue risposte: una grigia inviata, due grigie arrivata nell'app, due blu letta
const M_DEL='<span class="mdel"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="8.5"/><path d="m6 6 12 12"/></svg>Messaggio eliminato</span>';
function mTicks(st){return `<svg class="mck ${st}" viewBox="0 0 20 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-label="${st==="read"?"Letto":st==="deliv"?"Consegnato":"Inviato"}">${st==="sent"?'<path d="M2.5 8.5 6 12l7.5-8"/>':'<path d="M1.5 8.5 5 12l7.5-8"/><path d="m9.2 10.8 1.2 1.2 7.5-8"/>'}</svg>`}
function msgDetail(m){
  const to=m.reply||m.email,u=m.from&&USERS.find(x=>x.id===m.from),th=m.thread&&m.thread.length?m.thread:[{by:"user",t:m.msg,at:m.at}],st=m.status||"open";
  const subj=encodeURIComponent("Re: il tuo ticket a XXV Hub"),body=encodeURIComponent("\n\n---\n"+th[0].t.slice(0,600));
  const tw=t=>new Date(t).toLocaleString("it-IT",{day:"numeric",month:"short",hour:"2-digit",minute:"2-digit"});
  return `<div class="mth">${th.map((x,i)=>`<div class="mb ${x.by==="admin"?"admin":"user"}${x.del?" del":""}${x.hid?" hid":""}${m._fresh&&i===th.length-1?" fresh":""}" data-at="${x.at}">${x.hid&&!x.del?'<span class="mhid">Eliminato dall\'utente · lo vedi solo tu</span>':""}${x.del?M_DEL:esc(x.t)}${!x.del&&(x.imgs||[]).length?`<div class="mimgs">${x.imgs.map(k=>`<button class="mimg" type="button" data-k="${esc(k)}" aria-label="Apri foto"><img alt=""></button>`).join("")}</div>`:""}<small>${x.by==="admin"?"Tu · ":""}${esc(tw(x.at))}${x.by==="admin"&&!x.del?mTicks(x.at<=(m.seenByUser||0)?"read":x.at<=(m.udel||0)?"deliv":"sent"):""}</small></div>`).join("")}</div>
    <p class="mmeta">${to?`Email <b>${esc(to)}</b> · `:"Nessuna email · "}${m.page?"da "+esc(VIEWN[m.page]||m.page)+" · ":""}${m.ver?"v"+esc(m.ver)+" · ":""}${esc(uaShort(m.ua))}${m.country?" · "+esc(m.country):""}</p>
    <div class="mrep">
      ${m.from?`<textarea placeholder="Scrivi una risposta: compare nell'app, in Profilo → I miei ticket" maxlength="4000"></textarea>`:`<p class="mhint">Inviato senza account: puoi rispondere solo via email${to?"":" (non ha lasciato un indirizzo)"}.</p>`}
      <div class="mrow">${m.from?`<button class="btn go i-send" type="button" data-a="send">Invia risposta</button>`:""}${to?`<a class="btn i-mail" data-a="reply" href="mailto:${esc(to)}?subject=${subj}&body=${body}">Rispondi via email</a>`:""}
        <span class="msts" role="group" aria-label="Stato">${["open","progress","done"].map(k=>`<button type="button" data-a="st" data-s="${k}" aria-pressed="${st===k}">${MSTN[k]}</button>`).join("")}</span></div>
      <div class="mrow msm">${m.read?`<button class="btn i-dot" type="button" data-a="unread">Segna da leggere</button>`:`<button class="btn i-check" type="button" data-a="read">Segna come letto</button>`}${u?`<button class="btn i-user" type="button" data-a="user">Apri account</button>`:""}<button class="btn danger i-trash" type="button" data-a="delete">Elimina</button></div>
    </div>`}
function renderMsgs(){
  // le risposte a metà non si perdono quando la lista si aggiorna
  const drafts={};document.querySelectorAll("#msgList .mcard textarea").forEach(t=>{if(t.value)drafts[t.closest(".mcard").dataset.id]=t.value});
  const n=MSGS.filter(m=>!m.read).length,open=MSGS.filter(m=>m.status!=="done").length;
  $("msgSub").textContent=MSGS.length?`${MSGS.length} ticket · ${n} da leggere · ${open} non risolti`:"";
  const list=MSGS.filter(m=>mFilt==="all"||(mFilt==="new"?!m.read:m.status!=="done"));
  if(!list.length){$("msgList").innerHTML=`<p class="empty">${MSGS.length?"Niente da mostrare con questo filtro.":"Ancora nessun ticket. Arrivano qui quando qualcuno usa Profilo → Apri un ticket nell'app."}</p>`;return}
  $("msgList").innerHTML=list.map(m=>{
    const who=m.name||m.email||"Senza account",th=m.thread&&m.thread.length?m.thread:[{by:"user",t:m.msg,at:m.at}],st=m.status||"open",last=th[th.length-1];
    const subj=(th[0].t||"").replace(/\s+/g," ").trim();
    return `<article class="mcard${m.read?"":" new"}${mOpen===m.id?" open":""}" data-id="${esc(m.id)}">
      <button class="mhead" type="button" data-a="toggle" aria-expanded="${mOpen===m.id}">
        <span class="mpills"><span class="mcat ${esc(m.cat)}">${esc(MCAT[m.cat]||"Altro")}</span><span class="mst ${esc(st)}">${MSTN[st]}</span></span>
        <span class="msum"><b>${esc(who)}</b><span>${esc(subj.slice(0,140))}</span></span>
        <span class="mside"><span class="when">${esc(ago(m.upd||m.at))}</span><span class="mcount">${last.by==="admin"?"Hai risposto":th.length>1?th.length+" messaggi":""}</span></span>
        <svg class="mchev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="m6 9 6 6 6-6"/></svg>
      </button>
      <div class="mdet"><div class="mdin">${mOpen===m.id?msgDetail(m):""}</div></div>
    </article>`}).join("");
  MSGS.forEach(m=>delete m._fresh);loadMImgs($("msgList"));
  document.querySelectorAll("#msgList .mcard").forEach(c=>{const t=c.querySelector("textarea");if(t&&drafts[c.dataset.id])t.value=drafts[c.dataset.id]})}
// foto allegate ai ticket (scadono da sole: 30 giorni, 7 dopo "Risolto")
const AIMG=new Map();
function loadMImgs(root){root.querySelectorAll(".mimg[data-k]:not([data-l])").forEach(b=>{b.dataset.l="1";const k=b.dataset.k,img=b.querySelector("img"),show=u=>{img.src=u;img.onload=()=>img.classList.add("ok")};
  if(AIMG.has(k))return show(AIMG.get(k));
  fetch(B+"/feedback/img?k="+encodeURIComponent(k),{headers:tokH()}).then(r=>r.ok?r.blob():Promise.reject()).then(bl=>{const u=URL.createObjectURL(bl);AIMG.set(k,u);show(u)}).catch(()=>{b.textContent="Foto scaduta";b.removeAttribute("data-k")})})}
document.addEventListener("click",e=>{const b=e.target.closest(".mimg[data-k]");if(!b||!AIMG.has(b.dataset.k))return;$("imgVI").src=AIMG.get(b.dataset.k);$("imgV").showModal()});
function msgToggle(card){
  const id=card.dataset.id,m=MSGS.find(x=>x.id===id);if(!m)return;
  const opening=!card.classList.contains("open");
  document.querySelectorAll("#msgList .mcard.open").forEach(c=>{if(c!==card){c.classList.remove("open");c.querySelector(".mhead").setAttribute("aria-expanded","false")}});
  mOpen=opening?id:null;
  if(opening){card.querySelector(".mdin").innerHTML=msgDetail(m);loadMImgs(card);
    const lastU=(m.thread||[]).filter(x=>x.by==="user").reduce((a,x)=>Math.max(a,x.at),0);
    if(!m.read||lastU>(m.aseen||0)){m.read=true;m.aseen=Date.now();card.classList.remove("new");msgBadge();post("/admin/msg",{id,action:"read"},tokH()).catch(()=>{})}}
  requestAnimationFrame(()=>{card.classList.toggle("open",opening);card.querySelector(".mhead").setAttribute("aria-expanded",String(opening));
    if(opening)setTimeout(()=>card.scrollIntoView({block:"nearest",behavior:"smooth"}),260)})}
async function msgAct(id,action,extra){const m=MSGS.find(x=>x.id===id);if(!m)return false;
  try{const r=await post("/admin/msg",Object.assign({id,action},extra||{}),tokH());if(!r.ok)throw 0;
    if(action==="delete")MSGS=MSGS.filter(x=>x.id!==id);
    else if(action==="read"||action==="unread")m.read=action==="read";
    else if(action==="status"){m.status=extra.status;m.read=true;m.upd=Date.now()}
    else if(action==="reply"){const now=Date.now();m.thread=(m.thread&&m.thread.length?m.thread:[{by:"user",t:m.msg,at:m.at}]).concat({by:"admin",t:extra.text,at:now});m.read=true;m.upd=now;m._fresh=true;if(m.status!=="done")m.status="progress"}
    if(action==="delete"&&mOpen===id)mOpen=null;
    msgBadge();renderMsgs();return true}catch(e){loadMsgs();return false}}
// tieni premuto un messaggio (o tasto destro) per eliminarlo per tutti
function mShowDel(mb){document.querySelectorAll("#msgList .mdelbtn").forEach(x=>{if(x.closest(".mb")!==mb)x.remove()});
  if(!mb||mb.querySelector(".mdelbtn"))return;if(navigator.vibrate)navigator.vibrate(12);
  const btn=document.createElement("button");btn.type="button";btn.className="mdelbtn";btn.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/></svg><span>Elimina per tutti</span>';mb.appendChild(btn)}
(()=>{let t=0,x0=0,y0=0;const box=$("msgList");
  box.addEventListener("pointerdown",e=>{const mb=e.target.closest(".mb:not(.del):not(.mtyp)");if(!mb||e.target.closest(".mdelbtn,.mimg"))return;x0=e.clientX;y0=e.clientY;clearTimeout(t);t=setTimeout(()=>mShowDel(mb),480)});
  box.addEventListener("pointermove",e=>{if(Math.abs(e.clientX-x0)>8||Math.abs(e.clientY-y0)>8)clearTimeout(t)});
  ["pointerup","pointercancel","pointerleave"].forEach(k=>box.addEventListener(k,()=>clearTimeout(t)));
  box.addEventListener("contextmenu",e=>{const mb=e.target.closest(".mb:not(.del):not(.mtyp)");if(mb){e.preventDefault();mShowDel(mb)}})})();
$("msgList").addEventListener("click",e=>{
  const db=e.target.closest(".mdelbtn");
  if(db){const mb=db.closest(".mb"),id=db.closest(".mcard").dataset.id,at=+mb.dataset.at;
    if(!db.dataset.sure){db.dataset.sure="1";db.lastChild.textContent="Tocca di nuovo";return}
    db.disabled=true;post("/admin/msg",{id,action:"delmsg",at},tokH()).then(r=>{if(!r.ok)throw 0;const m=MSGS.find(x=>x.id===id),x=m&&(m.thread||[]).find(y=>y.at===at);if(x){x.del=true;x.t="";x.imgs=[]}renderMsgs()}).catch(()=>{db.disabled=false});return}
  if(!e.target.closest(".mb"))document.querySelectorAll("#msgList .mdelbtn").forEach(x=>x.remove());
  const b=e.target.closest("[data-a]");if(!b)return;const id=b.closest(".mcard").dataset.id,a=b.dataset.a,m=MSGS.find(x=>x.id===id);
  if(a==="toggle"){msgToggle(b.closest(".mcard"));return}
  if(a==="reply"){if(m&&!m.read)msgAct(id,"read");return}
  if(a==="user"){if(m&&m.from){setTab("users");openUser(m.from)}return}
  if(a==="st"){msgAct(id,"status",{status:b.dataset.s});return}
  if(a==="send"){const ta=b.closest(".mcard").querySelector("textarea"),t=ta.value.trim();if(!t){ta.focus();return}b.disabled=true;b.textContent="Invio…";
    msgAct(id,"reply",{text:t,status:m.status==="done"?"done":"progress"}).then(ok=>{if(!ok){b.disabled=false;b.textContent="Invia risposta"}});return}
  if(a==="delete"&&!b.dataset.sure){b.dataset.sure="1";b.textContent="Tocca di nuovo per eliminare";setTimeout(()=>{if(b.isConnected){delete b.dataset.sure;b.textContent="Elimina"}},3000);return}
  msgAct(id,a)});
$("fbSave").addEventListener("click",async()=>{const min=+$("fbMin").value,max=+$("fbMax").value;
  if(!(min>=1&&min<=500))return msg("fbSetMsg","Il minimo va da 1 a 500 caratteri.");
  if(!(max>=50&&max<=20000))return msg("fbSetMsg","Il massimo va da 50 a 20000 caratteri.");
  if(min>=max)return msg("fbSetMsg","Il minimo deve essere più piccolo del massimo.");
  const b=$("fbSave");b.disabled=true;
  try{const r=await post("/admin/fbcfg",{min,max},tokH());if(!r.ok)throw 0;FBCFG={min,max};msg("fbSetMsg",`Salvato: da ${min} a ${max} caratteri. Vale subito nell'app.`,true)}
  catch(e){msg("fbSetMsg","Non riesco a salvare: riprova.")}finally{b.disabled=false}});
$("msgFilt").addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;mFilt=b.dataset.f;$("msgFilt").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));renderMsgs()});
setInterval(()=>{if(ss.get("xxv-adm")&&!document.hidden)loadMsgs()},60000);

// --- storico delle versioni (da /changelog.json) ---
let CL=null;
async function renderVer(){
  if(!CL){try{CL=await (await fetch("/changelog.json",{cache:"no-store"})).json()}catch(e){$("verList").innerHTML='<p class="empty">Non riesco a caricare lo storico.</p>';return}}
  const V=CL.versions||[],minors={};
  V.forEach(x=>{const k=x.v.split(".").slice(0,2).join(".");(minors[k]=minors[k]||[]).push(x)});
  const nItems=V.reduce((a,x)=>a+x.items.length,0);
  $("verSub").textContent=`Versione attuale ${CL.current} · ${CL.channel} · ${V.length} aggiornamenti, ${nItems} novità`;
  $("verList").innerHTML=Object.entries(minors).map(([k,list],gi)=>`<div class="vgroup fade" style="animation-delay:${gi*40}ms"><div class="vgh"><b>${esc(k)}</b><span>${esc(list[list.length-1].t)}${list.length>1?` · ${list.length} aggiornamenti`:""}</span></div>
    <div class="vtl">${list.map(x=>`<div class="vitem${x.v===CL.current?" cur":""}"><i></i><div class="vbody"><div class="vtop"><b>${esc(x.v)}</b>${x.v===CL.current?`<span class="vnow">Attuale</span>`:""}<span class="vt">${esc(x.t)}</span><span class="vd">${dm(Date.parse(x.d+"T12:00"))}</span></div><ul>${x.items.map(it=>`<li>${esc(it)}</li>`).join("")}</ul></div></div>`).join("")}</div></div>`).join("");
}
$("home").onclick=()=>{if(!$("tabs").hidden)setTab("dash")};

// --- tooltip dei grafici ---
document.addEventListener("pointermove",e=>{const t=e.target.closest&&e.target.closest("[data-tip]");const tip=$("tip");if(!t){tip.classList.remove("on");return}tip.textContent=t.dataset.tip;tip.style.left=e.clientX+"px";tip.style.top=e.clientY+"px";tip.classList.add("on")});

// --- dati ---
async function load(){
  if(!ss.get("xxv-adm"))return start();
  $("refresh").classList.add("spin");
  try{
    const r=await fetch(B+"/admin",{headers:tokH(),cache:"no-store"});
    if(r.status===401){ss.set("xxv-adm",null);return start()}
    if(!r.ok)throw 0;
    const d=await r.json();USERS=(d.users||[]).filter(u=>u.id!=="owner");AT=d.at||Date.now();AIS=d.ai||null;ACCCFG=d.access||null;FAMCFG=d.fam||null;renderAcc();if($("famAdmDlg").open)renderFamAdm();
    loadMsgs();loadLog();presenceConnect();fillClassFilter();renderDash();paintOnline();renderTable();
    if(location.hash&&!load._h){load._h=1;const t={"#msg":"msg","#ai":"ai","#users":"users"}[location.hash];if(t)tab=t}if(tab==="ai")renderAi();if(sel){const u=USERS.find(x=>x.id===sel);u?openUser(u.id,true):closeUser()}
    setTab(tab);
  }catch(e){offline()}
  finally{$("refresh").classList.remove("spin")}
}
async function start(){
  try{const d=await (await fetch(B+"/admin/status",{cache:"no-store"})).json();
    if(d.set){show("vLogin")}else{setMode("set");show("vSet")}
  }catch(e){offline()}
}

// --- grafici (SVG fatti a mano) ---
function spark(vals,color){
  const w=96,h=36,mx=Math.max(1,...vals),n=vals.length;
  const pts=vals.map((v,i)=>[i/(n-1||1)*w,h-2-(v/mx)*(h-6)]);
  const line=pts.map((p,i)=>(i?"L":"M")+p[0].toFixed(1)+" "+p[1].toFixed(1)).join("");
  return `<svg class="spark" viewBox="0 0 ${w} ${h}"><path d="${line} L${w} ${h} L0 ${h}Z" fill="${color}" opacity=".12"/><path d="${line}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
}
function bars(vals,labels,opt){
  opt=opt||{};const W=opt.W||560,H=opt.H||200,pl=28,pb=26,pt=10,n=vals.length,mx=Math.max(1,...vals),step=Math.max(1,Math.ceil(mx/4));const top=step*4;
  const bw=(W-pl)/n,gap=Math.min(6,bw*.28);
  let g="";for(let i=0;i<=4;i++){const y=pt+(H-pb-pt)*(1-i/4);g+=`<line x1="${pl}" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${pl-8}" y="${y+4}" text-anchor="end" font-size="11" fill="var(--mute)">${step*i}</text>`}
  const b=vals.map((v,i)=>{const h=(H-pb-pt)*v/top,x=pl+i*bw+gap/2,y=H-pb-h,last=i===n-1&&opt.hl!==false;
    return `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${(bw-gap).toFixed(1)}" height="${Math.max(h,v?2:0).toFixed(1)}" rx="${Math.min(5,(bw-gap)/2).toFixed(1)}" fill="${last?"var(--accent)":"var(--ink)"}" opacity="${last?1:.85}" data-tip="${esc(labels[i])}: ${v}${opt.unit||""}"><animate attributeName="height" from="0" to="${Math.max(h,v?2:0).toFixed(1)}" dur=".6s" fill="freeze" calcMode="spline" keySplines=".2 .8 .2 1"/><animate attributeName="y" from="${H-pb}" to="${y.toFixed(1)}" dur=".6s" fill="freeze" calcMode="spline" keySplines=".2 .8 .2 1"/></rect>`}).join("");
  const every=n<=8?1:Math.ceil(n/(W/95));
  const xl=labels.map((l,i)=>(i%every===0&&(n-1-i)>=every*.6)||i===n-1?`<text x="${(pl+i*bw+bw/2).toFixed(1)}" y="${H-8}" text-anchor="middle" font-size="11" fill="var(--mute)">${esc(l)}</text>`:"").join("");
  return `<svg class="chart" viewBox="0 0 ${W} ${H}">${g}${b}${xl}</svg>`;
}
function area(vals,labels,W){
  W=W||560;const H=200,pl=28,pb=26,pt=10,n=vals.length,mx=Math.max(1,...vals),step=Math.max(1,Math.ceil(mx/4)),top=step*4;
  const X=i=>pl+i/(n-1||1)*(W-pl),Y=v=>pt+(H-pb-pt)*(1-v/top);
  let g="";for(let i=0;i<=4;i++){const y=Y(step*i);g+=`<line x1="${pl}" x2="${W}" y1="${y}" y2="${y}" stroke="var(--line)"/><text x="${pl-8}" y="${y+4}" text-anchor="end" font-size="11" fill="var(--mute)">${step*i}</text>`}
  const line=vals.map((v,i)=>(i?"L":"M")+X(i).toFixed(1)+" "+Y(v).toFixed(1)).join("");
  const every=Math.ceil(n/(W/95));
  const xl=labels.map((l,i)=>(i%every===0&&(n-1-i)>=every*.6)||i===n-1?`<text x="${X(i).toFixed(1)}" y="${H-8}" text-anchor="${i===0?"start":i===n-1?"end":"middle"}" font-size="11" fill="var(--mute)">${esc(l)}</text>`:"").join("");
  const hit=vals.map((v,i)=>`<rect x="${(X(i)-(W-pl)/n/2).toFixed(1)}" y="${pt}" width="${((W-pl)/n).toFixed(1)}" height="${H-pb-pt}" fill="transparent" data-tip="${esc(labels[i])}: ${v} account"/>`).join("");
  const lx=X(n-1),ly=Y(vals[n-1]);
  return `<svg class="chart" viewBox="0 0 ${W} ${H}"><defs><linearGradient id="ag" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--accent)" stop-opacity=".28"/><stop offset="1" stop-color="var(--accent)" stop-opacity="0"/></linearGradient></defs>${g}<path d="${line} L${X(n-1)} ${H-pb} L${pl} ${H-pb}Z" fill="url(#ag)"/><path d="${line}" fill="none" stroke="var(--accent)" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"><animate attributeName="stroke-dashoffset" from="1" to="0" dur=".9s" fill="freeze" calcMode="spline" keySplines=".2 .8 .2 1"/></path><circle cx="${lx}" cy="${ly}" r="5" fill="var(--accent)" stroke="var(--card)" stroke-width="2.5"/>${hit}${xl}</svg>`;
}
function donut(parts,center,sub){
  const tot=parts.reduce((a,p)=>a+p[1],0)||1,R=60,r=42,C=2*Math.PI*((R+r)/2),sw=R-r;let off=0;
  const segs=parts.filter(p=>p[1]>0).map((p,i)=>{const len=p[1]/tot*C,gap=parts.filter(q=>q[1]>0).length>1?3:0;const s=`<circle cx="75" cy="75" r="${(R+r)/2}" fill="none" stroke="${p[2]}" stroke-width="${sw}" stroke-dasharray="${Math.max(0,len-gap)} ${C}" stroke-dashoffset="${-off}" transform="rotate(-90 75 75)" data-tip="${esc(p[0])}: ${p[1]} (${Math.round(p[1]/tot*100)}%)"><animate attributeName="stroke-dasharray" from="0 ${C}" to="${Math.max(0,len-gap)} ${C}" dur=".8s" fill="freeze" calcMode="spline" keySplines=".2 .8 .2 1"/></circle>`;off+=len;return s}).join("");
  return `<div class="donutwrap"><svg class="chart" viewBox="0 0 150 150"><circle cx="75" cy="75" r="${(R+r)/2}" fill="none" stroke="var(--chip)" stroke-width="${sw}"/>${segs}<text x="75" y="76" text-anchor="middle" font-size="26" font-weight="800" fill="currentColor">${esc(center)}</text><text x="75" y="95" text-anchor="middle" font-size="11" fill="var(--mute)">${esc(sub)}</text></svg>
    <div class="legend">${parts.map(p=>`<span><i style="background:${p[2]}"></i>${esc(p[0])}<b>${p[1]}</b></span>`).join("")}</div></div>`;
}
function hbars(items){
  if(!items.length)return `<p class="empty">Ancora nessun dato.</p>`;
  const mx=Math.max(1,...items.map(x=>x[1]));
  return `<div class="hbars">${items.map(([l,v],i)=>`<div class="hb" data-tip="${esc(l)}: ${v}"><span>${esc(l)}</span><div><i style="width:${(v/mx*100).toFixed(1)}%;animation-delay:${i*40}ms${i?";opacity:.8":";background:var(--accent)"}"></i></div><b>${v}</b></div>`).join("")}</div>`;
}
const card=(cls,title,sub,body)=>`<div class="card ${cls} fade"><div class="ch"><h3>${title}</h3>${sub?`<span>${sub}</span>`:""}</div>${body}</div>`;

const lastDev=u=>(u.devs||[]).slice().sort((a,b)=>(b.last||0)-(a.last||0))[0]||null;
const activeIn=(u,days)=>{const now=AT;for(let i=0;i<days;i++)if((u.days||{})[dayKey(now-i*D)])return true;return !!(u.seen&&now-u.seen<days*D)};
const syncState=u=>{const t=u.updated?Date.parse(u.updated):0;if(!t)return["mai","r"];const a=AT-t;return a<2*3600e3?["ok","g"]:a<D?["oggi","g"]:a<3*D?["ritardo","o"]:["ferma","r"]};

function renderDash(){
  const U=USERS,n=U.length,now=AT;
  const keys=[...Array(30)].map((_,i)=>dayKey(now-(29-i)*D));
  const dau=keys.map(k=>U.filter(u=>(u.days||{})[k]).length);
  const today=dau[29],a7=U.filter(u=>activeIn(u,7)).length;
  const created=U.map(u=>u.acctCreated||u.created).filter(Boolean);
  const new7=created.filter(t=>now-t<7*D).length;
  const s24=U.filter(u=>u.updated&&now-Date.parse(u.updated)<D).length;
  const grow=keys.map(k=>created.filter(t=>dayKey(t)<=k).length);
  const wk=[...Array(8)].map((_,i)=>U.filter(u=>{for(let j=0;j<7;j++)if((u.days||{})[dayKey(now-((7-i)*7+j)*D)])return true;return false}).length);
  $("kpis").innerHTML=[
    ["Account",n,new7?`<em class="up">+${new7} questa settimana</em>`:`<em>nessuno nuovo questa settimana</em>`,spark(grow,"var(--accent)")],
    ["Attivi oggi",today,`<em>${n?Math.round(today/n*100):0}% degli account</em>`,spark(dau.slice(-14),"var(--ink)")],
    ["Attivi in 7 giorni",a7,`<em>${n?Math.round(a7/n*100):0}% degli account</em>`,spark(wk,"var(--ink)")],
    ["Sincronizzati 24 h",s24,`<em>${n-s24} da controllare</em>`,""]
  ].map(([l,v,e,sp],i)=>`<div class="card kpi fade" style="animation-delay:${i*50}ms"><small>${l}</small><b>${v}</b>${e}${sp}</div>`).join("");

  // dispositivi
  const osC={};let pwa=0,withDev=0;U.forEach(u=>{const d=lastDev(u);if(!d)return;withDev++;osC[d.os]=(osC[d.os]||0)+1;if((u.devs||[]).some(x=>x.pwa))pwa++});
  const osParts=Object.entries(osC).sort((a,b)=>b[1]-a[1]).map(([k,v],i)=>[k,v,PAL[i%PAL.length]]);
  const brC={};U.forEach(u=>{const d=lastDev(u);if(d)brC[d.br]=(brC[d.br]||0)+1});
  // sezioni
  const vt={};U.forEach(u=>Object.entries(u.views||{}).forEach(([k,v])=>vt[k]=(vt[k]||0)+v));
  const vItems=Object.entries(vt).sort((a,b)=>b[1]-a[1]).slice(0,9).map(([k,v])=>[VIEWN[k]||k,v]);
  // sync
  const sc={"Nelle ultime 2 ore":0,"Oggi":0,"In ritardo (1–3 giorni)":0,"Ferma da più di 3 giorni":0,"Mai sincronizzati":0};
  U.forEach(u=>{const s=syncState(u)[0];sc[s==="ok"?"Nelle ultime 2 ore":s==="oggi"?"Oggi":s==="ritardo"?"In ritardo (1–3 giorni)":s==="ferma"?"Ferma da più di 3 giorni":"Mai sincronizzati"]++});
  // metodo
  const g=U.filter(u=>u.google&&!u.hasPw).length,e=U.filter(u=>!u.google).length,b=U.filter(u=>u.google&&u.hasPw).length;
  // ore/giorni settimana
  const wd=["Lun","Mar","Mer","Gio","Ven","Sab","Dom"],wdc=[0,0,0,0,0,0,0];
  U.forEach(u=>Object.entries(u.days||{}).forEach(([k,v])=>{const d=new Date(k+"T12:00:00Z").getUTCDay();wdc[(d+6)%7]+=v}));

  const cw=document.querySelector(".wrap").clientWidth||1200,colW=(cw-11*14)/12,WW=span=>Math.round(span*colW+(span-1)*14-42);
  $("charts").innerHTML=
    card("s8","Utenti attivi al giorno","ultimi 30 giorni",bars(dau,keys.map(k=>{const d=new Date(k+"T12:00");return d.getDate()+" "+MESI[d.getMonth()]}),{unit:" utenti",W:WW(cw<1000?12:8)}))+
    card("s4","Accesso","metodo usato",donut([["Google",g,"#3a6ea5"],["Email",e,"var(--ink)"],["Entrambi",b,"#9a5b36"]],String(n),"account"))+
    card("s6","Crescita degli account","ultimi 30 giorni",area(grow,keys.map(k=>{const d=new Date(k+"T12:00");return d.getDate()+" "+MESI[d.getMonth()]}),WW(cw<1000?12:6)))+
    card("s6","Dispositivi",`${withDev?Math.round(pwa/withDev*100):0}% ha l'app sulla Home`,osParts.length?donut(osParts,String(withDev),"dispositivi"):`<p class="empty">I dati arrivano al prossimo accesso degli utenti.</p>`)+
    card("s5","Sezioni più aperte","solo utenti che hanno accettato i cookie statistici",hbars(vItems))+
    card("s7","Stato della sincronizzazione ClasseViva","",hbars(Object.entries(sc).filter(x=>x[1]||x[0]==="Mai sincronizzati")))+
    card("s4","Browser","",hbars(Object.entries(brC).sort((a,b)=>b[1]-a[1])))+
    card("s8","Aperture per giorno della settimana","ultimi 90 giorni",bars(wdc,wd,{unit:" aperture",W:WW(cw<1000?12:8),H:180,hl:false}))+
    card("s12","Orari delle classi","controllati ogni mattina sul sito della scuola",orariCard());
  $("charts").insertAdjacentHTML("beforeend",card("s12","Sicurezza e attività","cosa è stato fatto da questo pannello",`<div id="logBox"></div>`));renderLog();
  $("dUpd").textContent=`${n} account · aggiornato alle ${hm(AT)}`;renderTodo();
}

// --- Da fare: solo le cose che aspettano una decisione, con il collegamento giusto ---
const TODO_I={acc:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-3.6 3-5.5 6.5-5.5s6.5 1.9 6.5 5.5M19 8v6M16 11h6"/>',msg:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="m4 7 8 6 8-6"/>',sync:'<path d="M20.5 12a8.5 8.5 0 1 1-2.5-6L20.5 8.5"/><path d="M20.5 3.5v5h-5"/>',fam:'<circle cx="8" cy="8" r="3.2"/><path d="M2.5 19c0-3.2 2.4-5 5.5-5s5.5 1.8 5.5 5"/><circle cx="17" cy="9.5" r="2.4"/><path d="M15.8 14.6c2.8-.4 5.7 1.1 5.7 4"/>',ora:'<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M8 3v4M16 3v4M4 10h16"/>',ai:'<path d="M12 4 2.8 19.5h18.4Z"/><path d="M12 10v4.5M12 17h.01"/>',ok:'<path d="M5 12.5l4.5 4.5L19 7.5"/>'};
function renderTodo(){const box=$("todo");if(!box)return;const L=[],pl=(k,a,b)=>k+" "+(k===1?a:b);
  const pend=USERS.filter(u=>u.acc&&u.acc.st==="pending").length,unread=MSGS.filter(m=>!m.read).length,stale=USERS.filter(u=>{const st=syncState(u)[0];return (st==="ferma"||st==="mai")&&!(u.acc&&!u.acc.ok)}).length,fi=famIssues().length,of=ORST&&ORST.failed?ORST.failed.length:0;
  const old=ORST&&ORST.checked&&Date.now()-Date.parse(ORST.checked)>3*D,ai=AIS&&AIS.dayAll&&AIS.today>=AIS.dayAll*.8;
  if(pend)L.push(["acc","users",pl(pend,"persona aspetta","persone aspettano")+" l'approvazione","Account"]);
  if(unread)L.push(["msg","msg",pl(unread,"ticket da leggere","ticket da leggere"),"Messaggi"]);
  if(stale)L.push(["sync","nosync",pl(stale,"account con ClasseViva fermo","account con ClasseViva fermo"),"Spesso è una password cambiata"]);
  if(fi)L.push(["fam","fam",pl(fi,"collegamento genitore da controllare","collegamenti genitore da controllare"),"Genitori e tutori"]);
  if(of)L.push(["ora","",pl(of,"orario da controllare","orari da controllare"),"Vedi «Orari delle classi» qui sotto"]);
  if(old)L.push(["ora","","Orari non controllati da più di 3 giorni","Il controllo automatico su GitHub potrebbe essere fermo"]);
  if(ai)L.push(["ai","ai",`Arco ha usato ${Math.round(AIS.today/AIS.dayAll*100)}% dei messaggi di oggi`,"Assistente AI"]);
  box.innerHTML=L.length?`<div class="ch"><h3>Da fare</h3><span>${pl(L.length,"cosa","cose")}</span></div><div class="tdl">${L.map(([i,go,t,sub])=>`<button type="button" class="tdi" data-go="${go}"${go?"":" disabled"}><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${TODO_I[i]}</svg></i><span><b>${esc(t)}</b><small>${esc(sub)}</small></span>${go?'<svg class="tdc" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m9 6 6 6-6 6"/></svg>':""}</button>`).join("")}</div>`
    :`<div class="tdok"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">${TODO_I.ok}</svg></i><span><b>Tutto a posto</b><small>Nessuna richiesta, ticket o problema in sospeso.</small></span></div>`;
}
$("todo").addEventListener("click",e=>{const b=e.target.closest("[data-go]");if(!b||!b.dataset.go)return;const g=b.dataset.go;
  if(g==="nosync"){setTab("users");const c=document.querySelector('#uf [data-f="nosync"]');if(c)c.click()}else if(g==="fam"){setTab("users");openFamAdm()}else setTab(g)});

// --- Registro delle attività: chi ha accesso al pannello e cosa è stato fatto (180 giorni) ---
let ALOG=null,logAll=false;
const ALN={login:"Accesso al pannello",setpw:"Password del pannello cambiata",sessions:"Altre sessioni del pannello chiuse",access:"Accesso all'app",fam:"Impostazioni genitori e tutori",bcast:"Messaggio a tutto schermo inviato",bcdel:"Messaggio a tutto schermo ritirato",fbcfg:"Lunghezza dei ticket",tkdel:"Ticket eliminato",chat:"Chat con Arco",ailim:"Limiti di Arco",
  "u:delete":"Account eliminato","u:fam":"Collegamento genitori","u:rename":"Nome corretto","u:ai":"Limiti di Arco dell'account","u:access":"Accesso dell'account","u:aichat":"Chat con Arco dell'account","u:aireset":"Messaggi di Arco azzerati","u:resync":"Sincronizzazione sbloccata","u:temppw":"Password temporanea creata"};
const ALD=x=>{let d=x.d||"";if(x.a==="u:access")d=d.replace(/^ok$/,"approvato").replace(/^pending$/,"rimesso in attesa").replace(/^deny$/,"bloccato").replace(/^clear$/,"sbloccato").replace(/^ban/,"sospeso");
  if(x.a==="u:fam")d={relink:"ricalcolato",role:"ruolo cambiato",unlink:"scollegato",delayoff:"voti con calma spento",unshare:"condivisione spenta",release:"voti consegnati"}[d]||d;
  if(x.a==="u:ai")d={std:"standard",unl:"illimitato",custom:"personalizzato",off:"spento"}[d]||d;
  if(x.a==="fam")d=d.replace(/\btrue\b/g,"sì").replace(/\bfalse\b/g,"no").replace("parents","registrazioni").replace("delay","voti con calma").replace("maxDays","ritardo massimo").replace("cap","tetto giorni").replace("autoAcc","accesso automatico").replace("maxPar","genitori per studente").replace("arco","Arco").replace("share","condivisione");return d};
async function loadLog(){try{const r=await fetch(B+"/admin/log",{headers:tokH(),cache:"no-store"});if(!r.ok)throw 0;ALOG=await r.json()}catch(e){ALOG=ALOG||{err:1,log:[]}}renderLog()}
function renderLog(){const box=$("logBox");if(!box)return;if(!ALOG){box.innerHTML='<p class="note">Caricamento…</p>';return}
  const L=ALOG.log||[],n=ALOG.sessions||1,show=logAll?L:L.slice(0,6),un=h=>{const u=USERS.find(x=>x.id===h);return u?u.name||u.cvUid:"account non più presente"};
  box.innerHTML=`<div class="sess"><div><b>${n} ${n===1?"accesso aperto":"accessi aperti"} al pannello</b><span>${n===1?"Solo questo dispositivo.":"Ogni accesso scade da solo dopo 14 giorni."}</span></div>${n>1?'<button class="btn" type="button" id="logOut">Chiudi gli altri</button>':""}</div>`+
    (L.length?`<div class="logl">${show.map(x=>`<div class="logi"><time>${dm(x.at)}, ${hm(x.at)}</time><div><b>${esc(ALN[x.a]||x.a)}</b><span>${[x.u?`<a href="#" data-lu="${esc(x.u)}">${esc(un(x.u))}</a>`:"",esc(ALD(x))].filter(Boolean).join(" · ")}</span></div></div>`).join("")}</div>${L.length>6?`<button class="link" type="button" id="logMore">${logAll?"Mostra meno":`Vedi tutte le ${L.length} attività`}</button>`:""}`:`<p class="note">${ALOG.err?"Non riesco a caricare il registro.":"Le prossime azioni compaiono qui."}</p>`)+
    `<p class="note">Si conserva per ${ALOG.days||180} giorni, cifrato e senza nomi, email o contenuti: solo il tipo di azione e il codice dell'account.</p>`;
  const o=$("logOut");if(o)o.onclick=async()=>{if(!await hubAsk({t:"Chiudere gli altri accessi?",b:"Tutti gli altri dispositivi collegati al pannello devono rifare l'accesso. Qui resti dentro.",ok:"Chiudi"}))return;o.disabled=true;try{const r=await post("/admin/sessions",{},tokH());if(!r.ok)throw 0}catch(e){hubSay("Non riesco a farlo: riprova.")}loadLog()};
  const m=$("logMore");if(m)m.onclick=()=>{logAll=!logAll;renderLog()};
  box.querySelectorAll("[data-lu]").forEach(a=>a.onclick=e=>{e.preventDefault();if(USERS.some(u=>u.id===a.dataset.lu)){setTab("users");openUser(a.dataset.lu)}});
}

// --- orari automatici (public/orari-status.json, scritto da GitHub Actions) ---
let ORST=null;
fetch("/orari-status.json",{cache:"no-store"}).then(r=>r.ok?r.json():null).then(j=>{ORST=j;if(USERS.length)renderDash()}).catch(()=>{});
function orariCard(){
  if(!ORST)return `<p class="empty">Il primo controllo automatico non è ancora stato fatto.</p>`;
  const f=t=>{if(!t)return"—";const d=new Date(t);return `${d.getDate()} ${MESI[d.getMonth()]}, ${hm(+d)}`};
  const F=ORST.failed||[],ch=ORST.changed||[];
  return `<div class="kv"><div><span>Ultimo controllo</span><b>${f(ORST.checked)}</b></div><div><span>Ultima modifica pubblicata</span><b>${ORST.lastChange?f(ORST.lastChange):"nessuna"}${ch.length?` <small style="color:var(--mute);font-weight:600">(${ch.map(esc).join(", ")})</small>`:""}</b></div></div>`+
    (F.length?`<p class="note" style="margin:12px 0 6px;color:var(--red)"><b>${F.length} class${F.length>1?"i":"e"} da controllare</b>: l'orario è cambiato ma non sono riuscito a leggerlo da solo, quindi resta quello vecchio.</p><div class="orfail">${F.map(x=>`<a href="https://cspace.spaggiari.eu/pub/VELG0005/ORARIO/Classi/${encodeURIComponent(x.class)}.html" target="_blank" rel="noopener"><b>${esc(x.class)}</b><span>${esc(x.reason)}</span></a>`).join("")}</div>`
      :`<p class="note" style="margin:12px 0 0">Tutte le ${ORST.classes||43} classi sono aggiornate. Quando la scuola cambia un orario, l'app lo legge e lo pubblica da sola.</p>`);
}

// --- assistente AI: limiti e utilizzo ---
const AIMODE={std:"Standard",unl:"Illimitato",custom:"Personalizzato"};
function aiOf(u){const a=u.ai||{mode:"std",n:0,days:{}},S=AIS||{max:12,winH:5,words:120,dayAll:130};const max=a.mode==="custom"&&a.max?a.max:S.max,words=a.mode==="unl"?null:a.mode==="custom"&&a.words?a.words:S.words;return{...a,mode:a.mode&&a.mode!=="off"?a.mode:"std",max,words,unl:a.mode==="unl",off:a.chat===false||a.mode==="off"}}
const aiSum=(u,days)=>{let t=0;for(let i=0;i<days;i++)t+=((u.ai||{}).days||{})[dayKey(AT-i*D)]||0;return t};
function renderAi(){
  if(!$("aiGrid"))return;
  const S=AIS||{max:12,winH:5,words:120,dayAll:130,today:0},U=USERS;
  const keys=[...Array(30)].map((_,i)=>dayKey(AT-(29-i)*D));
  const perDay=keys.map(k=>U.reduce((a,u)=>a+(((u.ai||{}).days||{})[k]||0),0));
  const w7=U.reduce((a,u)=>a+aiSum(u,7),0),users7=U.filter(u=>aiSum(u,7)>0).length,spec=U.filter(u=>((u.ai||{}).mode&&(u.ai||{}).mode!=="std"||(u.ai||{}).chat===false)&&!(u.ai||{}).owner).length;
  const tot=U.reduce((a,u)=>a+((u.ai||{}).tot||0),0);
  const on=!S.chatOff;$("chatOn").checked=on;$("chatSw").classList.toggle("off",!on);
  $("chatSwTx").textContent=on?"Attiva: la scheda Chat è nella barra dell'app per tutti.":"Spenta: la scheda Chat non compare nell'app. Consigli e commenti automatici sui voti restano attivi.";
  $("aiSub").textContent=`${S.max} messaggi ogni ${S.winH} ore · max ${S.words} parole · tetto app ${S.dayAll} al giorno`;
  $("aiKpis").innerHTML=[
    ["Messaggi oggi",S.today||0,`<em>${Math.round((S.today||0)/S.dayAll*100)}% del tetto giornaliero</em>`,spark(perDay.slice(-14),"var(--ink)")],
    ["Ultimi 7 giorni",w7,`<em>${tot} in totale</em>`,""],
    ["Utenti che la usano",users7,`<em>negli ultimi 7 giorni</em>`,""],
    ["Limiti speciali",spec,`<em>${spec?"illimitati, personalizzati o bloccati":"tutti con i limiti standard"}</em>`,""]
  ].map(([l,v,e,sp],i)=>`<div class="card kpi fade" style="animation-delay:${i*50}ms"><small>${l}</small><b>${v}</b>${e}${sp}</div>`).join("");
  const cw=document.querySelector(".wrap").clientWidth||1200,colW=(cw-11*14)/12,WW=span=>Math.round(span*colW+(span-1)*14-42);
  const L=[...U].sort((a,b)=>aiSum(b,7)-aiSum(a,7)||((b.ai||{}).tot||0)-((a.ai||{}).tot||0)||(a.name||"").localeCompare(b.name||""));
  const row=u=>{const a=aiOf(u),nm=u.name||u.cvUid,pct=a.unl||a.off?0:Math.min(100,Math.round((a.n||0)/a.max*100));
    const use=a.off?`<div class="ainum">Chat disattivata</div>`:a.unl?`<div class="ainum">${a.n||0} messaggi nella finestra · nessun limite</div>`:`<div class="aibar${pct>=100?" full":""}"><i style="width:${pct}%"></i></div><div class="ainum">${a.n||0} di ${a.max} nella finestra${a.reset?` · si ricarica alle ${hm(a.reset)}`:""}</div>`;
    return `<div class="airow" data-u="${esc(u.id)}" role="button" tabindex="0"><div class="who">${avHTML(u)}<div><b>${esc(nm||"—")}${clsPill(u)}</b><span>${esc(u.email||"senza account XXV")}</span></div></div><div class="use">${use}</div><div class="n">${aiSum(u,1)}<small>oggi</small></div><div class="n">${a.tot||0}<small>totale</small></div><span class="aitag ${a.off?"off":a.mode}">${a.owner?"Admin · illimitato":a.off?"Chat spenta":AIMODE[a.mode]||"Standard"}${a.mode==="custom"&&!a.off?` · ${a.max}`:""}</span></div>`};
  $("aiGrid").innerHTML=
    card("s8","Messaggi in chat al giorno","ultimi 30 giorni · tutti gli utenti",bars(perDay,keys.map(k=>{const d=new Date(k+"T12:00");return d.getDate()+" "+MESI[d.getMonth()]}),{unit:" messaggi",W:WW(cw<1000?12:8)}))+
    card("s4","Limiti standard","valgono per chi non ha limiti speciali",`<div class="aiset">
      <label>Messaggi per finestra<input class="f" type="number" inputmode="numeric" id="aiMax" min="1" max="500" value="${S.max}"></label>
      <label>Ore della finestra<input class="f" type="number" inputmode="numeric" id="aiWin" min="1" max="168" value="${S.winH}"></label>
      <label>Parole per messaggio<input class="f" type="number" inputmode="numeric" id="aiWords" min="10" max="1500" value="${S.words}"></label>
      <label>Tetto app al giorno<input class="f" type="number" inputmode="numeric" id="aiDay" min="1" max="100000" value="${S.dayAll}"></label></div>
      <button class="btn aisave i-save" type="button" id="aiSave">Salva limiti</button>
      <p class="note">Il tetto giornaliero vale per tutta l'app (illimitati esclusi) e tiene libera la quota per i commenti automatici sui voti. Con il modello attuale (Gemma 4) il piano gratuito di Cloudflare regge circa <b>170 messaggi al giorno</b> in tutto: oltre i 150 si rischia di finire i crediti.</p>`)+
    card("s12","Utilizzo per utente","tocca un utente per cambiare i suoi limiti",`<div class="ailist" id="aiList">${L.length?L.map(row).join(""):`<p class="empty">Nessun account.</p>`}</div>`);
  $("aiSave").onclick=async()=>{const b=$("aiSave");b.disabled=true;
    try{const r=await post("/admin/ai",{max:$("aiMax").value,winH:$("aiWin").value,words:$("aiWords").value,dayAll:$("aiDay").value},tokH());b.textContent=r.ok?"Salvati ✓":r.status===400?"Valori non validi":"Errore, riprova";if(r.ok)load()}catch(e){b.textContent="Errore, riprova"}
    setTimeout(()=>{b.textContent="Salva limiti";b.disabled=false},2000)};
}
document.addEventListener("click",e=>{const r=e.target.closest&&e.target.closest(".airow[data-u]");if(r)openUser(r.dataset.u)});
document.addEventListener("keydown",e=>{if(e.key==="Enter"){const r=e.target.closest&&e.target.closest(".airow[data-u]");if(r)openUser(r.dataset.u)}});
// --- nome e cognome: modifica dall'admin + storico ---
function nameDrawerHTML(u){
  if(!u.email)return "";
  const H=(u.names||[]).slice().reverse();
  const hist=H.length?`<div class="nhist">${H.map((h,i)=>`<div class="nh${i===0?" cur":""}"><i></i><div><b>${esc(h.n)}</b><span>${h.by==="admin"?"Modificato dall'amministratore":h.by==="registrazione"?"Nome alla registrazione":"Modificato"}${h.at?" · "+when(h.at):""}</span></div></div>`).join("")}</div>`:`<p class="note">Nessuna modifica finora: è il nome scelto alla registrazione.</p>`;
  return `<div class="dsec"><p>Nome e cognome</p>
    <div class="nedit"><input class="f" id="nmIn" value="${esc(u.name||"")}" autocomplete="off" aria-label="Nome e cognome" maxlength="60"><button class="btn i-save" type="button" id="nmSave">Salva</button></div>
    <p class="note" id="nmMsg">Scrivi nome e cognome. L'utente vedrà il nome nuovo al prossimo avvio dell'app.</p>
    ${hist}</div>`;
}
function nameDrawerWire(u){
  if(!$("nmSave"))return;
  $("nmSave").onclick=async()=>{
    const v=$("nmIn").value.trim().replace(/\s+/g," "),b=$("nmSave");
    if(v.split(" ").length<2){$("nmMsg").textContent="Servono almeno nome e cognome.";return}
    if(v===u.name){$("nmMsg").textContent="Il nome è già questo.";return}
    if(!await hubAsk({t:"Cambiare il nome?",b:`«${u.name||u.cvUid}» diventa «${v}». Il nome di prima resta nello storico.`,ok:"Cambia"}))return;
    b.disabled=true;
    try{const r=await post("/admin/user",{id:u.id,action:"rename",name:v},tokH());const d=await r.json().catch(()=>({}));
      if(r.ok){b.textContent="Salvato ✓";load()}else{$("nmMsg").textContent=d.error==="name"?"Scrivi nome e cognome (max 60 caratteri).":d.error==="no_account"?"Questo utente non ha un account XXV.":"Errore, riprova."}
    }catch(e){$("nmMsg").textContent="Errore, riprova."}
    setTimeout(()=>{b.textContent="Salva";b.disabled=false},2000);
  };
  $("nmIn").onkeydown=e=>{if(e.key==="Enter")$("nmSave").click()};
}
function aiDrawerHTML(u){
  const a=aiOf(u),S=AIS||{max:12,words:120};
  const kv=`<div class="kv">
    <div><span>Nella finestra</span><b>${a.n||0}${a.unl||a.off?"":` di ${a.max}`}</b></div>
    <div><span>Si ricarica</span><b>${a.reset?hm(a.reset):"—"}</b></div>
    <div><span>Oggi · 7 giorni</span><b>${aiSum(u,1)} · ${aiSum(u,7)}</b></div>
    <div><span>Totale</span><b>${a.tot||0}${a.last?` <small style="color:var(--mute);font-weight:600">(ultimo ${ago(a.last)})</small>`:""}</b></div></div>`;
  if(a.owner)return `<div class="dsec"><p>Assistente AI</p>${kv}<p class="note">Account admin: sempre senza limiti.</p></div>`;
  return `<div class="dsec"><p>Assistente AI</p>
    <div class="chatsw usw${a.off?" off":""}" id="aiUSw"><span class="csic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-9.8 8.3A9 9 0 0 1 7 19l-4 1.3L4.3 16A8.4 8.4 0 1 1 21 11.5Z"/></svg></span>
      <span class="cstx"><b>Chat con Arco</b><span id="aiUSwTx">${a.off?"Spenta per questo account: la scheda Chat non compare.":"Attiva per questo account."}</span></span>
      <input type="checkbox" class="swi" id="aiUChat" aria-label="Chat con Arco attiva per questo account"${a.off?"":" checked"}></div>
    ${kv}
    <div class="aimodes" id="aiModes" style="margin-top:10px">${Object.entries(AIMODE).map(([k,v])=>`<button class="chip" type="button" data-m="${k}" aria-pressed="${a.mode===k}">${v}</button>`).join("")}</div>
    <div class="aiset" id="aiCus" style="margin-top:10px"${a.mode==="custom"?"":" hidden"}>
      <label>Messaggi per finestra<input class="f" type="number" inputmode="numeric" id="aiUMax" min="1" max="500" value="${u.ai&&u.ai.max||S.max}"></label>
      <label>Parole per messaggio<input class="f" type="number" inputmode="numeric" id="aiUWords" min="10" max="1500" value="${u.ai&&u.ai.words||S.words}"></label></div>
    <div class="dacts"><button class="btn i-save" type="button" id="aiUSave">Salva limiti AI</button><button class="btn i-bolt" type="button" id="aiUReset">Ricarica messaggi ora</button></div>
    <p class="note">Standard usa i limiti generali, Illimitato toglie ogni limite. L'interruttore in alto spegne la chat solo per questo account: consigli e commenti sui voti restano. «Ricarica messaggi ora» azzera la finestra in corso.</p></div>`;
}
function aiDrawerWire(u){
  if(!$("aiModes"))return;let mode=aiOf(u).mode;
  $("aiUChat").onchange=async e=>{const on=e.target.checked;e.target.disabled=true;
    const ui=v=>{$("aiUSw").classList.toggle("off",!v);$("aiUSwTx").textContent=v?"Attiva per questo account.":"Spenta per questo account: la scheda Chat non compare."};ui(on);
    try{const r=await post("/admin/user",{id:u.id,action:"aichat",on},tokH());if(!r.ok)throw 0;u.ai=Object.assign(u.ai||{},{chat:on});if(u.ai.mode==="off")u.ai.mode="std";load()}
    catch(x){e.target.checked=!on;ui(!on);hubSay("Non riesco a salvare: riprova.")}finally{e.target.disabled=false}};
  $("aiModes").onclick=e=>{const b=e.target.closest("[data-m]");if(!b)return;mode=b.dataset.m;$("aiModes").querySelectorAll(".chip").forEach(x=>x.setAttribute("aria-pressed",x===b));$("aiCus").hidden=mode!=="custom"};
  const done=(b,ok,txt,lbl)=>{b.textContent=ok?txt:"Errore, riprova";setTimeout(()=>{b.textContent=lbl;b.disabled=false},2000);if(ok)load()};
  $("aiUSave").onclick=async()=>{const b=$("aiUSave");b.disabled=true;try{const r=await post("/admin/user",{id:u.id,action:"ai",mode,max:$("aiUMax").value,words:$("aiUWords").value},tokH());done(b,r.ok,"Salvati ✓","Salva limiti AI")}catch(e){done(b,false,"","Salva limiti AI")}};
  $("aiUReset").onclick=async()=>{const b=$("aiUReset");b.disabled=true;try{const r=await post("/admin/user",{id:u.id,action:"aireset"},tokH());done(b,r.ok,"Ricaricati ✓","Ricarica messaggi ora")}catch(e){done(b,false,"","Ricarica messaggi ora")}};
}

// --- tabella account ---
$("q").addEventListener("input",renderTable);
$("usort").addEventListener("change",renderTable);
$("ucls").addEventListener("change",renderTable);
// Elenco classi nel filtro: solo quelle che hanno almeno un account, più «Senza classe».
function fillClassFilter(){const sel=$("ucls"),cur=sel.value,cl=[...new Set(USERS.map(u=>u.cls).filter(Boolean))].sort((a,b)=>a.localeCompare(b,"it",{numeric:true}));
  const n=k=>USERS.filter(u=>k==="-"?!u.cls:u.cls===k).length;
  sel.innerHTML=`<option value="">Tutte le classi</option>`+cl.map(k=>`<option value="${esc(k)}">${esc(k)} (${n(k)})</option>`).join("")+(n("-")?`<option value="-">Senza classe (${n("-")})</option>`:"");
  sel.value=[...sel.options].some(o=>o.value===cur)?cur:""}
$("uf").addEventListener("click",e=>{const b=e.target.closest("[data-f]");if(!b)return;filt=b.dataset.f;document.querySelectorAll("#uf .chip").forEach(x=>x.setAttribute("aria-pressed",x===b));renderTable()});
function visibleUsers(){
  const q=$("q").value.trim().toLowerCase();
  const qc=$("ucls").value;
  let L=USERS.filter(u=>!q||[u.name,u.email,u.cvUid,u.cls].join(" ").toLowerCase().includes(q));
  if(qc)L=L.filter(u=>qc==="-"?!u.cls:u.cls===qc);
  if(filt==="act")L=L.filter(u=>activeIn(u,7));
  if(filt==="idle")L=L.filter(u=>!activeIn(u,7));
  if(filt==="google")L=L.filter(u=>u.google);
  if(filt==="nosync")L=L.filter(u=>!u.updated);
  if(filt==="stu")L=L.filter(u=>u.role!=="parent");
  if(filt==="par")L=L.filter(u=>u.role==="parent");
  const S={seen:(a,b)=>(b.seen||0)-(a.seen||0),new:(a,b)=>(b.acctCreated||b.created||0)-(a.acctCreated||a.created||0),logins:(a,b)=>(b.logins||0)-(a.logins||0),name:(a,b)=>String(a.name||a.cvUid).localeCompare(String(b.name||b.cvUid),"it"),sync:(a,b)=>(Date.parse(b.updated)||0)-(Date.parse(a.updated)||0)};
  return L.sort(S[$("usort").value]);
}
const OSI={iOS:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="7" y="2.5" width="10" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',iPadOS:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4.5" y="2.5" width="15" height="19" rx="2.5"/><path d="M11 18.5h2"/></svg>',desktop:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M8 20h8M12 16v4"/></svg>'};
const devIcon=d=>d?(d.type==="desktop"?OSI.desktop:d.type==="tablet"?OSI.iPadOS:OSI.iOS):OSI.desktop;
function methodBadges(u){return (u.google?`<span class="badge"><svg viewBox="0 0 24 24"><path fill="#4285F4" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3z"/><path fill="#34A853" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22z"/><path fill="#FBBC05" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14z"/><path fill="#EA4335" d="M12 5.9c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10c.8-2.4 3-4.1 5.6-4.1z"/></svg>Google</span>`:"")+(u.hasPw||!u.google?`<span class="badge">Email</span>`:"")}
const clsPill=u=>u.cls?`<em class="clsp">${esc(u.cls)}</em>`:"";
function renderTable(){
  const L=visibleUsers();
  $("uCount").textContent=`${L.length} di ${USERS.length} account`;
  $("table").innerHTML=`<div class="tr h"><div>Utente</div><div>ClasseViva</div><div>Accesso</div><div>Ultimo accesso</div><div>Accessi</div><div>Dispositivo</div><div>Sincronizzazione</div></div>`+
    (L.length?L.map(u=>{const d=lastDev(u),s=syncState(u),nm=u.name||u.cvUid;return `<div class="tr u${sel===u.id?" sel":""}" data-u="${esc(u.id)}" role="button" tabindex="0">
      <div class="who">${avHTML(u)}<div><b>${esc(nm||"—")}${clsPill(u)}${u.role==="parent"?'<em class="accst par">Genitore</em>':""}${accPill(u)}</b><span>${esc(u.email||"senza account XXV")}</span></div></div>
      <div class="c hide">${esc(u.cvUid)}</div>
      <div class="c hide">${methodBadges(u)}</div>
      <div class="c">${ONLINE[u.id]?`<span class="onltxt"><i class="ondot"></i>Online ora</span><small class="hide">${ONLINE[u.id].page?"in "+esc(VIEWN[ONLINE[u.id].page]||ONLINE[u.id].page):"da "+ago(ONLINE[u.id].since).replace(" fa","")}</small>`:`${ago(u.seen)}<small class="hide">${u.seen?when(u.seen):""}</small>`}</div>
      <div class="c hide">${u.logins||0}</div>
      <div class="c hide">${d?`${esc(d.os)} · ${esc(d.br)}${d.pwa?" · app":""}`:"—"}</div>
      <div class="c hide"><i class="dot ${s[1]}"></i>${u.updated?ago(Date.parse(u.updated)):"mai"}</div>
    </div>`}).join(""):`<p class="empty">Nessun account con questi filtri.</p>`);
}
$("table").addEventListener("click",e=>{const r=e.target.closest("[data-u]");if(r)openUser(r.dataset.u)});
$("table").addEventListener("keydown",e=>{if(e.key==="Enter"){const r=e.target.closest("[data-u]");if(r)openUser(r.dataset.u)}});
$("csv").onclick=()=>{
  const rows=[["Nome","Email","Classe","ClasseViva","Registrato","Ultimo accesso","Accessi","Google","Password","Dispositivo","Browser","App installata","Ultima sincronizzazione","Paese","Versione"]].concat(visibleUsers().map(u=>{const d=lastDev(u);return [u.name,u.email,u.cls||"",u.cvUid,u.acctCreated||u.created?new Date(u.acctCreated||u.created).toISOString():"",u.seen?new Date(u.seen).toISOString():"",u.logins||0,u.google?"sì":"no",u.hasPw?"sì":"no",d?d.os:"",d?d.br:"",(u.devs||[]).some(x=>x.pwa)?"sì":"no",u.updated||"",u.country||"",u.ver||""]}));
  const csv="﻿"+rows.map(r=>r.map(v=>`"${String(v==null?"":v).replace(/"/g,'""')}"`).join(";")).join("\r\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([csv],{type:"text/csv"}));a.download=`xxvhub-account-${dayKey(Date.now())}.csv`;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
};

// --- dettaglio utente ---
function openUser(id,quiet){
  const u=USERS.find(x=>x.id===id);if(!u)return;sel=id;
  const nm=u.name||u.cvUid,now=AT,keys=[...Array(30)].map((_,i)=>dayKey(now-(29-i)*D));
  const act=keys.map(k=>(u.days||{})[k]||0),dd=u.data||{};
  const vItems=Object.entries(u.views||{}).sort((a,b)=>b[1]-a[1]).map(([k,v])=>[VIEWN[k]||k,v]);
  const s=syncState(u);
  $("drawer").innerHTML=`<div class="dhead">${avHTML(u)}<div><b>${esc(nm||"—")}</b><span>${esc(u.email||"senza account XXV")}</span></div><button class="ib" type="button" id="dClose" aria-label="Chiudi"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 6l12 12M18 6 6 18"/></svg></button></div>
  <div class="dbody">
    <div>${methodBadges(u)}<span class="badge"><i class="dot ${s[1]}" style="margin-right:0"></i>Sync ${u.updated?ago(Date.parse(u.updated)):"mai"}</span></div>
    ${nameDrawerHTML(u)}
    <div class="dsec"><p>Account</p><div class="kv">
      <div><span>Registrato</span><b>${u.acctCreated||u.created?when(u.acctCreated||u.created):"—"}</b></div>
      <div><span>${ONLINE[u.id]?"Adesso":"Ultimo accesso"}</span><b>${ONLINE[u.id]?`<span class="onltxt"><i class="ondot"></i>Online</span>${ONLINE[u.id].page?" · in "+esc(VIEWN[ONLINE[u.id].page]||ONLINE[u.id].page):""} · da ${esc(ago(ONLINE[u.id].since).replace(" fa",""))}${ONLINE[u.id].n>1?` · ${ONLINE[u.id].n} schede`:""}`:when(u.seen)}</b></div>
      <div><span>Accessi totali</span><b>${u.logins||0}${u.methods&&Object.keys(u.methods).length?` <small style="color:var(--mute);font-weight:600">(${Object.entries(u.methods).map(([k,v])=>k+" "+v).join(", ")})</small>`:""}</b></div>
      <div><span>Ultimo login</span><b>${when(u.lastLogin)}</b></div>
      <div><span>Classe</span><b>${esc(u.cls||"non scelta")}</b></div>
      <div><span>ClasseViva</span><b>${esc(u.cvUid)}</b></div>
      <div><span>Paese · lingua</span><b>${esc(u.country||"—")} · ${esc(u.lang||"—")}</b></div>
      <div><span>Versione app</span><b>${esc(u.ver||"—")}</b></div>
      <div><span>Tema</span><b>${esc({light:"Chiaro",dark:"Scuro",auto:"Automatico"}[u.theme]||u.theme||"—")}</b></div>
    </div></div>
    <div class="dsec"><p>Attività · ultimi 30 giorni</p><div class="card" style="padding:14px">${bars(act,keys.map(k=>{const d=new Date(k+"T12:00");return d.getDate()+" "+MESI[d.getMonth()]}),{unit:" aperture",W:390,H:150})}</div></div>
    <div class="dsec"><p>Dispositivi</p><div class="devs">${(u.devs||[]).length?(u.devs||[]).slice().sort((a,b)=>(b.last||0)-(a.last||0)).map(d=>`<div class="dev">${devIcon(d)}<div><b>${esc(d.os)} · ${esc(d.br)}${d.pwa?" · app sulla Home":""}</b><span>${esc({phone:"Telefono",tablet:"Tablet",desktop:"Computer"}[d.type]||d.type)}${d.scr?" · "+esc(d.scr):""} · visto ${ago(d.last)}</span></div></div>`).join(""):`<p class="empty" style="padding:8px 0">Nessun dato: arriva al prossimo accesso.</p>`}</div></div>
    <div class="dsec"><p>Dati salvati (solo quantità)</p><div class="kv">
      <div><span>Agenda</span><b>${dd.agenda||0}</b></div><div><span>Compiti</span><b>${dd.hw||0}</b></div>
      <div><span>In evidenza</span><b>${dd.stars||0}</b></div><div><span>Chat</span><b>${dd.chats||0}</b></div>
      <div><span>Eventi ClasseViva</span><b>${dd.events||0}</b></div><div><span>Voti sincronizzati</span><b>${dd.grades||0}</b></div>
      <div><span>Assenze</span><b>${dd.absences||0}</b></div><div><span>Lezioni</span><b>${dd.lessons||0}</b></div>
    </div></div>
    <div class="dsec"><p>Sezioni aperte</p>${vItems.length?`<div class="card" style="padding:14px">${hbars(vItems)}</div>`:`<p class="empty" style="padding:8px 0;text-align:left">Nessun dato (cookie statistici non accettati o ancora da inviare).</p>`}</div>
    ${accDrawerHTML(u)}
    ${famDrawerHTML(u)}
    ${aiDrawerHTML(u)}
    <div class="dsec"><p>Azioni</p><div class="dacts"><button class="btn i-key" type="button" id="dTemp">Password temporanea</button><button class="btn i-sync" type="button" id="dResync">Sblocca sincronizzazione</button><button class="btn danger i-trash" type="button" id="dDel" style="grid-column:1/-1">Elimina account (si registra da capo)</button></div>
      <div class="kv" id="dTempOut" hidden style="margin-top:8px;grid-template-columns:1fr"><div><span>Password temporanea · comunicala all'utente</span><b id="dTempPw" style="font-size:20px;letter-spacing:.04em;user-select:all"></b></div></div>
      <p class="note">«Password temporanea» crea una password nuova da dare all'utente: al primo accesso deve sceglierne un'altra; dati e collegamenti restano. «Elimina account» cancella tutto in modo definitivo e l'utente rifà la registrazione da zero. «Sblocca sincronizzazione» fa ripartire subito il sync.</p></div>
  </div>`;
  $("drawer").classList.add("on");$("scrim").classList.add("on");$("drawer").setAttribute("aria-hidden","false");
  document.querySelectorAll(".tr.u").forEach(r=>r.classList.toggle("sel",r.dataset.u===id));
  $("dClose").onclick=closeUser;aiDrawerWire(u);nameDrawerWire(u);
  wireAcc(u);famDrawerWire(u);
  $("dTemp").onclick=async()=>{
    if(!await hubAsk({t:"Creare una password temporanea?",b:`Quella attuale di ${nm} smette di funzionare e l'utente esce da tutti i dispositivi.`,ok:"Crea"}))return;
    const b=$("dTemp");b.disabled=true;
    try{const r=await post("/admin/user",{id,action:"temppw"},tokH());const d=await r.json().catch(()=>({}));
      if(!r.ok||!d.temp){b.textContent=d.error==="no_account"?"Nessun account XXV":"Errore, riprova";setTimeout(()=>{b.textContent="Password temporanea";b.disabled=false},2200);return}
      $("dTempPw").textContent=d.temp;$("dTempOut").hidden=false;b.textContent="Creata ✓";setTimeout(()=>{b.textContent="Password temporanea";b.disabled=false},2500);
    }catch(e){b.disabled=false}
  };
  $("dResync").onclick=async()=>{const b=$("dResync");b.disabled=true;try{const r=await post("/admin/user",{id,action:"resync"},tokH());b.textContent=r.ok?"Sbloccata ✓":"Errore, riprova"}catch(e){b.textContent="Errore, riprova"}setTimeout(()=>{b.disabled=false;b.textContent="Sblocca sincronizzazione"},2200)};
  $("dDel").onclick=()=>{$("delTxt").textContent=`Verranno cancellati in modo definitivo l'account di ${nm}, le credenziali ClasseViva, i dati e le statistiche. Non si può annullare.`;$("delName").value="";$("delYes").disabled=true;msg("delMsg","");$("delDlg").dataset.id=id;$("delDlg").dataset.nm=nm;$("delDlg").showModal()};
}
function closeUser(){sel=null;$("drawer").classList.remove("on");$("scrim").classList.remove("on");$("drawer").setAttribute("aria-hidden","true");document.querySelectorAll(".tr.u.sel").forEach(r=>r.classList.remove("sel"))}
$("scrim").onclick=closeUser;
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&sel&&!$("delDlg").open)closeUser()});
$("delName").addEventListener("input",()=>{$("delYes").disabled=$("delName").value.trim().toLowerCase()!==String($("delDlg").dataset.nm||"").trim().toLowerCase()});
$("delNo").onclick=()=>$("delDlg").close();
$("delYes").onclick=async()=>{const b=$("delYes");b.disabled=true;
  try{const r=await post("/admin/user",{id:$("delDlg").dataset.id,action:"delete"},tokH());if(!r.ok)throw 0;$("delDlg").close();closeUser();load()}
  catch(e){msg("delMsg","Eliminazione non riuscita. Riprova.");b.disabled=false}};

// --- accesso ---
let idToken=null;
function gStart(state){
  const n=[...crypto.getRandomValues(new Uint8Array(24))].map(x=>x.toString(16).padStart(2,"0")).join("");
  ss.set("xxv-adm-nonce",n);
  const p=new URLSearchParams({client_id:GID,redirect_uri:location.origin+"/",response_type:"id_token",scope:"openid email",nonce:n,state,prompt:"select_account"});
  location.href="https://accounts.google.com/o/oauth2/v2/auth?"+p;
}
$("gLogin").onclick=()=>gStart("xadml");
$("gVerify").onclick=()=>gStart("xadm");
function setMode(m){$("setStep1").hidden=m!=="set";$("setStep2").hidden=m!=="pw";$("setSub").textContent=m==="set"?"Prima conferma la tua identità con Google.":"Identità verificata. Scrivi l'email con cui accederai e la nuova password.";msg("vMsg","")}
async function fromGoogle(){
  const m=location.hash.match(/[#&]state=(xadml?)(&|$)/);if(!m)return false;
  const q=new URLSearchParams(location.hash.slice(1));
  history.replaceState(null,"",location.pathname);
  const nonce=ss.get("xxv-adm-nonce");ss.set("xxv-adm-nonce",null);
  const t=q.get("id_token");
  if(m[1]==="xadml"){
    show("vLogin");
    if(!t||!nonce){msg("lMsg",q.get("error")==="access_denied"?"Accesso annullato.":"Accesso con Google non riuscito. Riprova.");return true}
    try{const r=await post("/admin/google",{idToken:t,nonce});const d=await r.json().catch(()=>({}));
      if(r.status===429){msg("lMsg","Troppi tentativi. Riprova dopo le "+hm(d.until)+".");return true}
      if(!r.ok||!d.token){msg("lMsg","Questo account Google non è autorizzato.");return true}
      ss.set("xxv-adm",d.token);load();
    }catch(e){msg("lMsg","Non riesco a raggiungere il server.")}
    return true;
  }
  show("vSet");
  if(t&&nonce){idToken={t,n:nonce};setMode("pw");$("sEmail").focus()}
  else{setMode("set");msg("vMsg",q.get("error")==="access_denied"?"Verifica annullata.":"Verifica con Google non riuscita. Riprova.")}
  return true;
}
$("lGo").onclick=async()=>{
  const email=$("lEmail").value.trim(),password=$("lPass").value;
  if(!email||!password)return msg("lMsg","Inserisci email e password.");
  $("lGo").disabled=true;msg("lMsg","");
  try{
    const r=await post("/admin/login",{email,password});const d=await r.json().catch(()=>({}));
    if(r.status===429)return msg("lMsg","Troppi tentativi. Riprova dopo le "+hm(d.until)+".");
    if(r.status===409){setMode("set");show("vSet");return}
    if(!r.ok||!d.token)return msg("lMsg","Email o password non corrette.");
    ss.set("xxv-adm",d.token);$("lPass").value="";await load();
  }catch(e){msg("lMsg","Non riesco a raggiungere il server.")}
  finally{$("lGo").disabled=false}
};
$("lPass").addEventListener("keydown",e=>{if(e.key==="Enter")$("lGo").click()});
$("sGo").onclick=async()=>{
  const email=$("sEmail").value.trim(),password=$("sPass").value;
  if(!idToken){setMode("set");return}
  if(!email)return msg("sMsg","Scrivi l'email di accesso.");
  if(password.length<10)return msg("sMsg","La password deve avere almeno 10 caratteri.");
  if(password!==$("sPass2").value)return msg("sMsg","Le due password non coincidono.");
  $("sGo").disabled=true;msg("sMsg","");
  try{
    const r=await post("/admin/setpw",{idToken:idToken.t,nonce:idToken.n,email,password});const d=await r.json().catch(()=>({}));
    if(r.status===400&&d.error==="bad_email")return msg("sMsg","Questa email non è autorizzata.");
    if(r.status===429)return msg("sMsg","Troppi tentativi. Riprova più tardi.");
    if(!r.ok){idToken=null;setMode("set");msg("vMsg","Verifica scaduta o non valida. Riprova.");return}
    idToken=null;$("sPass").value=$("sPass2").value="";ss.set("xxv-adm",null);
    $("lEmail").value=email;show("vLogin");msg("lMsg","Password salvata. Ora accedi.",true);$("lPass").focus();
  }catch(e){msg("sMsg","Non riesco a raggiungere il server.")}
  finally{$("sGo").disabled=false}
};
$("toSet").onclick=()=>{$("setTitle").textContent="Reimposta la password";setMode("set");show("vSet")};
$("noServGo").onclick=async()=>{$("noServGo").disabled=true;try{await load()}finally{$("noServGo").disabled=false}};
$("toLogin").onclick=()=>{idToken=null;start()};
$("refresh").onclick=load;
$("logout").onclick=async()=>{const t=ss.get("xxv-adm");ss.set("xxv-adm",null);closeUser();if(pws){pws.onclose=null;pws.close();pws=null}ONLINE={};try{await post("/admin/logout",{},{"x-hub-key":"adm:"+t})}catch(e){}start()};
fromGoogle().then(done=>{if(!done)load()});

// iPhone: senza un ascoltatore "touchstart" Safari non mostra lo stato premuto (:active) dei
// pulsanti al tocco, ma solo dopo; con questo la risposta visiva è immediata.
document.addEventListener("touchstart",()=>{},{passive:true});
// Finestre: toccando lo sfondo sfocato attorno si chiudono e si torna dove eri, come col
// pulsante di chiusura. Non per quelle obbligatorie (accesso, cookie). Si usa il pulsante di
// chiusura della finestra (Annulla, Più tardi, Fatto…) così ogni finestra fa la sua pulizia.
(function(){
  const NOBACK=new Set([]);
  const CLOSER={"delDlg": "delNo", "ntDlg": "ntClose"};
  setTimeout(()=>$("imgV").addEventListener("click",()=>$("imgV").close()),0);void 0;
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
// --- Come nell'app: barra schede che si rimpicciolisce e lente di vetro sotto il dito --------
(function(){
  const nav=$("tabs"),mq=matchMedia("(max-width:1023px)");
  nav.querySelectorAll(":scope>button").forEach(b=>{[...b.childNodes].forEach(n=>{if(n.nodeType===1&&n.tagName==="SPAN")n.classList.add("nl");if(n.nodeType===3&&n.textContent.trim()){const sp=document.createElement("span");sp.className="nl";sp.textContent=n.textContent.trim();n.replaceWith(sp)}})});
  const btns=()=>[...nav.children].filter(b=>b.tagName==="BUTTON");
  // indice della scheda attiva: l'indicatore lo calcola il CSS con le stesse misure della barra
  const setTi=()=>{const i=btns().findIndex(b=>b.hasAttribute("aria-current"));if(i<0)return;
    if(nav.dataset.drag){nav.style.transition="none";nav.style.setProperty("--ti",i);nav.offsetWidth;nav.style.transition=""}else nav.style.setProperty("--ti",i)};
  setTi();new MutationObserver(setTi).observe(nav,{attributes:true,subtree:true,attributeFilter:["aria-current"]});
  // rimpicciolimento graduale: lo scorrimento decide il bersaglio, una molla smorzata lo raggiunge
  const RANGE=90,W=2*Math.PI/.32;let last=window.scrollY,target=0,x=0,vel=0,raf=0,prevT=0,idle=0;
  const step=t=>{const dt=Math.min(.05,prevT?(t-prevT)/1000:1/60);prevT=t;for(let n=Math.max(1,Math.ceil(dt*120)),h=dt/n;n>0;n--){vel+=(-2*W*vel-W*W*(x-target))*h;x+=vel*h}x=Math.min(1.02,Math.max(-.02,x));
    const done=Math.abs(x-target)<.002&&Math.abs(vel)<.01;if(done){x=target;vel=0}
    nav.style.setProperty("--np",x.toFixed(4));if(done){raf=0;prevT=0}else raf=requestAnimationFrame(step)};
  const aim=v=>{target=Math.min(1,Math.max(0,v));if(!raf&&target!==x)raf=requestAnimationFrame(step)};
  window.addEventListener("scroll",()=>{const max=Math.max(0,document.documentElement.scrollHeight-window.innerHeight);
    const y=Math.min(Math.max(window.scrollY,0),max),d=y-last;last=y;if(!d)return;clearTimeout(idle);
    if(!mq.matches||y<30){aim(0);return}
    aim(target+(d>0?d/RANGE:d/(RANGE*.7)));idle=setTimeout(()=>aim(target>.5?1:0),140)},{passive:true});
  nav.addEventListener("click",()=>{clearTimeout(idle);aim(0)});

  // lente di vetro (solo dita): copia dei pulsanti piegata da lib/liquid-glass.js (MIT)
  let LGE=null;import("/lib/liquid-glass.js").then(m=>{LGE=m}).catch(()=>{});
  const B=16,th=$("thumb");let S=null;
  const spring=(v,cb,k,c)=>{let x=v,vel=0,t=v,raf=0,last=0;
    const st=n=>{let r=Math.min(.1,(n-last)/1000||1/60);last=n;while(r>1e-6){const dt=Math.min(1/120,r);vel+=(-k*(x-t)-c*vel)*dt;x+=vel*dt;r-=dt}
      if(Math.abs(vel)<.02&&Math.abs(x-t)<.01){x=t;vel=0;raf=0;cb(x,0);return}cb(x,vel);raf=requestAnimationFrame(st)};
    return{set(n){t=n;if(!raf){last=performance.now();raf=requestAnimationFrame(st)}},get value(){return x},get busy(){return!!raf},stop(){cancelAnimationFrame(raf);raf=0}}};
  const nearest=(l,x)=>{let bi=0,bd=1e9;l.forEach((b,i)=>{const d=Math.abs(b.offsetLeft-x);if(d<bd){bd=d;bi=i}});return bi};
  function makeCopy(){const cs=getComputedStyle(nav),c=document.createElement("div");c.className="lgcopy";c.setAttribute("aria-hidden","true");c.inert=true;
    const px=k=>parseFloat(cs[k])||0;
    Object.assign(c.style,{left:-B+"px",top:-B+"px",width:nav.offsetWidth+2*B+"px",height:nav.offsetHeight+2*B+"px",display:cs.display,gridTemplateColumns:cs.gridTemplateColumns,
      alignItems:cs.alignItems,columnGap:cs.columnGap,padding:`${px("paddingTop")+B}px ${px("paddingRight")+B}px ${px("paddingBottom")+B}px ${px("paddingLeft")+B}px`});
    btns().forEach(b=>{const k=b.cloneNode(true);k.removeAttribute("data-t");k.tabIndex=-1;c.appendChild(k)});return c}
  function render(){if(!S)return;const{list,rim,copy}=S,p=S.ps.value,x=S.xs.value,a=list[0],w=a.offsetWidth,h0=a.offsetHeight,t0=a.offsetTop;
    const st=Math.min(14,Math.abs(S.xv)*.02),Wd=w+w*.12*p+st,H=h0+h0*.26*p-st*.2,L=x+w/2-Wd/2,T=t0+h0/2-H/2;
    Object.assign(th.style,{transform:`translate(${L}px,${T}px)`,left:"0",top:"0",width:Wd+"px",height:H+"px",borderRadius:H/2+"px",transition:"none"});
    Object.assign(rim.style,{translate:`${L}px ${T}px`,width:Wd+"px",height:H+"px",borderRadius:H/2+"px",opacity:p});
    const M=1+.14*p,cx=L+Wd/2+B,cy=T+H/2+B,lw=Wd/M,lh=H/M,lx=cx-lw/2,ly=cy-lh/2;
    copy.style.opacity=Math.min(1,p*1.6);copy.style.transformOrigin=`${cx}px ${cy}px`;copy.style.transform=`scale(${M})`;
    if(S.glass)S.glass.update({x:lx,y:ly,width:lw,height:lh,radius:lh/2});
    else copy.style.clipPath=`inset(${ly}px ${copy.offsetWidth-lx-lw}px ${copy.offsetHeight-ly-lh}px ${lx}px round ${lh/2}px)`;
    if(S.ending&&!S.ps.busy&&!S.xs.busy)finish()}
  function finish(){const s=S;S=null;if(!s)return;s.glass&&s.glass.destroy();s.copy.remove();s.rim.remove();delete nav.dataset.drag;delete nav.dataset.lens;
    ["transform","left","top","width","height","borderRadius","transition"].forEach(k=>th.style[k]="");moveThumb()}
  nav.addEventListener("pointerdown",e=>{nav._noclick=0;
    if(e.pointerType==="mouse"||!e.isPrimary||!mq.matches||matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    let from=null;if(S){if(!S.ending)return;from=S.xs.value;S.xs.stop();S.ps.stop();finish()}
    const b=e.target.closest("button");if(!b||b.parentElement!==nav)return;
    // la lente compare solo tenendo premuto un attimo o trascinando: il tocco veloce resta istantaneo
    if(P)clearTimeout(P.t);const pid=e.pointerId,sx=e.clientX;
    P={b,from,pid,sx,t:setTimeout(()=>{if(P&&P.pid===pid)activate()},280)}});
  let P=null;
  function activate(){const{b,from,pid,sx}=P;clearTimeout(P.t);P=null;
    const list=btns(),cur=list.find(x=>x.hasAttribute("aria-current"))||b;
    nav.dataset.drag="1";nav.dataset.lens="on";const copy=makeCopy(),rim=document.createElement("span");rim.className="lensrim";rim.setAttribute("aria-hidden","true");nav.append(copy,rim);
    S={list,copy,rim,pid,sx,moved:false,ending:false,xv:0,start:list.indexOf(cur),tap:list.indexOf(b)};
    if(LGE)try{S.glass=LGE.createGlass(copy,{clip:true,refraction:9,bezel:.6,curvature:3,chroma:0,specular:.7,specularWidth:1.5})}catch(err){S.glass=null}
    S.xs=spring(from??cur.offsetLeft,(v,vel)=>{if(S){S.xv=vel;render()}},700,50);S.ps=spring(0,()=>render(),900,58);
    S.xs.set(b.offsetLeft);S.ps.set(1);render()}
  nav.addEventListener("pointermove",e=>{if(P&&e.pointerId===P.pid&&!S){if(Math.abs(e.clientX-P.sx)<7)return;activate()}
    if(!S||e.pointerId!==S.pid||S.ending)return;
    if(!S.moved){if(Math.abs(e.clientX-S.sx)<7)return;S.moved=true;try{nav.setPointerCapture(e.pointerId)}catch(err){}}
    const l=S.list,r=nav.getBoundingClientRect(),w=l[0].offsetWidth,x=e.clientX-r.left-nav.clientLeft-w/2;
    S.tx=Math.min(l[l.length-1].offsetLeft,Math.max(l[0].offsetLeft,x));S.xs.set(S.tx)});
  const up=e=>{if(P&&e.pointerId===P.pid){clearTimeout(P.t);P=null;return}
    if(!S||e.pointerId!==S.pid||S.ending)return;S.ending=true;delete nav.dataset.lens;const cancel=e.type==="pointercancel";
    const i=cancel?S.start:S.moved?nearest(S.list,S.tx??S.xs.value):S.tap;S.xs.set(S.list[i].offsetLeft);S.ps.set(0);
    // il click lo facciamo partire noi (Safari su iPhone non lo manda se al tocco compare la lente);
    // quello nativo dello stesso tocco viene ignorato
    if(!cancel){nav._noclick=1;clearTimeout(nav._nct);nav._nct=setTimeout(()=>{nav._noclick=0},600);S.list[i].click()}
    render()};
  nav.addEventListener("pointerup",up);nav.addEventListener("pointercancel",up);
  nav.addEventListener("click",ev=>{if(nav._noclick&&ev.isTrusted){ev.stopImmediatePropagation();ev.preventDefault()}},true);
})();

// ---------- Accesso su invito ----------
// Interruttore "aperta a tutti", richieste in attesa, whitelist/blacklist per email o nome (anche a tempo),
// classi abilitate e, nella scheda dell'utente, approva / togli l'accesso / sospendi / blocca.
const ACCN={ok:"Accesso",pending:"In attesa",ban:"Sospeso",deny:"Bloccato"};
const accFmt=t=>{const d=new Date(t);return d.toLocaleDateString("it-IT",{day:"numeric",month:"short"})+" "+d.toLocaleTimeString("it-IT",{hour:"2-digit",minute:"2-digit"})};
function accPill(u){const a=u.acc;if(!a||a.st==="ok"||a.admin)return "";return `<em class="accst ${esc(a.st)}">${ACCN[a.st]||a.st}${a.st==="ban"&&a.until?" fino al "+accFmt(a.until):""}</em>`}
function renderAcc(){
  const box=$("accBox");if(!box||!ACCCFG)return;const open=ACCCFG.mode==="open";
  const P=USERS.filter(u=>u.acc&&u.acc.st==="pending").sort((a,b)=>(b.acc.at||0)-(a.acc.at||0));
  const nOk=USERS.filter(u=>u.acc&&u.acc.ok).length,nBl=USERS.filter(u=>u.acc&&(u.acc.st==="ban"||u.acc.st==="deny")).length;
  const nW=ACCCFG.rules.filter(r=>r.kind==="allow").length,nB=ACCCFG.rules.filter(r=>r.kind==="deny").length;
  box.innerHTML=`<div class="chatsw${open?"":" off"}"><span class="csic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${open?'<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 7.6-1.7"/>':'<rect x="4.5" y="10.5" width="15" height="10" rx="2.5"/><path d="M8 10.5V7.5a4 4 0 0 1 8 0v3"/>'}</svg></span>
    <span class="cstx"><b>${open?"App aperta a tutti":"Solo su invito"}</b><span>${open?"Chi si registra entra subito, tranne sospesi e bloccati.":"Chi si registra resta in attesa finché non lo approvi (o rientra in whitelist o in una classe abilitata)."}</span></span>
    <input type="checkbox" class="swi" id="accOpen" aria-label="App aperta a tutti"${open?" checked":""}></div>
  ${P.length?`<div class="accreq"><p class="acch">Richieste in attesa<b>${P.length}</b></p>${P.map(u=>`<div class="accrow" data-au="${esc(u.id)}">${avHTML(u)}<div class="accn"><b>${esc(u.name||u.cvUid||"—")}${clsPill(u)}</b><span>${esc(u.email||"")}${u.acc.at?" · "+ago(u.acc.at):""}</span></div><button class="btn i-check" type="button" data-aa="ok">Approva</button><button class="btn i-x" type="button" data-aa="deny">Rifiuta</button></div>`).join("")}</div>`:""}
  <div class="accbtns"><button class="btn i-list" type="button" id="accRulesBtn">Whitelist ${nW} · Blacklist ${nB}</button><button class="btn i-grad" type="button" id="accClsBtn">Classi abilitate · ${ACCCFG.classes.length}</button><button class="btn i-fam" type="button" id="accFamBtn" style="grid-column:1/-1">Genitori e tutori · ${USERS.filter(u=>u.role==="parent").length}${famIssues().length?` · <b style="color:var(--red)">${famIssues().length} da controllare</b>`:""}</button></div>
  <p class="note">${nOk} con accesso · ${P.length} in attesa · ${nBl} sospesi o bloccati. Gli admin entrano sempre.</p>`;
  const b=$("accBadge");if(b){b.hidden=!P.length;b.textContent=P.length}
  $("accOpen").onchange=async e=>{const on=e.target.checked;
    if(on&&!await hubAsk({t:"Aprire XXV Hub a tutti?",b:"Chiunque si registri entra subito, senza approvazione. Sospesi e bloccati restano fuori.",ok:"Apri a tutti"}))return renderAcc();
    if(!on&&!await hubAsk({t:"Tornare all'accesso su invito?",b:"Chi è già approvato resta dentro. I nuovi iscritti aspettano la tua approvazione.",ok:"Solo su invito"}))return renderAcc();
    await accSave({mode:on?"open":"invite"})};
  $("accRulesBtn").onclick=openRules;$("accClsBtn").onclick=openCls;$("accFamBtn").onclick=openFamAdm;
  box.querySelectorAll("[data-aa]").forEach(x=>x.onclick=async ev=>{ev.stopPropagation();const id=x.closest("[data-au]").dataset.au;x.disabled=true;await accAct(id,{st:x.dataset.aa})});
  box.querySelectorAll(".accrow").forEach(r=>r.onclick=e=>{if(!e.target.closest("button"))openUser(r.dataset.au)});
}
async function accSave(part){try{const r=await post("/admin/access",part,tokH());if(!r.ok)throw 0;ACCCFG=(await r.json()).access;await load();return true}catch(e){hubSay("Non riesco a salvare: riprova.");load();return false}}
async function accAct(id,body){try{const r=await post("/admin/user",Object.assign({id,action:"access"},body),tokH());if(!r.ok)throw 0;await load()}catch(e){hubSay("Non riesco a salvare: riprova.");load()}}
function accDrawerHTML(u){const a=u.acc||{};if(a.admin)return `<div class="dsec"><p>Accesso all'app</p><p class="note" style="margin:0">Account admin: entra sempre.</p></div>`;
  return `<div class="dsec"><p>Accesso all'app</p><div class="kv"><div><span>Stato</span><b><em class="accst ${esc(a.st||"ok")}">${ACCN[a.st]||"Accesso"}</em></b></div>
    <div><span>${a.st==="ban"?"Fino al":"Dal"}</span><b>${a.st==="ban"?(a.until?accFmt(a.until):"per sempre"):(a.at?when(a.at):"—")}</b></div>${a.by?`<div><span>Come</span><b>${esc(a.by==="admin"?"deciso da te":a.by==="regola"?"whitelist":a.by)}</b></div>`:""}${a.reason?`<div><span>Motivo</span><b>${esc(a.reason)}</b></div>`:""}</div>
    <div class="dacc">${a.st!=="ok"?`<button class="btn i-check" type="button" data-da="ok">Approva</button>`:""}${a.st==="ok"?`<button class="btn i-undo" type="button" data-da="pending">Togli l'accesso</button>`:""}${a.st!=="deny"?`<button class="btn danger i-ban" type="button" data-da="deny">Blocca</button>`:""}${a.st==="ban"||a.st==="deny"?`<button class="btn i-undo" type="button" data-da="clear">Sblocca</button>`:""}</div>
    <div class="dban"><select class="sort" id="dBanH" aria-label="Durata della sospensione"><option value="24">1 giorno</option><option value="72">3 giorni</option><option value="168" selected>7 giorni</option><option value="720">30 giorni</option><option value="0">Per sempre</option></select><input type="text" id="dBanR" placeholder="Motivo (lo vede l'utente)" maxlength="200"><button class="btn i-clock" type="button" id="dBan">Sospendi</button></div>
    <p class="note">Sospendere, bloccare o togliere l'accesso fa uscire subito l'utente da tutti i dispositivi. Alla fine di una sospensione torna com'era prima.</p></div>`}
function wireAcc(u){const d=$("drawer");d.querySelectorAll("[data-da]").forEach(b=>b.onclick=async()=>{const st=b.dataset.da;
    if(st==="deny"&&!await hubAsk({t:`Bloccare ${u.name||"questo utente"}?`,b:"Non può più usare l'app finché non lo sblocchi.",ok:"Blocca",danger:true}))return;
    if(st==="pending"&&!await hubAsk({t:`Togliere l'accesso a ${u.name||"questo utente"}?`,b:"Torna in attesa di approvazione.",ok:"Togli"}))return;
    b.disabled=true;await accAct(u.id,{st,reason:st==="deny"&&$("dBanR")?$("dBanR").value:""})});
  const bb=$("dBan");if(bb)bb.onclick=async()=>{const h=+$("dBanH").value;if(!await hubAsk({t:`Sospendere ${u.name||"questo utente"}?`,b:`Durata: ${h?$("dBanH").selectedOptions[0].textContent:"per sempre"}. Esce subito da tutti i dispositivi.`,ok:"Sospendi",danger:true}))return;bb.disabled=true;await accAct(u.id,{st:"ban",hours:h,reason:$("dBanR").value||""})}}
// whitelist e blacklist
let arKind="allow";
const nrm=s=>String(s||"").normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().replace(/[^a-z\s]/g,"").replace(/\s+/g," ").trim();
function ruleWho(r){return r.email||r.name}
function ruleMatches(r){return USERS.filter(u=>r.email?(u.email||"").toLowerCase()===r.email.toLowerCase():(nrm(u.name)&&(nrm(u.name)===nrm(r.name)||nrm(r.name).split(" ").reverse().join(" ")===nrm(u.name))))}
function renderRules(){const R=ACCCFG.rules,now=Date.now(),row=r=>{const m=ruleMatches(r),exp=r.until&&r.until<now;
    return `<div class="arit"><div><b>${esc(ruleWho(r))}</b><span>${r.email?"email":"nome e cognome"}${r.until?(exp?" · scaduta":" · fino al "+accFmt(r.until)):""}${r.note?" · "+esc(r.note):""}${m.length?" · "+m.map(u=>esc(u.name||u.email)).join(", "):" · nessun account ancora"}</span></div><button type="button" data-rid="${esc(r.id)}" aria-label="Rimuovi">×</button></div>`};
  const A=R.filter(r=>r.kind==="allow"),B=R.filter(r=>r.kind==="deny");
  $("arList").innerHTML=`<p class="argrp">Whitelist · ${A.length}</p>${A.map(row).join("")||'<p class="note">Vuota.</p>'}<p class="argrp">Blacklist · ${B.length}</p>${B.map(row).join("")||'<p class="note">Vuota.</p>'}`;
  $("arList").querySelectorAll("[data-rid]").forEach(b=>b.onclick=async()=>{const r=R.find(x=>x.id===b.dataset.rid);if(!r||!await hubAsk({t:`Togliere dalla ${r.kind==="allow"?"whitelist":"blacklist"}?`,b:ruleWho(r),ok:"Togli"}))return;
    if(await accSave({rules:R.filter(x=>x!==r)}))renderRules()})}
function arPreview(){const t=$("arTxt").value.trim();if(!t){$("arMatch").textContent="";return}const m=ruleMatches(/@/.test(t)?{email:t}:{name:t});
  $("arMatch").textContent=m.length?"Corrisponde a: "+m.map(u=>(u.name||u.email)+(u.acc&&u.acc.st!=="ok"?" ("+(ACCN[u.acc.st]||u.acc.st).toLowerCase()+")":"")).join(", "):"Nessun account ancora: varrà appena si registra."}
function openRules(){arKind="allow";$("arKind").querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.k==="allow"));$("arDur").value="0";$("arDur").disabled=true;$("arTxt").value="";$("arNote").value="";$("arMsg").textContent="";arPreview();renderRules();try{$("accRulesDlg").showModal()}catch(e){}}
$("arKind").onclick=e=>{const b=e.target.closest("button");if(!b)return;arKind=b.dataset.k;$("arKind").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed",x===b));$("arDur").disabled=arKind!=="deny";if(arKind!=="deny")$("arDur").value="0"};
$("arTxt").oninput=arPreview;
$("arAdd").onclick=async()=>{const t=$("arTxt").value.trim(),isMail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t);
  if(!t||(!isMail&&nrm(t).replace(/ /g,"").length<3)){$("arMsg").textContent="Scrivi un'email valida o nome e cognome.";return}
  const h=arKind==="deny"?+$("arDur").value:0,note=$("arNote").value.trim(),r={kind:arKind,...(isMail?{email:t}:{name:t}),...(h?{until:Date.now()+h*3600e3}:{}),...(note?{note}:{})};
  $("arAdd").disabled=true;const ok=await accSave({rules:ACCCFG.rules.concat([r])});$("arAdd").disabled=false;
  if(ok){$("arTxt").value="";$("arNote").value="";arPreview();renderRules();$("arMsg").textContent=arKind==="allow"?"Aggiunto: se aveva una richiesta in attesa, entra subito.":"Aggiunto: è bloccato da subito."}};
$("arClose").onclick=()=>$("accRulesDlg").close();
// classi abilitate
let acSel=new Set();
async function openCls(){acSel=new Set(ACCCFG.classes);$("acMsg").textContent="";let ks=[];try{ks=Object.keys((await (await fetch("/orari.json",{cache:"no-store"})).json()).classes||{})}catch(e){}
  ks=[...new Set(ks.concat(ACCCFG.classes))].sort((a,b)=>a.localeCompare(b,"it",{numeric:true}));
  $("acList").innerHTML=ks.map(k=>`<button type="button" data-c="${esc(k)}" aria-pressed="${acSel.has(k)}">${esc(k)}</button>`).join("")||'<p class="note">Elenco delle classi non disponibile.</p>';
  try{$("accClsDlg").showModal()}catch(e){}}
$("acList").onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;const c=b.dataset.c;acSel.has(c)?acSel.delete(c):acSel.add(c);b.setAttribute("aria-pressed",acSel.has(c))};
$("acSave").onclick=async()=>{$("acSave").disabled=true;const ok=await accSave({classes:[...acSel]});$("acSave").disabled=false;if(ok)$("accClsDlg").close()};
$("acClose").onclick=()=>$("accClsDlg").close();


// ---------- messaggi a tutto schermo ----------
const BC_IND={c:"Classico",s:"Scientifico",sa:"Scienze applicate",m:"Musicale",x:"Altro"};
const BC_TN={ink:"var(--ink)",blue:"#3b82f6",green:"#22a06b",orange:"#e8892b",red:"#e5484d"};
const clsParts=c=>{const m=String(c||"").match(/^([1-5])([A-Za-z])(.*)$/);if(!m)return null;const r=m[3].toLowerCase();return{y:m[1],sez:m[2].toUpperCase(),ind:BC_IND[r]&&r!=="x"?r:"x"}};
function bcHits(t,u){if(t.all)return true;if(t.users.includes(u.id))return true;if(u.cls&&t.classes.includes(u.cls))return true;
  if(t.years.length||t.ind.length||t.sez.length){const c=clsParts(u.cls);if(c&&(!t.years.length||t.years.includes(c.y))&&(!t.ind.length||t.ind.includes(c.ind))&&(!t.sez.length||t.sez.includes(c.sez)))return true}return false}
const T0=()=>({all:false,years:[],ind:[],sez:[],classes:[],users:[]});
function bcDesc(t){if(t.all)return "Tutta la scuola";const p=[];
  if(t.years.length||t.ind.length||t.sez.length)p.push([t.years.length?t.years.sort().map(y=>y+"ª").join(", "):"tutti gli anni",t.ind.length?t.ind.map(k=>BC_IND[k]).join(", "):"",t.sez.length?"sez. "+t.sez.join(", "):""].filter(Boolean).join(" · "));
  if(t.classes.length)p.push(t.classes.length<=6?t.classes.join(", "):t.classes.length+" classi");
  if(t.users.length){const n=t.users.map(h=>{const u=USERS.find(x=>x.id===h);return u?(u.name||u.email):null}).filter(Boolean);p.push(t.users.length<=3&&n.length===t.users.length?n.join(", "):t.users.length+" persone")}
  return p.join(" + ")||"—"}
let BCL=null,bcT=T0(),bcMode="all",bcTone="ink",bcClsKeys=[];
async function loadBc(){try{const r=await fetch(B+"/admin/bcast",{headers:tokH(),cache:"no-store"});if(!r.ok)throw 0;BCL=(await r.json()).list||[]}catch(e){BCL=BCL||[]}renderBc()}
function renderBc(){const box=$("bcBox");if(!box)return;const now=Date.now(),L=(BCL||[]).slice().sort((a,b)=>b.at-a.at);
  box.innerHTML=`<div class="chatsw bchd"><span class="csic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11v2a1 1 0 0 0 1 1h2l5 4V6L6 10H4a1 1 0 0 0-1 1z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg></span>
    <span class="cstx"><b>Messaggi a tutto schermo</b><span>Un avviso che compare una volta, a tutto schermo, a chi scegli tu: tutti, anni, indirizzi, sezioni, classi o singole persone.</span></span>
    <button class="btn i-plus" type="button" id="bcNew">Nuovo messaggio</button></div>
  ${BCL===null?'<p class="note">Caricamento…</p>':L.length?`<div class="bclist">${L.map(m=>{const old=m.until&&m.until<now;return `<div class="bcit${old?" old":""}" style="--tn:${BC_TN[m.tone]||BC_TN.ink}"><i></i><div><b>${esc(m.title)}</b><p>${esc(m.body)}</p><span>${esc(bcDesc(m.tgt))} · ${ago(m.at)} · visto da ${m.seen||0} · ${old?"scaduto":"attivo fino al "+accFmt(m.until)}</span></div><button type="button" data-bd="${esc(m.id)}" aria-label="Ritira">×</button></div>`}).join("")}</div>`:'<p class="note">Nessun messaggio inviato.</p>'}`;
  $("bcNew").onclick=openBc;
  box.querySelectorAll("[data-bd]").forEach(b=>b.onclick=async()=>{const m=BCL.find(x=>x.id===b.dataset.bd);if(!m||!await hubAsk({t:"Ritirare il messaggio?",b:`«${m.title}»: chi non l'ha ancora visto non lo vedrà più.`,ok:"Ritira"}))return;
    b.disabled=true;try{const r=await post("/admin/bcast",{del:m.id},tokH());if(!r.ok)throw 0}catch(e){hubSay("Non riesco a ritirarlo: riprova.")}loadBc()})}
const chipsHTML=(arr,sel,lab)=>arr.map(k=>`<button type="button" data-k="${esc(k)}" aria-pressed="${sel.includes(k)}">${esc(lab?lab(k):k)}</button>`).join("");
function bcPanes(){
  $("bcYears").innerHTML=chipsHTML(["1","2","3","4","5"],bcT.years,k=>k+"ª");
  const inds=[...new Set(bcClsKeys.map(c=>(clsParts(c)||{}).ind).filter(Boolean))].sort((a,b)=>Object.keys(BC_IND).indexOf(a)-Object.keys(BC_IND).indexOf(b));
  $("bcInd").innerHTML=chipsHTML(inds.length?inds:["c","s","sa","m"],bcT.ind,k=>BC_IND[k]);
  const sez=[...new Set(bcClsKeys.map(c=>(clsParts(c)||{}).sez).filter(Boolean))].sort();
  $("bcSez").innerHTML=chipsHTML(sez.length?sez:["A","B","C","D"],bcT.sez);
  $("bcCls").innerHTML=bcClsKeys.map(k=>`<button type="button" data-c="${esc(k)}" aria-pressed="${bcT.classes.includes(k)}">${esc(k)}</button>`).join("")||'<p class="note">Elenco delle classi non disponibile.</p>';
  bcPpl();bcWho()}
function bcPpl(){const q=$("bcQ").value.trim().toLowerCase();
  const L=USERS.filter(u=>u.id!=="owner"&&(u.name||u.email)).filter(u=>!q||[u.name,u.email,u.cls].join(" ").toLowerCase().includes(q)).sort((a,b)=>(bcT.users.includes(b.id)-bcT.users.includes(a.id))||String(a.name).localeCompare(String(b.name),"it")).slice(0,80);
  $("bcPpl").innerHTML=L.map(u=>`<button type="button" data-h="${esc(u.id)}" aria-pressed="${bcT.users.includes(u.id)}"><b>${esc(u.name||u.email)}</b><span>${esc([u.cls,u.acc&&!u.acc.ok?"senza accesso":""].filter(Boolean).join(" · "))}</span></button>`).join("")||'<p class="note">Nessuno trovato.</p>'}
function bcTarget(){const t=T0();if(bcMode==="all")t.all=true;else if(bcMode==="grp"){t.years=bcT.years.slice();t.ind=bcT.ind.slice();t.sez=bcT.sez.slice()}else if(bcMode==="cls")t.classes=bcT.classes.slice();else t.users=bcT.users.slice();return t}
function bcEmpty(t){return !t.all&&!t.years.length&&!t.ind.length&&!t.sez.length&&!t.classes.length&&!t.users.length}
function bcWho(){const t=bcTarget();if(bcEmpty(t)){$("bcWho").textContent=bcMode==="ppl"?"Scegli almeno una persona.":bcMode==="cls"?"Scegli almeno una classe.":"Scegli almeno un anno, un indirizzo o una sezione.";return 0}
  const n=USERS.filter(u=>u.id!=="owner"&&u.acc&&u.acc.ok&&bcHits(t,u)).length;
  $("bcWho").textContent=`${bcDesc(t)} · oggi lo vedrebbero ${n} ${n===1?"account":"account"}${t.all?"":" (conta la classe scelta nel profilo)"}.`;return n}
async function openBc(){bcT=T0();bcMode="all";bcTone="ink";$("bcT").value="";$("bcB").value="";$("bcQ").value="";$("bcDays").value="14";msg("bcMsg","");bcLen();
  try{bcClsKeys=Object.keys((await (await fetch("/orari.json",{cache:"no-store"})).json()).classes||{}).sort((a,b)=>a.localeCompare(b,"it",{numeric:true}))}catch(e){bcClsKeys=[]}
  setPressed($("bcMode"),"m","all");setPressed($("bcTone"),"tn","ink");bcShowPane();bcPanes();try{$("bcNewDlg").showModal()}catch(e){}}
function setPressed(g,k,v){g.querySelectorAll("button").forEach(b=>b.setAttribute("aria-pressed",b.dataset[k]===v))}
function bcShowPane(){document.querySelectorAll("#bcNewDlg .bcpane").forEach(p=>p.hidden=p.dataset.p!==bcMode);bcWho()}
function bcLen(){const n=$("bcB").value.length;$("bcLen").textContent=n?`${n} / 1500`:""}
$("bcB").oninput=bcLen;
$("bcMode").onclick=e=>{const b=e.target.closest("button");if(!b)return;bcMode=b.dataset.m;setPressed($("bcMode"),"m",bcMode);bcShowPane()};
$("bcTone").onclick=e=>{const b=e.target.closest("button");if(!b)return;bcTone=b.dataset.tn;setPressed($("bcTone"),"tn",bcTone)};
const tog=(a,v)=>{const i=a.indexOf(v);i<0?a.push(v):a.splice(i,1)};
[["bcYears","years"],["bcInd","ind"],["bcSez","sez"]].forEach(([id,k])=>$(id).onclick=e=>{const b=e.target.closest("[data-k]");if(!b)return;tog(bcT[k],b.dataset.k);b.setAttribute("aria-pressed",bcT[k].includes(b.dataset.k));bcWho()});
$("bcCls").onclick=e=>{const b=e.target.closest("[data-c]");if(!b)return;tog(bcT.classes,b.dataset.c);b.setAttribute("aria-pressed",bcT.classes.includes(b.dataset.c));bcWho()};
$("bcPpl").onclick=e=>{const b=e.target.closest("[data-h]");if(!b)return;tog(bcT.users,b.dataset.h);b.setAttribute("aria-pressed",bcT.users.includes(b.dataset.h));bcWho()};
$("bcQ").oninput=bcPpl;
$("bcCancel").onclick=()=>$("bcNewDlg").close();
$("bcSend").onclick=async()=>{const title=$("bcT").value.trim(),body=$("bcB").value.trim(),tgt=bcTarget();
  if(!title||!body){msg("bcMsg","Scrivi titolo e testo.");return}
  if(bcEmpty(tgt)){msg("bcMsg",$("bcWho").textContent);return}
  const n=bcWho();if(!await hubAsk({t:"Inviare il messaggio?",b:`«${title}» a: ${bcDesc(tgt)}.${tgt.all?"":" Oggi lo vedrebbero "+n+" account."}`,ok:"Invia"}))return;
  $("bcSend").disabled=true;
  try{const r=await post("/admin/bcast",{title,body,tone:bcTone,tgt,days:+$("bcDays").value},tokH());if(!r.ok)throw 0;$("bcNewDlg").close();loadBc()}
  catch(e){msg("bcMsg","Non riesco a inviarlo: riprova.")}
  $("bcSend").disabled=false};
window.loadBc=loadBc;

// ---------- genitori e tutori ----------
const uByH=h=>USERS.find(u=>u.id===h);
const famName=u=>u?(u.name||u.email||u.cvUid||"—"):"—";
// situazioni da controllare: genitore senza studente collegato, studente con più genitori del limite, account senza collegamento
function famIssues(){const out=[];USERS.forEach(u=>{if(u.role==="parent"&&!(u.fam&&u.fam.kid))out.push({u,t:"Genitore senza studente collegato"});else if(u.role==="parent"&&u.fam&&u.fam.kid&&!uByH(u.fam.kid))out.push({u,t:"Lo studente collegato non c'è più"})});return out}
function famDrawerHTML(u){const f=u.fam,par=u.role==="parent";
  const link=h=>{const x=uByH(h);return x?`<button type="button" class="linkb" data-fopen="${esc(h)}">${esc(famName(x))}</button>`:"account eliminato"};
  let kv="";
  if(par)kv=`<div><span>Ruolo</span><b><em class="accst par">Genitore o tutore</em></b></div><div><span>Studente</span><b>${f&&f.kid?link(f.kid):"nessuno"}</b></div>${f&&f.pars&&f.pars.length?`<div><span>Altri genitori</span><b>${f.pars.map(link).join(", ")}</b></div>`:""}`;
  else{const pm=f&&f.pm;kv=`<div><span>Ruolo</span><b>Studente</b></div><div><span>Genitori e tutori</span><b>${f&&f.pars&&f.pars.length?f.pars.map(link).join(", "):"nessuno"}</b></div>
    <div><span>Voti con calma</span><b>${pm&&pm.on?`attivo · ${pm.days} ${pm.days==1?"giorno":"giorni"}${[pm.we?"weekend":"",pm.hol?"vacanze":"",pm.ev?"giorni speciali":""].filter(Boolean).length?" · evita "+[pm.we?"weekend":"",pm.hol?"vacanze":"",pm.ev?"giorni speciali":""].filter(Boolean).join(", "):""}`:"spento"}</b></div>
    <div><span>Cosa vedono</span><b>${pm?[pm.hw?"compiti":"",pm.own?"aggiunte":""].filter(Boolean).join(" e ")||"solo ClasseViva senza compiti":"compiti (predefinito)"}</b></div>
    ${f?`<div><span>Voti tracciati</span><b>${f.nseen||0}</b></div>`:""}${!f?`<div><span>Collegamento</span><b>non ancora riconosciuto</b></div>`:""}`}
  return `<div class="dsec dfam"><p>Genitori e tutori</p><div class="kv">${kv}</div>
    <div class="dacc"><button class="btn i-sync" type="button" data-fop="relink">Ricalcola collegamento</button>
      ${par?`<button class="btn i-undo" type="button" data-fop="role" data-to="student">Rendi studente</button>`:`<button class="btn i-fam" type="button" data-fop="role" data-to="parent">Rendi genitore</button>`}
      ${!par&&f&&f.pm&&f.pm.on?`<button class="btn i-clock" type="button" data-fop="delayoff">Spegni voti con calma</button><button class="btn i-check" type="button" data-fop="release">Consegna subito i voti trattenuti</button>`:""}
      ${!par&&f&&f.shared?`<button class="btn i-x" type="button" data-fop="unshare">Smetti di condividere le aggiunte</button>`:""}
      ${f?`<button class="btn danger i-ban" type="button" data-fop="unlink">Scollega</button>`:""}</div>
    <p class="note">«Ricalcola» rilegge il profilo ClasseViva (S… studente, G… genitore) e rifà il collegamento. «Rendi studente/genitore» corregge un ruolo scelto male alla registrazione: le credenziali devono essere del tipo giusto. «Scollega» toglie il legame finché l'account non viene ricalcolato.</p></div>`}
function famDrawerWire(u){const d=$("drawer");
  d.querySelectorAll("[data-fopen]").forEach(b=>b.onclick=()=>openUser(b.dataset.fopen));
  d.querySelectorAll("[data-fop]").forEach(b=>b.onclick=async()=>{const op=b.dataset.fop,nm=famName(u);
    const Q={unlink:`Scollegare ${nm} dalla sua famiglia su XXV Hub?`,role:`Cambiare il ruolo di ${nm} in ${b.dataset.to==="parent"?"genitore o tutore":"studente"}?`,delayoff:`Spegnere «Voti con calma» per ${nm}? I genitori vedranno subito tutti i voti.`,release:`Consegnare subito ai genitori i voti trattenuti di ${nm}?`,unshare:`Smettere di mostrare ai genitori quello che ${nm} aggiunge a mano?`};
    if(Q[op]&&!await hubAsk({t:Q[op],ok:"Conferma"}))return;b.disabled=true;
    try{const r=await post("/admin/user",{id:u.id,action:"fam",op,to:b.dataset.to},tokH());const j=await r.json().catch(()=>({}));
      if(!r.ok){hubSay(j.error==="role_mismatch"?"Le credenziali non sono del tipo giusto.":j.error==="cv_login"?"ClasseViva non risponde o le credenziali non sono più valide.":j.error==="no_creds"?"Nessuna credenziale ClasseViva salvata.":"Non riesco: riprova.")}
      else if((op==="role"||op==="relink")&&j.kind&&j.kind!==j.role)hubSay(`Fatto, ma attenzione: le credenziali ClasseViva di ${nm} sono da ${j.kind==="parent"?"genitore":"studente"}.`);
      else if(op==="release")hubSay(`Fatto: ${j.n||0} voti consegnati.`)}
    catch(e){hubSay("Non riesco: riprova.")}
    await load();if(sel)openUser(sel)})}
function openFamAdm(){renderFamAdm();try{$("famAdmDlg").showModal()}catch(e){}}
function renderFamAdm(){const c=FAMCFG||{parents:true,delay:true,maxDays:7,cap:10,autoAcc:true,maxPar:4,arco:false,share:true};
  const P=USERS.filter(u=>u.role==="parent"),S=USERS.filter(u=>u.role!=="parent"),fams=S.filter(u=>u.fam&&u.fam.pars&&u.fam.pars.length),dl=S.filter(u=>u.fam&&u.fam.pm&&u.fam.pm.on);
  $("faStats").innerHTML=`<div><b>${S.length}</b><span>Studenti</span></div><div><b>${P.length}</b><span>Genitori e tutori</span></div><div><b>${fams.length}</b><span>Famiglie collegate</span></div><div><b>${dl.length}</b><span>Voti con calma attivi</span></div><div><b>${S.filter(u=>u.fam&&u.fam.pm&&u.fam.pm.own).length}</b><span>Condividono le aggiunte</span></div><div><b>${famIssues().length}</b><span>Da controllare</span></div>`;
  document.querySelectorAll("#famAdmDlg [data-fk]").forEach(i=>i.checked=!!c[i.dataset.fk]);
  const opt=(a,v,f)=>a.map(n=>`<option value="${n}"${n==v?" selected":""}>${f(n)}</option>`).join("");
  const g=n=>n+" "+(n===1?"giorno":"giorni");
  document.querySelector('#famAdmDlg [data-fn="maxDays"]').innerHTML=opt([1,2,3,5,7,10,14],c.maxDays,g);
  document.querySelector('#famAdmDlg [data-fn="cap"]').innerHTML=opt([5,7,10,14,21].filter(n=>n>=c.maxDays),c.cap,g);
  document.querySelector('#famAdmDlg [data-fn="maxPar"]').innerHTML=opt([1,2,3,4,6,8],c.maxPar,n=>n+(n===1?" persona":" persone"));
  const I=famIssues();
  $("faIssues").innerHTML=I.length?`<div class="faiss"><p class="argrp">Da controllare</p>${I.map(x=>`<div class="accrow" data-fu="${esc(x.u.id)}">${avHTML(x.u)}<div class="accn"><b>${esc(famName(x.u))}</b><span>${esc(x.t)}${x.u.email?" · "+esc(x.u.email):""}</span></div><button class="btn i-sync" type="button" data-frl="${esc(x.u.id)}">Ricalcola</button></div>`).join("")}<p class="note">Succede se il genitore si è registrato prima dello studente, o se ClasseViva usa numeri diversi per genitore e figlio. Lo studente viene collegato da solo quando apre l'app.</p></div>`:"";
  $("faIssues").querySelectorAll("[data-fu]").forEach(r=>r.onclick=e=>{if(e.target.closest("button"))return;$("famAdmDlg").close();openUser(r.dataset.fu)});
  $("faIssues").querySelectorAll("[data-frl]").forEach(b=>b.onclick=async()=>{b.disabled=true;try{await post("/admin/user",{id:b.dataset.frl,action:"fam",op:"relink"},tokH())}catch(e){}await load()});
}
async function famSave(part){$("faMsg").textContent="";try{const r=await post("/admin/fam",part,tokH());if(!r.ok)throw 0;FAMCFG=(await r.json()).fam;renderFamAdm();renderAcc()}catch(e){$("faMsg").textContent="Non riesco a salvare: riprova.";renderFamAdm()}}
$("famAdmDlg").addEventListener("change",async e=>{const t=e.target;
  if(t.dataset.fk){const k=t.dataset.fk;
    if(k==="parents"&&!t.checked&&!await hubAsk({t:"Bloccare le nuove registrazioni da genitore?",b:"Chi è già registrato continua a entrare.",ok:"Blocca"}))return t.checked=true;
    if(k==="delay"&&!t.checked&&!await hubAsk({t:"Spegnere «Voti con calma» per tutti?",b:"I genitori vedono subito tutti i voti. Le scelte degli studenti restano salvate e tornano se lo riaccendi.",ok:"Spegni"}))return t.checked=true;
    famSave({[k]:t.checked})}
  if(t.dataset.fn)famSave({[t.dataset.fn]:+t.value})});
$("faClose").onclick=()=>$("famAdmDlg").close();
})();
