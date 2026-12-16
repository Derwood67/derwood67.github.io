/**
 * Teacher Watch & Grades — one Google Sheet for Mr. Echols' classroom apps.
 *   Tab "Attempts": students who type a wrong teacher code in a student app.
 *   Tab "Grades":   every required quiz and app quiz a student finishes (student, app name, score).
 *   Tab "Videos":   videos students record in apps (Active & Passive Voice). The video files go in your Google Drive,
 *                   in a folder named "Room 2 Student Videos". Only you can open them.
 *   Tab "Essays":   essays students write in apps (Active & Passive Voice "My Essay").
 *   Tab "Messages": messages you send to students from an app's teacher view, and when each student read it.
 *   Tab "Drafts":   students' saved work (Essay Builder), so a student can keep going on any Chromebook.
 *                   Each student picks a 4-digit save key; the "Save key" column shows it if a student forgets.
 *
 * NEW (videos + messages): after pasting this version, Google asks you to allow access to Google Drive
 * the first time you deploy. Click Allow. That is how the videos get saved in your Drive.
 *
 * Already set up the Teacher Watch sheet? Paste this new version over the old one, click Save,
 * then Deploy > Manage deployments > Edit (pencil) > Version: New version > Deploy. The address stays the same.
 *
 * Set up once:
 *   1. Make a new Google Sheet (name it "Teacher Watch").
 *   2. Extensions > Apps Script. Delete what is there, paste all of this, and click Save.
 *   3. Deploy > New deployment > Select type: Web app.
 *        Execute as: Me    Who has access: Anyone
 *      Click Deploy, allow access, and copy the Web app URL (it ends in /exec).
 *   4. In Control Center, paste that URL into "Teacher-code watch" and press Save.
 *
 * Students can only ADD a row. Reading the list needs the teacher code (Control Center sends it).
 */
var CODE_HASH = "0f0350dc833c324318cc2a4bd84837526c70fb9c44d91449a3d837311a7b9f1b"; // scrambled teacher code
var HEAD = ["When", "Student", "App", "What they tried", "Chromebook", "Page"];
var VHEAD = ["When", "Student", "App", "Sentence", "Seconds", "File ID", "Open in Drive"];
var EHEAD = ["When", "Student", "App", "Title", "Essay", "Words", "Possible passive"];
var MHEAD = ["When", "To", "App", "Message", "ID", "Read by"];
var DHEAD = ["Saved", "Student", "App", "Essay", "Topic key", "Saved work (used by the app)", "Save key"];
var VID_FOLDER = "Room 2 Student Videos", MAX_B64 = 14000000; // about 10 MB of video
var GHEAD = ["When", "Student", "App", "App name", "Quiz", "Score", "Out of", "Percent", "Passed", "Kind", "Chromebook"];

function grades_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("Grades");
  if (!sh) {
    sh = ss.insertSheet("Grades");
    sh.getRange(1, 1, 1, GHEAD.length).setValues([GHEAD]).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}
function tab_(name, head) {
  var ss = SpreadsheetApp.getActiveSpreadsheet(), sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.getRange(1, 1, 1, head.length).setValues([head]).setFontWeight("bold"); sh.setFrozenRows(1); }
  return sh;
}
function folder_() {
  var pr = PropertiesService.getScriptProperties(), id = pr.getProperty("vidFolder");
  if (id) { try { return DriveApp.getFolderById(id); } catch (x) {} }
  var f = DriveApp.createFolder(VID_FOLDER); pr.setProperty("vidFolder", f.getId()); return f;
}
function inFolder_(file) { var it = file.getParents(), fid = folder_().getId(); while (it.hasNext()) if (it.next().getId() === fid) return true; return false; }
function first_(n) { return String(n || "").trim().split(/\s+/)[0].toLowerCase(); }
function num_(v, max) { v = Math.round(Number(v)); return isFinite(v) && v >= 0 && v <= max ? v : 0; }

