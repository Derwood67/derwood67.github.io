/* Español: shows an app in Spanish for a student whose teacher switched Spanish on.
   The teacher turns it on per student in Control Center → Reading tool box (🌐 Español), or for one
   Chromebook with ?access=es on any link. shared/access.js loads this file only when Spanish is on.

   How it works: every app is written in English. The Spanish words live in two dictionaries keyed by the
   English text: /shared/es-ui.js (sign-in, buttons, quiz and feedback screens that every app shares) and
   /<app folder>/es.js (that app's own directions and content). As the page draws, each piece of English
   text that has a Spanish version is swapped for it, and anything the app says out loud in English is
   read in Spanish instead. Turning Spanish off puts the English back.
   Apps that teach English itself (spelling, phonics, word parts, grammar, fluency) translate only their
   directions, buttons and feedback; the English words being taught stay English. */
(function(){
  if(window.ECSpanish)return;
  var UI=null, APP=null, on=false, obs=null, orig=new WeakMap(), origAttr=new WeakMap(), missing=new Set();
  var ATTRS=["placeholder","aria-label","title","alt"];
  var folder=(location.pathname.split("/").filter(Boolean)[0]||"");
  function norm(s){return String(s).replace(/\s+/g," ").trim()}
  function lookup(k){
    var D;
    for(var n=0;n<2;n++){D=n?UI:APP;if(D&&D.words&&Object.prototype.hasOwnProperty.call(D.words,k))return D.words[k]}
    for(n=0;n<2;n++){D=n?UI:APP;var R=D&&D.rules||[];for(var i=0;i<R.length;i++){var m=k.match(R[i][0]);if(m)return typeof R[i][1]==="function"?R[i][1](m):k.replace(R[i][0],R[i][1])}}
    return null}
  function t(s){if(!on||s==null)return s;var str=String(s),k=norm(str);if(!k)return str;var v=lookup(k);
    if(v==null){if(/[A-Za-z]{3}/.test(k))missing.add(k);return str}
    return str.match(/^\s*/)[0]+v+str.match(/\s*$/)[0]}
  function skip(el){return !el||el.closest("script,style,textarea,[contenteditable=true],[data-no-es],.no-es,#eca-cap")}
  function doText(n){
    if(skip(n.parentElement))return;
    var v=n.nodeValue;if(!v||!v.trim())return;
    if(orig.has(n)&&orig.get(n).es===v)return;
    var x=t(v);if(x!==v){orig.set(n,{en:v,es:x});n.nodeValue=x;n.parentElement.setAttribute("data-es","")}}
  function doAttrs(el){
    if(skip(el))return;
    ATTRS.concat(el.tagName==="INPUT"&&/^(button|submit|reset)$/i.test(el.type)?["value"]:[]).forEach(function(a){
      if(!el.hasAttribute(a))return;var v=el.getAttribute(a),m=origAttr.get(el)||{};if(m[a]&&m[a].es===v)return;
      var x=t(v);if(x!==v){m[a]={en:v,es:x};origAttr.set(el,m);el.setAttribute(a,x)}})}
  function walk(root){
    if(!root)return;
    if(root.nodeType===3){doText(root);return}
    if(root.nodeType!==1&&root.nodeType!==9&&root.nodeType!==11)return;
    if(root.nodeType===1)doAttrs(root);
    var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),n;
    while((n=w.nextNode())){if(n.nodeType===3)doText(n);else doAttrs(n)}
  }
  function start(){
    on=true;document.documentElement.setAttribute("data-es-on","");
    walk(document.body);document.title=t(document.title);
    obs=new MutationObserver(function(list){list.forEach(function(m){
      if(m.type==="characterData")doText(m.target);
      else if(m.type==="attributes")doAttrs(m.target);
      else m.addedNodes.forEach(walk)})});
    obs.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTRS.concat(["value"])});
  }
  function stop(){
    on=false;document.documentElement.removeAttribute("data-es-on");if(obs){obs.disconnect();obs=null}
    var w=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT|NodeFilter.SHOW_ELEMENT),n;
    while((n=w.nextNode())){
      if(n.nodeType===3){var o=orig.get(n);if(o&&n.nodeValue===o.es)n.nodeValue=o.en}
      else{var m=origAttr.get(n);if(m)Object.keys(m).forEach(function(a){if(n.getAttribute(a)===m[a].es)n.setAttribute(a,m[a].en)});n.removeAttribute("data-es")}}
  }
  /* is this text (about to be read aloud) Spanish? */
  var ES_WORDS=null;
  function isEs(s){
    if(!on)return false;var k=norm(s);if(!k)return false;
    if(/[¿¡ñáéíóú]/i.test(k))return true;
    if(!ES_WORDS){ES_WORDS=new Set();[UI,APP].forEach(function(D){if(D&&D.words)for(var x in D.words)ES_WORDS.add(norm(D.words[x]))})}
    return ES_WORDS.has(k)}
  function esVoice(){var vs=(window.speechSynthesis&&speechSynthesis.getVoices())||[];
    var want=["Google español de Estados Unidos","Paulina","Mónica","Monica","Microsoft Sabina","Microsoft Dalia","Google español"];
    for(var i=0;i<want.length;i++)for(var j=0;j<vs.length;j++)if(vs[j].name.indexOf(want[i])===0)return vs[j];
    for(j=0;j<vs.length;j++)if(/^es[-_]US/i.test(vs[j].lang))return vs[j];
    for(j=0;j<vs.length;j++)if(/^es/i.test(vs[j].lang))return vs[j];return null}
  /* anything an app says out loud in English is said in Spanish when there's a Spanish version */
  if(window.SpeechSynthesis&&SpeechSynthesis.prototype.speak&&!SpeechSynthesis.prototype.speak._ecEs){
    var raw=SpeechSynthesis.prototype.speak;
    var wrapped=function(u){try{if(on&&u&&u.text){var x=t(u.text);if(x!==u.text)u.text=x;if(isEs(u.text)){var v=esVoice();if(v)u.voice=v;u.lang=v?v.lang:"es-US"}}}catch(e){}
      return raw.call(this,u)};
    wrapped._ecEs=true;SpeechSynthesis.prototype.speak=wrapped;
  }
  function load(src){return new Promise(function(ok){var s=document.createElement("script");s.src=src;s.onload=ok;s.onerror=ok;document.head.appendChild(s)})}
  var ready=null;
  function dicts(){
    if(ready)return ready;
    ready=Promise.all([load("/shared/es-ui.js"),folder&&folder!=="shared"?load("/"+folder+"/es.js"):null]).then(function(){
      UI=window.EC_ES_UI||{words:{}};APP=window.EC_ES_APP||null;ES_WORDS=null});
    return ready}
  window.ECSpanish={
    set:function(want){want=!!want;if(want===on)return;if(want)dicts().then(function(){if(document.body)start();else document.addEventListener("DOMContentLoaded",start)});else stop()},
    get on(){return on}, t:t, isEs:isEs, voice:esVoice,
    /* for checking: the English text on this page that has no Spanish version yet */
    missing:function(){return Array.from(missing)},
    hasAppDictionary:function(){return !!APP}
  };
})();
