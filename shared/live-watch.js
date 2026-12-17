/* Live Class — each student app tells Mr. Echols' Live Class screen (/control/live/) what the student is doing:
   their first name, the app, the part of the app they are on, whether they are working, idle or on another tab,
   and each quiz score as they finish it. Nothing is saved anywhere and nothing a student types is sent.
   It only works while the Live Class screen is open; when it is closed the apps simply keep trying quietly.
   Nothing is sent for the teacher (teacher mode or the teacher link), portfolio visitors, the demo, or no name yet.
   Loaded by /shared/frame.js on every app. Uses PeerJS (/shared/peerjs.min.js), the same as the live games. */
(function(){
  if(window.ECLive)return;
  var HUB="echols-room2-livewatch-7k3q";           /* the Live Class screen's address on the PeerJS server */
  var EVERY=5000, peer=null, conn=null, tries=0, lastInput=Date.now(), started=Date.now(), lastApp="", busy=false, queue=[];
  function ss(k){try{return sessionStorage.getItem(k)}catch(e){return null}}
  function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function first(n){n=String(n||"").trim().split(/\s+/)[0]||"";return n?n.charAt(0).toUpperCase()+n.slice(1).toLowerCase():""}
  function who(){var n="";try{n=(window.ClassGate&&ClassGate.who&&ClassGate.who())||(window.ClassGate&&ClassGate.name&&ClassGate.name())||ss("echols-classgate-name")||""}catch(e){}return first(n)}
  function teacher(){var u=+(ls("echols-classgate-tmode-until")||0);
    return u>Date.now()||ss("echols-classgate-tmode")==="1"||ss("ec-assign-ok2")==="1"||ss("ec-tlink")==="1"||
      /[?&](teacher|visitor)\b/.test(location.search)||/^#(host|teacher)$/.test(location.hash)||ss("ec-visitor")==="1"||ss("ec-guest")==="1"}
  function skip(){var n=who();return !n||/^(guest|demo|teacher)$/i.test(n)||teacher()||window.ECDemoRunning||/\/control\//.test(location.pathname)||/\/teacher(\.html?|\/|$)/i.test(location.pathname)}
  function appId(){var p=decodeURIComponent(location.pathname).split("/").filter(Boolean)[0]||"home";p=p.replace(/\.html?$/i,"").toLowerCase().replace(/[^a-z0-9]+/g,"-");
    var b=/[?&]book=([\w-]+)/.exec(location.search);return p==="novel-study"&&b?"novel-study:"+b[1].toLowerCase():p}
  function appName(){var id=appId(),list=window.EC_STUDENT_APPS||[];for(var i=0;i<list.length;i++)if(list[i].id===id)return list[i].t;
    var f=document.querySelector('script[src*="/shared/frame.js"]');return (window.EC_APP_NAME||(f&&f.getAttribute("data-app"))||document.title||id).replace(/\s+/g," ").trim().slice(0,60)}
  function vis(e){if(!e||!e.getClientRects().length)return false;var s=getComputedStyle(e);return s.visibility!=="hidden"&&s.display!=="none"}
  function clean(t){return String(t||"").replace(/\s+/g," ").trim().slice(0,70)}
  /* the part of the app the student is on: a selected tab, else the first heading on screen */
  function where(){try{
    var tabs=[].filter.call(document.querySelectorAll('[role="tab"][aria-selected="true"],[aria-current="page"],[aria-current="step"],.tab.active,.tab.on'),vis).map(function(e){return clean(e.textContent)}).filter(Boolean);
    var h=[].filter.call(document.querySelectorAll("main h1,main h2,main h3,h1,h2,h3,legend"),function(e){
      if(!vis(e)||e.closest("header,nav,#cg-overlay,.ec-bar,.ec-top,[aria-hidden='true']"))return false;var r=e.getBoundingClientRect();return r.bottom>0&&r.top<innerHeight}).map(function(e){return clean(e.textContent)}).filter(Boolean);
    var out=[];if(tabs[0])out.push(tabs[0]);if(h[0]&&h[0]!==tabs[0])out.push(h[0]);
    var q=document.querySelector(".qnum,.qcount,.progress-text,[data-progress]");if(q&&vis(q))out.push(clean(q.getAttribute("data-progress")||q.textContent).slice(0,30));
    return out.join(" · ").slice(0,110)}catch(e){return ""}}
  function state(){return {t:"status",name:who(),app:appId(),appName:appName(),where:where(),path:location.pathname+location.search,
    hidden:document.visibilityState==="hidden",idle:Math.round((Date.now()-lastInput)/1000),since:started,at:Date.now(),
    dev:ls("ec-watch-device")||""}}
  function send(m){if(skip())return;if(conn&&conn.open){try{conn.send(m)}catch(e){}}else if(m.t!=="status"){queue.push(m);if(queue.length>10)queue.shift()}}
  function loadPeer(cb){if(window.Peer)return cb();var s=document.querySelector('script[src*="/shared/peerjs.min.js"]');
    if(!s){s=document.createElement("script");s.src="/shared/peerjs.min.js";document.head.appendChild(s)}
    s.addEventListener("load",function(){cb()});setTimeout(function(){if(window.Peer)cb()},1500)}
  function connect(){if(busy||skip()||(conn&&conn.open))return;busy=true;
    loadPeer(function(){if(!window.Peer){busy=false;return}
      try{
        if(!peer||peer.destroyed||peer.disconnected){try{peer&&peer.destroy()}catch(e){}
          peer=new Peer(Object.assign({debug:0},window.PEER_OPTS||{}));
          peer.on("error",function(){busy=false});
          peer.on("open",function(){dial()});return}
        if(!peer.open){busy=false;return}   /* still reaching the server */
        dial()}catch(e){busy=false}})}
  function dial(){try{var c=peer.connect(HUB,{reliable:true,metadata:{name:who()}});
      var done=false,giveUp=setTimeout(function(){if(!done){busy=false;try{c.close()}catch(e){}}},8000);
      c.on("open",function(){done=true;clearTimeout(giveUp);conn=c;busy=false;tries=0;c.send(state());while(queue.length)c.send(queue.shift())});
      c.on("data",function(d){if(d&&d.t==="ping")try{c.send(state())}catch(e){}});
      c.on("close",function(){if(conn===c)conn=null});c.on("error",function(){busy=false})}catch(e){busy=false}}
  ["pointerdown","keydown","wheel","touchstart","input"].forEach(function(ev){addEventListener(ev,function(){var was=Date.now()-lastInput>60000;lastInput=Date.now();if(was)send(state())},{passive:true,capture:true})});
  document.addEventListener("visibilitychange",function(){send(state())});
  addEventListener("pagehide",function(){if(conn&&conn.open)try{conn.send({t:"left",name:who(),app:appId(),at:Date.now()})}catch(e){}});
  /* quiz scores as they finish (shared/grades.js) */
  function hookGrades(){var G=window.ECGrades;if(!G||!G.report||G.__live)return;G.__live=true;var orig=G.report;
    G.report=function(o){try{o=o||{};send({t:"grade",name:who(),app:appId(),appName:o.appName||appName(),quiz:clean(o.quiz||"Quiz"),score:o.score,total:o.total,at:Date.now()})}catch(e){}return orig.apply(this,arguments)}}
  var wait=0;
  setInterval(function(){hookGrades();if(skip())return;
    var a=appId();if(a!==lastApp){lastApp=a;started=Date.now()}
    if(conn&&conn.open)send(state());
    else{wait-=EVERY;if(wait<=0){tries++;wait=Math.min(30000,5000*tries);connect()}}},EVERY);
  setTimeout(function(){hookGrades();if(!skip())connect()},1200);
  window.ECLive={state:state,connected:function(){return !!(conn&&conn.open)}};
})();
