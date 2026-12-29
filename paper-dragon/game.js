{
const $=s=>document.querySelector(s),M=$('#game');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const NAME={read:'Reading',math:'Math'},STEPS=8,LEN=10,PASS=8,MASTER=3,WS=['el','mid','hi'];
const who=()=>{try{return(window.ClassGate&&(ClassGate.who()||ClassGate.name()))||'guest'}catch(e){return'guest'}};
/* sk counts first-try right answers for each skill. A skill is mastered at three. */
const fresh=()=>({w:'el',lv:{},set:{},pick:{},made:[],sk:{},words:{read:[],math:[]},quiz:{},seen:[],help:{},now:{},open:{}});
let S=fresh(),user='',R=null,X=null,timer=0;
const key=()=>'paper-dragon:'+user.toLowerCase();
function load(){user=who();S=fresh();try{const o=JSON.parse(localStorage.getItem(key()));if(o)S={...S,...o}}catch(e){}if(UW)S.w=UW}
const save=()=>{try{localStorage.setItem(key(),JSON.stringify(S))}catch(e){}};
/* A link can set the school, subject and level: ?w=mid&s=math&l=7 */
const U=new URLSearchParams(location.search),TS=NAME[U.get('s')]?U.get('s'):null,TL=LEVEL[U.get('l')]?+U.get('l'):null,UW=TL?LEVEL[TL].w:WS.includes(U.get('w'))?U.get('w'):null;
/* right answers needed for each step: 15, or ?n=5 / ?n=10 from the teacher page */
const PER=/^(5|10)$/.test(U.get('n')||'')?+U.get('n'):15,PART=.2,LIGHT=5;
const W=()=>WORLD[S.w],id=s=>S.w+s,level=s=>TL||S.pick[id(s)]||S.lv[id(s)]||W().start,clamp=n=>Math.max(W().range[0],Math.min(W().range[1],n));
const slot=s=>id(s)+(TL||'')+(PER===15?'':'n'+PER),levels=()=>Object.keys(LEVEL).map(Number).filter(l=>LEVEL[l].w===S.w),mine=()=>S.made.filter(d=>LEVEL[d.l].w===S.w),mastered=()=>Object.keys(S.sk).filter(k=>S.sk[k]>=MASTER&&LEVEL[k.split('|')[1]].w===S.w);
const skin=()=>{WS.forEach(w=>document.body.classList.toggle('w-'+w,w===S.w));document.title=W().title};
const an=n=>/^[AEIOU]/.test(n)?'an':'a';

/* ---------- questions ---------- */
const mark=q=>{S.seen.push(q);if(S.seen.length>500)S.seen=S.seen.slice(-500)};
const rq=(a,p)=>({s:a[0],q:a[1],a:a[2],w:a.slice(3,6),h:a[6],x:a[7],p});
const newest=(list,id)=>mix(list).sort((x,y)=>S.seen.lastIndexOf(id(x))-S.seen.lastIndexOf(id(y)));
function readSkill(l,avoid,late=[]){const L=newest(READ[l].k,a=>a[1]),N=L.filter(x=>!avoid.includes(x[1])),a=N.find(x=>!late.includes(x[0]))||N[0]||L[0];return rq(a)}
function readSet(l,done=[]){const P=newest(READ[l].p,p=>p.q[0][1]),p=P.find(x=>!done.includes(x.t))||P[0];return p.q.map(a=>rq(a,p))}
const mk=q=>q.q+q.a+(q.v||'').length+(q.v||'').slice(-60);
/* the skill asked least so far goes first; a skill that has run out of new questions is skipped */
function mathOne(l,avoid,skills){const n=x=>skills.filter(y=>y===x).length,all=mix(MATH[l].map(m=>m[0])).sort((a,b)=>n(a)-n(b));let q;for(const s of all)for(let i=0;i<14;i++){q=mathQuestion(l,s);if(!avoid.includes(mk(q)))return q}return q}
const deal=q=>({...q,o:mix([q.a,...q.w])});

/* ---------- definitions: one for every question, plus key words you can tap ---------- */
const meaning=(s,w,l)=>{if(EXTRA[s][w])return EXTRA[s][w];let best;for(const k in WORDS)for(const x of WORDS[k][s])if(x[0]===w&&(!best||Math.abs(k-l)<Math.abs(best[0]-l)))best=[k,x[1]];return best?best[1]:''};
window.keyWords=(s,q,l)=>{if(/what does .* mean\b/i.test(q.q)&&s==='read')return[];const T=[...GLOSSARY[s],...Object.keys(EXTRA[s])].sort((a,b)=>b.length-a.length),got=[];let text=q.q;
for(const w of T){const m=new RegExp(`\\b${w}s?\\b`,'i').exec(text);if(!m)continue;if(new RegExp(`^What (is|are) (an? )?${w}\\?`,'i').test(q.q)||q.o&&q.a===w||/^(legs|base)$/.test(w)&&!/triangle/.test(q.q)||w==='factor'&&q.s==='Factoring'||w==='y-axis'&&l<8)continue;got.push([w,m[0]]);text=text.replace(m[0],'#')}return got.slice(0,3)};
const ask=(s,q,l)=>{let h=esc(q.q);keyWords(s,q,l).forEach(([w,m],i)=>h=h.replace(new RegExp(`(^|[^\\w#])${m}(?![\\w])`),(x,a)=>a+`#${i}#`));keyWords(s,q,l).forEach(([w,m],i)=>h=h.replace(`#${i}#`,`<button class="t" data-t="${esc(w)}">${m}</button>`));return h};
const about=(s,q,l)=>[[q.s,DEFS[s][q.s]],...keyWords(s,q,l).map(([w])=>[w,meaning(s,w,l)])];

/* ---------- voice ---------- */
const UP='⁰¹²³⁴⁵⁶⁷⁸⁹';
const plain=s=>String(s).replace(/___/g,' blank ').replace(/ = \?/g,'').replace(/²/g,' squared').replace(/³/g,' cubed').replace(/[⁰¹⁴-⁹]+/g,m=>' to the power '+[...m].map(c=>UP.indexOf(c)).join('')).replace(/√/g,' the square root of ').replace(/π/g,' pi').replace(/°/g,' degrees').replace(/[×·]/g,' times ').replace(/÷/g,' divided by ').replace(/(^|[(,=] ?)−/g,'$1 negative ').replace(/−/g,' minus ').replace(/(\d+)\/(\d+)/g,'$1 over $2');
function speak(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(plain(t));u.rate=.92;speechSynthesis.speak(u)}catch(e){}}
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
const icon='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>';

/* ---------- the creature, in 3D when the computer can ---------- */
const art=(l,f,anim)=>`<div class="d3" data-l="${l}" data-f="${f}">${ART.svg(l,f,anim)}</div>`;
const lively=o=>{const b=$('.d3');if(b)Scene3D.show(b,{l:+b.dataset.l,folds:+b.dataset.f,...o})};
const thumb=l=>{const u=Scene3D.snap(l);return u?`<img src="${u}" alt="">`:ART.svg(l,STEPS)};
const spinBtn=()=>Scene3D.calm()?'':'<button data-spin="1">Stop spinning</button>';
const sheet=l=>`<i class="sheet" style="--p:${LEVEL[l].c}"></i>`;
function show(html,play){stopToss();document.body.classList.toggle('playing',!!play);skin();M.innerHTML=html}
const land=()=>{const h=$('#game h1');h.tabIndex=-1;h.focus({preventScroll:true});scrollTo(0,0)};

/* ---------- home ---------- */
const SUBS=TS?[TS]:['read','math'];
function home(){R=null;hush();if(!S.help[S.w])return help();const w=W(),D=mine(),last=D[D.length-1],m=mastered().length;
show(`<section class="home"><div class="art">${art(last?last.l:level(SUBS[0]),STEPS)}</div><div class="side">${TL?'':`<label class="school" for="school">School<select id="school">${WS.map(k=>`<option value="${k}" ${k===S.w?'selected':''}>${WORLD[k].school}</option>`).join('')}</select></label>`}<h1>${w.title}</h1><p class="lead">${w.lead.replace('#',PER)}</p>
<div class="subs">${SUBS.map(s=>{const l=level(s),q=S.quiz[s+l],n=D.some(d=>d.s===s)||S.open[id(s)],k=S.now[slot(s)];return`<article><h2>${NAME[s]}</h2><div class="row">${sheet(l)}<b>${LEVEL[l].n} ${w.color}</b></div>
<button class="pri" data-go="${s}">${k?`Keep going: ${w.one.toLowerCase()} ${k.folds+1} of ${STEPS}`:w.go(NAME[s].toLowerCase())}</button><button data-toss="${s}">${NAME[s]} word toss</button><button data-quiz="${s}" ${n?'':'disabled'}>${q&&q.ok?'Take the quiz again':'Take the quiz'}</button><p class="tiny">${!n?`Finish one ${w.one.toLowerCase()} to open the quiz.`:q?`Best on ${LEVEL[l].n}: ${q.b} of ${LEN}${q.ok?'. Passed!':`. You need ${PASS} to pass.`}`:`10 questions. You need ${PASS} to pass.`}</p></article>`}).join('')}</div>
<div class="row links"><button data-v="help">How to play</button>${TL?'':`<button data-v="paper">${w.choose}</button>`}<button data-v="shelf">${w.shelf} (${D.length})</button><button data-v="skills">Skills mastered (${m})</button><button data-v="book">My word book (${S.words.read.length+S.words.math.length})</button>${S.w==='el'?'<button data-v="fold">Fold a real one</button>':''}</div></div></section>`);lively({face:true})}

/* ---------- how to play ---------- */
const mini={
school:()=>`<div class="mi pick"><span>${W().school}</span><i></i></div>`,
ask:()=>'<div class="mi four"><b>A</b><b class="on">B</b><b>C</b><b>D</b></div>',
build:()=>`<div class="mi grow">${[2,5,8].map(f=>ART.svg(W().start,f)).join('')}</div>`,
def:()=>`<div class="mi word"><u>${S.w==='el'?'setting':S.w==='mid'?'theme':'irony'}</u><span>${esc(meaning('read',S.w==='el'?'setting':S.w==='mid'?'theme':'irony',W().start))}</span></div>`,
toss:()=>`<div class="mi grow t3">${ART.svg(W().start,8)}<b>${WORDS[W().start].math[0][0]}</b><b>${WORDS[W().start].read[1][0]}</b></div>`,
quiz:()=>'<div class="mi score">8<small>of 10 to pass</small></div>'};
const HOW=()=>{const w=W(),el=S.w==='el';return[
...(TL?[]:[['school','Pick your school',`Use the School menu at the top. ${el?'You get a dragon.':S.w==='mid'?'You get a phoenix.':'You get a hurricane.'} Each school has its own questions.`]]),
['ask','Answer a question',`Choose Reading or Math. ${el?'The wings flap and a question drops down.':S.w==='mid'?'The wings beat and a question drops down.':'The storm surges and throws out a question.'} Tap an answer, or press A, B, C or D.`],
['build',el?'Make a fold':'Build a stage',`Get ${PER} right answers. Then drag the slider to ${el?'make the fold':'build the stage'} yourself in 3D. Eight ${w.one.toLowerCase()}s finish your ${w.thing}. Miss once and you get a hint. Miss twice and you see the answer. Your work is saved, so you can stop and come back on the same Chromebook.`],
['def','Look up any word','Tap an underlined word to see what it means. Tap “What does this mean?” to learn about the kind of question you have.'],
['toss','Catch flying words',`In word toss, read the meaning, then tap the word that matches. Tap “Hold words still” if they move too fast. Words you catch go in your word book.`],
['quiz','Take the quiz',`Finish one ${w.one.toLowerCase()} to open the quiz. Get 8 of 10 right to pass. Your score goes to Mr. Echols.`]]};
function help(){const first=!S.help[S.w];show(`<section class="page how"><div class="row"><h1>How to play</h1><button data-say="h">${icon}Read this to me</button></div><div class="goal">${art(TL||W().start,STEPS)}<div><h2>This is a finished ${W().thing}</h2><p>You start with ${S.w==='el'?'a flat sheet of paper':S.w==='mid'?'a pile of ash':'warm ocean water'}. It grows a little with every right answer. Watch a short sample game to see how it gets there.</p><button class="pri" data-eg="1">See a finished game</button></div></div><ol>${HOW().map(([p,t,x])=>`<li>${mini[p]()}<div><h2>${t}</h2><p>${x}</p></div></li>`).join('')}</ol><p><b>To master a skill,</b> get it right on the first try three times. Drag your ${W().thing} with a finger or mouse to see every side.</p><div class="row"><button class="pri" data-ready="1">${first?'Start playing':'Back to start'}</button></div></section>`);lively({face:true,spin:true})}

/* ---------- a sample game, played from the first question to the finished creature ---------- */
function example(){const l=TL||W().start,sk=mix(MATH[l].map(m=>m[0])).slice(0,4);R=null;X={l,i:0,ok:false,run:!Scene3D.calm(),Q:[...READ[l].k.slice(0,4).map(a=>deal(rq(a))),...sk.map(s=>deal(mathQuestion(l,s)))]};X.Q.forEach((q,i)=>q.sub=i<4?'read':'math');egDraw(true)}
function egStep(){if(X.i>=STEPS)return;if(!X.ok)X.ok=true;else{X.ok=false;X.i++}egDraw(!X.ok)}
function egDraw(fresh){const w=W(),{l,i,ok,run}=X,end=i>=STEPS,had=document.activeElement&&document.activeElement.dataset?document.activeElement.dataset.eg:'';
if(end){show(`<section class="home won"><div class="art">${art(l,STEPS)}<div class="row mid"><button data-fly="1">${w.fly}</button>${spinBtn()}</div></div><div class="side"><span class="eg">Sample game</span><h1>${w.made(LEVEL[l].n)}</h1><p class="lead">This is what a finished game looks like: eight ${w.one.toLowerCase()}s and one ${w.thing}. The sample showed one question for each ${w.one.toLowerCase()}. In your game, each ${w.one.toLowerCase()} takes ${PER} right answers.</p><div class="row"><button class="pri" data-ready="1">Start playing</button><button data-eg="1">Watch again</button><button data-v="help">How to play</button></div></div></section>`);lively({face:true,spin:true,lights:STEPS});return land()}
const q=X.Q[i],f=i+(ok?1:0);show(`<section class="play"><div class="desk"><div class="dragon">${art(l,f,ok)}</div><p class="step">${ok?`${w.one} ${f} of ${STEPS} is done`:`${w.one} ${f+1} of ${STEPS}: ${w.steps[i]}`}</p></div><div class="ask ${fresh?'drop':''}"><span class="eg">Sample game</span><div class="folds" aria-hidden="true">${Array.from({length:STEPS},(_,k)=>`<i class="${k<f?'on':''}" style="--p:${LEVEL[l].c}"></i>`).join('')}</div><h1 id="q" tabindex="-1">${esc(q.q)}</h1>${q.v?`<div class="pic">${q.v}</div>`:''}<div class="opts eg-o">${q.o.map((o,k)=>`<button disabled class="${ok&&o===q.a?'yes':''}"><b>${'ABCD'[k]}</b><span>${esc(o)}</span></button>`).join('')}</div><div class="msg" role="status">${ok?`<b>Right!</b> ${esc(q.x)}`:'Reading the question...'}</div><div class="row"><button class="pri" data-eg="next">${ok?'Next question':'Show the answer'}</button><button data-eg="run">${run?'Pause':'Play it for me'}</button><button data-eg="end">Skip to the end</button><button data-v="help">How to play</button></div></div></section>`,true);
lively({anim:ok,lights:f});if(fresh){Scene3D.flutter();scrollTo(0,0)}const b=had&&$(`[data-eg="${had}"]`);b?b.focus({preventScroll:true}):$('#q').focus({preventScroll:true});if(run)timer=setTimeout(egStep,ok?2600:3200)}

function paper(){show(`<section class="page"><h1>${W().choose.replace('my','your')}</h1><p>Leave it on <b>Pick for me</b>, and the questions change to fit you as you play.</p>${SUBS.map(s=>`<h2>${NAME[s]}</h2><div class="papers"><button data-p="${s},0" aria-pressed="${!S.pick[id(s)]}">Pick for me</button>${levels().map(l=>`<button data-p="${s},${l}" aria-pressed="${S.pick[id(s)]===l}">${sheet(l)}${LEVEL[l].n}</button>`).join('')}</div>`).join('')}<div class="row"><button class="pri" data-v="home">Done</button></div></section>`)}

function shelf(){const g={};mine().forEach(d=>{const k=d.s+d.l;(g[k]??={...d,n:0}).n++});const L=Object.values(g);
show(`<section class="page"><h1>${W().shelf}</h1>${L.length?`<div class="shelf">${L.map(d=>`<button data-look="${d.l}"><span class="th">${thumb(d.l)}</span><span>${NAME[d.s]}, ${LEVEL[d.l].n}${d.n>1?` × ${d.n}`:''}</span></button>`).join('')}</div>`:`<p><b>Nothing here yet.</b> Finish eight ${W().one.toLowerCase()}s to make your first ${W().thing}.</p>`}<div class="row"><button class="pri" data-v="home">Back to start</button></div></section>`)}

function look(l){show(`<section class="big"><h1>Your ${LEVEL[l].n} ${W().thing}</h1><p>Drag it to turn it around.</p>${art(l,STEPS)}<div class="row mid"><button class="pri" data-fly="1">${W().fly}</button>${spinBtn()}<button data-v="shelf">${W().shelf}</button></div></section>`);lively({face:true,spin:true});scrollTo(0,0)}

/* skill keys look like "read|7|Theme" */
function skills(){const K=Object.keys(S.sk).filter(k=>LEVEL[k.split('|')[1]].w===S.w).map(k=>[...k.split('|'),S.sk[k]]);
show(`<section class="page"><h1>Skills mastered: ${mastered().length}</h1><p>A skill is mastered when you get it right on the first try ${MASTER} times.</p>${SUBS.map(s=>{const L=K.filter(k=>k[0]===s).sort((a,b)=>b[3]-a[3]);return`<h2>${NAME[s]}</h2>${L.length?`<ul class="sk">${L.map(k=>`<li><b>${esc(k[2])}</b><span>${k[3]>=MASTER?'Mastered':`${k[3]} of ${MASTER}`}</span><p>${esc(DEFS[s][k[2]])}</p></li>`).join('')}</ul>`:'<p>Answer some questions to see your skills here.</p>'}`}).join('')}<div class="row"><button class="pri" data-v="home">Back to start</button></div></section>`)}

function book(){show(`<section class="page"><h1>My word book</h1><p>These are the words you caught. Tap one to hear it.</p>${SUBS.map(s=>`<h2>${NAME[s]}</h2>${S.words[s].length?`<div class="book">${S.words[s].map(([w,l])=>`<button data-hear="${esc(w)}. ${esc(meaning(s,w,l))}"><b>${esc(w)}</b><span>${esc(meaning(s,w,l))}</span></button>`).join('')}</div>`:`<p>Play the ${NAME[s].toLowerCase()} word toss to add words.</p>`}`).join('')}<div class="row"><button class="pri" data-v="home">Back to start</button></div></section>`)}

const REAL=[['Get ready','You need 3 sheets of plain paper, a ruler, a pencil, scissors, clear tape and a black pen.'],['Cut the wings','Hold sheet 1 tall. Mark the left edge 2⅜ inches from the top. Mark the right edge 8⅝ inches from the top. Cut between the marks. You get two wings that match.'],['Cut the body','Cut an 8¼-inch square from sheet 2.'],['Cut the tail, head and belly','From sheet 3, cut a strip 2⅜ inches wide off a long side. Cut the strip on a slant to make two tail pieces. From the rest, cut a 3⅛-inch square for the head and a 5½-inch belly piece that goes from 2¾ inches wide down to 1½.'],['Fold the body','Turn the big square like a diamond. Fold it side to side and open it. Fold both top edges to the middle line to make a kite. Fold the kite in half with the flaps inside.'],['Trim and cut the slot','From the blunt corner, mark 2⅞ inches up the folded edge and 3⅝ inches along the short edge. Cut between the marks. Then mark the folded edge 5 inches from the sharp tip and snip ¾ inch straight in.'],['Bend the neck','This is the tricky one. Fold the tip down one way, then the other, and open it. Open the body a little, push the tip down between the two sides, and pinch it flat.'],['Pleat the wings, belly and tail','Fold each piece in half again and again to make even stripes. Then fold back and forth like a fan. Tape the straight end of each wing shut. Tape the two tail pieces together.'],['Make the head','Fold the small square like the body. Cut the middle line at the back to make two horns, and bend them up.'],['Put it together','Tape the wings together and slide them into the slot. Tape in the belly, slide the head on the neck, and tape on the tail so the dragon stands up. Draw eyes and a nose.']];
function real(){show(`<section class="page"><h1>Fold a real paper dragon</h1><p>Ask a grown-up to help with the cutting. It takes a while, so go slowly and press each fold hard.</p><ol class="real">${REAL.map(r=>`<li><b>${r[0]}</b>${r[1]}</li>`).join('')}</ol><div class="row"><button class="pri" data-v="home">Back to start</button><button data-print="1">Print these steps</button></div></section>`)}

/* ---------- build a creature ---------- */
function start(s){const k=S.now[slot(s)];R=k?{...k,l:level(s)}:{s,l:level(s),folds:0,got:0,used:[],skills:[],sets:[],setAt:-1,streak:0,miss:0,first:0,asked:0,won:[]};R.mode='play';R.set=null;R.msg='';next()}
/* keep a student's place, so 120 questions can take more than one day */
const keep=()=>{const{s,l,folds,got,used,skills,sets,setAt,streak,miss,first,asked,won}=R;S.now[slot(s)]={s,l,folds,got,used,skills,sets,setAt,streak,miss,first,asked,won};save()};
/* the steps that end with a story to read */
const storyStep=()=>(READ[R.l].p.length>2?[2,4,6]:[3,6]).includes(R.folds);
function next(){R.anim=false;let q;
if(R.s==='math'){q=mathOne(R.l,R.used,R.skills);R.skills.push(q.s)}
else if(R.set&&R.set.length)q=R.set.shift();
else if(storyStep()&&R.setAt!==R.folds&&R.got>=PER-4){R.setAt=R.folds;R.set=readSet(R.l,R.sets);q=R.set.shift();R.sets.push(q.p.t)}
else{q=readSkill(R.l,R.used,R.skills.slice(-3));R.skills.push(q.s)}
R.used.push(R.s==='math'?mk(q):q.q);if(R.s==='read')mark(q.q);R.q=deal(q);R.was=0;R.up=R.hand=false;R.ql=R.l;R.no=[];R.done=false;R.def=null;R.asked++;draw(true)}
/* "Pick for me": the first four questions find the right level, then it moves only after a clear run. */
function adapt(ok){const k=id(R.s);if(TL||S.pick[k])return'';const was=R.l;if(!S.set[k]){R.l=clamp(R.l+(ok?1:-1));if(R.asked>=4)S.set[k]=true}
else{R.streak=ok?R.streak+1:0;R.miss=ok?0:R.miss+1;if(R.streak>=4){R.l=clamp(R.l+1);R.streak=0}if(R.miss>=2){R.l=clamp(R.l-1);R.miss=0}}
S.lv[k]=R.l;return R.l!==was?`Your ${W().color} is now ${LEVEL[R.l].n}.`:''}
const defBox=()=>{if(!R.def)return'';const L=about(R.s,R.q,R.ql),X=R.def==='*'?L:L.filter(x=>x[0]===R.def);return`<div class="def">${X.map(x=>`<p><b>${esc(x[0])}:</b> ${esc(x[1])}</p>`).join('')}<button data-say="d">${icon}Read it to me</button></div>`};
function draw(fresh){const q=R.q,play=R.mode==='play',f=R.folds,w=W();
show(`<section class="play ${q.p?'has-p':''} ${R.up?'making':''}"><div class="desk">${q.p?`<div class="passage" tabindex="0"><div class="row"><h2>${esc(q.p.t)}</h2><button data-say="p">${icon}Read this to me</button></div>${q.p.x.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`:''}${play?`<div class="dragon">${art(R.l,R.hand?f-1:f,R.anim)}</div>${R.hand?`<div class="hand"><label for="hand">${w.hand}: ${w.steps[f-1]}</label><input type="range" id="hand" min="0" max="100" value="0"><button data-auto="1">${w.auto}</button></div>`:''}<p class="step">${R.hand?'':R.up?`${w.one} ${f} is done!`:f<STEPS?`${w.one} ${f+1} of ${STEPS}: ${w.steps[f]}`:w.done}</p>${R.up&&!R.hand?`<div class="made"><button class="pri" data-next="1">${f>=STEPS?w.see:w.next}</button></div>`:''}`:q.p?'':`<div class="dragon">${art(R.l,STEPS)}</div>`}</div>
<div class="ask ${fresh?'drop':''}"><div class="row top"><span>${play?NAME[R.s]:`${NAME[R.s]} quiz, question ${R.i+1} of ${LEN}`}</span>${play?`<span>Skills mastered: ${mastered().length}</span>`:''}</div>
${play?`<div class="folds" aria-hidden="true">${Array.from({length:STEPS},(_,i)=>`<i class="${i<f?'on':''}" style="--p:${LEVEL[R.l].c};${i===f&&R.got?`background:linear-gradient(90deg,${S.w==='hi'?'var(--pri)':LEVEL[R.l].c} ${R.got/PER*100}%,var(--key) 0)`:''}"></i>`).join('')}</div><p class="count">${R.hand?`${PER} right! ${w.one} ${f} is ready to make.`:f>=STEPS?w.done:R.up?`${w.one} ${f} is done!`:`${w.one} ${f+1}: ${R.got} of ${PER} right`}</p>`:`<div class="prog"><i style="width:${R.i/LEN*100}%"></i></div>`}
<h1 id="q" tabindex="-1">${play?ask(R.s,q,R.ql):esc(q.q)}</h1><div class="row tools"><button data-say="q">${icon}Read the question</button>${play?`<button data-t="*" aria-expanded="${!!R.def}">${R.def?'Hide the meaning':'What does this mean?'}</button><button data-v="home">Save and stop</button>`:''}</div>${play?defBox():''}${q.v?`<div class="pic">${q.v}</div>`:''}
<div class="opts">${q.o.map((o,i)=>{const c=R.done&&play?(o===q.a?'yes':R.no.includes(o)?'no':''):R.no.includes(o)?'no':!play&&R.sel===o?'sel':'';return`<button data-o="${i}" class="${c}" ${R.done&&play||R.no.includes(o)?'disabled':''} ${!play?`aria-pressed="${R.sel===o}"`:''}><b>${'ABCD'[i]}</b><span>${esc(o)}</span></button>`}).join('')}</div>
<div class="msg" role="status">${R.msg||''}</div>
${play&&R.done&&!R.up?`<button class="pri" data-next="1">${R.ok?'Next question':'Try a new one'}</button>`:!play?`<button class="pri" data-qn="1" ${R.sel?'':'disabled'}>${R.i<LEN-1?'Next question':'Finish the quiz'}</button>`:''}</div></section>`,true);
lively(play?{anim:R.anim,front:R.hand,part:R.hand?PART:f<STEPS&&!R.up?R.got/PER*PART:0,was:R.was,lights:Math.floor(R.first/LIGHT)}:{});R.anim=false;
if(fresh){Scene3D.flutter();scrollTo(0,0);$('#q').focus({preventScroll:true})}}
function answer(i){const q=R.q,o=q.o[i];if(o===undefined||R.no.includes(o))return;hush();
if(R.mode==='quiz'){R.sel=o;draw();$(`[data-o="${i}"]`).focus();return}
if(R.done)return;
if(o===q.a){const first=!R.no.length;R.done=R.ok=true;R.was=R.got/PER*PART;R.anim=true;if(++R.got>=PER){R.got=0;R.folds++;R.up=R.hand=true;R.set=null;S.open[id(R.s)]=1}let got='';if(first){R.first++;const k=[R.s,R.ql,q.s].join('|');S.sk[k]=(S.sk[k]||0)+1;if(S.sk[k]===MASTER){R.won.push(q.s);got=` <b>You mastered a skill: ${esc(q.s)}!</b>`}}const m=adapt(first);
R.msg=`<b>${first?'Right!':'Right! You worked it out.'}</b> ${esc(q.x)}${got}${m?` <b>${m}</b>`:''}`;if(R.folds>=STEPS){S.made.push({s:R.s,l:R.l,d:Date.now()});S.made=S.made.slice(-200);delete S.now[slot(R.s)];save()}else keep();draw()}
else if(!R.no.length){R.no.push(o);R.msg=`<b>Not that one. Here's a hint.</b> ${esc(q.h)}`;draw()}
else{R.no.push(o);R.done=true;R.ok=false;const m=adapt(false);R.msg=`<b>The answer is ${esc(q.a)}.</b> ${esc(q.x)} <b>${esc(q.s)}:</b> ${esc(DEFS[R.s][q.s])} ${W().safe}${m?` <b>${m}</b>`:''}`;keep();draw()}
if(R.hand){$('#hand').focus({preventScroll:true});$('.desk').scrollIntoView({block:'start'});scrollBy(0,-60);return}
const n=$('[data-next]')||$('.opts button:not([disabled])');if(n)n.focus({preventScroll:true});const g=$('.msg');if(g&&g.getBoundingClientRect().bottom>innerHeight-60)g.scrollIntoView({block:'center'})}
/* the student makes the fold by sliding; letting go early springs nothing back, so they can take their time */
function handMove(v){if(!R||!R.hand)return;Scene3D.build(PART+(1-PART)*v/100);if(v>=99){R.hand=false;R.anim=false;draw();Scene3D.flutter();const n=$('[data-next]');n.focus({preventScroll:true});if(n.getBoundingClientRect().bottom>innerHeight)n.scrollIntoView({block:'center'})}}
function handAuto(){const x=$('#hand');if(!x)return;if(Scene3D.calm())return handMove(100);const t=performance.now(),go=n=>{if(!R||!R.hand||!x.isConnected)return;const v=Math.min(100,(n-t)/12);x.value=v;handMove(v);if(v<100)requestAnimationFrame(go)};requestAnimationFrame(go)}
function finish(){const{s,l,first,asked,won}=R,w=W();show(`<section class="home won"><div class="art">${art(l,STEPS)}<div class="row mid"><button data-fly="1">${w.fly}</button>${spinBtn()}</div></div><div class="side"><h1>${w.made(LEVEL[l].n)}</h1><p class="lead">You got ${first} of ${asked} right on the first try. ${first>=LIGHT?`Each light stands for ${LIGHT} of those. `:''}Drag it to see every side.</p>${won.length?`<p class="lead"><b>You mastered:</b> ${won.map(esc).join(', ')}</p>`:''}<div class="row"><button class="pri" data-quiz="${s}">Take the ${NAME[s].toLowerCase()} quiz</button><button data-toss="${s}">Play word toss</button><button data-go="${s}">Make another</button><button data-v="home">Back to start</button></div></div></section>`);lively({face:true,spin:true,lights:Math.floor(first/LIGHT)});R=null;land()}

/* ---------- word toss: the creature throws words, and you catch the one that fits the meaning ---------- */
let T=null,loop=0;
function stopToss(){cancelAnimationFrame(loop);loop=0;clearTimeout(timer)}
function toss(s){const l=level(s);R=null;T={s,l,i:0,list:mix(WORDS[l][s]),first:0,hold:Scene3D.calm()};throwWords()}
function throwWords(){const L=T.list,[w]=L[T.i];T.w=w;T.no=[];T.done=false;T.o=mix([w,...mix(L.filter(x=>x[0]!==w)).slice(0,3).map(x=>x[0])]);T.msg='';drawToss(true)}
function drawToss(fresh){const w=W(),[word,mean]=T.list[T.i];
show(`<section class="tosser"><div class="catch ${fresh?'drop':''}"><div class="row top"><span>${NAME[T.s]} word toss, ${T.i+1} of ${T.list.length}</span><span>First-try catches: ${T.first}</span></div><h1 id="q" tabindex="-1">Catch the word that means: <em>${esc(mean)}</em></h1><div class="row"><button data-say="t">${icon}Read it to me</button><button data-hold="1" aria-pressed="${T.hold}">Hold words still</button><button data-v="home">Stop playing</button></div><div class="msg" role="status">${T.msg||w.toss}</div>${T.done?`<button class="pri" data-tn="1">${T.i<T.list.length-1?'Next word':'See my words'}</button>`:''}</div><div class="sky">${art(T.l,STEPS)}${T.o.map((o,i)=>`<button class="fly ${T.done&&o===word?'yes':''}" data-c="${i}" ${T.done||T.no.includes(o)?'disabled':''}>${esc(o)}</button>`).join('')}</div></section>`,true);
lively({face:fresh&&!T.i,lights:T.first});if(fresh){T.t0=performance.now();T.turn=0;Scene3D.flutter();scrollTo(0,0);$('#q').focus({preventScroll:true})}T.last=performance.now();T.el=[...document.querySelectorAll('.fly')];place(performance.now())}
function place(now){const sky=$('.sky');if(!sky||!T)return;const wide=sky.clientWidth,high=sky.clientHeight,narrow=wide<620,hi=LEVEL[T.l].w==='hi',still=T.hold||T.done,over=T.el.some(b=>b.matches(':hover,:focus'));
if(!still&&!over)T.turn+=Math.min(60,now-T.last)*.001;T.last=now;const out=Scene3D.calm()?1:Math.min(1,(now-T.t0)/900),e=1-Math.pow(1-out,3);
T.el.forEach((b,i)=>{let x,y,z;const a=Math.PI/4+i*Math.PI/2+(hi?T.turn*.34:Math.sin(T.turn*.7+i)*.13);
if(narrow){x=Math.sin(T.turn*(hi?.8:.6)+i*1.9)*Math.max(0,wide/2-b.offsetWidth/2-6);y=(i-1.5)*high*.235;z=Math.cos(T.turn*.8+i*1.9)*.05}
else{x=Math.cos(a)*wide*.36;y=-Math.sin(a)*high*.37+(hi?0:Math.sin(T.turn*1.7+i*2)*8);z=-Math.sin(a)*.09}
const up=Math.sin(out*Math.PI)*-high*.12;b.style.transform=`translate(-50%,-50%) translate(${(x*e).toFixed(1)}px,${(y*e+up).toFixed(1)}px) perspective(500px) rotateY(${((1-e)*300).toFixed(0)}deg) scale(${(.2+.8*e+z).toFixed(3)})`;b.style.zIndex=2+Math.round((z+1)*10)});
if(out<1||!still)loop=requestAnimationFrame(place);else loop=0}
function grab(i){const o=T.o[i],[word,mean]=T.list[T.i];if(T.done||o===undefined||T.no.includes(o))return;hush();
if(o===word){T.done=true;if(!T.no.length)T.first++;if(!S.words[T.s].some(x=>x[0]===word))S.words[T.s].push([word,T.l]);save();T.msg=`<b>You caught it!</b> ${esc(word)} means ${esc(mean)}.`;drawToss();Scene3D.flutter()}
else{T.no.push(o);T.msg=`<b>Not that one.</b> ${esc(o)} means ${esc(meaning(T.s,o,T.l))}. Try again.`;drawToss()}
const n=$('[data-tn]');if(n)n.focus({preventScroll:true});else $('#q').focus({preventScroll:true})}
function tossEnd(){const{s,l,list,first}=T;T=null;show(`<section class="page"><h1>You caught all ${list.length} words!</h1><p>You got ${first} on the first try. They're in your word book now.</p><div class="book">${list.map(([w,m])=>`<button data-hear="${esc(w)}. ${esc(m)}"><b>${esc(w)}</b><span>${esc(m)}</span></button>`).join('')}</div><div class="row"><button class="pri" data-go="${s}">${W().go(NAME[s].toLowerCase())}</button><button data-toss="${s}">Play again</button><button data-v="home">Back to start</button></div></section>`);land()}

/* ---------- required quiz: 10 questions, 8 to pass, no hints or definitions. The score goes to Control Center. ---------- */
function quiz(s){const l=level(s),Q=[];if(s==='math'){const used=[],sk=[];while(Q.length<LEN){const q=mathOne(l,used,sk);used.push(mk(q));sk.push(q.s);Q.push(q)}}
else{const used=[];while(Q.length<LEN-4){const q=readSkill(l,used,Q.map(x=>x.s));used.push(q.q);mark(q.q);Q.push(q)}Q.push(...readSet(l))}
if(s==='read')Q.forEach(q=>mark(q.q));R={s,l,ql:l,mode:'quiz',i:0,Q:Q.map(deal),got:[],no:[],sel:null,msg:''};R.q=R.Q[0];draw(true)}
function quizNext(){if(!R.sel)return;R.got.push(R.sel);R.sel=null;R.i++;if(R.i<LEN){R.q=R.Q[R.i];return draw(true)}
const{s,l,Q,got}=R,n=Q.filter((q,i)=>q.a===got[i]).length,ok=n>=PASS,k=s+l,o=S.quiz[k];S.quiz[k]={b:Math.max(n,o?o.b:0),ok:ok||!!(o&&o.ok),d:Date.now()};save();
try{window.ECGrades&&ECGrades.report({quiz:`Paper Dragon ${NAME[s]} quiz, Level ${l}`,score:n,total:LEN,passed:ok,kind:'app quiz'})}catch(e){}
const miss=Q.map((q,i)=>({q,g:got[i]})).filter(x=>x.q.a!==x.g),sk=[...new Set(miss.map(x=>x.q.s))];
show(`<section class="page"><h1>${n} of ${LEN} ${ok?'right. You passed!':'right'}</h1><p>${ok?'Your score went to Mr. Echols.':`You need ${PASS} to pass. Keep practicing, then try again. You'll get new questions.`}</p>${sk.length?`<h2>Practice next</h2><ul class="sk">${sk.map(x=>`<li><b>${esc(x)}</b><p>${esc(DEFS[s][x])}</p></li>`).join('')}</ul>`:''}
${miss.length?`<h2>Look at these again</h2>${miss.map(x=>`<div class="miss"><p><b>${esc(x.q.q)}</b></p>${x.q.v?`<div class="pic">${x.q.v}</div>`:''}<p>You chose: ${esc(x.g)}</p><p><b>Answer: ${esc(x.q.a)}.</b> ${esc(x.q.x)}</p></div>`).join('')}`:''}
<div class="row"><button class="pri" data-go="${s}">Keep building</button><button data-quiz="${s}">Take the quiz again</button><button data-v="home">Back to start</button></div></section>`);R=null;land()}

const VIEW={home,paper,shelf,fold:real,help,skills,book};
M.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.v){hush();T=null;VIEW[d.v]();scrollTo(0,0)}else if(d.ready){hush();S.help[S.w]=1;save();home();scrollTo(0,0)}
else if(d.eg){if(d.eg==='1')example();else if(d.eg==='next'){X.run=false;egStep()}else if(d.eg==='end'){X.i=STEPS;egDraw()}else{X.run=!X.run;egDraw()}}
else if(d.go)start(d.go);else if(d.quiz)quiz(d.quiz);else if(d.toss)toss(d.toss);
else if(d.p){const[s,l]=d.p.split(',');if(+l)S.pick[id(s)]=+l;else delete S.pick[id(s)];save();paper();$(`[data-p="${d.p}"]`).focus()}
else if(d.t){const on=R.def===d.t;R.def=on?null:d.t;draw();const x=$(`[data-t="${d.t}"]`);x&&x.focus({preventScroll:true})}
else if(d.auto)handAuto();else if(d.o)answer(+d.o);else if(d.next){R.msg='';R.folds>=STEPS?finish():next()}else if(d.qn)quizNext();
else if(d.c)grab(+d.c);else if(d.tn){hush();++T.i<T.list.length?throwWords():tossEnd()}
else if(d.hold){T.hold=!T.hold;b.setAttribute('aria-pressed',T.hold);T.last=performance.now();if(!T.hold&&!loop)place(performance.now())}
else if(d.hear)speak(d.hear);else if(d.print)print();else if(d.look)look(+d.look);else if(d.fly)Scene3D.fly();else if(d.spin){const on=Scene3D.spinning(!Scene3D.spinning());b.textContent=on?'Stop spinning':'Spin it'}
else if(d.say==='h')speak('How to play. '+HOW().map(x=>x[1]+'. '+x[2]).join(' '));
else if(d.say==='t')speak('Catch the word that means: '+T.list[T.i][1]+'. '+T.o.join('. '));
else if(d.say==='d')speak(about(R.s,R.q,R.ql).filter(x=>R.def==='*'||x[0]===R.def).map(x=>x.join('. ')).join('. '));
else if(d.say){const q=R.q;d.say==='p'?speak(q.p.t+'. '+q.p.x.join(' ')):speak((q.say||q.q)+'. '+q.o.map((o,i)=>'ABCD'[i]+'. '+o).join('. '))}};
M.addEventListener('change',e=>{if(e.target.id!=='school')return;S.w=e.target.value;save();home();const x=$('#school');x&&x.focus()});
M.addEventListener('input',e=>{if(e.target.id==='hand')handMove(+e.target.value)});
M.addEventListener('scenestill',()=>{const b=$('[data-spin]');if(b)b.textContent='Spin it'});
addEventListener('resize',()=>{if(T&&!loop&&$('.sky'))place(performance.now())});
addEventListener('keydown',e=>{if(!R&&!T||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const i='abcd'.indexOf(e.key.toLowerCase()),j='1234'.indexOf(e.key),k=i>-1?i:j;if(k>-1&&R)answer(k)});
document.addEventListener('classgate:signin',()=>{load();home()});
addEventListener('pagehide',hush);document.addEventListener('visibilitychange',()=>{if(document.hidden){hush();if(X&&X.run&&$('[data-eg=run]')){X.run=false;egDraw()}}});
load();home();
}
