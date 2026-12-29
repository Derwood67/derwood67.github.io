{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='learn-camtasia-v1';
const EXL=[["Here's how to assign an app to one student.",4],['Click Assign in the menu.',3],["Type the student's name, then pick it from the list.",5],['Choose the app, then click Save.',4],['The green check means it worked.',3]];
const EXT='How to assign an app';
let S={os:/Win/.test(navigator.platform)?'win':'mac',cur:0,ck:{},quiz:{},title:EXT,lines:EXL.map(l=>({t:l[0],d:l[1]}))};
try{const o=JSON.parse(localStorage.getItem(KEY));if(o)S={...S,...o}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const os=s=>s.replace(/\{([^{}|]*)\|([^{}]*)\}/g,(_,m,w)=>S.os==='mac'?m:w);
const done=i=>LESSONS[i].steps.every((_,j)=>S.ck[i+'-'+j]);

/* lessons */
function track(){$('#track').innerHTML=LESSONS.map((l,i)=>`<button style="--m:${l.m}" data-l="${i}" class="${done(i)?'done':''}" ${i===S.cur?'aria-current="step"':''}><span>${l.t}</span><small>${done(i)?'Done':l.m+' min'}</small></button>`).join('')}
function lesson(){const i=S.cur,l=LESSONS[i],a=S.quiz[i];track();
$('#les').innerHTML=`<div><h2>${l.t}</h2><p>${l.goal}</p><ol class="steps">${l.steps.map((s,j)=>`<li><label><input type="checkbox" data-c="${i}-${j}" ${S.ck[i+'-'+j]?'checked':''}><span>${os(s[0])}<small>${os(s[1])}</small></span></label></li>`).join('')}</ol>
<div class="row next"><button data-l="${i-1}" ${i?'':'disabled'}>Previous</button><button class="pri" data-l="${i+1}" ${i<LESSONS.length-1?'':'disabled'}>Next lesson</button></div></div>
<div><div class="ex"><h3>${l.ex.length>1?'Examples':'Example'}</h3><dl>${l.ex.map(e=>`<dt>${e[0]}</dt><dd>${e[1]}</dd>`).join('')}</dl></div><div class="ex"><h3>If you get stuck</h3><p style="margin:0">${l.stuck}</p></div>
<div class="ex quiz"><h3>${l.q[0]}</h3>${l.q[1].map((o,k)=>`<button data-q="${k}" class="${a===undefined?'':k===l.q[2]&&a===k?'y':a===k?'n':''}">${o}</button>`).join('')}<p aria-live="polite" style="margin:0">${a===undefined?'':a===l.q[2]?'Right. '+l.q[3]:'Not that one. Try again.'}</p></div></div>`}
$('#v-lessons').onclick=e=>{const b=e.target.closest('[data-l]'),q=e.target.closest('[data-q]');
if(b){S.cur=+b.dataset.l;save();lesson();if(!b.closest('#track'))scrollTo(0,0);$('#track [aria-current]').scrollIntoView({block:'nearest',inline:'center'})}
if(q){S.quiz[S.cur]=+q.dataset.q;save();lesson()}};
$('#v-lessons').onchange=e=>{const c=e.target.dataset.c;if(c){S.ck[c]=e.target.checked;save();track()}};

/* practice editor. Times in the recording are "source" seconds; the timeline shows only the pieces that are kept. */
const SEG=[[0,4,'wait','(waiting)'],[4,11,'good',"Here's how to assign an app to one student."],[11,15,'oops','Um, wait, let me find it.'],[15,23,'good','Click Assign in the menu.'],[23,27,'wait','(silence)'],[27,36,'good',"Type the student's name, then pick it from the list."],[36,41,'oops','Sorry, wrong app. Let me redo that.'],[41,49,'good','Choose the app, then click Save.'],[49,55,'good','The green check means it worked.'],[55,60,'wait','(waiting)']];
const PATH=[[0,500,300],[11,500,300],[13,430,190],[15,430,190],[18,70,92],[27,70,92],[30,330,118],[36,330,118],[38,330,182],[43,330,182],[46,250,250],[49,250,250],[53,520,310],[60,520,310]];
let P,Z,hist,a,b,t,playing=0;
const fresh=()=>{P=[[0,60]];Z=[];hist=[];a=b=t=4;stop()};
const len=()=>P.reduce((n,p)=>n+p[1]-p[0],0);
const src=x=>{let n=0;for(const p of P){const d=p[1]-p[0];if(x<n+d)return p[0]+x-n;n+=d}return P.length?P[P.length-1][1]-.01:0};
const pos=s=>{let n=0;for(const p of P){if(s>=p[0]&&s<p[1])return n+s-p[0];n+=p[1]-p[0]}return null};
const kept=(x,y)=>P.reduce((n,p)=>n+Math.max(0,Math.min(y,p[1])-Math.max(x,p[0])),0);
const zoomAt=s=>{let on=0,at=-9,was=0;for(const z of Z)if(z.s<=s){was=on;on=z.on;at=z.s}const k=Math.min(1,(s-at)/.8);return was+(on-was)*k};
const segAt=s=>SEG.find(g=>s>=g[0]&&s<g[1])||SEG[9];
function screen(s){let i=PATH.findIndex(p=>p[0]>s);if(i<1)i=PATH.length-1;const[A,B]=[PATH[i-1],PATH[i]],k=Math.max(0,Math.min(1,(s-A[0])/(B[0]-A[0]||1))),x=A[1]+(B[1]-A[1])*k,y=A[2]+(B[2]-A[2])*k;
const z=1+.8*zoomAt(s),cx=Math.max(320/z,Math.min(640-320/z,x)),cy=Math.max(180/z,Math.min(360-180/z,y));
const T=(x,y,s,f='#1d1a22',w=400,z=15)=>`<text x="${x}" y="${y}" font-size="${z}" font-weight="${w}" fill="${f}" font-family="system-ui,sans-serif">${s}</text>`,form=s>=19;
return`<g transform="translate(320 180) scale(${z.toFixed(3)}) translate(${(-cx).toFixed(1)} ${(-cy).toFixed(1)})"><rect width="640" height="360" fill="#fff"/><rect width="140" height="360" fill="#1e4e8c"/>${T(16,34,'Class Apps','#fff',700,17)}<rect x="8" y="74" width="124" height="34" rx="6" fill="${form?'#fff':'#2f65ab'}"/>${T(20,96,'Assign',form?'#1e4e8c':'#fff',600)}${T(20,138,'Class list','#fff')}${T(20,178,'Apps','#fff')}
${!form?T(170,50,'Welcome back','#1d1a22',700,24)+T(170,82,'12 students, 6 apps'):s>=50?T(170,50,'Assigned','#1d1a22',700,24)+'<rect x="170" y="80" width="420" height="90" rx="10" fill="#d9f3e4"/><path d="M196 125l14 14 26-30" fill="none" stroke="#0e7a46" stroke-width="7"/>'+T(256,131,'Rosa M. has Word Builder','#1d1a22',600,18):
T(170,50,'Assign an app','#1d1a22',700,24)+T(170,88,'Student')+`<rect x="170" y="98" width="330" height="36" rx="6" fill="#fff" stroke="#8b95a5" stroke-width="2"/>${T(182,121,'Rosa M.'.slice(0,Math.max(0,Math.floor((s-29)*2.4))))}`+T(170,156,'App')+`<rect x="170" y="164" width="330" height="36" rx="6" fill="#fff" stroke="#8b95a5" stroke-width="2"/>${T(182,187,s>=43?'Word Builder':s>=38?'Math Hop':'Choose one')}<rect x="200" y="232" width="100" height="38" rx="6" fill="#1e4e8c"/>${T(232,256,'Save','#fff',700)}`}
<path d="M${x} ${y}l0 22 6-5 5 11 5-2-5-11 8-1z" fill="#1d1a22" stroke="#fff" stroke-width="1.5"/></g>`}
const pct=x=>x/60*100+'%';
function draw(){const L=len(),s=src(t);let n=0,h='';
for(const p of P){for(const g of SEG){const x=Math.max(p[0],g[0]),y=Math.min(p[1],g[1]);if(y-x>.01)h+=`<div class="${g[2]}" title="${esc(g[3])}" style="left:${pct(n+x-p[0])};width:${pct(y-x)}">${y-x>2?esc(g[3]):''}</div>`}n+=p[1]-p[0]}
$('#clips').innerHTML=h;$('#arrs').innerHTML=Z.map(z=>{const x=pos(z.s);return x===null?'':`<span class="arr" style="left:${pct(x)}">${z.on?'→ zoom in':'→ full'}</span>`}).join('');
head();goals();$('#undo').disabled=!hist.length;$('#cut').disabled=b-a<.2;$('#clock').innerHTML='<strong>'+L.toFixed(1)+' seconds long</strong>'}
function head(){const s=src(t);$('#ha').style.left=pct(a);$('#hb').style.left=pct(b);$('#ha').setAttribute('aria-valuenow',a.toFixed(1));$('#hb').setAttribute('aria-valuenow',b.toFixed(1));$('#sel').style.left=pct(a);$('#sel').style.width=pct(b-a);$('#ph').style.left=pct(t);$('#cut').disabled=b-a<.2;
$('#scr').innerHTML=screen(s);$('#say').textContent=segAt(s)[3]}
function goals(){const good=SEG.filter(g=>g[2]==='good'),lost=good.filter(g=>kept(g[0],g[1])<(g[1]-g[0])*.85),bad=SEG.filter(g=>g[2]==='oops'&&kept(g[0],g[1])>.6),vis=Z.filter(z=>pos(z.s)!==null),zi=vis.find(z=>z.on&&z.s>=13&&z.s<=45),zo=zi&&vis.some(z=>!z.on&&z.s>zi.s+2);
const G=[[len()<=45,'45 seconds or less'],[!lost.length,'All five steps still there'],[!bad.length,'No mistakes left'],[!!zi,'Zoomed in for the clicks'],[!!zo,'Zoomed back out after']];
$('#goals').innerHTML=G.map(g=>`<li class="${g[0]?'ok':''}"><span>${g[1]}</span></li>`).join('');
$('#tip').textContent=lost.length?'You cut into this step: "'+lost[0][3]+'" Press Undo and select a little less.':G.every(g=>g[0])?'That is a finished edit. Now do the same thing in Camtasia with your own recording.':bad.length?'Next: select a red block and cut it.':len()>45?'Next: cut the gray silences.':!zi?'Next: put the playhead just before "Click Assign" and zoom in.':'Next: move to the last step and press Scale to fit.'}
const keep=()=>{hist.push(JSON.stringify([P,Z]));if(hist.length>50)hist.shift()};
$('#cut').onclick=()=>{if(b-a<.2)return;stop();keep();const out=[];let n=0;for(const p of P){const d=p[1]-p[0],x=Math.max(0,Math.min(d,a-n)),y=Math.max(0,Math.min(d,b-n));if(x>.05)out.push([p[0],p[0]+x]);if(d-y>.05)out.push([p[0]+y,p[1]]);n+=d}P=out;b=t=a=Math.min(a,Math.max(0,len()-.01));draw()};
const zoom=on=>{stop();keep();const s=src(t);Z=Z.filter(z=>Math.abs(z.s-s)>.5).concat({s,on}).sort((x,y)=>x.s-y.s);draw()};
$('#zin').onclick=()=>zoom(1);$('#zout').onclick=()=>zoom(0);
$('#undo').onclick=()=>{if(hist.length){stop();[P,Z]=JSON.parse(hist.pop());a=b=t=Math.min(t,len()-.01);draw()}};$('#over').onclick=()=>{fresh();draw()};
function stop(){cancelAnimationFrame(playing);playing=0;$('#play').textContent='Play'}
$('#play').onclick=()=>{if(playing)return stop();if(t>=len()-.1)t=0;let last=performance.now();$('#play').textContent='Pause';const go=now=>{t+=(now-last)/1000;last=now;if(t>=len()){t=Math.max(0,len()-.01);head();return stop()}a=b=t;head();playing=requestAnimationFrame(go)};playing=requestAnimationFrame(go)};
const at=e=>{const r=$('#tl').getBoundingClientRect();return Math.max(0,Math.min(len(),(e.clientX-r.left)/r.width*60))};
const snap=x=>{let n=0,best=x;const near=v=>{if(Math.abs(v-x)<.45)best=v};for(const p of P){near(n);for(const g of SEG)if(g[0]>p[0]&&g[0]<p[1])near(n+g[0]-p[0]);n+=p[1]-p[0]}near(n);return best};
const set=(w,x)=>{x=Math.max(0,Math.min(len(),x));if(w==='a')a=Math.min(x,b);else b=Math.max(x,a);t=Math.min(w==='a'?a:b,len()-.01);head()};
for(const[id,w]of[['#ha','a'],['#hb','b']]){const h=$(id);h.onpointerdown=e=>{stop();h.setPointerCapture(e.pointerId);h.dataset.d=1};h.onpointermove=e=>{if(h.dataset.d)set(w,snap(at(e)))};h.onpointerup=h.onpointercancel=()=>{delete h.dataset.d};h.onkeydown=e=>{const k={ArrowLeft:-.5,ArrowRight:.5}[e.key];if(k){e.preventDefault();stop();set(w,(w==='a'?a:b)+k)}}}
let scrub=0;$('#rul').onpointerdown=e=>{stop();scrub=1;e.target.setPointerCapture(e.pointerId);a=b=t=Math.min(at(e),len()-.01);head()};$('#rul').onpointermove=e=>{if(scrub){a=b=t=Math.min(at(e),len()-.01);head()}};$('#rul').onpointerup=()=>scrub=0;
$('#clips').onclick=e=>{stop();a=b=t=Math.min(at(e),len()-.01);head()};
$('#rul').innerHTML=[0,10,20,30,40,50,60].map(x=>`<i style="left:${pct(x)};pointer-events:none">${x}</i>`).join('');

/* files */
const guess=s=>Math.max(1.5,Math.round(((s.match(/\S+/g)||[]).length/2.4+.4)*10)/10);
const tot=()=>{const n=S.lines.reduce((n,l)=>n+(+l.d||0),0);$('#tot').textContent=n.toFixed(1)+' seconds'+(n>45?' (aim for 45 or less)':'')};
function lines(){$('#lines').innerHTML=S.lines.map((l,i)=>`<div class="line"><textarea id="ln${i}" data-i="${i}" aria-label="Line ${i+1}">${esc(l.t)}</textarea><input id="sec${i}" data-s="${i}" type="number" min="0.5" step="0.1" value="${l.d}" aria-label="Seconds for line ${i+1}"><button data-x="${i}" aria-label="Delete line ${i+1}">Delete</button></div>`).join('');tot()}
$('#lines').oninput=e=>{const d=e.target.dataset;if(d.i)S.lines[d.i].t=e.target.value;if(d.s)S.lines[d.s].d=Math.max(0,+e.target.value||0);save();tot()};
$('#lines').onclick=e=>{const x=e.target.dataset.x;if(x!==undefined){const g=S.lines.splice(x,1)[0];save();lines();note('Line deleted. ',()=>{S.lines.splice(x,0,g);save();lines();$('#saved').textContent=''})}};
function note(s,undo){const p=$('#saved');p.textContent=s;if(undo){const u=document.createElement('button');u.textContent='Put it back';u.onclick=undo;p.append(u)}}
$('#add').onclick=()=>{S.lines.push({t:'',d:3});save();lines();$('#ln'+(S.lines.length-1)).focus()};
$('#auto').onclick=()=>{S.lines.forEach(l=>l.d=guess(l.t));save();lines()};
$('#sample').onclick=()=>{const old=JSON.stringify([S.title,S.lines]);S.title=EXT;S.lines=EXL.map(l=>({t:l[0],d:l[1]}));save();files();note('Example loaded. ',()=>{[S.title,S.lines]=JSON.parse(old);save();files();$('#saved').textContent=''})};
$('#title').oninput=e=>{S.title=e.target.value;save();card()};
$('#time').onclick=()=>{const L=S.lines.filter(l=>l.t.trim());if(!L.length)return;let i=-1,t0;const p=$('#prompt');p.hidden=false;
const show=()=>{p.innerHTML=i<0?`<p class="now">Read each line aloud. Press the button the moment you finish it.</p><div class="row"><button class="btn2" id="nx">Start</button><button class="btn2" id="qt">Cancel</button></div>`:`<p class="now">${esc(L[i].t)}</p><div class="row"><button class="btn2" id="nx">${i<L.length-1?'Next line':'Finish'}</button><button class="btn2" id="qt">Cancel</button><span>${i+1} of ${L.length}</span></div>`;
$('#qt').onclick=()=>{p.hidden=true;S.lines=JSON.parse(before);save();lines()};$('#nx').onclick=()=>{const now=performance.now();if(i>=0)L[i].d=Math.max(.5,Math.round((now-t0)/100)/10);t0=now;i++;if(i>=L.length){p.hidden=true;save();lines();return}show()};$('#nx').focus()};
const before=JSON.stringify(S.lines);show();p.scrollIntoView({block:'center'})};
// Split a long line into caption-sized parts and share its seconds out by length
const caps=()=>{const out=[];let at=0;for(const l of S.lines){const s=l.t.trim().replace(/\s+/g,' ');if(!s){continue}const n=Math.ceil(s.length/80),w=s.split(' '),parts=[''];for(const x of w){const c=parts[parts.length-1];if(c&&(c+' '+x).length>s.length/n+6&&parts.length<n)parts.push(x);else parts[parts.length-1]=c?c+' '+x:x}
for(const q of parts){const d=(+l.d||guess(s))*q.length/parts.join('').length;out.push([at,at+d,q]);at+=d}}return out};
const ts=x=>{const m=Math.round(x*1000),p=(n,k=2)=>String(n).padStart(k,'0');return p(Math.floor(m/36e5))+':'+p(Math.floor(m/6e4)%60)+':'+p(Math.floor(m/1000)%60)+','+p(m%1000,3)};
const two=s=>{if(s.length<43)return s;const m=s.length/2;let k=-1;for(let i=0;i<s.length;i++)if(s[i]===' '&&(k<0||Math.abs(i-m)<Math.abs(k-m)))k=i;return k<0?s:s.slice(0,k)+'\r\n'+s.slice(k+1)};
const srt=()=>'\ufeff'+caps().map((c,i)=>`${i+1}\r\n${ts(c[0])} --> ${ts(c[1])}\r\n${two(c[2])}\r\n`).join('\r\n');
function card(){const c=$('#card'),g=c.getContext('2d');g.fillStyle='#c8202f';g.fillRect(0,0,1920,1080);g.fillStyle='#ffd23f';g.fillRect(0,960,1920,120);g.fillStyle='#fff';let z=150,L;do{z-=6;g.font=`700 ${z}px "Familjen Grotesk",sans-serif`;L=[''];for(const w of (S.title||' ').split(/\s+/)){const u=L[L.length-1];if(u&&g.measureText(u+' '+w).width>1600)L.push(w);else L[L.length-1]=u?u+' '+w:w}}while(z>50&&(L.length*z*1.1>700||L.some(x=>g.measureText(x).width>1600)));g.textBaseline='top';L.forEach((x,i)=>g.fillText(x,160,480-L.length*z*.55+i*z*1.1))}
function files(){$('#title').value=S.title;lines();card()}
const slug=()=>(S.title||'').toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'').slice(0,50)||'my-video';
const give=(blob,n)=>{const x=document.createElement('a');x.href=URL.createObjectURL(blob);x.download=n;document.body.append(x);x.click();x.remove();setTimeout(()=>URL.revokeObjectURL(x.href),9e3);note('Saved '+n+'. Look in your Downloads folder.')};
$('#v-files').addEventListener('click',e=>{const k=e.target.dataset.save;if(!k)return;if(k!=='png'&&!caps().length)return note('Type at least one line first.');
if(k==='srt')give(new Blob([srt()],{type:'application/x-subrip'}),slug()+'-captions.srt');if(k==='txt')give(new Blob([S.title+'\r\n\r\n'+S.lines.filter(l=>l.t.trim()).map((l,i)=>(i+1)+'. '+l.t.trim()).join('\r\n\r\n')],{type:'text/plain'}),slug()+'-script.txt');if(k==='png')$('#card').toBlob(b=>give(b,slug()+'-title.png'))});

/* practice screen */
const KIDS=['Rosa M.','Theo B.','Imani K.','Lucas P.','Hana S.'],APPS=['Math Hop','Word Builder','Fraction Track','Story Map'];let F;
function fake(v){if(v)F=v;const m=F.v,b=(k,n)=>`<button data-v="${k}" ${m===k?'aria-current="page"':''}>${n}</button>`;
$('#fake').innerHTML=`<aside><h3 style="margin:0 0 14px 8px">Class Apps</h3>${b('assign','Assign')}${b('list','Class list')}${b('apps','Apps')}</aside><div>${m==='assign'?`<h2>Assign an app</h2><label>Student<input id="fs" list="kids" autocomplete="off" placeholder="Type a name"></label><datalist id="kids">${KIDS.map(k=>`<option>${k}</option>`).join('')}</datalist><label>App<select id="fa"><option value="">Choose one</option>${APPS.map(k=>`<option>${k}</option>`).join('')}</select></label><button class="sv" id="fsave">Save</button><p id="ferr" role="alert"></p>`
:m==='ok'?`<h2>Assigned</h2><p class="okk">✓ ${esc(F.s)} has ${esc(F.a)}</p><button data-v="assign">Assign another</button>`:m==='list'?`<h2>Class list</h2><table>${KIDS.map(k=>`<tr><td>${k}</td><td>${esc(F.d[k]||'No app yet')}</td></tr>`).join('')}</table>`:m==='apps'?`<h2>Apps</h2><table>${APPS.map(k=>`<tr><td>${k}</td></tr>`).join('')}</table>`:'<h2>Welcome back</h2><p>5 students, 4 apps</p>'}</div>`}
$('#fake').onclick=e=>{const v=e.target.dataset.v;if(v)fake({...F,v});if(e.target.id==='fsave'){const s=KIDS.find(k=>k.toLowerCase()===$('#fs').value.trim().toLowerCase()),a=$('#fa').value;if(!s||!a){$('#ferr').textContent=!s?'Pick a student from the list.':'Choose an app.';return}fake({v:'ok',s,a,d:{...F.d,[s]:a}})}};
$('#again').onclick=()=>fake({v:'home',d:{}});$('#full').onclick=()=>{const f=$('#fake');f.requestFullscreen&&f.requestFullscreen().catch(()=>{})};

/* shell */
function setOs(){$$('[data-os]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.os===S.os));$('#kt').innerHTML=KEYS.map(k=>`<tr><td>${k[0]}</td><td>${S.os==='mac'?k[1]:k[2]}</td></tr>`).join('');$('[data-k=import]').textContent=S.os==='mac'?'Command+I':'Ctrl+I';lesson()}
$('.os').onclick=e=>{const o=e.target.dataset.os;if(o){S.os=o;save();setOs()}};
$('#links').innerHTML=LINKS.map(l=>`<a class="btn" href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('');
const V=['lessons','editor','files','screen','keys'];
function route(){const h=location.hash.slice(1),v=V.includes(h)?h:'lessons';stop();V.forEach(x=>$('#v-'+x).hidden=x!==v);$$('.nav a').forEach(x=>x.getAttribute('href')==='#'+v?x.setAttribute('aria-current','page'):x.removeAttribute('aria-current'));if(v==='files')files();if(v==='editor')draw();scrollTo(0,0)}
addEventListener('hashchange',route);document.fonts&&document.fonts.ready.then(card);
S.cur=Math.max(0,Math.min(LESSONS.length-1,S.cur|0));fresh();fake({v:'home',d:{}});setOs();route();
}
