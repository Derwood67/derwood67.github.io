/* Grades — every quiz a student finishes on this site is sent to Mr. Echols' Google Sheet ("Grades" tab),
   and Control Center lists it (Grades panel): student, app name, quiz, score.
   It uses the same sheet web app as Teacher Watch ("watchUrl" in /classgate.json, set in Control Center).
   Nothing is sent for portfolio visitors, demos, the teacher previewing an app, or the Guest/Demo names.
   A copy of each grade also stays on this Chromebook (localStorage "ec-grades-log").

   Apps call:  ECGrades.report({quiz:"Chapter 3 quiz", score:8, total:10})
   Optional:   name, app, appName, passed (default: 80% or more), kind ("required" | "app quiz") */
(function () {
  if (window.ECGrades) return;
  var LOG = "ec-grades-log", DEV = "ec-watch-device", urlP = null;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function ss(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function device() { var d = ls(DEV); if (!d) { d = "cb-" + Math.random().toString(36).slice(2, 8); ls(DEV, d); } return d; }
  function cap(n) { n = String(n || "").trim().split(/\s+/)[0] || ""; return n ? n.charAt(0).toUpperCase() + n.slice(1).toLowerCase() : ""; }
  function who() {
    var n = "";
    try { n = (window.ClassGate && ClassGate.who && ClassGate.who()) || (window.ClassGate && ClassGate.name && ClassGate.name()) || ss("echols-classgate-name") || ls("echols-classgate-name") || ""; } catch (e) {}
    return cap(n);
  }
  function appId() {
    var p = decodeURIComponent(location.pathname).split("/").filter(Boolean)[0] || "home";
    p = p.replace(/\.html?$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    var b = /[?&]book=([\w-]+)/.exec(location.search);
    return p === "novel-study" && b ? "novel-study:" + b[1].toLowerCase() : p;
  }
  function appName(id) {
    var list = window.EC_STUDENT_APPS || [];
    for (var i = 0; i < list.length; i++) if (list[i].id === id) return list[i].t;
    var f = document.querySelector('script[src*="/shared/frame.js"]');
    return window.EC_APP_NAME || (f && f.getAttribute("data-app")) || document.title || id;
  }
  function skip(name) {
    if (/[?&]visitor\b/.test(location.search) || ss("ec-visitor") === "1" || ss("ec-guest") === "1") return true;
    if (window.ECDemoRunning) return true;
    if (ss("ec-assign-ok") === "1" || ss("echols-classgate-teacher") === "1") return true; /* the teacher trying it out */
    return /^(guest|demo)$/i.test(name || "");
  }
  function getUrl() {
    if (urlP) return urlP;
    urlP = fetch("/classgate.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { return (j && /^https:\/\/script\.google\.com\/macros\/s\/[\w-]+\/exec$/.test(j.watchUrl || "")) ? j.watchUrl : ""; })
      .catch(function () { return ""; });
    return urlP;
  }
  function report(r) {
    r = r || {};
    var total = Math.max(0, Math.round(+r.total || 0)), score = Math.max(0, Math.min(total, Math.round(+r.score || 0)));
    if (!total) return false;
    var name = cap(r.name) || who(), id = r.app || appId();
    var rec = { type: "grade", name: name || "(not signed in)", app: id, appName: r.appName || appName(id), quiz: String(r.quiz || "Quiz").slice(0, 80),
      score: score, total: total, passed: r.passed != null ? !!r.passed : score / total >= 0.8, kind: r.kind || "app quiz",
      device: device(), page: location.pathname + location.search, at: Date.now() };
    var a = []; try { a = JSON.parse(ls(LOG)) || []; } catch (e) {}
    a.push(rec); ls(LOG, JSON.stringify(a.slice(-200)));
    /* paper grades the teacher records (kind "paper") are sent even in teacher mode */
    if (rec.kind === "paper" ? /^(guest|demo)$/i.test(name || "") : skip(name)) return false;
    getUrl().then(function (u) {
      if (!u) return;
      try { fetch(u, { method: "POST", mode: "no-cors", headers: { "Content-Type": "text/plain" }, body: JSON.stringify(rec), keepalive: true }); } catch (e) {}
    });
    return true;
  }
  window.ECGrades = { report: report, who: who, appId: appId, appName: appName, local: function () { try { return JSON.parse(ls(LOG)) || []; } catch (e) { return []; } } };
})();
