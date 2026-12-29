/* ---------- Grades panel (Control Center) ----------
   Every required quiz and app quiz a student finishes is sent by shared/grades.js to the same Google Sheet
   as Teacher Watch (tab "Grades"). This panel reads it with the teacher code and shows:
   who passed which app's required quiz, every grade with the app name, and a Copy-for-spreadsheet button. */
(function () {
  var P = document.getElementById("grades"), GA = window.GateAdmin; if (!P) return;
  var G = { per: "current", all: null, rows: null, err: "", busy: false, who: "", app: "", view: "student", t: 0, gate: null, cw: "" };
  var HOOKED = ["paper-dragon", "lemonade-war", "love-amalia", "word-parts", "story-trail", "place-value-power", "check-in-challenge",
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
    if (GA && GA.load) GA.load().then(function (j) { G.gate = j || {}; period(); draw(); }, function () {});
    fetch(u + "?kind=grades&code=" + encodeURIComponent(code) + "&t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.json(); })
      .then(function (j) {
        G.busy = false;
        if (!j.ok) { G.err = j.wait ? "Too many wrong codes. Wait 10 minutes." : "The sheet did not accept that teacher code, or it still has the old script. Paste the new script (button below) and deploy a new version."; G.rows = null; }
        else { G.all = (j.rows || []).sort(function (a, b) { return b.at - a.at; }); period(); G.t = Date.now(); }
        draw();
      })
      .catch(function () { G.busy = false; G.err = "Could not reach the Grades sheet. Check that the web app was deployed with access for Anyone."; draw(); });
  }


  /* Grade periods: "current" = since the last archive, an archive's index, or "all" (archives saved in classgate.json by the Tools panel) */
  function range() { var g = G.gate || {}, A = g.archives || [];
    if (G.per === "all") return [0, Infinity];
    if (G.per !== "current" && A[+G.per]) return [A[+G.per].from || 0, A[+G.per].to];
    return [+g.gradesFrom || 0, Infinity]; }
  function period() { if (!G.all) return; var r = range(), all = G.all.filter(function (x) { return x.at >= r[0] && x.at < r[1]; });
    G.rows = all.filter(function (x) { return x.kind !== "feedback"; }); G.fb = all.filter(function (x) { return x.kind === "feedback"; }); }
  function perSel() { var g = G.gate || {}, A = g.archives || [];
    return '<label class="note" style="margin:0">Showing <select id="g-per" style="font:15px var(--ec-body);border:2px solid var(--line);border-radius:8px;padding:6px;min-height:38px">' +
      '<option value="current"' + (G.per === "current" ? " selected" : "") + '>' + (g.gradesFrom ? "Since " + esc(when(g.gradesFrom)) : "This period") + '</option>' +
      A.map(function (a, i) { return '<option value="' + i + '"' + (G.per === String(i) ? " selected" : "") + '>Archive: ' + esc(a.name) + '</option>'; }).reverse().join("") +
      '<option value="all"' + (G.per === "all" ? " selected" : "") + '>All grades ever</option></select></label>'; }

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

  /* ---------- Access: is an app open to this student, assigned to them, or not theirs? (classgate.json) ---------- */
  function first(n) { return GA && GA.first ? GA.first(n) : String(n || "").trim().split(/\s+/)[0].toLowerCase(); }
  function access(id, n) {
    var j = G.gate; if (!j) return "open";
    if (j.lockAll) return "locked";
    var s = j.apps && j.apps[id]; if (!s || !s.mode || s.mode === "open") return "open";
    if (s.mode === "locked") return "locked";
    return (s.students || []).map(first).indexOf(first(n)) > -1 ? "assigned" : "not assigned";
  }
  function tries(n, id) { var k = n.toLowerCase(); return (G.rows || []).filter(function (r) { return r.name.toLowerCase() === k && r.app === id; }).sort(function (a, b) { return a.at - b.at; }); }
  function col(p) { return p >= 80 ? "#2b8a3e" : p >= 60 ? "#e8a400" : "#c92a2a"; }
  var KEYH = '<p class="note" style="margin:4px 0 0"><span style="color:#2b8a3e">■</span> 80% or more (mastery) · <span style="color:#e8a400">■</span> 60–79% · <span style="color:#c92a2a">■</span> below 60% · the black line marks 80%. Scores are each app\'s exit ticket or required quiz.</p>';

  /* Progress chart for one student: every app they can use, best exit-ticket score, every try in order */
  function chartOne(n) {
    var rows = apps().map(function (a) { var t = tries(n, a.id), acc = access(a.id, n); return { a: a, t: t, acc: acc }; })
      .filter(function (x) { return x.t.length || x.acc === "open" || x.acc === "assigned"; });
    var taken = rows.filter(function (x) { return x.t.length; }), passed = taken.filter(function (x) { return x.t.some(function (r) { return r.passed; }); });
    var best = taken.map(function (x) { return Math.max.apply(null, x.t.map(function (r) { return r.pct; })); });
    var avg = best.length ? Math.round(best.reduce(function (a, b) { return a + b; }, 0) / best.length) : null;
    var grow = taken.filter(function (x) { return x.t.length > 1; }).map(function (x) { return x.t[x.t.length - 1].pct - x.t[0].pct; });
    var g = grow.length ? Math.round(grow.reduce(function (a, b) { return a + b; }, 0) / grow.length) : null;
    var assignedOnly = rows.filter(function (x) { return x.acc === "assigned"; }).length;
    var h = '<div style="display:flex;flex-wrap:wrap;gap:10px;margin:8px 0">' +
      [["Apps passed", passed.length + " / " + rows.length], ["Exit tickets taken", taken.length], ["Average best score", avg == null ? "–" : avg + "%"], ["Growth, first to latest try", g == null ? "–" : (g > 0 ? "+" : "") + g + " pts"], ["Assigned to " + n + " only", assignedOnly]]
        .map(function (x) { return '<div style="border:2px solid var(--line);border-radius:10px;padding:8px 12px;min-width:130px"><div class="note" style="margin:0">' + x[0] + '</div><div style="font:800 22px var(--ec-body)">' + esc(x[1]) + '</div></div>'; }).join("") + '</div>' + KEYH;
    h += '<div style="margin-top:8px">' + rows.sort(function (a, b) { return (b.t.length ? 1 : 0) - (a.t.length ? 1 : 0) || a.a.t.localeCompare(b.a.t); }).map(function (x) {
      var b = x.t.length ? Math.max.apply(null, x.t.map(function (r) { return r.pct; })) : 0;
      var dots = x.t.slice(-12).map(function (r) { return '<span title="' + esc(when(r.at) + " · " + r.score + "/" + r.total) + '" style="display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:3px;background:' + col(r.pct) + '"></span>'; }).join("");
      var tag = x.acc === "assigned" ? '<span class="tag" style="background:#fff4d6;color:#8a5a00">Assigned</span>' : x.acc === "locked" ? '<span class="tag">Locked</span>' : x.acc === "not assigned" ? '<span class="tag">Not assigned</span>' : "";
      return '<div style="display:grid;grid-template-columns:minmax(0,1.3fr) minmax(0,2fr) minmax(0,1fr);gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)">' +
        '<div style="font-size:14.5px">' + esc(x.a.t) + ' ' + tag + '</div>' +
        '<div style="position:relative;height:18px;background:#eef1f6;border-radius:6px">' + (x.t.length ? '<div style="height:100%;width:' + b + '%;background:' + col(b) + ';border-radius:6px"></div><span style="position:absolute;right:6px;top:0;font-size:12px;font-weight:700;line-height:18px">' + b + '%</span>' : '<span class="note" style="position:absolute;left:8px;top:0;line-height:18px;margin:0">Not taken yet</span>') + '<span style="position:absolute;left:80%;top:-3px;bottom:-3px;width:2px;background:#111"></span></div>' +
        '<div style="font-size:12.5px">' + (x.t.length ? dots + ' <span class="note">' + x.t.length + ' tr' + (x.t.length === 1 ? 'y' : 'ies') + '</span>' : "") + '</div></div>';
    }).join("") + '</div>';
    return h;
  }
  function viewCharts() {
    var list = students(); if (!G.cw || list.indexOf(G.cw) < 0) G.cw = "";
    var h = '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:6px"><label class="note" style="margin:0">Student <select id="g-cw" style="font:15px var(--ec-body);border:2px solid var(--line);border-radius:8px;padding:8px;min-height:40px">' +
      '<option value="">Whole class</option>' + list.map(function (n) { return '<option' + (G.cw === n ? " selected" : "") + '>' + esc(n) + '</option>'; }).join("") + '</select></label></div>';
    if (G.cw) return h + '<h3 style="margin:10px 0 0">' + esc(G.cw) + '</h3>' + chartOne(G.cw);
    /* whole class: one bar per student = share of their apps passed, plus average best score */
    h += KEYH + '<div style="margin-top:8px">' + list.map(function (n) {
      var mine = apps().filter(function (a) { var c = access(a.id, n); return c === "open" || c === "assigned" || tries(n, a.id).length; });
      var bests = mine.map(function (a) { var t = tries(n, a.id); return t.length ? Math.max.apply(null, t.map(function (r) { return r.pct; })) : null; }).filter(function (v) { return v != null; });
      var pass = bests.filter(function (v) { return v >= 80; }).length, avg = bests.length ? Math.round(bests.reduce(function (a, b) { return a + b; }, 0) / bests.length) : 0;
      return '<div style="display:grid;grid-template-columns:minmax(0,1fr) minmax(0,2.4fr) minmax(0,1.2fr);gap:10px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)">' +
        '<button class="btn gh" data-cw="' + esc(n) + '" style="min-height:32px;padding:4px 10px;justify-self:start">' + esc(n) + '</button>' +
        '<div style="position:relative;height:18px;background:#eef1f6;border-radius:6px">' + (bests.length ? '<div style="height:100%;width:' + avg + '%;background:' + col(avg) + ';border-radius:6px"></div><span style="position:absolute;right:6px;top:0;font-size:12px;font-weight:700;line-height:18px">' + avg + '% avg</span>' : '<span class="note" style="position:absolute;left:8px;line-height:18px;margin:0">No exit tickets yet</span>') + '<span style="position:absolute;left:80%;top:-3px;bottom:-3px;width:2px;background:#111"></span></div>' +
        '<div class="note" style="margin:0">' + pass + ' of ' + mine.length + ' apps mastered · ' + bests.length + ' taken</div></div>';
    }).join("") + '</div><p class="note">Tap a name to see that student\'s chart for every app.</p>';
    return h;
  }
  /* Data sheet: every student × every student app, with assignment status */
  function cellOf(n, a) {
    var t = tries(n, a.id), c = access(a.id, n);
    if (t.length) { var b = Math.max.apply(null, t.map(function (r) { return r.pct; })); return { v: b + "%", txt: b + "%", bg: b >= 80 ? "#d3f9d8" : b >= 60 ? "#fff3bf" : "#ffe3e3" }; }
    if (c === "open" || c === "assigned") return { v: c === "assigned" ? "A" : "–", txt: c === "assigned" ? "Assigned, not taken" : "Open, not taken", bg: c === "assigned" ? "#fff4d6" : "" };
    return { v: "·", txt: c === "locked" ? "Locked" : "Not assigned", bg: "#f1f3f5" };
  }
  function viewSheet() {
    var L = apps(), S = students();
    var h = '<p class="note" style="margin:6px 0 0">Every student app, for every student. A number is the best exit-ticket or quiz score. <b>A</b> = assigned, not taken · <b>–</b> = open, not taken · <b>·</b> = locked or not assigned to that student.</p>' +
      '<div style="overflow:auto;max-height:70vh;border:1px solid var(--line);border-radius:8px;margin-top:6px"><table style="border-collapse:collapse;font-size:13px"><thead><tr><th style="position:sticky;left:0;top:0;z-index:2;background:var(--card,#fff);padding:6px 8px;text-align:left;border-bottom:2px solid var(--line)">Student</th>' +
      L.map(function (a) { return '<th title="' + esc(a.t) + '" style="position:sticky;top:0;background:var(--card,#fff);padding:6px 4px;border-bottom:2px solid var(--line);writing-mode:vertical-rl;transform:rotate(180deg);height:150px;font-weight:600;white-space:nowrap">' + esc(a.t) + '</th>'; }).join("") + '</tr></thead><tbody>' +
      S.map(function (n) { return '<tr><td style="position:sticky;left:0;background:var(--card,#fff);padding:5px 8px;border-bottom:1px solid var(--line);font-weight:700;white-space:nowrap">' + esc(n) + '</td>' +
        L.map(function (a) { var c = cellOf(n, a); return '<td title="' + esc(a.t + ": " + c.txt) + '" style="text-align:center;padding:5px 4px;border-bottom:1px solid var(--line);background:' + (c.bg || "transparent") + ';min-width:38px">' + esc(c.v) + '</td>'; }).join("") + '</tr>'; }).join("") +
      '</tbody></table></div><div class="links" style="display:flex;gap:8px;margin-top:8px"><button class="btn gh" id="g-sheetcsv">Copy the data sheet for a spreadsheet</button></div>';
    return h;
  }
  function sheetCsv() {
    var L = apps(), out = [["Student"].concat(L.map(function (a) { return a.t; }))];
    students().forEach(function (n) { out.push([n].concat(L.map(function (a) { var c = cellOf(n, a); return /%$/.test(c.v) ? c.v : c.txt; }))); });
    return out.map(function (r) { return r.map(function (c) { c = String(c); return /[\t\n"]/.test(c) ? '"' + c.replace(/"/g, '""') + '"' : c; }).join("\t"); }).join("\n");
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
      '<p class="note" style="margin:0">Every student app has a <b>required quiz</b> (' + ((G.gate && G.gate.quiz && G.gate.quiz.len) || 10) + ' questions, ' + ((G.gate && G.gate.quiz && G.gate.quiz.pass) || 8) + ' to pass). Apps with their own quiz send that score instead. Each score arrives here with the student\'s name and the app name.</p>';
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
      '<button class="btn ' + (G.view === "charts" ? "pri" : "gh") + '" data-v="charts">📊 Progress charts</button>' +
      '<button class="btn ' + (G.view === "sheet" ? "pri" : "gh") + '" data-v="sheet">Data sheet: all apps</button>' +
      '<button class="btn ' + (G.view === "feedback" ? "pri" : "gh") + '" data-v="feedback">Feedback' + (G.fb && G.fb.length ? " (" + G.fb.length + ")" : "") + '</button>' +
      '<button class="btn gh" id="g-ref">' + (G.busy ? "Loading…" : "Refresh") + '</button>' +
      '<button class="btn gh" id="g-csv"' + (n ? "" : " disabled") + '>Copy for a spreadsheet</button>' +
      '<button class="btn gh" id="g-copyrq">Copy the new sheet script</button></div>' +
      '<div style="margin-top:6px">' + perSel() + '</div>' + (G.t ? '<p class="note" style="margin:0">Updated ' + esc(when(G.t)) + '. Refreshes every minute.</p>' : "");
    if (G.err) h += '<p class="note" style="color:#a83226;font-weight:700">' + esc(G.err) + '</p>';
    if (G.rows) h += G.view === "charts" ? viewCharts() : G.view === "sheet" ? viewSheet() : G.view === "feedback" ? viewFeedback() : G.view === "app" ? viewApp() : G.who ? viewOne(G.who) : viewStudents();
    P.innerHTML = h;
  }
  P.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.v) { G.view = b.dataset.v; G.who = ""; draw(); }
    else if (b.dataset.who != null) { G.who = b.dataset.who; G.view = "student"; draw(); }
    else if (b.dataset.cw != null) { G.cw = b.dataset.cw; draw(); }
    else if (b.id === "g-sheetcsv") navigator.clipboard.writeText(sheetCsv()).then(function () { toast("Data sheet copied. Paste into Google Sheets."); }, function () { toast("Could not copy. Try again."); });
    else if (b.id === "g-ref") fetchRows();
    else if (b.id === "g-csv") navigator.clipboard.writeText(csv()).then(function () { toast("Copied. Paste into Google Sheets or Excel."); }, function () { toast("Could not copy. Try again."); });
    else if (b.id === "g-copyrq") fetch("/control/teacher-watch/Code.gs", { cache: "no-store" }).then(function (r) { return r.text(); }).then(function (t) { return navigator.clipboard.writeText(t); })
      .then(function () { toast("Script copied. In Apps Script: paste, Save, then Deploy → Manage deployments → New version."); }, function () { window.open("/control/teacher-watch/Code.gs", "_blank", "noopener"); });
  });
  P.addEventListener("change", function (e) { if (e.target.id === "g-app") { G.app = e.target.value; draw(); } else if (e.target.id === "g-cw") { G.cw = e.target.value; draw(); } else if (e.target.id === "g-per") { G.per = e.target.value; period(); draw(); } });
  window.ECGradesPanel = { period: function (v) { G.per = String(v); period(); draw(); }, refresh: function () { if (GA && GA.load && G.rows) GA.load().then(function (j) { G.gate = j || {}; period(); draw(); }); draw(); if (C().code() && C().url() && !G.rows) fetchRows(); } };
  setInterval(function () { if (C().code() && C().url() && !document.hidden) fetchRows(); }, 60000);
  draw();
})();
