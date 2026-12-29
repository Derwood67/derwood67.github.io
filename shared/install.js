/* "Download to my desktop" button. <script src="/shared/install.js" data-name="Control Center" data-after=".lead"></script>
   Installs the page as its own app where the browser allows it; otherwise shows the steps. Hidden once it runs as an app. */
(function(){
  var me=document.currentScript,name=me.getAttribute("data-name")||document.title,after=me.getAttribute("data-after")||"h1",ev=null,b,h;
  if(matchMedia("(display-mode: standalone)").matches||navigator.standalone)return;
  addEventListener("beforeinstallprompt",function(e){e.preventDefault();ev=e});
  function el(t,s,html){var x=document.createElement(t);x.style.cssText=s;x.innerHTML=html;return x}
  function start(){
    var spot=document.querySelector(after);if(!spot)return;
    var box=el("div","margin:0 0 18px","");
    b=el("button","font-family:inherit;font-size:15px;font-weight:700;min-height:44px;padding:10px 16px;border-radius:10px;border:2px solid #14213a;background:#14213a;color:#fff;cursor:pointer;display:inline-flex;align-items:center;gap:8px",'<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M4 20h16"/></svg>Download to my desktop');
    b.type="button";b.id="ec-install";b.setAttribute("aria-expanded","false");
    h=el("div","margin-top:10px;background:#fff;color:#14213a;border:2px solid #dde3ea;border-radius:12px;padding:12px 16px;max-width:70ch","<b>Put "+name+' on your desktop</b><ol style="margin:6px 0 0;padding-left:20px"><li>Open this page in <b>Google Chrome</b> or <b>Microsoft Edge</b>.</li><li>Click the <b>install icon</b> at the right end of the address bar (a small screen with a down arrow). In Chrome you can also click <b>⋮</b>, then <b>Cast, save and share</b>, then <b>Install page as app</b>.</li><li>Click <b>Install</b>. It opens in its own window.</li></ol><p style="margin:6px 0 0">In Safari on a Mac: choose <b>File</b>, then <b>Add to Dock</b>. On an iPad: tap Share, then <b>Add to Home Screen</b>.</p>');
    h.hidden=true;h.id="ec-install-help";box.append(b,h);spot.after(box);
    b.onclick=function(){if(ev){var p=ev;ev=null;p.prompt();return}h.hidden=!h.hidden;b.setAttribute("aria-expanded",String(!h.hidden))};
    addEventListener("appinstalled",function(){b.hidden=true;b.style.display="none";h.hidden=false;h.textContent=name+" is on your computer now. Look for its icon on your desktop, in Launchpad or the Start menu, or on your Chromebook's shelf."});
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",start);else start();
  if("serviceWorker" in navigator&&me.hasAttribute("data-sw"))navigator.serviceWorker.register("sw.js").catch(function(){});
})();