function sheet_() {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName("Attempts");
  if (!sh) {
    sh = ss.insertSheet("Attempts", 0);
    sh.getRange(1, 1, 1, HEAD.length).setValues([HEAD]).setFontWeight("bold");
    sh.setFrozenRows(1);
  }
  return sh;
}
function clip_(s, n) {
  s = String(s == null ? "" : s).replace(/[\r\n\t]+/g, " ").trim().slice(0, n);
  return /^[=+\-@]/.test(s) ? "'" + s : s; // never let a typed name run as a formula
}
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }

/** Apps send one attempt here. */
function doPost(e) {
  try {
    var cache = CacheService.getScriptCache(), n = Number(cache.get("posts") || 0);
    if (n > 1500) return json_({ ok: false }); // a flood in 10 minutes is ignored
    cache.put("posts", String(n + 1), 600);
    var d = JSON.parse((e && e.postData && e.postData.contents) || "{}");
    if (d.type === "video") { // a student's recording: saved to Drive, listed in the Videos tab
      var who = clip_(d.name, 40), data = String(d.data || "");
      if (!who || !data || data.length > MAX_B64) return json_({ ok: false, why: "too big" });
      var vk = "v:" + first_(who), vn = Number(cache.get(vk) || 0);
      if (vn >= 12) return json_({ ok: false, why: "too many" }); // 12 videos per student per 10 minutes
      cache.put(vk, String(vn + 1), 600);
      var mime = /^video\/(webm|mp4)/.test(String(d.mime)) ? String(d.mime).split(";")[0] : "video/webm";
      var stamp = Utilities.formatDate(new Date(), Session.getScriptTimeZone(), "yyyy-MM-dd h.mm a");
      var file = folder_().createFile(Utilities.newBlob(Utilities.base64Decode(data), mime, who + " - " + stamp + " - " + clip_(d.appName || d.app, 40) + (mime === "video/mp4" ? ".mp4" : ".webm")));
      tab_("Videos", VHEAD).appendRow([new Date(), who, clip_(d.app, 60), clip_(d.sentence, 120), num_(d.secs, 600), file.getId(), file.getUrl()]);
      return json_({ ok: true });
    }
    if (d.type === "essay") { // a student's essay from "My Essay"
      var ew = clip_(d.name, 40); if (!ew) return json_({ ok: false });
      var ek = "e:" + first_(ew), en = Number(cache.get(ek) || 0); if (en >= 6) return json_({ ok: false });
      cache.put(ek, String(en + 1), 600);
      var body = String(d.essay || "").replace(/\r/g, "").slice(0, 12000);
      tab_("Essays", EHEAD).appendRow([new Date(), ew, clip_(d.app, 60), clip_(d.title, 100), /^[=+\-@]/.test(body) ? "'" + body : body, num_(d.words, 5000), num_(d.passive, 200)]);
      return json_({ ok: true });
    }
    if (d.type === "draft") { // a student's saved work: one row per student, app and essay, replaced on each save
      var dw = first_(d.name), dk = clip_(d.key, 60), dapp = clip_(d.app, 60), data = String(d.data || ""), pin = String(d.pin || "").replace(/\D/g, "");
      if (!dw || !dk || !data || data.length > 45000 || data.charAt(0) !== "{" || pin.length !== 4) return json_({ ok: false });
      var dc = "d:" + dw, dn = Number(cache.get(dc) || 0); if (dn >= 40) return json_({ ok: false, why: "too many" });
      cache.put(dc, String(dn + 1), 600);
      var dt = tab_("Drafts", DHEAD), dv = dt.getDataRange().getValues(), row = [new Date(), clip_(d.name, 40), dapp, clip_(d.title, 100), dk, data, "'" + pin];
      for (var q = 1; q < dv.length; q++) if (first_(dv[q][1]) === dw && String(dv[q][2]) === dapp && String(dv[q][6]).replace(/\D/g, "") !== pin) return json_({ ok: false, why: "key" }); // someone else's save key
      for (var j = 1; j < dv.length; j++) if (first_(dv[j][1]) === dw && String(dv[j][2]) === dapp && String(dv[j][4]) === dk) {
        dt.getRange(j + 1, 1, 1, row.length).setValues([row]); return json_({ ok: true }); }
      dt.appendRow(row);
      return json_({ ok: true });
    }
    if (d.type === "read") { // a student opened a message
      var ms = tab_("Messages", MHEAD), mv = ms.getDataRange().getValues(), rn = first_(d.name);
      for (var i = 1; i < mv.length; i++) if (String(mv[i][4]) === String(d.id) && (String(mv[i][1]) === "*" || first_(mv[i][1]) === rn)) {
        var rb = String(mv[i][5] || ""), list = rb ? rb.split(", ") : [];
        if (list.map(first_).indexOf(rn) < 0) { list.push(clip_(d.name, 40)); ms.getRange(i + 1, 6).setValue(list.join(", ")); }
      }
      return json_({ ok: true });
    }
    if (d.type === "grade") {
      var total = num_(d.total, 500), score = Math.min(num_(d.score, 500), total);
      grades_().appendRow([new Date(), clip_(d.name, 40) || "(not signed in)", clip_(d.app, 60), clip_(d.appName, 80), clip_(d.quiz, 80),
        score, total, total ? Math.round(100 * score / total) : 0, d.passed ? "Yes" : "No", clip_(d.kind, 20), clip_(d.device, 20)]);
      return json_({ ok: true });
    }
    sheet_().appendRow([new Date(), clip_(d.name, 40) || "(not signed in)", clip_(d.app, 60), clip_(d.what, 80), clip_(d.device, 20), clip_(d.page, 120)]);
  } catch (x) {}
  return json_({ ok: true });
}

