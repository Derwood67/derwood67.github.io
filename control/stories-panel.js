/* Class Stories: upload a story (PDF, Word .docx or .txt) from Control Center into Note-Taking Lab.
   Saves /note-taking-lab/stories.json (and a copy of the file in /note-taking-lab/stories/) with the same
   GitHub key Control Center already uses. Only the teacher can upload (teacher code entered on this page).
   Each story can have a 10-question quiz: type or paste it in the simple format below, or press
   "Copy a request for Claude", paste that into Claude, and paste Claude's answer back here. */
(function () {
  var p = document.getElementById("storiesp"), GA = window.GateAdmin;
  if (!p || !GA) return;
  var REPO = "Derwood67/derwood67.github.io", BRANCH = "main";
  var API = "https://api.github.com/repos/" + REPO + "/contents/";
  var JSON_PATH = "note-taking-lab/stories.json", MAX = 15 * 1024 * 1024;
  var st = { list: null, teacher: GA.teacher(), busy: false, msg: "", file: null, editing: null };

  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function key() { try { return localStorage.getItem("ec-assign-ghkey"); } catch (e) { return null; } }
  function hdr() { return { Authorization: "Bearer " + key(), Accept: "application/vnd.github+json", "Content-Type": "application/json" }; }
  function q(id) { return p.querySelector("#" + id); }
  function slug(t) { return String(t || "story").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 50) || "story"; }
  function b64text(s) { return btoa(unescape(encodeURIComponent(s))); }
  function load(src) { return new Promise(function (ok, bad) { if (document.querySelector('script[src="' + src + '"]')) return ok(); var s = document.createElement("script"); s.src = src; s.onload = ok; s.onerror = bad; document.head.appendChild(s); }); }

  function fetchList() {
    fetch("/" + JSON_PATH + "?t=" + Date.now(), { cache: "no-store" }).then(function (r) { return r.ok ? r.json() : { stories: [] }; })
      .then(function (j) { st.list = j.stories || []; draw(); }).catch(function () { st.list = []; draw(); });
  }

  /* ---------- reading the uploaded file ---------- */
  function readText(file) {
    var n = file.name.toLowerCase();
    if (/\.txt$/.test(n)) return file.text();
    if (/\.docx$/.test(n)) return load("https://cdnjs.cloudflare.com/ajax/libs/mammoth/1.6.0/mammoth.browser.min.js")
      .then(function () { return file.arrayBuffer(); }).then(function (b) { return window.mammoth.extractRawText({ arrayBuffer: b }); }).then(function (r) { return r.value; });
    if (/\.pdf$/.test(n)) return load("https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js").then(function () {
      var L = window.pdfjsLib; L.GlobalWorkerOptions.workerSrc = "https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";
      return file.arrayBuffer().then(function (b) { return L.getDocument({ data: b }).promise; }).then(function (doc) {
        var pages = []; for (var i = 1; i <= doc.numPages; i++) pages.push(doc.getPage(i).then(function (pg) { return pg.getTextContent(); }));
        return Promise.all(pages).then(function (cs) {
          var out = [];
          cs.forEach(function (c) {
            var lines = [], last = null;
            c.items.forEach(function (it) { if (!it.str) return; var y = Math.round(it.transform[5]);
              if (last && Math.abs(last.y - y) < 3) last.t += (it.str.match(/^\s/) || /\s$/.test(last.t) ? "" : " ") + it.str;
              else { last = { y: y, t: it.str, h: Math.abs(it.transform[3]) || 12 }; lines.push(last); } });
            lines.forEach(function (l, i) { var gap = i ? lines[i - 1].y - l.y : 0;
              var pv = i ? lines[i - 1] : null; if (i && (gap > l.h * 1.9 || /^\d{1,2}\s+[A-Z"\u201c]/.test(l.t.trim()) || l.h > pv.h * 1.25 || pv.h > l.h * 1.25)) out.push(""); out.push(l.t.trim()); });
            out.push("");
          });
          return out.join("\n");
        });
      });
    });
    return Promise.reject(new Error("type"));
  }
  /* turn raw text into paragraphs: blank lines split paragraphs; footers and page numbers are dropped */
  function paragraphs(raw) {
    return String(raw).replace(/\r/g, "").split(/\n\s*\n/).map(function (b) {
      return b.split("\n").map(function (x) { return x.trim(); }).filter(function (x) { return x && !/^page \d+$/i.test(x) && !/^\d+$/.test(x) && !/Room 2\s*\|/.test(x); }).join(" ")
        .replace(/^\d{1,2}\s+(?=[A-Z"“])/, "").replace(/\s+/g, " ").replace(/\s+([.,!?;:])/g, "$1").trim();
    }).filter(function (x) { return x.split(" ").length >= 4; });
  }

  /* ---------- quiz text format ----------
     Q: question
     A) choice  B) choice  C) choice  D) choice   (each on its own line, or on one line)
     Answer: B
     Why: short explanation (optional) */
  function parseQuiz(t) {
    var blocks = String(t || "").replace(/\r/g, "").split(/\n(?=\s*(?:Q\s*\d*\s*[:.)]|\d+[.)]\s))/i), out = [], bad = 0;
    blocks.forEach(function (b) {
      b = b.trim(); if (!b) return;
      var qm = /^(?:Q\s*\d*\s*[:.)]|\d+[.)])\s*([\s\S]*?)(?=\n?\s*A[).:]\s)/i.exec(b);
      var cs = []; ["A", "B", "C", "D"].forEach(function (L, i) {
        var nx = ["B", "C", "D"][i]; var re = new RegExp("(?:^|\\s)" + L + "[).:]\\s+([\\s\\S]*?)(?=" + (nx ? "\\s" + nx + "[).:]\\s|" : "") + "\\n\\s*(?:answer|why)\\s*:|$)", "i");
        var m = re.exec(b); if (m) cs.push(m[1].replace(/\s+/g, " ").trim()); });
      var am = /answer\s*:\s*([A-D])/i.exec(b), wm = /why\s*:\s*([\s\S]*)$/i.exec(b);
      if (qm && cs.length === 4 && am) out.push({ q: qm[1].replace(/\s+/g, " ").trim(), c: cs, a: "ABCD".indexOf(am[1].toUpperCase()), why: wm ? wm[1].replace(/\s+/g, " ").trim() : "" });
      else bad++;
    });
    return { quiz: out, bad: bad };
  }
  function quizText(qz) { return (qz || []).map(function (x, i) { return "Q" + (i + 1) + ": " + x.q + "\n" + x.c.map(function (c, j) { return "ABCD"[j] + ") " + c; }).join("\n") + "\nAnswer: " + "ABCD"[x.a] + (x.why ? "\nWhy: " + x.why : ""); }).join("\n\n"); }
  function claudeAsk(title, paras) {
    return "Please write a 10-question multiple-choice reading quiz for my 4th and 5th graders on the story below, in the style of the NC EOG " +
      "(main idea, key details, vocabulary in context, text structure, inference). Cite paragraph numbers where it helps. " +
      "Write each question in exactly this format, with nothing else before or after:\n\nQ1: question\nA) choice\nB) choice\nC) choice\nD) choice\nAnswer: B\nWhy: one or two sentences a 4th grader can understand\n\n" +
      "STORY: " + title + "\n\n" + paras.map(function (x, i) { return (i + 1) + ". " + x; }).join("\n\n");
  }

  /* ---------- drawing ---------- */
  function draw() {
    var h = '<h2>📚 Class Stories (Note-Taking Lab)</h2>';
    h += '<p class="note" style="margin:0">Upload a story here and it appears in <b>Note-Taking Lab → Class Stories</b>, where students read it, take notes and take its quiz. Scores come to <b>Grades</b> below.</p>';
    if (st.list === null) h += '<p class="note">Loading stories…</p>';
    else if (!st.list.length) h += '<p class="note"><b>No stories yet.</b></p>';
    else {
      h += '<table style="width:100%;border-collapse:collapse;margin:6px 0"><tr style="text-align:left"><th>Story</th><th>Quiz</th><th>Packet</th><th>Students see it</th><th></th></tr>';
      st.list.forEach(function (s, i) {
        h += '<tr style="border-top:1px solid #ddd"><td><b>' + esc(s.title) + '</b><br><span class="note">' + (s.paragraphs || []).length + ' paragraphs' + (s.pdf ? ' · <a href="' + esc(s.pdf) + '" target="_blank" rel="noopener">file ↗</a>' : '') + '</span></td>' +
          '<td>' + (s.quiz && s.quiz.length ? s.quiz.length + ' questions' : '<b style="color:#b45309">No quiz yet</b>') + '</td><td>' + (s.packet ? 'Yes' : '—') + '</td>' +
          '<td>' + (s.open !== false ? 'Yes' : 'Hidden') + '</td><td style="text-align:right">' +
          (st.teacher ? '<button type="button" class="btn gh" data-edit="' + i + '">Edit</button> <button type="button" class="btn gh" data-show="' + i + '">' + (s.open !== false ? 'Hide' : 'Show') + '</button> <button type="button" class="btn gh" data-del="' + i + '">Delete</button>' : '') + '</td></tr>';
      });
      h += '</table>';
    }
    if (!st.teacher) h += '<p class="note" style="margin:0">Type your teacher code in <b>Student access</b> above and press <b>Edit locks</b> to upload or change stories.</p>';
    else {
      var e = st.editing;
      h += '<div style="display:grid;gap:8px;border-top:2px solid #ddd;padding-top:10px">';
      h += '<h3 style="margin:0">' + (e && e.idx != null ? 'Edit: ' + esc(e.title) : 'Add a story') + '</h3>';
      if (!e || e.idx == null) h += '<div class="links" style="align-items:center;flex-wrap:wrap"><label for="sfile" style="font-weight:700">1. Pick the story file (PDF, Word .docx or .txt)</label><input id="sfile" type="file" accept=".pdf,.docx,.txt,application/pdf,text/plain" style="font:inherit"></div>';
      if (e) {
        h += '<label style="font-weight:700">2. Title <input id="stitle" type="text" value="' + esc(e.title) + '" style="width:100%;font:inherit;padding:8px;border:2px solid #ccc;border-radius:8px"></label>';
        h += '<label style="font-weight:700">Goes with (optional, e.g. the HMH book) <input id="spair" type="text" value="' + esc(e.pairedWith || "") + '" style="width:100%;font:inherit;padding:8px;border:2px solid #ccc;border-radius:8px"></label>';
        h += '<label style="font-weight:700">3. Check the story text. Leave a blank line between paragraphs. Delete anything that isn\'t the story (headers, questions).' +
          '<textarea id="stext" rows="12" style="width:100%;font:15px/1.5 inherit;padding:8px;border:2px solid #ccc;border-radius:8px">' + esc((e.paragraphs || []).join("\n\n")) + '</textarea></label>';
        h += '<p class="note" id="spcount" style="margin:0"></p>';
        h += '<label style="font-weight:700">Words to know (optional, one per line: <i>word - meaning</i>)<textarea id="swords" rows="4" style="width:100%;font:inherit;padding:8px;border:2px solid #ccc;border-radius:8px">' + esc((e.words || []).map(function (w) { return w[0] + " - " + w[1]; }).join("\n")) + '</textarea></label>';
        h += '<div style="font-weight:700">4. Quiz</div><p class="note" style="margin:0">Press <b>Copy a request for Claude</b>, paste it into Claude, then paste Claude\'s answer in the box. You can also type your own questions in the same format.</p>';
        h += '<div class="links"><button type="button" class="btn gh" id="sask">Copy a request for Claude</button><a class="btn gh" href="https://claude.ai/new" target="_blank" rel="noopener">Open Claude ↗</a></div>';
        h += '<textarea id="squiz" rows="10" placeholder="Q1: What carved the canyon?&#10;A) glaciers&#10;B) the river&#10;C) wind&#10;D) people&#10;Answer: B&#10;Why: Paragraph 9 says the river cut the channel." style="width:100%;font:14px/1.45 ui-monospace,monospace;padding:8px;border:2px solid #ccc;border-radius:8px">' + esc(quizText(e.quiz)) + '</textarea>';
        h += '<p class="note" id="sqcount" style="margin:0"></p>';
        h += '<label style="display:flex;gap:8px;align-items:center"><input id="sopen" type="checkbox"' + (e.open !== false ? " checked" : "") + '> Students can see this story now</label>';
        h += '<div class="links"><button type="button" class="btn pri" id="ssave"' + (st.busy ? " disabled" : "") + '>' + (st.busy ? "Saving…" : "Save to Note-Taking Lab") + '</button><button type="button" class="btn gh" id="scancel">Cancel</button></div>';
      }
      h += '</div>';
    }
    h += '<p class="note" id="smsg" aria-live="polite" style="margin:0">' + st.msg + '</p>';
    p.innerHTML = h;
    wire();
  }

  function counts() {
    var t = q("stext"), z = q("squiz");
    if (t && q("spcount")) q("spcount").textContent = paragraphs(t.value).length + " paragraphs found.";
    if (z && q("sqcount")) { var r = parseQuiz(z.value); q("sqcount").innerHTML = !z.value.trim() ? "No quiz yet. Students can still read and take notes; the quiz says it's coming soon." :
      "<b>" + r.quiz.length + " questions read correctly.</b>" + (r.bad ? ' <span style="color:#b45309">' + r.bad + " couldn't be read: check each has Q:, A) to D), and Answer:.</span>" : ""); }
  }

  function wire() {
    p.querySelectorAll("[data-edit]").forEach(function (b) { b.onclick = function () { var s = st.list[+b.dataset.edit]; st.editing = JSON.parse(JSON.stringify(s)); st.editing.idx = +b.dataset.edit; st.msg = ""; draw(); q("stitle").scrollIntoView({ block: "center" }); }; });
    p.querySelectorAll("[data-show]").forEach(function (b) { b.onclick = function () { var i = +b.dataset.show; saveAll(function (list) { list[i].open = list[i].open === false; return list; }, "Saved. Students " + (st.list[i].open !== false ? "no longer see" : "can now see") + " this story in about a minute."); }; });
    p.querySelectorAll("[data-del]").forEach(function (b) { b.onclick = function () { var i = +b.dataset.del; if (!confirm('Delete "' + st.list[i].title + '" from Note-Taking Lab? Students\' saved notes stay on their Chromebooks.')) return;
      saveAll(function (list) { list.splice(i, 1); return list; }, "Deleted."); }; });
    var f = q("sfile");
    if (f) f.onchange = function () {
      var x = f.files && f.files[0]; if (!x) return;
      if (x.size > MAX) { st.msg = "That file is bigger than 15 MB."; draw(); return; }
      st.file = x; st.msg = "Reading " + esc(x.name) + "…"; var m = q("smsg"); if (m) m.innerHTML = st.msg;
      readText(x).then(function (raw) {
        var ps = paragraphs(raw), title = x.name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ");
        if (ps.length > 2 && ps[0].split(" ").length <= 10 && !/[.!?"\u201d]$/.test(ps[0])) title = ps.shift();
        st.editing = { idx: null, title: title, pairedWith: "", paragraphs: ps, words: [], quiz: [], open: true };
        st.msg = ps.length ? "Read " + ps.length + " paragraphs. Check the text, add the quiz, then press Save." : "I couldn't find text in that file. If it's a scanned picture, copy the text into a .docx or .txt file and try again.";
        draw(); f = q("sfile"); counts();
      }).catch(function (e) { st.msg = e.message === "type" ? "Use a PDF, Word (.docx) or .txt file." : "Couldn't read that file. Try saving it as .docx or .txt."; draw(); });
    };
    ["stext", "squiz"].forEach(function (id) { var t = q(id); if (t) t.oninput = counts; });
    counts();
    var a = q("sask"); if (a) a.onclick = function () { var txt = claudeAsk(q("stitle").value, paragraphs(q("stext").value));
      (navigator.clipboard ? navigator.clipboard.writeText(txt) : Promise.reject()).then(function () { q("smsg").textContent = "Copied. Paste it into Claude, then paste Claude's answer in the quiz box."; }, function () { q("squiz").value = txt; q("smsg").textContent = "Copy didn't work, so the request is in the quiz box. Select it, copy it, then replace it with Claude's answer."; }); };
    var c = q("scancel"); if (c) c.onclick = function () { st.editing = null; st.file = null; st.msg = ""; draw(); };
    var s = q("ssave"); if (s) s.onclick = saveStory;
  }

  /* ---------- saving to the site ---------- */
  function getJson() {
    return fetch(API + JSON_PATH + "?ref=" + BRANCH + "&t=" + Date.now(), { headers: hdr(), cache: "no-store" }).then(function (r) {
      if (r.status === 404) return { sha: null, data: { stories: [] } };
      if (r.status === 401 || r.status === 403) throw new Error("key");
      return r.json().then(function (j) { return { sha: j.sha, data: JSON.parse(decodeURIComponent(escape(atob(j.content.replace(/\n/g, ""))))) }; });
    });
  }
  function put(path, b64, sha, msg) {
    var body = { message: msg, content: b64, branch: BRANCH }; if (sha) body.sha = sha;
    return fetch(API + path, { method: "PUT", headers: hdr(), body: JSON.stringify(body) }).then(function (r) {
      if (r.status === 401 || r.status === 403) throw new Error("key"); if (r.status === 409 || r.status === 422) throw new Error("conflict"); if (!r.ok) throw new Error("other"); return r.json(); });
  }
  function fail(e) { st.busy = false; st.msg = e.message === "key" ? "GitHub turned the key down. Make a new one on the setup page." : e.message === "conflict" ? "The stories changed at the same time. Press Save again." : e.message === "nokey" ? 'This computer needs your GitHub key once. <a href="/control/assign/#key" target="_blank" rel="noopener">Add it</a>, then try again.' : "Couldn't save. Check the internet connection and try again."; draw(); }
  function saveAll(change, done) {
    if (!GA.teacher()) { st.teacher = false; draw(); return Promise.resolve(); }
    if (!key()) { fail(new Error("nokey")); return Promise.resolve(); }
    st.busy = true; st.msg = "Saving…"; draw();
    return getJson().then(function (g) { var list = change(g.data.stories || []); g.data.stories = list;
      return put(JSON_PATH, b64text(JSON.stringify(g.data, null, 1)), g.sha, "Control Center: update Class Stories").then(function () { st.list = list; }); })
      .then(function () { st.busy = false; st.editing = null; st.file = null; st.msg = done; draw(); }).catch(fail);
  }
  function saveStory() {
    var e = st.editing, title = q("stitle").value.trim(), ps = paragraphs(q("stext").value), qz = parseQuiz(q("squiz").value);
    if (!title) { q("smsg").textContent = "Type a title first."; return; }
    if (ps.length < 2) { q("smsg").textContent = "The story needs at least 2 paragraphs. Leave a blank line between paragraphs."; return; }
    if (q("squiz").value.trim() && qz.bad) { q("smsg").textContent = qz.bad + " quiz question(s) couldn't be read. Fix them or delete them, then save."; return; }
    var words = q("swords").value.split("\n").map(function (l) { var m = /^\s*([^-–—:]+?)\s*[-–—:]\s*(.+)$/.exec(l); return m ? [m[1].trim(), m[2].trim()] : null; }).filter(Boolean);
    var s = { id: e.id || slug(title), title: title, pairedWith: q("spair").value.trim(), genre: e.genre || "", standards: e.standards || "", open: q("sopen").checked,
      words: words, paragraphs: ps, quiz: qz.quiz };
    if (e.pdf) s.pdf = e.pdf; if (e.packet) s.packet = e.packet;
    var fileStep = Promise.resolve();
    if (st.file && /\.pdf$/i.test(st.file.name) && key() && GA.teacher()) {
      var path = "note-taking-lab/stories/" + s.id + ".pdf";
      fileStep = new Promise(function (ok, bad) { var r = new FileReader(); r.onload = function () { var x = String(r.result); ok(x.slice(x.indexOf(",") + 1)); }; r.onerror = bad; r.readAsDataURL(st.file); })
        .then(function (b64) { return fetch(API + path + "?ref=" + BRANCH, { headers: hdr(), cache: "no-store" }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) { return put(path, b64, j.sha, "Control Center: story file " + s.id); }); })
        .then(function () { s.pdf = "/" + path; });
    }
    st.busy = true; st.msg = "Saving…"; var m = q("smsg"); if (m) m.textContent = st.msg;
    fileStep.then(function () {
      return saveAll(function (list) {
        if (e.idx != null) { var old = list.findIndex(function (x) { return x.id === e.id; }); if (old > -1) list[old] = s; else list.push(s); }
        else { var base = s.id, n = 2; while (list.some(function (x) { return x.id === s.id; })) s.id = base + "-" + n++; list.push(s); }
        return list;
      }, "Saved. “" + esc(title) + "” shows in Note-Taking Lab in about a minute." + (s.quiz.length ? "" : " Add a quiz any time with Edit."));
    }).catch(fail);
  }

  setInterval(function () { var t = GA.teacher(); if (t !== st.teacher) { st.teacher = t; draw(); } }, 1500);
  draw(); fetchList();
})();
