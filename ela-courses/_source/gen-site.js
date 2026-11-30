// Generates /ela-courses/index.html (catalog) and /ela-courses/storyboards/index.html for derwood67.github.io
const fs = require('fs'), path = require('path');
const ROOT = __dirname, OUT = path.join(ROOT, 'dist/site');
const all = [];
for (const f of fs.readdirSync(path.join(ROOT, 'courses')).sort()) { const v = eval(fs.readFileSync(path.join(ROOT, 'courses', f), 'utf8')); (Array.isArray(v) ? v : [v]).forEach(c => all.push(c)); }
const STRANDS = [['rl', 'Reading Literature'], ['ri', 'Reading Informational Text'], ['wr', 'Writing'], ['lang', 'Language'], ['vocab', 'Vocabulary'], ['media', 'Research & Media']];
const COL = { rl: '#C4561F', ri: '#8C2F39', wr: '#2D5BD3', lang: '#1E8A55', vocab: '#6A3FC9', media: '#137C8B' };
const g = c => parseInt(String(c.grade).replace(/\D/g, ''), 10);
const strip = h => String(h || '').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const by = k => all.filter(c => c.palette === k).sort((a, b) => g(a) - g(b));
const sub = c => c.sub || c.slides[0].sub;
const objectives = c => (c.slides.find(s => s.type === 'objectives') || { items: [] }).items;
const standards = c => (c.slides.find(s => s.type === 'objectives') || {}).standards || '';
fs.writeFileSync(path.join(ROOT, 'dist/catalog-full.json'), JSON.stringify(all.map(c => ({ slug: c.slug, title: strip(c.title), grade: c.grade, palette: c.palette, sub: strip(sub(c)), objectives: objectives(c).map(strip), standards: strip(standards(c)) }))));

const head = (title, extra = '') => `<!DOCTYPE html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link href="https://fonts.googleapis.com/css2?family=Fraunces:opsz,wght@9..144,600;9..144,700&family=Nunito:wght@600;700;800&display=swap" rel="stylesheet">
<link rel="icon" type="image/svg+xml" href="/shared/favicon.svg">
<style>
:root{--bg:#F6F3EC;--ink:#1B2233;--mut:#5A6375;--line:#DDD6C8;--card:#fff;--hi:#FFD447}
*{box-sizing:border-box;min-width:0}body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.55 Nunito,Verdana,sans-serif;overflow-x:clip}
a{color:inherit}.wrap{max-width:1180px;margin:0 auto;padding:0 max(4vw,16px)}
header{background:#1B2233;color:#fff;padding:28px 0 34px}header a.home{color:#FFD447;font-weight:800;text-decoration:none}
h1{font:700 clamp(30px,4.6vw,50px)/1.06 Fraunces,Georgia,serif;margin:14px 0 10px;text-wrap:balance}
header p{max-width:70ch;color:#D7DCE6;margin:0}
.jump{display:flex;flex-wrap:wrap;gap:8px;margin-top:18px}.jump a{border:1.5px solid #59627a;border-radius:999px;padding:8px 14px;text-decoration:none;font-weight:800;font-size:14px;color:#fff}.jump a:hover{background:#2c3550}
section{padding:34px 0 8px}h2{font:700 clamp(22px,3vw,30px)/1.15 Fraunces,Georgia,serif;margin:0 0 4px;display:flex;align-items:center;gap:10px}
h2 .dot{width:14px;height:14px;border-radius:50%;background:var(--c)}.sub{color:var(--mut);margin:0 0 16px}
.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,330px),1fr));gap:16px}
.card{background:var(--card);border:1.5px solid var(--line);border-radius:14px;overflow:hidden;display:flex;flex-direction:column;border-top:5px solid var(--c)}
.card>a{display:block}.card img{height:auto;width:100%;aspect-ratio:16/10;object-fit:cover;display:block;border-bottom:1px solid var(--line)}
.card .b{padding:14px 16px 16px;display:flex;flex-direction:column;gap:6px;flex:1}
.card .gr{font-weight:800;font-size:13px;color:var(--c)}.card h3{font:700 19px/1.2 Fraunces,Georgia,serif;margin:0}
.card p{margin:0;color:var(--mut);font-size:15px}.card .go{margin-top:auto;padding-top:8px;display:flex;gap:14px;flex-wrap:wrap}
.card .go a{font-weight:800;color:var(--c)}
.feat{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,250px),1fr));gap:12px;margin:0 0 8px}
.feat div{background:#fff;border:1.5px solid var(--line);border-radius:12px;padding:12px 14px}.feat b{display:block}
footer{padding:40px 0;color:var(--mut);font-size:14px}
table{width:100%;border-collapse:collapse;background:#fff;border:1.5px solid var(--line);border-radius:12px;overflow:hidden;font-size:14.5px}
th,td{text-align:left;vertical-align:top;padding:9px 12px;border-bottom:1px solid var(--line)}th{background:#EFEAE0;font-size:13px}
details{background:#fff;border:1.5px solid var(--line);border-left:6px solid var(--c);border-radius:12px;margin:0 0 12px}
summary{cursor:pointer;padding:14px 16px;font-weight:800;display:flex;gap:10px;flex-wrap:wrap;align-items:baseline}summary .gr{color:var(--c)}summary small{color:var(--mut);font-weight:700}
details .in{padding:0 16px 16px}.scroll{overflow-x:auto}
blockquote{margin:12px 0 0;padding:10px 14px;background:#FBF8F1;border-left:4px solid var(--c);border-radius:8px;font-family:Georgia,serif}
@media(max-width:700px){.stack thead{display:none}.stack tr{display:grid;padding:8px 0}.stack td{border:0;padding:3px 12px}.stack td::before{content:attr(data-l);display:block;font-weight:800;font-size:12px;color:var(--mut)}}
${extra}
</style><script src="/shared/access.js" defer></script></head><body>`;

