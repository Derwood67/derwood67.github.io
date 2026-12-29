{
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const KEY='learning-lab-v1',ORDER=Object.keys(BENCH);let S={at:{},x:{},fin:{}},B=ORDER[0];
try{const o=JSON.parse(localStorage.getItem(KEY));if(o)S={...S,...o}}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};
const rec=(b,i)=>S.x[b+i]||(S.x[b+i]={r:{},n:''});
const full=(b,i)=>BENCH[b].e[i].v.every((_,j)=>S.x[b+i]&&S.x[b+i].r[j]);
const tops=(e,r)=>{const m=Math.max(...e.v.map((_,j)=>r.r[j]||0));return e.v.map((_,j)=>j).filter(j=>r.r[j]===m)};
function pick(){$('#pick').innerHTML=BENCH[B].e.map((e,i)=>`<button data-e="${i}" class="${full(B,i)?'ok':''}" ${i===(S.at[B]||0)?'aria-current="true"':''}><span>${e.n}</span><small>${full(B,i)?'✓ Done':'About '+e.m+' minutes'}</small></button>`).join('')}
function exp(){const i=S.at[B]||0,e=BENCH[B].e[i],r=rec(B,i),g=r.g!==undefined,f=full(B,i);pick();
let h=`<h2>${e.n}</h2><div class="stage"><h3>Guess first</h3><p>${e.q}</p><div class="row">${e.v.map((v,j)=>`<button data-g="${j}" aria-pressed="${r.g===j}">${v}</button>`).join('')}</div>${g?'':'<p class="soft">Pick one to open the experiment.</p>'}</div>`;
if(g){h+=`<div class="stage"><h3>Try it</h3><ol>${e.s.map(s=>`<li>${s}</li>`).join('')}</ol>${(e.p||[]).map((p,j)=>`<div class="pr"><b>${p[0]}</b><pre>${esc(p[1])}</pre><button data-cp="${j}">Copy</button></div>`).join('')}${e.p?'<a class="btn" href="https://claude.ai/new" target="_blank" rel="noopener">Open a new Claude chat</a>':''}</div>
<div class="stage"><h3>Score what happened</h3><p>${e.r} 1 is poor, 5 is great.</p>${e.v.map((v,j)=>`<div class="rate"><span>${v}</span><div class="row" role="group" aria-label="Score for ${esc(v)}">${[1,2,3,4,5].map(n=>`<button data-r="${j},${n}" aria-pressed="${r.r[j]===n}">${n}</button>`).join('')}</div></div>`).join('')}<label for="nt" style="display:block;font-weight:600;margin-top:14px">What did you notice?</label><textarea id="nt">${esc(r.n)}</textarea></div>`;
if(f){const T=tops(e,r),tie=T.length>1,win=e.v[T[0]];h+=`<div class="stage" id="res"><h3>${tie?'You scored it a tie':'Your winner: '+win}</h3><p>${tie?'Try again with a different person or task to break it.':T[0]===r.g?'Your guess was right.':'You guessed "'+e.v[r.g]+'," so you learned something.'}</p>${e.v.map((v,j)=>`<div>${v}: <b>${r.r[j]} of 5</b><div class="bar"><i style="width:${r.r[j]*20}%"></i></div></div>`).join('')}
<div class="why"><h3>What usually happens</h3><p>${e.k!==null&&(tie||T[0]!==e.k)?'Most people find "'+e.v[e.k]+'" works best. Yours came out differently, so it\'s worth asking why. ':''}${e.y}</p><h3 style="margin-top:14px">Use it</h3><p>${e.u}</p></div><div class="row" style="margin-top:16px">${i<BENCH[B].e.length-1?`<button class="pri" data-e="${i+1}">Next experiment</button>`:''}<button data-redo="1">Run it again</button></div></div>`}}
$('#exp').innerHTML=h}
$('#v-bench').onclick=async ev=>{const b=ev.target.closest('button');if(!b)return;const d=b.dataset,i=S.at[B]||0,r=rec(B,i),again=s=>{save();exp();const x=$('#exp '+s);if(x)x.focus({preventScroll:true})};
if(d.e!==undefined){S.at[B]=+d.e;save();exp();if(!b.closest('#pick'))scrollTo(0,0);$('#pick [aria-current]').scrollIntoView({block:'nearest',inline:'center'})}
if(d.g!==undefined){r.g=+d.g;again(`[data-g="${d.g}"]`)}
if(d.r){const[j,n]=d.r.split(',').map(Number);r.r[j]=n;r.d=Date.now();again(`[data-r="${d.r}"]`)}
if(d.redo){r.r={};delete r.g;save();exp();scrollTo(0,0)}
if(d.cp!==undefined){try{await navigator.clipboard.writeText(BENCH[B].e[i].p[d.cp][1]);b.textContent='Copied'}catch(e){b.textContent='Select the text and copy it'}setTimeout(()=>b.textContent='Copy',2000)}};
$('#v-bench').oninput=e=>{if(e.target.id==='nt'){rec(B,S.at[B]||0).n=e.target.value;save()}};
function fin(){$('#fin').innerHTML=FINAL.map((f,i)=>`<li><label><input type="checkbox" data-f="${i}" ${S.fin[i]?'checked':''}><span>${f[0]}<small>${f[1]}${f[2]?` <a href="${f[2]}" ${f[2][0]==='h'?'target="_blank" rel="noopener"':''}>Open ${f[3]}</a>`:''}</small></span></label></li>`).join('')}
$('#fin').onchange=e=>{S.fin[e.target.dataset.f]=e.target.checked;save()};
const used=()=>ORDER.flatMap(b=>BENCH[b].e.map((e,i)=>[b,i,e,S.x[b+i]])).filter(x=>x[3]&&(x[3].g!==undefined||x[3].n));
const lines=([b,i,e,r])=>[BENCH[b].h+': '+e.n+(r.d?' ('+new Date(r.d).toLocaleDateString()+')':''),r.g!==undefined?'Guess: '+e.v[r.g]:'',...e.v.map((v,j)=>r.r[j]?v+': '+r.r[j]+' of 5':''),r.n?'Notes: '+r.n:''].filter(Boolean);
function notes(){const u=used();$('#save').disabled=!u.length;$('#notes').innerHTML=u.length?u.map(x=>{const l=lines(x);return`<div class="note"><h3>${esc(l[0])}</h3>${l.slice(1).map(t=>`<p style="margin:4px 0">${esc(t)}</p>`).join('')}</div>`}).join(''):'<p class="note"><b>Nothing here yet.</b> Do your first experiment and it shows up here.</p>'}
$('#save').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob(['Learning Lab notebook\r\n\r\n'+used().map(x=>lines(x).join('\r\n')).join('\r\n\r\n')],{type:'text/plain'}));a.download='learning-lab-notebook.txt';document.body.append(a);a.click();a.remove()};
function route(){const h=location.hash.slice(1),v=h==='final'||h==='notebook'?h:'bench';if(v==='bench'){B=BENCH[h]?h:ORDER[0];const X=BENCH[B];$('#bh').textContent=X.h;$('#bp').innerHTML=X.p;$('#bl').textContent=X.l[0];$('#bl').href=X.l[1];exp()}else v==='final'?fin():notes();
['bench','final','notebook'].forEach(x=>$('#v-'+x).hidden=x!==v);const cur='#'+(v==='bench'?B:v);$$('.nav a').forEach(a=>a.getAttribute('href')===cur?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));scrollTo(0,0)}
addEventListener('hashchange',route);route();
}
