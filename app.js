const main = document.getElementById("main");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const ext = 'target="_blank" rel="noopener"';

const CAT = {
  "Literacy":["var(--teal-2)","var(--teal)","Aa"],
  "Writing":["var(--coral-2)","var(--coral)","¶"],
  "Math":["var(--sky-2)","var(--sky)","½"],
  "Science & social studies":["var(--teal-2)","var(--teal)","Sci"],
  "Review":["var(--gold-2)","#8a5a00","✓"],
  "Tools":["var(--plum-2)","var(--plum)","⚙"],
};
const STAGE = {Plan:"var(--sky)",Prepare:"var(--teal)",Assess:"var(--coral)",Respond:"var(--plum)",Manage:"#8a5a00",Fractions:"var(--sky)",Operations:"var(--coral)",Fluency:"var(--plum)",Review:"#8a5a00",Lab:"var(--teal)",Lesson:"var(--sky)",Games:"var(--coral)",Practice:"var(--plum)",Vocabulary:"#8a5a00"};

function art(id){
  if(id==="reading45") return `<div class="case-art" style="background:var(--coral-2)"><div class="bridge-art" aria-hidden="true">
    <div class="ba-base">Grades 4 and 5<small>passages · questions · data</small></div><b>→</b><div class="ba-top">Grades 6–12<small>36-course library</small></div></div></div>`;
  if(id==="ela"){
    const cells = STRANDS.map(s => s.courses.map(c => `<i style="background:${s.color};opacity:${c[3]?1:.55}"></i>`).join("")).join("");
    return `<div class="case-art" style="background:var(--teal-2)"><div class="grid-art" aria-hidden="true">${cells}</div></div>`;
  }
  if(id==="novel") return `<div class="case-art" style="background:var(--gold-2)"><div class="stack-art" aria-hidden="true">
    <div style="background:var(--ink);color:#fff">Novel Study Builder</div><div>The Egypt Game</div><div>Love, Amalia</div><div>The Lemonade War</div></div></div>`;
  if(id==="math") return `<div class="case-art" style="background:var(--sky-2)"><div class="flow-art" aria-hidden="true">
    <span>½</span><b>→</b><span>¾</span><b>→</b><span>1 ⅛</span></div></div>`;
  if(id==="science") return `<div class="case-art" style="background:var(--teal-2)"><div class="flow-art" aria-hidden="true">
    <span>Evaporate</span><b>→</b><span>Condense</span><b>→</b><span>Rain</span></div></div>`;
  return `<div class="case-art" style="background:var(--plum-2)"><div class="flow-art" aria-hidden="true">
    <span>Plan</span><b>→</b><span>Prepare</span><b>→</b><span>Assess</span><b>→</b><span>Respond</span></div></div>`;
}