/** Control Center reads the list here, with the teacher code. */
function doGet(e) {
  var cache = CacheService.getScriptCache(), bad = Number(cache.get("bad") || 0);
  var P = (e && e.parameter) || {};
  if (P.kind === "inbox") { // a student's app checks for messages from Mr. Echols (last 7 days)
    var me = first_(P.name), since = Date.now() - 7 * 864e5;
    if (!me) return json_({ ok: true, rows: [] });
    var mv = tab_("Messages", MHEAD).getDataRange().getValues().slice(1);
    return json_({ ok: true, rows: mv.filter(function (r) { return new Date(r[0]).getTime() > since && (String(r[1]) === "*" || first_(r[1]) === me) && (!P.app || !r[2] || String(r[2]) === P.app); })
      .map(function (r) { return { at: new Date(r[0]).getTime(), id: String(r[4]), text: String(r[3]), all: String(r[1]) === "*",
        read: String(r[5] || "").split(", ").map(first_).indexOf(me) > -1 }; }) });
  }
  if (P.kind === "drafts") { // a student's app loads their saved work for one app
    var dme = first_(P.name), dpin = String(P.pin || "").replace(/\D/g, ""), pk = "pk:" + dme, pkn = Number(cache.get(pk) || 0);
    if (!dme || !P.app) return json_({ ok: true, rows: [] });
    if (pkn >= 10) return json_({ ok: false, wait: true }); // too many wrong save keys: wait 10 minutes
    var dr = tab_("Drafts", DHEAD).getDataRange().getValues().slice(1).filter(function (r) { return first_(r[1]) === dme && String(r[2]) === String(P.app); });
    if (dr.length && !dr.some(function (r) { return String(r[6]).replace(/\D/g, "") === dpin; })) { cache.put(pk, String(pkn + 1), 600); return json_({ ok: false, why: "key" }); }
    return json_({ ok: true, rows: dr
      .map(function (r) { return { at: new Date(r[0]).getTime(), key: String(r[4]), title: String(r[3]), data: String(r[5]) }; }) });
  }
  if (bad >= 10) return json_({ ok: false, wait: true });
  var code = String((e && e.parameter && e.parameter.code) || "").trim();
  var h = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, "echols-room2:" + code, Utilities.Charset.UTF_8)
    .map(function (b) { return ((b + 256) % 256).toString(16); }).map(function (x) { return x.length < 2 ? "0" + x : x; }).join("");
  if (h !== CODE_HASH) { cache.put("bad", String(bad + 1), 600); return json_({ ok: false }); }
  if (P.kind === "videos") {
    var vt = tab_("Videos", VHEAD), vv = vt.getDataRange().getValues().slice(1).slice(-500);
    return json_({ ok: true, rows: vv.map(function (r) { return { at: new Date(r[0]).getTime(), name: String(r[1]), app: String(r[2]), sentence: String(r[3]), secs: Number(r[4]) || 0, id: String(r[5]), url: String(r[6]) }; }) });
  }
  if (P.kind === "video") { // send one video to the teacher view so it plays inside the app
    var f = DriveApp.getFileById(String(P.id));
    if (!inFolder_(f)) return json_({ ok: false });
    return json_({ ok: true, mime: f.getMimeType(), data: Utilities.base64Encode(f.getBlob().getBytes()) });
  }
  if (P.kind === "delvideo") {
    var dt = tab_("Videos", VHEAD), dv = dt.getDataRange().getValues();
    for (var j = dv.length - 1; j >= 1; j--) if (String(dv[j][5]) === String(P.id)) {
      try { var df = DriveApp.getFileById(String(P.id)); if (inFolder_(df)) df.setTrashed(true); } catch (x) {}
      dt.deleteRow(j + 1);
    }
    return json_({ ok: true });
  }
  if (P.kind === "send") { // teacher sends a message: to = a first name, or * for everyone
    var text = clip_(P.text, 500); if (!text) return json_({ ok: false });
    var id = String(Date.now()) + Math.floor(Math.random() * 1000);
    tab_("Messages", MHEAD).appendRow([new Date(), P.to === "*" ? "*" : clip_(P.to, 40), clip_(P.app, 60), text, id, ""]);
    return json_({ ok: true, id: id });
  }
  if (P.kind === "essays") {
    var et = tab_("Essays", EHEAD), ev = et.getDataRange().getValues().slice(1).slice(-400);
    return json_({ ok: true, rows: ev.map(function (r) { return { at: new Date(r[0]).getTime(), name: String(r[1]), app: String(r[2]), title: String(r[3]), essay: String(r[4]), words: Number(r[5]) || 0, passive: Number(r[6]) || 0 }; }) });
  }
  if (P.kind === "messages") {
    var mt = tab_("Messages", MHEAD), mr = mt.getDataRange().getValues().slice(1).slice(-300);
    return json_({ ok: true, rows: mr.filter(function (r) { return !P.app || !r[2] || String(r[2]) === P.app; }).map(function (r) { return { at: new Date(r[0]).getTime(), to: String(r[1]), app: String(r[2]), text: String(r[3]), id: String(r[4]), readBy: String(r[5] || "") }; }) });
  }
  if (P.kind === "delmsg") {
    var xt = tab_("Messages", MHEAD), xv = xt.getDataRange().getValues();
    for (var k = xv.length - 1; k >= 1; k--) if (String(xv[k][4]) === String(P.id)) xt.deleteRow(k + 1);
    return json_({ ok: true });
  }
  if (e.parameter.kind === "grades") {
    var g = grades_();
    if (e.parameter.clear === "1") { if (g.getLastRow() > 1) g.deleteRows(2, g.getLastRow() - 1); return json_({ ok: true, rows: [] }); }
    var gv = g.getDataRange().getValues().slice(1).slice(-5000);
    return json_({ ok: true, rows: gv.map(function (r) { return { at: new Date(r[0]).getTime(), name: String(r[1]), app: String(r[2]), appName: String(r[3]), quiz: String(r[4]),
      score: Number(r[5]) || 0, total: Number(r[6]) || 0, pct: Number(r[7]) || 0, passed: r[8] === "Yes", kind: String(r[9]) }; }) });
  }
  if (e.parameter.clear === "1") { var s = sheet_(); if (s.getLastRow() > 1) s.deleteRows(2, s.getLastRow() - 1); return json_({ ok: true, rows: [] }); }
  var v = sheet_().getDataRange().getValues().slice(1).slice(-500);
  return json_({ ok: true, rows: v.map(function (r) { return { at: new Date(r[0]).getTime(), name: String(r[1]), app: String(r[2]), what: String(r[3]), device: String(r[4]) }; }) });
}
