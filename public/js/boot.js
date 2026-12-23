// Stile: «Nativo» (come un'app iOS, /native.css e /js/native.js) o «Classico». Si sceglie in Profilo → Aspetto.
try{if(localStorage.getItem("ssh-stile")!=="classico")document.documentElement.classList.add("nat")}catch(e){}
// Niente zoom (pinch) su iPad/iPhone: Safari ignora user-scalable=no, quindi lo blocchiamo qui.
// Il ritaglio della foto profilo (#avStage) gestisce il pinch da solo.
(function(){
  const ok=e=>e.target&&e.target.closest&&e.target.closest("#avStage");
  ["gesturestart","gesturechange","gestureend"].forEach(t=>document.addEventListener(t,e=>{if(!ok(e))e.preventDefault()},{passive:false}));
  document.addEventListener("touchmove",e=>{if(e.touches&&e.touches.length>1&&!ok(e))e.preventDefault()},{passive:false});
  // Finestra aperta (es. login): lo sfondo sfocato non deve scorrere.
  // Scorre solo un contenitore interno alla finestra che ha davvero contenuto da scorrere.
  const lockBg=e=>{
    const d=document.querySelector("dialog[open]");if(!d||ok(e)||e.ctrlKey)return;
    let n=e.target;
    if(n!==d&&d.contains(n)){for(;n&&n!==d.parentNode;n=n.parentElement){const cs=getComputedStyle(n);if(/(auto|scroll)/.test(cs.overflowY)&&n.scrollHeight>n.clientHeight+1)return;if(n===d)break}}
    e.preventDefault();
  };
  document.addEventListener("touchmove",lockBg,{passive:false});
  document.addEventListener("wheel",lockBg,{passive:false});
  if(matchMedia("(hover:none) and (pointer:coarse)").matches)document.addEventListener("wheel",e=>{if(e.ctrlKey&&!ok(e))e.preventDefault()},{passive:false});
})();

(function(){if(!window.HTMLDialogElement)return;const o=HTMLDialogElement.prototype.showModal;HTMLDialogElement.prototype.showModal=function(){o.call(this);if(!this.hasAttribute("tabindex"))this.setAttribute("tabindex","-1");try{this.focus({preventScroll:true})}catch(e){}}})();

// Trasloco su xxvhub.pages.dev: il vecchio indirizzo passa al nuovo l'accesso e le
// impostazioni (nel frammento #, che non arriva a nessun server) e il nuovo li salva.
(function(){
  var OLD="xxvhub.edoardodimartinomusic.workers.dev",NEW="https://xxvhub.pages.dev";
  try{
    if(location.hostname===OLD){
      var o={};for(var i=0;i<localStorage.length;i++){var k=localStorage.key(i);if(/^ssh-/.test(k)&&!/^ssh-(cv|gc)$/.test(k)){var v=localStorage.getItem(k);if(v&&v.length<30000)o[k]=v}}
      var h=Object.keys(o).length?"#mig="+encodeURIComponent(btoa(unescape(encodeURIComponent(JSON.stringify(o))))):"";
      location.replace(NEW+location.pathname+(h||location.hash));document.documentElement.style.display="none";
    }else if(location.hash.indexOf("#mig=")===0){
      var d=JSON.parse(decodeURIComponent(escape(atob(decodeURIComponent(location.hash.slice(5))))));
      for(var k2 in d)if(/^ssh-/.test(k2)&&localStorage.getItem(k2)==null)localStorage.setItem(k2,d[k2]);
      history.replaceState(null,"",location.pathname);
    }
  }catch(e){}
})();
