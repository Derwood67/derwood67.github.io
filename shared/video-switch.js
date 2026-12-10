/* Video recorder switch: lets Mr. Echols turn the video recorder OFF for everyone or for chosen students.
   Saves "videoOff" in /classgate.json ({"firstname": until-time, "*": until-time for everyone}; 0 = until turned back on).
   Apps with a recorder check it every 20 seconds and stop the camera right away (Active & Passive Voice).
   Used by Control Center and by the app's teacher view. Needs the GitHub key on this computer (same as Kick out). */
(function () {
  if (window.ECVideoSwitch) return;
  var FOREVER = 4102444800000; /* "until I turn it back on" */
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function cap(n) { n = String(n || ""); return n.charAt(0).toUpperCase() + n.slice(1); }
  function first(n) { return String(n || "").trim().split(/[\s\-_]+/)[0].toLowerCase().replace(/[^a-z]/g, ""); }
  function endOfDay() { var d = new Date(); d.setHours(23, 59, 0, 0); return d.getTime(); }
  function live(o) { var now = Date.now(), r = {}; Object.keys(o || {}).forEach(function (k) { if (+o[k] > now) r[k] = +o[k]; }); return r; }
  function untilText(t) { if (t >= FOREVER) return "until you turn it on"; if (t >= endOfDay() - 60000) return "rest of today"; var left = Math.ceil((t - Date.now()) / 60000); return left >= 60 ? "until " + new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : left + " min left"; }
  /* For apps: is the recorder off for this student right now? */
  function isOff(cfg, name) { var o = live(cfg && cfg.videoOff); return !!(o["*"] || o[first(name)]); }
  function mount(p) {
    var GA = window.GateAdmin; if (!p) return;
    if (!GA) { p.innerHTML = '<p class="note">Open Control Center to use the recorder switch.</p>'; return; }
    var roster = [], off = {}, picked = {}, mins = "forever", msg = "", busy = false, blocked = [];
    function draw() {
      var o = live(off), names = Object.keys(o).sort(function (a, b) { return a === "*" ? -1 : b === "*" ? 1 : a.localeCompare(b); });
      var h = '<h2 style="margin-top:0">🎥 Video recorder</h2><p class="note" style="margin:0 0 8px">Students not using the recorder the right way? Pick Everyone or some students and press <b>Turn recorder off</b>. Their camera stops within about 20 seconds and any video they were making is thrown away. Nothing else in the app changes.</p>';
      h += '<div class="vs-row" role="group" aria-label="Who to turn the recorder off for"><button type="button" class="vs-b ' + (picked["*"] ? "on" : "") + '" data-k="*" aria-pressed="' + !!picked["*"] + '">Everyone</button>';
      roster.forEach(function (n) { var f = first(n); h += '<button type="button" class="vs-b ' + (picked[f] ? "on" : "") + '" data-k="' + esc(f) + '" aria-pressed="' + !!picked[f] + '">' + esc(cap(f)) + "</button>"; });
      h += '</div><div class="vs-row"><label for="vsmins"><b>For</b></label><select id="vsmins" class="vs-sel">' +
        [["15", "15 minutes"], ["30", "30 minutes"], ["60", "1 hour"], ["day", "Rest of today"], ["forever", "Until I turn it back on"]].map(function (x) { return '<option value="' + x[0] + '"' + (x[0] === mins ? " selected" : "") + ">" + x[1] + "</option>"; }).join("") +
        '</select><button type="button" class="vs-go" id="vsgo"' + (busy ? " disabled" : "") + '>Turn recorder off</button></div>';
      if (names.length) h += '<p style="margin:10px 0 4px"><b>Recorder is OFF for:</b></p><div class="vs-row">' + names.map(function (n) { return '<span class="vs-chip">' + (n === "*" ? "Everyone" : esc(cap(n))) + " · " + untilText(o[n]) + ' <button type="button" class="vs-b" data-back="' + esc(n) + '">Turn on</button></span>'; }).join("") + '<button type="button" class="vs-b" id="vsall">Turn on for everyone</button></div>';
      else h += '<p class="note" style="margin:8px 0 0">The recorder is ON for everyone.</p>';
      h += '<p class="note" id="vsmsg" aria-live="polite" style="margin:6px 0 0">' + msg + "</p>";
      p.innerHTML = h;
      Array.prototype.forEach.call(p.querySelectorAll("[data-k]"), function (b) { b.onclick = function () { var f = b.getAttribute("data-k"); picked[f] = !picked[f]; if (!picked[f]) delete picked[f]; draw(); }; });
      p.querySelector("#vsmins").onchange = function (e) { mins = e.target.value; };
      p.querySelector("#vsgo").onclick = function () {
        var who = Object.keys(picked); if (!who.length) { msg = "Pick at least one student, or Everyone."; draw(); return; }
        var until = mins === "forever" ? FOREVER : mins === "day" ? endOfDay() : Date.now() + (+mins) * 60000;
        save(function (j) { who.forEach(function (n) { j[n] = Math.max(until, +j[n] || 0); }); }, "Recorder turned off for " + (who.indexOf("*") > -1 ? "everyone" : who.map(cap).join(", ")) + ". Cameras stop within about 20 seconds.", true);
      };
      Array.prototype.forEach.call(p.querySelectorAll("[data-back]"), function (b) { b.onclick = function () { var n = b.getAttribute("data-back"); save(function (j) { delete j[n]; }, "Recorder turned back on for " + (n === "*" ? "everyone" : cap(n)) + "."); }; });
      var all = p.querySelector("#vsall"); if (all) all.onclick = function () { save(function (j) { Object.keys(j).forEach(function (n) { delete j[n]; }); }, "Recorder turned back on for everyone."); };
    }
    function save(change, done, clear) {
      if (!GA.hasKey()) { msg = 'This computer needs your GitHub key once. <a href="/control/assign/#key" target="_blank" rel="noopener">Add it</a>, then try again.'; draw(); return; }
      busy = true; msg = "Saving…"; draw();
      GA.load().then(function (j) {
        j = j || {}; var k = (j.videoOff && typeof j.videoOff === "object") ? JSON.parse(JSON.stringify(j.videoOff)) : {};
        change(k); Object.keys(k).forEach(function (n) { if (!(+k[n] > Date.now())) delete k[n]; }); j.videoOff = k; return GA.save(j).then(function () { return k; });
      }).then(function (k) { off = k; busy = false; msg = esc(done); if (clear) picked = {}; draw(); },
        function (e) { busy = false; msg = e && e.message === "conflict" ? "The settings changed somewhere else. Try again." : "Could not save. Check your GitHub key, then try again."; draw(); });
    }
    if (!document.getElementById("vs-css")) { var st = document.createElement("style"); st.id = "vs-css";
      st.textContent = ".vs-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:6px 0}.vs-b{font:inherit;font-size:15px;min-height:40px;padding:6px 12px;border-radius:10px;border:2px solid #9aa4b2;background:transparent;color:inherit;cursor:pointer}.vs-b.on{background:#2453b3;border-color:#2453b3;color:#fff}.vs-sel{font:inherit;padding:8px;border:2px solid #9aa4b2;border-radius:10px;min-height:40px}.vs-go{font:inherit;font-weight:700;min-height:44px;padding:8px 16px;border-radius:10px;border:2px solid #b3261e;background:#b3261e;color:#fff;cursor:pointer}.vs-go:disabled{opacity:.5}.vs-chip{display:inline-flex;align-items:center;gap:6px;border:2px solid #b3261e;border-radius:10px;padding:4px 4px 4px 10px;font-size:15px}";
      document.head.appendChild(st); }
    draw();
    GA.load().then(function (j) { j = j || {}; blocked = (j.blocked || []).map(first);
      roster = (Array.isArray(j.roster) ? j.roster : []).filter(function (n) { return !/^(guest|demo)$/i.test(n) && blocked.indexOf(first(n)) < 0; });
      off = (j.videoOff && typeof j.videoOff === "object") ? j.videoOff : {}; draw(); }).catch(function () { msg = "Could not load the class settings."; draw(); });
  }
  window.ECVideoSwitch = { mount: mount, isOff: isOff, first: first };
})();
