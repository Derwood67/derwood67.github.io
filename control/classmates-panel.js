/* "How Well Do You Know Your Classmates?" (/classmates/): lock or unlock the student Spin letters button.
   Saves "classmatesSpin":"open" in /classgate.json when unlocked; no key means locked (the default).
   Every Chromebook with the game open checks every 20 seconds. Needs the GitHub key on this computer (same as Kick out). */
(function () {
  function mount(p) {
    var GA = window.GateAdmin; if (!p) return;
    var open = false, msg = "", busy = false;
    function draw() {
      p.innerHTML = '<h2 style="margin-top:0">🌀 Classmates game: student spin</h2>' +
        '<p class="note" style="margin:0 0 8px">In <a href="/classmates/" target="_blank" rel="noopener">How Well Do You Know Your Classmates?</a> the student whose turn it is can re-spin the letters only when you unlock it. Your own Spin letters button in the game always works.</p>' +
        '<p style="margin:6px 0"><b>Student spin is ' + (open ? "UNLOCKED 🔓" : "LOCKED 🔒") + '</b></p>' +
        '<button type="button" class="btn pri" id="cmgo"' + (busy ? " disabled" : "") + '>' + (open ? "🔒 Lock student spin" : "🔓 Unlock student spin") + '</button>' +
        '<p class="note" aria-live="polite" style="margin:6px 0 0">' + msg + '</p>';
      p.querySelector("#cmgo").onclick = function () {
        if (!GA.hasKey()) { msg = 'This computer needs your GitHub key once. <a href="/control/assign/#key" target="_blank" rel="noopener">Add it</a>, then try again.'; draw(); return; }
        var want = !open; busy = true; msg = "Saving…"; draw();
        GA.load().then(function (j) { j = j || {}; if (want) j.classmatesSpin = "open"; else delete j.classmatesSpin; return GA.save(j); })
          .then(function () { open = want; busy = false; msg = (want ? "Unlocked" : "Locked") + " on every Chromebook. It takes about a minute to reach them."; draw(); },
            function (e) { busy = false; msg = e && e.message === "conflict" ? "The settings changed somewhere else. Try again." : "Could not save. Check your GitHub key, then try again."; draw(); });
      };
    }
    if (!GA) { p.innerHTML = '<p class="note">Open Control Center to use this switch.</p>'; return; }
    draw();
    GA.load().then(function (j) { open = !!(j && j.classmatesSpin === "open"); draw(); }).catch(function () { msg = "Could not load the class settings."; draw(); });
  }
  window.ECClassmatesSpin = { mount: mount };
})();
