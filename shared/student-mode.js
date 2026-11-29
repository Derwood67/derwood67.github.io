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
  function visitor(){return /[?&]visitor\b/.test(location.search)||ss("ec-visitor")==="1"||ss("ec-guest")==="1"}
  function teacher(){return ss("ec-assign-ok")==="1"||ss("echols-classgate-teacher")==="1"||ss("lw-teacher")==="1"}
  var css=document.createElement("style");css.id="ec-mode-css";
  css.textContent=
    "html.ec-mode-wait .ec-demo-btn,html.ec-mode-wait .eca-btn,html.ec-mode-wait .ec-back,html.ec-mode-wait .ec-nav,html.ec-mode-wait .ec-pick,"+
    "html.ec-student .ec-demo-btn,html.ec-student .eca-btn,html.ec-student #eca-ui,html.ec-student .ec-back,html.ec-student .ec-nav,html.ec-student .ec-pick{display:none!important}"+
    "html.ec-student .ec-me{pointer-events:none;cursor:default}";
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
  function apply(){
    var on=!!(isApp&&!teacher()&&!visitor()&&!window.ECDemoRunning);
    if(on!==decided){decided=on;root.classList.toggle("ec-student",on);
      var m=document.querySelector(".ec-me");
      if(m&&on){m.removeAttribute("href");m.setAttribute("tabindex","-1")}else if(m&&!m.getAttribute("href")){m.setAttribute("href","/portfolio/");m.removeAttribute("tabindex")}}
    root.classList.remove("ec-mode-wait");
    var w=waiting;waiting=[];w.forEach(function(f){try{f(decided)}catch(e){}})}
  function decide(list){isApp=!teacherPath()&&matchApp(list||[]);apply()}
  if(window.EC_STUDENT_APPS)decide(window.EC_STUDENT_APPS);
  else{var sc=document.createElement("script");sc.src="/shared/student-apps.js";
    sc.onload=function(){decide(window.EC_STUDENT_APPS)};sc.onerror=function(){decide([])};
    (document.head||root).appendChild(sc);
    setTimeout(function(){if(isApp===null)decide(window.EC_STUDENT_APPS||[])},3000)}
  /* the teacher typed the code in this tab: show the teacher things again */
  setInterval(function(){if(isApp!==null&&decided&&teacher())apply()},1000);
  /* the bar is drawn a moment later: keep the name from being a link on student pages */
  if(window.MutationObserver)new MutationObserver(function(){if(decided){var m=document.querySelector(".ec-me[href]");if(m){m.removeAttribute("href");m.setAttribute("tabindex","-1")}}})
    .observe(root,{childList:true,subtree:true});
  window.ECMode={student:function(){return decided},studentApp:function(){return isApp},
    ready:function(f){if(decided!==null)f(decided);else waiting.push(f)},
    /* the demo shows the student view first, then the teacher view */
    show:function(as){root.classList.toggle("ec-student",as==="student")},refresh:apply};
})();
