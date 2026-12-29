/* Shared course player: videos with captions, activities, quizzes (80% to pass, new questions on a retake), certificate.
   The words live in course.js and questions.js. */
{
const PREVIEW=new URLSearchParams(location.search).has('preview');
if(PREVIEW){document.querySelector('header').insertAdjacentHTML('beforebegin','<div class="pv"><div class="wrap"><span>Portfolio preview: every lesson is open. Learners must pass each quiz to move on.</span><a href="/#/adult">Back to the portfolio</a></div></div>')}
const $=i=>document.getElementById(i),esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const LS=COURSE.lessons,K=LS.map(l=>l.k),by=Object.fromEntries(LS.map(l=>[l.k,l])),NEED=4,COUNT=5;
const views=[...LS.map(l=>l.view),'certificate',...COURSE.tabs];
const fresh=()=>({a:{},fin:{},z:{},x:{},name:'',date:''});
let S=fresh();
const val=k=>S.a[k]||(S.a[k]=by[k].act.type==='order'?[]:by[k].act.type==='scene'?{i:0,pick:[]}:{});
const passed=k=>!!S.z[k]?.pass,locked=v=>{if(PREVIEW)return -1;const i=views.indexOf(v);if(i<1||i>K.length)return -1;return K.findIndex((k,j)=>j<i&&!passed(k))};
const save=()=>{try{localStorage.setItem(COURSE.key,JSON.stringify(S))}catch(e){}nav()};
function nav(){document.querySelectorAll('nav a').forEach(a=>{const v=a.hash.slice(1),i=views.indexOf(v);a.classList.toggle('done',i<K.length?passed(K[i]):i===K.length&&K.every(passed));a.classList.toggle('lock',locked(v)>=0)})}
function route(focus){const h=location.hash.slice(1),v=views.includes(h)?h:views[0],l=locked(v),on=l>=0?'locked':v;
document.querySelectorAll('video').forEach(x=>x.pause());
[...views,'locked'].forEach(x=>$('v-'+x).hidden=x!==on);
if(l>=0){$('lkTxt').textContent=`Pass the ${LS[l].name} quiz with 80% or better to open the next part.`;$('lkGo').textContent=`Go to ${LS[l].name}`;$('lkGo').href='#'+views[l]}
if(on==='certificate')cert();
document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+v){a.setAttribute('aria-current','page');const n=a.parentNode;n.scrollLeft=a.offsetLeft-n.offsetLeft-40}else a.removeAttribute('aria-current')});
if(focus){scrollTo(0,0);$('v-'+on).querySelector('h1').focus({preventScroll:true})}}
const cert=()=>{$('name').value=S.name;$('nm').textContent=S.name||'Your name';$('dt').textContent=S.date||''};
const show=e=>{e.focus({preventScroll:true});e.scrollIntoView({block:'start'})};
const review=items=>'<ul class="list">'+items.map(([a,ok,why])=>`<li><b class="${ok?'ok':'no'}">${ok?'Right':'Not quite'}: ${a}</b>${why}</li>`).join('')+'</ul>';
const next=k=>{const i=K.indexOf(k);return `<a class="go lk" href="#${views[i+1]}">${i<K.length-1?'Go to the next lesson':'Get your certificate'}</a>`};
const toQuiz=k=>`<button class="go" data-start="${k}">${S.z[k]?.done?'Go to the quiz results':'Take the quiz'}</button>`;
const after=(k,h)=>`${h}<div class="row">${toQuiz(k)}<button class="alt" data-again="${k}">Try again</button></div>`;

