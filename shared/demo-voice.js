/* Darren Echols · Classroom Apps — the recorded demo voice.
   Every line the demos speak is recorded in one natural male voice (English and Spanish), so a demo
   sounds the same on every computer. Recordings live in /shared/voice/en and /shared/voice/es; a line's
   file name is made from its words, and /shared/voice/list.js names the ones that exist.
   A line with no recording (new or changed words) falls back to the computer's own male voice.
     ECVoice.ready()            loads the list
     ECVoice.has(text,lang)     is there a recording?
     ECVoice.play(text,lang,o)  plays it; the promise gives "ended", "stopped", "blocked" (needs a tap) or "failed"
     ECVoice.say(text,lang,o,wanted)  the same, but waits its turn
     ECVoice.stop()             stops it
     ECVoice.male(voices)       the best male voice this computer has, or null */
(function(){
  if(window.ECVoice)return;
  var ME=document.currentScript, BASE=ME&&ME.src?ME.src.replace(/demo-voice\.js.*$/,"voice/"):"/shared/voice/";
  var loading=null, cur=null;
  function key(t){t=String(t).replace(/\s+/g," ").trim();var x=2166136261;for(var i=0;i<t.length;i++){x^=t.charCodeAt(i);x=Math.imul(x,16777619)>>>0}return x.toString(36)}
  function ready(){return loading||(loading=new Promise(function(r){if(window.ECVoiceList)return r();var s=document.createElement("script");s.src=BASE+"list.js";s.onload=r;s.onerror=r;document.head.appendChild(s);setTimeout(r,4000)}))}
  function has(t,l){var L=window.ECVoiceList;return !!(L&&t&&L[l||"en"]&&L[l||"en"].indexOf(" "+key(t)+" ")>=0)}
  function stop(){if(cur){var c=cur;cur=null;try{c.a.pause()}catch(e){}c.fin("stopped")}}
  /* lines wait their turn, so two never talk over each other; wanted() is asked just before a line starts */
  var line=Promise.resolve();
  function say(t,l,o,wanted){var p=line.then(function(){return !wanted||wanted()?play(t,l,o):"stopped"});line=p.catch(function(){});return p}
  function quiet(){return line}
  function play(t,l,o){
    o=o||{};stop();
    return new Promise(function(res){
      var a=new Audio(BASE+(l||"en")+"/"+key(t)+".mp3"),me={a:a},over=false,tm=null;
      me.fin=function(why){if(over)return;over=true;clearTimeout(tm);if(cur===me)cur=null;res(why)};
      cur=me;if(o.volume!=null)a.volume=o.volume;if(o.rate)a.playbackRate=o.rate;
      a.onplaying=function(){clearTimeout(tm);if(o.onstart)o.onstart()};
      a.onended=function(){me.fin("ended")};a.onerror=function(){me.fin("failed")};
      tm=setTimeout(function(){if(!over){try{a.pause()}catch(e){}me.fin("failed")}},8000); /* slow connection: don't leave the demo silent */
      var p=a.play();if(p&&p.catch)p.catch(function(e){if(!over)me.fin(e&&e.name==="NotAllowedError"?"blocked":"failed")});
    })}
  var MALE=/\b(Guy|Davis|Andrew|Brian|Christopher|Eric|Roger|Steffan|David|Mark|Daniel|Alex|Aaron|Arthur|Fred|Gordon|Rishi|Reed|Eddy|Tom|Evan|Nathan|Oliver|Thomas|George|Ryan|James|Male)\b/i;
  function male(vs){vs=(vs||[]).filter(function(v){return /^en/i.test(v.lang)&&MALE.test(v.name)});
    return vs.find(function(v){return /Natural|Online|Enhanced|Premium/i.test(v.name)&&/US/i.test(v.lang)})||vs.find(function(v){return /US/i.test(v.lang)})||vs[0]||null}
  window.ECVoice={ready:ready,has:has,play:play,say:say,quiet:quiet,stop:stop,male:male,key:key};
})();
