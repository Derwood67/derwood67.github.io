/**
 * Teacher Watch & Grades — one Google Sheet for Mr. Echols' classroom apps.
 *   Tab "Attempts": students who type a wrong teacher code in a student app.
 *   Tab "Grades":   every required quiz and app quiz a student finishes (student, app name, score).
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
var CODE_HASH = "cf2d0fe7ea0a7780592080ef0bf415a6043a3d59aa5d72ace64d39c6e0837285"; // scrambled teacher code
var HEAD = ["When", "Student", "App", "What they tried", "Chromebook", "Page"];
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
  if (bad >= 10) return json_({ ok: false, wait: true });
  var code = String((e && e.parameter && e.parameter.code) || "").trim();
  var h = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, "echols-room2:" + code, Utilities.Charset.UTF_8)
    .map(function (b) { return ((b + 256) % 256).toString(16); }).map(function (x) { return x.length < 2 ? "0" + x : x; }).join("");
  if (h !== CODE_HASH) { cache.put("bad", String(bad + 1), 600); return json_({ ok: false }); }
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