const num = (c,n) => c.eyebrow.replace(/Case study \d+/, "Case study 0"+(n+1));
function caseCards(){
  return `<div class="cases">${bandCases().map((c,n) => `
    <a class="case-card" href="#/${BAND}/case/${c.id}">
      <div class="case-body">
        <p class="eyebrow">${esc(num(c,n))}</p>
        <h3>${esc(c.title)}</h3>
        <p class="muted">${esc(c.summary)}</p>
        ${c.payoff?`<p class="payoff"><span aria-hidden="true">✓</span> ${esc(c.payoff)}</p>`:""}
        <div class="case-meta">${c.chips.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>
        <span class="more">Read the case study →</span>
      </div>${art(c.id)}
    </a>`).join("")}</div>`;
}

function sampleCard([tag,t,d,u]){
  const inner = `<span class="tag" style="color:var(--coral)">${esc(tag)}</span><h4>${esc(t)}</h4><p>${esc(d)}</p>`;
  if(Array.isArray(u)) return `<div class="item">${inner}<span class="go links">${u.map(([l,h])=>`<a href="${esc(h)}" ${ext}>${esc(l)} ↗</a>`).join("")}</span></div>`;
  return u ? `<a class="item" href="${esc(u)}" ${ext}>${inner}<span class="go">${/\.pdf$/.test(u)?"Read the sample":"Open it"} ↗</span></a>`
           : `<div class="item">${inner}<span class="go">Sample available on request</span></div>`;
}

/* v.link = ["words", url]: those words in the video's title and description become a link */
function linkWords(s,v){s=esc(s);if(!v.link)return s;const w=esc(v.link[0]);
  return s.split(w).join(`<a href="${esc(v.link[1])}" target="_blank" rel="noopener">${w}</a>`)}
/* the words around the video, in Spanish (used when a visitor picks Español) */
const VT_ES={"Voice:":"Voz:","Captions:":"Subtítulos:","Off":"No","Aa Easy-read":"Aa Lectura fácil","📄 Transcript":"📄 Transcripción",
  "See it in action":"Véalo en acción","Video language and reading help":"Idioma del video y ayuda de lectura","Captions":"Subtítulos"};
function videoWords(card,v,l){
  const es=l==="es"&&v.es, w=es?{...v,...v.es}:v, cap=card.querySelector("figcaption"), h=card.previousElementSibling;
  const put=(el,x)=>{if(el)el.innerHTML=x};
  put(cap.querySelector("h4"),linkWords(w.title,w)); put(cap.querySelector(".vid-aud"),esc(w.audience||"")); put(cap.querySelector(".vid-desc"),linkWords(w.desc,w));
  card.querySelector("video").setAttribute("aria-label",w.title);
  const tx=(el,get,set)=>{if(!el.dataset.w)el.dataset.w=get();const k=el.dataset.w;set(es?(VT_ES[k]||k):k)};
  [...card.querySelectorAll(".vt-l,[data-easy],[data-tr],[data-cc=off]"),...(h&&h.tagName==="H2"?[h]:[])].forEach(el=>{tx(el,()=>el.textContent,x=>el.textContent=x);el.lang=es?"es":"en"});
  card.querySelectorAll('.vid-tools[role=group]').forEach(el=>tx(el,()=>el.getAttribute("aria-label"),x=>el.setAttribute("aria-label",x)));
  cap.lang=es?"es":"en";
}
function videoCard(v){
  return `<figure class="video-card">
    <video controls preload="metadata" playsinline poster="${esc(v.poster)}" aria-label="${esc(v.title)}">
      <source src="${esc(v.src)}" type="video/mp4">
      ${v.captions?`<track kind="captions" src="${esc(v.captions)}" srclang="en" label="English">`:""}
      ${(v.langs||[]).map(l=>`<track kind="subtitles" src="${esc(l[2])}" srclang="${l[0]}" label="${esc(l[1])}">`).join("")}
      <a href="${esc(v.src)}">Download the video</a>
    </video>
    <figcaption><h4>${linkWords(v.title,v)}</h4>${v.audience?`<p class="vid-aud">${esc(v.audience)}</p>`:""}<p class="vid-desc">${linkWords(v.desc,v)}</p>
      ${v.chips?`<div class="case-meta">${v.chips.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>`:""}
      ${v.langs?(()=>{const L=[["en","English"],...v.langs.map(l=>[l[0],l[1]])],B=(a,l,on)=>L.map(x=>`<button type="button" data-${a}="${x[0]}" lang="${x[0]}" aria-pressed="${x[0]===on}">${x[1]}</button>`).join("");
        return `<div class="vid-tools" role="group" aria-label="Video language and reading help">
        <span class="vt-l">Voice:</span>${B("vo",L,"en")}</div><p class="vt-note" role="status" hidden></p>
      <div class="vid-tools" role="group" aria-label="Captions"><span class="vt-l">Captions:</span>${B("cc",L,"off")}<button type="button" data-cc="off" aria-pressed="true">Off</button>
        <span class="vt-sep"></span><button type="button" data-easy aria-pressed="false">Aa Easy-read</button><button type="button" data-tr aria-expanded="false">📄 Transcript</button></div>
      <div class="vid-tr" hidden>
        <div class="vt-row">${B("trl",L,"en")}<span class="vt-sep"></span><button type="button" data-say>🔊 Read aloud</button><button type="button" data-easy aria-pressed="false">Aa Easy-read</button></div>
        <div class="vt-text" lang="en"></div>
      </div>`})():""}
</figcaption>
  </figure>`;
}

/* video helpers: a voice, captions and a transcript in each language on the video, plus an easy-read view that highlights the direction the video is on.
   A voice other than English mutes the video's own sound and reads each line aloud (with the computer's voice for that language)
   as the video reaches it; if a line takes longer to read than the English did, the video waits for it. */
const SAY={en:"en-US",es:"es-US",fr:"fr-FR",zh:"zh-CN",pt:"pt-BR",de:"de-DE",sw:"sw-KE",ja:"ja-JP"}, SAYBTN={en:"🔊 Read aloud",es:"🔊 Leer en voz alta",fr:"🔊 Lire à voix haute",zh:"🔊 朗读",pt:"🔊 Ler em voz alta",de:"🔊 Vorlesen",sw:"🔊 Soma kwa sauti",ja:"🔊 読み上げ"};
function pickVoice(l){const vs=speechSynthesis.getVoices(),w=SAY[l].toLowerCase();return vs.find(x=>x.lang.toLowerCase().replace("_","-")===w)||vs.find(x=>x.lang.toLowerCase().startsWith(l))}
function wireVideo(card){
  const vid=card.querySelector("video"), tools=card.querySelector(".vid-tools"); if(!vid||!tools||!("speechSynthesis" in window)&&false) return;
  const tr=card.querySelector(".vid-tr"), box=card.querySelector(".vt-text"), texts={};
  const V=CASES.flatMap(c=>c.videos||[]).find(v=>v.src===card.querySelector("source").getAttribute("src"));
  /* picking a language anywhere on the card changes the words around the video and the transcript too */
  const setWords=l=>{if(!V||l==="off")return;videoWords(card,V,l);tl=l;press("trl",l);if(!tr.hidden)show(l);else tr.querySelector("[data-say]").textContent=SAYBTN[l]};
  let tl="en";
  /* the Spanish video plays in the same player while Español is the voice or the captions; the place in the video is kept */
  let pic="en";
  const setPic=()=>{const l=voice==="es"||cc==="es"?"es":"en";if(l===pic||!V||!V.es||!V.es.src)return;pic=l;
    const w=l==="es"?V.es:V,at=vid.currentTime,go=!vid.paused||held;held=false;stop();
    vid.poster=w.poster;vid.querySelector("source").src=w.src;
    vid.addEventListener("loadedmetadata",()=>{modes();if(at>0)vid.currentTime=at;if(go)vid.play().catch(()=>{})},{once:true});vid.load();modes()};
  const T=l=>[...vid.textTracks].find(t=>t.language===l);
  let cc="off", voice="en", speaking=false, cueEnd=0, held=false, lastCue=null;
  const modes=()=>[...vid.textTracks].forEach(t=>t.mode=(t.language===cc?"showing":(t.language===voice&&voice!=="en"?"hidden":"disabled")));
  const press=(a,l)=>card.querySelectorAll(`[data-${a}]`).forEach(b=>b.setAttribute("aria-pressed",String(b.dataset[a]===l)));
  const stop=()=>{try{speechSynthesis.cancel()}catch(e){}speaking=false;lastCue=null};
  const setCC=l=>{cc=l;modes();press("cc",l)};
  const note=card.querySelector(".vt-note");
  const setVoice=l=>{const vs=speechSynthesis.getVoices();note.hidden=true;
    if(l!=="en"&&vs.length&&!pickVoice(l)){const b=card.querySelector(`[data-vo="${l}"]`),n=b?b.textContent:"";
      note.textContent=l==="es"?"Esta computadora no tiene una voz en español, así que el video se reproduce en inglés con subtítulos en español. (Microsoft Edge tiene más voces.)":"This computer has no "+n+" voice, so the video plays in English with "+n+" captions. (Microsoft Edge has the most voices.)";note.hidden=false;l2en(l);return}
    voice=l;stop();if(held){held=false;vid.play()}vid.muted=(l!=="en");modes();press("vo",l);
    const c=nowCue();if(l!=="en"&&!vid.paused&&c)speakCue(c)};
  const l2en=l=>{voice="en";stop();vid.muted=false;press("vo","en");setCC(l)};
  const nowCue=()=>{const t=voice!=="en"&&T(voice);return t&&t.activeCues&&t.activeCues[0]};
  const speakCue=c=>{lastCue=c;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(c.text);u.lang=SAY[voice];u.rate=1.05;const v=pickVoice(voice);if(v)u.voice=v;
    cueEnd=c.endTime;speaking=true;u.onend=()=>{if(lastCue!==c)return;speaking=false;if(held){held=false;vid.play()}};speechSynthesis.speak(u)};
  [...vid.textTracks].forEach(t=>t.addEventListener("cuechange",()=>{if(t.language!==voice||voice==="en"||vid.paused)return;const c=nowCue();if(c&&c!==lastCue)speakCue(c)}));
  vid.addEventListener("timeupdate",()=>{if(voice!=="en"&&speaking&&!vid.paused&&vid.currentTime>=cueEnd-0.25){held=true;vid.pause()}});
  vid.addEventListener("pause",()=>{if(voice!=="en"&&!held)speechSynthesis.pause()});
  vid.addEventListener("play",()=>{if(voice==="en"||held)return;const c=nowCue();if(speaking)speechSynthesis.resume();else if(c&&c!==lastCue)speakCue(c)});
  vid.addEventListener("seeking",()=>{if(voice!=="en"){stop();held=false}});
  vid.addEventListener("volumechange",()=>{if(voice!=="en"&&!vid.muted){setVoice("en");setPic()}});
  card.querySelectorAll("[data-vo]").forEach(b=>b.onclick=()=>{setWords(b.dataset.vo);setVoice(b.dataset.vo);setPic()});
  card.querySelectorAll("[data-cc]").forEach(b=>b.onclick=()=>{setWords(b.dataset.cc);setCC(b.dataset.cc);setPic()});
  /* transcript */
  const getText=l=>texts[l]?Promise.resolve(texts[l]):fetch([...vid.querySelectorAll("track")].find(t=>t.srclang===l).src)
    .then(r=>r.text()).then(s=>{const sec=x=>x.trim().split(":").reduce((a,b)=>a*60+parseFloat(b),0);
      return texts[l]=s.split(/\n\s*\n/).map(b=>{const L=b.split("\n"),tm=L.find(x=>/-->/.test(x));if(!tm)return null;const [a,z]=tm.split("-->");
        return {t:L.filter(x=>x&&!/-->|^WEBVTT/.test(x)).join(" "),a:sec(a),z:sec(z)}}).filter(Boolean)});
  const show=l=>{tl=l;speechSynthesis.cancel();getText(l).then(p=>{box.lang=l;box.innerHTML=p.map(x=>`<p data-a="${x.a}" data-z="${x.z}">${esc(x.t)}</p>`).join("");mark(true)});press("trl",l);tr.querySelector("[data-say]").textContent=SAYBTN[l]};
  /* Easy-read: the direction the video is on right now is highlighted, and the transcript keeps it in view */
  let curP=null;
  const mark=force=>{if(tr.hidden||!box.classList.contains("easy"))return;const t=vid.currentTime;
    const p=[...box.children].find(x=>t>=+x.dataset.a&&t<+x.dataset.z)||null;if(p===curP&&!force)return;
    box.querySelectorAll(".now").forEach(x=>x.classList.remove("now"));curP=p;if(!p)return;p.classList.add("now");
    const top=p.offsetTop-box.offsetTop-box.clientHeight/3;box.scrollTo({top:Math.max(0,top),behavior:"smooth"})};
  vid.addEventListener("timeupdate",()=>mark(false));vid.addEventListener("seeked",()=>mark(true));
  card.querySelector("[data-tr]").onclick=e=>{const o=tr.hidden;tr.hidden=!o;e.currentTarget.setAttribute("aria-expanded",String(o));if(o)show(tl);else speechSynthesis.cancel()};
  tr.querySelector("[data-say]").onclick=()=>{if(speechSynthesis.speaking){speechSynthesis.cancel();return}
    getText(tl).then(p=>{const u=new SpeechSynthesisUtterance(p.map(x=>x.t).join(" "));u.lang=SAY[tl];u.rate=.95;const v=pickVoice(tl);if(v)u.voice=v;speechSynthesis.speak(u)})};
  card.querySelectorAll("[data-trl]").forEach(b=>b.onclick=()=>setWords(b.dataset.trl));
  /* Easy-read (both buttons do the same thing): big, spaced-out captions on a yellow strip over the video
     (captions turn on if they were off), and the highlighted, spaced-out transcript */
  const setEasy=on=>{box.classList.toggle("easy",on);card.classList.toggle("easycc",on);
    card.querySelectorAll("[data-easy]").forEach(b=>b.setAttribute("aria-pressed",String(on)));
    if(on){if(cc==="off"){setCC(voice==="en"?"en":voice);setPic()}mark(true)}else{box.querySelectorAll(".now").forEach(x=>x.classList.remove("now"));curP=null}};
  card.querySelectorAll("[data-easy]").forEach(b=>b.onclick=()=>setEasy(!card.classList.contains("easycc")));
}

function tile(g, show=true){const [bg,fg,glyph]=CAT[g.cat];return `
        <a class="tile" data-cat="${esc(g.cat)}" data-f="${g.featured?1:0}" href="${g.url}" ${ext}${show?"":" hidden"}>
          <div class="tile-art" style="background:${bg};color:${fg}" aria-hidden="true">${glyph}</div>
          <div class="tile-body"><span class="tag" style="font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:${fg}">${esc(g.cat)}</span><h4>${esc(g.title)}</h4><p>${esc(g.desc)}</p>${g.std?`<p class="tile-std">${esc(g.std)}</p>`:""}</div>
        </a>`}

function ctaBand(){
  return `<section><div class="wrap"><div class="cta-band">
    <div><h2>Building learning that works for kids and teachers.</h2></div>
    <div class="hero-ctas"><a class="btn" href="${esc(CONTACT.linkedin)}" ${ext}>Get in touch</a>${CONTACT.email?`<a class="btn btn-ghost" href="mailto:${esc(CONTACT.email)}">Email me</a>`:""}</div></div></div></section>`;
}

/* Teacher Tools belongs to every grade band, so it has its own address (#/tools) and a card on the Grades 6–12 home page */
function toolsCard(){
  const c = CASES.find(x => x.id === "tools");
  return `<section style="padding-top:0"><div class="wrap">
      <div class="section-head"><div><p class="eyebrow">For teachers of all grades</p><h2>Teacher Tools</h2></div><a href="#/tools/video">Watch the 90-second video →</a></div>
      <div class="cases"><a class="case-card" href="#/tools">
        <div class="case-body"><p class="eyebrow">Teacher Tools</p><h3>${esc(c.title)}</h3><p class="muted">${esc(c.summary)}</p>
        <p class="payoff"><span aria-hidden="true">✓</span> Includes a job aid video: assign an app to only the students who need it.</p>
        <div class="case-meta">${c.chips.map(x=>`<span class="chip">${esc(x)}</span>`).join("")}</div>
        <span class="more">See the Teacher Tools →</span></div>${art("tools")}
      </a></div></div></section>`;
}

const views = {
  choose(){
    const face=(href,eyebrow,title,more,art,bg,fg,items)=>`<a class="case-card pick" href="${href}">
      <div class="case-body"><p class="eyebrow">${eyebrow}</p><h3>${title}</h3>
      <ul class="pick-list">${items.map(i=>`<li>${i}</li>`).join("")}</ul><span class="more">${more} →</span></div>
      <div class="case-art pick-art" style="background:${bg}" aria-hidden="true"><b style="color:${fg}">${art}</b></div></a>`;
    const card=(k,bg,fg,items)=>face(`#/${k}/`,"Portfolio",BANDS[k].label,`See the ${BANDS[k].label} work`,k.replace("-","–"),bg,fg,items);
    return `<section class="hero"><div class="wrap">
      <p class="eyebrow">Core subjects educator · Curriculum development · Instructional design</p>
      <h1>Darren D. Echols designs learning and tools for <em>educators and students</em>.</h1>
      <p class="lede" style="max-width:none">Choose a portfolio to see the work for that grade band, or go straight to Teacher Tools.</p>
      <div class="cases picks">
        ${card("K-2","var(--gold)","var(--ink)",["Phonics aligned to your state and district K–2 standards","One-minute phonics sprints","Puente, a bilingual English and Spanish helper"])}
        ${card("3-5","var(--teal)","#fff",["Reading passages, questions and intervention data","60+ classroom apps for ELA, math and science","Novel studies built from one reusable template"])}
        ${card("6-12","var(--ink)","var(--gold)",["A 36-course ELA library across six strands","Video-led studios for fluency, comprehension and English learners","Slide-by-slide course storyboards"])}
        ${face("#/tools","Teacher Tools","Teacher Tools","See the Teacher Tools","⚙","var(--plum)","#fff",["Ten tools that follow a teacher’s week: plan, prepare, assess, respond","Live demos with sample data, no logins","A 90-second job aid video for Control Center"])}
      </div>
    </div></section>`;
  },
  home(){
    const b=BANDS[BAND];
    return `
    <section class="hero"><div class="wrap">
      <a class="back" href="#/">← Choose a portfolio</a>
      <p class="eyebrow">${b.eyebrow}</p>
      <h1>${b.h1}</h1>
      <p class="lede">${b.lede}</p>
      <div class="hero-ctas"><a class="btn" href="#/${BAND}/work">See the work</a><a class="btn btn-ghost" href="#/${BAND}/gallery">Browse the apps</a></div>
      <div class="stats">${b.stats.map(([n,t])=>`<div class="stat"><b>${n}</b><span>${t}</span></div>`).join("")}</div>
    </div></section>
${b.cases.length ? `    <section id="selected-work" style="padding-top:24px"><div class="wrap">
      <div class="section-head"><div><p class="eyebrow">Selected work</p><h2>${["","Case study","Two case studies","Three case studies","Four case studies","Five case studies","Six case studies","Seven case studies","Eight case studies"][b.cases.length]||"Case studies"}</h2></div>
      <a href="#/${BAND}/gallery">Browse all apps →</a></div>
      ${caseCards()}
    </div></section>${BAND==="K-2"?`<section style="padding-top:0"><div class="wrap"><div class="section-head"><div><p class="eyebrow">Apps</p><h2>Apps for beginning readers</h2></div></div><div class="gallery">${b.gallery.map(g=>tile(g)).join("")}</div></div></section>`:""}` : `<section id="selected-work" style="padding-top:24px"><div class="wrap">
      <div class="section-head"><div><p class="eyebrow">Selected work</p><h2>Apps for beginning readers</h2></div></div>
      <div class="gallery">${b.gallery.map(g=>tile(g)).join("")}</div>
    </div></section>`}
    ${BAND==="6-12"?toolsCard():""}
    ${ctaBand()}`;
  },
  work(){
    return `<section class="cs-hero"><div class="wrap">
      <p class="eyebrow">Selected work</p><h1>Case studies</h1>
      <p class="lede">Each one shows the problem, the learners, the design decisions and the finished product you can try.</p>
    </div></section><section style="padding-top:0"><div class="wrap">${caseCards()}</div></section>${ctaBand()}`;
  },
  case(id){
    const c = CASES.find(x => x.id === id); if(!c) return views.home();
    const list = bandCases(), i = list.indexOf(c), next = i<0 ? null : list[(i+1)%list.length];
    let built = "";
    if(id==="ela"){
      built = `<div class="matrix-wrap"><table class="matrix">
        <caption class="muted" style="text-align:left;padding:12px">★ = featured course. Grade shown under each title.</caption>
        <thead><tr><th scope="col">Strand</th>${["Grade 6","Grade 7","Grade 8","Grade 9","Grade 10","Grades 11 and 12"].map(g=>`<th scope="col">${g}</th>`).join("")}</tr></thead>
        <tbody>${STRANDS.map(s=>`<tr><th scope="row"><span style="color:${s.color}">●</span> ${esc(s.name)}</th>${s.courses.map(([g,t,slug,f])=>`<td class="${f?"feat":""}"><a href="${C}${slug}/" ${ext}>${esc(t)}</a><span class="gr">Grade ${g}</span></td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>`;
      const feat = STRANDS.flatMap(s=>s.courses.filter(c=>c[3]).map(c=>[s.name,...c]));
      built = `<h2>Featured courses</h2><div class="items">${feat.map(([s,g,t,slug])=>`
        <a class="item" href="${C}${slug}/" ${ext}><span class="tag" style="color:var(--teal)">${esc(s)} · Grade ${g}</span><h4>${esc(t)}</h4><p>Try the full course.</p><span class="go">Open course ↗</span></a>`).join("")}</div>
        <h2>The full library</h2>${built}`;
    } else if(c.items){
      built = `<h2>${id==="reading45"?"Apps I use with my class":"What I built"}</h2><div class="items">${c.items.map(([tag,t,d,u])=>`
        <a class="item" href="${u}" ${ext}><span class="tag" style="color:${STAGE[tag]||"var(--teal)"}">${esc(tag)}</span><h4>${esc(t)}</h4><p>${esc(d)}</p><span class="go">Try it ↗</span></a>`).join("")}</div>`;
    }
    let pre = "";
    if(c.bridge){
      pre += `<h2>From Grade 4 and 5 skills to Grade 6 and 7 courses</h2>
        <p class="muted" style="max-width:720px">Each foundation I teach and assess in Grades 4 and 5, and the first two courses in the Grades 6–12 library that build on it.</p>
        <div class="bridge" role="table" aria-label="Grade 4 and 5 skills mapped to Grade 6 and 7 courses">
        <div class="br-row br-head" role="row"><span role="columnheader">Strand</span><span role="columnheader">Grades 4 and 5: what I teach and assess</span><span role="columnheader">Grades 6 and 7: where it goes next</span></div>
        ${c.bridge.map(([st,f,s1,t1,s2,t2])=>`<div class="br-row" role="row"><span role="cell"><b>${esc(st)}</b></span><span role="cell">${esc(f)}</span><span role="cell"><a href="${C}${s1}/" ${ext}>${esc(t1)}</a><a href="${C}${s2}/" ${ext}>${esc(t2)}</a></span></div>`).join("")}
        </div>`;
    }
    const RES = c.id==="reading45" ? RESULTS : (c.results||[]);
    if(RES.length){
      pre += `<h2>What the data shows</h2><div class="results">${RES.map(([m,v,n])=>`<div class="decision"><b>${esc(v)}</b><p><strong>${esc(m)}</strong><br>${esc(n)}</p></div>`).join("")}</div>`;
    }
    if(c.videos){
      pre += c.videos.map(v=>`<h2>See it in action</h2>${videoCard(v)}`).join("");
    }
    if(c.samples){
      pre += `<h2>Passages and questions I’ve written</h2><div class="items">${c.samples.map(sampleCard).join("")}</div>`;
    }
    built = pre + built;
    return `
    <section class="cs-hero fade"><div class="wrap">
      ${i<0 ? `<a class="back" href="#/">← Home</a>` : `<a class="back" href="#/${BAND}/work">← Back to ${BANDS[BAND].label}</a>`}
      <p class="eyebrow">${esc(i<0 ? c.eyebrow.replace(/^Case study \d+ · /,"") : num(c,i))}</p>
      <h1 style="max-width:900px">${esc(c.title)}</h1>
      <p class="lede" style="margin-top:20px">${esc(c.summary)}</p>
      <dl class="facts">${c.facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      ${c.links?`<div class="hero-ctas" style="margin-top:24px">${c.links.map(([l,u],j)=>`<a class="btn ${j?"btn-ghost":""}" href="${u}" ${ext}>${esc(l)} ↗</a>`).join("")}</div>`:""}
    </div></section>
    <section style="padding-top:8px"><div class="wrap">
      <div class="prose"><h2>The problem</h2><p>${esc(c.problem)}</p>${c.learn?`<h2>${esc(c.learnHead||"What students learn")}</h2><ul>${c.learn.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}<h2>Design decisions</h2></div>
      <div class="decisions">${c.decisions.map(([h,p])=>`<div class="decision"><b>${esc(h)}</b><p>${esc(p)}</p></div>`).join("")}</div>
      <div class="prose" style="max-width:none">${built}</div>
      ${next && next!==c ? `<div class="prose" style="margin-top:56px"><a class="btn btn-ghost" href="#/${BAND}/case/${next.id}">Next: ${esc(next.title)} →</a></div>` : ""}
    </div></section>`;
  },
  gallery(){
    const GALLERY = BANDS[BAND].gallery;
    const cats = [...(GALLERY.every(g=>g.featured)?[]:["Featured"]), `All apps (${GALLERY.length})`, ...Object.keys(CAT).filter(c=>GALLERY.some(g=>g.cat===c))];
    return `<section class="cs-hero"><div class="wrap">
      <p class="eyebrow">${BANDS[BAND].label} gallery</p><h1>${BAND==="6-12"?"Apps and courses":"Classroom apps"}</h1>
      <p class="lede">${BAND==="6-12"?"Video-led studios, lessons and featured courses designed for middle and high school ELA.":"Games, lessons and review activities I designed and used with students. Start with the featured apps, or filter by subject to see them all."}</p>
    </div></section>
    <section style="padding-top:0"><div class="wrap">
      <div class="filters" role="group" aria-label="Filter by subject">${cats.map((c,i)=>`<button type="button" data-cat="${esc(c)}" aria-pressed="${i===0}">${esc(c)}</button>`).join("")}</div>
      <div class="gallery" id="gal">${GALLERY.map(g=>tile(g, g.featured||GALLERY.every(x=>x.featured))).join("")}</div>
    </div></section>`;
  },
  writing(){
    return `<section class="cs-hero"><div class="wrap">
      <p class="eyebrow">${BANDS[BAND].label} writing samples</p><h1>Curriculum writing</h1>
      <p class="lede">${BANDS[BAND].writingLede}</p>
    </div></section>
    <section style="padding-top:0"><div class="wrap">
      <div class="items">${BANDS[BAND].writing.map(sampleCard).join("")}</div>
    </div></section>`;
  },
  about(){
    return `<section class="cs-hero"><div class="wrap two">
      <div><p class="eyebrow">About</p><h1>Teacher first. Designer by practice.</h1></div>
      <div class="prose">
        <p class="lede" style="margin-top:0">I teach a combined 4th/5th grade class at Morehead Montessori Elementary in Durham, North Carolina, where I teach the core subjects, ELA, Math, Science, &amp; Social Studies, across two grade levels and lead reading intervention groups. Earlier in my career I taught English in Florida and in England, where I prepared students for their GCSE exams.</p>
        <p>I write and edit practice passages and question sets for district CDAs, the MOY benchmark and the EOG, co-plan common assessments in our weekly PLC, and work with our MTSS, ESL and multilingual teachers on student supports. When my classroom needed tools that didn’t exist, I started building them — and found I love designing learning as much as delivering it.</p>
        <p>That work grew into 60+ apps students use daily through Google Classroom, a reusable novel-study system and Teacher Tools. I also designed core subject interactive apps as learning companions to their traditional classwork.</p>
        <p>I build with Claude as a coding partner, publish my apps on GitHub and record demos in Camtasia. I decide what to teach and how, write the content, and test every activity in my own classroom.</p>
      </div>
    </div></section>
    <section style="padding-top:0"><div class="wrap two">
      <div class="panel"><h3 style="margin-bottom:16px">Experience</h3><ul class="cv">
        <li><b>Elementary School Teacher</b> — Durham Public Schools (Morehead Montessori Elementary), Durham, NC · Aug 2026–Present<ul class="sub"><li>Built 30+ web-based learning tools with AI assistance, plus a live dashboard that tracks progress and sends scores to Google Sheets automatically</li><li>Designed 6-week small-group coaching plans that raised reading scores from 49 to as high as 150; every student met or beat their target, including all multilingual learners</li><li>Moved 78% of students (18 of 23) to near mastery or mastery of grade-level standards</li><li>Kept careful, rule-based records for individualized service plans (IEPs and 504 plans)</li></ul></li>
        <li><b>Elementary School Teacher</b> — Wake County Public Schools (Smith Magnet &amp; Baccalaureate Elementary), Raleigh, NC · Nov 2024–Jun 2025<ul class="sub"><li>Taught 5th grade to NCDPI standards and prepared students for the EOG</li><li>Co-planned lessons and common assessments with grade-level colleagues in a weekly team meeting</li></ul></li>
        <li><b>Graduate Research Assistant</b> — University of North Carolina at Greensboro, Greensboro, NC · Aug 2021–Jun 2022<ul class="sub"><li>Conducted qualitative research on social justice and diversity in education</li><li>Helped two professors create and update course syllabi</li></ul></li>
        <li><b>Member Services Supervisor</b> — Thrive Market, Los Angeles, CA · Apr 2016–Mar 2017<ul class="sub"><li>Supervised 22 direct reports across two shifts and ran the full late shift of about 90 customer service reps</li><li>Coached 17 new hires after onboarding and held weekly one-on-one KPI reviews</li><li>Monitored call quality in Zendesk and managed customer accounts in Salesforce</li><li>Recognized for walking older customers through the website and app step by step and placing orders with or for them</li></ul></li>
        <li><b>Earlier teaching</b><ul class="sub"><li>English and British Literature, Years 6–11 — Challney High School for Boys, Luton, England · Aug 2008–Dec 2009 · prepared students for GCSE exams</li><li>Teacher and Reading Coach, Grades 7–12 — Jan Mann Alternative High School for Girls, Miami, FL · Feb–Jun 2008 · reading credit recovery; 3 students graduated</li><li>9th Grade ELA Teacher — Orange County Public Schools (Colonial 9th Grade Center), Orlando, FL · Sep–Dec 2007</li></ul></li></ul></div>
      <div class="panel"><h3 style="margin-bottom:16px">Education &amp; certifications</h3><ul class="cv">
        <li><b>PhD Coursework, Educational Leadership &amp; Cultural Foundations</b> — University of North Carolina at Greensboro, Greensboro, NC · Aug 2021–Jun 2022</li>
        <li><b>Master of Arts in Teaching, Elementary Education</b> — North Carolina A&amp;T State University, Greensboro, NC · Jan 2019–Dec 2020</li>
        <li><b>Bachelor of Arts, English and Comparative Literature</b> — The City College of New York, CUNY, New York, NY · Sep 2002–Jun 2006<ul class="sub"><li>Studied Classical Latin and French</li></ul></li></ul>
        <h4 style="margin:18px 0 8px">Certifications</h4><ul>
        <li>LETRS (Language Essentials for Teachers of Reading &amp; Spelling)</li>
        <li>North Carolina Professional Educator’s License — Elementary Education</li></ul>
        <h4 style="margin:18px 0 8px">Honors</h4><ul>
        <li>Irani Summerfield Fellow</li>
        <li>Mellon Mays Fellow</li>
        <li>Julius &amp; Betty Isaacs Scholar</li>
        <li>Chi Alpha Epsilon National Honor Society</li>
        <li>Golden Key International Honor Society</li></ul></div>
    </div></section>
    <section style="padding-top:0"><div class="wrap two">
      <div class="panel"><h3 style="margin-bottom:16px">What I bring</h3><ul>
        <li>ELA curriculum development, assessment item writing and interactive item design, aligned to NCDPI and Common Core</li>
        <li>Writing and editing student-facing content: passages, questions and feedback</li>
        <li>E-learning storyboarding for Articulate Storyline</li>
        <li>Video job aids and screen-recorded demos, edited in Camtasia and iMovie</li>
        <li>Publishing and updating web apps on GitHub</li>
        <li>Original reading passages and question sets for CDAs, the MOY benchmark and the EOG</li>
        <li>Data-driven instruction and differentiation, including AIG strategies</li>
        <li>Accessible design: narration, captions, transcripts and dyslexia-friendly reading</li>
        <li>Project management: 36 courses taken from scope and sequence to publishing</li>
        <li>Care with student data: public demos use sample students only</li></ul></div>
      <div class="panel"><h3 style="margin-bottom:16px">Looking for</h3><ul>
        <li>ELA curriculum design and content writing</li>
        <li>Instructional design and e-learning</li>
        <li>Professional learning for teachers</li>
        <li>Implementation specialist</li>
        <li>Learning and development</li>
        <li>Corporate training</li></ul></div>
    </div></section>${ctaBand()}`;
  },
  contact(){
    const btns = [
      CONTACT.linkedin ? `<a class="btn" href="${esc(CONTACT.linkedin)}" ${ext}>LinkedIn ↗</a>` : "",
      CONTACT.email ? `<a class="btn btn-ghost" href="mailto:${esc(CONTACT.email)}">Email me</a>` : "",
    ].join("");
    return `<section class="cs-hero"><div class="wrap">
      <p class="eyebrow">Contact</p><h1>Let’s talk.</h1>
      <p class="lede" style="margin:20px 0 32px">Have a question about any of this work? I’d love to hear from you.</p>
      <div class="hero-ctas">${btns}</div>
      <p class="muted" style="margin-top:20px"><a href="${esc(CONTACT.linkedin)}" ${ext} style="color:inherit">Connect with me on LinkedIn</a></p>
    </div></section>`;
  },
};

let BAND = "3-5";
const NO_WORK_TAB = ["K-2","3-5","6-12"];
const bandCases = () => BANDS[BAND].cases.map(id => CASES.find(c => c.id === id));

function render(){
  let parts = (location.hash.replace(/^#\/?/, "") || "").split("/").filter(Boolean);
  let chooser = false;
  // Old "#/contact" links go straight to the LinkedIn profile.
  if(parts[0]==="contact"){ location.replace(CONTACT.linkedin); return; }
  // Teacher Tools has one address for all grades. Older links (#/3-5/case/tools, #/case/tools/video) still work.
  const ct = BANDS[parts[0]] ? parts.slice(1) : parts;
  if(ct[0]==="case" && ct[1]==="tools"){ location.replace("#/tools" + (ct[2]==="video" ? "/video" : "")); return; }
  const tools = parts[0]==="tools";
  if(tools) parts = ["case", ...parts];
  else if(BANDS[parts[0]]){ BAND = parts.shift(); }
  else if(parts.length && parts[0]!=="about" && parts[0]!=="contact"){
    // Old links (#/gallery, #/case/ela) still work: send them to the right portfolio.
    BAND = (parts[0]==="case" && parts[1]==="ela") ? "6-12" : "3-5";
    location.replace("#/" + BAND + "/" + parts.join("/")); return;
  } else if(!parts.length){ chooser = true; }
  let page = chooser ? "choose" : (parts[0] || "home");
  // Portfolios without a Work tab: "work" shows the home page, scrolled to the case studies.
  const toWork = page==="work" && NO_WORK_TAB.includes(BAND);
  if(toWork) page = "home";
  if(page==="case" && !tools && !BANDS[BAND].cases.includes(parts[1])){ location.replace("#/" + BAND + "/work"); return; }
  main.innerHTML = `<div class="fade">${page==="case" ? views.case(parts[1]) : (views[page]||views.home)()}</div>`;
  const nav = document.querySelector(".nav nav");
  const inBand = !chooser && !tools && page!=="about" && page!=="contact" || (page==="about"||page==="contact") && sessionStorageGet();
  nav.innerHTML = (chooser||!inBand ? "" : `<span class="band-pill">${BANDS[BAND].label}</span>${NO_WORK_TAB.includes(BAND)?"":`<a href="#/${BAND}/work">Work</a>`}<a href="#/${BAND}/gallery">Gallery</a>${BANDS[BAND].writing.length?`<a href="#/${BAND}/writing">Writing</a>`:""}`)
    // Business apps link hidden (Dec 2026) while the customer service demos are fixed. To bring it back, add: <a href="business/">Business apps</a>
    + `<a href="#/about">About</a><a href="${esc(CONTACT.linkedin)}" ${ext} class="btn btn-sm">Contact</a>`;
  if(!chooser && !tools && page!=="about" && page!=="contact") sessionStorageSet();
  document.querySelector(".brand").setAttribute("href", "#/");
  nav.querySelectorAll("a").forEach(a => {
    const p = a.getAttribute("href").split("/").pop();
    if(p === page || (page==="case" && p==="work")) a.setAttribute("aria-current","page");
  });
  const titles = {choose:"Darren D. Echols — Learning Design",home:BANDS[BAND].label+" portfolio",work:BANDS[BAND].label+" case studies",gallery:BANDS[BAND].label+" gallery",writing:BANDS[BAND].label+" writing samples",about:"About",contact:"Contact"};
  document.title = page==="choose" ? titles.choose : (page==="case" ? (CASES.find(c=>c.id===parts[1])||{}).title : (titles[page]||"")) + " — Darren D. Echols";
  const sw = toWork && document.getElementById("selected-work");
  /* "#/tools/video" opens Teacher Tools scrolled to its video (the demos link back here) */
  const vid = page==="case" && parts[2]==="video" && document.querySelector(".video-card");
  window.scrollTo(0,0);
  if(sw) requestAnimationFrame(() => sw.scrollIntoView());
  if(vid) requestAnimationFrame(() => vid.scrollIntoView({block:"center"}));
  /* app links from the portfolio open in visitor mode: no class sign-in, and class locks don't apply */
  main.querySelectorAll('a[href^="'+B+'"]').forEach(l => {
    const h = l.getAttribute("href"); if(/\.pdf$|[?&]visitor\b/.test(h)) return;
    const [u, hash=""] = h.split("#"); l.setAttribute("href", u + (u.includes("?") ? "&" : "?") + "visitor" + (hash ? "#" + hash : ""));
  });
  if(page==="gallery") wireFilters();
  main.querySelectorAll(".video-card").forEach(wireVideo);
  if(location.hash) main.focus({preventScroll:true});
}
function sessionStorageGet(){ try{ const b=sessionStorage.getItem("band"); if(BANDS[b]){BAND=b; return true;} }catch(e){} return false; }
function sessionStorageSet(){ try{ sessionStorage.setItem("band", BAND); }catch(e){} }

function wireFilters(){
  const btns = document.querySelectorAll(".filters button");
  btns.forEach(b => b.addEventListener("click", () => {
    btns.forEach(x => x.setAttribute("aria-pressed", x===b));
    const cat = b.dataset.cat;
    document.querySelectorAll("#gal .tile").forEach(t => t.hidden = !(cat==="Featured" ? t.dataset.f==="1" : cat.startsWith("All") || t.dataset.cat===cat));
  }));
}

window.addEventListener("hashchange", render);
render();
