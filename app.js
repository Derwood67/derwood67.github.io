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
const STAGE = {Plan:"var(--sky)",Prepare:"var(--teal)",Assess:"var(--coral)",Respond:"var(--plum)"};

function art(id){
  if(id==="reading45") return `<div class="case-art" style="background:var(--coral-2)"><div class="bridge-art" aria-hidden="true">
    <div class="ba-base">Grades 4 and 5<small>passages · questions · data</small></div><b>→</b><div class="ba-top">Grades 6–12<small>36-course library</small></div></div></div>`;
  if(id==="ela"){
    const cells = STRANDS.map(s => s.courses.map(c => `<i style="background:${s.color};opacity:${c[3]?1:.55}"></i>`).join("")).join("");
    return `<div class="case-art" style="background:var(--teal-2)"><div class="grid-art" aria-hidden="true">${cells}</div></div>`;
  }
  if(id==="novel") return `<div class="case-art" style="background:var(--gold-2)"><div class="stack-art" aria-hidden="true">
    <div style="background:var(--ink);color:#fff">Novel Study Builder</div><div>The Egypt Game</div><div>Love, Amalia</div><div>The Lemonade War</div></div></div>`;
  return `<div class="case-art" style="background:var(--plum-2)"><div class="flow-art" aria-hidden="true">
    <span>Plan</span><b>→</b><span>Prepare</span><b>→</b><span>Assess</span><b>→</b><span>Respond</span></div></div>`;
}

function caseCards(){
  return `<div class="cases">${CASES.map(c => `
    <a class="case-card" href="#/case/${c.id}">
      <div class="case-body">
        <p class="eyebrow">${esc(c.eyebrow)}</p>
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
  return u ? `<a class="item" href="${esc(u)}" ${ext}>${inner}<span class="go">Read the sample ↗</span></a>`
           : `<div class="item">${inner}<span class="go">Sample available on request</span></div>`;
}

function ctaBand(){
  return `<section><div class="wrap"><div class="cta-band">
    <div><h2>Building learning that works for kids and teachers.</h2></div>
    <div class="hero-ctas"><a class="btn" href="#/contact">Get in touch</a></div></div></div></section>`;
}

