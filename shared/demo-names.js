/* Demo names: show made-up students in Control Center and My Apps, for screen recordings and demos.
   Turn on with ?demo on either page (or the Demo names button in Control Center); turn off with ?demo=off.
   It is remembered on this computer only. While it is on:
   - every class list, assignment and blocked list is shown with made-up names;
   - Save looks normal but only changes a pretend copy on this computer, never the real settings file;
   - My Apps signs in the made-up students and shows what was "saved" in the pretend copy.
   Students' own Chromebooks are never affected. */
window.ECDemoNames = (function () {
  var FLAG = "ec-demo-names", STORE = "ec-demo-gate";
  var NAMES = ["Ava", "Ben", "Carlos", "Dana", "Eli", "Fatima", "Grace", "Hiro", "Imani", "Jordan", "Kai", "Lena"];
  function ls(k, v) {
    try {
      if (v === undefined) return localStorage.getItem(k);
      if (v === null) localStorage.removeItem(k); else localStorage.setItem(k, v);
    } catch (e) { return null; }
  }
  var q = (location.search.match(/[?&]demo(=([^&]*))?/) || null);
  if (q) {
    if (q[2] === "off" || q[2] === "0") { ls(FLAG, null); ls(STORE, null); }
    else ls(FLAG, "1");
  }
  function on() { return ls(FLAG) === "1"; }
  function first(n) { return String(n || "").trim().split(/[\s\-_]+/)[0].toLowerCase().replace(/[^a-z]/g, ""); }
  function low(n) { return n.toLowerCase(); }

  /* the real settings, shown with made-up names (or the pretend copy, once something was "saved") */
  function view(real) {
    var saved = null;
    try { saved = JSON.parse(ls(STORE) || "null"); } catch (e) { saved = null; }
    if (saved && typeof saved === "object") return saved;
    var j = JSON.parse(JSON.stringify(real || {}));
    j.roster = NAMES.slice();
    j.blocked = [];
    j.tools = {};
    delete j.kick;
    var apps = j.apps || {};
    Object.keys(apps).forEach(function (k) {
      var s = apps[k];
      if (s && s.mode === "assigned") s.students = NAMES.slice(0, Math.min((s.students || []).length, 3)).map(low);
    });
    j.apps = apps;
    return j;
  }
  function save(cfg) {
    var c = JSON.parse(JSON.stringify(cfg || {}));
    c.updated = new Date().toISOString();
    ls(STORE, JSON.stringify(c));
    return c.updated;
  }
  function turnOff() { ls(FLAG, null); ls(STORE, null); }
  function turnOn() { ls(FLAG, "1"); }

  /* Control Center: route its loads and saves through the pretend copy */
  function wrapAdmin(GA) {
    if (!GA || !on() || GA.__demo) return;
    var load = GA.load;
    GA.load = function () { return load().then(view); };
    GA.save = function (c) { return Promise.resolve({ stamp: save(c) }); };
    GA.waitLive = function (stamp, cb) { setTimeout(function () { cb(true); }, 300); };
    GA.hasKey = function () { return true; };
    GA.__demo = true;
  }
  return { on: on, view: view, save: save, turnOn: turnOn, turnOff: turnOff, wrapAdmin: wrapAdmin, names: NAMES, first: first };
})();
