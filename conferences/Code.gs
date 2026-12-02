// Parent Conference Sign-Up → Google Sheet  (version 2)
//
// Easiest setup: open Control Center → Parent conferences, and follow the steps there.
// Its "Copy the script" button fills in your teacher code for you.
//
// By hand: change TEACHER_CODE below, paste into Extensions > Apps Script in a new Google Sheet, Save,
// then Deploy > New deployment > Web app (Execute as: Me, Who has access: Anyone).
//
// The sign-up page decides which days are offered, so adding days never needs a change here.

const TEACHER_CODE = 'change-me';
const TIMES = ['14:30', '14:45', '15:00', '15:15'];
const TZ = 'America/New_York';
const VERSION = 2;

const BOOK_HEADERS = ['Booked at', 'Slot', 'Date', 'Time', 'Parent', 'Student', 'Contact', 'Notes'];
const REQ_HEADERS = ['Sent at', 'Preferred date', 'Preferred time', 'Parent', 'Student', 'Contact', 'Notes'];

// Optional: run once to make the tabs now (they are also made with the first booking).
function setup() { sheet_('Bookings', BOOK_HEADERS); sheet_('Requests', REQ_HEADERS); }

// Page reads: ?action=slots | find&q=name | all&key=TEACHER_CODE
function doGet(e) {
  const p = e.parameter || {};
  if (!p.action || p.action === 'ping') return json_({ ok: true, app: 'conferences', version: VERSION, codeSet: !keyProblem_(TEACHER_CODE) });
  if (p.action === 'slots') return json_({ ok: true, booked: bookings_().map(function (b) { return b.key; }) });
  if (p.action === 'find') {
    const q = String(p.q || '').trim().toLowerCase();
    if (q.length < 3) return json_({ ok: true, found: [] });
    const found = bookings_().filter(function (b) {
      return b.parent.toLowerCase().indexOf(q) > -1 || b.student.toLowerCase().indexOf(q) > -1;
    }).map(function (b) { return { key: b.key, student: b.student }; });
    return json_({ ok: true, found: found });
  }
  if (p.action === 'all') {
    const bad = keyProblem_(p.key); if (bad) return json_(bad);
    return json_({ ok: true, bookings: bookings_(), requests: requests_() });
  }
  return json_({ ok: false, error: 'action' });
}

// Page writes (POST body is JSON): book | request | cancel
function doPost(e) {
  let d; try { d = JSON.parse(e.postData.contents); } catch (x) { return json_({ ok: false, error: 'bad' }); }
  const lock = LockService.getScriptLock();
  lock.waitLock(15000);
  try {
    if (d.action === 'book') {
      const key = String(d.key || '');
      if (!validSlot_(key)) return json_({ ok: false, error: 'closed' });
      if (!clean_(d.parent) || !clean_(d.student) || !clean_(d.contact)) return json_({ ok: false, error: 'missing' });
      if (bookings_().some(function (b) { return b.key === key; })) return json_({ ok: false, error: 'taken' });
      sheet_('Bookings', BOOK_HEADERS).appendRow([new Date(), "'" + key, key.slice(0, 10), key.slice(11),
        clean_(d.parent), clean_(d.student), clean_(d.contact), clean_(d.note)]);
      return json_({ ok: true });
    }
    if (d.action === 'request') {
      if (!clean_(d.parent) || !clean_(d.student) || !clean_(d.contact)) return json_({ ok: false, error: 'missing' });
      sheet_('Requests', REQ_HEADERS).appendRow([new Date(), "'" + clean_(d.date), clean_(d.window),
        clean_(d.parent), clean_(d.student), clean_(d.contact), clean_(d.note)]);
      return json_({ ok: true });
    }
    if (d.action === 'cancel') {
      const bad = keyProblem_(d.teacherKey); if (bad) return json_(bad);
      const sh = sheet_('Bookings', BOOK_HEADERS), vals = sh.getDataRange().getValues();
      for (let i = vals.length - 1; i >= 1; i--) if (String(vals[i][1]) === String(d.key)) sh.deleteRow(i + 1);
      return json_({ ok: true });
    }
    return json_({ ok: false, error: 'action' });
  } finally { lock.releaseLock(); }
}

function validSlot_(key) {
  const m = /^(\d{4}-\d\d-\d\d)T(\d\d:\d\d)$/.exec(key); if (!m) return false;
  if (TIMES.indexOf(m[2]) < 0) return false;
  const p = m[1].split('-').map(Number), wd = new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay();
  if (wd === 0 || wd === 6) return false;
  return key > Utilities.formatDate(new Date(), TZ, "yyyy-MM-dd'T'HH:mm");
}
function keyProblem_(k) {
  if (!TEACHER_CODE || TEACHER_CODE === 'change-me') return { ok: false, error: 'setup' };
  return String(k || '') === TEACHER_CODE ? null : { ok: false, error: 'code' };
}
function bookings_() {
  const vals = sheet_('Bookings', BOOK_HEADERS).getDataRange().getValues().slice(1);
  return vals.filter(function (r) { return r[1]; }).map(function (r) {
    return { key: String(r[1]), parent: String(r[4]), student: String(r[5]), contact: String(r[6]), note: String(r[7]) };
  });
}
function requests_() {
  const vals = sheet_('Requests', REQ_HEADERS).getDataRange().getValues().slice(1);
  return vals.filter(function (r) { return r[3]; }).map(function (r) {
    return { date: String(r[1]), window: String(r[2]), parent: String(r[3]), student: String(r[4]), contact: String(r[5]), note: String(r[6]) };
  });
}
function sheet_(name, headers) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName(name);
  if (!sh) { sh = ss.insertSheet(name); sh.appendRow(headers); sh.getRange(1, 1, 1, headers.length).setFontWeight('bold'); sh.setFrozenRows(1); }
  return sh;
}
// Keeps text plain so nothing typed on the page runs as a formula in the sheet.
function clean_(v) { const s = String(v == null ? '' : v).trim().slice(0, 500); return /^[=+\-@]/.test(s) ? "'" + s : s; }
function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
