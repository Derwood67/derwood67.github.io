/* Video course player: an Articulate Storyline-style player (menu, transcript, resources, seek bar, captions,
   Prev/Next locked until each activity is done) with Mr. Echols as the video host.
   Used by /comprehension-studio/ and /english-learner-studio/.
   VC.init(APP) — APP = { id, name, sub, home:{h,p}, theme, el:true|false, lessons:[...] }
   Slide types: title, host, passage, tap, sort, choice, write, vocab, listen, build, say, results.
   A slide with clip:"name" plays video/<lesson>-<name>.(mp4|webm) if it exists (or a clip recorded on this
   computer), with captions timed from its script (slide.say). Without a clip, the script is narrated. */
(function () {
const $ = s => document.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const strip = h => String(h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const sen = h => { const t = strip(h); return /[.?!:]$/.test(t) ? t : t + '.'; };
const store = { get(k, d) { try { const v = localStorage.getItem(k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} } };
const norm = w => w.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’']/g, '').replace(/[^a-z0-9]/g, '');
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
function ECok(v){var h=0,s="echols-room2:"+String(v==null?"":v).trim();for(var i=0;i<s.length;i++)h=(h*131+s.charCodeAt(i))>>>0;return h===1553727227}
const LANGS = [['en', 'English', 'en-US'], ['es', 'Español', 'es'], ['fr', 'Français', 'fr'], ['zh', '中文 (普通话)', 'zh-CN'], ['pt', 'Português', 'pt-BR']];
const GT = { en: 'en', es: 'es', fr: 'fr', zh: 'zh-CN', pt: 'pt' };
let APP, L, S, cur = 0, max = 0, t = 0, dur = 5, playing = true, last = 0, cc = true, snd = true, tab = 'menu', score = 0, maxScore = 0, done = {}, seen = new Set(), capText = '', lang = 'en', answers = {};

/* ---------------- shared helpers ---------------- */
function speak(text, opts = {}) {
  return new Promise(res => {
    if (window.ECDemoRunning) return setTimeout(res, 1200); // the demo has its own voice
    try {
      (window.ECDemoRunning || speechSynthesis.cancel());
      const u = new SpeechSynthesisUtterance(text); u.rate = opts.rate || .95; u.lang = opts.lang || 'en-US';
      const vs = speechSynthesis.getVoices(), pre = u.lang.slice(0, 2);
      const v = vs.find(v => v.lang.replace('_', '-') === u.lang) || vs.find(v => v.lang.startsWith(pre)); if (v) u.voice = v;
      let fin = false; const end = () => { if (!fin) { fin = true; res(); } };
      u.onend = end; u.onerror = end; speechSynthesis.speak(u); setTimeout(end, Math.max(2500, text.split(' ').length * 520 + 2000));
    } catch (e) { setTimeout(res, 800); }
  });
}
function listenOnce() {
  return new Promise(res => {
    if (!SR) return res(null);
    const r = new SR(); r.lang = 'en-US'; r.interimResults = false; r.maxAlternatives = 3; let got = null;
    r.onresult = e => { got = [...e.results[0]].map(a => a.transcript); };
    r.onend = () => res(got); r.onerror = () => res(got);
    try { (window.ECDemoRunning || speechSynthesis.cancel()); r.start(); } catch (e) { res(null); }
  });
}
function match(target, heard) {
  const T = target.split(/\s+/).map(norm).filter(Boolean), H = heard.split(/\s+/).map(norm).filter(Boolean); let p = 0, ok = 0; const hit = [];
  for (const h of H) for (let k = p; k < Math.min(T.length, p + 4); k++) if (T[k] === h) { hit[k] = 1; ok++; p = k + 1; break; }
  return { ratio: T.length ? ok / T.length : 0, missed: T.filter((w, i) => !hit[i]) };
}
const DB = (() => { let p; const open = () => p || (p = new Promise((r, j) => { const q = indexedDB.open('vcourse-clips', 1); q.onupgradeneeded = () => q.result.createObjectStore('clips'); q.onsuccess = () => r(q.result); q.onerror = () => j(q.error); }));
  const tx = (m, f) => open().then(db => new Promise((r, j) => { const tr = db.transaction('clips', m), s = tr.objectStore('clips'), q = f(s); tr.oncomplete = () => r(q && q.result); tr.onerror = () => j(tr.error); }));
  return { get: k => tx('readonly', s => s.get(k)).catch(() => null), put: (k, v) => tx('readwrite', s => s.put(v, k)), del: k => tx('readwrite', s => s.delete(k)), keys: () => tx('readonly', s => s.getAllKeys()).catch(() => []) }; })();
const found = {};
async function clipSource(key) {
  if (found[key] !== undefined) return found[key];
  const local = await DB.get(APP.id + '/' + key);
  if (local && local.blob) return (found[key] = { url: URL.createObjectURL(local.blob) });
  for (const ext of ['mp4', 'webm']) { try { const r = await fetch(`video/${key}.${ext}`, { method: 'HEAD', cache: 'no-store' }); if (r.ok) return (found[key] = { url: `video/${key}.${ext}` }); } catch (e) {} }
  return (found[key] = null);
}
function cues(text, d) { const parts = text.match(/[^.!?]+[.!?”"]*\s*/g) || [text], tot = parts.reduce((a, p) => a + p.length, 0); let x = 0; return parts.map(p => { const c = { a: x, b: x + d * p.length / tot, t: p.trim() }; x = c.b; return c; }); }

/* ---------------- home-language helpers (English learner app) ---------------- */
const HL = () => APP.el && lang !== 'en' ? lang : '';
const help = obj => { const k = HL(); return k && obj && obj[k] ? `<span class="hl" lang="${GT[k]}">${esc(obj[k])}</span>` : ''; };

/* ---------------- page shell ---------------- */
function shell() {
  const root = document.createElement('div'); root.id = 'vc'; document.body.appendChild(root);
  root.innerHTML = `<div class="player">
  <header class="top"><button class="burger" id="burger" aria-expanded="false" aria-controls="side">☰ Menu</button><h1 id="ctitle"></h1><span data-meet-slot></span><button class="ic tb" id="home">All lessons</button><button class="ic tb" id="teach">Teacher</button><span class="by">Interactive lesson with Mr. Echols</span></header>
  <aside class="side" id="side"><div class="tabs" role="tablist"><button role="tab" aria-selected="true" data-tab="menu">Menu</button><button role="tab" aria-selected="false" data-tab="tr">Transcript</button><button role="tab" aria-selected="false" data-tab="res">Resources</button></div><div class="pane" id="pane"></div></aside>
  <div class="stagewrap"><div class="stage" id="stage"></div><div class="capbar" id="cap" aria-live="polite"></div></div>
  <div class="bar">
    <button class="ic" id="play" aria-label="Pause">❚❚</button><button class="ic" id="replay" aria-label="Replay slide">↺</button><div class="seek" aria-hidden="true"><i id="seek"></i></div>
    <button class="ic" id="cc" aria-pressed="true" title="Captions and visual alerts (deaf or hard of hearing)">CC <small>Captions</small></button>
    <button class="ic" id="snd" aria-pressed="true" title="Narration">🔊</button>
    <button class="ic" id="aa" aria-pressed="false" title="Easier reading: dyslexia-friendly font, wider spacing and a reading ruler">Aa <small>Easier reading</small></button>
    <button class="ic" id="lang" title="${APP.el ? 'Home language (the teacher sets this)' : 'Language (the teacher sets this)'}">🌐 <small id="langlbl" translate="no" class="notranslate"></small></button>
    <span class="count" id="count"></span><button class="nav" id="prev">◀ Prev</button><button class="nav next" id="next">Next ▶</button>
  </div><div id="langmenu" role="menu" aria-label="Language"></div></div>
  <div id="ruler" aria-hidden="true"></div><div id="gte"></div>`;
}

/* ---------------- slide builders ---------------- */
const T = (d, html, cls = '') => `<div class="t ${cls}" data-t="${d}">${html}</div>`;
const lockTxt = '<span class="lock">You get two tries.</span>';
function passageHTML(key, tappable) {
  const P = L.passages[key]; let n = 0;
  const gl = L.glossary || {};
  const body = P.paras.map(pa => `<p style="margin:0 0 .7em">${pa.map(x => { const i = n++;
    let txt = esc(x); if (APP.el && HL()) Object.keys(gl).forEach(w => { const re = new RegExp(`\\b(${w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, 'i'); txt = txt.replace(re, `<button class="gw" data-g="${esc(w)}">$1</button>`); });
    const ln = P.lines ? `<span class="ln" aria-hidden="true">${i + 1}</span>` : '';
    return `<span class="sent" ${tappable ? 'role="button" tabindex="0" aria-pressed="false"' : ''} data-i="${i}">${ln}<span>${txt}</span></span> `; }).join('')}</p>`).join('');
  return `<div translate="no" class="notranslate passage ${tappable ? '' : 'static'} ${P.lines ? 'lines' : ''}"><span class="ttl">${esc(P.title)}</span>${P.by ? `<span class="lock" style="display:block;margin:-.3em 0 .6em">${esc(P.by)}</span>` : ''}${body}</div>`;
}
const hostBox = big => `<div class="host ${big ? 'big' : ''}" id="host"></div>`;
const B = {
  title: s => `${T(0, `<span class="kick">${esc(L.band)} · ${esc(L.skill)} · About ${L.minutes || 15} minutes</span>`)}<h2 class="t" data-t=".3" style="font-size:clamp(28px,5cqw,62px)">${esc(L.title)}</h2>
    <p class="t" data-t=".8" style="font-size:1.15em;font-weight:500;max-width:52ch">${esc(L.sub)}${help(L.subHL)}</p>${T(1.2, `<div class="stds">${L.standards.map(x => `<span><b>${esc(x[0])}</b> ${esc(x[1])}</span>`).join('')}</div>`)}`,
  host: s => `<h2 class="t" data-t="0">${esc(s.h)}${help(s.hl)}</h2><div class="cols top-al">${hostBox(true)}<div class="tcards one">${(s.cards || []).map((c, i) => T(1 + i * (s.gap || 3), `<div class="card"><b class="ct">${c[0]}</b>${c[1]}${c[2] ? `<span class="ex notranslate" translate="no">${c[2]}</span>` : ''}${help(c[3])}</div>`)).join('')}${s.aha ? T(1 + (s.cards || []).length * (s.gap || 3), `<div class="aha">${s.aha}${help(s.ahaHL)}</div>`) : ''}</div></div>`,
  passage: s => `<div class="row" style="justify-content:space-between"><h2>${esc(s.h)}</h2><span class="row"><button class="btn alt sm" id="listen">🔊 Listen</button><span class="lock">${esc(s.tag || '')}</span></span></div>${s.p ? `<p style="font-weight:600">${s.p}${help(s.hl)}</p>` : ''}${APP.el && HL() && L.glossary ? '<p class="lock">Tap an underlined word to see it in your language.</p>' : ''}<div id="gloss"></div>${passageHTML(s.passage, false)}`,
  tap: s => `<div class="row" style="justify-content:space-between"><h2>${esc(s.h)}</h2><span class="lock" id="tapn"></span></div><p style="font-weight:600">${s.p}${help(s.hl)}</p>${passageHTML(s.passage, true)}<div class="row"><button class="btn" id="check" disabled>Check my answer</button>${lockTxt}</div>`,
  sort: s => `<h2>${esc(s.h)}</h2><p style="font-weight:600">${s.p}${help(s.hl)}</p><div class="sortlist ${s.cats.length > 3 ? 'stack' : ''}">${s.items.map((it, i) => `<div class="sitem" data-i="${i}"><span class="txt${APP.el ? ' notranslate' : ''}">${it[0]}</span><div class="opts" role="group" aria-label="Choose a label">${s.cats.map((c, j) => `<button data-j="${j}" aria-pressed="false">${c}</button>`).join('')}</div></div>`).join('')}</div><div class="row"><button class="btn" id="check" disabled>Check my answers</button>${lockTxt}</div>`,
  choice: s => `${s.passage ? '<div class="cols top-al"><div style="display:flex;flex-direction:column;gap:1em">' : ''}<h2>${s.h}</h2>${s.p ? `<p style="font-weight:600">${s.p}${help(s.hl)}</p>` : help(s.hl)}<div class="row"><button class="btn alt sm" id="readq">🔊 Read it to me</button></div>
    <div class="choices">${s.opts.map((o, i) => `<button class="choice" data-i="${i}"><span class="k">${'ABCD'[i]}</span><span>${o[0]}</span></button>`).join('')}</div>${s.passage ? `</div><div>${passageHTML(s.passage, false)}</div></div>` : ''}`,
  write: s => `<div class="cols top-al"><div style="display:flex;flex-direction:column;gap:1em"><h2>${esc(s.h)}</h2><p style="font-weight:600">${s.p}${help(s.hl)}</p>${s.frame ? `<div class="aha"><b>Sentence frame:</b> <span class="notranslate" translate="no">${s.frame}</span></div>` : ''}
    <textarea id="wr" rows="6" placeholder="Type your answer here…" aria-label="Your answer"></textarea><div class="row"><button class="btn" id="check">Check my writing</button>${SR ? '<button class="btn alt" id="dict">🎤 Speak it</button>' : ''}<span class="lock" id="wc">0 words</span></div><div id="checks" class="checks">${s.checks.map((c, i) => `<div data-c="${i}">○ ${esc(c.label)}</div>`).join('')}</div></div>
    <div>${s.passage ? passageHTML(s.passage, false) : ''}</div></div>`,
  vocab: s => `<h2>${esc(s.h)}${help(s.hl)}</h2><p style="font-weight:600">${s.p || 'Hear each word, say it, and read what it means.'}</p><div class="vgrid">${s.words.map((w, i) => `<div class="vcard" data-i="${i}"><div class="row" style="justify-content:space-between"><b class="vw notranslate" translate="no">${esc(w[0])}</b><span class="vst" aria-live="polite"></span></div><span>${esc(w[1])}</span>${w[2] && HL() && w[2][HL()] ? `<span class="hl" lang="${GT[HL()]}">${esc(w[2][HL()])}</span>` : ''}${w[3] ? `<span class="ex notranslate" translate="no">${esc(w[3])}</span>` : ''}<div class="row"><button class="btn alt sm" data-hear="${i}">🔊 Hear it</button>${SR ? `<button class="btn sm" data-say="${i}">🎤 Say it</button>` : `<button class="btn sm" data-ok="${i}">✔ I said it</button>`}</div></div>`).join('')}</div><p class="lock" id="vleft"></p>`,
  listen: s => `<h2>${esc(s.h)}${help(s.hl)}</h2><p style="font-weight:600">${s.p || 'Listen to the sentence. Choose what you heard.'}</p><div id="lq"></div>`,
  build: s => `<h2>${esc(s.h)}${help(s.hl)}</h2><p style="font-weight:600">${s.p || 'Tap the words in order to build the sentence.'}</p><div id="bq"></div>`,
  say: s => `<h2>${esc(s.h)}${help(s.hl)}</h2><p style="font-weight:600">${s.p || 'Listen, then say the sentence out loud.'}</p><div id="sq"></div>`,
  results: s => `<div class="cols" style="flex:none"><div>${hostBox(false)}<h2 style="margin-top:.6em">${esc(s.h)}</h2><p class="t" data-t=".5" style="font-weight:600;margin-top:.5em">${esc(s.quote)}</p></div><div class="row" style="justify-content:flex-end"><div class="card" style="text-align:center"><div class="score">${score}/${maxScore}</div><span class="lock">right on the first try</span></div></div></div>
    <div class="row"><button class="btn" id="fin">Finish and save ✔</button><button class="btn alt" id="again">Start over</button></div>`
};

/* ---------------- interactions ---------------- */
function layer(kind, h, p, btn, after) {
  const l = document.createElement('div'); l.className = 'layer ' + kind;
  l.innerHTML = `<div class="card" role="dialog" aria-label="${esc(h)}"><h3>${kind === 'good' ? '✔ ' : '✖ '}${h}</h3><p>${p}</p><div class="row"><button class="btn ${kind === 'good' ? '' : 'pink'}">${btn}</button></div></div>`;
  const st = $('#stage'); st.appendChild(l); const b = l.querySelector('button'); b.focus();
  st.classList.remove('flash'); void st.offsetWidth; st.classList.add('flash');
  b.onclick = () => { l.remove(); upd(); after && after(); };
  if (snd) say(strip(p), true);
}
const win = (s, first) => { if (s.scored && first && !done[cur]) score++; done[cur] = 1; upd(); };
const I = {
  passage(s) { $('#listen').onclick = () => speak(L.passages[s.passage].paras.flat().join(' '), { rate: .9 }); wireGloss(); },
  choice(s) {
    let first = true;
    $('#readq').onclick = () => speak(strip(s.h) + ' ' + s.opts.map((o, i) => 'ABCD'[i] + '. ' + strip(o[0])).join(' '), { rate: .92 });
    document.querySelectorAll('.choice').forEach(b => b.onclick = () => {
      const o = s.opts[+b.dataset.i]; answers[cur] = strip(o[0]);
      if (o[1]) { win(s, first); layer('good', s.goodH || 'That’s it!', o[2] + help(o[3]), 'Continue', () => go(cur + 1)); }
      else { first = false; layer('bad', s.badH || 'Not quite', o[2] + help(o[3]), 'Try again'); }
    });
    wireGloss();
  },
  tap(s) {
    const need = s.need || s.answer.length, sel = new Set(), chk = $('#check'); let tries = 0;
    const info = () => { $('#tapn').textContent = `${sel.size} of ${need} selected`; chk.disabled = sel.size !== need || !!done[cur]; };
    document.querySelectorAll('.sent').forEach(el => { const h = () => { if (done[cur]) return; const i = +el.dataset.i; if (sel.has(i)) sel.delete(i); else { if (sel.size >= need) return; sel.add(i); } el.setAttribute('aria-pressed', sel.has(i)); info(); }; el.onclick = e => { if (e.target.closest('.gw')) return; h(); }; el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); h(); } }; });
    const mark = () => document.querySelectorAll('.sent').forEach(el => { const i = +el.dataset.i; if (s.answer.includes(i)) el.classList.add('right'); else if (sel.has(i)) el.classList.add('wrong'); });
    chk.onclick = () => { tries++; const right = [...sel].every(i => s.answer.includes(i));
      if (right) { win(s, tries === 1); mark(); info(); layer('good', 'You found the evidence!', s.good, 'Continue', () => go(cur + 1)); }
      else if (tries < 2) layer('bad', 'Not quite', s.hint, 'Try again');
      else { done[cur] = 1; mark(); info(); layer('bad', 'Here is the answer', s.reveal, 'Continue', () => go(cur + 1)); } };
    info(); wireGloss();
  },
  sort(s) {
    const pick = {}, chk = $('#check'); let tries = 0;
    const ready = () => { chk.disabled = Object.keys(pick).length !== s.items.length || !!done[cur]; };
    document.querySelectorAll('.sitem').forEach(row => { const i = +row.dataset.i; row.querySelectorAll('button').forEach(b => b.onclick = () => { if (done[cur] || row.classList.contains('ok')) return; pick[i] = +b.dataset.j; row.classList.remove('no'); row.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); ready(); }); });
    const why = () => document.querySelectorAll('.sitem').forEach(row => { const i = +row.dataset.i; if (s.items[i][2] && !row.querySelector('.why')) row.insertAdjacentHTML('beforeend', `<span class="why">${s.items[i][2]}</span>`); });
    chk.onclick = () => { tries++; let wrong = 0;
      document.querySelectorAll('.sitem').forEach(row => { const i = +row.dataset.i, ok = pick[i] === s.items[i][1]; row.classList.toggle('ok', ok); row.classList.toggle('no', !ok); if (!ok) wrong++; });
      if (!wrong) { win(s, tries === 1); ready(); why(); layer('good', 'All sorted!', s.good, 'Continue', () => go(cur + 1)); }
      else if (tries < 2) layer('bad', `${wrong} to fix`, s.hint + ' The ones in red need another look.', 'Try again');
      else { done[cur] = 1; document.querySelectorAll('.sitem').forEach(row => { const i = +row.dataset.i; row.classList.remove('no'); row.classList.add('ok'); row.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', +x.dataset.j === s.items[i][1])); }); ready(); why(); layer('bad', 'Here are the answers', 'Read why each one belongs where it does, then continue.', 'Continue'); } };
  },
  write(s) {
    const ta = $('#wr'), RW = window.RealWords;
    if (RW && RW.addWords && !L._words) { RW.addWords(strip(JSON.stringify(L)).replace(/\\[nrt]/g, ' ') + ' checkable PISA EOC EOG anecdote anecdotes Dickinson'); L._words = 1; } // names and terms from this lesson count as real words
    ta.value = answers[cur] || '';
    const count = () => { const n = (ta.value.match(/[A-Za-z’']+/g) || []).length; $('#wc').textContent = n + ' words'; };
    ta.oninput = count; count();
    if ($('#dict')) $('#dict').onclick = async () => { const b = $('#dict'); b.disabled = true; b.textContent = 'Listening…'; const r = await listenOnce(); b.disabled = false; b.textContent = '🎤 Speak it'; if (r && r[0]) { ta.value = (ta.value ? ta.value.trim() + ' ' : '') + r[0].charAt(0).toUpperCase() + r[0].slice(1) + '.'; count(); } };
    $('#check').onclick = () => {
      const v = ta.value.trim(); answers[cur] = v;
      const bad = RW && RW.nonWords ? RW.nonWords(v).map(x => x.word) : [];
      if (bad.length) { layer('bad', 'Check your words', `${bad.slice(0, 4).map(w => '“' + esc(w) + '”').join(', ')} ${bad.length > 1 ? 'are not real words' : 'is not a real word'}. Fix the spelling, then check again.`, 'Fix it'); return; }
      const res = s.checks.map(c => c.test(v)); let all = true;
      res.forEach((ok, i) => { const el = document.querySelector(`[data-c="${i}"]`); el.textContent = (ok ? '✔ ' : '○ ') + s.checks[i].label; el.className = ok ? 'yes' : 'not'; if (!ok) all = false; });
      if (all) { const first = !done['w' + cur]; win(s, first); layer('good', 'Strong answer!', (s.good || 'Your answer has everything it needs.') + (s.sample ? `<br><br><b>Here is one strong answer to compare:</b> <i>${esc(s.sample)}</i>` : ''), 'Continue', () => go(cur + 1)); }
      else { done['w' + cur] = 1; layer('bad', 'Almost', 'Your answer is missing something. Look at the checklist: the circles still need work. Revise and check again.', 'Revise'); }
    };
  },
  vocab(s) {
    const ok = new Set(), left = () => { $('#vleft').textContent = ok.size < s.words.length ? `Say all ${s.words.length} words to go on (${ok.size} done).` : 'All words done!'; if (ok.size === s.words.length) { win(s, true); } };
    const pass = i => { ok.add(i); const c = document.querySelector(`.vcard[data-i="${i}"]`); c.classList.add('ok'); c.querySelector('.vst').textContent = '✔'; left(); };
    document.querySelectorAll('[data-hear]').forEach(b => b.onclick = () => { const w = s.words[+b.dataset.hear]; speak(w[0] + '. ' + (w[3] || ''), { rate: .85 }); });
    document.querySelectorAll('[data-ok]').forEach(b => b.onclick = () => pass(+b.dataset.ok));
    document.querySelectorAll('[data-say]').forEach(b => b.onclick = async () => {
      const i = +b.dataset.say, w = s.words[i][0]; b.disabled = true; b.textContent = 'Listening…';
      const r = await listenOnce(); b.disabled = false; b.textContent = '🎤 Say it';
      const st = document.querySelector(`.vcard[data-i="${i}"] .vst`);
      if (r && r.some(a => match(w, a).ratio >= .99 || norm(a).includes(norm(w)))) { pass(i); st.textContent = '✔ Great!'; }
      else { st.textContent = r ? `I heard “${r[0]}”. Try again.` : 'I didn’t hear you. Try again.'; b.insertAdjacentHTML('afterend', ok.has(i) || b.nextElementSibling ? '' : `<button class="btn alt sm" data-skip="${i}">Skip</button>`); const sk = document.querySelector(`[data-skip="${i}"]`); if (sk) sk.onclick = () => { pass(i); sk.remove(); }; }
    });
    left();
  },
  listen(s) {
    let k = 0, first = true;
    const draw = () => { const q = s.items[k];
      $('#lq').innerHTML = `<p class="lock">${k + 1} of ${s.items.length}</p><div class="row"><button class="btn" id="play1">🔊 Play the sentence</button><button class="btn alt sm" id="slow">🐢 Slower</button></div><div class="choices" style="margin-top:1em">${q.opts.map((o, i) => `<button class="choice" data-i="${i}"><span class="k">${'ABCD'[i]}</span><span class="notranslate" translate="no">${esc(o)}</span></button>`).join('')}</div>`;
      $('#play1').onclick = () => speak(q.say, { rate: .9 }); $('#slow').onclick = () => speak(q.say, { rate: .65 });
      setTimeout(() => speak(q.say, { rate: .9 }), 600);
      document.querySelectorAll('#lq .choice').forEach(b => b.onclick = () => { if (+b.dataset.i === q.answer) { b.classList.add('right'); k++; if (k < s.items.length) layer('good', 'Yes!', `You heard: “${esc(q.say)}”`, 'Next sentence', draw); else { win(s, first); layer('good', 'You heard them all!', `You heard: “${esc(q.say)}”`, 'Continue', () => go(cur + 1)); } } else { first = false; b.classList.add('wrong'); layer('bad', 'Listen again', 'Play the sentence again. Listen for the important words.', 'Try again'); } });
    }; draw();
  },
  build(s) {
    let k = 0, first = true;
    const draw = () => { const q = s.items[k], target = q.answer.split(' '); let picked = [];
      const shuffled = target.map((w, i) => [w, i]).sort((a, b) => ((a[1] * 7 + 3) % target.length) - ((b[1] * 7 + 3) % target.length));
      const paint = () => { $('#bq').innerHTML = `<p class="lock">${k + 1} of ${s.items.length}${q.hl && HL() ? ' · ' + help(q.hl) : ''}</p><div class="built notranslate" translate="no">${picked.map(i => `<button class="chip on" data-u="${i}">${esc(target[i])}</button>`).join('') || '<span class="lock">Tap words below…</span>'}</div><div class="chips notranslate" translate="no">${shuffled.map(([w, i]) => picked.includes(i) ? '' : `<button class="chip" data-p="${i}">${esc(w)}</button>`).join('')}</div><div class="row"><button class="btn" id="bcheck" ${picked.length === target.length ? '' : 'disabled'}>Check</button><button class="btn alt sm" id="bhear">🔊 Hear it</button><button class="btn alt sm" id="bclear">Clear</button></div>`;
        document.querySelectorAll('[data-p]').forEach(b => b.onclick = () => { picked.push(+b.dataset.p); paint(); });
        document.querySelectorAll('[data-u]').forEach(b => b.onclick = () => { picked = picked.filter(x => x !== +b.dataset.u); paint(); });
        $('#bclear').onclick = () => { picked = []; paint(); }; $('#bhear').onclick = () => speak(q.answer, { rate: .85 });
        $('#bcheck').onclick = () => { const got = picked.map(i => target[i]).join(' ');
          if (got === q.answer) { k++; speak(q.answer, { rate: .9 }); if (k < s.items.length) layer('good', 'Correct!', `“${esc(q.answer)}”`, 'Next sentence', draw); else { win(s, first); layer('good', 'Every sentence is correct!', `“${esc(q.answer)}”`, 'Continue', () => go(cur + 1)); } }
          else { first = false; layer('bad', 'Not quite', esc(q.hint || 'Start with who or what the sentence is about. The verb comes next.'), 'Try again'); } };
      }; paint();
    }; draw();
  },
  say(s) {
    let k = 0;
    const draw = () => { const q = s.items[k];
      $('#sq').innerHTML = `<p class="lock">${k + 1} of ${s.items.length}</p><div class="passage static notranslate" translate="no" style="font-size:1.25em">${esc(q)}</div><div class="row" style="margin-top:1em"><button class="btn alt" id="sh">🔊 Hear it</button>${SR ? '<button class="btn" id="ss">🎤 Say it</button>' : '<button class="btn" id="sok">✔ I said it</button>'}</div><div id="sfb"></div>`;
      const next = () => { k++; if (k < s.items.length) draw(); else { win(s, true); layer('good', 'Great speaking!', 'You said every sentence.', 'Continue', () => go(cur + 1)); } };
      $('#sh').onclick = () => speak(q, { rate: .85 });
      if ($('#sok')) $('#sok').onclick = next;
      if ($('#ss')) $('#ss').onclick = async () => { const b = $('#ss'); b.disabled = true; b.textContent = 'Listening…'; const r = await listenOnce(); b.disabled = false; b.textContent = '🎤 Say it';
        const best = r ? Math.max(...r.map(a => match(q, a).ratio)) : 0, m = r ? match(q, r[0]) : { missed: [] };
        if (best >= .8) { $('#sfb').innerHTML = '<p class="fbk good">✔ Clear!</p>'; setTimeout(next, 900); }
        else $('#sfb').innerHTML = `<p class="fbk bad">${r ? `Almost. Listen again and say: <b class="notranslate">${esc(m.missed.join(' '))}</b>` : 'I didn’t hear you.'}</p><button class="btn alt sm" id="sskip">Skip this one</button>`;
        const sk = $('#sskip'); if (sk) sk.onclick = next; };
    }; draw();
  },
  results(s) {
    $('#again').onclick = () => { score = 0; done = {}; seen.clear(); max = 0; answers = {}; go(0); };
    $('#fin').onclick = () => {
      const name = who(), rec = { ts: Date.now(), name: name || 'Student', lesson: L.id, title: L.title, score, total: maxScore, writing: Object.keys(answers).filter(k => L.slides[k] && L.slides[k].type === 'write').map(k => answers[k]) };
      const log = store.get(APP.id + '-log', []); log.push(rec); store.set(APP.id + '-log', log.slice(-500));
      try { window.ECGrades && ECGrades.report({ quiz: L.title, score, total: maxScore, kind: 'app quiz' }); } catch (e) {}
      $('#fin').disabled = true; $('#fin').textContent = 'Saved ✔';
    };
  }
};
function wireGloss() {
  document.querySelectorAll('.gw').forEach(b => b.onclick = e => { e.stopPropagation(); const w = b.dataset.g, g = (L.glossary || {})[w] || {}, box = $('#gloss') || b.closest('.slide');
    const html = `<div class="gpop"><b class="notranslate">${esc(w)}</b> · ${esc(g.en || '')}${HL() && g[HL()] ? `<br><span class="hl" lang="${GT[HL()]}">${esc(g[HL()])}</span>` : ''} <button class="btn alt sm" data-gh>🔊</button></div>`;
    if ($('#gloss')) $('#gloss').innerHTML = html; else { document.querySelectorAll('.gpop').forEach(x => x.remove()); b.closest('.passage').insertAdjacentHTML('afterend', html); }
    document.querySelector('[data-gh]').onclick = () => speak(w, { rate: .8 }); });
}
function who() { try { return (window.ClassGate && (ClassGate.who && ClassGate.who() || ClassGate.name && ClassGate.name())) || sessionStorage.getItem('echols-classgate-name') || ''; } catch (e) { return ''; } }

/* ---------------- host video on a slide ---------------- */
let hostStop = () => {};
async function mountHost(s) {
  const box = $('#host'); if (!box) return false;
  const key = `${L.id}-${s.clip}`, src = s.clip ? await clipSource(key) : null;
  if (!src) { box.innerHTML = `<div class="nocam"><div><div class="who talk" aria-hidden="true">E</div><b>Mr. Echols</b><small>Video not recorded yet. Listen to the narration.</small></div></div>`; return false; }
  box.innerHTML = `<video playsinline preload="auto" src="${src.url}"></video>`;
  const v = box.querySelector('video'); let C = [];
  v.onloadedmetadata = () => { C = cues(s.say, isFinite(v.duration) ? v.duration : 30); dur = v.duration || dur; };
  v.ontimeupdate = () => { const c = C.find(c => v.currentTime >= c.a && v.currentTime < c.b); capText = c ? c.t : ''; $('#cap').textContent = cc ? capText : ''; t = v.currentTime; };
  v.onended = () => { t = dur + 1; box.querySelector('.who') ; };
  v.onerror = () => { found[key] = null; box.innerHTML = ''; say(s.say); };
  v.play().catch(() => {});
  hostStop = () => { try { v.pause(); } catch (e) {} };
  return true;
}

/* ---------------- narration and captions ---------------- */
let sayTimer = 0;
function voice(text) {
  if (window.ECDemoRunning) return;
  try { (window.ECDemoRunning || speechSynthesis.cancel()); const u = new SpeechSynthesisUtterance(text); u.rate = .95; const l = LANGS.find(x => x[0] === lang); u.lang = APP.el ? 'en-US' : l[2];
    const vs = speechSynthesis.getVoices(), v = vs.find(v => v.lang.replace('_', '-') === u.lang) || vs.find(v => v.lang.startsWith(u.lang.slice(0, 2))); if (v) u.voice = v;
    u.onend = () => { t = Math.max(t, dur); }; speechSynthesis.speak(u); } catch (e) {}
}
function say(text, isFeedback) {
  capText = text; $('#cap').textContent = cc ? text : ''; clearTimeout(sayTimer);
  if (!snd) { try { (window.ECDemoRunning || speechSynthesis.cancel()); } catch (e) {} return; }
  if (lang === 'en' || APP.el) voice(text);
  else sayTimer = setTimeout(() => { voice($('#cap').innerText.trim() || text); if (!cc) $('#cap').textContent = ''; }, 1300);
}

/* ---------------- player ---------------- */
function prep() {
  const S0 = L.slides;
  S0.forEach(s => {
    if (s.type === 'title') { s.n = s.n || 'Welcome'; s.clip = s.clip || 'welcome'; s.say = s.say || `Welcome to ${L.title}. ${L.sub}`; }
    if (s.type === 'host') s.say = s.say || sen(s.h) + ' ' + (s.cards || []).map(c => strip(c[0]) + ': ' + strip(c[1])).join(' ') + (s.aha ? ' ' + strip(s.aha) : '');
    if (s.type === 'passage') { s.n = s.n || 'Read the text'; s.say = s.say || `Read ${L.passages[s.passage].title}. ${strip(s.p)}`; }
    if (s.type === 'choice') s.say = s.say || strip(s.h) + (s.p ? ' ' + strip(s.p) : '');
    if (['tap', 'sort', 'write', 'vocab', 'listen', 'build', 'say'].includes(s.type)) s.say = s.say || sen(s.h) + ' ' + strip(s.p || '');
    if (s.type === 'results') { s.n = s.n || 'Results'; s.clip = s.clip || 'wrap'; }
    if (['choice', 'tap', 'sort', 'write', 'vocab', 'listen', 'build', 'say'].includes(s.type)) s.lock = 1;
    if (!s.n) s.n = strip(s.h);
  });
  maxScore = S0.filter(s => s.scored).length;
}
function go(i) {
  const SL = L.slides; if (i < 0 || i >= SL.length) return;
  hostStop(); hostStop = () => {}; try { (window.ECDemoRunning || speechSynthesis.cancel()); } catch (e) {}
  cur = i; max = Math.max(max, i); seen.add(i); const s = SL[i], st = $('#stage');
  st.innerHTML = `<section class="slide">${B[s.type](s)}</section>`;
  if (s.type === 'title') st.querySelector('.slide').insertAdjacentHTML('beforeend', `<div class="t" data-t="1.6" style="max-width:520px">${hostBox(false)}</div>`);
  I[s.type] && I[s.type](s);
  t = 0; dur = Math.max(4, s.say.split(' ').length * .4 + 1); playing = true; $('#play').textContent = '❚❚';
  (s.clip ? mountHost(s) : Promise.resolve(false)).then(vid => { if (!vid) say(s.say); });
  upd(); $('#side').classList.remove('open'); st.querySelector('.slide').scrollTop = 0;
}
function upd() {
  const SL = L.slides; $('#count').textContent = `${cur + 1} / ${SL.length}`; $('#prev').disabled = cur === 0;
  const locked = SL[cur].lock && !done[cur]; $('#next').disabled = cur === SL.length - 1 || locked; $('#next').title = locked ? 'Finish this slide first' : '';
  pane();
}
const reach = i => i <= max || (i === max + 1 && !(L.slides[max].lock && !done[max]));
function pane() {
  const p = $('#pane'), SL = L.slides;
  if (tab === 'menu') p.innerHTML = `<ol class="menu">${SL.map((s, i) => `<li><button data-g="${i}" class="${seen.has(i) && i !== cur ? 'seen' : ''}" ${i === cur ? 'aria-current="true"' : ''} ${reach(i) ? '' : 'disabled'}><span class="dot">${seen.has(i) && i !== cur ? '✓' : i + 1}</span>${esc(s.n)}</button></li>`).join('')}</ol>`;
  else if (tab === 'tr') p.innerHTML = `<div class="tr">${SL.filter((s, i) => seen.has(i)).map(s => `<p><b>${esc(s.n)}</b>${esc(s.say)}</p>`).join('')}</div>`;
  else p.innerHTML = `<div class="res">${(L.resources || []).map(r => `<a href="${r[1]}">${esc(r[0])}</a><p>${esc(r[2])}</p>`).join('')}<a href="https://derwood67.github.io/portfolio/">Classroom apps portfolio</a><p>Interactive apps and e-learning courses by Darren Echols.</p></div>`;
  p.querySelectorAll('[data-g]').forEach(b => b.onclick = () => go(+b.dataset.g));
}
function tick(now) { const dt = Math.min(.1, (now - last) / 1000); last = now; if (playing && t < dur + 1 && !document.querySelector('#host video')) t += dt;
  const sk = $('#seek'); if (sk) sk.style.width = Math.min(100, 100 * t / dur) + '%';
  document.querySelectorAll('.t:not(.on)').forEach(el => { if (t >= +el.dataset.t) el.classList.add('on'); }); requestAnimationFrame(tick); }

function wireBar() {
  $('#next').onclick = () => go(cur + 1); $('#prev').onclick = () => go(cur - 1); $('#replay').onclick = () => go(cur);
  $('#play').onclick = () => { playing = !playing; $('#play').textContent = playing ? '❚❚' : '▶'; const v = document.querySelector('#host video'); try { if (v) playing ? v.play() : v.pause(); playing ? speechSynthesis.resume() : speechSynthesis.pause(); } catch (e) {} };
  $('#cc').onclick = e => { cc = !cc; e.currentTarget.setAttribute('aria-pressed', cc); $('#cap').textContent = cc ? capText : ''; };
  $('#snd').onclick = e => { snd = !snd; e.currentTarget.setAttribute('aria-pressed', snd); e.currentTarget.textContent = snd ? '🔊' : '🔇'; try { (window.ECDemoRunning || speechSynthesis.cancel()); } catch (x) {} const v = document.querySelector('#host video'); if (v) v.muted = !snd; };
  $('#aa').onclick = e => { const on = document.body.classList.toggle('readable'); e.currentTarget.setAttribute('aria-pressed', on); store.set('vc-readable', on); };
  if (store.get('vc-readable', false)) { document.body.classList.add('readable'); $('#aa').setAttribute('aria-pressed', 'true'); }
  document.addEventListener('pointermove', e => { $('#ruler').style.top = (e.clientY - 18) + 'px'; });
  $('#burger').onclick = e => { const o = $('#side').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); };
  document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; document.querySelectorAll('[data-tab]').forEach(x => x.setAttribute('aria-selected', x === b)); pane(); });
  document.addEventListener('keydown', e => { if (/INPUT|TEXTAREA|SELECT/.test(e.target.tagName) || document.querySelector('.layer,.dlg')) return; if (!L) return; if (e.key === 'ArrowRight' && !$('#next').disabled) go(cur + 1); if (e.key === 'ArrowLeft' && cur > 0) go(cur - 1); });
  $('#lang').onclick = () => teacherGate(langMenu);
  $('#langlbl').textContent = LANGS.find(l => l[0] === lang)[1];
  $('#home').onclick = home; $('#teach').onclick = () => teacherGate(dash);
}

/* ---------------- language ---------------- */
function gtCookie(code) { const g = GT[code], v = code === 'en' ? '' : '/en/' + g, x = code === 'en' ? ';expires=Thu, 01 Jan 1970 00:00:00 GMT' : ''; document.cookie = 'googtrans=' + v + ';path=/' + x; if (location.hostname) document.cookie = 'googtrans=' + v + ';path=/;domain=' + location.hostname + x; }
function startLang() {
  const q = (new URLSearchParams(location.search).get('lang') || '').toLowerCase().replace('zh-cn', 'zh');
  lang = LANGS.some(l => l[0] === q) ? q : store.get(APP.id + '-lang', 'en'); if (q) store.set(APP.id + '-lang', lang);
  if (APP.el || lang === 'en') { gtCookie('en'); return; } // English learner app: English on screen, home language as built-in helpers
  document.documentElement.lang = GT[lang]; gtCookie(lang);
  window.vcGT = () => { try { new google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: 'en,es,fr,zh-CN,pt', autoDisplay: false }, 'gte'); } catch (e) {} };
  const s = document.createElement('script'); s.src = 'https://translate.google.com/translate_a/element.js?cb=vcGT'; document.head.appendChild(s);
}
function langMenu() {
  dialog(`<h2>${APP.el ? 'Home language' : 'Language'}</h2><p class="lock">${APP.el ? 'Lessons stay in English. The home language appears as small helper lines, word meanings and feedback, so students can understand while they learn English.' : 'Instructions, captions and feedback change language through Google Translate (needs internet). Reading passages stay in English.'}</p><div style="display:grid;gap:8px;margin-top:12px">${LANGS.map(l => `<button class="btn ${l[0] === lang ? '' : 'alt'}" data-l="${l[0]}" translate="no">${l[1]}</button>`).join('')}</div>`,
    box => box.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { store.set(APP.id + '-lang', b.dataset.l); const u = new URL(location.href); u.searchParams.delete('lang'); if (L) u.searchParams.set('lesson', L.id); location.replace(u.href); }));
}

/* ---------------- dialogs and teacher ---------------- */
function dialog(html, wire) { const d = document.createElement('div'); d.className = 'dlg'; d.innerHTML = `<div class="box" role="dialog" aria-modal="true">${html}<div class="row" style="justify-content:flex-end;margin-top:14px"><button class="btn alt" data-x>Close</button></div></div>`; document.body.appendChild(d);
  const close = () => { d.remove(); d._close && d._close(); }; d.querySelector('[data-x]').onclick = close; d.onclick = e => { if (e.target === d) close(); }; wire && wire(d.querySelector('.box'), d); return d; }
function teacherGate(fn) {
  if (sessionStorage.getItem('vc-teacher') === '1') return fn();
  dialog(`<h2>Teacher code</h2><form id="tc" class="row"><input id="tp" type="password" inputmode="numeric" aria-label="Teacher code" class="inp"><button class="btn">Enter</button></form>`, (box, d) => { box.querySelector('#tp').focus(); box.querySelector('#tc').onsubmit = e => { e.preventDefault(); if (ECok(box.querySelector('#tp').value)) { sessionStorage.setItem('vc-teacher', '1'); d.remove(); fn(); } else { box.querySelector('#tp').value = ''; box.querySelector('#tp').placeholder = 'Try again'; } }; });
}
let dtab = 'results', cam = null, mr = null;
function stopCam() { try { mr && mr.state !== 'inactive' && mr.stop(); } catch (e) {} if (cam) cam.getTracks().forEach(t => t.stop()); cam = null; }
function dash() {
  hostStop(); try { (window.ECDemoRunning || speechSynthesis.cancel()); } catch (e) {}
  const d = dialog(`<h2>Teacher dashboard</h2><div class="dtabs" role="tablist">${[['results', 'Results'], ['studio', 'Video studio'], ['story', 'Storyline storyboard']].map(x => `<button role="tab" data-d="${x[0]}">${x[1]}</button>`).join('')}</div><div id="dbody"></div>`, (box, dd) => {
    const draw = () => { stopCam(); box.querySelectorAll('[data-d]').forEach(b => b.setAttribute('aria-selected', b.dataset.d === dtab)); ({ results, studio, story })[dtab](box.querySelector('#dbody')); };
    box.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { dtab = b.dataset.d; draw(); }); draw(); });
  d._close = stopCam;
}
function dl(blob, name) { const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); }
function results(el) {
  const log = store.get(APP.id + '-log', []).slice().reverse();
  el.innerHTML = `<p class="lock">Results finished on this computer. Scores also go to Control Center’s Grades panel.</p>${log.length ? `<div class="scroll"><table><thead><tr><th>Date</th><th>Student</th><th>Lesson</th><th>Score</th><th>Writing</th></tr></thead><tbody>${log.map(r => `<tr><td>${new Date(r.ts).toLocaleDateString()}</td><td>${esc(r.name)}</td><td>${esc(r.title)}</td><td>${r.score}/${r.total}</td><td>${(r.writing || []).map(w => `<p>${esc(w)}</p>`).join('')}</td></tr>`).join('')}</tbody></table></div><div class="row"><button class="btn alt" id="csv">Download CSV</button></div>` : '<p>No lessons finished on this computer yet.</p>'}`;
  const c = el.querySelector('#csv'); if (c) c.onclick = () => dl(new Blob([[['date', 'student', 'lesson', 'score', 'total', 'writing']].concat(log.map(r => [new Date(r.ts).toISOString().slice(0, 10), r.name, r.title, r.score, r.total, (r.writing || []).join(' | ')])).map(r => r.map(x => `"${String(x).replace(/"/g, '""')}"`).join(',')).join('\n')], { type: 'text/csv' }), APP.id + '-results.csv');
}
async function studio(el) {
  const clips = APP.lessons.flatMap(l => { prepL(l); return l.slides.filter(s => s.clip).map(s => ({ l, s, key: `${l.id}-${s.clip}` })); });
  const keys = new Set((await DB.keys()).map(k => String(k).replace(APP.id + '/', '')));
  let sel = clips[0];
  const draw = () => {
    el.innerHTML = `<p class="lock">Record each clip with your webcam while the script scrolls. It saves on this computer right away. To put it on the site, download it and upload it to <b>${APP.id}/video/</b> on GitHub (or send the files to Claude). Until a clip exists, that slide is narrated.</p>
    <div class="rec"><div class="cliplist">${APP.lessons.map(l => `<h4>${esc(l.title)}</h4>${clips.filter(c => c.l === l).map(c => `<button class="cliprow ${c === sel ? 'sel' : ''}" data-k="${c.key}"><span>${esc(c.s.n)}</span><span class="${keys.has(c.key) ? 'yes' : 'not'}">${keys.has(c.key) ? '✔ recorded' : 'not yet'}</span></button>`).join('')}`).join('')}</div>
    <div><div class="host big"><video id="cv" playsinline muted autoplay></video></div><div class="row"><button class="btn" id="rc">● Record</button><button class="btn alt" id="sp" disabled>■ Stop</button><span class="lock" id="rs">${esc(sel.key)}.webm</span><button class="btn alt" id="dl" ${keys.has(sel.key) ? '' : 'disabled'}>⬇ Download</button></div><div class="prompter" id="pr">${esc(sel.s.say)}</div></div></div>`;
    el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { stopCam(); sel = clips.find(c => c.key === b.dataset.k); draw(); });
    const v = el.querySelector('#cv');
    const startCam = async () => { if (!cam) { try { cam = await navigator.mediaDevices.getUserMedia({ video: { width: 1280, height: 720 }, audio: true }); } catch (e) { el.querySelector('#rs').textContent = 'Camera blocked: allow the camera and microphone in the address bar.'; return false; } } v.srcObject = cam; return true; };
    startCam();
    el.querySelector('#rc').onclick = async () => { if (!(await startCam())) return; const ch = []; mr = new MediaRecorder(cam, { mimeType: MediaRecorder.isTypeSupported('video/webm;codecs=vp9,opus') ? 'video/webm;codecs=vp9,opus' : 'video/webm' });
      mr.ondataavailable = e => e.data.size && ch.push(e.data); mr.onstop = async () => { await DB.put(APP.id + '/' + sel.key, { blob: new Blob(ch, { type: 'video/webm' }), ts: Date.now() }); found[sel.key] = undefined; keys.add(sel.key); draw(); };
      mr.start(500); el.querySelector('#rc').disabled = true; el.querySelector('#sp').disabled = false; el.querySelector('#rs').textContent = 'Recording…';
      const pr = el.querySelector('#pr'); const sc = setInterval(() => { if (!mr || mr.state !== 'recording') return clearInterval(sc); pr.scrollTop += 1; }, 60); };
    el.querySelector('#sp').onclick = () => mr && mr.stop();
    el.querySelector('#dl').onclick = async () => { const r = await DB.get(APP.id + '/' + sel.key); if (r) dl(r.blob, sel.key + '.webm'); };
  };
  draw();
}
function story(el) {
  const act = s => ({ title: 'None. Next is open.', host: 'Cards reveal with the narration. Next is open.', passage: 'Listen button plays the text. Next is open.', choice: `Multiple choice. ${s.scored ? 'Scored on first try.' : 'Not scored.'} Correct → feedback layer and Continue. Wrong → its own feedback layer and Try again. Next locked until correct.`, tap: `Hotspot evidence: select ${s.need || (s.answer || []).length}, then Check. Two tries; second miss shows answers.`, sort: 'Drag-and-drop (shown as label buttons). Two tries; first miss marks wrong items, second shows answers.', write: 'Text entry with a checklist (variables). Next locked until every check passes.', vocab: 'Word cards: Hear it (audio) and Say it (speech check). Next unlocks when every word is done.', listen: 'Audio plays; learner chooses what they heard.', build: 'Word tiles in order; Check.', say: 'Repeat after the model; speech check or “I said it.”', results: 'Score variable shown; Finish sends the result.' })[s.type] || '';
  el.innerHTML = `<p class="lock">Each lesson maps to Storyline 360: one slide per row, video on a “Host” layer with closed captions from the script, feedback layers, a Score variable counted on first tries, and Next locked by triggers until the activity is done.</p><div class="row"><button class="btn alt" id="prs">Print</button></div>
  ${APP.lessons.map(l => { prepL(l); return `<h3>${esc(l.title)} <span class="lock">${esc(l.band)} · ${l.standards.map(x => x[0]).join(', ')}</span></h3><div class="scroll"><table><thead><tr><th>#</th><th>Slide</th><th>Type</th><th>Video clip</th><th>Narration / script (captions)</th><th>Interaction and triggers</th></tr></thead><tbody>${l.slides.map((s, i) => `<tr><td>${i + 1}</td><td>${esc(s.n)}</td><td>${s.type}</td><td>${s.clip ? `<code>${l.id}-${s.clip}</code>` : '—'}</td><td>${esc(s.say)}</td><td>${act(s)}</td></tr>`).join('')}</tbody></table></div>`; }).join('')}`;
  el.querySelector('#prs').onclick = () => window.print();
}
const prepL = l => { if (l._prep) return; const keep = L; L = l; prep(); l._prep = 1; L = keep; };

/* ---------------- home ---------------- */
function home() {
  hostStop(); try { (window.ECDemoRunning || speechSynthesis.cancel()); } catch (e) {} L = null;
  $('#ctitle').textContent = APP.name; $('#count').textContent = ''; $('#prev').disabled = $('#next').disabled = true; $('#cap').textContent = ''; $('#pane').innerHTML = `<p class="lock" style="padding:10px">Choose a lesson to see its slides.</p>`;
  const log = store.get(APP.id + '-log', []);
  $('#stage').innerHTML = `<section class="slide"><span class="kick">${esc(APP.kicker)}</span><h2 style="font-size:clamp(26px,4.4cqw,52px)">${esc(APP.home.h)}</h2><p style="max-width:62ch">${esc(APP.home.p)}</p>
    <div class="lgrid">${APP.lessons.map(l => { const d = log.filter(r => r.lesson === l.id).slice(-1)[0]; return `<button class="lcard" data-l="${l.id}"><span class="kick">${esc(l.band)} · ${esc(l.skill)}</span><b>${esc(l.title)}</b><span>${esc(l.sub)}</span><span class="lock">${l.standards.map(x => x[0]).join(' · ')}${d ? ` · Last score ${d.score}/${d.total}` : ''}</span></button>`; }).join('')}</div></section>`;
  document.querySelectorAll('[data-l]').forEach(b => b.onclick = () => start(b.dataset.l));
}
function start(id) {
  L = APP.lessons.find(l => l.id === id); if (!L) return home();
  prepL(L); score = 0; done = {}; seen = new Set(); max = 0; answers = {}; $('#ctitle').textContent = L.title; go(0);
}

window.VC = { init(app) { APP = app; startLang(); shell(); wireBar(); window.ECMeet && ECMeet.check(); requestAnimationFrame(n => { last = n; tick(n); }); const q = new URLSearchParams(location.search).get('lesson'); q ? start(q) : home(); }, start, go: i => go(i), get cur() { return cur; }, reveal() { document.querySelectorAll('.t').forEach(e => e.classList.add('on')); }, get L() { return L; } };
})();
