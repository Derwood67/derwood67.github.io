/* Darren Echols · Classroom Apps — small corner buttons on every app (loaded by shared/frame.js).
   Top-left corner:  ⌂ Menu      students go back to My Apps; teacher tools go to Mr. Echols' Binder;
                                 portfolio visitors go to the portfolio.
   Bottom-left:      ‹ Previous  the app's previous page
   Bottom-right:     Next ›      the app's next page
   Previous / Next only show on apps that have pages. They press the app's own Back/Next buttons,
   or move between the app's tabs, so mastery locks still hold: a locked page stays locked and the
   corner button turns gray. The buttons are kept small and the page gets a little room at the
   bottom so they never sit on top of work.
   Turn off on one page:  <script src="/shared/frame.js" data-corner-nav="off" …>  */
(function(){
  if(window.ECCornerNav)return;window.ECCornerNav=true;
  var me=document.querySelector('script[src*="/shared/frame.js"]');
  if(me&&me.getAttribute("data-corner-nav")==="off")return;
  var path=decodeURI(location.pathname).replace(/index\.html?$/,"");
  /* the menu pages themselves don't need a Menu button */
  var MENU_PAGE=/^\/(my-apps|portfolio|binder)\/?$/.test(path)||path==="/";
  function ss(k){try{return sessionStorage.getItem(k)}catch(e){return null}}
  var VISITOR=/[?&]visitor\b/.test(location.search)||ss("ec-visitor")==="1";

  var css=document.createElement("style");css.id="ec-corner-css";
  css.textContent=
    ".ec-cn{position:fixed;z-index:2147483000;display:inline-flex;align-items:center;gap:4px;"+
      "font:600 13px/1 system-ui,-apple-system,'Segoe UI',Roboto,sans-serif;color:#14213a;background:#fff;"+
      "border:1px solid #c9d1e0;border-radius:999px;padding:6px 11px;text-decoration:none;cursor:pointer;"+
      "box-shadow:0 1px 4px rgba(20,33,58,.18);opacity:.92;max-width:40vw;white-space:nowrap}"+
    ".ec-cn:hover,.ec-cn:focus-visible{opacity:1;background:#eef2f9;outline:none;border-color:#14213a}"+
    ".ec-cn[hidden]{display:none!important}"+
    ".ec-cn[disabled]{opacity:.45;cursor:not-allowed;background:#f3f4f6}"+
    ".ec-cn-menu{left:10px;top:10px;z-index:2147483002}"+
    ".ec-cn-prev{left:10px;bottom:10px}"+
    ".ec-cn-next{right:10px;bottom:10px}"+
    "html.ec-cn-pad body{padding-bottom:46px}"+
    "html.ec-mode-wait .ec-cn-menu{visibility:hidden}"+
    "@media print{.ec-cn{display:none!important}}";
  (document.head||document.documentElement).appendChild(css);

  function mk(tag,cls,html,label){var e=document.createElement(tag);e.className="ec-cn "+cls;e.innerHTML=html;e.setAttribute("aria-label",label);e.title=label;
    if(tag==="button")e.type="button";return e}

  /* ---------- Menu (top-left) ---------- */
  function menuHref(){
    if(VISITOR)return "/portfolio/";
    var M=window.ECMode;
    if(M&&M.studentApp&&M.studentApp()===false)return "/binder/";
    return "/my-apps/";}
  function addMenu(){
    if(MENU_PAGE||document.querySelector(".ec-cn-menu"))return;
    var m=mk("a","ec-cn-menu","⌂ Menu","Back to the menu");m.href=menuHref();
    document.body.appendChild(m);
    var M=window.ECMode;if(M&&M.ready)M.ready(function(){m.href=menuHref()});
    /* sit just under the top bar while it is on screen, then in the corner */
    function place(){var b=document.querySelector(".ec-bar"),t=10;
      if(b){var r=b.getBoundingClientRect();
        if(r.bottom>0){var f=b.querySelector(".ec-bar-in>*"),room=f?f.getBoundingClientRect().left:0,w=m.offsetWidth||70;
          /* wide screen: the empty left end of the top bar; narrow screen: just under the bar */
          t=room>=w+20?Math.max(4,r.top+(Math.min(r.height,46)-(m.offsetHeight||26))/2):Math.max(10,r.bottom+8)}}
      m.style.top=t+"px";
      /* never sit on top of one of the app's own buttons (for example its own Menu): slide down until clear */
      for(var k=0;k<14;k++){var r2=m.getBoundingClientRect(),hit=false;
        [[r2.left+6,r2.top+r2.height/2],[r2.left+r2.width/2,r2.top+r2.height/2],[r2.right-6,r2.top+r2.height/2]].forEach(function(pt){
          (document.elementsFromPoint?document.elementsFromPoint(pt[0],pt[1]):[]).forEach(function(e){if(e!==m&&!m.contains(e)&&e.closest&&e.closest("button,a[href],input,select,[role=button],[role=tab]")&&!e.closest(".ec-cn"))hit=true})});
        if(!hit)break;t+=r2.height+6;m.style.top=t+"px"}}
    place();addEventListener("scroll",place,{passive:true});addEventListener("resize",place);setTimeout(place,600);}

  /* ---------- Previous / Next (bottom corners) ---------- */
  function shown(e){if(!e||e.closest(".ec-cn,.ec-bar,[hidden],[aria-hidden='true']"))return false;
    var r=e.getBoundingClientRect();if(!r.width||!r.height)return false;
    var s=getComputedStyle(e);return s.visibility!=="hidden"&&s.display!=="none"}
  function off(e){return e.disabled||e.getAttribute("aria-disabled")==="true"||/\b(locked|disabled)\b/.test(e.className||"")}
  function words(e){return (e.textContent||e.getAttribute("aria-label")||"").replace(/[‹›«»←→◀▶⟵⟶<>⬅➡◂▸▲▼⏮⏭⏪⏩]/g," ").replace(/\s+/g," ").trim().toLowerCase()}
  var PREV_W=/^(back|go back|previous|prev|previous page|previous question|previous step|previous slide|previous card|previous section|last page|back a page)$/,
      NEXT_W=/^(next|next page|next question|next step|next slide|next card|next section|continue|keep going)$/;
  /* 1) the app's own Back / Next buttons on the page right now */
  function ownButtons(){var p=null,n=null;
    var all=document.querySelectorAll("button,a[href='#'],a:not([href]),[role='button'],input[type='button']");
    for(var i=0;i<all.length;i++){var e=all[i];if(!shown(e))continue;var w=e.tagName==="INPUT"?String(e.value).toLowerCase().trim():words(e);
      if(!p&&PREV_W.test(w))p=e;else if(!n&&NEXT_W.test(w))n=e;if(p&&n)break}
    return {p:p,n:n}}
  /* 2) the app's tabs: step to the tab before / after the one that is open */
  function tabs(){var list=[].slice.call(document.querySelectorAll("[role='tablist']")).filter(shown);
    if(!list.length)list=[].slice.call(document.querySelectorAll(".tabs,.tab-bar,.tabbar,nav.tabs")).filter(shown);
    for(var i=0;i<list.length;i++){
      if(/filter|sort/i.test(list[i].getAttribute("aria-label")||""))continue;
      var t=[].slice.call(list[i].querySelectorAll("[role='tab'],button,a")).filter(shown);if(t.length<2)continue;
      var cur=-1;t.forEach(function(e,k){if(e.getAttribute("aria-selected")==="true"||e.getAttribute("aria-current")==="page"||e.getAttribute("aria-pressed")==="true"||/\b(on|active|sel|selected|cur|current)\b/.test(e.className||""))cur=k});
      if(cur<0)continue;
      return {p:cur>0?t[cur-1]:null,n:cur<t.length-1?t[cur+1]:null}}
    return {p:null,n:null}}
  var prev,next,tgt={p:null,n:null};
  function addSteps(){
    if(document.querySelector(".ec-cn-prev"))return;
    prev=mk("button","ec-cn-prev","‹ Previous","Previous page");
    next=mk("button","ec-cn-next","Next ›","Next page");
    prev.hidden=next.hidden=true;
    prev.onclick=function(){if(tgt.p&&!off(tgt.p))tgt.p.click();setTimeout(scan,60)};
    next.onclick=function(){if(tgt.n&&!off(tgt.n))tgt.n.click();setTimeout(scan,60)};
    document.body.appendChild(prev);document.body.appendChild(next);scan();
    var busy=false;new MutationObserver(function(){if(busy)return;busy=true;requestAnimationFrame(function(){busy=false;scan()})})
      .observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:["class","hidden","disabled","aria-selected","aria-disabled","style"]});}
  function scan(){
    var o=ownButtons();
    /* the app already has its own Back/Next pinned in the corners: leave those alone */
    if(pinned(o.p)||pinned(o.n))o={p:null,n:null};
    else if(!o.p&&!o.n)o=tabs();
    tgt=o;
    set(prev,o.p);set(next,o.n);
    lift(prev);lift(next);
    document.documentElement.classList.toggle("ec-cn-pad",!!(o.p||o.n));}
  function pinned(e){for(var x=e;x&&x!==document.body;x=x.parentElement){var s=getComputedStyle(x).position;if(s==="fixed"||s==="sticky")return true}return false}
  /* stay clear of the ▶ Demo button and the Required quiz pill, which also sit in the bottom corners */
  function lift(b){if(!b||b.hidden)return;var r0=b.getBoundingClientRect(),up=10;
    document.querySelectorAll(".ec-demo-btn,#ec-demo-btn,.eca-btn,.rq-pill").forEach(function(d){if(!shown(d))return;var r=d.getBoundingClientRect();
      if(r.bottom>innerHeight-60&&r.right>r0.left-4&&r.left<r0.right+4)up=Math.max(up,innerHeight-r.top+8)});
    var v=up+"px";if(b.style.bottom!==v)b.style.bottom=v}
  function set(b,t){if(!b)return;var h=!t;if(b.hidden!==h)b.hidden=h;var d=!!(t&&off(t));if(b.disabled!==d)b.disabled=d;
    if(t){var w=(t.textContent||"").replace(/\s+/g," ").trim();b.title=(b===prev?"Previous: ":"Next: ")+(w&&w.length<40?w:"page")}}

  function go(){addMenu();addSteps()}
  if(document.body)go();else document.addEventListener("DOMContentLoaded",go);
})();