// ---------- catalog ----------
let html = head('ELA E-Learning Courses, Grades 6–12 · Darren Echols') + `
<header><div class="wrap"><a class="home" href="/portfolio/">← Darren Echols · Portfolio</a>
<h1>36 ELA e-learning courses for grades 6–12</h1>
<p>Self-paced lessons in the style of an Articulate Storyline course: a student scenario, short teaching, an original or public-domain text, hands-on practice, and knowledge checks with feedback that teaches. Six skill strands, six courses each.</p>
<nav class="jump" aria-label="Strands">${STRANDS.map(([k, n]) => `<a href="#${k}">${n}</a>`).join('')}<a href="storyboards/">Storyboards</a></nav></div></header>
<main class="wrap">
<section aria-label="Built into every course"><div class="feat">
<div><b>Scenario first</b>A made-up student’s real mix-up drives each lesson.</div>
<div><b>Mastery locks</b>Next stays locked until the learner gets it right.</div>
<div><b>Hearing support</b>Narration with captions and a full transcript.</div>
<div><b>Dyslexia support</b>Reading-friendly font, plus the site’s Reading tools.</div>
<div><b>Talk to answer</b>Speech to text: say a letter, an answer or “Next.”</div></div></section>
${STRANDS.map(([k, n]) => `<section id="${k}" style="--c:${COL[k]}"><h2><span class="dot" aria-hidden="true"></span>${n}</h2><p class="sub">${by(k).length} courses · grades ${g(by(k)[0])}–${g(by(k).slice(-1)[0])}</p>
<div class="grid">${by(k).map(c => `<article class="card" id="${c.slug}"><a href="/ela-courses/${c.slug}/?visitor" tabindex="-1" aria-hidden="true"><img src="/portfolio/shots/${c.slug}.webp" alt="" loading="lazy" width="720" height="450"></a>
<div class="b"><span class="gr">${esc(c.grade)} · ${esc(strip(standards(c)).match(/\(([^)]+)\)/g)?.map(x => x.slice(1, -1)).join(', ') || '')}</span><h3>${esc(strip(c.title))}</h3><p>${esc(strip(sub(c)))}</p>
<div class="go"><a href="/ela-courses/${c.slug}/?visitor">Open the course →</a><a href="storyboards/#${c.slug}">Storyboard</a></div></div></article>`).join('')}</div></section>`).join('')}
</main><footer class="wrap">Designed and built by Darren Echols. Every passage is original or in the public domain; all students, schools and data in the courses are made up.</footer></body></html>`;
fs.mkdirSync(path.join(OUT), { recursive: true });
fs.writeFileSync(path.join(OUT, 'index.html'), html);

