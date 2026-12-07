/* Darren Echols · Classroom Apps — the fun layer for student apps (loaded by shared/frame.js).
   Adds, in student apps only (apps listed in GOALS below):
     • an "I can…" learning goal strip under the top bar, with the app's standards
     • a soft doodle pattern behind light pages, in the subject's color (math shapes, books, sound waves, leaves…)
     • bouncy buttons (press and hover), using scale/translate so the apps' own animations are untouched
     • confetti and "Great job, Maya!" when a round ends: apps that use TK.record() report it, and
       finish screens ("You finished", "Time's up", "Mastered"…) are spotted when they appear.
   Apps can call ECFun.cheer() themselves, or turn the layer off with <script src="/shared/frame.js" data-fun="off">.
   Respects "reduce motion": no confetti or bounce, the cheer banner still shows. */
(function () {
  if (window.ECFun) return;
  var frame = document.querySelector('script[src*="/shared/frame.js"]');
  function fa(k) { return (frame && frame.getAttribute(k)) || ""; }
  if (fa("data-fun") === "off") return;

  /* ---------- one learning goal per student app (written for students) ---------- */
  var GOALS = {
    "spelling": "I can hear a word, spell it correctly, and use it in a sentence.",
    "novel-study": "I can explain each chapter's main idea, point of view and characters, and sum it up in my own words.",
    "love-amalia": "I can describe how a story is built and summarize what happened.",
    "lemonade-war": "I can answer questions about each section using details from the book.",
    "story-trail": "I can find the theme, main idea and point of view using details from the text.",
    "paragraph-quest": "I can write clear paragraphs with correct grammar, capitals and punctuation.",
    "word-parts": "I can use prefixes, suffixes and roots to figure out what a word means.",
    "note-taking-lab": "I can take short notes with the most important words and use them to explain what I read.",
    "minute-reading-sprint": "I can read words smoothly and correctly, and beat my own best score.",
    "phonics-sprint": "I can say the sounds letters make and use them to read new words.",
    "phonics-voice": "I can read letter sounds and words out loud clearly.",
    "fraction-summit": "I can find equivalent fractions and use them to add and subtract fractions.",
    "frog-hop-fractions": "I can place fractions on a number line and use models to compare them.",
    "fraction-hacktion": "I can use fraction shortcuts to solve problems and explain why they work.",
    "honeycomb-hustle": "I can solve math problems quickly and team up to plan a path.",
    "minute-math-sprint": "I can recall math facts quickly and beat my own starting score.",
    "crack-the-code": "I can use clues and careful thinking to figure out the secret code.",
    "fraction-bingo": "I can solve fraction problems and match each one to its answer.",
    "science-lab": "I can explain how forces, living things, and weather and the water cycle work.",
    "water-cycle-games": "I can explain how the sun's energy drives evaporation, condensation and precipitation.",
    "water-cycle-practice": "I can explain how the sun's energy drives evaporation, condensation and precipitation.",
    "research-lab": "I can research a topic, take notes from sources, and compare what I learn.",
    "landform-word-match": "I can match landform words to their meanings and use them in sentences.",
    "eog-road-trip": "I can show what I know in reading and math, and see which skills to practice next.",
    "check-in-challenge": "I can answer science, fraction and long division questions the way they appear on the EOG.",
    "reading-level-check": "I can read closely, use context clues and find text evidence to show my reading level.",
    "story-lab": "I can find the theme, main idea, plot and characters using details from the passage.",
    "minute-word-sprint": "I can quickly use prefixes, suffixes, plurals and past tense.",
    "puente": "I can practice math facts and letter sounds in English and Spanish.",
    "mountain-math-climb": "I can solve problems with all four operations and fractions.",
    "cross-math": "I can use number sense and all four operations to solve a puzzle.",
    "brain-blast": "We can show what we've learned across every subject.",
    "fluency-sprints": "I can read aloud smoothly, accurately and with expression.",
    "word-wise-bingo": "I can match vocabulary words to their meanings and spellings."
  };
  var NO_CODES = { "minute-reading-sprint": 1, "phonics-sprint": 1, "phonics-voice": 1 }; /* intervention apps: no grade-level code on screen */
  var path = decodeURIComponent(location.pathname).split("/").filter(Boolean);
  var APP = (path[0] || "").replace(/\.html?$/i, "").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  if (!GOALS[APP]) return; /* teacher apps, dashboards and Control Center stay as they are */

  var SUBJ = document.documentElement.getAttribute("data-ec-subject") || "tool";
  var ICON = { math: "🧮", ela: "📚", flu: "🗣️", sci: "🔬", rev: "🏆", tool: "⭐" }[SUBJ] || "⭐";
  var COL = { math: "#1f5fbf", ela: "#7a3fb0", flu: "#c2410c", sci: "#0f8a5f", rev: "#b4235a", tool: "#475569" }[SUBJ] || "#475569";
  var reduce = false; try { reduce = matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
  var CODE_RX = /^(NC\.)?(K|\d)\.[A-Z]{1,4}\.\d+[a-z]?$|^(RL|RI|RF|W|SL|L)\.\d\.\d+[a-z]?$|^(PS|LS|ESS)\.\d\.\d(\.\d)?$/;
  var codes = NO_CODES[APP] ? [] : fa("data-tags").split("|").map(function (s) { return s.trim(); }).filter(function (s) { return CODE_RX.test(s); });
  function ss(k, v) { try { if (v === undefined) return sessionStorage.getItem(k); sessionStorage.setItem(k, v); } catch (e) { return null; } }
  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }

  /* ---------- doodle patterns (soft, in the subject color) ---------- */
  var DOODLE = {
    math: '<path d="M20 14v16M12 22h16"/><path d="M70 18l10 18H60z"/><circle cx="105" cy="26" r="9"/><path d="M28 78h16M36 70v16M40 102l12-12"/><text x="74" y="92" font-size="18" font-family="Arial" font-weight="700">½</text><rect x="96" y="80" width="16" height="16" rx="2"/>',
    ela: '<path d="M14 20q12-6 22 0v22q-10-6-22 0zM36 20q10-6 22 0v22q-10-6-22 0z"/><path d="M92 14l4 9 10 1-7 7 2 10-9-5-9 5 2-10-7-7 10-1z"/><text x="20" y="92" font-size="20" font-family="Georgia" font-weight="700">Aa</text><path d="M84 78l24 24M84 102l6-2 18-18-4-4-18 18z"/>',
    flu: '<path d="M14 18h34a6 6 0 016 6v14a6 6 0 01-6 6H30l-8 8v-8h-8a6 6 0 01-6-6V24a6 6 0 016-6z"/><path d="M84 22q6 8 0 16M92 16q12 14 0 28M100 10q18 20 0 40"/><path d="M24 88q8-10 16 0t16 0"/><circle cx="96" cy="92" r="6"/><path d="M102 92V74l10 4"/>',
    sci: '<path d="M22 14q16 12 0 34q-16-22 0-34z"/><path d="M84 46q-24-2-20-26q24 2 20 26zM84 46L66 22"/><circle cx="30" cy="92" r="5"/><ellipse cx="30" cy="92" rx="18" ry="7"/><ellipse cx="30" cy="92" rx="18" ry="7" transform="rotate(60 30 92)"/><path d="M84 80q10-14 26 0M90 94q8-10 18 0"/><path d="M96 104v6M104 104v6"/>',
    rev: '<path d="M30 12l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z"/><path d="M76 28l8 8 16-18"/><path d="M20 80h20v6a10 10 0 01-20 0zM30 96v8M22 106h16M20 82h-6a5 5 0 006 8M40 82h6a5 5 0 01-6 8"/><circle cx="94" cy="92" r="12"/><path d="M89 92l4 4 7-8"/>',
    tool: '<circle cx="30" cy="30" r="10"/><path d="M80 20l20 20M100 20L80 40"/><circle cx="90" cy="92" r="10"/><path d="M20 84h20v20H20z"/>'
  };
  function patternURL() {
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="128" height="128" viewBox="0 0 128 128"><g fill="none" stroke="' + COL + '" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" stroke-opacity=".13" fill-opacity=".13">' +
      DOODLE[SUBJ || "tool"].replace(/<text /g, '<text fill="' + COL + '" stroke="none" ') + "</g></svg>";
    return 'url("data:image/svg+xml,' + encodeURIComponent(svg) + '")';
  }
  function lightBody() {
    try {
      var cs = getComputedStyle(document.body);
      if (cs.backgroundImage && cs.backgroundImage !== "none") return false;
      var m = (cs.backgroundColor || "").match(/\d+(\.\d+)?/g); if (!m) return true;
      if (m.length === 4 && +m[3] === 0) { m = (getComputedStyle(document.documentElement).backgroundColor || "").match(/\d+(\.\d+)?/g) || [255, 255, 255]; if (m.length === 4 && +m[3] === 0) return true; }
      return (0.2126 * m[0] + 0.7152 * m[1] + 0.0722 * m[2]) / 255 > 0.72;
    } catch (e) { return false; }
  }

  /* ---------- styles ---------- */
  var css = '' +
    'html.ec-fun.ec-fun-bg body{background-image:' + patternURL() + ';background-size:128px 128px;background-attachment:fixed}' +
    '.ec-goal{position:relative;z-index:2147482999;display:flex;align-items:center;gap:12px;padding:9px max(16px,env(safe-area-inset-left,0px));background:linear-gradient(90deg,' + COL + '14,' + COL + '06 60%,#fff0);background-color:#fff;border-bottom:2px dashed ' + COL + '55;font:600 15.5px/1.35 var(--ec-body,system-ui);color:#14213a}' +
    '.ec-goal-ic{flex:none;width:36px;height:36px;border-radius:12px;display:grid;place-items:center;font-size:20px;background:' + COL + ';box-shadow:0 3px 0 ' + COL + '99}' +
    '.ec-goal-k{display:block;font:800 11px/1 var(--ec-mono,monospace);letter-spacing:.12em;text-transform:uppercase;color:' + COL + ';margin-bottom:3px}' +
    '.ec-goal-t{flex:1;min-width:0}' +
    '.ec-goal-c{display:inline-block;margin-left:6px;font:700 11.5px/1 var(--ec-mono,monospace);padding:4px 8px;border-radius:999px;background:' + COL + '18;color:' + COL + ';vertical-align:2px;white-space:nowrap}' +
    '.ec-goal-x{flex:none;border:0;background:transparent;color:#55627a;font:700 20px/1 system-ui;width:36px;height:36px;border-radius:10px;cursor:pointer}' +
    '.ec-goal-x:hover{background:' + COL + '18}.ec-goal-x:focus-visible{outline:3px solid #f2b705}' +
    '.ec-goal-mini{position:fixed;left:12px;bottom:12px;z-index:2147482990;border:0;border-radius:14px;width:44px;height:44px;font-size:22px;background:' + COL + ';box-shadow:0 4px 0 ' + COL + '99,0 8px 18px rgba(0,0,0,.18);cursor:pointer}' +
    '@media (max-width:640px){.ec-goal{font-size:14px;gap:9px}.ec-goal-ic{width:30px;height:30px;font-size:17px}}' +
    /* bouncy buttons: scale/translate are separate from transform, so the apps' own animations keep working */
    'html.ec-fun:not(.ec-still) button:not(:disabled),html.ec-fun:not(.ec-still) [role=button],html.ec-fun:not(.ec-still) a.btn{transition:scale .12s ease,translate .15s ease,box-shadow .15s ease}' +
    'html.ec-fun:not(.ec-still) button:not(:disabled):hover,html.ec-fun:not(.ec-still) a.btn:hover{translate:0 -2px}' +
    'html.ec-fun:not(.ec-still) button:not(:disabled):active,html.ec-fun:not(.ec-still) [role=button]:active,html.ec-fun:not(.ec-still) a.btn:active{scale:.95;translate:0 0}' +
    /* cheer */
    '.ec-cheer{position:fixed;left:50%;top:18%;z-index:2147483600;transform:translate(-50%,0);background:#fff;border:4px solid ' + COL + ';border-radius:22px;padding:18px 26px 16px;text-align:center;box-shadow:0 8px 0 ' + COL + '55,0 24px 50px rgba(0,0,0,.25);font-family:var(--ec-display,system-ui);color:#14213a;max-width:min(440px,90vw);pointer-events:auto}' +
    '.ec-cheer b{display:block;font:800 30px/1.1 var(--ec-display,system-ui);letter-spacing:-.01em}' +
    '.ec-cheer span{display:block;font:600 16px/1.4 var(--ec-body,system-ui);color:#55627a;margin-top:6px}' +
    '.ec-cheer .ec-cheer-e{font-size:40px;line-height:1;margin-bottom:6px}' +
    '@keyframes ecPop{0%{opacity:0;scale:.6}60%{opacity:1;scale:1.08}100%{scale:1}}@keyframes ecOut{to{opacity:0;translate:0 -14px}}' +
    'html:not(.ec-still) .ec-cheer{animation:ecPop .45s cubic-bezier(.2,1.4,.4,1)}.ec-cheer.out{animation:ecOut .35s ease forwards}' +
    '.ec-confetti{position:fixed;inset:0;z-index:2147483590;pointer-events:none}';
  var st = document.createElement("style"); st.id = "ec-fun-css"; st.textContent = css; document.head.appendChild(st);
  document.documentElement.classList.add("ec-fun");
  if (reduce) document.documentElement.classList.add("ec-still");

  /* ---------- learning goal strip ---------- */
  var GKEY = "ec-goal-hidden:" + APP;
  function goal() {
    if (document.querySelector(".ec-goal")) return;
    var bar = document.querySelector(".ec-bar"); if (!bar) return;
    var after = document.querySelector(".ec-std-note") || bar;
    var g = document.createElement("div"); g.className = "ec-goal"; g.setAttribute("role", "note"); g.setAttribute("aria-label", "Learning goal");
    g.innerHTML = '<span class="ec-goal-ic" aria-hidden="true">' + ICON + '</span><span class="ec-goal-t"><span class="ec-goal-k">' + (GOALS[APP].indexOf("We ") === 0 ? "Our goal today" : "My goal today") + '</span>' + esc(GOALS[APP]) +
      codes.map(function (c) { return '<span class="ec-goal-c">' + esc(c) + "</span>"; }).join("") + '</span><button type="button" class="ec-goal-x" aria-label="Hide the learning goal" title="Hide">×</button>';
    after.after(g);
    g.querySelector(".ec-goal-x").onclick = function () { ss(GKEY, "1"); g.remove(); mini(); };
  }
  function mini() {
    if (document.querySelector(".ec-goal-mini")) return;
    var m = document.createElement("button"); m.type = "button"; m.className = "ec-goal-mini"; m.textContent = ICON;
    m.title = "Show my learning goal"; m.setAttribute("aria-label", "Show my learning goal");
    m.onclick = function () { try { sessionStorage.removeItem(GKEY); } catch (e) {} m.remove(); goal(); };
    document.body.appendChild(m);
  }

  /* ---------- cheer: confetti + "Great job, Maya!" ---------- */
  var lastCheer = 0;
  function who() { var n = ""; try { n = (window.ClassGate && (ClassGate.who ? ClassGate.who() : ClassGate.name())) || sessionStorage.getItem("echols-classgate-name") || ""; } catch (e) {} n = String(n).trim().split(/\s+/)[0] || ""; return /^guest$/i.test(n) ? "" : n; }
  var LINES = [["🎉", "Great job"], ["🌟", "You did it"], ["🚀", "Way to go"], ["💪", "Nice work"], ["🏆", "Awesome effort"], ["✨", "Super job"]];
  var NEXT = ["Your brain just grew a little stronger.", "Practice makes progress!", "Keep it up. Every round makes you better.", "Try another round and beat your best!", "Mistakes help us learn. Keep going!"];
  function confetti() {
    if (reduce) return;
    var c = document.createElement("canvas"); c.className = "ec-confetti"; c.setAttribute("aria-hidden", "true");
    var W = c.width = innerWidth, H = c.height = innerHeight, x = c.getContext("2d"); document.body.appendChild(c);
    var cols = [COL, "#f2b705", "#ff6b6b", "#22c55e", "#3b82f6", "#a855f7", "#f97316"], ps = [];
    for (var i = 0; i < 150; i++) ps.push({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .35, vx: (Math.random() - .5) * 16, vy: -Math.random() * 15 - 4, r: Math.random() * 6 + 4, c: cols[i % cols.length], a: Math.random() * 6, s: (Math.random() - .5) * .3, sh: i % 3 });
    var t0 = performance.now();
    (function step(t) {
      var k = (t - t0) / 1000; x.clearRect(0, 0, W, H);
      ps.forEach(function (p) {
        p.vy += .45; p.vx *= .99; p.x += p.vx; p.y += p.vy; p.a += p.s;
        x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.globalAlpha = Math.max(0, 1 - Math.max(0, k - 1.6)); x.fillStyle = p.c;
        if (p.sh === 0) x.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2); else if (p.sh === 1) { x.beginPath(); x.arc(0, 0, p.r / 2.4, 0, 7); x.fill(); } else { x.beginPath(); x.moveTo(0, -p.r / 2); x.lineTo(p.r / 2, p.r / 2); x.lineTo(-p.r / 2, p.r / 2); x.fill(); }
        x.restore();
      });
      if (k < 2.6) requestAnimationFrame(step); else c.remove();
    })(t0);
  }
  function chime() {
    try {
      if (localStorage.getItem("ec-demo-muted") === "1") return;
      var A = window.AudioContext || window.webkitAudioContext; if (!A) return;
      var ac = ECFun._ac || (ECFun._ac = new A()), now = ac.currentTime;
      [523.25, 659.25, 783.99, 1046.5].forEach(function (f, i) {
        var o = ac.createOscillator(), g = ac.createGain(); o.type = "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(0, now + i * .09); g.gain.linearRampToValueAtTime(.08, now + i * .09 + .02); g.gain.exponentialRampToValueAtTime(.001, now + i * .09 + .5);
        o.connect(g); g.connect(ac.destination); o.start(now + i * .09); o.stop(now + i * .09 + .55);
      });
    } catch (e) {}
  }
  function cheer(o) {
    o = o || {};
    if (Date.now() - lastCheer < 15000) return; lastCheer = Date.now();
    var n = who(), L = LINES[Math.floor(Math.random() * LINES.length)];
    var pct = (o.total ? Math.round(o.score / o.total * 100) : null);
    var sub = o.text || (pct !== null ? (pct >= 80 ? "You got " + o.score + " out of " + o.total + ". " : "You got " + o.score + " out of " + o.total + ". ") + NEXT[Math.floor(Math.random() * NEXT.length)] : NEXT[Math.floor(Math.random() * NEXT.length)]);
    var old = document.querySelector(".ec-cheer"); if (old) old.remove();
    var b = document.createElement("div"); b.className = "ec-cheer"; b.setAttribute("role", "status");
    b.innerHTML = '<div class="ec-cheer-e" aria-hidden="true">' + L[0] + "</div><b>" + esc(L[1] + (n ? ", " + n : "") + "!") + "</b><span>" + esc(sub) + "</span>";
    b.onclick = function () { b.remove(); };
    document.body.appendChild(b); confetti(); chime();
    setTimeout(function () { b.classList.add("out"); setTimeout(function () { b.remove(); }, 400); }, 4200);
  }

  /* finish screens: a heading or results box with words like these appears (was hidden, now shows) */
  var DONE = /\b(great job|nice work|you did it|well done|round (complete|done|over)|quiz complete|sprint (complete|done|over)|you (passed|win|won|finished|cracked|reached|made it|solved)|summit reached|mastered|mastery|final score|your score|all done|time'?s up|puzzle solved|section complete|chapter complete|congratulations|all pairs matched|matched them all)\b/i;
  var SEL = "h1,h2,h3,h4,[role=dialog],[role=alertdialog],[class*=result],[class*=finish],[class*=done],[class*=complete],[class*=congrat],[class*=celebrat],[class*=win],[class*=summary],[class*=final],[id*=result],[id*=finish],[id*=done],[id*=final],[id*=summary]";
  var shown = new WeakSet(), primed = false;
  function vis(e) { if (!e.isConnected) return false; var r = e.getClientRects(); if (!r.length) return false; var cs = getComputedStyle(e); return cs.visibility !== "hidden" && +cs.opacity > 0.05; }
  function ours(e) { return !!(e.closest && e.closest(".ec-bar,.ec-goal,.ec-cheer,.ec-std-note,#cg-ov,.tk-panel,.tk-dock,#ecw-ban,[data-tk],.ec-guest,[class~=fb],[class*=feedback],[class*=hint]")); }
  function scan() {
    var hit = null, list = document.querySelectorAll(SEL);
    for (var i = 0; i < list.length; i++) {
      var e = list[i]; if (ours(e)) continue;
      var t = (e.innerText || "").trim(); if (!t || t.length > 400) { shown.delete(e); continue; }
      var on = DONE.test(t) && vis(e);
      if (on && !shown.has(e)) { shown.add(e); if (primed && !hit) hit = e; }
      else if (!on) shown.delete(e);
    }
    primed = true;
    if (hit) cheer(scoreFrom(hit));
  }
  function scoreFrom(e) { var box = e.closest("section,article,[role=dialog],div") || e, t = (box.innerText || "").slice(0, 600), m = t.match(/(\d{1,3})\s*(?:\/|out of)\s*(\d{1,3})/i); return m && +m[2] > 0 && +m[1] <= +m[2] ? { score: +m[1], total: +m[2] } : {}; }

  /* apps that report rounds with TK.record() */
  function hookTK() {
    if (!window.TK || window.TK._funHooked || !window.TK.record) return;
    var r0 = window.TK.record; window.TK._funHooked = true;
    window.TK.record = function (r) { var out = r0.apply(this, arguments); try { if (!(window.TK.isDemo && window.TK.isDemo())) cheer(r && r.total ? { score: +r.score || 0, total: +r.total } : {}); } catch (e) {} return out; };
  }

  window.ECFun = { cheer: cheer, app: APP };
  function start() {
    if (lightBody()) document.documentElement.classList.add("ec-fun-bg");
    if (ss(GKEY)) mini(); else goal();
    hookTK();
    var tries = 0, w = setInterval(function () { if (!document.querySelector(".ec-goal") && !document.querySelector(".ec-goal-mini")) { if (ss(GKEY)) mini(); else goal(); } hookTK(); if (++tries > 20) clearInterval(w); }, 250);
    setTimeout(function () { scan(); setInterval(function () { if (!document.hidden) scan(); }, 700); }, 1200);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start); else start();
})();
