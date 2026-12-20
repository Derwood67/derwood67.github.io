/* Darren Echols · Classroom Apps — reading & listening tools for every app on this site.
   Adds a "Reading tools" button (in the top bar, or floating bottom-left on pages without it). Students can turn on:
     HEAR IT       Read to me: tap any text to hear it (words light up as they're read), hover a button or
                   answer to hear it, "Read my writing" on any text box, "Read this page", speed and voice.
     SEE IT        (for students who are deaf or hard of hearing)
                   Captions: anything an app says out loud is also shown as words on screen.
                   Sound alerts: the screen edge flashes and a "sound" tag shows whenever the app plays a sound.
     SAY IT        Talk to type: tap the microphone and talk. In a text box, your words are typed for you.
                   Anywhere else, say an answer ("B", "Next", or the answer's words) and the app taps it.
     EASIER READING (for students with dyslexia)
                   Easy-read font (Lexend), more space between letters, words and lines, bigger text,
                   a reading ruler that follows the pointer, and a colored overlay.
   Settings are saved on the Chromebook and follow the student into every app on the site.
   Teacher links: add ?access=... to any app or My Apps link to switch tools on for a student, e.g.
     /my-apps/?access=captions,alerts      (deaf or hard of hearing)
     /my-apps/?access=read,font,space,ruler (dyslexia)
     /my-apps/?access=talk                  (talk to type / speech to text)
     /my-apps/?access=off                   (back to normal)
   Words an app must not show (like a spelling word before it is spelled) can be hidden:
     window.ECAccessMask = function(text){ return text with the secret replaced }   */
