{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],M=$('#game');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const mix=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const NAME={read:'Reading',math:'Math'},HUE=DRAGON.HUE,FOLDS=8,LEN=10,PASS=8,clamp=n=>Math.max(1,Math.min(6,n));
const who=()=>{try{return(window.ClassGate&&(ClassGate.who()||ClassGate.name()))||'guest'}catch(e){return'guest'}};
const fresh=()=>({lv:{read:3,math:3},set:{},dragons:[],gold:0,quiz:{},seen:[],pick:{}});
let S=fresh(),user='',R=null;
const key=()=>'paper-dragon:'+user.toLowerCase();
function load(){user=who();S=fresh();try{const o=JSON.parse(localStorage.getItem(key()));if(o)S={...S,...o}}catch(e){}}
const save=()=>{try{localStorage.setItem(key(),JSON.stringify(S))}catch(e){}};
/* A link from the teacher page can set the subject and paper: ?s=math&l=4 */
const U=new URLSearchParams(location.search),TS=NAME[U.get('s')]?U.get('s'):null,TL=/^[1-6]$/.test(U.get('l')||'')?+U.get('l'):null;
const level=s=>TL||S.pick[s]||S.lv[s];

/* ---------- questions ---------- */
const mark=q=>{S.seen.push(q);if(S.seen.length>240)S.seen=S.seen.slice(-240)};
const rq=(a,p)=>({s:a[0],q:a[1],a:a[2],w:a.slice(3,6),h:a[6],x:a[7],p});
const newest=(list,id)=>mix(list).sort((x,y)=>S.seen.lastIndexOf(id(x))-S.seen.lastIndexOf(id(y)));
function readSkill(l,avoid){const L=newest(READ[l].k,a=>a[1]),a=L.find(x=>!avoid.includes(x[1]))||L[0];return rq(a)}
function readSet(l){const p=newest(READ[l].p,p=>p.q[0][1])[0];return p.q.map(a=>rq(a,p))}
function mathOne(l,avoid,skills){const all=mix(MATH[l].map(m=>m[0])),s=all.find(x=>!skills.includes(x))||all[0];let q,n=0;do q=mathQuestion(l,s);while(avoid.includes(q.q+q.a)&&++n<9);return q}
const deal=q=>({...q,o:mix([q.a,...q.w])});

/* ---------- voice ---------- */
const plain=s=>String(s).replace(/___/g,' blank ').replace(/×/g,' times ').replace(/÷/g,' divided by ').replace(/−/g,' minus ').replace(/ = \?/g,'').replace(/(\d+)\/(\d+)/g,'$1 over $2');
function speak(t){try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(plain(t));u.rate=.92;speechSynthesis.speak(u)}catch(e){}}
const hush=()=>{try{speechSynthesis.cancel()}catch(e){}};
const icon='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12"/></svg>';
const coins=n=>`<span class="gold"><svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true"><circle cx="12" cy="12" r="10" fill="#f5c542" stroke="#a8740c" stroke-width="2"/><path d="M12 6.5l5 5.5-5 5.5-5-5.5z" fill="#fff3c4"/></svg>${n} gold</span>`;