const views = {
  choose(){
    const card=(label,num,bg,fg,href,items)=>`<a class="case-card pick" href="${href}">
      <div class="case-body"><p class="eyebrow">Portfolio</p><h3>${label}</h3>
      <ul class="pick-list">${items.map(i=>`<li>${i}</li>`).join("")}</ul><span class="more">See the ${label} work →</span></div>
      <div class="case-art pick-art" style="background:${bg}" aria-hidden="true"><b style="color:${fg}">${num}</b></div></a>`;
    return `<section class="hero"><div class="wrap">
      <p class="eyebrow">ELA educator · Curriculum development · Instructional design</p>
      <h1>Darren D. Echols designs learning for <em>Grades 3–12</em>.</h1>
      <p class="lede">Choose a portfolio to see the work for that grade band.</p>
      <div class="cases picks">
        ${card("Grades 3–5","3–5","var(--teal)","#fff","#/home",["Reading passages, questions and intervention data","30+ classroom apps for ELA, math and science","Novel studies built from one reusable template"])}
        ${card("Grades 6–12","6–12","var(--ink)","var(--gold)","#/case/ela",["A 36-course ELA library across six strands","Video-led studios for fluency, comprehension and English learners","Slide-by-slide course storyboards"])}
      </div>
    </div></section>`;
  },
  home(){
    return `
    <section class="hero"><div class="wrap">
      <p class="eyebrow">ELA educator · Curriculum development · Instructional design</p>
      <h1>I design learning that <em>teachers trust</em> and students enjoy.</h1>
      <p class="lede">I’m Darren D. Echols, a Grade 4 and 5 teacher. I write standards-aligned reading passages and questions, track what students learn, and design courses that carry those foundations into <span class="nowrap">Grades 6–12</span>.</p>
      <div class="hero-ctas"><a class="btn" href="#/work">See the work</a><a class="btn btn-ghost" href="${C}" ${ext}>Browse the ELA courses</a></div>
      <div class="stats">
        <div class="stat"><b>4 and 5</b><span>the grades I teach, write for and track data in</span></div>
        <div class="stat"><b>20+</b><span>learning apps students use daily through Google Classroom</span></div>
        <div class="stat"><b>36</b><span>ELA e-learning courses designed for Grades 6–12</span></div>
        <div class="stat"><b>6</b><span>literacy strands traced from Grade 4 to Grade 12</span></div>
      </div>
    </div></section>
    <section style="padding-top:24px"><div class="wrap">
      <div class="section-head"><div><p class="eyebrow">Selected work</p><h2>Four case studies</h2></div>
      <a href="#/gallery">Browse all apps →</a></div>
      ${caseCards()}
    </div></section>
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
    const i = CASES.indexOf(c), next = CASES[(i+1)%CASES.length];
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
    if(c.id==="reading45" && RESULTS.length){
      pre += `<h2>What the data shows</h2><div class="results">${RESULTS.map(([m,v,n])=>`<div class="decision"><b>${esc(v)}</b><p><strong>${esc(m)}</strong><br>${esc(n)}</p></div>`).join("")}</div>`;
    }
    if(c.samples){
      pre += `<h2>Passages and questions I’ve written</h2><div class="items">${c.samples.map(sampleCard).join("")}</div>`;
    }
    built = pre + built;
    return `
    <section class="cs-hero fade"><div class="wrap">
      <a class="back" href="#/work">← All case studies</a>
      <p class="eyebrow">${esc(c.eyebrow)}</p>
      <h1 style="max-width:900px">${esc(c.title)}</h1>
      <p class="lede" style="margin-top:20px">${esc(c.summary)}</p>
      <dl class="facts">${c.facts.map(([k,v])=>`<div><dt>${k}</dt><dd>${esc(v)}</dd></div>`).join("")}</dl>
      ${c.links?`<div class="hero-ctas" style="margin-top:24px">${c.links.map(([l,u],j)=>`<a class="btn ${j?"btn-ghost":""}" href="${u}" ${ext}>${esc(l)} ↗</a>`).join("")}</div>`:""}
    </div></section>
    <section style="padding-top:8px"><div class="wrap">
      <div class="prose"><h2>The problem</h2><p>${esc(c.problem)}</p>${c.learn?`<h2>${esc(c.learnHead||"What students learn")}</h2><ul>${c.learn.map(x=>`<li>${esc(x)}</li>`).join("")}</ul>`:""}<h2>Design decisions</h2></div>
      <div class="decisions">${c.decisions.map(([h,p])=>`<div class="decision"><b>${esc(h)}</b><p>${esc(p)}</p></div>`).join("")}</div>
      <div class="prose" style="max-width:none">${built}</div>
      <div class="prose" style="margin-top:56px"><a class="btn btn-ghost" href="#/case/${next.id}">Next: ${esc(next.title)} →</a></div>
    </div></section>`;
  },
  gallery(){
    const cats = ["Featured", `All apps (${GALLERY.length})`, ...Object.keys(CAT).filter(c=>GALLERY.some(g=>g.cat===c))];
    return `<section class="cs-hero"><div class="wrap">
      <p class="eyebrow">Gallery</p><h1>Classroom apps</h1>
      <p class="lede">Games, lessons and review activities I designed and used with students. Start with the featured apps, or filter by subject to see them all.</p>
    </div></section>
    <section style="padding-top:0"><div class="wrap">
      <div class="filters" role="group" aria-label="Filter by subject">${cats.map((c,i)=>`<button type="button" data-cat="${esc(c)}" aria-pressed="${i===0}">${esc(c)}</button>`).join("")}</div>
      <div class="gallery" id="gal">${GALLERY.map(g=>{const [bg,fg,glyph]=CAT[g.cat];return `
        <a class="tile" data-cat="${esc(g.cat)}" data-f="${g.featured?1:0}" href="${g.url}" ${ext}${g.featured?"":" hidden"}>
          <div class="tile-art" style="background:${bg};color:${fg}" aria-hidden="true">${glyph}</div>
          <div class="tile-body"><span class="tag" style="font-size:12px;font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:${fg}">${esc(g.cat)}</span><h4>${esc(g.title)}</h4><p>${esc(g.desc)}</p></div>
        </a>`}).join("")}</div>
    </div></section>`;
  },
  writing(){
    return `<section class="cs-hero"><div class="wrap">
      <p class="eyebrow">Writing samples</p><h1>Curriculum writing</h1>
      <p class="lede">Original passages, assessments and differentiated classwork written for Grades 4 and 5.</p>
    </div></section>
    <section style="padding-top:0"><div class="wrap">
      <div class="items">${WRITING.map(sampleCard).join("")}</div>
    </div></section>`;
  },
  about(){
    return `<section class="cs-hero"><div class="wrap two">
      <div><p class="eyebrow">About</p><h1>Teacher first. Designer by practice.</h1></div>
      <div class="prose">
        <p class="lede" style="margin-top:0">I teach a combined 4th/5th grade class at Morehead Montessori Elementary in Durham, North Carolina, where I plan and teach ELA across two grade levels and lead reading intervention groups. Earlier in my career I taught English in Florida and in England, where I prepared students for their GCSE exams.</p>
        <p>I write and edit practice passages and question sets for district CDAs, the MOY benchmark and the EOG, co-plan common assessments in our weekly PLC, and work with our MTSS, ESL and multilingual teachers on student supports. When my classroom needed tools that didn’t exist, I started building them — and found I love designing learning as much as delivering it.</p>
        <p>That work grew into 20+ apps students use daily through Google Classroom, a reusable novel-study system and a set of teacher tools. Using what my Grade 4 and 5 data shows about the skills students carry forward, I also designed a 36-course ELA library for Grades 6–12.</p>
        <p>I build with HTML, CSS and JavaScript, with Claude as a coding partner. I decide what to teach and how, write the content, and test every activity in my own classroom.</p>
      </div>
    </div></section>
    <section style="padding-top:0"><div class="wrap two">
      <div class="panel"><h3 style="margin-bottom:16px">Experience</h3><ul>
        <li><b>Teacher, Grades 4 and 5</b> — Morehead Montessori Elementary, Durham, NC · 2026–present</li>
        <li><b>5th Grade Teacher</b> — Smith Magnet &amp; Baccalaureate Elementary, Wake County, NC · 2025–2026</li>
        <li><b>English &amp; Literature Teacher, Years 6–11</b> — Challney High School for Boys, Luton, England · 2008–2009 · GCSE preparation</li>
        <li><b>Teacher &amp; Reading Coach, Grades 7–12</b> — Jan Mann Alternative High School for Girls, Miami, FL · 2008 · reading credit recovery</li>
        <li><b>9th Grade ELA Teacher</b> — Colonial 9th Grade Center, Orlando, FL · 2007</li></ul></div>
      <div class="panel"><h3 style="margin-bottom:16px">Education &amp; certification</h3><ul>
        <li>MAT, Elementary Education — North Carolina A&amp;T State University</li>
        <li>BA, English &amp; Comparative Literature (Classical Latin and French) — The City College of New York</li>
        <li>AIG Certification Program — Duke University · in progress</li>
        <li>LETRS: Language Essentials for Teachers of Reading and Spelling · in progress</li>
        <li>North Carolina Professional Educator’s License — Elementary Education</li></ul></div>
    </div></section>
    <section style="padding-top:0"><div class="wrap two">
      <div class="panel"><h3 style="margin-bottom:16px">What I bring</h3><ul>
        <li>ELA curriculum development, assessment item writing and interactive item design, aligned to NCDPI and Common Core</li>
        <li>Writing and editing student-facing content: passages, questions and feedback</li>
        <li>E-learning storyboarding for Articulate Storyline</li>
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
    ].join("");
    return `<section class="cs-hero"><div class="wrap">
      <p class="eyebrow">Contact</p><h1>Let’s talk.</h1>
      <p class="lede" style="margin:20px 0 32px">Have a question about any of this work? I’d love to hear from you.</p>
      <div class="hero-ctas">${btns}</div>
      <p class="muted" style="margin-top:20px">linkedin.com/in/darrendechols</p>
    </div></section>`;
  },
};

function render(){
  const parts = (location.hash.replace(/^#\/?/, "") || "").split("/");
  const page = parts[0] || "choose";
  main.innerHTML = `<div class="fade">${page==="case" ? views.case(parts[1]) : (views[page]||views.home)()}</div>`;
  document.querySelectorAll(".nav nav a").forEach(a => {
    const p = a.getAttribute("href").slice(2);
    a.toggleAttribute("aria-current", p === page || (page==="case" && p==="work"));
    if(a.hasAttribute("aria-current")) a.setAttribute("aria-current","page");
  });
  const titles = {choose:"Darren D. Echols — Learning Design",home:"Darren D. Echols — Learning Design",work:"Case studies",gallery:"Gallery",writing:"Writing samples",about:"About",contact:"Contact"};
  document.title = page==="case" ? (CASES.find(c=>c.id===parts[1])||{}).title + " — Darren D. Echols" : (page==="choose"?titles.choose:(titles[page]||"")+" — Darren D. Echols");
  window.scrollTo(0,0);
  if(page==="gallery") wireFilters();
  if(location.hash) main.focus({preventScroll:true});
}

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