(function(){
  if(window.ECAccess)return;
  var KEY="ec-access", rawGet=Storage.prototype.getItem, rawSet=Storage.prototype.setItem;
  var DEF={read:false,rate:0.9,voice:"",caps:false,alerts:false,talk:false,font:false,space:false,big:false,ruler:false,tint:"",es:false};
  var S=load();
  function load(){var o={};try{o=JSON.parse(rawGet.call(localStorage,KEY))||{}}catch(e){}var s={};for(var k in DEF)s[k]=(k in o)?o[k]:DEF[k];return s}
  function save(){try{rawSet.call(localStorage,KEY,JSON.stringify(S))}catch(e){}}
  /* teacher links: ?access=read,captions,alerts,font,space,big,ruler,tint-blue | off | hearing | dyslexia */
  function useList(list){
    list.forEach(function(w){
      if(w==="off"||w==="none"){for(var k in DEF)S[k]=DEF[k];return}
      if(w==="hearing"||w==="deaf"){S.caps=true;S.alerts=true;return}
      if(w==="dyslexia"){S.read=true;S.talk=true;S.font=true;S.space=true;S.ruler=true;return}
      if(w==="captions"||w==="caps")S.caps=true;else if(w==="alerts"||w==="flash")S.alerts=true;
      else if(w==="read"||w==="voice")S.read=true;else if(w==="talk"||w==="dictate"||w==="stt"||w==="speech")S.talk=true;else if(w==="font")S.font=true;else if(w==="space")S.space=true;
      else if(w==="big"||w==="bigger")S.big=true;else if(w==="ruler")S.ruler=true;
      else if(w==="es"||w==="spanish"||w==="espanol"||w==="español")S.es=true;
      else if(/^tint-/.test(w))S.tint=w.slice(5)})
    save()}
  var LINK=/[?&]access=([^&#]*)/.exec(location.search);
  if(LINK)useList(decodeURIComponent(LINK[1]).toLowerCase().split(/[,+ ]+/).filter(Boolean));

  /* Tool box: the teacher assigns each student's tools in Control Center (saved in /classgate.json as
     "tools": {"firstname": ["read","font",...]}). When that student signs in to any app, their tools switch on;
     a student the teacher set to no tools gets everything turned off, so a shared Chromebook starts clean. */
  var lastWho=null, TOOLS=null;
  function signedIn(){var n="";try{n=sessionStorage.getItem("echols-classgate-name")||""}catch(e){}
    return String(n).trim().split(/[\s\-_]+/)[0].toLowerCase().replace(/[^a-z]/g,"")}
  function teacherTools(){
    if(LINK||demoOn())return;var who=signedIn();if(!who||who===lastWho)return;
    var go=function(){lastWho=who;var t=TOOLS&&TOOLS[who];if(!Array.isArray(t))return;
      var keep={rate:S.rate,voice:S.voice};for(var k in DEF)S[k]=DEF[k];S.rate=keep.rate;S.voice=keep.voice;
      useList(t.map(function(x){return String(x).toLowerCase()}));apply();
      if(ui){[].forEach.call(ui.querySelectorAll("input[data-k]"),function(c){c.checked=!!S[c.getAttribute("data-k")]})}};
    if(TOOLS)return go();
    fetch("/classgate.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():{}}).catch(function(){return {}})
      .then(function(j){TOOLS=(j&&j.tools)||{};go()})}

  var TINTS={cream:"rgba(255,236,170,.30)",blue:"rgba(140,190,255,.26)",green:"rgba(150,225,170,.26)",rose:"rgba(255,175,190,.24)",gray:"rgba(120,120,120,.18)"};
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function demoOn(){return !!window.ECDemoRunning}

  /* ---------------- voice ---------------- */
  var synth=window.speechSynthesis||null, rawSpeak=synth&&synth.speak.bind(synth), rawCancel=synth&&synth.cancel.bind(synth);
  function voices(){if(!synth)return[];return (synth.getVoices()||[]).filter(function(v){return /^en/i.test(v.lang)})}
  function myVoice(){var vs=voices();if(!vs.length)return null;
    if(S.voice){for(var i=0;i<vs.length;i++)if(vs[i].name===S.voice)return vs[i]}
    /* local voices first: they light up each word as it's read */
    var want=["Samantha","Microsoft Aria","Microsoft Jenny","Microsoft Zira","Karen","Google US English","Google UK English Female"];
    for(i=0;i<want.length;i++)for(var j=0;j<vs.length;j++)if(vs[j].name.indexOf(want[i])===0)return vs[j];
    for(j=0;j<vs.length;j++)if(/^en[-_]US/i.test(vs[j].lang))return vs[j];return vs[0]}

  /* ---------------- captions for anything spoken ---------------- */
  var capBox=null,capTimer=null;
  function capEl(){if(capBox&&capBox.isConnected)return capBox;capBox=document.createElement("div");capBox.id="eca-cap";capBox.setAttribute("aria-live","polite");
    capBox.innerHTML='<span class="eca-cap-ic" aria-hidden="true">💬</span><span class="eca-cap-t"></span>';document.body.appendChild(capBox);return capBox}
  function mask(t){try{return window.ECAccessMask?window.ECAccessMask(String(t)):String(t)}catch(e){return String(t)}}
  function showCap(text,u){
    if(!S.caps||demoOn()||!document.body)return;var t=mask(text).trim();if(!t)return;
    var b=capEl(),tx=b.querySelector(".eca-cap-t");clearTimeout(capTimer);
    tx.textContent=t;b.classList.add("on");
    var hide=function(){clearTimeout(capTimer);capTimer=setTimeout(function(){b.classList.remove("on")},Math.max(2200,t.split(/\s+/).length*260))};
    if(u){var oe=u.onend,oer=u.onerror;u.addEventListener("end",hide);u.addEventListener("error",hide)}
    capTimer=setTimeout(function(){b.classList.remove("on")},Math.max(4000,t.split(/\s+/).length*600+2500));
  }
  if(synth){
    try{synth.speak=function(u){try{if(u&&u.text&&!u._ecaSelf)showCap(u.text,u)}catch(e){}return rawSpeak(u)}}catch(e){}
  }

  /* ---------------- sound alerts ---------------- */
  var lastFlash=0;
  function flash(kind){
    if(!S.alerts||demoOn()||!document.body)return;var now=Date.now();if(now-lastFlash<350)return;lastFlash=now;
    var f=document.getElementById("eca-flash");if(!f){f=document.createElement("div");f.id="eca-flash";
      f.innerHTML='<span class="eca-flash-tag"><span aria-hidden="true">🔔</span> <b></b></span>';document.body.appendChild(f)}
    f.querySelector("b").textContent=kind||"Sound";
    f.classList.remove("on");void f.offsetWidth;f.classList.add("on");
  }
  try{var mp=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){if(!this.muted&&this.tagName!=="VIDEO")flash("Sound");return mp.apply(this,arguments)}}catch(e){}
  try{var AS=window.AudioScheduledSourceNode&&AudioScheduledSourceNode.prototype;
    if(AS&&AS.start){var st=AS.start;AS.start=function(){var me=this;
      /* name the sound by its pitch: high bright notes are usually "right", low buzzes "try again" */
      var kind="Sound";try{if(me.frequency&&me.frequency.value){var hz=me.frequency.value,ty=me.type;kind=(hz<260||ty==="sawtooth")?"Buzz":(hz>=500?"Ding":"Sound")}}catch(e){}
      flash(kind);return st.apply(this,arguments)}}}catch(e){}

  /* ---------------- read to me ---------------- */
  var HL=window.CSS&&CSS.highlights&&window.Highlight?true:false, reading=null, readId=0, pageQueue=null;
  function stopReading(){readId++;pageQueue=null;if(reading){reading.classList.remove("eca-reading");reading=null}
    if(HL)try{CSS.highlights.delete("eca-word")}catch(e){}try{rawCancel&&rawCancel()}catch(e){}setPlay(false)}
  function textNodes(el){var out=[],w=document.createTreeWalker(el,NodeFilter.SHOW_TEXT,{acceptNode:function(t){
      var p=t.parentNode;if(!p||/^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(p.nodeName))return NodeFilter.FILTER_REJECT;
      if(p.closest&&p.closest("[aria-hidden=true],.eca-skip"))return NodeFilter.FILTER_REJECT;
      if(!t.nodeValue.trim())return NodeFilter.FILTER_SKIP;
      var cs=getComputedStyle(p);if(cs.display==="none"||cs.visibility==="hidden")return NodeFilter.FILTER_REJECT;
      return NodeFilter.FILTER_ACCEPT}});while(w.nextNode())out.push(w.currentNode);return out}
  /* math read the way a teacher says it: 3/4 -> "3 fourths", 1/2 -> "1 half", × -> "times" */
  var DEN={2:["half","halves"],3:["third","thirds"],4:["fourth","fourths"],5:["fifth","fifths"],6:["sixth","sixths"],7:["seventh","sevenths"],8:["eighth","eighths"],9:["ninth","ninths"],10:["tenth","tenths"],12:["twelfth","twelfths"],100:["hundredth","hundredths"],1000:["thousandth","thousandths"]};
  function mathSay(t){return String(t).replace(/(\d+)\s*\/\s*(\d+)/g,function(m,a,b){var d=DEN[+b];return d?a+" "+(+a===1?d[0]:d[1]):a+" over "+b})
    .replace(/\s×\s|\s[x*]\s(?=\d)/g," times ").replace(/\s÷\s/g," divided by ").replace(/\s[−-]\s(?=\d)/g," minus ").replace(/\s\+\s/g," plus ").replace(/\s*=\s*\?/g," equals what?").replace(/\s=\s/g," equals ").replace(/_{2,}|▁+/g," blank ")}
  function hasMath(el){return el.querySelector&&el.querySelector(".fr,.frac,.fraction,sup,sub")||/\d\s*\/\s*\d|[×÷]|_{2,}/.test(el.textContent||"")}
  function plainWithFractions(el){var c=el.cloneNode(true);
    [].forEach.call(c.querySelectorAll(".fr,.frac,.fraction"),function(f){var k=[].filter.call(f.children,function(x){return /\S/.test(x.textContent)});
      if(k.length===2)f.textContent=" "+k[0].textContent.trim()+"/"+k[1].textContent.trim()+" "});
    [].forEach.call(c.querySelectorAll("script,style,[aria-hidden=true],.k"),function(x){x.remove()});
    return c.textContent.replace(/\s+/g," ").trim()}
  /* speak one element, lighting up each word */
  function speakEl(el,done){
    /* an element that names itself (like a math problem labeled "47 plus 25") is read by its label */
    var al=el.getAttribute&&el.getAttribute("aria-label");if(al&&al.trim()&&!el.closest("button,[role=button]")||al&&!(el.innerText||"").trim()){return speakText(mathSay(al),el,done)}
    if(hasMath(el)){var pm=plainWithFractions(el);if(pm){return speakText(mathSay(pm),el,done)}}
    var nodes=textNodes(el),full="",map=[];
    nodes.forEach(function(n){var s=n.nodeValue.replace(/\s/g," ");if(full&&!/ $/.test(full))full+=" ";map.push({n:n,at:full.length});full+=s});
    if(!full.trim()&&(el.value||el.getAttribute("aria-label")||el.alt)){return speakText(el.value||el.getAttribute("aria-label")||el.alt,el,done)}
    if(!full.trim()){done&&done();return}
    return speakText(full,el,done,map)}
  function rangeAt(map,i,len){if(!map||!map.length)return null;var k=map.length-1;while(k>0&&map[k].at>i)k--;
    var m=map[k],o=i-m.at,n=m.n;if(o<0||o>=n.nodeValue.length)return null;
    var r=document.createRange();try{r.setStart(n,o);r.setEnd(n,Math.min(n.nodeValue.length,o+len))}catch(e){return null}return r}
  function speakText(text,el,done,map){
    if(!synth){done&&done();return}
    var id=++readId;try{rawCancel()}catch(e){}
    if(reading)reading.classList.remove("eca-reading");reading=el||null;if(reading)reading.classList.add("eca-reading");setPlay(true);
    /* Chrome stops long utterances, so read a sentence at a time */
    var parts=[],re=/[^.!?;:]+[.!?;:]*["”’')\]]*\s*/g,m;while((m=re.exec(text)))parts.push({t:m[0],at:m.index});
    if(!parts.length)parts=[{t:text,at:0}];
    var v=myVoice(),i=0;
    (function next(){
      if(id!==readId)return;
      if(i>=parts.length){if(reading)reading.classList.remove("eca-reading");reading=null;if(HL)try{CSS.highlights.delete("eca-word")}catch(e){}
        setPlay(!!pageQueue);done&&done();return}
      var p=parts[i++];if(!p.t.trim())return next();
      var u=new SpeechSynthesisUtterance(p.t);u._ecaSelf=true;var pv=v;if(window.ECSpanish&&ECSpanish.isEs(p.t)){pv=ECSpanish.voice();if(!pv)u.lang="es-US"}
      if(pv){u.voice=pv;u.lang=pv.lang}else if(!u.lang)u.lang="en-US";u.rate=+S.rate||0.9;
      var fin=false,go=function(){if(fin)return;fin=true;clearTimeout(tm);next()};
      u.onend=go;u.onerror=go;var tm=setTimeout(go,p.t.split(/\s+/).length*900/(+S.rate||0.9)+5000);
      u.onboundary=function(e){if(!HL||!map||e.name&&e.name!=="word")return;var at=p.at+e.charIndex,len=e.charLength||((/^\S+/.exec(text.slice(at))||[""])[0].length);
        var r=rangeAt(map,at,len);if(r)try{CSS.highlights.set("eca-word",new Highlight(r))}catch(er){}};
      if(S.caps&&!el)showCap(p.t,u);
      try{rawSpeak(u)}catch(e){go()}
    })();
  }
  window.ECAccess={speak:function(t){speakText(String(t))},stop:stopReading,get:function(){return JSON.parse(JSON.stringify(S))},talk:function(){listening?stopTalk():startTalk()},get listening(){return listening}};

  var BLOCK="p,li,h1,h2,h3,h4,h5,h6,td,th,label,blockquote,figcaption,dd,dt,legend,summary,caption,pre";
  var ACT="button,a[href],[role=button],[role=option],[role=tab],[role=radio],[role=checkbox],input[type=button],input[type=submit],input[type=radio],input[type=checkbox],option,select,.btn,.choice,.opt,.option";
  function mine(e){return e&&e.closest&&e.closest("#eca-ui,#eca-cap,#eca-chip,#ecd-ui,.ec-bar")}
  function blockFor(t){if(!t||t.nodeType!==1)t=t&&t.parentNode;if(!t||mine(t))return null;
    var lab=t.closest("[aria-label]");if(lab&&!lab.matches("body,main,section,[role=dialog],[role=group]")&&(lab.innerText||"").length<200)return lab;
    var b=t.closest(BLOCK);if(b)return b;
    /* climb to the smallest element that holds a sentence or so */
    var e=t;while(e&&e!==document.body&&(e.innerText||"").trim().length<12)e=e.parentNode;
    if(!e||e===document.body)e=t;return (e.innerText||"").trim().length>1200?t:e}
  function onClick(ev){
    if(!S.read||demoOn()||!ev.isTrusted)return;var t=ev.target;if(mine(t))return;
    if(t.closest&&t.closest("input,textarea,select,[contenteditable=true],[contenteditable='']"))return;
    var sel=window.getSelection&&String(window.getSelection()||"").trim();
    if(sel&&sel.length>1){speakText(mathSay(sel));return}
    if(t.closest&&t.closest(ACT))return; /* buttons and answers are read by hovering, so clicking still just works */
    var b=blockFor(t);if(b)speakEl(b)}
  /* hover a button or answer for a moment to hear it */
  var hovT=null,hovEl=null;
  function onOver(ev){
    if(!S.read||demoOn())return;var t=ev.target;if(mine(t)||!t.closest)return;var a=t.closest(ACT);
    if(a===hovEl)return;hovEl=a;clearTimeout(hovT);if(!a)return;
    hovT=setTimeout(function(){if(hovEl===a&&!reading)speakEl(a)},650)}
  function onOut(ev){if(hovEl&&!(ev.relatedTarget&&hovEl.contains(ev.relatedTarget))){clearTimeout(hovT);hovEl=null}}

  /* "Read my writing" chip on text boxes */
  var chip=null,chipFor=null;
  function onFocus(ev){
    var t=ev.target;if(!S.read||demoOn()||!t||!t.matches||!t.matches("textarea,input[type=text],input:not([type]),[contenteditable=true]")||mine(t))return;
    if(!chip){chip=document.createElement("button");chip.type="button";chip.id="eca-chip";chip.innerHTML='<span aria-hidden="true">🔊</span> Read my writing';
      chip.addEventListener("mousedown",function(e){e.preventDefault()});
      chip.onclick=function(){var el=chipFor;if(!el)return;var v=el.isContentEditable?el.innerText:el.value;
        if(!String(v||"").trim()){speakText("The box is empty. Type your answer, then I can read it to you.");return}speakText(v)};
      document.body.appendChild(chip)}
    chipFor=t;var r=t.getBoundingClientRect();chip.style.top=Math.max(4,r.top+window.scrollY-34)+"px";chip.style.left=Math.max(4,r.right+window.scrollX-170)+"px";chip.classList.add("on")}
  function onBlur(ev){if(!chip)return;setTimeout(function(){if(document.activeElement!==chipFor)chip.classList.remove("on")},200)}

  /* read the whole page, top to bottom */
  function pageBlocks(){var root=document.querySelector("main,[role=main]")||document.body,all=[].slice.call(root.querySelectorAll(BLOCK+",button,.q,.question,.prompt,.passage p"));
    all=all.filter(function(e){if(mine(e))return false;var r=e.getBoundingClientRect();if(r.width<2||r.height<2)return false;
      if(!(e.innerText||"").trim())return false;return !all.some(function(o){return o!==e&&e.contains(o)&&(o.innerText||"").trim()})});
    return all}
  function readPage(){stopReading();var q=pageBlocks();pageQueue=q;var id=readId;
    (function nx(){if(pageQueue!==q||id!==readId)return;var e=q.shift();if(!e){pageQueue=null;setPlay(false);return}
      try{e.scrollIntoView({block:"center",behavior:"smooth"})}catch(er){}var cur=readId;speakEl(e,function(){if(readId===cur){id=readId;setTimeout(nx,250)}})})()}


  /* ---------------- talk to type (speech to text) ---------------- */
  var SR=window.SpeechRecognition||window.webkitSpeechRecognition||null, rec=null, listening=false, micBtn=null, micFor=null, heard=null, heardT=null;
  var FIELD="textarea,input[type=text],input[type=search],input:not([type]),[contenteditable=true],[contenteditable='']";
  function isField(e){return e&&e.matches&&e.matches(FIELD)&&!mine(e)&&!e.disabled&&!e.readOnly}
  function say(t){heardEl().querySelector("span").textContent=t;heard.classList.add("on");clearTimeout(heardT);heardT=setTimeout(function(){heard.classList.remove("on")},3200)}
  function heardEl(){if(heard&&heard.isConnected)return heard;heard=document.createElement("div");heard.id="eca-heard";heard.setAttribute("aria-live","polite");
    heard.innerHTML='<b aria-hidden="true">🎤</b><span></span>';document.body.appendChild(heard);return heard}
  function micEl(){if(micBtn&&micBtn.isConnected)return micBtn;
    micBtn=document.createElement("button");micBtn.type="button";micBtn.id="eca-mic";micBtn.setAttribute("aria-pressed","false");
    micBtn.title="Talk to type: tap and talk";micBtn.innerHTML='<span aria-hidden="true">🎤</span><span class="l">Talk</span>';
    micBtn.addEventListener("mousedown",function(e){e.preventDefault()});
    micBtn.onclick=function(){listening?stopTalk():startTalk()};
    /* a page can give the mic a home in its own toolbar with <span data-eca-mic-slot></span> */
    var slot=document.querySelector("[data-eca-mic-slot]");if(slot){micBtn.classList.add("inline");slot.appendChild(micBtn)}else document.body.appendChild(micBtn);return micBtn}
  function setMic(on){listening=on;try{window.dispatchEvent(new CustomEvent("eca-talk",{detail:{on:on}}))}catch(e){}if(!micBtn)return;micBtn.classList.toggle("on",on);micBtn.setAttribute("aria-pressed",String(on));
    micBtn.querySelector(".l").textContent=on?(micFor?"Listening… tap to stop":"Say an answer"):"Talk";
    micBtn.title=on?"Listening. Tap to stop.":"Talk to type: tap and talk"}
  function stopTalk(){try{rec&&rec.stop()}catch(e){}setMic(false)}
  function putText(el,base,t){
    var join=base&&!/\s$/.test(base)?" ":"";
    if(!base.trim()||/[.!?]\s*$/.test(base))t=t.charAt(0).toUpperCase()+t.slice(1);
    var v=base+join+t;
    if(el.isContentEditable)el.innerText=v;else{
      var set=Object.getOwnPropertyDescriptor(el.tagName==="TEXTAREA"?HTMLTextAreaElement.prototype:HTMLInputElement.prototype,"value");
      try{set.set.call(el,v)}catch(e){el.value=v}}
    el.dispatchEvent(new Event("input",{bubbles:true}));return v}
  function startTalk(){
    if(demoOn())return;
    if(!SR){say("Talk to type works in Chrome on a Chromebook or computer. Ask your teacher for help.");return}
    var ae=document.activeElement;micFor=isField(ae)?ae:(isField(micFor)&&document.contains(micFor)&&micFor===ae?micFor:null);
    try{rawCancel&&rawCancel()}catch(e){}
    rec=new SR();rec.lang="en-US";rec.interimResults=true;rec.continuous=!!micFor;rec.maxAlternatives=3;
    var el=micFor,base=el?(el.isContentEditable?el.innerText:el.value)||"":"",done="";
    rec.onresult=function(e){var fin="",mid="",alts=[];
      for(var i=e.resultIndex;i<e.results.length;i++){var r=e.results[i];if(r.isFinal){fin+=r[0].transcript;for(var k=0;k<r.length;k++)alts.push(r[k].transcript)}else mid+=r[0].transcript}
      if(el){if(fin){base=putText(el,base,fin.trim());}else if(mid.trim()){putText(el,base,mid.trim());el.dispatchEvent(new Event("input",{bubbles:true}))}
        if(mid.trim())say(mid.trim());}
      else if(fin){command(alts.length?alts:[fin])}
      else if(mid.trim())say(mid.trim())};
    rec.onerror=function(e){setMic(false);
      say(e.error==="not-allowed"||e.error==="service-not-allowed"?"The microphone is blocked. Ask your teacher to allow the microphone for this site.":e.error==="no-speech"?"I didn’t hear anything. Tap the microphone and try again.":"Talk to type stopped. Tap the microphone to try again.")};
    rec.onend=function(){setMic(false)};
    try{rec.start();setMic(true);say(el?"Listening. Talk, and your words will be typed.":"Listening. Say an answer, like “B” or “Next.”")}catch(e){setMic(false)}
  }
  /* say an answer: match what was heard to a button, answer or link on the screen */
  var LETTERS={a:"a",ay:"a",eh:"a",b:"b",be:"b",bee:"b",c:"c",see:"c",sea:"c",si:"c",d:"d",dee:"d",de:"d",e:"e"};
  var NUMS={one:"1",two:"2",to:"2",too:"2",three:"3",four:"4",for:"4",five:"5",six:"6"};
  function norm(t){return String(t||"").toLowerCase().replace(/[“”"'’.,!?;:()\[\]]/g," ").replace(/\s+/g," ").trim()}
  function visible(e){if(mine(e)||e.closest("[aria-hidden=true]"))return false;var r=e.getBoundingClientRect();if(r.width<4||r.height<4)return false;
    if(r.bottom<0||r.top>innerHeight)return false;var cs=getComputedStyle(e);return cs.visibility!=="hidden"&&cs.display!=="none"&&!e.disabled&&e.getAttribute("aria-disabled")!=="true"}
  function label(e){return norm(e.getAttribute("aria-label")||e.innerText||e.value||e.title||"")}
  function command(alts){
    var els=[].slice.call(document.querySelectorAll(ACT+",[data-g],.sent,[role=button]")).filter(visible);
    var best=null,bestS=0,said=alts[0];
    alts.forEach(function(raw){var t=norm(raw).replace(/^(answer|letter|choose|pick|select|the answer is|i choose|i pick)\s+/,"");
      if(!t)return;
      /* commands */
      var cmd=/^(next|go on|continue|keep going|next slide)$/.test(t)?/^(next|continue)\b/:/^(back|go back|previous|prev)$/.test(t)?/^(back|prev|previous)\b/:/^(check|check it|check my answer|check my answers|submit)$/.test(t)?/^(check|submit)\b/:/^(try again|again)$/.test(t)?/try again/:null;
      if(cmd){els.forEach(function(e){var l=label(e).replace(/[◀▶►←→]/g,"").trim();if(cmd.test(l)&&bestS<3){best=e;bestS=3;said=raw}});return}
      /* a letter answer, like "B" */
      var L=LETTERS[t]||(/^[a-e]$/.test(t)?t:null),N=NUMS[t]||(/^\d$/.test(t)?t:null);
      if(L||N){var key=(L||N);els.forEach(function(e){var k=e.querySelector&&e.querySelector(".k,.key,.letter,.num");
        var lt=k?norm(k.textContent):(label(e).match(/^([a-e]|\d)[\s).:-]/)||[])[1];
        if(lt===key&&bestS<2.5){best=e;bestS=2.5;said=raw}});if(bestS>=2.5)return}
      /* the answer's own words */
      var tw=t.split(" ").filter(function(w){return w.length>1||/\d/.test(w)});if(!tw.length)return;
      els.forEach(function(e){var l=label(e);if(!l)return;if(l===t){if(bestS<2){best=e;bestS=2;said=raw}return}
        var lw=l.split(" "),hit=tw.filter(function(w){return lw.indexOf(w)>=0}).length;
        var sc=hit/Math.max(tw.length,Math.min(lw.length,tw.length+4));
        if(sc>bestS&&sc>=0.6){best=e;bestS=sc;said=raw}})});
    if(best){say("“"+said.trim()+"”");best.classList.add("eca-said");setTimeout(function(){best.classList.remove("eca-said")},900);
      try{best.focus({preventScroll:true})}catch(e){}best.click()}
    else say("I heard “"+said.trim()+"”, but I can’t find that on the screen. Try saying the letter or the answer’s words.")}
  function onTalkFocus(ev){if(S.talk&&isField(ev.target)){micFor=ev.target;if(micBtn&&!listening)micBtn.querySelector(".l").textContent="Talk to type"}}
  function onTalkBlur(ev){if(!listening&&micBtn)setTimeout(function(){if(!isField(document.activeElement)&&micBtn&&!listening)micBtn.querySelector(".l").textContent="Talk"},250)}

  /* ---------------- reading ruler ---------------- */
  var ruler=null;
  function onMove(ev){if(!S.ruler)return;if(!ruler){ruler=document.createElement("div");ruler.id="eca-ruler";ruler.innerHTML="<i></i><b></b><i></i>";document.body.appendChild(ruler)}
    var y=(ev.touches?ev.touches[0].clientY:ev.clientY);ruler.style.setProperty("--y",y+"px")}

  /* ---------------- styles ---------------- */
  var fontLoaded=false;
  function apply(){
    var h=document.documentElement;
    if(S.font&&!fontLoaded){fontLoaded=true;var l=document.createElement("link");l.rel="stylesheet";l.href="https://fonts.googleapis.com/css2?family=Lexend:wght@400;600;700&display=swap";document.head.appendChild(l)}
    h.classList.toggle("eca-font",!!S.font);h.classList.toggle("eca-space",!!S.space);h.classList.toggle("eca-big",!!S.big);
    h.classList.toggle("eca-ruler",!!S.ruler);h.classList.toggle("eca-readmode",!!S.read);
    var tint=document.getElementById("eca-tint");
    if(S.tint&&TINTS[S.tint]){if(!tint){tint=document.createElement("div");tint.id="eca-tint";document.body.appendChild(tint)}tint.style.background=TINTS[S.tint]}else if(tint)tint.remove();
    if(!S.ruler&&ruler){ruler.remove();ruler=null}
    if(!S.read){stopReading();if(chip)chip.classList.remove("on")}
    if(!S.caps&&capBox)capBox.classList.remove("on");
    /* Español (teacher-assigned): shared/spanish.js shows the app in Spanish */
    if(S.es){if(window.ECSpanish)ECSpanish.set(true);else if(!document.querySelector('script[src*="/shared/spanish.js"]')){var es=document.createElement("script");es.src="/shared/spanish.js";es.onload=function(){if(S.es&&window.ECSpanish)ECSpanish.set(true)};document.head.appendChild(es)}}
    else if(window.ECSpanish)ECSpanish.set(false);
    if(S.talk&&document.body&&!demoOn()&&!document.querySelector("[data-eca-own-mic]"))micEl().classList.remove("off");else{if(listening)stopTalk();if(micBtn)micBtn.classList.add("off")}
    var btn=document.querySelector(".eca-btn");if(btn){var n=["read","talk","caps","alerts","font","space","big","ruler"].filter(function(k){return S[k]}).length+(S.tint?1:0);
      btn.classList.toggle("eca-has",n>0);var c=btn.querySelector(".eca-n");if(c)c.textContent=n?String(n):""}
  }
  function css(){var s=document.createElement("style");s.id="eca-css";s.textContent=
    ".eca-btn{display:inline-flex;align-items:center;gap:6px;font:700 13px/1 var(--ec-body,system-ui,sans-serif);border-radius:999px;padding:8px 12px;border:1.5px solid #8fd3ff;background:transparent;color:#8fd3ff;cursor:pointer;white-space:nowrap;margin-right:8px;position:relative}"+
    ".eca-btn:hover,.eca-btn[aria-expanded=true]{background:#8fd3ff;color:#14213a}"+
    ".eca-btn .eca-n:not(:empty){background:#f5b301;color:#14213a;border-radius:999px;font-size:11px;padding:2px 6px;margin-left:2px}"+
    ".eca-btn.float{position:fixed;left:16px;bottom:16px;z-index:2147483500;background:#14213a;box-shadow:0 6px 20px rgba(0,0,0,.25)}"+
    ".eca-btn .w{display:none}@media(min-width:1500px){.eca-btn .w{display:inline}}"+
    "#eca-ui{position:fixed;z-index:2147483550;top:56px;right:12px;width:min(370px,calc(100vw - 24px));max-height:calc(100vh - 70px);overflow:auto;background:#fff;color:#14213a;border-radius:16px;box-shadow:0 18px 50px rgba(10,20,40,.35);border:2px solid #14213a;font:15px/1.4 var(--ec-body,system-ui,sans-serif);padding:14px 14px 10px;display:none}"+
    "#eca-ui.on{display:block}#eca-ui.float{top:auto;bottom:70px;left:12px;right:auto}"+
    "#eca-ui h2{font:800 17px/1.2 var(--ec-display,var(--ec-body,system-ui));margin:0 0 2px}#eca-ui .sub{color:#55627a;font-size:13px;margin:0 0 8px}"+
    "#eca-ui h3{font:800 12px/1 var(--ec-body,system-ui);letter-spacing:.08em;text-transform:uppercase;color:#1f5fbf;margin:14px 0 6px;display:flex;gap:6px;align-items:center}"+
    "#eca-ui .row{display:flex;align-items:center;gap:10px;padding:7px 4px;border-radius:10px;cursor:pointer}#eca-ui .row:hover{background:#f1f5fb}"+
    "#eca-ui .row .tx{flex:1}#eca-ui .row .tx b{display:block;font-size:15px}#eca-ui .row .tx small{color:#55627a;font-size:12.5px}"+
    "#eca-ui .sw{position:relative;width:44px;height:26px;flex:none}#eca-ui .sw input{opacity:0;position:absolute;inset:0;margin:0;cursor:pointer}"+
    "#eca-ui .sw i{position:absolute;inset:0;border-radius:99px;background:#c9d2df;transition:.2s}#eca-ui .sw i:after{content:'';position:absolute;left:3px;top:3px;width:20px;height:20px;border-radius:50%;background:#fff;transition:.2s;box-shadow:0 1px 3px rgba(0,0,0,.3)}"+
    "#eca-ui .sw input:checked+i{background:#0f8a5f}#eca-ui .sw input:checked+i:after{left:21px}#eca-ui .sw input:focus-visible+i{outline:3px solid #f5b301;outline-offset:2px}"+
    "#eca-ui .sub2{padding:2px 4px 6px 4px;display:flex;flex-wrap:wrap;gap:8px;align-items:center;font-size:13px}"+
    "#eca-ui .sub2 select{font:inherit;padding:4px;border-radius:8px;border:1.5px solid #c9d2df;max-width:100%}"+
    "#eca-ui .sub2 input[type=range]{flex:1;min-width:120px;accent-color:#1f5fbf}"+
    "#eca-ui .big{width:100%;font:800 15px/1 var(--ec-body,system-ui);padding:11px;border-radius:12px;border:0;background:#1f5fbf;color:#fff;cursor:pointer;margin:4px 0 2px}"+
    "#eca-ui .big.stop{background:#b4235a}"+
    "#eca-ui .tints{display:flex;gap:8px;padding:2px 4px 4px}#eca-ui .tints button{width:34px;height:34px;border-radius:50%;border:2px solid #c9d2df;cursor:pointer;font-size:12px}"+
    "#eca-ui .tints button[aria-pressed=true]{border:3px solid #14213a;box-shadow:0 0 0 2px #f5b301}"+
    "#eca-ui .foot{display:flex;justify-content:space-between;align-items:center;margin-top:12px;padding-top:8px;border-top:1px solid #dde3ea}"+
    "#eca-ui .foot button{font:700 13px var(--ec-body,system-ui);background:none;border:1.5px solid #c9d2df;border-radius:10px;padding:7px 11px;cursor:pointer;color:#14213a}"+
    /* captions */
    "#eca-cap{position:fixed;left:50%;bottom:22px;transform:translate(-50%,20px);z-index:2147483540;max-width:min(760px,calc(100vw - 24px));background:rgba(10,16,30,.94);color:#fff;border-radius:14px;padding:12px 18px;font:700 21px/1.4 var(--ec-body,system-ui,sans-serif);display:flex;gap:10px;align-items:flex-start;opacity:0;pointer-events:none;transition:opacity .2s,transform .2s;border:2px solid #8fd3ff;box-shadow:0 10px 30px rgba(0,0,0,.3)}"+
    "#eca-cap.on{opacity:1;transform:translate(-50%,0)}.eca-cap-ic{font-size:18px;line-height:1.6}"+
    /* sound alerts */
    "#eca-flash{position:fixed;inset:0;pointer-events:none;z-index:2147483530;opacity:0}"+
    "#eca-flash.on{animation:ecaflash 1.1s ease-out}@keyframes ecaflash{0%{opacity:1}100%{opacity:0}}"+
    "#eca-flash:before{content:'';position:absolute;inset:0;box-shadow:inset 0 0 0 8px #f5b301,inset 0 0 40px rgba(245,179,1,.55)}"+
    ".eca-flash-tag{position:absolute;top:58px;right:16px;background:#f5b301;color:#14213a;font:800 18px/1 var(--ec-body,system-ui);padding:9px 14px;border-radius:999px;box-shadow:0 4px 14px rgba(0,0,0,.25)}"+
    /* read to me */
    "html.eca-readmode body{cursor:auto}html.eca-readmode p:hover,html.eca-readmode li:hover,html.eca-readmode h1:hover,html.eca-readmode h2:hover,html.eca-readmode h3:hover,html.eca-readmode label:hover,html.eca-readmode td:hover,html.eca-readmode blockquote:hover{outline:2px dashed rgba(31,95,191,.45);outline-offset:3px;cursor:help}"+
    ".eca-reading{outline:3px solid #8fd3ff!important;outline-offset:3px;background-color:rgba(143,211,255,.16)!important;border-radius:4px}"+
    "::highlight(eca-word){background-color:#ffe066;color:#14213a}"+
    "#eca-chip{position:absolute;z-index:2147483520;display:none;font:700 13px/1 var(--ec-body,system-ui);background:#14213a;color:#fff;border:2px solid #8fd3ff;border-radius:999px;padding:7px 12px;cursor:pointer;box-shadow:0 4px 12px rgba(0,0,0,.2)}#eca-chip.on{display:inline-block}"+
    /* easier reading */
    "html.eca-font body,html.eca-font body :is(p,li,label,td,th,h1,h2,h3,h4,h5,h6,span,div,button,input,textarea,select,a,blockquote,b,strong,em,i,small,dd,dt,summary,legend){font-family:'Lexend','Atkinson Hyperlegible',Verdana,sans-serif!important}"+
    "html.eca-font body :is(em,i,cite){font-style:normal!important}html.eca-font body :is(p,li,blockquote,td){text-align:left!important}"+
    "html.eca-space body :is(p,li,label,td,th,blockquote,dd,dt,textarea,.q,.question,.passage,.prompt):not(#eca-ui *,.ec-bar *){letter-spacing:.05em!important;word-spacing:.18em!important;line-height:1.75!important}"+
    "html.eca-space body :is(h1,h2,h3,h4,button):not(#eca-ui *,.ec-bar *){letter-spacing:.03em!important;word-spacing:.12em!important}"+
    "html.eca-space body p{margin-bottom:1em}"+
    "html.eca-big body{zoom:1.15}"+
    "#eca-tint{position:fixed;inset:0;pointer-events:none;z-index:2147483400;mix-blend-mode:multiply}"+
    "#eca-ruler{position:fixed;inset:0;pointer-events:none;z-index:2147483410;display:flex;flex-direction:column}"+
    "#eca-ruler i{background:rgba(10,16,30,.22);flex:none}#eca-ruler i:first-child{height:calc(var(--y,50vh) - 26px)}#eca-ruler i:last-child{flex:1}"+
    "#eca-ruler b{height:52px;flex:none;border-top:2px solid #f5b301;border-bottom:2px solid #f5b301}"+
    /* talk to type */
    "#eca-mic{position:fixed;right:16px;bottom:16px;z-index:2147483510;display:inline-flex;align-items:center;gap:8px;font:800 15px/1 var(--ec-body,system-ui,sans-serif);background:#14213a;color:#fff;border:2px solid #8fd3ff;border-radius:999px;padding:12px 18px;min-height:48px;cursor:pointer;box-shadow:0 6px 20px rgba(0,0,0,.25)}"+
    "#eca-mic.inline{position:static;box-shadow:none;padding:8px 12px;min-height:44px;font-size:14px;border-width:1px}#eca-mic.inline+#eca-heard{bottom:90px}"+
    "#eca-mic span:first-child{font-size:20px}#eca-mic.off{display:none}#eca-mic:focus-visible{outline:3px solid #f5b301;outline-offset:3px}"+
    "#eca-mic.on{background:#b4235a;border-color:#ffd1e0;animation:ecamic 1.2s ease-in-out infinite}@keyframes ecamic{0%,100%{box-shadow:0 0 0 0 rgba(180,35,90,.55)}50%{box-shadow:0 0 0 12px rgba(180,35,90,0)}}"+
    "#eca-heard{position:fixed;right:16px;bottom:76px;z-index:2147483515;max-width:min(420px,calc(100vw - 32px));background:#fff;color:#14213a;border:2px solid #14213a;border-radius:14px;padding:10px 14px;font:700 16px/1.35 var(--ec-body,system-ui,sans-serif);display:flex;gap:8px;align-items:flex-start;box-shadow:0 8px 24px rgba(0,0,0,.2);opacity:0;transform:translateY(8px);transition:.2s;pointer-events:none}"+
    "#eca-heard.on{opacity:1;transform:none}.eca-said{outline:4px solid #f5b301!important;outline-offset:3px}"+
    "@media(prefers-reduced-motion:reduce){#eca-mic.on{animation:none}}"+
    "@media print{#eca-mic,#eca-heard{display:none!important}}"+
    "@media print{#eca-ui,#eca-cap,#eca-flash,#eca-tint,#eca-ruler,#eca-chip,.eca-btn{display:none!important}}"+
    "@media(prefers-reduced-motion:reduce){#eca-flash.on{animation-duration:.01s}#eca-flash:before{box-shadow:inset 0 0 0 8px #f5b301}}";
    document.head.appendChild(s)}

  /* ---------------- the panel ---------------- */
  var ui=null,btn=null,playBtn=null;
  function setPlay(on){if(!playBtn)return;playBtn.classList.toggle("stop",on);playBtn.innerHTML=on?"⏹ Stop reading":"▶ Read this page to me"}
  function row(key,title,small){return '<label class="row"><span class="tx"><b>'+title+'</b><small>'+small+'</small></span><span class="sw"><input type="checkbox" data-k="'+key+'"'+(S[key]?" checked":"")+'><i></i></span></label>'}
  function build(float){
    ui=document.createElement("div");ui.id="eca-ui";ui.setAttribute("role","dialog");ui.setAttribute("aria-label","Reading tools");if(float)ui.classList.add("float");
    ui.innerHTML='<h2>Reading tools</h2><p class="sub">Turn on what helps you. Your choices follow you into every app.</p>'+
      '<h3><span aria-hidden="true">🔊</span> Hear it</h3>'+
      row("read","Read to me","Tap any words to hear them. Rest the pointer on a button or answer to hear it.")+
      '<div class="sub2"><button type="button" class="big" id="eca-play">▶ Read this page to me</button></div>'+
      '<div class="sub2"><span>Speed</span><span aria-hidden="true">🐢</span><input type="range" id="eca-rate" min="0.5" max="1.3" step="0.1" value="'+S.rate+'" aria-label="Reading speed"><span aria-hidden="true">🐇</span></div>'+
      '<div class="sub2"><span>Voice</span><select id="eca-voice" aria-label="Reading voice"></select><button type="button" class="foot-b" id="eca-test" style="font:700 12px inherit;border:1.5px solid #c9d2df;background:#fff;border-radius:8px;padding:4px 8px;cursor:pointer">Try it</button></div>'+
      '<h3><span aria-hidden="true">🎤</span> Say it</h3>'+
      row("talk","Talk to type","Tap the 🎤 and talk. In a box, your words are typed. Anywhere else, say an answer like “B” or “Next.”")+
      (SR?"":'<div class="sub2" style="color:#b4235a">Talk to type needs Chrome on a Chromebook or computer.</div>')+
      '<h3><span aria-hidden="true">👀</span> See it <small style="text-transform:none;letter-spacing:0;color:#55627a;font-weight:600">· deaf or hard of hearing</small></h3>'+
      row("caps","Captions","Anything the app says out loud also shows as words at the bottom.")+
      row("alerts","Sound alerts","The screen edge flashes and a tag shows when the app plays a sound.")+
      '<h3><span aria-hidden="true">📖</span> Easier reading</h3>'+
      row("font","Easy-read font","Letters that are easier to tell apart. No slanted words.")+
      row("space","More space","More room between letters, words and lines.")+
      row("big","Bigger text","Makes everything a little larger.")+
      row("ruler","Reading ruler","A bright strip follows your pointer so you keep your place.")+
      '<div class="row" style="cursor:default"><span class="tx"><b>Color overlay</b><small>A soft color can make words easier to read.</small></span></div>'+
      '<div class="tints" role="group" aria-label="Color overlay"><button type="button" data-t="" style="background:#fff" title="No color">✕</button>'+
      Object.keys(TINTS).map(function(k){return '<button type="button" data-t="'+k+'" title="'+k+'" aria-label="'+k+'" style="background:'+TINTS[k].replace(/,\.\d+\)/,",.9)")+'"></button>'}).join("")+'</div>'+
      '<div class="foot"><button type="button" id="eca-reset">Turn all off</button><button type="button" id="eca-close">Done ✓</button></div>';
    document.body.appendChild(ui);playBtn=ui.querySelector("#eca-play");
    [].forEach.call(ui.querySelectorAll("input[data-k]"),function(c){c.onchange=function(){S[c.dataset.k]=c.checked;save();apply();
      if(c.dataset.k==="read"&&c.checked)speakText("Read to me is on. Tap any words to hear them.");
      if(c.dataset.k==="alerts"&&c.checked)setTimeout(function(){flash("Sound")},100);
      if(c.dataset.k==="talk"&&c.checked)say("Talk to type is on. Tap the microphone at the bottom right and talk.")}});
    var rate=ui.querySelector("#eca-rate");rate.oninput=function(){S.rate=+rate.value;save()};
    var vsel=ui.querySelector("#eca-voice");function fillV(){var vs=voices(),cur=myVoice();vsel.innerHTML=vs.length?vs.map(function(v){return '<option value="'+esc(v.name)+'"'+(cur&&cur.name===v.name?" selected":"")+'>'+esc(v.name.replace(/^(Microsoft|Google) /,"").replace(/ Online \(Natural\)/," (natural)").replace(/ - English.*$/,""))+'</option>'}).join(""):'<option>Default voice</option>'}
    fillV();if(synth)try{synth.addEventListener("voiceschanged",fillV)}catch(e){}
    vsel.onchange=function(){S.voice=vsel.value;save()};
    ui.querySelector("#eca-test").onclick=function(){speakText("Hi! This is how I sound when I read to you.")};
    playBtn.onclick=function(){if(pageQueue||reading){stopReading()}else readPage()};
    function tints(){[].forEach.call(ui.querySelectorAll(".tints button"),function(b){b.setAttribute("aria-pressed",String((b.dataset.t||"")===(S.tint||"")))})}tints();
    [].forEach.call(ui.querySelectorAll(".tints button"),function(b){b.onclick=function(){S.tint=b.dataset.t;save();apply();tints()}});
    ui.querySelector("#eca-reset").onclick=function(){var keep={rate:S.rate,voice:S.voice};for(var k in DEF)S[k]=DEF[k];S.rate=keep.rate;S.voice=keep.voice;save();apply();
      [].forEach.call(ui.querySelectorAll("input[data-k]"),function(c){c.checked=false});tints()};
    ui.querySelector("#eca-close").onclick=function(){toggle(false)};
    document.addEventListener("keydown",function(e){if(e.key==="Escape"&&ui.classList.contains("on"))toggle(false)});
    document.addEventListener("mousedown",function(e){if(ui.classList.contains("on")&&!ui.contains(e.target)&&!(btn&&btn.contains(e.target)))toggle(false)},true);
  }
  function toggle(on){if(!ui)return;on=on==null?!ui.classList.contains("on"):on;ui.classList.toggle("on",on);if(btn)btn.setAttribute("aria-expanded",String(on));
    if(on){var f=ui.querySelector("input");f&&f.focus({preventScroll:true})}}
  function addButton(){
    if(document.querySelector(".eca-btn")||!document.body)return;
    btn=document.createElement("button");btn.type="button";btn.className="eca-btn";btn.setAttribute("aria-expanded","false");btn.setAttribute("aria-haspopup","dialog");
    btn.title="Reading tools: read aloud, talk to type, captions, easier reading";
    btn.innerHTML='<span aria-hidden="true">🔊</span><span aria-hidden="true" style="font-weight:800">Aa</span><span class="w"> Reading tools</span><span class="eca-n"></span>';
    btn.onclick=function(){toggle()};
    var bar=document.querySelector(".ec-bar .ec-bar-in"),demo=bar&&bar.querySelector(".ec-demo-btn"),back=bar&&bar.querySelector(".ec-back");
    var float=!bar;
    var slot=document.querySelector("[data-eca-btn-slot]");if(slot&&!bar)float=false;
    if(demo)demo.parentNode.insertBefore(btn,demo);else if(back)back.parentNode.insertBefore(btn,back);else if(slot)slot.appendChild(btn);else{btn.classList.add("float");document.body.appendChild(btn)}
    build(float);apply();
  }

  function boot(){
    if(document.getElementById("eca-css"))return;
    if(!window.ECMode&&!document.querySelector('script[src*="/shared/student-mode.js"]')){var sm=document.createElement("script");sm.src="/shared/student-mode.js";document.head.appendChild(sm)}
    css();apply();
    document.addEventListener("click",onClick,true);
    document.addEventListener("mouseover",onOver,true);document.addEventListener("mouseout",onOut,true);
    document.addEventListener("focusin",onFocus,true);document.addEventListener("focusout",onBlur,true);
    document.addEventListener("focusin",onTalkFocus,true);document.addEventListener("focusout",onTalkBlur,true);
    document.addEventListener("pointermove",onMove,{passive:true});document.addEventListener("touchmove",onMove,{passive:true});
    window.addEventListener("pagehide",function(){try{rawCancel&&reading&&rawCancel()}catch(e){}});
    /* the bar may be drawn a moment later; wait for it before falling back to the floating button */
    teacherTools();setInterval(teacherTools,1500);
    var n=0,iv=setInterval(function(){var bar=document.querySelector(".ec-bar .ec-bar-in");
      if(bar||++n>12){clearInterval(iv);addButton()}},100);
  }
  if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",boot);else boot();
})();
