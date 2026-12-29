/* ---------- Tools panel (Control Center) ----------
   Four easy tools, all behind the teacher code:
   1. Update any app: pick an app, type the change, and Claude opens with the request filled in.
   2. Rename an app: change its name and description. Saved in /classgate.json ("names"), shown in Control Center and My Apps.
   3. Quick settings: required quiz length and passing score ("quiz"), used by shared/required-quiz.js.
   4. Archive grades: closes the current grading period ("archives", "gradesFrom"). Nothing is deleted from the Grades sheet;
      the Grades panel and charts start fresh, and each archive can still be opened there. */
(function () {
  var P = document.getElementById("toolsp"), GA = window.GateAdmin; if (!P || !GA) return;
  var T = { tab: "update", gate: null, msg: "", busy: false, app: "", ren: "" };
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function toast(t) { var e = document.getElementById("toast"); if (!e) return; e.textContent = t; e.classList.add("on"); setTimeout(function () { e.classList.remove("on"); }, 3000); }
  function when(t) { try { return new Date(t).toLocaleDateString([], { month: "short", day: "numeric", year: "numeric" }); } catch (e) { return ""; } }
  function apps() { return (window.EC_APPS || []).filter(function (a) { return a.s !== "tool" || a.where === "site"; }); }
  function gid(a) { return window.EC_GATE_ID ? window.EC_GATE_ID(a) : null; }
  function siteApps() { return (window.EC_APPS || []).filter(function (a) { return gid(a); }); }
  var IN = 'style="font:15px var(--ec-body);border:2px solid var(--line);border-radius:8px;padding:9px 10px;width:100%;max-width:640px;background:#fff;color:inherit"';

  function load() { return GA.load().then(function (j) { T.gate = j || {}; draw(); }); }
  /* save only the keys this panel changes, on top of the newest settings */
  function save(ch, ok) {
    if (T.busy) return; T.busy = true; T.msg = "Saving…"; draw();
    GA.load().then(function (j) { j = j || {}; Object.keys(ch).forEach(function (k) { if (ch[k] == null) delete j[k]; else j[k] = ch[k]; }); T.gate = j; return GA.save(j); })
      .then(function () { T.busy = false; T.msg = ok + " It goes live in about a minute."; toast("Saved."); if (window.EC_TOOLS_SAVED) window.EC_TOOLS_SAVED(ch); draw(); })
      .catch(function (e) { T.busy = false;
        var m = e && e.message;
        if (m === "nokey") { T.msg = 'This computer needs your GitHub key once. <a href="/control/assign/#key" target="_blank" rel="noopener">Add it</a>, then press Save again. Or <a href="' + esc(GA.claudeURL(T.gate)) + '" target="_blank" rel="noopener">send the change to Claude</a>.'; }
        else if (m === "conflict") T.msg = "Someone saved settings at the same moment. Press Save again.";
        else if (m === "key") T.msg = 'Your GitHub key was not accepted. <a href="/control/assign/#key" target="_blank" rel="noopener">Add a new key</a>.';
        else T.msg = "Could not save. Check your internet connection and try again.";
        draw(); });
  }

  function vUpdate() {
    var L = apps();
    return '<p class="note" style="margin:0 0 8px">Pick an app and type what you want changed, in your own words. Claude opens with the request filled in; press Send and it makes the change, tests it and pushes it live.</p>' +
      '<label class="note" for="tp-app">App</label><select id="tp-app" ' + IN + '>' + L.map(function (a, i) { return '<option value="' + i + '"' + (String(i) === T.app ? " selected" : "") + '>' + esc(a.t) + '</option>'; }).join("") + '</select>' +
      '<label class="note" for="tp-chg" style="display:block;margin-top:8px">What should change?</label><textarea id="tp-chg" rows="4" ' + IN + ' placeholder="Example: add 5 more questions to the quiz, and make the Next button bigger"></textarea>' +
      '<div class="links" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn pri" id="tp-go">Send to Claude</button><button class="btn gh" id="tp-copy">Copy the request</button></div>';
  }
  function updText() {
    var a = apps()[+(P.querySelector("#tp-app") || {}).value || 0], c = ((P.querySelector("#tp-chg") || {}).value || "").trim();
    var where = a.where === "site" ? "on my GitHub Pages site derwood67.github.io (" + location.origin + a.u + ")" : a.where === "claude" ? "(my claude.ai artifact " + a.u + ")" : "(my private app; it is a claude.ai artifact)";
    return "Update my classroom app \"" + a.t + "\" " + where + ". Keep everything else the same, test it, then push it live.\n\nChange: " + c;
  }
  function vRename() {
    var L = siteApps(), N = (T.gate && T.gate.names) || {}, i = T.ren === "" ? 0 : +T.ren, a = L[i] || L[0]; if (!a) return '<p class="note">No apps found.</p>';
    var id = gid(a), o = N[id] || {}, orig = a._t || a.t, origD = a._d || a.d;
    return '<p class="note" style="margin:0 0 8px">Change what students and you see for an app: its name and its description in Control Center and My Apps. The app itself and its link stay the same.</p>' +
      '<label class="note" for="tp-ren">App</label><select id="tp-ren" ' + IN + '>' + L.map(function (x, k) { return '<option value="' + k + '"' + (k === i ? " selected" : "") + '>' + esc(x.t) + (N[gid(x)] ? " (renamed)" : "") + '</option>'; }).join("") + '</select>' +
      '<label class="note" for="tp-t" style="display:block;margin-top:8px">Name</label><input id="tp-t" maxlength="80" ' + IN + ' value="' + esc(o.t || orig) + '">' +
      '<label class="note" for="tp-d" style="display:block;margin-top:8px">Description</label><textarea id="tp-d" rows="4" maxlength="600" ' + IN + '>' + esc(o.d || origD || "") + '</textarea>' +
      '<div class="links" style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn pri" id="tp-rsave">Save</button>' + (N[id] ? '<button class="btn gh" id="tp-rreset">Go back to the original</button>' : "") + '</div>' +
      (N[id] ? '<p class="note" style="margin:6px 0 0">Original name: ' + esc(orig) + '</p>' : "");
  }
  function vQuiz() {
    var q = (T.gate && T.gate.quiz) || { len: 10, pass: 8 };
    var lens = [5, 8, 10, 12, 15, 20], opts = function (n, v) { var h = ""; for (var k = 1; k <= n; k++) h += '<option' + (k === v ? " selected" : "") + '>' + k + '</option>'; return h; };
    return '<p class="note" style="margin:0 0 8px">Settings for the <b>required quiz</b> in every student app. Apps that have their own quiz keep their own rules.</p>' +
      '<div style="display:flex;flex-wrap:wrap;gap:16px"><label class="note">Questions per quiz<br><select id="tp-len" ' + IN.replace("width:100%;", "") + '>' + lens.map(function (n) { return '<option' + (n === q.len ? " selected" : "") + '>' + n + '</option>'; }).join("") + '</select></label>' +
      '<label class="note">Right answers needed to pass<br><select id="tp-pass" ' + IN.replace("width:100%;", "") + '>' + opts(q.len, q.pass) + '</select></label></div>' +
      '<p class="note" id="tp-qpct" style="margin:6px 0 0">' + Math.round(q.pass / q.len * 100) + '% to pass.</p>' +
      '<div class="links" style="margin-top:8px"><button class="btn pri" id="tp-qsave">Save quick settings</button></div>' +
      '<p class="note" style="margin:10px 0 0">Lock all, Pause everyone and Kick out are in the panels above and below.</p>';
  }
  function vArchive() {
    var g = T.gate || {}, A = g.archives || [], from = +g.gradesFrom || 0;
    return '<p class="note" style="margin:0 0 8px">At the end of a quarter, archive the grades. The Grades panel, progress charts and data sheet then start fresh. Nothing is deleted: every archive stays in the Grades panel (choose it under <b>Showing</b>), and the Google Sheet keeps every row.</p>' +
      '<p style="margin:0 0 8px">Current period: <b>' + (from ? "since " + esc(when(from)) : "all grades so far") + '</b></p>' +
      '<label class="note" for="tp-an">Name for this archive</label><input id="tp-an" maxlength="60" ' + IN + ' value="' + esc("Grades through " + when(Date.now())) + '">' +
      '<div class="links" style="margin-top:8px"><button class="btn pri" id="tp-arc">Archive and start fresh</button></div>' +
      '<div id="tp-conf"></div>' +
      (A.length ? '<h3 style="margin:14px 0 4px">Archives</h3>' + A.map(function (a, i) { return '<div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center;padding:6px 0;border-bottom:1px solid var(--line)"><b>' + esc(a.name) + '</b><span class="note" style="margin:0">' + (a.from ? esc(when(a.from)) : "start") + ' – ' + esc(when(a.to)) + '</span><button class="btn gh" data-view="' + i + '" style="min-height:34px">Open in Grades</button></div>'; }).reverse().join("") : "");
  }

  function draw() {
    var h = '<div class="mrow"><h2>Update apps, quick settings and archive</h2></div>';
    if (!GA.teacher()) {
      P.innerHTML = h + '<form id="tp-cf" style="display:flex;gap:8px;flex-wrap:wrap"><input id="tp-code" type="password" autocomplete="off" placeholder="Teacher code" aria-label="Teacher code" ' + IN.replace("width:100%;max-width:640px;", "max-width:220px;") + '><button class="btn pri" type="submit">Open tools</button></form><p class="note" id="tp-cm" style="margin:4px 0 0">' + esc(T.msg) + '</p>';
      P.querySelector("#tp-cf").onsubmit = function (e) { e.preventDefault(); GA.checkCode(P.querySelector("#tp-code").value).then(function (r) { if (r === "ok") { T.msg = ""; load(); } else { T.msg = r === "wait" ? "Too many tries. Wait 10 minutes." : "That code is not right."; draw(); } }); };
      return;
    }
    var tabs = [["update", "✎ Update any app"], ["rename", "Rename an app"], ["quiz", "Quick settings"], ["archive", "🗄 Archive grades"]];
    h += '<div class="links" role="tablist" style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px">' + tabs.map(function (t) { return '<button class="btn ' + (T.tab === t[0] ? "pri" : "gh") + '" role="tab" aria-selected="' + (T.tab === t[0]) + '" data-tt="' + t[0] + '">' + t[1] + '</button>'; }).join("") + '</div>';
    if (!T.gate) { P.innerHTML = h + '<p class="note">Loading settings…</p>'; return; }
    h += T.tab === "update" ? vUpdate() : T.tab === "rename" ? vRename() : T.tab === "quiz" ? vQuiz() : vArchive();
    if (T.msg && T.tab !== "update") h += '<p class="note" style="margin:8px 0 0;font-weight:700">' + T.msg + '</p>';
    var keep = P.querySelector("#tp-chg"), kv = keep ? keep.value : "";
    P.innerHTML = h;
    var c2 = P.querySelector("#tp-chg"); if (c2 && kv) c2.value = kv;
  }

  P.addEventListener("click", function (e) {
    var b = e.target.closest("button"); if (!b) return;
    if (b.dataset.tt) { T.tab = b.dataset.tt; T.msg = ""; draw(); return; }
    if (b.id === "tp-go") { if (!(P.querySelector("#tp-chg").value || "").trim()) { toast("Type the change first."); return; } window.open("https://claude.ai/new?q=" + encodeURIComponent(updText()), "_blank", "noopener"); toast("Claude opened with your request. Press Send there."); }
    else if (b.id === "tp-copy") navigator.clipboard.writeText(updText()).then(function () { toast("Copied. Paste it into Claude."); }, function () { toast("Could not copy."); });
    else if (b.id === "tp-rsave" || b.id === "tp-rreset") {
      var L = siteApps(), a = L[T.ren === "" ? 0 : +T.ren], id = gid(a), N = JSON.parse(JSON.stringify((T.gate && T.gate.names) || {}));
      if (b.id === "tp-rreset") delete N[id];
      else { var t = P.querySelector("#tp-t").value.trim(), d = P.querySelector("#tp-d").value.trim(); if (!t) { toast("The name can't be empty."); return; }
        var e2 = {}; if (t !== (a._t || a.t)) e2.t = t; if (d !== (a._d || a.d || "")) e2.d = d; if (e2.t || e2.d) N[id] = e2; else delete N[id]; }
      save({ names: Object.keys(N).length ? N : null }, b.id === "tp-rreset" ? "Back to the original name." : "Name saved.");
    }
    else if (b.id === "tp-qsave") { var len = +P.querySelector("#tp-len").value, pass = Math.min(len, +P.querySelector("#tp-pass").value); save({ quiz: { len: len, pass: pass } }, "Quick settings saved: " + pass + " of " + len + " to pass."); }
    else if (b.id === "tp-arc") {
      P.querySelector("#tp-conf").innerHTML = '<div class="note" style="margin-top:8px;padding:10px;border:2px solid #e8a400;border-radius:10px"><b>Archive now?</b> The Grades panel, charts and data sheet will start fresh from today. The old grades stay in this archive. <div style="display:flex;gap:8px;margin-top:8px"><button class="btn pri" id="tp-arcyes">Yes, archive</button><button class="btn gh" id="tp-arcno">Cancel</button></div></div>';
    }
    else if (b.id === "tp-arcno") P.querySelector("#tp-conf").innerHTML = "";
    else if (b.id === "tp-arcyes") {
      var g = T.gate || {}, now = Date.now(), A = (g.archives || []).slice(), nm = (P.querySelector("#tp-an").value || "").trim() || ("Grades through " + when(now));
      A.push({ name: nm, from: +g.gradesFrom || 0, to: now });
      save({ archives: A, gradesFrom: now }, "Archived as \"" + esc(nm) + "\". Grades now start fresh.");
    }
    else if (b.dataset.view != null) { if (window.ECGradesPanel && ECGradesPanel.period) ECGradesPanel.period(b.dataset.view); var gp = document.getElementById("grades"); if (gp) gp.scrollIntoView({ behavior: "smooth" }); }
  });
  P.addEventListener("change", function (e) {
    if (e.target.id === "tp-app") T.app = e.target.value;
    else if (e.target.id === "tp-ren") { T.ren = e.target.value; T.msg = ""; draw(); }
    else if (e.target.id === "tp-len") { var len = +e.target.value, s = P.querySelector("#tp-pass"), cur = Math.min(len, +s.value || Math.ceil(len * .8)), h = ""; for (var k = 1; k <= len; k++) h += '<option' + (k === cur ? " selected" : "") + '>' + k + '</option>'; s.innerHTML = h; P.querySelector("#tp-qpct").textContent = Math.round(cur / len * 100) + "% to pass."; }
    else if (e.target.id === "tp-pass") P.querySelector("#tp-qpct").textContent = Math.round(+e.target.value / +P.querySelector("#tp-len").value * 100) + "% to pass.";
  });
  if (GA.teacher()) load(); else draw();
})();
