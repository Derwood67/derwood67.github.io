/* Darren Echols · Classroom Apps — narrated demo for every app.
   Adds a "▶ Demo" button (in the top bar, or floating on pages without it). The demo:
     - saves everything this site keeps in the browser, starts the app fresh, and plays a short
       tour with a voice and captions, a moving pointer and a spotlight on each part;
     - blocks clicks and typing while it runs, so it can't be used to get into an app;
     - puts all saved work back exactly as it was when it ends (or the next time any app opens,
       if the tab was closed mid-demo).
   Each app's tour lives in /shared/demos/<folder>.js and calls ECDemo.define([...steps]).
   Step fields:
     say   what the guide says (also shown as the caption)
     at    where to point: a CSS selector, {text:"Start"} (a button with that text), or a list to try in order
     do    "click" | "type" | "select" | "submit" | "press"   (nothing = just point)
     value text to type, option to pick, or key to press
     need  true = skip this whole step (voice too) if "at" isn't on the screen
     wait  ms to pause after the step (default 600)
     run   function(h) for anything special; may return a promise
   Timing: each part moves on about a second after its voice and actions finish (short parts stay
   on screen at least 5 seconds), so the screen always matches what the guide is saying. "Next" skips ahead; Pause stops the clock.
*/
(function(){
  if(window.ECDemo)return;
  var ME=document.currentScript;
  var SLUG=(ME&&ME.getAttribute("data-demo"))||decodeURIComponent(location.pathname).replace(/index\.html?$/,"").replace(/\.html?$/,"").toLowerCase().replace(/\s+/g,"-").split("/").filter(Boolean).join("-")||"home";
  var HAS=["tomb-of-world-treasures","behavior-log","brain-blast","check-in-challenge","control","eog-road-trip","fluency-sprints","fraction-bingo","fraction-hacktion",
    "fraction-summit","frog-hop-fractions","landform-word-match","lemonade-war","love-amalia","minute-math-sprint","minute-reading-sprint",
    "note-taking-lab","novel-study","paragraph-quest","phonics-sprint","phonics-voice","research-lab","science-lab","science-lab-echols","spelling",
    "standards","standards-explorer","story-trail","text-analyzer","water-cycle-games","word-parts","honeycomb-hustle","crack-the-code","smart-grading-demo","reading-level-check","skill-elevator",
    "place-value-power","reading-power-up","weather-watchers","fraction-review","operations-review","math-test-prep-4","math-test-prep-5","fluency-studio","comprehension-studio","english-learner-studio","science-showdown","classmates","paper-dragon","brain-break"];
  var RUN="ec-demo-run", SNAP="ec-demo-snap", KEEP=/^(ec-standards$|ec-access$|ec-demo-)/;
  var LS=window.localStorage, SS=window.sessionStorage;
  var rawSet=Storage.prototype.setItem, rawRemove=Storage.prototype.removeItem, rawGet=Storage.prototype.getItem;
  function lget(k){try{return rawGet.call(LS,k)}catch(e){return null}}
  function lset(k,v){try{v==null?rawRemove.call(LS,k):rawSet.call(LS,k,v)}catch(e){}}
  function dump(st){var o={};try{for(var i=0;i<st.length;i++){var k=st.key(i);o[k]=rawGet.call(st,k)}}catch(e){}return o}
  var otherTab={};
  window.addEventListener("storage",function(e){if(e.key&&e.storageArea===LS)otherTab[e.key]=1});

  /* ---------- save / restore the class's real work ---------- */
  function restore(reload){
    var snap=null;try{snap=JSON.parse(lget(SNAP))}catch(e){}
    if(snap){
      [[LS,snap.ls||{},true],[SS,snap.ss||{},false]].forEach(function(x){var st=x[0],o=x[1],now=dump(st);
        Object.keys(now).forEach(function(k){if(!(k in o)&&!(x[2]&&otherTab[k])&&k!==SNAP&&k!==RUN)try{rawRemove.call(st,k)}catch(e){}});
        Object.keys(o).forEach(function(k){if(!(x[2]&&otherTab[k]))try{rawSet.call(st,k,o[k])}catch(e){}})});
    }
    lset(SNAP,null);lset(RUN,null);
    if(reload){
      /* the page is going away: don't let the app save demo work on its way out */
      try{Storage.prototype.setItem=function(){};Storage.prototype.removeItem=function(){};Storage.prototype.clear=function(){}}catch(e){}
      var u=location.pathname+location.search.replace(/([?&])ecdemo=1&?/,"$1").replace(/[?&]$/,"")+location.hash;
      /* same address (common when it ends in a #section): replace() would only jump within the page, so reload instead */
      if(u===location.pathname+location.search+location.hash)location.reload();else location.replace(u);
    }
  }
  function begin(){
    if(lget(SNAP))restore(false);
    var snap={ls:dump(LS),ss:dump(SS),at:Date.now()};
    lset(SNAP,JSON.stringify(snap));
    Object.keys(snap.ls).forEach(function(k){if(!KEEP.test(k))try{rawRemove.call(LS,k)}catch(e){}});
    Object.keys(snap.ss).forEach(function(k){if(k!=="ec-visitor")try{rawRemove.call(SS,k)}catch(e){}});
    lset(RUN,JSON.stringify({slug:SLUG,t:Date.now()}));
    try{Storage.prototype.setItem=function(){};Storage.prototype.removeItem=function(){}}catch(e){}
    location.reload();
  }

  /* ---------- voice ---------- */
  var synth=window.speechSynthesis, voice=null, muted=lget("ec-demo-muted")==="1";
  /* Spanish: the Español button switches captions and the guide's voice; lines live in /shared/demos/es.js */
  var LANG=lget("ec-demo-lang")==="es"?"es":"en", esVoice=null;
  var UI={en:{pause:"⏸ Pause",resume:"▶ Resume",on:"🔊 Voice on",off:"🔇 Voice off",next:"⏭ Next",end:"✕ End",part:"Part",of:"of",student:"Student view",teacher:"Teacher view",lang:"🌐 Español",tap:"🔊 Tap to hear the voice",back:"Putting everything back…"},
          es:{pause:"⏸ Pausa",resume:"▶ Seguir",on:"🔊 Voz sí",off:"🔇 Voz no",next:"⏭ Siguiente",end:"✕ Salir",part:"Parte",of:"de",student:"Vista del estudiante",teacher:"Vista del maestro",lang:"🌐 English",tap:"🔊 Toca para oír la voz",back:"Dejando todo como estaba…"}};
  function L(k){return UI[LANG][k]}
  /* the guide is a recorded male voice (/shared/demo-voice.js); the computer's voice is only the backup */
  var voiceJS=null;
  function loadVoice(){return voiceJS||(voiceJS=new Promise(function(r){if(window.ECVoice)return r();var sc=document.createElement("script");sc.src="/shared/demo-voice.js";sc.onload=r;sc.onerror=r;document.head.appendChild(sc);setTimeout(r,4000)})
    .then(function(){pickVoice();return window.ECVoice&&ECVoice.ready()}))}
  function tr(t){return LANG==="es"&&window.ECDemoES&&window.ECDemoES[t]||t}
  function loadES(){return window.ECDemoES?Promise.resolve():new Promise(function(r){var sc=document.createElement("script");sc.src="/shared/demos/es.js";sc.onload=r;sc.onerror=r;document.head.appendChild(sc);setTimeout(r,3000)})}
  function pickEs(vs){var want=["Google español de Estados Unidos","Paulina","Mónica","Monica","Microsoft Sabina","Microsoft Dalia","Microsoft Paloma","Google español"];
    for(var i=0;i<want.length;i++)for(var j=0;j<vs.length;j++)if(vs[j].name.indexOf(want[i])===0){esVoice=vs[j];return}
    for(j=0;j<vs.length;j++)if(/^es[-_](US|MX)/i.test(vs[j].lang)){esVoice=vs[j];return}
    for(j=0;j<vs.length;j++)if(/^es/i.test(vs[j].lang)){esVoice=vs[j];return}}
  function pickVoice(){if(!synth)return;var vs=synth.getVoices()||[];if(!vs.length)return;pickEs(vs);
    var mv=window.ECVoice&&ECVoice.male(vs);if(mv){voice=mv;return}
    var want=["Google US English","Samantha","Microsoft Aria Online (Natural) - English (United States)","Microsoft Jenny Online (Natural) - English (United States)","Microsoft Aria","Microsoft Jenny","Microsoft Zira","Karen","Google UK English Female","Moira","Tessa"];
    for(var i=0;i<want.length;i++)for(var j=0;j<vs.length;j++)if(vs[j].name.indexOf(want[i])===0){voice=vs[j];return}
    for(j=0;j<vs.length;j++)if(/^en[-_]US/i.test(vs[j].lang)){voice=vs[j];return}
    for(j=0;j<vs.length;j++)if(/^en/i.test(vs[j].lang)){voice=vs[j];return}}
  if(synth){pickVoice();try{synth.addEventListener("voiceschanged",pickVoice)}catch(e){synth.onvoiceschanged=pickVoice}}
  function words(t){return (String(t).match(/\S+/g)||[]).length}
  function sleep(ms){return new Promise(function(r){setTimeout(r,ms)})}
  var speakId=0;
  function speak(text){
    var id=++speakId;
    var ms=window.ECDemoFast?150:Math.max(1400,words(text)*360+600);
    if(!muted&&!window.ECDemoFast&&window.ECVoice){
      var es=LANG==="es"&&tr(text)!==text,line=es?tr(text):text,lg=es?"es":"en";
      if(ECVoice.has(line,lg))return ECVoice.say(line,lg,{onstart:function(){heard=true;tapVoice(false)}},function(){return id===speakId}).then(function(r){
        if(r==="blocked"&&id===speakId){tapVoice(true);return sleep(ms)}
        if(r==="failed"&&id===speakId)return deviceSpeak(text,id,ms)})}
    return deviceSpeak(text,id,ms)}
  function deviceSpeak(text,id,ms){
    /* Spanish lines need a Spanish voice; a computer without one reads the English line (captions stay Spanish) */
    var v=voice;if(LANG==="es"&&esVoice){v=esVoice;text=tr(text)}
    if(muted||!synth||!v||window.ECDemoFast)return sleep(ms);
    var parts=String(text).match(/[^.!?]+[.!?]*\s*/g)||[text];
    return parts.reduce(function(p,part){return p.then(function(){
      if(id!==speakId||!part.trim())return;
      return new Promise(function(res){var u=new SpeechSynthesisUtterance(part.trim()),done=false;
        function fin(){if(!done){done=true;res()}}
        u.voice=v;u.lang=v.lang;u.rate=0.98;u.pitch=1;u.__ecdGuide=1;u.onend=fin;u.onstart=function(){heard=true;tapVoice(false)};
        u.onerror=function(e){if(e&&e.error==="not-allowed")tapVoice(true);fin()};
        setTimeout(function(){if(!heard&&id===speakId&&!muted&&!paused)tapVoice(true)},2500);
        setTimeout(fin,words(part)*700+4000);
        try{synth.speak(u)}catch(e){fin()}})})},Promise.resolve());
  }
  /* some browsers won't speak until the page is tapped (the demo reloads the page); offer a button to turn the voice on */
  var heard=false;function tapVoice(on){var t=document.getElementById("ecd-tap");if(t)t.hidden=!on}
  function hush(){speakId++;if(window.ECVoice)ECVoice.stop();try{synth&&synth.cancel()}catch(e){}}

  /* ---------- finding things on the page ---------- */
  function shown(e){if(!e||!e.getBoundingClientRect)return false;var r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;
    var s=getComputedStyle(e);return s.visibility!=="hidden"&&s.display!=="none"&&!e.closest("#ecd-ui")}
  function byText(t,within){var root=within?document.querySelector(within):document;if(!root)return null;
    var want=String(t).toLowerCase().replace(/\s+/g," ").trim(),best=null,bestLen=1e9;
    var els=root.querySelectorAll("button,a,[role=button],[data-act],label,summary,.btn,.tab,.card,.tile,.pick,.lvl,.chip,.deck,.level,li,td,option,input[type=submit],input[type=button]");
    for(var i=0;i<els.length;i++){var e=els[i];if(!shown(e)||e.closest(".ec-bar"))continue;
      var tx=(e.innerText||e.value||"").toLowerCase().replace(/\s+/g," ").trim();if(!tx)continue;
      if(tx===want)return e;if(tx.indexOf(want)>=0&&tx.length<bestLen){best=e;bestLen=tx.length}}
    return best}
  function find(spec){
    if(!spec)return null;
    if(Array.isArray(spec)){for(var i=0;i<spec.length;i++){var f=find(spec[i]);if(f)return f}return null}
    if(typeof spec==="function"){try{return spec()}catch(e){return null}}
    if(spec.nodeType)return shown(spec)?spec:null;
    if(typeof spec==="object"&&spec.text!=null)return byText(spec.text,spec.within);
    var list;try{list=document.querySelectorAll(spec)}catch(e){return null}
    for(var j=0;j<list.length;j++)if(shown(list[j]))return list[j];return null}
  async function waitFor(spec,ms){var t=Date.now();while(Date.now()-t<(ms||3000)){var e=find(spec);if(e)return e;await sleep(150)}return null}

  /* ---------- acting like a user ---------- */
  var nativeVal=function(el){var proto=el.tagName==="TEXTAREA"?HTMLTextAreaElement.prototype:el.tagName==="SELECT"?HTMLSelectElement.prototype:HTMLInputElement.prototype;
    return Object.getOwnPropertyDescriptor(proto,"value").set};
  function fire(el,type){el.dispatchEvent(new Event(type,{bubbles:true}))}
  async function typeInto(el,text){el.focus&&el.focus();var set=nativeVal(el);set.call(el,"");fire(el,"input");
    for(var i=0;i<text.length;i++){set.call(el,text.slice(0,i+1));fire(el,"input");
      el.dispatchEvent(new KeyboardEvent("keyup",{key:text[i],bubbles:true}));await sleep(window.ECDemoFast?5:70)}
    fire(el,"change")}
  function selectIn(el,v){var set=nativeVal(el),o=Array.prototype.find.call(el.options,function(o){return o.value===v||o.text.indexOf(v)>=0});
    if(o)set.call(el,o.value);fire(el,"input");fire(el,"change")}
  function press(el,key){var code={Enter:13," ":32,Space:32}[key]||0;["keydown","keypress","keyup"].forEach(function(t){
    (el||document.activeElement||document.body).dispatchEvent(new KeyboardEvent(t,{key:key==="Space"?" ":key,code:key==="Space"?"Space":key,keyCode:code,which:code,bubbles:true}))})}
  function clickIt(el){
    var r=el.getBoundingClientRect(),o={bubbles:true,cancelable:true,clientX:r.left+r.width/2,clientY:r.top+r.height/2,view:window};
    try{el.dispatchEvent(new PointerEvent("pointerdown",o));el.dispatchEvent(new MouseEvent("mousedown",o));
      el.dispatchEvent(new PointerEvent("pointerup",o));el.dispatchEvent(new MouseEvent("mouseup",o))}catch(e){}
    if(el.click)el.click();else el.dispatchEvent(new MouseEvent("click",o))}

  /* ---------- the guide on screen ---------- */
  var ui,cap,count,cursor,spot,shield,pauseBtn,paused=false,stopped=false,pauseWait=null;
  /* every part of a tour lasts this long before it moves on by itself */
  var PART_MS=window.ECDemoPartMs||5000,GAP_MS=1000,partStart=0,skipPart=false,clock=null;
  function css(){var s=document.createElement("style");s.textContent=
    "#ecd-ui{position:fixed;inset:0;z-index:2147483600;pointer-events:none;font-family:Inter,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif}"+
    "#ecd-shield{position:fixed;inset:0;pointer-events:auto;cursor:not-allowed;background:transparent}"+
    "#ecd-spot{position:fixed;border-radius:12px;box-shadow:0 0 0 4px #f5b301,0 0 0 9999px rgba(10,16,30,.28);transition:all .45s ease;opacity:0}"+
    "#ecd-cursor{position:fixed;left:50%;top:50%;width:30px;height:30px;transition:left .7s cubic-bezier(.4,.1,.2,1),top .7s cubic-bezier(.4,.1,.2,1);filter:drop-shadow(0 2px 3px rgba(0,0,0,.35))}"+
    "#ecd-cursor.tap:after{content:'';position:absolute;left:-14px;top:-14px;width:30px;height:30px;border-radius:50%;border:3px solid #f5b301;animation:ecdtap .5s ease-out}"+
    "@keyframes ecdtap{from{transform:scale(.3);opacity:1}to{transform:scale(1.6);opacity:0}}"+
    "#ecd-panel{position:fixed;right:12px;bottom:12px;width:min(380px,calc(100vw - 24px));background:#14213a;color:#fff;border-radius:12px;padding:8px 11px 8px;box-shadow:0 12px 40px rgba(0,0,0,.35);pointer-events:auto;cursor:default;border:2px solid #f5b301}"+
    "#ecd-panel .h{display:flex;align-items:center;gap:6px;white-space:nowrap;font:800 10px/1 Inter,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;letter-spacing:.07em;text-transform:uppercase;color:#f5b301;margin-bottom:5px}"+
    "#ecd-panel .h .n{margin-left:auto;color:#b9c3d6;letter-spacing:0;text-transform:none;font-weight:600}"+
    "#ecd-cap{font-size:14px;line-height:1.35;min-height:0}"+
    "#ecd-panel .b{display:flex;gap:5px;margin-top:7px;flex-wrap:wrap}#ecd-panel .b button{white-space:nowrap}"+
    "#ecd-panel button{font:700 11.5px/1.2 Inter,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;border-radius:7px;padding:4px 7px;border:1.5px solid #5b6b8a;background:#1f3052;color:#fff;cursor:pointer}"+
    "#ecd-clock{color:#f5b301;font-variant-numeric:tabular-nums}"+
    "#ecd-panel #ecd-tap{flex-basis:100%;background:#f5b301;color:#14213a;border-color:#f5b301;font-size:13px;padding:6px 8px}#ecd-panel #ecd-tap[hidden]{display:none}"+
    "#ecd-panel button:hover{background:#2b4170}#ecd-panel button.end{margin-left:auto;border-color:#f5b301;color:#f5b301}"+
    ".ecd-wave{display:inline-flex;gap:2px;align-items:flex-end;height:12px}.ecd-wave i{width:3px;background:#f5b301;border-radius:2px;animation:ecdw 1s infinite ease-in-out}"+
    ".ecd-wave i:nth-child(2){animation-delay:.15s}.ecd-wave i:nth-child(3){animation-delay:.3s}@keyframes ecdw{0%,100%{height:3px}50%{height:12px}}"+
    ".ecd-quiet .ecd-wave i{animation:none;height:3px}"+
    ".ec-demo-btn{position:fixed;right:10px;bottom:10px;z-index:2147483500;display:inline-flex;align-items:center;gap:4px;font:700 11.5px/1 Inter,system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;border-radius:999px;padding:5px 9px;border:1.5px solid #f5b301;background:#14213a;color:#f5b301;cursor:pointer;white-space:nowrap;margin:0;opacity:.88;box-shadow:0 3px 10px rgba(0,0,0,.25)}"+
    "html.ec-hasdemo body{padding-bottom:max(56px,var(--ec-pb,0px))}html.ecd-on.ec-hasdemo body{padding-bottom:0}"+
    ".ec-demo-btn:hover,.ec-demo-btn:focus-visible{opacity:1;background:#f5b301;color:#14213a}html.ecd-on .ec-demo-btn{display:none!important}html.ecd-lockdemo:not(.ecd-on) .ec-demo-btn,html.ecd-lockdemo.ec-student:not(.ecd-on) .ec-demo-btn,html.ecd-lockdemo.ec-mode-wait:not(.ecd-on) .ec-demo-btn{display:inline-flex!important}"+
    ""+
    "@media(max-width:700px){#ecd-cap{font-size:13.5px}#ecd-panel{right:10px;bottom:8px}}"+
    "html.ecd-tview .ec-cheer,html.ecd-tview .ec-confetti{display:none!important}"+
    "#ecd-mode:not(:empty){background:#f5b301;color:#14213a;border-radius:999px;padding:2px 7px;letter-spacing:.03em}"+
    "#ecd-dash{position:fixed;left:50%;top:84px;transform:translateX(-50%);width:min(760px,calc(100vw - 24px));max-height:calc(100vh - 240px);overflow:auto;background:#fff;color:#14213a;border-radius:16px;box-shadow:0 12px 40px rgba(0,0,0,.3);padding:16px 18px;pointer-events:none;font-size:15px}"+
    "#ecd-dash h3{margin:0 0 2px;font-size:20px}#ecd-dash .eb{font:800 11px/1 inherit;letter-spacing:.1em;text-transform:uppercase;color:#7a5a00}"+
    "#ecd-dash .smp{display:inline-block;background:#fff4cc;border-radius:999px;padding:2px 9px;font-size:12px;font-weight:700;margin:6px 0 10px}"+
    "#ecd-dash table{border-collapse:collapse;width:100%}#ecd-dash th,#ecd-dash td{text-align:left;padding:7px 8px;border-bottom:1px solid #e3e8f0}#ecd-dash th{font-size:12px;text-transform:uppercase;letter-spacing:.05em;color:#556}"+
    "#ecd-dash .st{font-weight:800;border-radius:999px;padding:2px 9px;font-size:13px}#ecd-dash .m{background:#d9f5e3;color:#11602e}#ecd-dash .a{background:#fff1c7;color:#7a5a00}#ecd-dash .n{background:#fde2e2;color:#8a1c1c}"+
    "#ecd-dash .row{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px}#ecd-dash .fb{border:1.5px solid #c9d2df;border-radius:10px;padding:7px 12px;font-weight:700;font-size:13px;background:#f7f9fc}"+
    "#ecd-dash .tiles{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:10px;margin-top:10px}#ecd-dash .tile{border:2px solid #e3e8f0;border-radius:12px;padding:12px;font-weight:700}#ecd-dash .tile small{display:block;font-weight:500;color:#556;margin-top:4px}"+
    "@media(prefers-reduced-motion:reduce){#ecd-cursor,#ecd-spot{transition:none}}";
    document.head.appendChild(s)}
  function buildUI(){
    ui=document.createElement("div");ui.id="ecd-ui";ui.setAttribute("aria-live","polite");
    ui.innerHTML='<div id="ecd-shield" title="Demo is playing"></div><div id="ecd-spot"></div>'+
      '<svg id="ecd-cursor" viewBox="0 0 24 24"><path d="M3 2l7.5 19 2.6-7.4L21 11z" fill="#fff" stroke="#14213a" stroke-width="1.6" stroke-linejoin="round"/></svg>'+
      '<div id="ecd-panel" role="dialog" aria-label="App demo"><div class="h"><span class="ecd-wave"><i></i><i></i><i></i></span> Demo <span id="ecd-mode"></span><span class="n"><span id="ecd-n"></span> <span id="ecd-clock"></span></span></div>'+
      '<div id="ecd-cap"></div><div class="b"><button type="button" id="ecd-tap" hidden>🔊 Tap to hear the voice</button><button type="button" id="ecd-pause"></button><button type="button" id="ecd-mute"></button><button type="button" id="ecd-next" title="Go to the next part now"></button><button type="button" id="ecd-lang" lang="es"></button><button type="button" class="end" id="ecd-end" title="End the demo"></button></div></div>';
    document.body.appendChild(ui);
    cap=ui.querySelector("#ecd-cap");count=ui.querySelector("#ecd-n");cursor=ui.querySelector("#ecd-cursor");spot=ui.querySelector("#ecd-spot");shield=ui.querySelector("#ecd-shield");
    pauseBtn=ui.querySelector("#ecd-pause");var mb=ui.querySelector("#ecd-mute");
    function mlabel(){mb.textContent=muted?L("off"):L("on");ui.classList.toggle("ecd-quiet",muted)}mlabel();
    mb.onclick=function(){muted=!muted;lset("ec-demo-muted",muted?"1":null);if(muted)hush();mlabel()};
    pauseBtn.onclick=function(){paused=!paused;pauseBtn.textContent=paused?L("resume"):L("pause");if(paused)hush();else if(pauseWait){var w=pauseWait;pauseWait=null;w()}};
    ui.querySelector("#ecd-end").onclick=function(){finish(true)};
    function labels(){pauseBtn.textContent=paused?L("resume"):L("pause");mlabel();ui.querySelector("#ecd-next").textContent=L("next");ui.querySelector("#ecd-end").textContent=L("end");
      ui.querySelector("#ecd-tap").textContent=L("tap");var lb=ui.querySelector("#ecd-lang");lb.textContent=L("lang");lb.setAttribute("lang",LANG==="es"?"en":"es");
      var mo=document.getElementById("ecd-mode");if(mo&&curMode)mo.textContent=L(curMode)}
    labels();
    ui.querySelector("#ecd-lang").onclick=function(){LANG=LANG==="es"?"en":"es";lset("ec-demo-lang",LANG==="es"?"es":null);hush();
      loadES().then(function(){labels();if(lastCap)caption(lastCap[0],lastCap[1],lastCap[2]);if(lastCap&&lastCap[0]&&!muted&&!paused)speak(lastCap[0])})};
    ui.querySelector("#ecd-tap").onclick=function(){tapVoice(false);heard=false;hush();if(muted){muted=false;lset("ec-demo-muted",null);mlabel()}
      try{var u0=new SpeechSynthesisUtterance(" ");u0.volume=0;synth.speak(u0)}catch(e){}if(lastCap&&lastCap[0])speak(lastCap[0])};
    clock=ui.querySelector("#ecd-clock");
    ui.querySelector("#ecd-next").onclick=function(){skipPart=true;hush();if(paused){paused=false;pauseBtn.textContent=L("pause")}if(pauseWait){var w=pauseWait;pauseWait=null;w()}};
    /* students can't type into or click the app while the demo plays */
    ["keydown","keypress","keyup"].forEach(function(t){window.addEventListener(t,function(e){if(!e.isTrusted||!ui.isConnected)return;
      if(e.target&&e.target.closest&&e.target.closest("#ecd-panel"))return;
      if(e.key==="Escape"&&t==="keydown"){finish(true)}e.preventDefault();e.stopImmediatePropagation()},true)});
    ["mousedown","pointerdown","click","touchstart","wheel"].forEach(function(t){document.addEventListener(t,function(e){
      if(!e.isTrusted||!ui.isConnected||(e.target.closest&&e.target.closest("#ecd-panel")))return;if(t==="wheel")return;
      e.preventDefault();e.stopImmediatePropagation()},{capture:true,passive:false})});
  }
  var lastCap=null,curMode="";function caption(t,i,n){lastCap=[t,i,n];cap.textContent=tr(t);cap.setAttribute("lang",LANG);count.textContent=n?(L("part")+" "+i+" "+L("of")+" "+n):""}
  async function hold(){while(paused&&!stopped){await new Promise(function(r){pauseWait=r})}}
  /* keep the current part on screen until it has had its 15 seconds (Pause stops the clock, Next skips) */
  async function restOfPart(){
    if(!partStart||window.ECDemoFast){partStart=0;return}
    var left=Math.max(PART_MS-(Date.now()-partStart),GAP_MS),last=Date.now();
    while(left>0&&!skipPart&&!stopped){
      if(clock)clock.textContent="· "+Math.ceil(left/1000)+"s";
      await sleep(250);var now=Date.now();if(!paused)left-=now-last;last=now}
    if(clock)clock.textContent="";partStart=0}
  function cursorTo(el){if(!el)return;var r=el.getBoundingClientRect();cursor.style.left=(r.left+Math.min(r.width/2,r.width-8))+"px";cursor.style.top=(r.top+Math.min(r.height/2,r.height-6))+"px"}
  function spotOn(el){if(!el){spot.style.opacity=0;return}var r=el.getBoundingClientRect(),p=6;
    spot.style.left=(r.left-p)+"px";spot.style.top=(r.top-p)+"px";spot.style.width=(r.width+p*2)+"px";spot.style.height=(r.height+p*2)+"px";spot.style.opacity=1}
  async function focusOn(el){if(!el)return;var r=el.getBoundingClientRect();
    var q=(document.getElementById("ecd-panel")||{getBoundingClientRect:function(){return{top:innerHeight,left:innerWidth}}}).getBoundingClientRect();
    var under=r.bottom>q.top-8&&r.right>q.left-8;
    if(r.top<70||r.bottom>innerHeight-20||under){el.scrollIntoView({block:"center",behavior:window.ECDemoFast?"auto":"smooth"});await sleep(window.ECDemoFast?20:450)}
    spotOn(el);cursorTo(el);await sleep(window.ECDemoFast?20:650)}
  async function tap(el){cursor.classList.remove("tap");void cursor.offsetWidth;cursor.classList.add("tap");await sleep(window.ECDemoFast?10:180);clickIt(el)}

  var helpers={$:find,waitFor:waitFor,sleep:sleep,click:async function(spec){var e=find(spec);if(e){await focusOn(e);await tap(e)}return e},
    type:async function(spec,v){var e=find(spec);if(e){await focusOn(e);await typeInto(e,v)}return e},
    select:function(spec,v){var e=find(spec);if(e)selectIn(e,v);return e},press:press,focus:focusOn,text:byText,fire:fire};

  /* ---------- student view, then teacher view ---------- */
  var SAMPLE=[["Ava","Mastery","m"],["Ben","Almost","a"],["Carlos","Mastery","m"],["Dani","Not yet","n"],["Eli","Almost","a"]];
  function esc(t){return String(t).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function appName(){var t=document.querySelector(".ec-bar .ec-title");return (t&&t.textContent)||document.title||"This app"}
  function dashEl(){return document.getElementById("ecd-dash")}
  function showDash(html){var d=dashEl();if(!d){d=document.createElement("div");d.id="ecd-dash";ui.insertBefore(d,ui.querySelector("#ecd-panel"))}d.innerHTML=html;document.documentElement.classList.add("ecd-tview");return d}
  function hideDash(){var d=dashEl();if(d)d.remove();document.documentElement.classList.remove("ecd-tview")}
  function sampleDash(){var c=window.ECDemo.dash||{},cols=c.cols||["Progress","Last quiz","Status"],
      prog=c.progress||["Section 5 of 5","Section 3 of 5","Section 4 of 5","Section 1 of 5","Section 2 of 5"],quiz=c.quiz||["10/10","8/10","9/10","5/10","7/10"];
    return '<div class="eb">Mr. Echols’ Room 2 · Teacher dashboard</div><h3>'+esc(appName())+'</h3><span class="smp">Sample students for the demo — not real class records</span>'+
      '<table><thead><tr><th>Student</th>'+cols.map(function(x){return '<th>'+esc(x)+'</th>'}).join("")+'</tr></thead><tbody>'+
      SAMPLE.map(function(r,i){return '<tr><td><b>'+r[0]+'</b></td><td>'+esc(prog[i]||"")+'</td><td>'+esc(quiz[i]||"")+'</td><td><span class="st '+r[2]+'">'+r[1]+'</span></td></tr>'}).join("")+'</tbody></table>'+
      '<div class="row"><span class="fb" id="ecd-f-print">🖨 Print student work</span><span class="fb" id="ecd-f-lock">🔒 Lock &amp; assign</span><span class="fb" id="ecd-f-tools">🔊 Aa Reading tool box</span><span class="fb">↻ Refresh</span></div>'}
  function myAppsSample(){return '<div class="eb">What a student sees · My Apps</div><h3>Hi, Ava! Here are your apps.</h3><span class="smp">Sample student for the demo</span>'+
      '<div class="tiles"><div class="tile">Lemonade War Reading Stand<small>Assigned to you</small></div><div class="tile">Spelling Studio<small>Open</small></div><div class="tile">Fraction Summit<small>Open</small></div></div>'+
      '<p style="margin:12px 0 0">No Demo, no Reading tools button, no All Projects — just Ava’s apps. Her reading tools are already on.</p>'}
  function teacherEntry(){var c=window.ECDemo.teacherAt;if(c===false)return null; /* false = this app has no teacher button of its own */var e=c?find(c):null;if(e)return e;
    var want=["teacher dashboard","teacher panel","teacher control panel","dashboard","teacher"];
    for(var i=0;i<want.length;i++){e=byText(want[i]);if(e&&!e.closest("#cg-ov"))return e}return null}
  function inList(){var L=window.EC_STUDENT_APPS||[],p=decodeURI(location.pathname).replace(/index\.html?$/,"");
    return L.some(function(x){var up=decodeURI(String(x.u||"").split("?")[0]);return up&&p.indexOf(up)===0})}
  function studentSide(){return (window.ECMode&&ECMode.studentApp())||(inList()&&!/teacher/i.test(location.pathname))}
  function teacherPart(){return [
    {mode:"teacher",at:".ec-demo-btn, .ec-bar .eca-btn",say:"Now the teacher view. The Demo and Reading tools buttons, and the link to all projects, show up only for the teacher. Students never see them."},
    {need:true,at:teacherEntry,say:"The teacher dashboard opens here with the teacher code. Students can’t get in."},
    {run:function(){showDash(sampleDash())},at:function(){return dashEl()},say:"The dashboard shows each student’s progress, quiz scores, and whether they showed mastery. These are sample students, not real records."},
    {at:function(){return document.getElementById("ecd-f-print")},say:"Print any student’s work with corrections and suggestions."},
    {at:function(){return document.getElementById("ecd-f-lock")},say:"In Control Center, lock the app or assign it to just the students who need it."},
    {at:function(){return document.getElementById("ecd-f-tools")},say:"And in the Reading tool box, you pick each student’s tools, like read to me, captions, or the easy-read font. They switch on by themselves when that student signs in."},
    {run:function(){hideDash()}}]}
  function studentPartForTeacherApp(){return [
    {mode:"student",run:function(){showDash(myAppsSample())},at:function(){return dashEl()},say:"Here’s the student view. A student opens My Apps and sees only the apps you opened or assigned, with their reading tools already on, and none of the teacher buttons."},
    {run:function(){hideDash()}}]}

  var steps=null,loaded=null;
  window.ECDemo={define:function(s){steps=s;if(loaded)loaded()},slug:SLUG,helpers:helpers,restore:function(){restore(true)},
    /* sign-in step for the shared class sign-in card (skipped if the app has none) */
    signin:function(name){return [{need:true,at:"#cg-name",do:"type",value:name||"Sam",say:"First, type your first name, just like you do in class."},
      {need:true,at:"#cg-form button[type=submit], #cg-form button",do:"click",wait:900}]}};

  /* one reader for the whole demo: anything the app itself reads aloud while the demo runs
     (prompts, read-to-me) uses the same recorded voice as the guide. Characters keep their own voices. */
  var OWN_VOICES=["word-parts","tomb-of-world-treasures"];
  function oneReader(){if(!synth||synth.__ecdOne)return;var raw=synth.speak.bind(synth);
    synth.speak=function(u){
      if(window.ECDemoRunning&&u&&!u.__ecdGuide&&OWN_VOICES.indexOf(SLUG)<0&&u.volume!==0){
        if(window.ECVoice&&!window.ECDemoFast&&ECVoice.has(u.text,"en")&&!/^es/i.test(u.lang||"")){
          var ev=function(n){try{var e=new Event(n);if(typeof u["on"+n]==="function")u["on"+n](e)}catch(x){}};
          var id=speakId;ECVoice.say(u.text,"en",{onstart:function(){ev("start")}},function(){return id===speakId})
            .then(function(r){if(r==="failed"||r==="blocked")raw(u);else ev("end")});return}
        try{if(voice&&!/^es/i.test(u.lang||"")){u.voice=voice;u.lang=voice.lang;u.rate=0.98;u.pitch=1}}catch(e){}
        if(window.ECVoice){ECVoice.quiet().then(function(){raw(u)});return}}
      return raw(u)};
    synth.__ecdOne=true}
  async function play(){
    oneReader();
    if(LANG==="es")await loadES();
    await loadVoice();
    window.ECDemoRunning=true;document.documentElement.classList.add("ecd-on");buildUI();
    caption("Getting the demo ready…");
    if(!steps){await new Promise(function(r){loaded=r;var sc=document.createElement("script");sc.src="/shared/demos/"+SLUG+".js";sc.onerror=r;document.head.appendChild(sc)})}
    if(!steps){caption("There's no demo for this app yet.");await sleep(2500);return finish(true)}
    var list=typeof steps==="function"?steps(helpers):steps;
    list=[].concat.apply([],list.map(function(s){return Array.isArray(s)?s:[s]}));
    /* every demo shows both sides: student apps play as a student first, then the teacher dashboard;
       Control Center plays as the teacher, then shows what a student sees */
    if(!window.EC_STUDENT_APPS)await new Promise(function(r){var sc=document.createElement("script");sc.src="/shared/student-apps.js";sc.onload=r;sc.onerror=r;document.head.appendChild(sc);setTimeout(r,2500)});
    if(studentSide()){list[0]=Object.assign({mode:"student"},list[0]);list=list.concat(teacherPart())}
    else{list[0]=Object.assign({mode:"teacher"},list[0]);if(SLUG==="control")list=list.concat(studentPartForTeacherApp())}
    await sleep(window.ECDemoFast?50:600);
    var spoken=list.filter(function(s){return s.say}).length,k=0;
    for(var i=0;i<list.length&&!stopped;i++){var s=list[i];await hold();if(stopped)break;
      try{
        if(s.mode){var mb=document.getElementById("ecd-mode");curMode=s.mode==="student"?"student":"teacher";if(mb)mb.textContent=L(curMode);
          if(window.ECMode&&ECMode.show)ECMode.show(s.mode==="student"&&studentSide()?"student":"teacher")}
        if(s.run&&!s.at){await s.run(helpers,null);continue}
        if(s.run&&typeof s.at==="function"&&s.at.length===0&&!s.at()){await s.run(helpers,null);s=Object.assign({},s,{run:null})}
        if(s.until)await waitFor(s.until,s.timeout||4000);
        var el=s.at?(find(s.at)||(s.need?await waitFor(s.at,1500):null)):null;
        (window.ECDemoLog=window.ECDemoLog||[]).push([i,!!el,(s.say||s.do||"").slice(0,40)]);
        if(s.need&&s.at&&!el)continue;
        if(s.say){await restOfPart();if(stopped)break;skipPart=false;partStart=Date.now();k++;caption(s.say,k,spoken)}
        var talk=s.say?speak(s.say):Promise.resolve();
        if(el)await focusOn(el);else spotOn(null);
        if(s.run){await s.run(helpers,el)}
        if(el&&s.do){
          if(s.do==="type"){if(!s.after)await talk;await typeInto(el,String(s.value||""))}
          else if(s.do==="select")selectIn(el,s.value);
          else if(s.do==="press")press(el,s.value||"Enter");
          else if(s.do==="submit"){if(el.form)el.form.requestSubmit?el.form.requestSubmit():el.form.submit();else press(el,"Enter")}
          else{if(!s.early)await talk;await tap(el);spotOn(null)}
        }
        await talk;if(stopped)break;
        await sleep(window.ECDemoFast?(window.ECDemoStepMs||30):(s.wait!=null?s.wait:600));
        if(el&&s.do)spotOn(null);
      }catch(err){if(window.console)console.warn("demo step",i,err)}
    }
    if(!stopped)await restOfPart();
    if(stopped)return;
    spotOn(null);caption("That's the demo! Everything is being put back the way it was.",0,0);count.textContent="";
    await speak("That's the demo! Now it's your turn.");await sleep(600);finish(true);
  }
  function finish(reload){if(stopped&&!reload)return;stopped=true;hush();window.ECDemoRunning=false;
    if(cap){cap.textContent=L("back")}restore(reload)}

  /* ---------- the button, and what to do when a page opens ---------- */
  function addButton(){
    if(HAS.indexOf(SLUG)<0||document.querySelector(".ec-demo-btn"))return;
    var b=document.createElement("button");b.type="button";b.className="ec-demo-btn";b.title="Watch a short demo with a voice guide";
    b.innerHTML='<span aria-hidden="true">▶</span>Demo';b.setAttribute("aria-label","Watch a demo");
    b.onclick=function(){
      var locked=document.querySelector("#cg-ov")&&/not available|locked out/i.test(document.querySelector("#cg-ov").innerText||"");
      if(locked)return;
      b.disabled=true;
      /* unlock the voice on this click (some browsers need a click before speaking) */
      try{if(synth&&!muted){var u=new SpeechSynthesisUtterance(" ");u.volume=0;synth.speak(u)}}catch(e){}
      begin()};
    /* a small button in the bottom corner, so it covers nothing; it stays on top of the lock screen too */
    document.body.appendChild(b);document.documentElement.classList.add("ec-hasdemo")
  }
  /* on a locked (or not-assigned) app the lock screen keeps the small Demo button, so the app can still be shown */
  function lockWatch(){function chk(){var o=document.getElementById("cg-ov"),h=o&&o.querySelector("h2");
      document.documentElement.classList.toggle("ecd-lockdemo",!!(h&&/This app is locked|Not assigned to you/i.test(h.textContent||"")))}
    chk();if(window.MutationObserver)new MutationObserver(chk).observe(document.body,{childList:true,subtree:true});else setInterval(chk,700)}
  function boot(){
    if(!window.ECMode&&!document.querySelector('script[src*="/shared/student-mode.js"]')){var sm=document.createElement("script");sm.src="/shared/student-mode.js";document.head.appendChild(sm)}
    /* reading tools (read aloud, captions, easier reading) on pages that don't load the shared frame */
    if(!window.ECAccess&&!document.querySelector('script[src*="/shared/access.js"]')){var ax=document.createElement("script");ax.src="/shared/access.js";document.head.appendChild(ax)}
    css();
    var run=null;try{run=JSON.parse(lget(RUN))}catch(e){}
    if(run&&run.slug===SLUG&&!run.started&&Date.now()-run.t<60000){
      run.started=true;lset(RUN,JSON.stringify(run));
      setTimeout(function(){play()},window.ECDemoFast?300:900);
      return;
    }
    if(run||lget(SNAP)){restore(false)}
    addButton();lockWatch();
    var n=0,iv=setInterval(function(){addButton();if(++n>20||document.querySelector(".ec-demo-btn"))clearInterval(iv)},250);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
