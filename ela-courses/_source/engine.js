{
const C = COURSE, $ = s => document.querySelector(s), st = $('#stage');
document.title = C.title; $('#ctitle').textContent = C.title;

// ---------- art ----------
function avatar(a = {}, label = '') {
  const skin = a.skin || '#8A5A3C', hair = a.hair || '#2B1B14', shirt = a.shirt || 'var(--acc2)';
  let back = '', front = '';
  if (a.style === 'long') back = `<path d="M46 90 Q40 170 64 190 L136 190 Q160 170 154 90 Z" fill="${hair}"/>`;
  if (a.style === 'puffs') back = `<circle cx="56" cy="60" r="26" fill="${hair}"/><circle cx="144" cy="60" r="26" fill="${hair}"/>`;
  if (a.style === 'bun') back = `<circle cx="100" cy="30" r="22" fill="${hair}"/>`;
  front = a.style === 'short'
    ? `<path d="M52 82 Q54 34 100 34 Q146 34 148 82 Q132 56 100 56 Q68 56 52 82Z" fill="${hair}"/>`
    : `<path d="M50 84 Q100 22 150 84 Q132 52 100 50 Q68 52 50 84Z" fill="${hair}"/>`;
  const glasses = a.glasses ? `<circle cx="82" cy="92" r="13" fill="none" stroke="#17324D" stroke-width="4"/><circle cx="118" cy="92" r="13" fill="none" stroke="#17324D" stroke-width="4"/><path d="M95 92 H105" stroke="#17324D" stroke-width="4"/>` : '';
  return `<svg viewBox="0 0 200 240" class="avatar" role="img" aria-label="${label}"><ellipse cx="100" cy="232" rx="70" ry="8" fill="#17324D" opacity=".15"/>${back}<path d="M40 230 Q40 150 100 150 Q160 150 160 230Z" fill="${shirt}" stroke="#17324D" stroke-width="4"/><rect x="88" y="128" width="24" height="26" fill="${skin}"/><circle cx="100" cy="90" r="50" fill="${skin}" stroke="#17324D" stroke-width="4"/>${front}<circle cx="82" cy="94" r="6" fill="#17324D"/><circle cx="118" cy="94" r="6" fill="#17324D"/>${glasses}<path d="M84 118 Q100 ${a.frown ? 110 : 126} 116 118" stroke="#17324D" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
}
const T = (d, html, cls = '') => `<div class="t ${cls}" data-t="${d}">${html}</div>`;

// ---------- slide builders ----------
const B = {
  title: s => `${T(0, `<span class="kick">${C.kicker}</span>`)}<h2 class="t" data-t=".3" style="font-size:clamp(28px,5cqw,64px)">${C.title}</h2>
    <p class="t" data-t=".8" style="font-size:1.2em;font-weight:800">${s.sub}</p>${s.art ? T(1.4, s.art, '') : ''}`,
  scenario: s => `<h2 class="t" data-t="0">${s.h}</h2><div class="cols">
    <div class="row t" data-t=".5" style="flex-wrap:nowrap;align-items:flex-end">${avatar(s.who, s.who.name)}<div class="bubble"><span class="who">${s.who.name}</span>${s.line}</div></div>
    ${s.coach ? `<div class="t" data-t="${s.coachAt || 6}" style="display:flex;flex-direction:column;gap:1em;align-items:flex-start">${avatar(s.coach, s.coach.name)}<div class="bubble"><span class="who">${s.coach.name}</span>${s.coach.line}</div></div>` : '<div></div>'}</div>
    <p class="t lock" data-t="1">${s.note || 'Students in this lesson are made up for this sample.'}</p>`,
  objectives: s => `<h2 class="t" data-t="0">${s.h || 'What you will learn'}</h2><div class="cols top-al" style="flex:none">${s.items.map((x, i) => T(1 + i * 2.2, `<div class="card obj"><span class="k">${i + 1}</span><b>${x}</b></div>`)).join('')}</div>
    <p class="t lock" data-t="${1 + s.items.length * 2.2}">Standards: ${s.standards}</p>`,
  teach: s => `<h2 class="t" data-t="0">${s.h}</h2>${s.p ? T(.4, `<p style="font-weight:700">${s.p}</p>`) : ''}<div class="tcards">${s.cards.map((c, i) => T(1 + i * (s.gap || 2.5), `<div class="card"><b class="ct">${c[0]}</b>${c[1]}${c[2] ? `<span class="ex">${c[2]}</span>` : ''}</div>`)).join('')}</div>${s.aha ? T(1 + s.cards.length * (s.gap || 2.5), `<div class="aha">${s.aha}</div>`) : ''}`,
  passage: s => `<div class="row" style="justify-content:space-between"><h2>${s.h}</h2><span class="lock">${s.tag || ''}</span></div>${passageHTML(s, false)}${s.after ? `<p style="font-weight:700">${s.after}</p>` : ''}`,
  choice: s => `${s.side ? '<div class="cols top-al"><div style="display:flex;flex-direction:column;gap:1em">' : ''}<h2>${s.h}</h2>${s.p ? `<p style="font-weight:700">${s.p}</p>` : ''}
    <div class="choices">${s.opts.map((o, i) => `<button class="choice" data-i="${i}"><span class="k">${'ABCD'[i]}</span>${o[0]}</button>`).join('')}</div>${s.side ? `</div><div>${s.side}</div></div>` : ''}`,
  tap: s => `<div class="row" style="justify-content:space-between"><h2>${s.h}</h2><span class="lock" id="tapn"></span></div><p style="font-weight:700">${s.p}</p>${passageHTML(s, true)}
    <div class="row"><button class="btn" id="check" disabled>Check my answer</button><span class="lock">You get two tries.</span></div>`,
  sort: s => `<h2>${s.h}</h2><p style="font-weight:700">${s.p}</p><div class="sortlist ${s.cats.length > 3 ? 'stack' : ''}">${s.items.map((it, i) => `<div class="sitem" data-i="${i}"><span class="txt">${it[0]}</span><div class="opts" role="group" aria-label="Choose a label">${s.cats.map((c, j) => `<button data-j="${j}" aria-pressed="false">${c}</button>`).join('')}</div></div>`).join('')}</div>
    <div class="row"><button class="btn" id="check" disabled>Check my answers</button><span class="lock">You get two tries.</span></div>`,
  results: s => `<div class="cols" style="flex:none"><div><h2>${s.h}</h2><p class="t" data-t=".5" style="font-weight:800;margin-top:.5em">${s.quote}</p></div><div class="row" style="justify-content:flex-end"><div class="card" style="text-align:center"><div class="score">${score}/${maxScore}</div><span class="lock">right on the first try</span></div></div></div>
    <div class="notes">${s.notes.map((n, i) => T(1 + i * .5, `<div class="card"><b>${n[0]}</b>${n[1]}</div>`)).join('')}</div>
    <div class="row"><button class="btn" id="again">Start over</button><a class="btn alt" href="https://derwood67.github.io/portfolio/">See the full portfolio</a></div>`
};
function passageHTML(s, tappable) {
  const P = C.passages[s.passage];
  let n = 0;
  const body = P.paras.map((pa, k) => `${P.omit && k ? '<p class="lock" style="margin:0 0 .7em">[ . . . ]</p>' : ''}<p style="margin:0 0 .7em">${pa.map(x => {
    const i = n++;
    const ln = P.lines ? `<span class="ln" aria-hidden="true">${i + 1}</span>` : '';
    return tappable ? `<span class="sent" role="button" tabindex="0" aria-pressed="false" data-i="${i}">${ln}<span>${x}</span></span> ` : `<span class="sent" data-i="${i}">${ln}<span>${x}</span></span> `;
  }).join('')}</p>`).join('');
  return `<div class="passage ${tappable ? '' : 'static'} ${P.lines ? 'lines' : ''}"><span class="ttl">${P.title}</span>${P.by ? `<span class="lock" style="display:block;margin:-.3em 0 .6em">${P.by}</span>` : ''}${body}</div>`;
}

// ---------- interactions ----------
const I = {
  choice(s) {
    let first = true;
    st.querySelectorAll('.choice').forEach(b => b.onclick = () => {
      const o = s.opts[+b.dataset.i];
      if (o[1]) {
        if (s.scored && first && !done[cur]) score++;
        done[cur] = 1;
        layer('good', s.goodH || 'That’s it!', o[2], cur === S.length - 2 ? 'See results' : 'Continue', () => go(cur + 1));
      } else { first = false; layer('bad', s.badH || 'Not quite', o[2], 'Try again'); }
    });
  },
  tap(s) {
    const need = s.need || s.answer.length, sel = new Set(), chk = $('#check');
    let tries = 0;
    const info = () => { $('#tapn').textContent = `${sel.size} of ${need} selected`; chk.disabled = sel.size !== need || !!done[cur]; };
    st.querySelectorAll('.sent').forEach(el => {
      const h = () => {
        if (done[cur]) return;
        const i = +el.dataset.i;
        if (sel.has(i)) sel.delete(i); else { if (sel.size >= need) return; sel.add(i); }
        el.setAttribute('aria-pressed', sel.has(i)); info();
      };
      el.onclick = h; el.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); h(); } };
    });
    chk.onclick = () => {
      tries++;
      const right = [...sel].every(i => s.answer.includes(i));
      if (right) {
        if (tries === 1 && s.scored) score++;
        done[cur] = 1; mark(); info();
        layer('good', 'You found the evidence!', s.good, 'Continue', () => go(cur + 1));
      } else if (tries < 2) {
        layer('bad', 'Not quite', s.hint, 'Try again');
      } else {
        done[cur] = 1; mark(); info();
        layer('bad', 'Here is the answer', s.reveal, 'Continue', () => go(cur + 1));
      }
    };
    function mark() {
      st.querySelectorAll('.sent').forEach(el => {
        const i = +el.dataset.i;
        if (s.answer.includes(i)) el.classList.add('right'); else if (sel.has(i)) el.classList.add('wrong');
        el.setAttribute('aria-pressed', 'false');
      });
    }
    info();
  },
  sort(s) {
    const pick = {}, chk = $('#check'); let tries = 0;
    const ready = () => { chk.disabled = Object.keys(pick).length !== s.items.length || !!done[cur]; };
    st.querySelectorAll('.sitem').forEach(row => {
      const i = +row.dataset.i;
      row.querySelectorAll('button').forEach(b => b.onclick = () => {
        if (done[cur] || row.classList.contains('ok')) return;
        pick[i] = +b.dataset.j; row.classList.remove('no');
        row.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b));
        ready();
      });
    });
    chk.onclick = () => {
      tries++;
      let wrong = 0;
      st.querySelectorAll('.sitem').forEach(row => {
        const i = +row.dataset.i, ok = pick[i] === s.items[i][1];
        row.classList.toggle('ok', ok); row.classList.toggle('no', !ok);
        if (!ok) wrong++;
      });
      if (!wrong) {
        if (tries === 1 && s.scored) score++;
        done[cur] = 1; ready(); showWhy();
        layer('good', 'All sorted!', s.good, 'Continue', () => go(cur + 1));
      } else if (tries < 2) {
        layer('bad', `${wrong} to fix`, s.hint + ' The ones in red need another look.', 'Try again');
      } else {
        done[cur] = 1;
        st.querySelectorAll('.sitem').forEach(row => {
          const i = +row.dataset.i;
          row.classList.remove('no'); row.classList.add('ok');
          row.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', +x.dataset.j === s.items[i][1]));
        });
        ready(); showWhy();
        layer('bad', 'Here are the answers', 'Read why each one belongs where it does, then continue.', 'Continue');
      }
    };
    function showWhy() {
      st.querySelectorAll('.sitem').forEach(row => {
        const i = +row.dataset.i;
        if (s.items[i][2] && !row.querySelector('.why')) row.insertAdjacentHTML('beforeend', `<span class="why">${s.items[i][2]}</span>`);
      });
    }
  },
  results() { $('#again').onclick = () => { score = 0; for (const k in done) delete done[k]; seen.clear(); max = 0; go(0); }; }
};

// ---------- player ----------
const strip = h => String(h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const sen = h => { const t = strip(h); return /[.?!:]$/.test(t) ? t : t + '.'; };
const ART = {
  rl: `<svg viewBox="0 0 1000 200" style="width:100%;max-width:820px;display:block;margin:auto" role="img" aria-label="An open book"><path d="M500 40 Q380 10 180 30 V180 Q380 160 500 190 Q620 160 820 180 V30 Q620 10 500 40Z" fill="var(--paper)" stroke="var(--ink)" stroke-width="5"/><path d="M500 40 V190" stroke="var(--ink)" stroke-width="5"/><g stroke="var(--acc)" stroke-width="6" stroke-linecap="round"><path d="M240 70 H440 M240 100 H430 M240 130 H420 M560 70 H760 M570 100 H760 M580 130 H760"/></g></svg>`,
  ri: `<svg viewBox="0 0 1000 200" style="width:100%;max-width:820px;display:block;margin:auto" role="img" aria-label="A newspaper and a document"><rect x="250" y="20" width="300" height="170" rx="10" fill="var(--paper)" stroke="var(--ink)" stroke-width="5"/><rect x="280" y="45" width="240" height="26" fill="var(--acc)"/><g stroke="var(--ink)" stroke-width="5" stroke-linecap="round" opacity=".6"><path d="M280 95 H520 M280 120 H520 M280 145 H460"/></g><rect x="590" y="40" width="170" height="150" rx="10" fill="var(--paper)" stroke="var(--ink)" stroke-width="5" transform="rotate(6 675 115)"/><g stroke="var(--acc2)" stroke-width="5" stroke-linecap="round" transform="rotate(6 675 115)"><path d="M615 80 H735 M615 105 H735 M615 130 H700"/></g></svg>`,
  wr: `<svg viewBox="0 0 1000 200" style="width:100%;max-width:820px;display:block;margin:auto" role="img" aria-label="A pencil writing a line"><path d="M150 160 Q300 120 420 150 T700 140" fill="none" stroke="var(--acc)" stroke-width="7" stroke-linecap="round"/><g transform="rotate(-30 760 110)"><rect x="700" y="90" width="250" height="44" rx="6" fill="#FFD447" stroke="var(--ink)" stroke-width="5"/><path d="M700 90 L640 112 L700 134Z" fill="#F3D2A2" stroke="var(--ink)" stroke-width="5"/><path d="M640 112 L660 105 L660 119Z" fill="var(--ink)"/><rect x="930" y="90" width="30" height="44" fill="var(--acc2)" stroke="var(--ink)" stroke-width="5"/></g></svg>`,
  lang: `<svg viewBox="0 0 1000 200" style="width:100%;max-width:820px;display:block;margin:auto" role="img" aria-label="Punctuation marks as building blocks"><g font-family="Georgia,serif" font-weight="700" font-size="110" text-anchor="middle" stroke="var(--ink)" stroke-width="4"><rect x="140" y="40" width="140" height="140" rx="16" fill="var(--paper)"/><text x="210" y="150" fill="var(--acc)" stroke="none">;</text><rect x="320" y="40" width="140" height="140" rx="16" fill="var(--paper)"/><text x="390" y="150" fill="var(--acc2)" stroke="none">:</text><rect x="500" y="40" width="140" height="140" rx="16" fill="var(--paper)"/><text x="570" y="150" fill="var(--acc)" stroke="none">,</text><rect x="680" y="40" width="140" height="140" rx="16" fill="var(--paper)"/><text x="750" y="150" fill="var(--acc2)" stroke="none">?</text></g></svg>`,
  vocab: `<svg viewBox="0 0 1000 200" style="width:100%;max-width:820px;display:block;margin:auto" role="img" aria-label="Letter tiles"><g font-family="Fredoka,Verdana,sans-serif" font-weight="700" font-size="80" text-anchor="middle">${['W','O','R','D','S'].map((l,i)=>`<g transform="translate(${190+i*150} ${i%2?70:50}) rotate(${i%2?4:-4})"><rect x="-60" y="-10" width="120" height="120" rx="14" fill="var(--paper)" stroke="var(--ink)" stroke-width="5"/><text x="0" y="80" fill="${i%2?'var(--acc2)':'var(--acc)'}">${l}</text></g>`).join('')}</g></svg>`,
  media: `<svg viewBox="0 0 1000 200" style="width:100%;max-width:820px;display:block;margin:auto" role="img" aria-label="A magnifying glass over a screen"><rect x="260" y="20" width="420" height="150" rx="14" fill="var(--paper)" stroke="var(--ink)" stroke-width="5"/><g stroke="var(--ink)" stroke-width="5" stroke-linecap="round" opacity=".55"><path d="M300 60 H600 M300 90 H640 M300 120 H560"/></g><circle cx="640" cy="120" r="62" fill="rgba(255,255,255,.35)" stroke="var(--acc)" stroke-width="12"/><path d="M686 166 L760 190" stroke="var(--acc)" stroke-width="18" stroke-linecap="round"/></svg>`
};
const NOTES = [['Scenario first', 'A real student mix-up drives the lesson, so learners care about the answer.'], ['Original and public-domain texts', 'Every passage was written for this course or is in the public domain.'], ['Learn by doing', 'Next stays locked until learners sort, tap and check, the same mastery gating used in my apps.'], ['Feedback that teaches', 'Every wrong answer explains why and points back to the text.'], ['Built for every learner', 'Narration, captions, a transcript and a reading-friendly font support students with hearing loss or dyslexia.'], ['Measured', 'First-try scores show what each learner has mastered.']];
C.slides.forEach(s => {
  if (s.type === 'title') { s.sub = s.sub || C.sub; s.art = s.art || ART[C.palette] || ''; s.n = s.n || 'Welcome'; s.say = s.say || `Welcome to ${strip(C.title)}. ${strip(s.sub)} Press Next when you are ready.`; }
  if (s.type === 'objectives') { s.n = s.n || 'What you will learn'; s.say = s.say || 'By the end of this lesson, you will ' + s.items.map((x, i) => (i === s.items.length - 1 && i ? 'and ' : '') + strip(x).charAt(0).toLowerCase() + strip(x).slice(1)).join(', ') + '.'; }
  if (s.type === 'teach') s.say = s.say || sen(s.h) + ' ' + s.cards.map(c => strip(c[0]) + ': ' + strip(c[1])).join(' ') + (s.aha ? ' ' + strip(s.aha) : '');
  if (s.type === 'passage') { s.n = s.n || 'Read the text'; s.say = s.say || `Read ${strip(C.passages[s.passage].title)}. ${strip(s.after)}`; }
  if (s.type === 'choice') s.say = s.say || strip(s.h) + (s.p ? ' ' + strip(s.p) : '');
  if (s.type === 'tap' || s.type === 'sort') s.say = s.say || sen(s.h) + ' ' + strip(s.p) + ' Then check your answer.';
  if (s.type === 'results') { s.n = s.n || 'Results'; s.notes = s.notes || NOTES; s.say = s.say || `Nice work! ${strip(s.h)} ${strip(s.quote)} Below, you can see how this lesson was designed.`; }
  if (!s.say) s.say = strip(s.h || s.n || '');
});
const S = C.slides;
S.forEach(s => { if (['choice', 'tap', 'sort'].includes(s.type)) s.lock = 1; });
const maxScore = S.filter(s => s.scored).length;
let score = 0; const done = {};
let cur = 0, max = 0, t = 0, dur = 5, playing = true, last = 0, cc = true, snd = true, tab = 'menu';
const seen = new Set();
let capText = '';
function say(text) {
  capText = text; $('#cap').textContent = cc ? text : '';
  try {
    speechSynthesis.cancel();
    if (snd) {
      const u = new SpeechSynthesisUtterance(text); u.rate = .95;
      const v = speechSynthesis.getVoices().find(v => /en-US/.test(v.lang)); if (v) u.voice = v;
      u.onend = () => { t = Math.max(t, dur); }; speechSynthesis.speak(u);
    }
  } catch (e) {}
}
function layer(kind, h, p, btn, after) {
  const l = document.createElement('div'); l.className = 'layer ' + kind;
  l.innerHTML = `<div class="card" role="dialog" aria-label="${h}"><h3>${kind === 'good' ? '✔ ' : '✖ '}${h}</h3><p>${p}</p><div class="row"><button class="btn ${kind === 'good' ? '' : 'pink'}">${btn}</button></div></div>`;
  st.appendChild(l); const b = l.querySelector('button'); b.focus();
  b.onclick = () => { l.remove(); upd(); after && after(); };
  if (snd) say(p.replace(/<[^>]+>/g, ''));
}
function go(i) {
  if (i < 0 || i >= S.length) return;
  cur = i; max = Math.max(max, i); seen.add(i); const s = S[i];
  st.innerHTML = `<section class="slide">${B[s.type](s)}</section>`;
  I[s.type] && I[s.type](s);
  t = 0; dur = Math.max(4, s.say.split(' ').length * .4 + 1); playing = true;
  $('#play').textContent = '❚❚'; $('#play').setAttribute('aria-label', 'Pause');
  say(s.say); upd(); $('#side').classList.remove('open');
  st.querySelector('.slide').scrollTop = 0;
}
function upd() {
  $('#count').textContent = `${cur + 1} / ${S.length}`; $('#prev').disabled = cur === 0;
  const locked = S[cur].lock && !done[cur];
  $('#next').disabled = cur === S.length - 1 || locked; $('#next').title = locked ? 'Finish this slide first' : '';
  renderPane();
}
const reach = i => i <= max || (i === max + 1 && !(S[max].lock && !done[max]));
function renderPane() {
  const p = $('#pane');
  if (tab === 'menu') p.innerHTML = `<ol class="menu">${S.map((s, i) => `<li><button data-g="${i}" class="${seen.has(i) && i !== cur ? 'seen' : ''}" ${i === cur ? 'aria-current="true"' : ''} ${reach(i) ? '' : 'disabled'}><span class="dot">${seen.has(i) && i !== cur ? '✓' : i + 1}</span>${s.n}</button></li>`).join('')}</ol>`;
  else if (tab === 'tr') p.innerHTML = `<div class="tr">${S.filter((s, i) => seen.has(i)).map(s => `<p><b>${s.n}</b>${s.say}</p>`).join('')}</div>`;
  else p.innerHTML = `<div class="res">${(C.resources || []).map(r => `<a href="${r[1]}">${r[0]}</a><p>${r[2]}</p>`).join('')}<a href="https://derwood67.github.io/portfolio/">Classroom apps portfolio</a><p>Interactive apps and e-learning courses by Darren Echols.</p><a href="https://darrenechols.com">darrenechols.com</a><p>About Darren Echols.</p></div>`;
  p.querySelectorAll('[data-g]').forEach(b => b.onclick = () => go(+b.dataset.g));
}
document.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; document.querySelectorAll('[data-tab]').forEach(x => x.setAttribute('aria-selected', x === b)); renderPane(); });
$('#next').onclick = () => go(cur + 1); $('#prev').onclick = () => go(cur - 1); $('#replay').onclick = () => go(cur);
$('#play').onclick = () => { playing = !playing; $('#play').textContent = playing ? '❚❚' : '▶'; $('#play').setAttribute('aria-label', playing ? 'Pause' : 'Play'); try { playing ? speechSynthesis.resume() : speechSynthesis.pause(); } catch (e) {} };
$('#cc').onclick = e => { cc = !cc; e.currentTarget.setAttribute('aria-pressed', cc); $('#cap').textContent = cc ? capText : ''; };
$('#snd').onclick = e => { snd = !snd; e.currentTarget.setAttribute('aria-pressed', snd); e.currentTarget.textContent = snd ? '🔊' : '🔇'; try { speechSynthesis.cancel(); } catch (x) {} };
$('#mic').onclick = () => {
  if (window.ECAccess && ECAccess.talk) { try { speechSynthesis.cancel(); } catch (x) {} ECAccess.talk(); }
  else { $('#cap').textContent = 'Talk to answer works in Chrome.'; }
};
window.addEventListener('eca-talk', e => $('#mic').setAttribute('aria-pressed', !!(e.detail && e.detail.on)));
$('#aa').onclick = e => { const on = document.body.classList.toggle('readable'); e.currentTarget.setAttribute('aria-pressed', on); };
$('#burger').onclick = e => { const o = $('#side').classList.toggle('open'); e.currentTarget.setAttribute('aria-expanded', o); };
document.addEventListener('keydown', e => { if (/INPUT|TEXTAREA/.test(e.target.tagName) || st.querySelector('.layer')) return; if (e.key === 'ArrowRight' && !$('#next').disabled) go(cur + 1); if (e.key === 'ArrowLeft' && cur > 0) go(cur - 1); });
function tick(now) {
  const dt = Math.min(.1, (now - last) / 1000); last = now; if (playing && t < dur + 1) t += dt;
  $('#seek').style.width = Math.min(100, 100 * t / dur) + '%';
  st.querySelectorAll('.t:not(.on)').forEach(el => { if (t >= +el.dataset.t) el.classList.add('on'); });
  requestAnimationFrame(tick);
}
requestAnimationFrame(n => { last = n; tick(n); });
window.__course = { go, get cur() { return cur; }, S, reveal() { st.querySelectorAll('.t').forEach(e => e.classList.add('on')); } };
go(0);
}