// ---------- storyboards ----------
function rows(c) {
  const P = k => c.passages[k].paras.flat();
  return c.slides.map((s, i) => {
    let on = '', act = 'None. Next is open.';
    switch (s.type) {
      case 'title': on = `Title, kicker (${strip(c.kicker)}) and subtitle: “${strip(sub(c))}”`; break;
      case 'scenario': on = `${s.who.name} (made-up student): “${strip(s.line)}”` + (s.coach ? `<br>${s.coach.name}: “${strip(s.coach.line)}”` : ''); break;
      case 'objectives': on = s.items.map((x, j) => `${j + 1}. ${strip(x)}`).join('<br>') + `<br><i>Standards: ${strip(s.standards)}</i>`; act = 'Objectives reveal with the narration.'; break;
      case 'teach': on = s.cards.map(x => `<b>${strip(x[0])}:</b> ${strip(x[1])}${x[2] ? ` <i>(${strip(x[2])})</i>` : ''}`).join('<br>') + (s.aha ? `<br><b>Callout:</b> ${strip(s.aha)}` : ''); act = 'Cards reveal with the narration.'; break;
      case 'passage': on = `Text: “${strip(c.passages[s.passage].title)}”` + (s.after ? `<br>${strip(s.after)}` : ''); break;
      case 'choice': on = `${strip(s.h)}${s.p ? ' ' + strip(s.p) : ''}<br>` + s.opts.map((o, j) => `${'ABCD'[j]}) ${strip(o[0])}${o[1] ? ' ✔' : ''}`).join('<br>'); act = `${s.scored ? 'Scored on first try.' : 'Not scored.'} Next locked until correct. Feedback for the right answer: “${strip(s.opts.find(o => o[1])[2])}” Each wrong answer has its own feedback and Try again.`; break;
      case 'tap': { const p = P(s.passage); on = `${strip(s.h)}: ${strip(s.p)}`; act = `Scored on first try. Learner taps ${s.need || s.answer.length}, then Check. Accepted: ` + s.answer.map(a => `“${strip(p[a])}”`).join('; ') + `. Miss 1: hint. Miss 2: answers shown.`; break; }
      case 'sort': on = `${strip(s.h)}. Labels: ${s.cats.join(', ')}`; act = 'Scored on first try. ' + s.items.map(it => `${strip(it[0])} → <b>${s.cats[it[1]]}</b>`).join('; ') + '. Miss 1: wrong items marked with a hint. Miss 2: answers shown with reasons.'; break;
      case 'results': on = `${strip(s.h)} · score · takeaway quote · design notes`; act = 'Start over resets the score.'; break;
    }
    return `<tr><td data-l="#">${i + 1}</td><td data-l="Slide">${esc(s.n || '')}</td><td data-l="On screen">${on}</td><td data-l="Narration">${esc(strip(s.say || ''))}</td><td data-l="Interaction & feedback">${act}</td></tr>`;
  }).join('');
}
// narration defaults are filled by the engine at runtime; mirror the simple ones here
const fillSay = c => c.slides.forEach(s => {
  if (s.say) return;
  if (s.type === 'title') s.say = `Welcome to ${strip(c.title)}. ${strip(sub(c))} Press Next when you are ready.`;
  else if (s.type === 'objectives') s.say = 'By the end of this lesson, you will ' + s.items.map((x, i) => (i === s.items.length - 1 && i ? 'and ' : '') + strip(x).charAt(0).toLowerCase() + strip(x).slice(1)).join(', ') + '.';
  else if (s.type === 'teach') s.say = strip(s.h).replace(/[.?!:]$/, '') + (/[?]$/.test(strip(s.h)) ? '? ' : '. ') + s.cards.map(x => strip(x[0]) + ': ' + strip(x[1])).join(' ') + (s.aha ? ' ' + strip(s.aha) : '');
  else if (s.type === 'passage') s.say = `Read ${strip(c.passages[s.passage].title)}. ${strip(s.after)}`;
  else if (s.type === 'choice') s.say = strip(s.h) + (s.p ? ' ' + strip(s.p) : '');
  else if (s.type === 'tap' || s.type === 'sort') s.say = strip(s.h).replace(/[.?!:]$/, '') + (/[?]$/.test(strip(s.h)) ? '? ' : '. ') + strip(s.p) + ' Then check your answer.';
  else if (s.type === 'results') s.say = `Nice work! ${strip(s.h)} ${strip(s.quote)} Below, you can see how this lesson was designed.`;
});
let sb = head('Storyboards · ELA E-Learning Courses · Darren Echols') + `
<header><div class="wrap"><a class="home" href="/ela-courses/">← All 36 ELA courses</a>
<h1>Storyboards for 36 ELA e-learning courses</h1>
<p>Slide-by-slide storyboards: on-screen content, narration, interactions, scoring and feedback for every course. Each one maps to Storyline 360: feedback layers, Next buttons locked by triggers, a first-try Score variable, and narration with closed captions.</p>
<nav class="jump" aria-label="Strands">${STRANDS.map(([k, n]) => `<a href="#s-${k}">${n}</a>`).join('')}</nav></div></header><main class="wrap">
<section><h2>Course plan</h2><p class="sub">Six strands, six courses each, spread across grades 6–12.</p><div class="scroll"><table class="stack"><thead><tr><th>Strand</th><th>Grade</th><th>Course</th><th>Standards</th></tr></thead><tbody>
${STRANDS.map(([k, n]) => by(k).map(c => `<tr><td data-l="Strand">${n}</td><td data-l="Grade">${g(c)}</td><td data-l="Course"><a href="#${c.slug}">${esc(strip(c.title))}</a></td><td data-l="Standards">${esc(strip(standards(c)))}</td></tr>`).join('')).join('')}
</tbody></table></div></section>
${STRANDS.map(([k, n]) => `<section id="s-${k}" style="--c:${COL[k]}"><h2><span class="dot" aria-hidden="true"></span>${n}</h2>${by(k).map(c => { fillSay(c); return `<details id="${c.slug}"><summary><span class="gr">${esc(c.grade)}</span>${esc(strip(c.title))} <small>${c.slides.length} slides · ${c.slides.filter(s => s.scored).length} scored checks</small></summary><div class="in">
<p><a href="/ela-courses/${c.slug}/?visitor">Open the course →</a></p><div class="scroll"><table class="stack"><thead><tr><th>#</th><th>Slide</th><th>On screen</th><th>Narration (also captions)</th><th>Interaction & feedback</th></tr></thead><tbody>${rows(c)}</tbody></table></div>
${Object.values(c.passages).map(p => `<blockquote><b>${strip(p.title)}</b> <small>(${strip(p.by)})</small><br>${p.paras.map(pa => pa.map(strip).join(' ')).join('<br><br>')}</blockquote>`).join('')}</div></details>`; }).join('')}</section>`).join('')}
</main><footer class="wrap">Designed and built by Darren Echols.</footer>
<script>{const o=()=>{const id=decodeURIComponent(location.hash.slice(1));const d=id&&document.getElementById(id);if(d&&d.tagName==='DETAILS'){d.open=true;d.scrollIntoView()}};addEventListener('hashchange',o);o()}</script></body></html>`;
fs.mkdirSync(path.join(OUT, 'storyboards'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'storyboards', 'index.html'), sb);
console.log('catalog + storyboards written');
