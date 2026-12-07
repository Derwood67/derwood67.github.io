/* Long division box — students work a problem step by step: Divide, Multiply, Subtract, Bring down.
   Every box is typed by the student; a wrong box turns red and gives a short, plain hint (never the answer).
   Used by Long Division Lab and Check-In Challenge.

     ECLongDiv.mount(element, 618, 3, {
       onDone: function (r) { r.misses = number of wrong tries; r.q, r.r = quotient and remainder },
       color: "#2456a6"            optional accent colour
     });
*/
(function () {
  if (window.ECLongDiv) return;
  var css = ".ecld{font-family:inherit}" +
    ".ecld-say{font-size:19px;font-weight:700;margin:4px 0 10px;min-height:1.5em}" +
    ".ecld-say small{display:block;font-weight:400;font-size:15px;opacity:.8}" +
    ".ecld-wrap{overflow-x:auto;padding:4px 0}" +
    ".ecld-g{display:inline-grid;gap:0;font:700 30px/1.25 ui-monospace,'Courier New',monospace;padding:10px 16px 10px 10px;border-radius:12px;background:rgba(127,140,160,.08)}" +
    ".ecld-g>*{text-align:center;position:relative;min-height:1.3em;display:flex;align-items:center;justify-content:center}" +
    ".ecld-t{border-top:3px solid currentColor}.ecld-b{border-left:3px solid currentColor;border-top-left-radius:10px}" +
    ".ecld-u{border-bottom:3px solid currentColor}.ecld-m::before{content:'\\2212';position:absolute;left:-.7em}" +
    ".ecld-q{color:var(--ecld-c)}.ecld-hl{background:rgba(245,192,34,.45);border-radius:4px}" +
    ".ecld-dv{padding-right:6px;justify-content:flex-end}.ecld-r{color:var(--ecld-c);padding-left:10px;justify-content:flex-start;white-space:nowrap}" +
    ".ecld-new{animation:ecld-drop .5s ease-out}@keyframes ecld-drop{from{transform:translateY(-1.6em);opacity:.2}to{transform:none;opacity:1}}" +
    ".ecld input{font:inherit;width:100%;min-width:0;text-align:center;border:3px solid var(--ecld-c);border-radius:8px;background:#fffbe6;color:#14233a;padding:0;height:1.25em;letter-spacing:.06em}" +
    ".ecld input.bad{border-color:#c44536;background:#fde7e3}" +
    ".ecld-btns{display:flex;gap:10px;flex-wrap:wrap;margin-top:10px}" +
    ".ecld-btns button{font:inherit;font-weight:700;font-size:17px;min-height:46px;border-radius:12px;border:2px solid var(--ecld-c);padding:8px 18px;cursor:pointer;background:var(--ecld-c);color:#fff}" +
    ".ecld-btns button.alt{background:transparent;color:inherit}" +
    ".ecld-hint{margin-top:10px;border-left:5px solid #c44536;background:rgba(196,69,54,.1);padding:8px 12px;border-radius:8px;font-size:17px}" +
    ".ecld-ok{margin-top:10px;border-left:5px solid #23804a;background:rgba(35,128,74,.12);padding:8px 12px;border-radius:8px;font-size:17px}" +
    ".ecld-steps{display:flex;gap:6px;flex-wrap:wrap;margin:0 0 8px;font-size:14px;font-weight:700}" +
    ".ecld-steps span{padding:3px 10px;border-radius:99px;border:2px solid rgba(127,140,160,.4);opacity:.6}" +
    ".ecld-steps span.on{opacity:1;border-color:var(--ecld-c);background:var(--ecld-c);color:#fff}" +
    "@media (prefers-reduced-motion:reduce){.ecld-new{animation:none}}";
  var st = document.createElement("style"); st.textContent = css; (document.head || document.documentElement).appendChild(st);

  function plan(a, b) {
    var ds = String(a).split("").map(Number), cur = 0, started = false, steps = [];
    ds.forEach(function (d, i) {
      var prev = cur; cur = cur * 10 + d;
      if (!started && cur < b && i < ds.length - 1) return;
      started = true;
      var qd = Math.floor(cur / b), prod = qd * b, rem = cur - prod;
      steps.push({ i: i, prev: prev, d: d, cur: cur, qd: qd, prod: prod, rem: rem }); cur = rem;
    });
    return { ds: ds, steps: steps, q: Math.floor(a / b), r: a % b };
  }
  function countBy(b, n) { var o = []; for (var k = 1; k <= n; k++) o.push(b * k); return o.join(", "); }

  function mount(el, a, b, opt) {
    opt = opt || {};
    var P = plan(a, b), n = P.ds.length, first = P.steps[0];
    /* tasks in order */
    var T = [{ t: "fit" }];
    P.steps.forEach(function (s, k) {
      if (k > 0) T.push({ t: "bring", k: k });
      T.push({ t: "div", k: k }, { t: "mul", k: k }, { t: "sub", k: k });
    });
    T.push({ t: "done" });
    var ti = 0, misses = 0, tries = 0, fitDone = false, hint = "", lastNew = null;
    var got = {}; /* "div0": value shown, etc. */
    el.innerHTML = "";
    var root = document.createElement("div"); root.className = "ecld"; root.style.setProperty("--ecld-c", opt.color || "#2456a6");
    el.appendChild(root);

    function stage(t) { return { fit: 0, div: 0, mul: 1, sub: 2, bring: 3, done: 4 }[t]; }
    function prompt(task) {
      var s = task.k != null ? P.steps[task.k] : null;
      if (task.t === "fit") return ["Can " + b + " fit into " + P.ds[0] + "?", "Look at the first digit of " + a + "."];
      if (task.t === "div") return ["Divide: How many " + b + "s fit in " + s.cur + "?", s.qd === 0 ? "If none fit, type 0." : b >= 10 ? "Tip: round " + b + " to " + Math.round(b / 10) * 10 + " to estimate, then check with multiplying." : "Type the number on top, in the yellow column."];
      if (task.t === "mul") return ["Multiply: " + s.qd + " × " + b + " = ?", "Type it under " + s.cur + "."];
      if (task.t === "sub") return ["Subtract: " + s.cur + " − " + s.prod + " = ?", "Type what is left."];
      if (task.t === "bring") return ["Bring down the " + P.steps[task.k].d + ".", "Press the button to bring it down next to " + P.steps[task.k - 1].rem + "."];
      return [P.r ? "Nothing left to bring down. " + P.r + " is left over, so the remainder is " + P.r + "." : "Nothing left to bring down, and nothing is left over!",
        "Answer: " + a + " ÷ " + b + " = " + P.q + (P.r ? " R " + P.r : "")];
    }
    function cell(row, col, span, txt, cls) { return { row: row, col: col, span: span || 1, txt: txt, cls: cls || "" }; }
    function draw() {
      var task = T[ti], cells = [], row = 1;
      /* quotient row */
      P.steps.forEach(function (s, k) {
        if (got["div" + k] != null) cells.push(cell(1, s.i + 2, 1, s.qd, "ecld-q"));
        else if (task.t === "div" && task.k === k) cells.push(cell(1, s.i + 2, 1, null, "in"));
      });
      if (task.t === "done" && P.r) cells.push(cell(1, n + 2, 1, "R " + P.r, "ecld-r"));
      /* dividend row */
      cells.push(cell(2, 1, 1, b, "ecld-dv"));
      var hlFrom = -1, hlTo = -1, hlRow = 2;
      if (task.t === "div") {
        var s0 = P.steps[task.k];
        if (task.k === 0) { hlFrom = 0; hlTo = s0.i; }
        else { hlRow = 2 + task.k * 2; hlTo = s0.i; hlFrom = s0.i - String(s0.cur).length + 1; if (s0.prev === 0) hlFrom = s0.i - 1; }
      }
      if (task.t === "fit") { hlFrom = 0; hlTo = 0; }
      P.ds.forEach(function (d, i) { cells.push(cell(2, i + 2, 1, d, "ecld-t" + (i === 0 ? " ecld-b" : "") + (hlRow === 2 && i >= hlFrom && i <= hlTo ? " ecld-hl" : ""))); });
      /* work rows */
      P.steps.forEach(function (s, k) {
        var pr = 3 + k * 2, dr = pr + 1, pl = String(s.prod).length, rl = String(s.rem).length;
        var stepOn = task.k === k;
        if (got["mul" + k] != null) String(s.prod).split("").forEach(function (ch, c) { cells.push(cell(pr, s.i + 2 - pl + 1 + c, 1, ch, "ecld-u" + (c === 0 ? " ecld-m" : ""))); });
        else if (stepOn && task.t === "mul") cells.push(cell(pr, s.i + 2 - pl + 1, pl, null, "in ecld-u ecld-m"));
        if (got["sub" + k] != null) {
          var nextOn = (task.t === "div" && task.k === k + 1);
          var remStr = String(s.rem), start = s.i + 2 - rl + 1;
          if (P.steps[k + 1] && got["bring" + (k + 1)] && s.rem === 0) { remStr = "0"; start = s.i + 2; }
          for (var c = 0; c < remStr.length; c++) cells.push(cell(dr, start + c, 1, remStr[c], nextOn ? "ecld-hl" : ""));
          var nx = P.steps[k + 1];
          if (nx && got["bring" + (k + 1)]) cells.push(cell(dr, nx.i + 2, 1, nx.d, (nextOn ? "ecld-hl " : "") + (lastNew === "bring" + (k + 1) ? "ecld-new" : "")));
        } else if (stepOn && task.t === "sub") cells.push(cell(dr, s.i + 2 - rl + 1, rl, null, "in"));
      });
      var rows = 2 + P.steps.length * 2;
      var p = prompt(task), on = stage(task.t);
      var h = '<div class="ecld-steps" aria-hidden="true">' + ["Divide", "Multiply", "Subtract", "Bring down"].map(function (w, k) { return '<span class="' + (k === on ? "on" : "") + '">' + w + "</span>"; }).join("") + "</div>";
      h += '<p class="ecld-say" aria-live="polite">' + p[0] + "<small>" + p[1] + "</small></p>";
      h += '<div class="ecld-wrap"><div class="ecld-g" style="grid-template-columns:auto repeat(' + n + ',1.15em) auto;grid-template-rows:repeat(' + rows + ',auto)" role="group" aria-label="Long division of ' + a + " by " + b + '">';
      cells.forEach(function (c) {
        var pos = "grid-row:" + c.row + ";grid-column:" + c.col + " / span " + c.span;
        if (c.txt === null) h += '<div class="' + c.cls.replace("in", "") + '" style="' + pos + '"><input inputmode="numeric" autocomplete="off" maxlength="' + c.span + '" aria-label="' + p[0] + '" class="' + (hint ? "bad" : "") + '"></div>';
        else h += '<div class="' + c.cls + '" style="' + pos + '">' + c.txt + "</div>";
      });
      h += "</div></div>";
      if (task.t === "fit") h += '<div class="ecld-btns"><button type="button" data-fit="1">Yes, it fits</button><button type="button" class="alt" data-fit="0">No, it\'s too big</button></div>';
      else if (task.t === "bring") h += '<div class="ecld-btns"><button type="button" id="ecld-bring">Bring down the ' + P.steps[task.k].d + " ↓</button></div>";
      else if (task.t !== "done") h += '<div class="ecld-btns"><button type="button" id="ecld-chk">Check</button></div>';
      if (hint) h += '<div class="ecld-hint" role="alert">' + hint + "</div>";
      if (task.t === "done") h += '<div class="ecld-ok"><b>Check:</b> ' + P.q + " × " + b + " = " + (P.q * b).toLocaleString("en-US") + (P.r ? ", and " + (P.q * b).toLocaleString("en-US") + " + " + P.r + " = " + a.toLocaleString("en-US") : "") + ". ✔</div>";
      root.innerHTML = h;
      lastNew = null;
      var inp = root.querySelector("input");
      if (inp) { inp.focus({ preventScroll: true }); inp.addEventListener("keydown", function (e) { if (e.key === "Enter") { e.preventDefault(); check(inp.value); } }); }
      var ck = root.querySelector("#ecld-chk"); if (ck) ck.onclick = function () { check(inp ? inp.value : ""); };
      Array.prototype.forEach.call(root.querySelectorAll("[data-fit]"), function (bt) { bt.onclick = function () { fit(bt.getAttribute("data-fit") === "1"); }; });
      var br = root.querySelector("#ecld-bring"); if (br) br.onclick = function () { got["bring" + task.k] = 1; lastNew = "bring" + task.k; next(); };
      if (task.t === "done" && opt.onDone) opt.onDone({ misses: misses, q: P.q, r: P.r });
    }
    function next() { ti++; hint = ""; tries = 0; draw(); }
    function wrong(msg) { misses++; tries++; hint = msg; draw(); }
    function fit(yes) {
      var ok = yes === (P.ds[0] >= b);
      if (ok) {
        if (!yes) { hint = ""; }
        next();
      } else wrong(yes ? b + " is bigger than " + P.ds[0] + ", so it can't fit. We'll use the next digit too." : P.ds[0] + " is " + b + " or more, so " + b + " fits at least once.");
    }
    function check(v) {
      var task = T[ti], s = P.steps[task.k];
      v = String(v).replace(/\s/g, "");
      if (v === "" || !/^\d+$/.test(v)) { hint = "Type a number first."; draw(); return; }
      var x = Number(v);
      if (task.t === "div") {
        if (x === s.qd) { got["div" + task.k] = x; return next(); }
        if (x * b > s.cur) return wrong("Too big. " + x + " × " + b + " = " + x * b + ", which is more than " + s.cur + ". Try a smaller number.");
        return wrong("Too small. More " + b + "s still fit in " + s.cur + ". Count by " + b + "s: " + countBy(b, Math.min(3, Math.max(1, x))) + "…");
      }
      if (task.t === "mul") {
        if (x === s.prod) { got["mul" + task.k] = x; return next(); }
        return wrong("Not quite. Think of " + s.qd + " groups of " + b + "." + (tries >= 1 && s.qd > 0 ? " Count by " + b + "s " + s.qd + " times." : ""));
      }
      if (task.t === "sub") {
        if (x === s.rem) { got["sub" + task.k] = x; return next(); }
        if (x >= b && x <= s.cur && s.cur - s.prod === s.rem) return wrong("Not quite. Count up from " + s.prod + " to " + s.cur + ". Remember: what's left must be smaller than " + b + ".");
        return wrong("Not quite. Count up from " + s.prod + " to " + s.cur + ". How many jumps?");
      }
    }
    draw();
    return { misses: function () { return misses; } };
  }
  window.ECLongDiv = { mount: mount, plan: plan };
})();
