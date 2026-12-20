/* Darren Echols · Classroom Apps — shared frame for every app on this site.
   Adds: the top bar, the favicon, the restyled sign-in card, and a "Try it as a guest" button
   so portfolio visitors can get in without a class name.

   Use in an app's <head>, after the app's own <style>:
     <link rel="stylesheet" href="/shared/brand.css">
     <script src="/shared/frame.js"
       data-app="The Egypt Game"            app name in the bar and on the sign-in card
       data-subject="ela"                   ela | flu | math | sci | rev | tool  (same colors as the portfolio)
       data-tags="Grade 5|RL.5.5|RL.5.6"    short tags, split with |
       data-guest="#nm"></script>           optional: the app's own first-name box, for apps with their own sign-in
   Portfolio links open apps as  /egypt-game/?visitor  so the guest button shows for visitors only.
*/
(function(){
  var me=document.currentScript;
  /* student pages hide Demo, Reading tools, All Projects, Back/Next and Standards (shared/student-mode.js) */
  if(!window.ECMode&&!document.querySelector('script[src*="/shared/student-mode.js"]')){document.documentElement.classList.add("ec-mode-wait");
    var hw=document.createElement("style");hw.textContent="html.ec-mode-wait .ec-demo-btn,html.ec-mode-wait .eca-btn,html.ec-mode-wait .ec-back,html.ec-mode-wait .ec-nav,html.ec-mode-wait .ec-pick{display:none!important}";(document.head||document.documentElement).appendChild(hw);
    var sm=document.createElement("script");sm.src="/shared/student-mode.js";(document.head||document.documentElement).appendChild(sm)}
  /* grades go to Control Center (shared/grades.js); every student app gets a required quiz (shared/required-quiz.js) and a Feedback tab (shared/feedback.js) */
  /* corner-nav.js: small ⌂ Menu (top-left) and ‹ Previous / Next › page buttons (bottom corners) */
  /* live-watch.js: what each student is doing shows on Mr. Echols' Live Class screen (/control/live/) */
  ["grades.js","required-quiz.js","feedback.js","live-watch.js","corner-nav.js"].forEach(function(f){if(document.querySelector('script[src*="/shared/'+f+'"]'))return;var g=document.createElement("script");g.src="/shared/"+f;(document.head||document.documentElement).appendChild(g)});
  function a(k,d){return (me&&me.getAttribute(k))||d||""}
  var APP=window.EC_APP_NAME||a("data-app",document.title), SUBJECT=a("data-subject","tool"),
      TAGS=a("data-tags").split("|").map(function(s){return s.trim()}).filter(Boolean),
      GUEST_INPUT=a("data-guest"), HOME=a("data-home","/portfolio/");
  var SUBJECT_NAME={ela:"Reading & Writing",flu:"Fluency & Phonics",math:"Math",sci:"Science & Social Studies",rev:"Review & Test Prep",tool:"Teacher Tools"}[SUBJECT]||"";
  var GUEST_KEY="ec-guest";
  /* Standards switch: Common Core, a state, or a district. Saved for the whole site on this browser. */
  var STD_ON=a("data-standards")!=="off", JKEY="ec-standards";
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);localStorage.setItem(k,v)}catch(e){return null}}
  var STD=window.ECStandards, PICK=(STD_ON&&STD&&ls(JKEY))||"nc";
  /* data-std-grades="6-12": the app teaches grades 6–12, where Texas TEKS and ELPS are loaded */
  var UPPER=a("data-std-grades")==="6-12";
  function own(j){return j.loaded!==false||(UPPER&&!!j.ela612)}
  function place(key){var p=String(key||"nc").split("/"),j=STD&&STD.JURIS[p[0]];if(!j)return {state:"nc",j:STD?STD.JURIS.nc:null};
    var d=p[1]&&j.districts&&j.districts[p[1]];return {state:p[0],j:j,d:d}}
  function options(sel){var o="";(STD.order?STD.order():Object.keys(STD.JURIS)).forEach(function(k){var j=STD.JURIS[k];
      o+='<option value="'+k+'"'+(sel===k?" selected":"")+'>'+esc(j.kind==="national"?j.label:j.label+(k==="nc"?" (NCDPI)":"")+(own(j)?"":" (national sets)"))+'</option>';
      if(j.districts)Object.keys(j.districts).forEach(function(dk){var v=k+"/"+dk;o+='<option value="'+v+'"'+(sel===v?" selected":"")+'>   '+esc(j.districts[dk].label)+'</option>'})});
    return o}
  window.ECPlace=function(){return place(PICK)};
  /* The guest button only appears for visitors who came from the portfolio (its links add ?visitor).
     Students opening an app from Google Classroom never see it, so they still sign in with their name. */
  var VISITOR=/[?&]visitor\b/.test(location.search)||!!ss("ec-visitor");
  document.documentElement.setAttribute("data-ec-subject",SUBJECT);

  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){return null}}
  if(VISITOR)ss("ec-visitor","1");

  /* install as an app: manifest (name + icon), iPhone home-screen icon and title */
  (function(){var hd=document.head;function add(tag,at){var e=document.createElement(tag);for(var k in at)e.setAttribute(k,at[k]);hd.appendChild(e)}
    if(!document.querySelector('link[rel="manifest"]'))add("link",{rel:"manifest",href:a("data-manifest","manifest.webmanifest")});
    if(!document.querySelector('link[rel="apple-touch-icon"]'))add("link",{rel:"apple-touch-icon",href:"/shared/apple-touch-icon.png"});
    add("meta",{name:"apple-mobile-web-app-title",content:APP.length>18?APP.split(/[:—·]/)[0].trim():APP});
    add("meta",{name:"mobile-web-app-capable",content:"yes"});add("meta",{name:"apple-mobile-web-app-capable",content:"yes"});
    if(!document.querySelector('meta[name="theme-color"]'))add("meta",{name:"theme-color",content:"#14213a"});})();
  /* favicon */
  if(!document.querySelector('link[rel~="icon"]')){var l=document.createElement("link");l.rel="icon";l.type="image/svg+xml";l.href="/shared/favicon.svg";document.head.appendChild(l)}

  function bar(){
    if(document.querySelector(".ec-bar"))return;
    var h=document.createElement("div");h.className="ec-bar";h.setAttribute("role","banner");
    h.innerHTML='<div class="ec-bar-in">'+
      '<a class="ec-me" href="'+esc(HOME)+'" aria-label="Darren Echols, all projects"><img class="ec-mono" src="/shared/favicon.svg" alt=""><span class="ec-name">Darren Echols</span><span class="ec-sub">Classroom Apps</span></a>'+
      '<div class="ec-app"><span class="ec-dot" aria-hidden="true"></span><span class="ec-title">'+esc(APP)+'</span>'+
        TAGS.map(function(t){return '<span class="ec-tag">'+esc(t)+'</span>'}).join("")+'</div>'+
      (STD_ON&&STD?'<label class="ec-pick"><span class="ec-pick-l">Standards</span><select aria-label="Standards to show">'+options(PICK)+'</select></label>':'')+
      '<a class="ec-back" href="'+esc(HOME)+'" aria-label="All projects">←<span class="ec-long"> All</span><span class="ec-word"> Projects</span></a></div>';
    document.body.insertBefore(h,document.body.firstChild);
    var sel=h.querySelector(".ec-pick select");if(sel)sel.onchange=function(){ls(JKEY,sel.value);location.reload()};
    stdNote();
    ribbon();
    appNav(h);
  }
  /* Back / Next: step to the previous or next app. Student apps step only through student apps;
     teacher tools step through every app on the site. Order = the portfolio's order. */
  function loadList(src,name,cb){if(window[name])return cb(window[name]);var sc=document.createElement("script");sc.src=src;
    sc.onload=function(){cb(window[name]||[])};sc.onerror=function(){cb([])};document.head.appendChild(sc)}
  function here(list){var path=decodeURI(location.pathname).replace(/index\.html$/,""),q=location.search,best=null,len=-1;
    list.forEach(function(x,i){var u=String(x.u||""),uq=u.indexOf("?")>-1?u.slice(u.indexOf("?")):"",up=decodeURI(u.split("?")[0]);
      if(!up||path.indexOf(up)!==0)return;if(uq&&q.indexOf(uq.slice(1))<0)return;
      var l=up.length+(uq?1000:0);if(l>len){len=l;best=i}});return best}
  function appNav(h){
    loadList("/shared/student-apps.js","EC_STUDENT_APPS",function(stu){
      stu=stu.filter(function(x){return !x.lead});
      var i=here(stu);
      if(i!==null)return draw(h,stu,i);
      loadList("/control/apps.js","EC_APPS",function(all){all=all.filter(function(x){return x.where==="site"&&x.u});var j=here(all);if(j!==null)draw(h,all,j)})})}
  function draw(h,list,i){if(list.length<2||h.querySelector(".ec-nav"))return;
    var prev=list[(i-1+list.length)%list.length],next=list[(i+1)%list.length],
        go=function(x){return esc(x.u)+(VISITOR?(x.u.indexOf("?")>-1?"&":"?")+"visitor":"")};
    var n=document.createElement("nav");n.className="ec-nav";n.setAttribute("aria-label","Other apps");
    n.innerHTML='<a class="ec-step" href="'+go(prev)+'" title="Back: '+esc(prev.t)+'" aria-label="Back to '+esc(prev.t)+'">‹<span class="ec-long"> Back</span></a>'+
      '<a class="ec-step" href="'+go(next)+'" title="Next: '+esc(next.t)+'" aria-label="Next: '+esc(next.t)+'"><span class="ec-long">Next </span>›</a>';
    var back=h.querySelector(".ec-back");if(back)back.after(n);else h.querySelector(".ec-bar-in").appendChild(n)}
  function ribbon(){
    var h=document.querySelector(".ec-bar");
    if(!h||!ss(GUEST_KEY)||document.querySelector(".ec-guest-note"))return;
    var n=document.createElement("div");n.className="ec-guest-note";
    n.textContent="Guest preview: explore freely. Nothing you do here reaches Mr. Echols’ class records.";h.after(n)
  }

  /* note under the bar when the page shows standards other than North Carolina's */
  function stdNote(){
    if(!STD_ON||!STD||place(PICK).state==="nc"||document.querySelector(".ec-std-note"))return;
    var p=place(PICK),j=p.j,who=p.d?p.d.label:j.label;
    var n=document.createElement("div");n.className="ec-std-note";
    if(!own(j)){n.innerHTML='<b>'+esc(j.label)+'’s own standards aren’t loaded yet.</b> <span class="ec-more">Codes in this app show the national sets instead (Common Core, NGSS, C3); ≈ means closest match. The activities were written for North Carolina.</span> <a href="/standards-explorer/">See the standards →</a>';
      document.querySelector(".ec-bar").after(n);return}
    n.innerHTML='<b>Showing '+esc(who)+' standards.</b> <span class="ec-more">'+esc(p.d&&p.d.note?p.d.note:(j.loaded===false?(j.label+" teaches its own standards"+(j.stdName?", the "+j.stdName+".":".")):(j.note||"")))+
      ' Codes in this app are switched to the matching '+esc(j.kind==="national"?"national":j.label)+' standard; ≈ means closest match. The activities were written for North Carolina.</span>'+
      (j.tests?' <span class="ec-tests">State tests: '+esc(j.tests)+'.</span>':'')+
      ' <a href="/standards-explorer/">See all '+esc(who)+' standards →</a>';
    document.querySelector(".ec-bar").after(n);
  }
  var RX=/\bNC\.(?:K|\d)\.[A-Z]{1,4}\.\d+[a-z]?(?:-[a-z])?|(?:\bNC )?\b(?:RL|RI|RF|W|SL|L)\.(?:\d{1,2}-\d{1,2}|\d{1,2})\.\d+[a-z]?\b|\bWIDA ELD Standard \d\b|\b(?:PS|LS|ESS)\.\d\.\d(?:\.\d)?\b|\b[45]\.(?:H|G|E|B|C&G)\.\d\.\d\b/g;
  function swapIn(root){
    if(!STD_ON||!STD||place(PICK).state==="nc"||!root)return;
    var st=place(PICK).state, w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(t){
      var p=t.parentNode;if(!p||/^(SCRIPT|STYLE|TEXTAREA|OPTION|TITLE)$/.test(p.nodeName)||(p.closest&&p.closest(".ec-std,.ec-std-note,.ec-noswap,[contenteditable]")))return NodeFilter.FILTER_REJECT;
      RX.lastIndex=0;return RX.test(t.nodeValue)?NodeFilter.FILTER_ACCEPT:NodeFilter.FILTER_SKIP}}), list=[];
    while(w.nextNode())list.push(w.currentNode);
    list.forEach(function(t){var txt=t.nodeValue,frag=document.createDocumentFragment(),last=0,m,did=false;RX.lastIndex=0;
      while((m=RX.exec(txt))){var r=STD.match(m[0].replace(/^NC /,""),st);if(!r)continue;did=true;
        frag.appendChild(document.createTextNode(txt.slice(last,m.index)));
        var sp=document.createElement("span");sp.className="ec-std"+(r.approx?" ec-approx":"");
        sp.textContent=(r.approx?"≈ ":"")+(r.codes.length?r.codes.join(", "):"no match");
        sp.title="NC "+m[0].replace(/^NC /,"")+" → "+r.set.name+": "+(r.codes.join(", ")||"no matching standard")+(r.approx?" (closest match)":"")+(r.note?". "+r.note:"");
        frag.appendChild(sp);last=m.index+m[0].length}
      if(!did)return;frag.appendChild(document.createTextNode(txt.slice(last)));t.parentNode.replaceChild(frag,t)});
  }

  function guestBox(onGo,inline){
    var g=document.createElement("div");g.className="ec-guest"+(inline?" ec-inline":"");
    g.innerHTML='<span><b>Visiting from the portfolio?</b> Try the app without a class name.</span><button type="button">Try it as a guest</button>';
    g.querySelector("button").onclick=function(){ss(GUEST_KEY,"1");onGo()};
    return g;
  }

  /* the shared class sign-in card */
  function dressGate(){
    var card=document.querySelector("#cg-ov .cg-card");
    if(!card||card.querySelector(".ec-gate-head"))return;
    var form=card.querySelector("#cg-form");
    var head=document.createElement("div");head.className="ec-gate-head";
    head.innerHTML='<div class="ec-eyebrow">'+esc(SUBJECT_NAME)+(TAGS.length?' · '+esc(TAGS[0]):'')+'</div>'+
      '<div class="ec-gate-title">'+esc(APP)+'</div><div class="cg-small">Mr. Echols’ Room 2 · sign in with your first name</div>';
    card.insertBefore(head,card.firstChild);
    if(form&&VISITOR)card.appendChild(guestBox(function(){var i=form.querySelector("input");i.value="Guest";form.requestSubmit?form.requestSubmit():form.onsubmit(new Event("submit"));ribbon()}));
  }

  /* apps that have their own first-name box (with or without a <form> around it) */
  var GUEST_NAME=a("data-guest-name","Guest"), GO_RX=/start|let'?s|go\b|begin|sign ?in|enter|climb|driv|research|get my|lab|read/i;
  function goButton(i,depth){var box=i;for(var k=0;k<(depth||5)&&box&&box!==document.body;k++){box=box.parentNode;if(!box||!box.querySelectorAll)break;
      var bs=box.querySelectorAll("button,input[type=submit],a.btn");for(var j=0;j<bs.length;j++){var b=bs[j];
        if(b.closest(".ec-guest")||!(b.offsetWidth||b.offsetHeight))continue;
        if(GO_RX.test(b.textContent||b.value||""))return b}}return null}
  function dressAppSignin(){
    if(!GUEST_INPUT||!VISITOR||ss(GUEST_KEY)||window.ECDemoRunning)return;
    var i=document.querySelector(GUEST_INPUT);
    if(!i||!(i.offsetWidth||i.offsetHeight)||document.querySelector(".ec-guest"))return;
    var g=guestBox(function(){
      var nm=/last/i.test(i.placeholder||"")&&GUEST_NAME==="Guest"?"Guest Visitor":GUEST_NAME;
      var set=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,"value").set;set.call(i,nm);
      i.dispatchEvent(new Event("input",{bubbles:true}));i.dispatchEvent(new Event("change",{bubbles:true}));
      if(g.parentNode)g.remove();
      if(i.form){i.form.requestSubmit?i.form.requestSubmit():i.form.submit()}
      else{var b=goButton(i,3);if(b)b.click();else{try{i.scrollIntoView({block:"center",behavior:"smooth"})}catch(e){}}}
      ribbon()},!!i.form);
    if(i.form)i.form.appendChild(g);
    else{g.classList.add("ec-strip");var h=document.querySelector(".ec-std-note")||document.querySelector(".ec-bar");if(h)h.after(g);else document.body.insertBefore(g,document.body.firstChild)}
  }

  /* the guest strip goes away once the name box is gone (signed in) */
  function stripGone(){var g=document.querySelector(".ec-guest.ec-strip");if(!g)return;var i=GUEST_INPUT&&document.querySelector(GUEST_INPUT);if(!i||!(i.offsetWidth||i.offsetHeight))g.remove()}

  /* move the gate's floating name badge into the bar */
  function dockBadge(){
    var b=document.getElementById("cg-badge"),back=document.querySelector(".ec-back");
    if(b&&back&&b.parentNode!==back.parentNode)back.parentNode.insertBefore(b,back);
  }
  function loadDemo(){if(window.ECDemo||document.querySelector('script[src*="/shared/demo.js"]'))return;var d=document.createElement("script");d.src="/shared/demo.js";document.head.appendChild(d)}
  function loadAccess(){if(window.ECAccess||document.querySelector('script[src*="/shared/access.js"]'))return;var d=document.createElement("script");d.src="/shared/access.js";document.head.appendChild(d)}
  /* fun layer for student apps: learning goal, doodles, bouncy buttons, confetti at the end of a round (shared/fun.js) */
  function loadFun(){if(window.ECFun||document.querySelector('script[src*="/shared/fun.js"]'))return;var d=document.createElement("script");d.src="/shared/fun.js";document.head.appendChild(d)}
  function start(){
    loadAccess();loadDemo();bar();loadFun();dressGate();dressAppSignin();dockBadge();swapIn(document.body);
    new MutationObserver(function(recs){dressGate();dressAppSignin();dockBadge();stripGone();
      recs.forEach(function(r){r.addedNodes.forEach(function(n){if(n.nodeType===1)swapIn(n);else if(n.nodeType===3&&n.parentNode)swapIn(n.parentNode)})})
    }).observe(document.body,{childList:true,subtree:true,characterData:false});
  }
  if(document.body)start();else document.addEventListener("DOMContentLoaded",start);
})();