/* ---------- the dragon, in 3D when the computer can ---------- */
const art=(l,f,anim)=>`<div class="d3" data-l="${l}" data-f="${f}">${dragonSVG(l,f,anim)}</div>`;
const lively=o=>{const b=$('.d3');if(b)Dragon3D.show(b,{l:+b.dataset.l,folds:+b.dataset.f,...o})};
const thumb=l=>{const u=Dragon3D.snap(l);return u?`<img src="${u}" alt="">`:dragonSVG(l,FOLDS)};
const spinBtn=()=>Dragon3D.calm()?'':`<button data-spin="1">Stop spinning</button>`;
/* ---------- home ---------- */
const SUBS=TS?[TS]:['read','math'];
function home(){R=null;hush();document.body.classList.remove('playing');
const last=S.dragons[S.dragons.length-1];
M.innerHTML=`<section class="home"><div class="art">${art(last?last.l:4,FOLDS)}</div><div><h1>Paper Dragon</h1><p class="lead">Every right answer makes one fold. Eight folds make a dragon. Your dragon guards the gold you earn.</p>
<div class="subs">${SUBS.map(s=>{const l=level(s),q=S.quiz[s+l],n=S.dragons.filter(d=>d.s===s).length;return`<article><h2>${NAME[s]}</h2><div class="row"><i class="sheet" style="--p:${HUE[l][0]}"></i><b>${HUE[l][1]} paper</b></div>
<button class="pri" data-go="${s}">Fold a ${NAME[s].toLowerCase()} dragon</button><button data-quiz="${s}" ${n?'':'disabled'}>${q&&q.ok?'Take the quiz again':'Take the quiz'}</button><p class="tiny">${!n?'Fold one dragon to open the quiz.':q?`Best on ${HUE[l][1]}: ${q.b} of ${LEN}${q.ok?'. Passed!':`. You need ${PASS} to pass.`}`:`10 questions. You need ${PASS} to pass.`}</p></article>`}).join('')}</div>
<div class="row links">${TL?'':'<button data-v="paper">Choose my paper</button>'}<button data-v="shelf">My dragons (${S.dragons.length})</button><button data-v="fold">Fold a real one</button>${coins(S.gold)}</div></div></section>`;lively({face:true,gold:Math.min(8,S.gold)})}

function paper(){M.innerHTML=`<section class="page"><h1>Choose your paper</h1><p>Leave it on <b>Pick for me</b>, and the paper changes to fit you as you play.</p>${SUBS.map(s=>`<h2>${NAME[s]}</h2><div class="papers"><button data-p="${s},0" aria-pressed="${!S.pick[s]}">Pick for me</button>${Object.keys(HUE).map(l=>`<button data-p="${s},${l}" aria-pressed="${S.pick[s]===+l}"><i class="sheet" style="--p:${HUE[l][0]}"></i>${HUE[l][1]}</button>`).join('')}</div>`).join('')}<div class="row"><button class="pri" data-v="home">Done</button></div></section>`}

function shelf(){const g={};S.dragons.forEach(d=>{const k=d.s+d.l;(g[k]??={...d,n:0}).n++});const L=Object.values(g);
M.innerHTML=`<section class="page"><h1>My dragons</h1><p>${coins(S.gold)}</p>${L.length?`<div class="shelf">${L.map(d=>`<button data-look="${d.l}"><span class="th">${thumb(d.l)}</span><span>${NAME[d.s]}, ${HUE[d.l][1]}${d.n>1?` × ${d.n}`:''}</span></button>`).join('')}</div>`:'<p><b>No dragons yet.</b> Answer eight questions to fold your first one.</p>'}<div class="row"><button class="pri" data-v="home">Back to start</button></div></section>`}

function look(l){M.innerHTML=`<section class="big"><h1>Your ${HUE[l][1]} dragon</h1><p>Drag it to turn it around.</p>${art(l,FOLDS)}<div class="row mid"><button class="pri" data-fly="1">Make it fly</button>${spinBtn()}<button data-v="shelf">My dragons</button></div></section>`;lively({face:true,spin:true,gold:Math.min(8,S.gold)});scrollTo(0,0)}

