/* Required quiz — every student app on this site has one.
   A "Required quiz" button sits on the left side of the app. The student answers 10 multiple-choice
   questions (A–D, like the EOG) about what the app teaches, with Read-aloud on every question.
   8 of 10 or better passes. A miss means new questions next try. The score goes to Control Center
   through ECGrades (shared/grades.js), with the student's name and the app name.
   Apps that already have their own quiz (HOOKED below) send that quiz's score instead, so no button there.
   On My Apps, a "My required quizzes" button lists every app's quiz and whether it is passed.
   Questions live in /shared/quiz-banks.js (loaded only when a quiz opens). */
(function () {
  if (window.ECRequiredQuiz) return;
  var HOOKED = ["classmates", "paper-dragon", "lemonade-war", "love-amalia", "word-parts", "story-trail", "place-value-power", "check-in-challenge",
    "reading-level-check", "math-test-prep-4", "math-test-prep-5", "fraction-summit", "water-cycle-practice", "weather-watchers", "science-moy-review", "science-showdown", "q3-preview-rally", "multiply-divide-showdown", "canyon-reef", "fluency-studio", "comprehension-studio", "english-learner-studio", "long-division-lab", "measure-convert", "reteach-room-4", "reteach-room-5", "active-passive-voice", "math-module-review", "moy-review-4", "moy-review-5"];
  var PASS = 8, LEN = 10, root = document.documentElement;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function cap(n) { n = String(n || "").trim().split(/\s+/)[0] || ""; return n ? n.charAt(0).toUpperCase() + n.slice(1).toLowerCase() : ""; }
  function path() { return decodeURI(location.pathname).replace(/index\.html?$/, ""); }
  function teacherPath() { var p = path(); return /\/teacher(\.html?|\/|$)/i.test(p) || /^\/control\//.test(p) || (/^\/novel-study\/?$/.test(p) && !/[?&]book=/.test(location.search)); }
  function findApp(list) {
    var p = path(), q = location.search, best = null;
    list.forEach(function (x) {
      var u = String(x.u || ""), up = decodeURI(u.split("?")[0]), uq = u.indexOf("?") > -1 ? u.slice(u.indexOf("?") + 1) : "";
      if (!up || p.indexOf(up) !== 0) return; if (uq && q.indexOf(uq) < 0) return;
      if (!best || up.length + uq.length > best.n) best = { a: x, n: up.length + uq.length };
    });
    return best && best.a;
  }
  function apps(cb) {
    if (window.EC_STUDENT_APPS) return cb(window.EC_STUDENT_APPS);
    var s = document.createElement("script"); s.src = "/shared/student-apps.js";
    s.onload = function () { cb(window.EC_STUDENT_APPS || []); }; s.onerror = function () { cb([]); };
    document.head.appendChild(s);
  }
  var bankP = null;
  function banks() {
    if (window.EC_QUIZ_BANKS) return Promise.resolve(window.EC_QUIZ_BANKS);
    if (bankP) return bankP;
    bankP = new Promise(function (res) {
      var s = document.createElement("script"); s.src = "/shared/quiz-banks.js?v=1";
      s.onload = function () { res(window.EC_QUIZ_BANKS || {}); }; s.onerror = function () { bankP = null; res({}); };
      document.head.appendChild(s);
    });
    return bankP;
  }
  var rosterP = null;
  setTimeout(function () { try { roster(); } catch (e) {} }, 0);
  function roster() {
    if (!rosterP) rosterP = fetch("/classgate.json?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; })
      .then(function (j) { if (j && j.quiz) { LEN = Math.max(5, Math.min(20, +j.quiz.len || 10)); PASS = Math.max(1, Math.min(LEN, +j.quiz.pass || 8)); } return Array.isArray(j.roster) ? j.roster : []; }).catch(function () { return []; });
    return rosterP;
  }
  function who() { return (window.ECGrades && ECGrades.who()) || cap((function () { try { return sessionStorage.getItem("ec-rq-name"); } catch (e) { return ""; } })()); }
  function key(name, id) { return "ec-rq:" + String(name).toLowerCase() + ":" + id; }
  function status(name, id) { try { return JSON.parse(ls(key(name, id))) || null; } catch (e) { return null; } }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function say(t) {
    var s = window.speechSynthesis; if (!s || !window.SpeechSynthesisUtterance) return;
    try { s.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = "en-US"; u.rate = 0.9; s.speak(u); } catch (e) {}
  }

  /* ---------- styles ---------- */
  var css = document.createElement("style");
  css.textContent =
    "body:has(.rq-pill){padding-bottom:max(56px,var(--ec-pb,0px))}.rq-pill{position:fixed;left:10px;bottom:10px;z-index:2147483300;display:flex;align-items:center;gap:6px;padding:5px 6px 5px 10px;border-radius:999px;border:1.5px solid #14213a;background:#ffcc33;color:#14213a;font:700 12px/1 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;cursor:pointer;opacity:.92;box-shadow:0 3px 10px rgba(0,0,0,.2)}.rq-pill:hover{opacity:1}" +
    ".rq-pill small{font-weight:700;background:#fff;border-radius:999px;padding:2px 6px;font-size:11px}.rq-pill.ok{background:#2f9e44;color:#fff;border-color:#1b5e29}.rq-pill.ok small{color:#1b5e29}" +
    ".rq-pill:focus-visible,.rq-box button:focus-visible{outline:4px solid #4dabf7;outline-offset:2px}" +
    ".rq-ov{position:fixed;inset:0;z-index:2147483560;background:rgba(10,14,25,.6);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:max(16px,4vh) 12px}" +
    ".rq-box{background:#fff;color:#14213a;width:min(720px,100%);border-radius:20px;padding:22px;font:18px/1.55 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;box-shadow:0 20px 50px rgba(0,0,0,.35)}" +
    ".rq-box h2{font:800 26px/1.15 system-ui,-apple-system,'Segoe UI',Roboto,Arial,sans-serif;margin:0 0 6px}.rq-top{display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap}" +
    ".rq-tag{display:inline-block;background:#ffcc33;border-radius:999px;padding:2px 10px;font-size:13px;font-weight:800}.rq-bar{height:10px;background:#e9eef5;border-radius:99px;overflow:hidden;margin:10px 0 14px}.rq-bar i{display:block;height:100%;background:#1c7ed6}" +
    ".rq-q{font-weight:800;font-size:20px;margin:6px 0 12px}.rq-opts{display:grid;gap:10px}" +
    ".rq-box button{font:700 17px/1.3 inherit;font-family:inherit;min-height:48px;border-radius:12px;border:2px solid #14213a;background:#fff;color:#14213a;padding:10px 14px;cursor:pointer;text-align:left}" +
    ".rq-opts button{display:flex;gap:12px;align-items:center;font-weight:600}.rq-opts b{flex:none;display:grid;place-items:center;width:32px;height:32px;border-radius:50%;background:#1c7ed6;color:#fff}" +
    ".rq-opts button.ok{background:#2f9e44;border-color:#2f9e44;color:#fff}.rq-opts button.no{background:#e03131;border-color:#e03131;color:#fff}.rq-opts button:disabled{cursor:default}" +
    ".rq-why{margin-top:12px;padding:12px 14px;border-radius:12px;background:#f1f5fb}.rq-why.ok{background:#ebfbee}.rq-why.no{background:#fff5f5}" +
    ".rq-row{display:flex;flex-wrap:wrap;gap:10px;margin-top:14px;align-items:center}.rq-box .pri{background:#14213a;color:#fff}.rq-box .gh{border-width:1px}" +
    ".rq-big{font:900 56px/1 system-ui,sans-serif;margin:8px 0}.rq-box input{font:18px inherit;font-family:inherit;min-height:48px;border-radius:12px;border:2px solid #14213a;padding:8px 12px;width:min(320px,100%)}" +
    ".rq-list{display:grid;gap:8px;margin-top:10px}.rq-list div{display:flex;justify-content:space-between;align-items:center;gap:10px;border:1px solid #d7dee8;border-radius:12px;padding:8px 12px;flex-wrap:wrap}" +
    ".rq-s{font-size:14px;font-weight:800;border-radius:999px;padding:3px 10px;background:#fff3bf}.rq-s.ok{background:#d3f9d8}.rq-s.in{background:#e7f5ff}" +
    "@media(max-width:600px){.rq-box{padding:16px}}";
  document.head.appendChild(css);

  /* ---------- the quiz ---------- */
  var ov = null, Q = null, lastFocus = null;
  function close() { if (ov) { ov.remove(); ov = null; } try { speechSynthesis.cancel(); } catch (e) {} if (lastFocus) try { lastFocus.focus(); } catch (e) {} refreshPill(); }
  function shell(html) {
    if (!ov) {
      lastFocus = document.activeElement;
      ov = document.createElement("div"); ov.className = "rq-ov"; ov.setAttribute("role", "dialog"); ov.setAttribute("aria-modal", "true"); ov.setAttribute("aria-label", "Required quiz");
      ov.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
      document.body.appendChild(ov);
    }
    ov.innerHTML = '<div class="rq-box">' + html + "</div>";
    var f = ov.querySelector("[data-first]") || ov.querySelector("button,input"); if (f) f.focus();
  }
  function open(app) {
    banks().then(function (B) {
      var bank = B[app.id];
      if (!bank || !bank.length) { shell('<h2>Required quiz</h2><p>This quiz could not load. Check the internet and try again.</p><div class="rq-row"><button class="pri" data-x="close">Close</button></div>'); wire(); return; }
      var name = who();
      if (!name) return askName(app);
      start(app, bank, name);
    });
  }
  function askName(app) {
    shell('<span class="rq-tag">Required quiz</span><h2>' + esc(app.t) + '</h2><p>Type your first name so Mr. Echols gets your score.</p>' +
      '<form class="rq-row" id="rq-nf"><input id="rq-nm" autocomplete="off" aria-label="First name" placeholder="First name" data-first><button class="pri" type="submit">Start</button></form><p id="rq-nmsg" style="color:#c92a2a;font-weight:700"></p>');
    ov.querySelector("#rq-nf").addEventListener("submit", function (e) {
      e.preventDefault(); var n = cap(ov.querySelector("#rq-nm").value);
      if (!n) return;
      roster().then(function (r) {
        if (r.length && !r.some(function (x) { return String(x).toLowerCase() === n.toLowerCase(); })) { ov.querySelector("#rq-nmsg").textContent = "That name is not on the class list. Check the spelling."; return; }
        try { sessionStorage.setItem("ec-rq-name", n); } catch (x) {}
        open(app);
      });
    });
  }
  function start(app, bank, name) {
    var st = status(name, app.id) || {}, seen = st.seen || [];
    var fresh = bank.map(function (q, i) { return i; }).filter(function (i) { return seen.indexOf(i) < 0; });
    var pick = shuffle(fresh).slice(0, LEN);
    if (pick.length < LEN) pick = pick.concat(shuffle(bank.map(function (q, i) { return i; }).filter(function (i) { return pick.indexOf(i) < 0; })).slice(0, LEN - pick.length));
    Q = { app: app, bank: bank, name: name, items: pick.map(function (i) {
      var q = bank[i], order = shuffle([0, 1, 2, 3].slice(0, q[1].length));
      return { i: i, q: q[0], o: order.map(function (k) { return q[1][k]; }), a: order.indexOf(q[2]), why: q[3], pick: null };
    }), at: 0, right: 0 };
    intro();
  }
  function intro() {
    shell('<span class="rq-tag">Required quiz</span><h2>' + esc(Q.app.t) + '</h2><p>Hi, <b>' + esc(Q.name) + '</b>! Answer ' + LEN + ' questions. Get <b>' + PASS + ' or more</b> right to pass. Tap <b>Read to me</b> to hear any question.</p>' +
      '<p>If you don\'t pass, you can try again with new questions.</p><div class="rq-row"><button class="pri" data-x="go" data-first>Start the quiz</button><button class="gh" data-x="close">Not now</button></div>');
    wire();
  }
  function ask() {
    var it = Q.items[Q.at], L = "ABCD";
    shell('<div class="rq-top"><span class="rq-tag">Required quiz · ' + esc(Q.app.t) + '</span><span>Question ' + (Q.at + 1) + ' of ' + Q.items.length + '</span></div>' +
      '<div class="rq-bar"><i style="width:' + (100 * Q.at / Q.items.length) + '%"></i></div><p class="rq-q" id="rq-qt">' + esc(it.q) + '</p>' +
      '<div class="rq-opts" role="group" aria-labelledby="rq-qt">' + it.o.map(function (o, k) { return '<button data-o="' + k + '"' + (k ? "" : " data-first") + '><b>' + L[k] + '</b><span>' + esc(o) + '</span></button>'; }).join("") + '</div>' +
      '<div id="rq-fb" aria-live="polite"></div><div class="rq-row"><button class="gh" data-x="say">Read to me</button><button class="pri" data-x="next" id="rq-next" hidden>' + (Q.at < Q.items.length - 1 ? "Next question" : "See my score") + '</button></div>');
    wire();
  }
  function pickAns(k) {
    var it = Q.items[Q.at]; if (it.pick != null) return; it.pick = k;
    var ok = k === it.a; if (ok) Q.right++;
    var bs = ov.querySelectorAll(".rq-opts button");
    bs.forEach(function (b, j) { b.disabled = true; if (j === it.a) b.classList.add("ok"); else if (j === k) b.classList.add("no"); });
    var fb = ov.querySelector("#rq-fb"); fb.className = "rq-why " + (ok ? "ok" : "no");
    fb.innerHTML = "<b>" + (ok ? "Correct!" : "Not quite. The answer is " + "ABCD"[it.a] + ".") + "</b> " + esc(it.why || "");
    var n = ov.querySelector("#rq-next"); n.hidden = false; n.focus();
  }
  function finish() {
    var score = Q.right, total = Q.items.length, passed = score >= PASS, name = Q.name, id = Q.app.id;
    var st = status(name, id) || { tries: 0, best: 0, seen: [] };
    st.tries++; st.best = Math.max(st.best || 0, score); st.last = score; st.at = Date.now(); if (passed) st.passed = true;
    st.seen = passed ? [] : (st.seen || []).concat(Q.items.map(function (x) { return x.i; })).slice(-40);
    if (st.seen.length > Q.bank.length - LEN) st.seen = Q.items.map(function (x) { return x.i; });
    ls(key(name, id), JSON.stringify(st));
    if (window.ECGrades) ECGrades.report({ name: name, app: id, appName: Q.app.t, quiz: "Required quiz", score: score, total: total, passed: passed, kind: "required" });
    var badge = score === total ? "Mastery!" : passed ? "Passed!" : "Not yet";
    var missed = Q.items.filter(function (x) { return x.pick !== x.a; });
    shell('<span class="rq-tag">Required quiz · ' + esc(Q.app.t) + '</span><h2>' + badge + '</h2><div class="rq-big">' + score + ' / ' + total + '</div>' +
      '<p>' + (passed ? "Great job, " + esc(name) + "! Your score was sent to Mr. Echols." : "You need " + PASS + " to pass. Your score was sent to Mr. Echols. Look over the ones you missed, then try again with new questions.") + '</p>' +
      (missed.length ? '<h3 style="margin:14px 0 6px">Look over these</h3>' + missed.map(function (x) { return '<div class="rq-why"><b>' + esc(x.q) + '</b><br>Answer: ' + esc(x.o[x.a]) + '<br>' + esc(x.why || "") + '</div>'; }).join('<div style="height:8px"></div>') : "") +
      '<div class="rq-row">' + (passed ? "" : '<button class="pri" data-x="again" data-first>Try again</button>') + '<button class="' + (passed ? "pri" : "gh") + '" data-x="close"' + (passed ? " data-first" : "") + '>Close</button></div>');
    wire();
    try { if (passed && window.ECFun && ECFun.cheer) ECFun.cheer(); } catch (e) {}
  }
  function wire() {
    ov.onclick = function (e) {
      if (e.target === ov) return close();
      var b = e.target.closest("button"); if (!b) return;
      if (b.dataset.o != null) return pickAns(+b.dataset.o);
      var x = b.dataset.x;
      if (x === "close") close();
      else if (x === "go") ask();
      else if (x === "next") { try { speechSynthesis.cancel(); } catch (e2) {} Q.at++; if (Q.at >= Q.items.length) finish(); else ask(); }
      else if (x === "again") start(Q.app, Q.bank, Q.name);
      else if (x === "say") { var it = Q.items[Q.at]; say(it.q + ". " + it.o.map(function (o, k) { return "ABCD"[k] + ". " + o; }).join(". ")); }
      else if (x === "take") { var a = (window.EC_STUDENT_APPS || []).filter(function (z) { return z.id === b.dataset.id; })[0]; if (a) { if (ov) { ov.remove(); ov = null; } open(a); } }
    };
  }

  /* ---------- the button on each app ---------- */
  var pill = null, here = null;
  function refreshPill() {
    if (!pill || !here) return;
    var n = who(), st = n ? status(n, here.id) : null;
    pill.classList.toggle("ok", !!(st && st.passed));
    pill.innerHTML = '<span>Required quiz</span><small>' + (st && st.passed ? "Passed " + st.best + "/10" : st && st.tries ? "Not yet · best " + st.best + "/10" : "Not taken") + "</small>";
  }
  function addPill(app) {
    here = app;
    pill = document.createElement("button"); pill.type = "button"; pill.className = "rq-pill"; pill.setAttribute("aria-haspopup", "dialog");
    pill.addEventListener("click", function () { open(app); });
    document.body.appendChild(pill); refreshPill();
    setInterval(refreshPill, 4000);
  }

  /* ---------- My Apps: every required quiz in one list ---------- */
  function myList() {
    var n = who(), list = (window.EC_STUDENT_APPS || []);
    shell('<div class="rq-top"><h2>My required quizzes</h2><button class="gh" data-x="close">Close</button></div>' +
      (n ? "<p>Signed in as <b>" + esc(n) + "</b>. Pass each quiz with " + PASS + " of " + LEN + " or better.</p>" : "<p>Sign in with your first name on My Apps first, or start a quiz and type your name.</p>") +
      '<div class="rq-list">' + list.map(function (a) {
        if (HOOKED.indexOf(a.id) > -1) return '<div><span><b>' + esc(a.t) + '</b></span><span class="rq-s in">Quiz inside the app</span></div>';
        var st = n ? status(n, a.id) : null;
        return '<div><span><b>' + esc(a.t) + '</b> <span class="rq-s' + (st && st.passed ? " ok" : "") + '">' + (st && st.passed ? "Passed " + st.best + "/10" : st && st.tries ? "Not yet · " + st.best + "/10" : "Not taken") + '</span></span><button class="' + (st && st.passed ? "gh" : "pri") + '" data-x="take" data-id="' + esc(a.id) + '">' + (st && st.passed ? "Take again" : "Take quiz") + '</button></div>';
      }).join("") + "</div>");
    wire();
  }

  function init() {
    if (teacherPath()) return;
    apps(function (list) {
      if (/^\/my-apps\/?/.test(path())) {
        var b = document.createElement("button"); b.type = "button"; b.className = "rq-pill"; b.innerHTML = "<span>My required quizzes</span>";
        b.addEventListener("click", myList); document.body.appendChild(b); return;
      }
      var app = findApp(list);
      if (!app || HOOKED.indexOf(app.id) > -1) return;
      addPill(app);
    });
  }
  window.ECRequiredQuiz = { open: function (id) { apps(function (l) { var a = l.filter(function (x) { return x.id === id; })[0]; if (a) open(a); }); }, PASS: PASS, HOOKED: HOOKED };
  if (document.body) init(); else document.addEventListener("DOMContentLoaded", init);
})();
