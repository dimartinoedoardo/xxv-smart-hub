// Avvisi e conferme nello stile di XXV Hub, al posto delle finestre grigie del browser.
//   await hubAsk({t:"Titolo", b:"Testo", ok:"Elimina", danger:true})  →  true / false
//   hubSay("Messaggio")                                               →  un solo pulsante
(function(){
  const css=document.createElement("style");
  css.textContent=`
dialog.hask{width:min(360px,calc(100vw - 32px));max-width:none;padding:24px 20px 18px;border-radius:28px;text-align:center;box-sizing:border-box}
dialog.hask[open]{animation:haskin .32s cubic-bezier(.2,.9,.25,1.12) both}
@keyframes haskin{from{opacity:0;transform:scale(.92) translateY(8px)}to{opacity:1;transform:none}}
.hask .hkic{width:46px;height:46px;margin:0 auto 12px;border-radius:15px;display:grid;place-items:center;background:var(--ink);color:var(--bg)}
.hask.dng .hkic{background:#e5484d;color:#fff}
.hask .hkic svg{width:24px;height:24px}
.hask .hkt{font-size:19px;line-height:1.25;font-weight:800;letter-spacing:-.015em;color:var(--ink);text-wrap:balance}
.hask .hkb{margin:8px 0 0;font-size:15px;line-height:1.45;color:var(--ink);opacity:.72;text-wrap:pretty;white-space:pre-line}
.hask .hkr{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:20px}
.hask .hkr.one{grid-template-columns:1fr}
.hask .hkr button{min-height:48px;margin:0;padding:0 12px;border:0;border-radius:16px;font:700 15.5px Archivo,system-ui,sans-serif;cursor:pointer;touch-action:manipulation;transition:transform .15s,filter .15s}
.hask .hkr button:active{transform:scale(.97)}
.hask .hkno{background:color-mix(in srgb,var(--ink) 9%,transparent);color:var(--ink)}
.hask .hkok{background:var(--ink);color:var(--bg)}
.hask.dng .hkok{background:#d93d42;color:#fff}
.hask .hkr button:focus-visible{outline:2px solid var(--ink);outline-offset:2px}
@media(prefers-reduced-motion:reduce){dialog.hask[open]{animation:none}}`;
  document.head.appendChild(css);
  const IC={
    q:'<circle cx="12" cy="12" r="9"/><path d="M9.6 9.2a2.5 2.5 0 0 1 4.8.9c0 1.7-2.4 2.2-2.4 3.6"/><path d="M12 17h.01"/>',
    i:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5h.01"/>',
    d:'<path d="M12 4 2.8 19.5h18.4Z"/><path d="M12 10v4.5M12 17h.01"/>'};
  function open(o,one){
    return new Promise(res=>{
      const d=document.createElement("dialog"),id="hk"+Math.random().toString(36).slice(2,8);
      d.className="hask"+(o.danger?" dng":"");d.setAttribute("role","alertdialog");d.setAttribute("aria-labelledby",id);
      d.innerHTML=`<div class="hkic"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${IC[o.danger?"d":one?"i":"q"]}</svg></div><div class="hkt" id="${id}"></div><p class="hkb"></p><div class="hkr${one?" one":""}">${one?"":'<button type="button" class="hkno"></button>'}<button type="button" class="hkok"></button></div>`;
      d.querySelector(".hkt").textContent=o.t||"";
      const b=d.querySelector(".hkb");b.textContent=o.b||"";b.hidden=!o.b;
      d.querySelector(".hkok").textContent=o.ok||(one?"Ho capito":"Continua");
      const no=d.querySelector(".hkno");if(no)no.textContent=o.no||"Annulla";
      let val=false,done=false;
      const end=()=>{if(done)return;done=true;d.remove();res(val)};
      d.addEventListener("close",end);
      d.querySelector(".hkok").onclick=()=>{val=true;d.close()};
      if(no)no.onclick=()=>d.close();
      document.body.appendChild(d);
      try{d.showModal()}catch(e){d.remove();if(!done){done=true;res(one?(window.alert([o.t,o.b].filter(Boolean).join("\n\n")),true):window.confirm([o.t,o.b].filter(Boolean).join("\n\n")))}return}
      try{(o.danger&&no?no:d.querySelector(".hkok")).focus({preventScroll:true})}catch(e){}
    });
  }
  window.hubAsk=o=>open(o,false);
  window.hubSay=(t,b)=>open(typeof t==="object"?t:{t,b},true);
})();