const REAL=[['Get ready','You need 3 sheets of plain paper, a ruler, a pencil, scissors, clear tape and a black pen.'],['Cut the wings','Hold sheet 1 tall. Mark the left edge 2⅜ inches from the top. Mark the right edge 8⅝ inches from the top. Cut between the marks. You get two wings that match.'],['Cut the body','Cut an 8¼-inch square from sheet 2.'],['Cut the tail, head and belly','From sheet 3, cut a strip 2⅜ inches wide off a long side. Cut the strip on a slant to make two tail pieces. From the rest, cut a 3⅛-inch square for the head and a 5½-inch belly piece that goes from 2¾ inches wide down to 1½.'],['Fold the body','Turn the big square like a diamond. Fold it side to side and open it. Fold both top edges to the middle line to make a kite. Fold the kite in half with the flaps inside.'],['Trim and cut the slot','From the blunt corner, mark 2⅞ inches up the folded edge and 3⅝ inches along the short edge. Cut between the marks. Then mark the folded edge 5 inches from the sharp tip and snip ¾ inch straight in.'],['Bend the neck','This is the tricky one. Fold the tip down one way, then the other, and open it. Open the body a little, push the tip down between the two sides, and pinch it flat.'],['Pleat the wings, belly and tail','Fold each piece in half again and again to make even stripes. Then fold back and forth like a fan. Tape the straight end of each wing shut. Tape the two tail pieces together.'],['Make the head','Fold the small square like the body. Cut the middle line at the back to make two horns, and bend them up.'],['Put it together','Tape the wings together and slide them into the slot. Tape in the belly, slide the head on the neck, and tape on the tail so the dragon stands up. Draw eyes and a nose.']];
function real(){M.innerHTML=`<section class="page"><h1>Fold a real paper dragon</h1><p>Ask a grown-up to help with the cutting. It takes a while, so go slowly and press each fold hard.</p><ol class="real">${REAL.map(r=>`<li><b>${r[0]}</b>${r[1]}</li>`).join('')}</ol><div class="row"><button class="pri" data-v="home">Back to start</button><button data-print="1">Print these steps</button></div></section>`}

