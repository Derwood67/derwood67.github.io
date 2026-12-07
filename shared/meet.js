/* "Join Mr. Echols live" — a Google Meet button for Fluency Studio, Comprehension Studio and English Learner Studio.
   Turned on and given its link in Control Center ("Live help: Google Meet"), saved in /classgate.json as meetUrl + meetOn.
   Opens the Meet in a new tab (Google does not allow Meet inside another site). Hidden when off or during demos.
   Place it with an element that has data-meet-slot; otherwise it floats at the bottom left. */
(function () {
  if (window.ECMeet) return;
  var RX = /^https:\/\/meet\.google\.com\/[a-z0-9-]+(\?[\w=&.-]*)?$/i, btn = null;
  function make(url) {
    if (btn) { btn.href = url; return; }
    btn = document.createElement('a'); btn.href = url; btn.target = '_blank'; btn.rel = 'noopener'; btn.className = 'ec-meet';
    btn.setAttribute('translate', 'no');
    btn.innerHTML = '<span aria-hidden="true">📹</span> Join Mr. Echols live';
    btn.title = 'Opens Google Meet in a new tab. Come back to this tab to keep working.';
    var st = document.createElement('style');
    st.textContent = '.ec-meet{display:inline-flex;align-items:center;gap:6px;min-height:40px;padding:0 14px;border-radius:999px;background:#1E8E5A;color:#fff!important;font:700 14px/1 Inter,system-ui,sans-serif;text-decoration:none;box-shadow:0 2px 8px rgba(0,0,0,.2);white-space:nowrap}' +
      '.ec-meet:hover{background:#17744A}.ec-meet:focus-visible{outline:3px solid #FFD447;outline-offset:2px}.ec-meet.float{position:fixed;left:16px;bottom:16px;z-index:90}' +
      'html.ecd-on .ec-meet{display:none!important}';
    document.head.appendChild(st);
    var slot = document.querySelector('[data-meet-slot]');
    if (slot) slot.appendChild(btn); else { btn.classList.add('float'); document.body.appendChild(btn); }
  }
  function check() {
    fetch('/classgate.json?t=' + Date.now(), { cache: 'no-store' }).then(function (r) { return r.ok ? r.json() : {}; }).then(function (j) {
      if (j && j.meetOn && RX.test(j.meetUrl || '')) make(j.meetUrl);
      else if (btn) { btn.remove(); btn = null; }
    }).catch(function () {});
  }
  window.ECMeet = { check: check };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', check); else check();
  setInterval(function () { if (!document.hidden) check(); }, 120000);
})();
