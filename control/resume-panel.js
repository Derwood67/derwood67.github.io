/* Resume PDF: upload a new resume PDF that replaces /resume/darren-echols-resume.pdf on the site.
   The portfolio's "Download resume" button points at that one address, so it never needs a new link.
   Only the teacher can upload: the teacher code must be entered on this page, and the save uses the
   GitHub key stored on this computer (the same key Control Center already uses for app settings). */
(function () {
  var p = document.getElementById("resumep"), GA = window.GateAdmin;
  if (!p || !GA) return;
  var REPO = "Derwood67/derwood67.github.io", PATH = "resume/darren-echols-resume.pdf", BRANCH = "main";
  var API = "https://api.github.com/repos/" + REPO + "/contents/" + PATH;
  var LIVE = location.origin + "/" + PATH;
  var MAX = 10 * 1024 * 1024;
  var state = { exists: null, file: null, busy: false, msg: "", teacher: GA.teacher() };

  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function key() { try { return localStorage.getItem("ec-assign-ghkey"); } catch (e) { return null; } }
  function headers() { return { Authorization: "Bearer " + key(), Accept: "application/vnd.github+json", "Content-Type": "application/json" }; }
  function size(n) { return n > 1048576 ? (n / 1048576).toFixed(1) + " MB" : Math.max(1, Math.round(n / 1024)) + " KB"; }

  function check() {
    fetch("/" + PATH + "?t=" + Date.now(), { method: "HEAD", cache: "no-store" })
      .then(function (r) { state.exists = r.ok; draw(); })
      .catch(function () { state.exists = false; draw(); });
  }

  function draw() {
    var h = '<h2>📄 Resume PDF</h2>';
    h += '<p class="note" style="margin:0">Your portfolio\'s <b>Download resume</b> button always opens this one file. Upload a new PDF here to replace it. The link stays the same.</p>';
    if (state.exists === null) h += '<p class="note" style="margin:0">Checking for your current resume…</p>';
    else if (state.exists) h += '<div class="links" style="align-items:center;flex-wrap:wrap"><b>Current resume:</b><a class="btn gh" href="/' + PATH + '" target="_blank" rel="noopener">Open it ↗</a><button type="button" class="btn gh" id="rcopy">Copy the link</button></div>';
    else h += '<p class="note" style="margin:0"><b>No resume uploaded yet.</b> The Download button won\'t work until you upload one.</p>';

    if (!state.teacher) {
      h += '<form class="links" id="rgate" style="align-items:center;flex-wrap:wrap"><label for="rcode" style="font-weight:700">Teacher code to upload</label>' +
        '<input id="rcode" type="password" inputmode="numeric" autocomplete="off" style="font:inherit;padding:8px 10px;border:2px solid var(--line,#ccc);border-radius:10px;width:9em">' +
        '<button type="submit" class="btn pri">Unlock</button></form>';
    } else {
      h += '<div class="links" style="align-items:center;flex-wrap:wrap">' +
        '<label for="rfile" style="font-weight:700">New resume (PDF)</label>' +
        '<input id="rfile" type="file" accept="application/pdf,.pdf" style="font:inherit">' +
        '<button type="button" class="btn pri" id="rgo"' + (state.file && !state.busy ? "" : " disabled") + '>' + (state.busy ? "Uploading…" : "Upload and replace") + '</button></div>';
      h += '<p class="note" id="rready" style="margin:0"></p>';
      h += '<p class="note" style="margin:0">Use your general resume here. Send job-specific versions straight to the employer instead.</p>';
    }
    h += '<p class="note" id="rmsg" aria-live="polite" style="margin:0">' + state.msg + '</p>';
    p.innerHTML = h;

    var gf = p.querySelector("#rgate");
    if (gf) gf.onsubmit = function (e) {
      e.preventDefault();
      GA.checkCode(p.querySelector("#rcode").value).then(function (r) {
        if (r === "ok") { state.teacher = true; state.msg = ""; }
        else state.msg = r === "wait" ? "Too many tries. Wait 10 minutes, then try again." : "That code is not right.";
        draw();
      });
    };
    var c = p.querySelector("#rcopy");
    if (c) c.onclick = function () {
      (navigator.clipboard ? navigator.clipboard.writeText(LIVE) : Promise.reject()).then(function () { state.msg = "Link copied."; draw(); }, function () { state.msg = "Your resume link: " + esc(LIVE); draw(); });
    };
    var f = p.querySelector("#rfile");
    if (f) f.onchange = function () {
      var x = f.files && f.files[0];
      state.msg = "";
      if (!x) { state.file = null; }
      else if (!/\.pdf$/i.test(x.name) && x.type !== "application/pdf") { state.file = null; state.msg = "That isn't a PDF. Download your resume as a PDF first, then pick it here."; }
      else if (x.size > MAX) { state.file = null; state.msg = "That PDF is bigger than 10 MB. Try exporting it again without large pictures."; }
      else state.file = x;
      ready();
    };
    var g = p.querySelector("#rgo");
    if (g) g.onclick = upload;
  }

  /* update the Ready line and button without redrawing, so the picked file stays shown */
  function ready() {
    var r = p.querySelector("#rready"), g = p.querySelector("#rgo"), m = p.querySelector("#rmsg");
    if (r) r.innerHTML = state.file ? "Ready: <b>" + esc(state.file.name) + "</b> (" + size(state.file.size) + ")" : "";
    if (g) g.disabled = !state.file || state.busy;
    if (m) m.innerHTML = state.msg;
  }

  function readB64(file) {
    return new Promise(function (ok, bad) {
      var r = new FileReader();
      r.onload = function () { var s = String(r.result); ok(s.slice(s.indexOf(",") + 1)); };
      r.onerror = function () { bad(new Error("read")); };
      r.readAsDataURL(file);
    });
  }

  function upload() {
    if (!GA.teacher()) { state.teacher = false; draw(); return; }
    if (!key()) { state.msg = 'This computer needs your GitHub key once. <a href="/control/assign/#key" target="_blank" rel="noopener">Add it</a>, then try again.'; draw(); return; }
    if (!state.file) return;
    state.busy = true; state.msg = "Uploading…"; draw();
    var shaP = fetch(API + "?ref=" + BRANCH + "&t=" + Date.now(), { headers: headers(), cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { return j.sha || null; });
    Promise.all([shaP, readB64(state.file)]).then(function (a) {
      var body = { message: "Binder: replace resume PDF", content: a[1], branch: BRANCH };
      if (a[0]) body.sha = a[0];
      return fetch(API, { method: "PUT", headers: headers(), body: JSON.stringify(body) });
    }).then(function (r) {
      if (r.status === 401 || r.status === 403) throw new Error("key");
      if (r.status === 409 || r.status === 422) throw new Error("conflict");
      if (!r.ok) throw new Error("other");
      state.busy = false; state.file = null; state.exists = true;
      state.msg = "Uploaded. Your portfolio shows the new resume in about a minute.";
      draw();
    }).catch(function (e) {
      state.busy = false;
      state.msg = e.message === "key" ? "GitHub turned the key down. Make a new one on the setup page." :
        e.message === "conflict" ? "The file changed at the same time. Press Upload again." :
        "Couldn't upload. Check the internet connection and try again.";
      draw();
    });
  }

  /* notice when the teacher code is entered or editing stops on this page */
  setInterval(function () { var t = GA.teacher(); if (t !== state.teacher) { state.teacher = t; draw(); } }, 1500);
  draw();
  check();
})();