/* ---------- fold a dragon ---------- */
function start(s){R={s,l:level(s),mode:'play',folds:0,used:[],skills:[],set:null,streak:0,miss:0,first:0,asked:0,gold:0};next()}
function next(){R.anim=false;let q;
if(R.s==='math'){q=mathOne(R.l,R.used,R.skills);R.skills.push(q.s);if(R.skills.length>=MATH[R.l].length)R.skills=[]}
else if(R.folds>=4&&!R.didSet){R.didSet=true;R.set=readSet(R.l);q=R.set.shift()}
else if(R.set&&R.set.length)q=R.set.shift();
else q=readSkill(R.l,R.used);
R.used.push(R.s==='math'?q.q+q.a:q.q);mark(q.q);R.q=deal(q);R.no=[];R.done=false;R.asked++;draw(true)}
/* "Pick for me": the first four questions find the right paper, then it moves only after a clear run. */
function adapt(ok){if(TL||S.pick[R.s])return'';const was=R.l;if(!S.set[R.s]){R.l=clamp(R.l+(ok?1:-1));if(R.asked>=4)S.set[R.s]=true}
else{R.streak=ok?R.streak+1:0;R.miss=ok?0:R.miss+1;if(R.streak>=4){R.l=clamp(R.l+1);R.streak=0}if(R.miss>=2){R.l=clamp(R.l-1);R.miss=0}}
S.lv[R.s]=R.l;return R.l!==was?`Your paper is now ${HUE[R.l][1]}.`:''}
function draw(focus){const q=R.q,play=R.mode==='play',f=R.folds,right=R.done&&R.ok;
document.body.classList.add('playing');
M.innerHTML=`<section class="play ${q.p?'has-p':''}"><div class="desk">${q.p?`<div class="passage" tabindex="0"><div class="row"><h2>${esc(q.p.t)}</h2><button data-say="p">${icon}Read the story</button></div>${q.p.x.map(x=>`<p>${esc(x)}</p>`).join('')}</div>`:''}${play?`<div class="dragon">${art(R.l,f,R.anim)}</div><p class="step">${f<FOLDS?`Fold ${Math.min(f+1,FOLDS)} of ${FOLDS}: ${DRAGON.STEPS[f]}`:'Your dragon is finished!'}</p>`:q.p?'':`<div class="dragon">${art(R.l,FOLDS)}</div>`}</div>
<div class="ask"><div class="row top"><span>${play?NAME[R.s]:`${NAME[R.s]} quiz, question ${R.i+1} of ${LEN}`}</span>${play?coins(S.gold):''}</div>
${play?`<div class="folds" aria-hidden="true">${Array.from({length:FOLDS},(_,i)=>`<i class="${i<f?'on':''}" style="--p:${HUE[R.l][0]}"></i>`).join('')}</div>`:`<div class="prog"><i style="width:${R.i/LEN*100}%"></i></div>`}
<h1 id="q" tabindex="-1">${esc(q.q)}</h1><button data-say="q">${icon}Read the question</button>${q.v?`<div class="pic">${q.v}</div>`:''}
<div class="opts">${q.o.map((o,i)=>{const c=R.done&&play?(o===q.a?'yes':R.no.includes(o)?'no':''):R.no.includes(o)?'no':!play&&R.sel===o?'sel':'';return`<button data-o="${i}" class="${c}" ${R.done&&play||R.no.includes(o)?'disabled':''} ${!play?`aria-pressed="${R.sel===o}"`:''}><b>${'ABCD'[i]}</b><span>${esc(o)}</span></button>`}).join('')}</div>
<div class="msg" role="status">${R.msg||''}</div>
${play&&R.done?`<button class="pri" data-next="1">${f>=FOLDS?'See my dragon':right?'Next fold':'Try a new one'}</button>`:!play?`<button class="pri" data-qn="1" ${R.sel?'':'disabled'}>${R.i<LEN-1?'Next question':'Finish the quiz'}</button>`:''}</div></section>`;
if(play)lively({anim:R.anim,gold:Math.min(8,R.gold)});else lively({});R.anim=false;
if(focus){scrollTo(0,0);$('#q').focus({preventScroll:true})}}
function answer(i){const q=R.q,o=q.o[i];if(o===undefined||R.no.includes(o))return;hush();
if(R.mode==='quiz'){R.sel=o;draw();$(`[data-o="${i}"]`).focus();return}
if(R.done)return;
if(o===q.a){const first=!R.no.length;R.done=R.ok=true;R.folds++;R.anim=true;if(first){S.gold++;R.gold++;R.first++}const m=adapt(first);
R.msg=`<b>${first?'Right! You earned 1 gold.':'Right! You worked it out.'}</b> ${esc(q.x)}${m?` <b>${m}</b>`:''}`;if(R.folds>=FOLDS){S.dragons.push({s:R.s,l:R.l,d:Date.now()});S.dragons=S.dragons.slice(-200)}save();draw()}
else if(!R.no.length){R.no.push(o);R.msg=`<b>Not that one. Here's a hint.</b> ${esc(q.h)}`;draw()}
else{R.no.push(o);R.done=true;R.ok=false;const m=adapt(false);R.msg=`<b>The answer is ${esc(q.a)}.</b> ${esc(q.x)} Your folds are safe.${m?` <b>${m}</b>`:''}`;save();draw()}
const n=$('[data-next]')||$('.opts button:not([disabled])');if(n)n.focus({preventScroll:true});const g=$('.msg');if(g&&g.getBoundingClientRect().bottom>innerHeight-60)g.scrollIntoView({block:'center'})}
function finish(){const{s,l,first,asked,gold}=R;document.body.classList.remove('playing');M.innerHTML=`<section class="home won"><div class="art">${art(l,FOLDS)}<div class="row mid"><button data-fly="1">Make it fly</button>${spinBtn()}</div></div><div><h1>You folded a ${HUE[l][1]} dragon!</h1><p class="lead">You got ${first} of ${asked} right on the first try and earned ${gold} gold. Drag your dragon to see every side.</p><div class="row"><button class="pri" data-quiz="${s}">Take the ${NAME[s].toLowerCase()} quiz</button><button data-go="${s}">Fold another</button><button data-v="home">Back to start</button></div></div></section>`;lively({face:true,spin:true,gold:Math.min(8,gold)});R=null;$('h1').tabIndex=-1;$('h1').focus();scrollTo(0,0)}

