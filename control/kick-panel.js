/* Kick out: sign students out of every app right now, and keep them out for a while.
   Saves "kick" in classgate.json ({"firstname": until-time, "*": until-time for everyone}).
   Every app checks it (the class sign-in gate) and signs that student out within about a minute. */
(function () {
  var p = document.getElementById("kickp"), GA = window.GateAdmin;
  if (!p || !GA) return;
  var roster = [], kick = {}, picked = {}, mins = "15", msg = "", busy = false;
  function esc(s) { return String(s || "").replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function cap(n) { n = String(n || ""); return n.charAt(0).toUpperCase() + n.slice(1); }
  function endOfDay() { var d = new Date(); d.setHours(23, 59, 0, 0); return d.getTime(); }
  function untilText(t) {
    var left = Math.ceil((t - Date.now()) / 60000);
    if (t >= endOfDay() - 60000) return "rest of today";
    return left >= 60 ? "until " + new Date(t).toLocaleTimeString([], { hour: "numeric", minute: "2-digit" }) : left + " min left";
  }
  function live() { var now = Date.now(), o = {}; Object.keys(kick).forEach(function (k) { if (+kick[k] > now) o[k] = +kick[k]; }); return o; }
  function draw() {
    var k = live(), names = Object.keys(k).sort(function (a, b) { return a === "*" ? -1 : b === "*" ? 1 : a.localeCompare(b); });
    var h = '<h2>🚪 Kick out</h2><p class="note" style="margin:0">Pick students, choose how long, and press <b>Kick out</b>. They are signed out of every app within about a minute and can\'t sign back in until the time is up. You can let them back in early.</p>';
    h += '<div class="links" style="flex-wrap:wrap;gap:6px" role="group" aria-label="Students to kick out">';
    h += '<button type="button" class="btn ' + (picked["*"] ? "pri" : "gh") + '" data-k="*" aria-pressed="' + !!picked["*"] + '">Everyone</button>';
    roster.forEach(function (n) { var f = GA.first(n); h += '<button type="button" class="btn ' + (picked[f] ? "pri" : "gh") + '" data-k="' + esc(f) + '" aria-pressed="' + !!picked[f] + '">' + esc(cap(f)) + "</button>"; });
    h += "</div>";
    h += '<div class="links" style="align-items:center;flex-wrap:wrap"><label style="font-weight:700" for="kmins">For</label><select id="kmins" style="font:inherit;padding:9px;border:2px solid var(--line);border-radius:10px">' +
      [["5", "5 minutes"], ["15", "15 minutes"], ["30", "30 minutes"], ["60", "1 hour"], ["day", "Rest of today"]].map(function (o) { return '<option value="' + o[0] + '"' + (o[0] === mins ? " selected" : "") + ">" + o[1] + "</option>"; }).join("") +
      '</select><button type="button" class="btn pri" id="kgo"' + (busy ? " disabled" : "") + ' style="background:#b3261e;border-color:#b3261e">Kick out</button></div>';
    if (names.length) {
      h += '<div><b>Kicked out now:</b><div class="links" style="flex-wrap:wrap;gap:6px;margin-top:6px">' + names.map(function (n) {
        return '<span class="btn gh" style="cursor:default">' + (n === "*" ? "Everyone" : esc(cap(n))) + ' · ' + untilText(k[n]) + ' <button type="button" class="btn gh" data-back="' + esc(n) + '" style="min-height:30px;padding:4px 8px">Let back in</button></span>';
      }).join("") + '</div><div class="links" style="margin-top:6px"><button type="button" class="btn gh" id="kall">Let everyone back in</button></div></div>';
    } else h += '<p class="note" style="margin:0">Nobody is kicked out right now.</p>';
    h += '<p class="note" id="kmsg" aria-live="polite" style="margin:0">' + esc(msg) + "</p>";
    p.innerHTML = h;
    Array.prototype.forEach.call(p.querySelectorAll("[data-k]"), function (b) { b.onclick = function () { var f = b.getAttribute("data-k"); picked[f] = !picked[f]; if (!picked[f]) delete picked[f]; draw(); }; });
    p.querySelector("#kmins").onchange = function (e) { mins = e.target.value; };
    p.querySelector("#kgo").onclick = go;
    Array.prototype.forEach.call(p.querySelectorAll("[data-back]"), function (b) { b.onclick = function () { save(function (j) { delete j[b.getAttribute("data-back")]; }, "Let back in. It reaches the Chromebooks in about a minute."); }; });
    var all = p.querySelector("#kall"); if (all) all.onclick = function () { save(function (j) { Object.keys(j).forEach(function (n) { delete j[n]; }); }, "Everyone can sign back in. It reaches the Chromebooks in about a minute."); };
  }
  function go() {
    var who = Object.keys(picked);
    if (!who.length) { msg = "Pick at least one student, or Everyone."; draw(); return; }
    var until = mins === "day" ? endOfDay() : Date.now() + (+mins) * 60000;
    save(function (j) { who.forEach(function (n) { j[n] = Math.max(until, +j[n] || 0); }); }, (who.indexOf("*") > -1 ? "Everyone" : who.map(cap).join(", ")) + " kicked out. Their apps sign them out in about a minute.", true);
  }
  function save(change, done, clear) {
    if (!GA.hasKey()) { p.querySelector("#kmsg").innerHTML = 'This computer needs your GitHub key once. <a href="/control/assign/#key" target="_blank" rel="noopener">Add it</a>, then try again.'; return; }
    busy = true; msg = "Saving…"; draw();
    GA.load().then(function (j) {
      j = j || {}; var k = (j.kick && typeof j.kick === "object") ? JSON.parse(JSON.stringify(j.kick)) : {};
      change(k); j.kick = k; return GA.save(j).then(function () { return k; });
    }).then(function (k) {
      kick = k; busy = false; msg = done; if (clear) picked = {};
      if (window.EC_KICK_SAVED) window.EC_KICK_SAVED(live());
      draw();
    }, function (e) { busy = false; msg = e && e.message === "conflict" ? "The settings changed somewhere else. Try again." : "Could not save. Check your GitHub key, then try again."; draw(); });
  }
  GA.load().then(function (j) {
    j = j || {};
    roster = (Array.isArray(j.roster) ? j.roster : []).filter(function (n) { return !/^(guest|demo)$/i.test(n); });
    kick = (j.kick && typeof j.kick === "object") ? j.kick : {};
    draw();
  });
  draw();
  setInterval(function () { if (!busy && !document.hidden) draw(); }, 60000);
})();