const ACT={
match(k,A,v){$('act-'+k).innerHTML=A.items.map((p,i)=>`<div class="ask" role="group" aria-label="${esc(p[0])}"><p>${p[0]}</p><div class="pick">${A.who.map((n,j)=>`<button type="button" data-q="${i}" data-j="${j}" aria-pressed="${v[i]===j}">${n}</button>`).join('')}</div></div>`).join('')+`<div class="row"><button class="go" data-check="${k}">Check my choices</button></div><p class="no" id="er-${k}" role="alert"></p>`;
const n=A.items.filter((p,i)=>v[i]===p[1]).length;
$('fb-'+k).innerHTML=S.fin[k]?after(k,`<h3>${n===A.items.length?A.perfect:`You matched ${n} of ${A.items.length}.`}</h3>${A.note?`<p>${A.note}</p>`:''}`+review(A.items.map((p,i)=>[p[0],v[i]===p[1],`<strong>${A.who[p[1]]}.</strong> ${p[2]}`]))):''},
order(k,A,v){$('act-'+k).innerHTML='<div class="tk">'+A.items.map((p,i)=>{const n=v.indexOf(i);return `<button type="button" data-i="${i}" aria-pressed="${n>=0}" aria-label="${esc(p[0]+' '+p[1]+(n>=0?', number '+(n+1):', not numbered'))}"><i>${n>=0?n+1:''}</i><span>${p[0]}<small>${p[1]}</small></span></button>`}).join('')+`</div><div class="row"><button class="go" data-check="${k}">Check my order</button></div><p class="no" id="er-${k}" role="alert"></p>`;
const good=i=>v.indexOf(i)+1===A.items[i][2],n=A.items.filter((_,i)=>good(i)).length;
$('fb-'+k).innerHTML=S.fin[k]?after(k,`<h3>${n===A.items.length?A.perfect:`${n} of ${A.items.length} are in the right place.`}</h3><p>${A.note}</p>`+review(A.items.map((p,i)=>[p,i]).sort((a,b)=>a[0][2]-b[0][2]).map(([p,i])=>[p[2]+'. '+p[0],good(i),p[3]+(good(i)?'':` You put it at number ${v.indexOf(i)+1}.`)]))):''},
scene(k,A,v){const c=A.items[v.i],p=v.pick[v.i],has=p!=null,L=A.items.length,mo=A.items.slice(0,v.i+1).filter((x,i)=>v.pick[i]!=null&&x.o[v.pick[i]][1]).length;
$('bar-'+k).textContent=`${A.bar} ${v.i+1} of ${L}`;
$('act-'+k).innerHTML=(A.mood?`<div class="mood">${A.items.map((_,i)=>`<span class="${i<mo?'on':''}"></span>`).join('')}<b>${A.mood[mo]}</b></div>`:'')+`<h3>${c.t}</h3><p>${c.s}</p><div class="opts">${c.o.map((o,i)=>`<button type="button" data-o="${i}" ${has?'disabled':''} class="${has&&p===i?(o[1]?'right':'wrong'):''}">${o[0]}</button>`).join('')}</div>`+(has?`<div class="res" id="res-${k}" tabindex="-1"><h3 class="${c.o[p][1]?'ok':'no'}">${c.o[p][1]?A.yes:A.no}</h3><p>${c.o[p][2]}</p><p><b>${c.o[p][3]}</b></p></div>`:'')+
`<div class="row">${v.i?'<button class="alt" data-s="-1">Previous</button>':''}${has&&!c.o[p][1]?'<button class="alt" data-s="0">Try another choice</button>':''}${has?(v.i<L-1?'<button class="go" data-s="1">Keep going</button>':toQuiz(k)):''}</div>`}};
const rAct=k=>ACT[by[k].act.type](k,by[k].act,val(k));

const mix=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
/* New questions each try: use ones not seen yet; when they run out, avoid only the last five. */
function draw(k){const z=S.z[k]||(S.z[k]={seen:[],tries:0}),every=BANK[k].map((_,i)=>i);let pool=every.filter(i=>!z.seen.includes(i));
if(pool.length<COUNT){z.seen=(z.set||[]).map(x=>x[0]);pool=every.filter(i=>!z.seen.includes(i))}
z.set=mix(pool).slice(0,COUNT).map(i=>[i,mix([0,1,2])]);z.seen=z.seen.concat(z.set.map(x=>x[0]));z.ans=[];z.done=0;z.tries++}
const right=z=>z.set.filter((x,i)=>z.ans[i]===0).length;
function rQz(k){const z=S.z[k],b=$('qz-'+k),N=by[k].name;
if(!z?.set){b.innerHTML=`<h2 tabindex="-1">${N} quiz</h2><p>Five questions. You need 80%, which is four right, to pass. If you miss it, you can retake it with different questions.</p><button class="go" data-start="${k}">Start the quiz</button>`;return}
const n=right(z),ok=n>=NEED;
b.innerHTML=`<h2 tabindex="-1">${N} quiz</h2>`+(z.done?`<p class="score ${ok?'ok':'no'}">${n*20}%</p><h3>${ok?'You passed.':'Not yet. You need 80% to pass.'}</h3><p>You got ${n} of ${COUNT} right. ${ok?'':'Read the notes below or watch the video again. Your next quiz will have different questions.'}</p><div class="row" style="margin:0 0 26px">${ok?next(k):`<button class="go" data-new="${k}">Retake with new questions</button><button class="alt" data-watch="${k}">Watch the video again</button>`}${!ok&&z.pass?next(k):''}</div>`:`<p class="note">Try ${z.tries}. Four of five to pass.</p>`)+
`<form data-k="${k}">${z.set.map(([q,o],i)=>{const B=BANK[k][q];return `<fieldset><legend>${B[0]}</legend>${o.map(j=>`<label><input type="radio" id="q${k}${i}_${j}" name="${i}" value="${j}" ${z.ans[i]===j?'checked':''} ${z.done?'disabled':''}><span>${B[j+1]}</span></label>`).join('')}${z.done?`<p style="margin:8px 0 0"><b class="${z.ans[i]===0?'ok':'no'}">${z.ans[i]===0?'Correct.':'Not quite. The answer is: '+B[1]+(/[.!?”]$/.test(B[1])?'':'.')}</b> ${B[4]}</p>`:''}</fieldset>`}).join('')}${z.done?(ok?`<button type="button" class="alt" data-new="${k}">Practice with new questions</button>`:''):'<p class="no" role="alert"></p><button class="go">See my score</button>'}</form>`}
const all=()=>{K.forEach(k=>{rAct(k);rQz(k)});COURSE.extra?.(S,save,$,esc);nav()};

