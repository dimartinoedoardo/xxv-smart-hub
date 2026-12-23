if(location.hostname==="xxvhub.edoardodimartinomusic.workers.dev")location.replace("https://xxvhub.pages.dev/admin/");
// Apertura: tema giusto dal primo istante e schermata con gli archi finché l'app è pronta (mai più di qualche istante).
(function(){var r=document.documentElement;
  r.classList.add("sp");
  document.addEventListener("DOMContentLoaded",function(){var s=document.getElementById("splash");if(!s){r.classList.remove("sp");return}
    var done=false,end=function(){if(done)return;done=true;r.classList.remove("sp");s.classList.add("out");setTimeout(function(){s.remove()},700);
      if(matchMedia("(prefers-reduced-motion:reduce)").matches)return;var o={duration:560,easing:"cubic-bezier(.2,.8,.2,1)"},v=document.querySelector(".wrap"),n=document.querySelector("nav");
      try{v&&v.animate([{opacity:0,transform:"translateY(18px)"},{opacity:1,transform:"none"}],o);n&&n.animate([{opacity:0,translate:"0 30px"},{opacity:1,translate:"0 0"}],o)}catch(e){}};
    var l=s.querySelector(".sl path:last-child"),a=l&&l.getAnimations?l.getAnimations()[0]:null;
    if(a&&a.finished)a.finished.then(end,end);else end();setTimeout(end,1600)})})();
