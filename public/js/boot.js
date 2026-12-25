// Aspetto dell'app: regole in /native.css, comportamenti in /js/native.js.
document.documentElement.classList.add("nat");try{localStorage.removeItem("ssh-stile")}catch(e){}
// Apertura: tema giusto dal primo istante e schermata con gli archi finché l'app è pronta (al massimo 12 secondi).
(function(){var r=document.documentElement;try{var t=localStorage.getItem("ssh-theme");if(t==="light"||t==="dark")r.dataset.theme=t}catch(e){}
  r.classList.add("sp");
  document.addEventListener("DOMContentLoaded",function(){var s=document.getElementById("splash");if(!s){r.classList.remove("sp");return}
    var done=false,end=function(){if(done)return;done=true;r.classList.remove("sp");s.classList.add("out");setTimeout(function(){s.remove()},700);
      if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;var o={duration:560,easing:"cubic-bezier(.2,.8,.2,1)"},v=document.querySelector(".view.on"),n=document.querySelector("nav");
      try{v&&v.animate([{opacity:0,transform:"translateY(18px)"},{opacity:1,transform:"none"}],o);n&&n.animate([{opacity:0,translate:"0 30px"},{opacity:1,translate:"0 0"}],o)}catch(e){}};
    var l=s.querySelector(".sl path:last-child"),a=l&&l.getAnimations?l.getAnimations()[0]:null;
    var drawn=new Promise(function(k){if(a&&a.finished)a.finished.then(k,k);else k();setTimeout(k,1600)}),hold=window.hubHold||null;
    // gli archi continuano a scorrere finché ci sono i dati da mostrare (hubHold): mai una seconda schermata di attesa
    drawn.then(function(){if(!hold)return end();setTimeout(end,12000);hold.then(end,end)})})})();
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
