/* Student feedback — on every student app.
   A "Feedback" tab sits on the right edge of the app. It asks two questions:
     1. Did you enjoy this app?                        (5 faces: Not at all … Loved it!)
     2. Do you think this app helped you learn and do better in school?   (Not at all … Very much)
   plus an optional short note to Mr. Echols. Read-aloud on everything.
   After a student finishes a quiz in the app, a small note invites them to give feedback (once per app).

   Where it goes: the same Google Sheet as grades (tab "Grades"), through ECGrades.report with kind "feedback",
   so the sheet script does not need to change. The "Quiz" column reads like
   "Enjoyed 5/5 · Helped 4/5 · it was fun". Control Center → Grades → Feedback shows it by app.
   Nothing is sent for portfolio visitors, demos, guests or the teacher (same rules as grades). */
(function () {
  if (window.ECFeedback) return;
  var root = document.documentElement;
  function ls(k, v) { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) { return null; } }
  function ss(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function path() { return decodeURI(location.pathname).replace(/index\.html?$/, ""); }
  function teacherPath() { var p = path(); return /\/teacher(\.html?|\/|$)/i.test(p) || /^\/control\//.test(p) || location.hash === "#host" || (/^\/novel-study\/?$/.test(p) && !/[?&]book=/.test(location.search)); }
  function hidden() {
    if (/[?&]visitor\b/.test(location.search) || ss("ec-visitor") === "1" || ss("ec-guest") === "1") return true;
    if (ss("echols-classgate-tmode") === "1" || ss("ec-assign-ok2") === "1") return true; /* the teacher trying it out */
    return teacherPath();
  }
  function findApp(list) {
    var p = path(), q = location.search, best = null;
    list.forEach(function (x) {
      var u = String(x.u || ""), up = decodeURI(u.split("?")[0]), uq = u.indexOf("?") > -1 ? u.slice(u.indexOf("?") + 1) : "";
      if (!up || up === "/" || p.indexOf(up) !== 0) return; if (uq && q.indexOf(uq) < 0) return;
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
  function say(t) { try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.rate = 0.95; speechSynthesis.speak(u); } catch (e) {} }

  var ENJOY = [["😞", "Not at all"], ["🙁", "A little"], ["😐", "It was OK"], ["🙂", "Yes"], ["🤩", "Loved it!"]];
  var HELP = [["😞", "Not at all"], ["🙁", "A little"], ["😐", "Some"], ["🙂", "A lot"], ["🤩", "Very much"]];
  var APP = null, KEY = "", ui = null, state = { e: 0, h: 0 };

  function css() {
    var s = document.createElement("style");
    s.textContent =
      ".fb-tab{position:fixed;right:0;top:50%;transform:translateY(-50%);z-index:2147483300;writing-mode:vertical-rl;background:#14213a;color:#fff;border:0;border-radius:12px 0 0 12px;padding:14px 8px;font:800 15px/1 var(--ec-body,Nunito,system-ui,sans-serif);cursor:pointer;box-shadow:-3px 4px 14px rgba(0,0,0,.25);letter-spacing:.04em;min-width:38px}" +
      ".fb-tab:focus-visible{outline:3px solid #ffc632;outline-offset:2px}.fb-tab .d{writing-mode:horizontal-tb;display:block;margin-bottom:6px;font-size:18px}" +
      ".fb-ov{position:fixed;inset:0;z-index:2147483560;background:rgba(10,14,25,.6);display:flex;align-items:flex-start;justify-content:center;overflow:auto;padding:max(16px,5vh) 12px}" +
      ".fb-box{background:#fff;color:#14213a;border-radius:20px;width:min(620px,100%);padding:clamp(16px,3vw,26px);font:16px/1.45 var(--ec-body,Nunito,system-ui,sans-serif);box-shadow:0 18px 50px rgba(0,0,0,.35)}" +
      ".fb-box h2{font:800 clamp(22px,4vw,28px)/1.15 var(--ec-head,'Baloo 2',Nunito,sans-serif);margin:0}" +
      ".fb-top{display:flex;gap:10px;align-items:center;margin-bottom:4px}.fb-top .sp{flex:1}" +
      ".fb-q{font-weight:800;font-size:18px;margin:16px 0 8px;display:flex;gap:8px;align-items:center;flex-wrap:wrap}" +
      ".fb-faces{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px}" +
      ".fb-faces button{display:flex;flex-direction:column;align-items:center;gap:4px;background:#f3f5fb;border:3px solid #dfe4f0;border-radius:14px;padding:8px 4px;min-height:84px;cursor:pointer;font:800 13.5px/1.15 var(--ec-body,Nunito,sans-serif);color:#14213a}" +
      ".fb-faces button .f{font-size:32px;line-height:1}.fb-faces button[aria-pressed=true]{background:#fff3c4;border-color:#c8920a}" +
      ".fb-btn{border:0;border-radius:12px;min-height:44px;padding:8px 18px;font:800 16px var(--ec-body,Nunito,sans-serif);cursor:pointer}" +
      ".fb-go{background:#ffc632;color:#14213a;box-shadow:0 4px 0 #c8920a}.fb-go:disabled{opacity:.45;cursor:default}" +
      ".fb-gh{background:#eef1f8;color:#14213a}.fb-say{background:#eef1f8;color:#14213a;min-height:34px;padding:4px 10px;font-size:13px;white-space:nowrap;flex:none}" +
      ".fb-note{width:100%;font:16px var(--ec-body,Nunito,sans-serif);border:2px solid #dfe4f0;border-radius:12px;padding:10px;min-height:46px}" +
      ".fb-row{display:flex;gap:10px;flex-wrap:wrap;align-items:center;margin-top:16px}.fb-small{font-size:14px;color:#5a6182}" +
      ".fb-toast{position:fixed;right:52px;top:50%;transform:translateY(-50%);z-index:2147483300;background:#fff;color:#14213a;border:2px solid #14213a;border-radius:14px;padding:10px 12px;max-width:240px;font:700 15px/1.3 var(--ec-body,Nunito,sans-serif);box-shadow:0 8px 24px rgba(0,0,0,.2)}" +
      ".fb-toast button{margin-top:8px}" +
      "@media print{.fb-tab,.fb-toast,.fb-ov{display:none!important}}";
    document.head.appendChild(s);
  }
  function tab() {
    var b = document.createElement("button"); b.type = "button"; b.className = "fb-tab"; b.id = "fb-tab";
    b.setAttribute("aria-label", "Give feedback about this app");
    b.innerHTML = '<span class="d" aria-hidden="true">💬</span>Feedback';
    b.onclick = open; document.body.appendChild(b);
  }
  function faces(id, list, val) {
    return '<div class="fb-faces" role="radiogroup" id="' + id + '">' + list.map(function (f, i) {
      return '<button type="button" role="radio" aria-checked="' + (val === i + 1) + '" aria-pressed="' + (val === i + 1) + '" data-v="' + (i + 1) + '"><span class="f" aria-hidden="true">' + f[0] + '</span>' + esc(f[1]) + '</button>';
    }).join("") + "</div>";
  }
  function open() {
    closeToast();
    var name = APP.t, done = ls(KEY);
    var q1 = "Did you enjoy " + name + "?", q2 = "Do you think " + name + " helped you learn and do better in school?";
    ui = document.createElement("div"); ui.className = "fb-ov"; ui.setAttribute("role", "dialog"); ui.setAttribute("aria-modal", "true"); ui.setAttribute("aria-labelledby", "fb-h");
    ui.innerHTML = '<div class="fb-box"><div class="fb-top"><h2 id="fb-h">Tell Mr. Echols what you think</h2><span class="sp"></span><button type="button" class="fb-btn fb-say" data-say="all">🔊 Read to me</button></div>' +
      '<p class="fb-small" style="margin:4px 0 0">There are no wrong answers. Be honest! ' + (done ? "You already gave feedback on this app. You can send it again if you changed your mind." : "") + '</p>' +
      '<div class="fb-q">1. ' + esc(q1) + '</div>' + faces("fb-e", ENJOY, state.e) +
      '<div class="fb-q">2. ' + esc(q2) + '</div>' + faces("fb-h2", HELP, state.h) +
      '<div class="fb-q"><label for="fb-n">3. Anything else? (You can skip this.)</label></div><input class="fb-note" id="fb-n" maxlength="55" autocomplete="off" placeholder="What did you like? What should change?">' +
      '<div class="fb-row"><button type="button" class="fb-btn fb-go" id="fb-send" disabled>Send to Mr. Echols</button><button type="button" class="fb-btn fb-gh" id="fb-x">Not now</button><span class="fb-small" id="fb-msg" role="status"></span></div></div>';
    document.body.appendChild(ui);
    ui.querySelector("#fb-e button").focus();
    ui.addEventListener("click", function (e) {
      if (e.target === ui) return close();
      var b = e.target.closest("button"); if (!b) return;
      if (b.id === "fb-x") return close();
      if (b.dataset.say) return say(q1 + " " + ENJOY.map(function (f) { return f[1]; }).join(", ") + ". " + q2 + " " + HELP.map(function (f) { return f[1]; }).join(", ") + ". Then you can tell Mr. Echols anything else, or skip it.");
      if (b.id === "fb-send") return send();
      var g = b.closest(".fb-faces"); if (!g) return;
      var v = +b.dataset.v; if (g.id === "fb-e") state.e = v; else state.h = v;
      [].forEach.call(g.children, function (x) { var on = x === b; x.setAttribute("aria-pressed", String(on)); x.setAttribute("aria-checked", String(on)); });
      ui.querySelector("#fb-send").disabled = !(state.e && state.h);
      ui.querySelector("#fb-msg").textContent = state.e && state.h ? "" : "Answer both questions to send.";
    });
    ui.addEventListener("keydown", function (e) { if (e.key === "Escape") close(); });
  }
  function close() { if (ui) { ui.remove(); ui = null; } try { speechSynthesis.cancel(); } catch (e) {} var t = document.getElementById("fb-tab"); if (t) t.focus(); }
  function send() {
    var note = (ui.querySelector("#fb-n").value || "").replace(/[\r\n\t]+/g, " ").replace(/\s+/g, " ").trim().slice(0, 55);
    var quiz = "Enjoyed " + state.e + "/5 · Helped " + state.h + "/5" + (note ? " · " + note : "");
    var sent = false;
    try { sent = window.ECGrades && ECGrades.report({ quiz: quiz, score: state.e + state.h, total: 10, kind: "feedback", passed: true, app: APP.id, appName: APP.t }); } catch (e) {}
    ls(KEY, JSON.stringify({ e: state.e, h: state.h, at: Date.now() }));
    ui.querySelector(".fb-box").innerHTML = '<h2>Thank you! 💛</h2><p style="font-size:18px">' + (sent !== false ? "Mr. Echols will read your feedback." : "Your feedback is saved on this Chromebook.") + '</p><div class="fb-row"><button type="button" class="fb-btn fb-go" id="fb-x">Back to the app</button></div>';
    ui.querySelector("#fb-x").focus();
    say("Thank you! Mr. Echols will read your feedback.");
  }
  /* after a quiz in this app is sent, invite feedback once */
  var toastEl = null;
  function closeToast() { if (toastEl) { toastEl.remove(); toastEl = null; } }
  function invite() {
    if (ls(KEY) || ls(KEY + ":asked") || ui || toastEl) return;
    ls(KEY + ":asked", "1");
    toastEl = document.createElement("div"); toastEl.className = "fb-toast"; toastEl.setAttribute("role", "status");
    toastEl.innerHTML = "Nice work! Will you tell Mr. Echols what you think of this app?<br><button type='button' class='fb-btn fb-go' style='min-height:36px;padding:4px 12px;font-size:14px'>Give feedback</button> <button type='button' class='fb-btn fb-gh' style='min-height:36px;padding:4px 10px;font-size:14px'>Later</button>";
    toastEl.querySelector(".fb-go").onclick = open; toastEl.querySelector(".fb-gh").onclick = closeToast;
    document.body.appendChild(toastEl); setTimeout(closeToast, 20000);
  }
  function hook() {
    if (!window.ECGrades || ECGrades._fbHooked) return !!(window.ECGrades && ECGrades._fbHooked);
    var orig = ECGrades.report;
    ECGrades.report = function (r) { var out = orig.apply(this, arguments); if (!r || r.kind !== "feedback") setTimeout(invite, 2500); return out; };
    ECGrades._fbHooked = true; return true;
  }
  function start() {
    if (hidden()) return;
    apps(function (list) {
      APP = findApp(list); if (!APP || hidden()) return;
      KEY = "ec-feedback:" + APP.id;
      css(); tab();
      if (!hook()) { var n = 0, t = setInterval(function () { if (hook() || ++n > 40) clearInterval(t); }, 250); }
    });
  }
  window.ECFeedback = { open: function () { if (APP) open(); } };
  if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
})();
