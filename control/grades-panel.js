/* ---------- Grades panel (Control Center) ----------
   Every required quiz and app quiz a student finishes is sent by shared/grades.js to the same Google Sheet
   as Teacher Watch (tab "Grades"). This panel reads it with the teacher code and shows:
   who passed which app's required quiz, every grade with the app name, and a Copy-for-spreadsheet button. */
(function () {
  var P = document.getElementById("grades"), GA = window.GateAdmin; if (!P) return;
  var G = { rows: null, err: "", busy: false, who: "", app: "", view: "student", t: 0 };
  var HOOKED = ["lemonade-war", "love-amalia", "word-parts", "story-trail", "place-value-power", "check-in-challenge",
    "reading-level-check", "math-test-prep-4", "math-test-prep-5", "fraction-summit", "water-cycle-practice", "weather-watchers", "science-moy-review", "science-showdown", "multiply-divide-showdown", "canyon-reef", "measure-convert"];
  function C() { return window.ECCtl || { url: function () { return ""; }, code: function () { return ""; }, setCode: function () {}, roster: function () { return []; } }; }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toast(t) { var e = document.getElementById("toast"); if (!e) return; e.textContent = t; e.classList.add("on"); setTimeout(function () { e.classList.remove("on"); }, 2600); }
  function when(t) { try { return new Date(t).toLocaleString([], { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" }); } catch (e) { return ""; } }
  function apps() { return (window.EC_STUDENT_APPS || []); }
  function appName(id, fallback) { var a = apps().filter(function (x) { return x.id === id; })[0]; return a ? a.t : (fallback || id); }
  var TD = 'style="padding:6px 8px;border-bottom:1px solid var(--line);vertical-align:top"', TH = 'style="padding:6px 8px;text-align:left;border-bottom:2px solid var(--line);white-space:nowrap"';

  function fetchRows() {
    var u = C().url(), code = C().code();
    if (!u || !code || G.busy) return;
    G.busy = true; G.err = ""; draw();
    fetch(u + "?kind=grades&code=" + encodeURIComponent(code) + "&t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.json(); })
      .then(function (j) {
        G.busy = false;
        if (!j.ok) { G.err = j.wait ? "Too many wrong codes. Wait 10 minutes." : "The sheet did not accept that teacher code, or it still has the old script. Paste the new script (button below) and deploy a new version."; G.rows = null; }
        else { var all = (j.rows || []).sort(function (a, b) { return b.at - a.at; }); G.rows = all.filter(function (r) { return r.kind !== "feedback"; }); G.fb = all.filter(function (r) { return r.kind === "feedback"; }); G.t = Date.now(); }
        draw();
      })
      .catch(function () { G.busy = false; G.err = "Could not reach the Grades sheet. Check that the web app was deployed with access for Anyone."; draw(); });
  }

  /* best required-quiz result per student per app */
  function bestMap() {
    var m = {};
    (G.rows || []).forEach(function (r) {
      var k = r.name.toLowerCase() + "|" + r.app, b = m[k];
      if (!b || r.pct > b.pct) m[k] = r;
    });
    return m;
  }
  function students() {
    var set = {}, out = [];
    C().roster().forEach(function (n) { if (!/^(guest|demo)$/i.test(n)) { set[n.toLowerCase()] = 1; out.push(n); } });
    (G.rows || []).forEach(function (r) { if (!set[r.name.toLowerCase()]) { set[r.name.toLowerCase()] = 1; out.push(r.name); } });
    return out.sort(function (a, b) { return a.localeCompare(b); });
  }

  function viewStudents() {
    var m = bestMap(), list = apps(), total = list.length;
    var h = '<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:14.5px"><thead><tr><th ' + TH + '>Student</th><th ' + TH + '>Apps passed</th><th ' + TH + '>Quizzes taken</th><th ' + TH + '>Average</th><th ' + TH + '>Still to pass</th></tr></thead><tbody>';
    students().forEach(function (n) {
      var key = n.toLowerCase(), passed = 0, taken = 0, sum = 0, todo = [];
      list.forEach(function (a) { var r = m[key + "|" + a.id]; if (r) { taken++; sum += r.pct; if (r.passed) passed++; else todo.push(a.t); } else todo.push(a.t); });
      h += '<tr><td ' + TD + '><button class="btn gh" data-who="' + esc(n) + '" style="min-height:32px;padding:5px 10px">' + esc(n) + '</button></td><td ' + TD + '><b>' + passed + '</b> / ' + total + '</td><td ' + TD + '>' + taken + '</td><td ' + TD + '>' + (taken ? Math.round(sum / taken) + "%" : "–") + '</td><td ' + TD + '><span class="note">' + (todo.length === total ? "None started" : esc(todo.slice(0, 4).join(", ")) + (todo.length > 4 ? " +" + (todo.length - 4) + " more" : "")) + '</span></td></tr>';
    });
    return h + "</tbody></table></div>";
  }
  function viewOne(n) {
    var m = bestMap(), key = n.toLowerCase();
    var mine = (G.rows || []).filter(function (r) { return r.name.toLowerCase() === key; });
    var h = '<div class="mrow"><h3 style="margin:0">' + esc(n) + '</h3><button class="btn gh" data-who="" style="min-height:32px">All students</button></div>' +
      '<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:14.5px"><thead><tr><th ' + TH + '>App</th><th ' + TH + '>Kind</th><th ' + TH + '>Best score</th><th ' + TH + '>Status</th></tr></thead><tbody>';
    apps().forEach(function (a) {
      var r = m[key + "|" + a.id], kind = HOOKED.indexOf(a.id) > -1 ? "Quiz inside the app" : "Required quiz";
      h += '<tr><td ' + TD + '>' + esc(a.t) + '</td><td ' + TD + '><span class="note">' + kind + '</span></td><td ' + TD + '>' + (r ? r.score + " / " + r.total + " (" + r.pct + "%)" : "–") + '</td><td ' + TD + '>' +
        (r ? (r.passed ? '<span class="tag" style="background:#d3f9d8;color:#1b5e29">Passed</span>' : '<span class="tag" style="background:#fff3bf;color:#7a5b00">Not yet</span>') : '<span class="tag">Not taken</span>') + '</td></tr>';
    });
    h += '</tbody></table></div><h3 style="margin:10px 0 0">Every try</h3>' + list(mine);
    return h;
  }
  function list(rows) {
    if (!rows.length) return '<p class="note">No grades yet.</p>';
    return '<div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:14px"><thead><tr><th ' + TH + '>When</th><th ' + TH + '>Student</th><th ' + TH + '>App</th><th ' + TH + '>Quiz</th><th ' + TH + '>Score</th><th ' + TH + '>Passed</th></tr></thead><tbody>' +
      rows.slice(0, 300).map(function (r) {
        return '<tr><td ' + TD + '>' + esc(when(r.at)) + '</td><td ' + TD + '>' + esc(r.name) + '</td><td ' + TD + '>' + esc(r.appName || appName(r.app)) + '</td><td ' + TD + '>' + esc(r.quiz) + '</td><td ' + TD + '>' + r.score + " / " + r.total + " (" + r.pct + "%)" + '</td><td ' + TD + '>' + (r.passed ? "Yes" : "No") + '</td></tr>';
      }).join("") + "</tbody></table></div>";
  }
  function viewApp() {
    var rows = (G.rows || []).filter(function (r) { return !G.app || r.app === G.app; });
    var opts = '<option value="">All apps</option>' + apps().map(function (a) { return '<option value="' + esc(a.id) + '"' + (G.app === a.id ? " selected" : "") + '>' + esc(a.t) + '</option>'; }).join("");
    return '<label class="note">App <select id="g-app" style="font:15px var(--ec-body);border:2px solid var(--line);border-radius:8px;padding:8px;min-height:40px;max-width:100%">' + opts + '</select></label>' + list(rows);
  }
  /* student feedback (shared/feedback.js): quiz text "Enjoyed 4/5 · Helped 3/5 · note" */
  function fbParse(r) { var m = /Enjoyed (\d)\/5 · Helped (\d)\/5(?: · (.*))?/.exec(r.quiz || ""); return m ? { e: +m[1], h: +m[2], note: m[3] || "" } : null; }
  function viewFeedback() {
    var rows = (G.fb || []).map(function (r) { var f = fbParse(r); return f ? { r: r, f: f } : null; }).filter(Boolean);
    if (!rows.length) return '<p class="note">No feedback yet. Students tap the <b>Feedback</b> tab on the right side of any app, and they are invited after finishing a quiz.</p>';
    /* newest answer per student per app counts */
    var latest = {}; rows.forEach(function (x) { var k = x.r.name.toLowerCase() + "|" + x.r.app; if (!latest[k]) latest[k] = x; });
    var by = {}; Object.keys(latest).forEach(function (k) { var x = latest[k], a = x.r.app; (by[a] = by[a] || { n: 0, e: 0, h: 0, name: x.r.appName || appName(a) }); by[a].n++; by[a].e += x.f.e; by[a].h += x.f.h; });
    var face = function (v) { return ["", "😞", "🙁", "😐", "🙂", "🤩"][Math.round(v)] || ""; };
    var h = '<p class="note" style="margin:0">Averages use each student\'s newest answer per app. 5 = loved it / helped very much.</p><div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:14.5px"><thead><tr><th ' + TH + '>App</th><th ' + TH + '>Students</th><th ' + TH + '>Enjoyed it</th><th ' + TH + '>Helped them learn</th></tr></thead><tbody>' +
      Object.keys(by).sort(function (a, b) { return by[b].n - by[a].n; }).map(function (a) { var x = by[a], e = x.e / x.n, hh = x.h / x.n;
        return '<tr><td ' + TD + '>' + esc(x.name) + '</td><td ' + TD + '>' + x.n + '</td><td ' + TD + '>' + face(e) + ' ' + e.toFixed(1) + ' / 5</td><td ' + TD + '>' + face(hh) + ' ' + hh.toFixed(1) + ' / 5</td></tr>'; }).join("") + '</tbody></table></div>';
    h += '<h3 style="margin:10px 0 0">Every answer</h3><div style="overflow-x:auto"><table style="border-collapse:collapse;width:100%;font-size:14px"><thead><tr><th ' + TH + '>When</th><th ' + TH + '>Student</th><th ' + TH + '>App</th><th ' + TH + '>Enjoyed</th><th ' + TH + '>Helped</th><th ' + TH + '>Note</th></tr></thead><tbody>' +
      rows.slice(0, 400).map(function (x) { return '<tr><td ' + TD + '>' + esc(when(x.r.at)) + '</td><td ' + TD + '>' + esc(x.r.name) + '</td><td ' + TD + '>' + esc(x.r.appName || appName(x.r.app)) + '</td><td ' + TD + '>' + face(x.f.e) + ' ' + x.f.e + '/5</td><td ' + TD + '>' + face(x.f.h) + ' ' + x.f.h + '/5</td><td ' + TD + '>' + esc(x.f.note) + '</td></tr>'; }).join("") + '</tbody></table></div>';
    return h;
  }
  function csv() {
    var rows = [["When", "Student", "App", "Quiz", "Score", "Out of", "Percent", "Passed", "Kind"]].concat((G.rows || []).map(function (r) {
      return [new Date(r.at).toLocaleString(), r.name, r.appName || appName(r.app), r.quiz, r.score, r.total, r.pct, r.passed ? "Yes" : "No", r.kind];
    }));
    return rows.map(function (r) { return r.map(function (c) { c = String(c); return /[\t\n"]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join("\t"); }).join("\n");
  }

  function draw() {
    var u = C().url(), code = C().code(), n = G.rows ? G.rows.length : 0;
    var h = '<div class="mrow"><h2>Grades</h2>' + (n ? '<span class="tag">' + n + ' quiz results</span>' : "") + '</div>' +
      '<p class="note" style="margin:0">Every student app has a <b>required quiz</b> (10 questions, 8 to pass). Apps with their own quiz send that score instead. Each score arrives here with the student\'s name and the app name.</p>';
    if (!u) { P.innerHTML = h + '<p style="margin:8px 0 0"><b>Not connected yet.</b> Grades use the same Google Sheet as <b>Teacher-code watch</b> below. Follow the set-up steps there once and grades start arriving. <a href="/control/teacher-watch/Code.gs" target="_blank" rel="noopener">View the script</a></p>'; return; }
    if (!code) {
      P.innerHTML = h + '<form class="row" id="g-cf" style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap"><input id="g-code" type="password" autocomplete="off" placeholder="Teacher code" aria-label="Teacher code" style="font:15px var(--ec-body);border:2px solid var(--line);border-radius:8px;padding:9px 10px;min-width:0"><button class="btn pri" type="submit">Show grades</button></form><p class="note" id="g-msg" style="margin:4px 0 0">' + esc(G.err) + '</p>';
      P.querySelector("#g-cf").onsubmit = function (e) {
        e.preventDefault(); var v = P.querySelector("#g-code").value; if (!v) return;
        var ok = GA && GA.checkCode ? GA.checkCode(v) : Promise.resolve("ok");
        ok.then(function (r) { if (r === "ok") { C().setCode(v); fetchRows(); } else { G.err = r === "wait" ? "Too many tries. Wait 10 minutes." : "That code is not right."; draw(); } });
      };
      return;
    }
    h += '<div class="links" style="display:flex;gap:8px;flex-wrap:wrap">' +
      '<button class="btn ' + (G.view === "student" ? "pri" : "gh") + '" data-v="student">By student</button>' +
      '<button class="btn ' + (G.view === "app" ? "pri" : "gh") + '" data-v="app">By app</button>' +
      '<button class="btn ' + (G.view === "feedback" ? "pri" : "gh") + '" data-v="feedback">Feedback' + (G.fb && G.fb.length ? " (" + G.fb.length + ")" : "") + '</button>' +
      '<button class="btn gh" id="g-ref">' + (G.busy ? "Loading…" : "Refresh") + '</button>' +
      '<button class="btn gh" id="g-csv"' + (n ? "" : " disabled") + '>Copy for a spreadsheet</button>' +
      '<button class="btn gh" id="g-copyrq">Copy the new sheet script</button></div>' +
      (G.t ? '<p class="note" style="margin:0">Updated ' + esc(when(G.t)) + '. Refreshes every minute.</p>' : "");
    if (G.err) h += '<p class="note" style="color:#a83226;font-weight:700">' + esc(G.err) + '</p>';
    if (G.rows) h += G.view === "feedback" ? viewFeedback() : G.view === "app" ? viewApp() : G.who ? viewOne(G.who) : viewStudents();
    P.innerHTML = h;
  }
  P.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.v) { G.view = b.dataset.v; G.who = ""; draw(); }
    else if (b.dataset.who != null) { G.who = b.dataset.who; G.view = "student"; draw(); }
    else if (b.id === "g-ref") fetchRows();
    else if (b.id === "g-csv") navigator.clipboard.writeText(csv()).then(function () { toast("Copied. Paste into Google Sheets or Excel."); }, function () { toast("Could not copy. Try again."); });
    else if (b.id === "g-copyrq") fetch("/control/teacher-watch/Code.gs", { cache: "no-store" }).then(function (r) { return r.text(); }).then(function (t) { return navigator.clipboard.writeText(t); })
      .then(function () { toast("Script copied. In Apps Script: paste, Save, then Deploy → Manage deployments → New version."); }, function () { window.open("/control/teacher-watch/Code.gs", "_blank", "noopener"); });
  });
  P.addEventListener("change", function (e) { if (e.target.id === "g-app") { G.app = e.target.value; draw(); } });
  window.ECGradesPanel = { refresh: function () { draw(); if (C().code() && C().url() && !G.rows) fetchRows(); } };
  setInterval(function () { if (C().code() && C().url() && !document.hidden) fetchRows(); }, 60000);
  draw();
})();