K.forEach(k=>{const A=by[k].act,box=$('act-'+k),b=$('qz-'+k);
box.addEventListener('click',e=>{const v=val(k),q=e.target.closest('[data-q]'),t=e.target.closest('[data-i]'),o=e.target.closest('[data-o]'),s=e.target.closest('[data-s]');
if(q){v[q.dataset.q]=+q.dataset.j;q.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===q));if(S.fin[k]){S.fin[k]=0;$('fb-'+k).innerHTML=''}$('er-'+k).textContent='';save()}
else if(t){const i=+t.dataset.i,n=v.indexOf(i);n>=0?v.splice(n,1):v.push(i);S.fin[k]=0;rAct(k);save();box.querySelector(`[data-i="${i}"]`).focus({preventScroll:true})}
else if(o){v.pick[v.i]=+o.dataset.o;rAct(k);save();const r=$('res-'+k);r.focus({preventScroll:true});r.scrollIntoView({block:'nearest'})}
else if(s){const n=+s.dataset.s;if(n)v.i+=n;else v.pick[v.i]=null;rAct(k);save();$('bar-'+k).scrollIntoView({block:'nearest'});box.querySelector('button').focus({preventScroll:true})}
else if(e.target.closest('[data-check]')){if(A.items.some((_,i)=>A.type==='order'?!v.includes(i):v[i]==null)){$('er-'+k).textContent=A.type==='order'?'Number every one first.':'Choose an answer for every one first.';return}S.fin[k]=1;rAct(k);save();show($('fb-'+k))}});
b.addEventListener('change',e=>{S.z[k].ans[+e.target.name]=+e.target.value;save()});
b.addEventListener('submit',e=>{e.preventDefault();const z=S.z[k],miss=z.set.findIndex((_,i)=>z.ans[i]==null);
if(miss>=0){b.querySelector('[role=alert]').textContent='Please answer every question first.';b.querySelector(`[name="${miss}"]`).focus();return}
z.done=1;if(right(z)>=NEED)z.pass=1;if(K.every(passed)&&!S.date)S.date=new Date().toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'});rAct(k);rQz(k);save();show(b)});
const v=$('vd-'+k),t=v.addTextTrack('captions','English','en');CUES[k].forEach(c=>t.addCue(new VTTCue(c[0],c[1]+.2,c[2])));t.mode='showing'});
document.addEventListener('click',e=>{const b=e.target.closest('[data-start],[data-new],[data-watch],[data-again]');if(!b)return;const d=b.dataset;
if(d.watch){const v=$('vd-'+d.watch);v.currentTime=0;v.scrollIntoView({block:'center'});v.play().catch(()=>{});return}
if(d.again){delete S.a[d.again];S.fin[d.again]=0;rAct(d.again);save();$('bar-'+d.again).scrollIntoView({block:'start'});return}
const k=d.start||d.new;if(d.new||!S.z[k]?.set)draw(k);rQz(k);save();$('qz-'+k).scrollIntoView({block:'start'});$('qz-'+k).querySelector('h2').focus({preventScroll:true})});
$('name').addEventListener('input',e=>{S.name=e.target.value;$('nm').textContent=S.name||'Your name';save()});
$('reset').onclick=()=>{S=fresh();all();save();if(!location.hash||location.hash==='#'+views[0])route(1);else location.hash=views[0]};
addEventListener('hashchange',()=>route(1));
const hot=window.claude?.hot;
const start=d=>{let o=d?.S;if(!o)try{o=JSON.parse(localStorage.getItem(COURSE.key))}catch(e){}if(o&&o.z)S=Object.assign(fresh(),o);all();route()};
hot?.snapshot?.(()=>({S}));
if(hot?.ready)hot.ready(start);else start(hot?.data);
}
