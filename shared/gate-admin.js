/* Teacher tools for the class gate settings (/classgate.json): teacher code check, load, save to GitHub, watch for the live site.
   Used by Control Center. Lock & Assign keeps the same key names, so a GitHub key saved on either page works on both. */
window.GateAdmin=(function(){
  var REPO="Derwood67/derwood67.github.io", PATH="classgate.json", BRANCH="main";
  var HASH="0f0350dc833c324318cc2a4bd84837526c70fb9c44d91449a3d837311a7b9f1b", KEY="ec-assign-ghkey", OK="ec-assign-ok2", TRY="echols-classgate-tries";
  var API="https://api.github.com/repos/"+REPO+"/contents/"+PATH;
  function ls(k,v){try{if(v===undefined)return localStorage.getItem(k);v===null?localStorage.removeItem(k):localStorage.setItem(k,v)}catch(e){return null}}
  function ss(k,v){try{if(v===undefined)return sessionStorage.getItem(k);v===null?sessionStorage.removeItem(k):sessionStorage.setItem(k,v)}catch(e){return null}}
  function sha256(t){return crypto.subtle.digest("SHA-256",new TextEncoder().encode(t)).then(function(b){return Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("")})}
  function b64(s){return btoa(unescape(encodeURIComponent(s)))}
  function unb64(s){return decodeURIComponent(escape(atob(String(s).replace(/\s/g,""))))}
  function first(n){return String(n||"").trim().split(/[\s\-_]+/)[0].toLowerCase().replace(/[^a-z]/g,"")}
  var sha=null;
  /* resolves "ok", "wrong" or "wait" (three wrong tries waits 10 minutes, same as the apps) */
  function checkCode(code){var t={};try{t=JSON.parse(ls(TRY))||{}}catch(x){}
    if(t.until&&Date.now()<t.until)return Promise.resolve("wait");
    return sha256("echols-room2:"+String(code||"").trim()).then(function(h){
      if(h===HASH){ls(TRY,null);ss(OK,"1");return "ok"}
      t.n=(t.n||0)+1;if(t.n>=3)t={n:0,until:Date.now()+600000};ls(TRY,JSON.stringify(t));return t.until?"wait":"wrong"})}
  function headers(){return {Authorization:"Bearer "+ls(KEY),Accept:"application/vnd.github+json","Content-Type":"application/json"}}
  function fromSite(){return fetch("/"+PATH+"?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():{}}).catch(function(){return {}})}
  function load(){
    if(!ls(KEY)){sha=null;return fromSite()}
    return fetch(API+"?ref="+BRANCH+"&t="+Date.now(),{headers:headers(),cache:"no-store"}).then(function(r){if(!r.ok)throw r;return r.json()})
      .then(function(j){sha=j.sha;return JSON.parse(unb64(j.content))}).catch(function(){sha=null;return fromSite()})}
  /* tidy a settings object for saving */
  function clean(c){var o={blocked:(c.blocked||[]).map(first).filter(Boolean),lockAll:!!c.lockAll,roster:c.roster||[],apps:{},updated:new Date().toISOString()};
    if(/^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(c.watchUrl||""))o.watchUrl=c.watchUrl;
    if(/^https:\/\/script\.google\.com\/(a\/macros\/[\w.-]+|macros)\/s\/[\w-]+\/exec$/.test(c.confUrl||""))o.confUrl=c.confUrl;  /* Parent Conference Sign-Up sheet (/conferences/) */  /* Teacher Watch sheet (shared/teacher-watch.js) */
    if(/^https:\/\/meet\.google\.com\/[a-z0-9-]+(\?[\w=&.-]*)?$/i.test(c.meetUrl||""))o.meetUrl=c.meetUrl;  /* Google Meet link for the "Join Mr. Echols live" button (shared/meet.js) */
    if(c.meetOn)o.meetOn=true;
    if(c.drafts)o.drafts=true;
    /* Video recorder off: {"firstname" or "*": until-time} (shared/video-switch.js); times already past are dropped */
    if(c.videoOff&&typeof c.videoOff==="object"){var vnow=Date.now(),vo={};Object.keys(c.videoOff).forEach(function(n){var f=n==="*"?"*":first(n),t=+c.videoOff[n]||0;if(f&&t>vnow)vo[f]=Math.max(t,vo[f]||0)});if(Object.keys(vo).length)o.videoOff=vo}
    /* Classmates game: kicked students who also get the flashing red message on their Chromebook {"firstname": until-time} */
    if(c.kickMsg&&typeof c.kickMsg==="object"){var know=Date.now(),km={};Object.keys(c.kickMsg).forEach(function(n){var f=first(n),t=+c.kickMsg[n]||0;if(f&&t>know)km[f]=t});if(Object.keys(km).length)o.kickMsg=km}
    if(c.classmatesSpin==="open")o.classmatesSpin="open";  /* Classmates game: student Spin letters unlocked (/classmates/, control/classmates-panel.js) */  /* saved work follows students between Chromebooks (Teacher Watch "Drafts" tab) */
    if(+c.teacherReset>0)o.teacherReset=+c.teacherReset;  /* sign out of teacher mode everywhere (class gate) */
    /* Kick out: {"firstname" or "*": until-time}; times already past are dropped */
    if(c.kick&&typeof c.kick==="object"){var now=Date.now(),k={};Object.keys(c.kick).forEach(function(n){var f=n==="*"?"*":first(n),t=+c.kick[n]||0;if(f&&t>now)k[f]=Math.max(t,k[f]||0)});if(Object.keys(k).length)o.kick=k}
    /* Pause (teacher dashboards): {"app-folder" or "*": time it was paused}; a pause older than 12 hours is dropped */
    if(c.pause&&typeof c.pause==="object"){var pnow=Date.now(),pz={};Object.keys(c.pause).forEach(function(a){var t=+c.pause[a]||0;if(/^[\w:*-]+$/.test(a)&&t>0&&pnow-t<43200000)pz[a]=t});if(Object.keys(pz).length)o.pause=pz}
    if(Array.isArray(c.confBooked))o.confBooked=c.confBooked.filter(function(k){return typeof k==="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(k)}).filter(function(k,i,a){return a.indexOf(k)===i}).sort();  /* taken parent-conference times (/conferences/) */
    /* Quick settings: required quiz length and passing score (shared/required-quiz.js) */
    if(c.quiz&&typeof c.quiz==="object"){var qL=Math.max(5,Math.min(20,Math.round(+c.quiz.len)||10)),qP=Math.round(+c.quiz.pass)||Math.ceil(qL*.8);o.quiz={len:qL,pass:Math.max(1,Math.min(qL,qP))}}
    /* App names and descriptions changed in Control Center: {"app-id":{t,d}} */
    if(c.names&&typeof c.names==="object"){var nm={};Object.keys(c.names).forEach(function(id){if(!/^[\w:-]+$/.test(id))return;var x=c.names[id]||{},e={};if(x.t)e.t=String(x.t).slice(0,80);if(x.d)e.d=String(x.d).slice(0,600);if(e.t||e.d)nm[id]=e});if(Object.keys(nm).length)o.names=nm}
    /* Grade archives: grades before gradesFrom belong to a saved period [{name,from,to}] */
    if(+c.gradesFrom>0)o.gradesFrom=+c.gradesFrom;
    if(Array.isArray(c.archives)){var ar=c.archives.filter(function(a){return a&&+a.to>0}).map(function(a){return {name:String(a.name||"Archive").slice(0,60),from:+a.from||0,to:+a.to}});if(ar.length)o.archives=ar.slice(-40)}
    Object.keys(c.apps||{}).forEach(function(k){var s=c.apps[k]||{};o.apps[k]=s.mode==="assigned"?{mode:"assigned",students:(s.students||[]).map(first).filter(Boolean)}:{mode:s.mode==="locked"?"locked":"open"}});
    /* Unit assignments inside an app (MOY & Science Review): {"app-folder":{"unit-id":["firstname",...]}} */
    if(c.units&&typeof c.units==="object"){var un={};Object.keys(c.units).forEach(function(a){if(!/^[\w:-]+$/.test(a))return;var m=c.units[a]||{},o2={};
      Object.keys(m).forEach(function(u){if(/^[\w-]+$/.test(u)&&Array.isArray(m[u]))o2[u]=m[u].map(first).filter(Boolean)});un[a]=o2});o.units=un}
    /* Reading tool box: each student's assigned tools ({"firstname":["read","font",...]}) */
    var TOOLS=/^(read|captions|alerts|font|space|big|ruler|tint-(cream|blue|green|rose|gray))$/;
    if(c.tools&&typeof c.tools==="object"){o.tools={};Object.keys(c.tools).forEach(function(n){var f=first(n);if(!f)return;
      o.tools[f]=(Array.isArray(c.tools[n])?c.tools[n]:[]).map(function(x){return String(x).toLowerCase()}).filter(function(x){return TOOLS.test(x)})})}
    return o}
  /* resolves {stamp} when GitHub accepted it; rejects with "key" | "conflict" | "nokey" | "other" */
  function save(c){var o=clean(c),text=JSON.stringify(o,null,2)+"\n";
    if(!ls(KEY))return Promise.reject(Object.assign(new Error("nokey"),{text:text}));
    var getSha=sha?Promise.resolve(sha):fetch(API+"?ref="+BRANCH+"&t="+Date.now(),{headers:headers(),cache:"no-store"}).then(function(r){return r.ok?r.json():{}}).then(function(j){return j.sha||null});
    return getSha.then(function(s){var body={message:"Control Center: update student app access",content:b64(text),branch:BRANCH};if(s)body.sha=s;
      return fetch(API,{method:"PUT",headers:headers(),body:JSON.stringify(body)})})
    .then(function(r){if(r.status===409||r.status===422){sha=null;throw new Error("conflict")}if(r.status===401||r.status===403)throw new Error("key");if(!r.ok)throw new Error("other");return r.json()})
    .then(function(j){sha=j.content&&j.content.sha;return {stamp:o.updated}})}
  function claudeURL(c){var text=JSON.stringify(clean(c),null,2);
    return "https://claude.ai/new?q="+encodeURIComponent("Update classgate.json on my GitHub Pages site derwood67.github.io (Lock & Assign settings for my student apps) to exactly this, then push it live:\n\n"+text)}
  /* GitHub Pages takes about a minute; calls back with true when the new settings are on the live site */
  function waitLive(stamp,cb){var n=0;(function poll(){n++;fromSite().then(function(j){if(j.updated===stamp)return cb(true);if(n<40)setTimeout(poll,6000);else cb(false)})})()}
  return {checkCode:checkCode,teacher:function(){return ss(OK)==="1"},endTeacher:function(){ss(OK,null)},hasKey:function(){return !!ls(KEY)},
    load:load,save:save,claudeURL:claudeURL,waitLive:waitLive,first:first};
})();
