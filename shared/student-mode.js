/* Darren Echols · Classroom Apps — student pages vs. teacher pages.
   On a STUDENT page (a student app or My Apps, opened by a student) the top bar shows only the app name:
     no ▶ Demo, no 🔊 Aa Reading tools button, no "All Projects", no Back / Next, no Standards switch.
   Those stay on teacher pages: Control Center, teacher dashboards (…/teacher.html), teacher-run apps
   (Brain Blast, Fluency Sprints, Word Wise Bingo), the Novel Study Builder, and every teacher tool.
   A teacher on a student page sees everything again after typing the teacher code (class gate
   "Teacher preview", an app's teacher dashboard, or Control Center in the same tab).
   Portfolio visitors (?visitor links) keep the demo so the apps can be shown off.
   Reading tools a teacher assigns (Control Center → Reading tool box) still switch on for the student;
   only the button to change them is hidden.

   window.ECMode.student()  true on a student page (null until decided)
   window.ECMode.ready(fn)  fn(isStudent) once decided
   window.ECMode.studentApp()  true if this page is a student app at all (even when a teacher is viewing) */
(function(){
  if(window.ECMode)return;
  var root=document.documentElement, decided=null, isApp=null, waiting=[];
  function ss(k){try{return sessionStorage.getItem(k)}catch(e){return null}}
  function ls(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function visitor(){return /[?&]visitor\b/.test(location.search)||ss("ec-visitor")==="1"||ss("ec-guest")==="1"}
  /* Teacher link: add ?teacher to any app link (live games also take #host) to see its teacher options.
     The teacher code is still needed for every dashboard and answer key. */
  function teacherLink(){return /[?&]teacher\b/.test(location.search)||/^#(host|teacher)$/.test(location.hash)||ss("ec-tlink")==="1"}
  /* teacher mode (the teacher code typed in a sign-in box) lasts 1 hour on this computer; "sign out everywhere" ends it */
  function teachMode(){var u=+(ls("echols-classgate-tmode-until")||0),r=+(ls("echols-classgate-treset")||0);return u>Date.now()&&!(r&&u-36e5<r)}
  function teacher(){return ss("ec-assign-ok2")==="1"||ss("echols-classgate-tmode")==="1"||ss("lw-teacher")==="1"||teachMode()||teacherLink()}
  var css=document.createElement("style");css.id="ec-mode-css";
  css.textContent=
    "html.ec-mode-wait .ec-demo-btn,html.ec-mode-wait .eca-btn,html.ec-mode-wait .ec-back,html.ec-mode-wait .ec-nav,html.ec-mode-wait .ec-pick,"+
    "html.ec-student .ec-demo-btn,html.ec-student .eca-btn,html.ec-student #eca-ui,html.ec-student .ec-back,html.ec-student .ec-nav,html.ec-student .ec-pick{display:none!important}"+
    "html.ec-student .ec-me{pointer-events:none;cursor:default}"+
    "html.ec-noteach .ec-tch-hide{display:none!important}"+
    /* the class gate's teacher boxes stay hidden while the page decides, so they never flash */
    "html.ec-mode-wait details:has(#cg-tp),html.ec-mode-wait details:has(#cg-sw),html.ec-mode-wait details:has(#cg-unlock),"+
    "html.ec-noteach details:has(#cg-tp),html.ec-noteach details:has(#cg-sw),html.ec-noteach details:has(#cg-unlock){display:none!important}";
  (document.head||root).appendChild(css);
  root.classList.add("ec-mode-wait");

  function path(){return decodeURI(location.pathname).replace(/index\.html?$/,"")}
  function teacherPath(){var p=path();
    if(/\/teacher(\.html?|\/|$)/i.test(p)||/\/teacher-watch\b/i.test(p))return true;
    if(/^\/novel-study\/?$/.test(p)&&!/[?&]book=/.test(location.search))return true; /* the Builder is for teachers */
    return false}
  function matchApp(list){
    if(/^\/my-apps\/?/.test(path()))return true;
    var p=path(),q=location.search;
    return list.some(function(x){if(x.lead)return false;var u=String(x.u||""),up=decodeURI(u.split("?")[0]),uq=u.indexOf("?")>-1?u.slice(u.indexOf("?")+1):"";
      if(!up||p.indexOf(up)!==0)return false;if(uq&&q.indexOf(uq)<0)return false;return true})}
  /* ---- No teacher options on student pages ----
     Students never see a Teacher button, Teacher preview / unlock / switch-the-name box, "host a game" link,
     Teacher Caller tab or teacher-code form. They come back with the teacher link (?teacher), in teacher
     mode, in the demo and for portfolio visitors. Pages with the class gate count too (not teacher-run apps). */
  var isLead=false, noTeach=false;
  var TWORD=/teacher|host a game/i, KEEP=/teacher['’]s list|(my|your|the) teacher\b(?! (dashboard|view|tools|screen|results|code|caller|mode))|tell mr|turn (it )?in/i;
  function txt(el){return String(el.getAttribute("aria-label")||(el.tagName==="INPUT"?el.value:el.textContent)||"").replace(/\s+/g," ").trim()}
  function mark(el){if(!el||el.classList.contains("ec-tch-hide")||el.hasAttribute("data-ec-keep"))return;el.classList.add("ec-tch-hide");
    /* a hidden tab that was selected: switch to the first tab students can use */
    if(el.getAttribute("role")==="tab"&&el.getAttribute("aria-selected")==="true"&&el.parentNode){
      var alt=[].filter.call(el.parentNode.querySelectorAll('[role="tab"]'),function(b){return !b.classList.contains("ec-tch-hide")&&!TWORD.test(txt(b))})[0];
      if(alt)setTimeout(function(){try{alt.click()}catch(e){}},0)}}
  function scan(){if(!noTeach||!document.body)return;
    document.querySelectorAll('button,a,summary,[role="tab"],[role="button"],input[type="button"],input[type="submit"]').forEach(function(el){
      if(el.classList.contains("ec-tch-hide"))return;var t=txt(el);if(!t||t.length>90||!TWORD.test(t)||KEEP.test(t))return;
      if(el.tagName==="SUMMARY"&&el.parentNode&&el.parentNode.tagName==="DETAILS"){mark(el.parentNode);return}
      var f=el.closest("form");if(f&&f.querySelector('input[type="password"]')){mark(f);return}
      mark(el)});
    /* teacher-code boxes and the "Mr. Echols: type your teacher code here" hint */
    document.querySelectorAll('form').forEach(function(f){if(f.classList.contains("ec-tch-hide")||!f.querySelector('input[type="password"]'))return;
      if(/teacher/i.test(f.textContent||""))mark(f)});
    document.querySelectorAll('.cg-small,.note,.hint').forEach(function(el){if(/teacher code/i.test(el.textContent||"")&&(el.textContent||"").length<120)mark(el)})}
  /* the teacher code typed in an app's own teacher box (when opened with the teacher link) keeps teacher options in this tab */
  function hookCode(){var G=window.ClassGate;if(!G||!G.checkCode||G.__ecHooked)return;var orig=G.checkCode;G.__ecHooked=true;
    G.checkCode=function(c){return orig.apply(this,arguments).then(function(r){if(r==="ok"){try{sessionStorage.setItem("ec-tlink","1")}catch(e){}}return r})}}
  function applyTeach(){hookCode();
    var gated=!!window.ClassGate||!!document.getElementById("cg-overlay");
    var on=!!((isApp||(gated&&!isLead&&!teacherPath()))&&!teacher()&&!visitor()&&!window.ECDemoRunning);
    if(on!==noTeach){noTeach=on;root.classList.toggle("ec-noteach",on)}
    scan()}
  function apply(){
    applyTeach();
    var on=!!(isApp&&!teacher()&&!visitor()&&!window.ECDemoRunning);
    if(on!==decided){decided=on;root.classList.toggle("ec-student",on);
      var m=document.querySelector(".ec-me");
      if(m&&on){m.removeAttribute("href");m.setAttribute("tabindex","-1")}else if(m&&!m.getAttribute("href")){m.setAttribute("href","/portfolio/");m.removeAttribute("tabindex")}}
    root.classList.remove("ec-mode-wait");
    var w=waiting;waiting=[];w.forEach(function(f){try{f(decided)}catch(e){}})}
  function decide(list){isApp=!teacherPath()&&matchApp(list||[]);
    var p=path();isLead=(list||[]).some(function(x){if(!x.lead)return false;var up=decodeURI(String(x.u||"").split("?")[0]);return !!up&&p.indexOf(up)===0});
    apply()}
  if(window.EC_STUDENT_APPS)decide(window.EC_STUDENT_APPS);
  else{var sc=document.createElement("script");sc.src="/shared/student-apps.js";
    sc.onload=function(){decide(window.EC_STUDENT_APPS)};sc.onerror=function(){decide([])};
    (document.head||root).appendChild(sc);
    setTimeout(function(){if(isApp===null)decide(window.EC_STUDENT_APPS||[])},3000)}
  /* the teacher typed the code in this tab: show the teacher things again */
  setInterval(function(){if(isApp!==null){if(decided&&teacher())apply();else applyTeach()}},1000);
  /* the bar is drawn a moment later: keep the name from being a link on student pages */
  var scanSoon=0;
  if(window.MutationObserver)new MutationObserver(function(){if(noTeach&&!scanSoon)scanSoon=setTimeout(function(){scanSoon=0;scan()},30);if(decided){var m=document.querySelector(".ec-me[href]");if(m){m.removeAttribute("href");m.setAttribute("tabindex","-1")}}})
    .observe(root,{childList:true,subtree:true});
  window.ECMode={student:function(){return decided},studentApp:function(){return isApp},
    ready:function(f){if(decided!==null)f(decided);else waiting.push(f)},
    /* the demo shows the student view first, then the teacher view */
    show:function(as){root.classList.toggle("ec-student",as==="student")},refresh:apply};
})();