/* ---------- required quiz: 10 questions, 8 to pass, no hints. The score goes to Control Center. ---------- */
function quiz(s){const l=level(s),Q=[];if(s==='math'){const used=[],sk=[];while(Q.length<LEN){const q=mathOne(l,used,sk);used.push(q.q+q.a);sk.push(q.s);if(sk.length%MATH[l].length===0)sk.length=0;Q.push(q)}}
else{const used=[];while(Q.length<LEN-4){const q=readSkill(l,used);used.push(q.q);mark(q.q);Q.push(q)}Q.push(...readSet(l))}
Q.forEach(q=>mark(q.q));R={s,l,mode:'quiz',i:0,Q:Q.map(deal),got:[],no:[],sel:null,msg:''};R.q=R.Q[0];draw(true)}
function quizNext(){if(!R.sel)return;R.got.push(R.sel);R.sel=null;R.i++;if(R.i<LEN){R.q=R.Q[R.i];return draw(true)}
const{s,l,Q,got}=R,n=Q.filter((q,i)=>q.a===got[i]).length,ok=n>=PASS,k=s+l,o=S.quiz[k];S.quiz[k]={b:Math.max(n,o?o.b:0),ok:ok||!!(o&&o.ok),d:Date.now()};save();
try{window.ECGrades&&ECGrades.report({quiz:`Paper Dragon ${NAME[s]} quiz, Level ${l}`,score:n,total:LEN,passed:ok,kind:'app quiz'})}catch(e){}
const miss=Q.map((q,i)=>({q,g:got[i]})).filter(x=>x.q.a!==x.g),sk=[...new Set(miss.map(x=>x.q.s))];document.body.classList.remove('playing');
M.innerHTML=`<section class="page"><h1>${n} of ${LEN} ${ok?'right. You passed!':'right'}</h1><p>${ok?'Your score went to Mr. Echols.':`You need ${PASS} to pass. Fold another dragon to practice, then try again. You'll get new questions.`}</p>${sk.length?`<p><b>Practice next:</b> ${sk.map(esc).join(', ')}</p>`:''}
${miss.length?`<h2>Look at these again</h2>${miss.map(x=>`<div class="miss"><p><b>${esc(x.q.q)}</b></p>${x.q.v?`<div class="pic">${x.q.v}</div>`:''}<p>You chose: ${esc(x.g)}</p><p><b>Answer: ${esc(x.q.a)}.</b> ${esc(x.q.x)}</p></div>`).join('')}`:''}
<div class="row"><button class="pri" data-go="${s}">Fold another dragon</button><button data-quiz="${s}">Take the quiz again</button><button data-v="home">Back to start</button></div></section>`;R=null;$('h1').tabIndex=-1;$('h1').focus();scrollTo(0,0)}

const VIEW={home,paper,shelf,fold:real};
M.onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
if(d.v){hush();VIEW[d.v]();scrollTo(0,0)}else if(d.go)start(d.go);else if(d.quiz)quiz(d.quiz);
else if(d.p){const[s,l]=d.p.split(',');if(+l)S.pick[s]=+l;else delete S.pick[s];save();paper();$(`[data-p="${d.p}"]`).focus()}
else if(d.o)answer(+d.o);else if(d.next){R.msg='';R.folds>=FOLDS?finish():next()}else if(d.qn)quizNext();
else if(d.print)print();else if(d.look)look(+d.look);else if(d.fly)Dragon3D.fly();else if(d.spin){const on=Dragon3D.spinning(!Dragon3D.spinning());b.textContent=on?'Stop spinning':'Spin it'}
else if(d.say){const q=R.q;d.say==='p'?speak(q.p.t+'. '+q.p.x.join(' ')):speak((q.say||q.q)+'. '+q.o.map((o,i)=>'ABCD'[i]+'. '+o).join('. '))}};
M.addEventListener('dragonstill',()=>{const b=$('[data-spin]');if(b)b.textContent='Spin it'});
addEventListener('keydown',e=>{if(!R||e.ctrlKey||e.metaKey||e.altKey||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName))return;const i='abcd'.indexOf(e.key.toLowerCase()),j='1234'.indexOf(e.key),k=i>-1?i:j;if(k>-1)answer(k)});
document.addEventListener('classgate:signin',()=>{load();home()});
addEventListener('pagehide',hush);
load();home();
}
