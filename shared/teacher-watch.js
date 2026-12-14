/* Teacher watch — when a student types a wrong teacher code in any app on this site:
     1. a voice (and on-screen) warning says "You do not have access to the teacher code."
     2. the attempt (first name, app, what they tried, time) goes to Mr. Echols' "Teacher Watch" Google Sheet,
        so Control Center can list who has been trying.
   The Google Sheet web app address is "watchUrl" in /classgate.json (set from Control Center).
   Only student apps call it (teacher apps, dashboards and Control Center never warn).
   Apps call ECWatch.flag(app, what). The class sign-in gate loads this file the first time a code is wrong. */
(function () {
  if (window.ECWatch) return;
  var LOG = "ec-watch-log", DEV = "ec-watch-device", url = null, urlP = null, lastSay = 0, count = 0;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function device() { var d = ls(DEV); if (!d) { d = "cb-" + Math.random().toString(36).slice(2, 8); ls(DEV, d); } return d; }
  function who() {
    var n = "";
    try { n = (window.ClassGate && ClassGate.who && ClassGate.who()) || (window.ClassGate && ClassGate.name && ClassGate.name()) || sessionStorage.getItem("echols-classgate-name") || ""; } catch (e) {}
    n = String(n || "").trim().split(/\s+/)[0] || "";
    return n ? n.charAt(0).toUpperCase() + n.slice(1).toLowerCase() : "";
  }
  function appId() { var p = decodeURIComponent(location.pathname).split("/").filter(Boolean)[0] || "home"; return p.replace(/\.html?$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-"); }
  function getUrl() {
    if (urlP) return urlP;
    urlP = fetch("/classgate.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { url = (j && /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(j.watchUrl || "")) ? j.watchUrl : ""; return url; })
      .catch(function () { return ""; });
    return urlP;
  }
  function send(rec) {
    getUrl().then(function (u) {
      if (!u) return;
      try { fetch(u, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(rec), keepalive: true }); } catch (e) {}
    });
  }
  function keep(rec) { var a = []; try { a = JSON.parse(ls(LOG)) || []; } catch (e) {} a.push(rec); ls(LOG, JSON.stringify(a.slice(-50))); }

  /* ---------- warning: voice plus a banner on screen (so it also works with the sound off) ---------- */
  var WARN = "You do not have access to the teacher code.";
  function banner(text) {
    var b = document.getElementById("ecw-ban");
    if (!b) {
      b = document.createElement("div"); b.id = "ecw-ban"; b.setAttribute("role", "alert");
      b.style.cssText = "position:fixed;left:50%;top:16px;transform:translateX(-50%);z-index:2147483646;max-width:min(560px,92vw);background:#a83226;color:#fff;font:700 18px/1.4 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;padding:14px 18px;border-radius:12px;box-shadow:0 10px 28px rgba(0,0,0,.35);display:flex;gap:12px;align-items:flex-start";
      document.body.appendChild(b);
    }
    b.innerHTML = '<span aria-hidden="true" style="font-size:24px;line-height:1">&#9888;&#65039;</span><span></span><button type="button" aria-label="Close" style="margin-left:auto;font:inherit;background:rgba(255,255,255,.2);color:#fff;border:0;border-radius:8px;padding:2px 10px;cursor:pointer">&times;</button>';
    b.children[1].textContent = text;
    b.querySelector("button").onclick = function () { b.remove(); };
    clearTimeout(b._t); b._t = setTimeout(function () { if (b.parentNode) b.remove(); }, 12000);
  }
  function say(text) {
    var s = window.speechSynthesis; if (!s || !window.SpeechSynthesisUtterance) return;
    try {
      s.cancel();
      var u = new SpeechSynthesisUtterance(text), vs = s.getVoices() || [], want = ["Google US English", "Samantha", "Microsoft Aria", "Microsoft Jenny", "Microsoft Zira"];
      for (var i = 0; i < want.length && !u.voice; i++) for (var j = 0; j < vs.length; j++) if (vs[j].name.indexOf(want[i]) === 0) { u.voice = vs[j]; break; }
      u.lang = u.voice ? u.voice.lang : "en-US"; u.rate = 0.95; u.volume = 1;
      s.speak(u);
    } catch (e) {}
  }

  window.ECWatch = {
    /* app: which app; what: what the student tried (e.g. "wrong teacher code"). */
    flag: function (app, what) {
      count++;
      var name = who(), rec = { name: name || "(not signed in)", app: String(app || appId()), what: String(what || "wrong teacher code"), at: Date.now(), device: device(), page: location.pathname + location.search };
      keep(rec); send(rec);
      var text = WARN;
      banner(text);
      if (Date.now() - lastSay > 8000) { lastSay = Date.now(); say(text); }
    },
    /* note: record a use of the teacher code (time, app, Chromebook) with no warning on screen */
    note: function (app, what) {
      var rec = { name: who() || "(not signed in)", app: String(app || appId()), what: String(what || "teacher code used"), at: Date.now(), device: device(), page: location.pathname + location.search };
      keep(rec); send(rec);
    },
    log: function () { try { return JSON.parse(ls(LOG)) || []; } catch (e) { return []; } }
  };
})();
