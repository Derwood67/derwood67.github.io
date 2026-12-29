// The practice workspace: data, rules, search, formulas, and the lab step checker.
const TODAY='2027-03-01';
const lc=s=>String(s??'').trim().toLowerCase().replace(/[.“”"]+/g,'');
const dn=s=>Math.round(Date.parse(s+'T00:00:00Z')/864e5), nd=n=>new Date(n*864e5).toISOString().slice(0,10);
const day=s=>s?'2027-'+s.split('-').map(x=>x.padStart(2,'0')).join('-'):'';
const nice=s=>s?new Date(s+'T00:00:00Z').toLocaleDateString('en-US',{month:'short',day:'numeric',timeZone:'UTC'}):'';
const PEOPLE=['You','Maya','Devon','Priya','Luis'];
const sk=()=>C.sk||'status';
const isDone=i=>i[sk()]===C.done;
const lab=k=>C.fields[k]?.l||k;
const viewName=v=>C.views.find(x=>x[0]===v)?.[1]||v;

function mk(seed){
  const S={n:1,items:[],groups:[...(seed.groups||[])],rules:[],filter:{},view:C.views[0][0],cols:[...(seed.cols||C.cols)],widgets:[...(seed.widgets||['status'])],
    formulas:[],updates:[],sprints:(seed.sprints||[]).map(s=>({...s})),tree:(seed.tree||[]).map(t=>({...t})),query:null,saved:[],groupBy:C.groupBy||'group',fired:0,open:0,log:[]};
  if(S.tree.length)S.groups=S.tree.filter(t=>t.t==='List').map(t=>t.n);
  for(const [name,group,status,owner,start,due,x] of seed.items||[]){
    const i=blank(S,name,group);Object.assign(i,{status:status||C.statuses[0],owner:owner||'',start:day(start),due:day(due)},x||{});
    if(typeof i.dep==='string'&&i.dep)i.dep=it(S,i.dep).id||0;
    if(typeof i.parent==='string'&&i.parent)i.parent=it(S,i.parent).id||0;
    i.tags=[...(i.tags||[])];i.checks=(i.checks||[]).map(c=>typeof c==='string'?{t:c,d:false}:{...c});S.items.push(i);
  }
  for(const r of seed.rules||[])S.rules.push([...r]);
  return S;
}
function blank(S,name,group){return{id:S.n++,name,group:group||S.groups[0]||'',status:C.statuses[0],owner:'',start:'',due:'',prio:'',tags:[],points:'',budget:'',pct:0,type:C.fields.type?.o[0]||'',parent:0,dep:0,sprint:'',also:'',checks:[],comments:[]}}
const it=(S,n)=>S.items.find(i=>lc(i.name)===lc(n))||{tags:[],checks:[],comments:[]};
const byId=(S,id)=>S.items.find(i=>i.id===+id);
const kids=(S,id)=>S.items.filter(i=>i.parent===id);

function fire(S,i,trig,val,depth=0){
  if(depth>3)return;
  for(const r of S.rules)if(r[0]===trig&&(trig==='checklist'||r[1]===val)){S.fired++;S.log.unshift(`Automation ran on “${i.name}”: ${C.acts[r[2]]} ${r[3]}`);
    if(r[2]==='tag'){if(!i.tags.includes(r[3]))i.tags.push(r[3])}else setv(S,i,r[2],r[3],depth+1)}
}
function setv(S,i,k,v,depth=0){
  if(['dep','parent'].includes(k))v=+v||0;
  if(['points','budget','pct'].includes(k))v=v===''?'':Math.max(0,+v||0);
  if(i[k]===v)return;
  i[k]=v;if(k==='pct'&&v>100)i.pct=100;
  if(k==='status'||k==='group')fire(S,i,k,v,depth);
  shift(S);
}
function shift(S){
  if(!C.shift)return;
  for(let n=0;n<S.items.length;n++){let ch=0;
    for(const i of S.items){const p=i.dep&&byId(S,i.dep);if(!p||!p.due||!i.due||p===i)continue;
      const st=i.start||i.due;if(dn(st)<=dn(p.due)){const len=dn(i.due)-dn(st);let a=dn(p.due)+1;while([0,6].includes(new Date(a*864e5).getUTCDay()))a++;
        let b=a+len;while([0,6].includes(new Date(b*864e5).getUTCDay()))b++;
        if(i.start)i.start=nd(a);i.due=nd(b);ch=1;S.log.unshift(`“${i.name}” moved to ${nice(i.due)} because “${p.name}” has to finish first`)}}
    if(!ch)break}
}
function addItem(S,name,group,x){const i=blank(S,name,group);Object.assign(i,x||{});S.items.push(i);fire(S,i,'group',i.group);return i}
// Parent rows add up their children (Smartsheet)
function shown(S,i,k){
  if(!C.rollup||!['pct','start','due'].includes(k))return i[k];
  const c=kids(S,i.id);if(!c.length)return i[k];
  const v=c.map(x=>shown(S,x,k)).filter(x=>x!==''&&x!=null);if(!v.length)return'';
  return k==='pct'?Math.round(v.reduce((a,b)=>a+ +b,0)/v.length):v.sort()[k==='start'?0:v.length-1];
}
const visible=S=>S.items.filter(i=>{const f=S.filter;return(!f.q||lc(i.name).includes(lc(f.q)))&&(!f.owner||i.owner===f.owner)&&(!f.status||i.status===f.status)&&(!f.tag||i.tags.includes(f.tag))});

// ---- Jira-style search
const JF={status:'status',assignee:'owner',type:'type',worktype:'type',issuetype:'type',priority:'prio',sprint:'sprint',labels:'tags',label:'tags',text:'name',summary:'name',due:'due',duedate:'due',parent:'parent'};
function jql(S,q){
  q=q.trim();if(!q)throw'Type a search first, such as: status = "In Progress"';
  const [w,ord]=q.split(/\s*\border by\b\s*/i);
  if(/\sor\s/i.test(w.replace(/"[^"]*"/g,'')))throw'This practice search only joins with AND. Use “in (…)” when you want either of two values.';
  let r=[...S.items];
  for(const c of w?w.split(/\s+and\s+/i):[]){
    const m=c.trim().match(/^"?([a-z ]+?)"?\s*(!=|>=|<=|=|~|>|<|\bnot in\b|\bin\b|\bis not\b|\bis\b)\s*(.+)$/i);
    if(!m)throw`I can't read “${c.trim()}”. The pattern is: field, then = or in, then a value.`;
    const k=JF[lc(m[1]).replace(/ /g,'')],op=lc(m[2]);if(!k)throw`There is no field called “${m[1]}”. Try status, assignee, type, priority, sprint, labels or due.`;
    const un=s=>s.trim().replace(/^["']|["']$/g,'').replace(/^currentUser\(\)$/i,'You');
    const val=i=>k==='parent'?(byId(S,i.parent)?.name||''):i[k];
    const has=(i,v)=>Array.isArray(val(i))?val(i).some(t=>lc(t)===lc(v)):lc(val(i))===lc(v);
    if(op==='is'||op==='is not'){if(!/^empty$/i.test(m[3].trim()))throw'After “is” or “is not”, use EMPTY.';r=r.filter(i=>(!String(val(i))||!val(i).length)===(op==='is'));continue}
    if(op==='in'||op==='not in'){const l=m[3].trim().match(/^\((.*)\)$/);if(!l)throw'Put the list in brackets: status in ("To Do", "In Progress")';const vs=l[1].split(',').map(un);r=r.filter(i=>vs.some(v=>has(i,v))===(op==='in'));continue}
    const v=un(m[3]);
    if(/\s/.test(v)&&!/^["']/.test(m[3].trim()))throw`Put quotes around “${v}”, because it has a space in it.`;
    r=r.filter(i=>op==='='?has(i,v):op==='!='?!has(i,v):op==='~'?lc(val(i)).includes(lc(v)):!val(i)?false:op==='>'?val(i)>v:op==='<'?val(i)<v:op==='>='?val(i)>=v:val(i)<=v);
  }
  if(ord){const [f,d]=ord.trim().split(/\s+/),k=JF[lc(f)];if(!k)throw`I can't sort by “${f}”.`;const pr=C.fields.prio?.o||[];
    const g=i=>k==='prio'?-pr.indexOf(i.prio):k==='due'?(i.due||'9999'):i[k];r.sort((a,b)=>(g(a)>g(b)?1:g(a)<g(b)?-1:0)*(/desc/i.test(d||'')?-1:1))}
  return r;
}
// ---- Sheet formulas
function calc(S,f){
  const m=f.trim().match(/^=\s*([a-z]+)\s*\((.*)\)\s*$/i);if(!m)throw'A formula starts with = and looks like =SUM([Budget]:[Budget])';
  const fn=m[1].toUpperCase(),args=[];let b='',q=0,p=0;for(const ch of m[2]){if(ch==='"')q=!q;if(ch==='[')p++;if(ch===']')p--;if(ch===','&&!q&&!p){args.push(b.trim());b=''}else b+=ch}if(b.trim())args.push(b.trim());
  const col=a=>{const r=(a||'').match(/^\[?([^\]:]+)\]?\s*:\s*\[?([^\]:]+)\]?$/);if(!r||lc(r[1])!==lc(r[2]))throw'Write a whole column like [Budget]:[Budget]';
    const k=lc(r[1])===lc(C.nameCol||'Task Name')?'name':Object.keys(C.fields).find(k=>lc(lab(k))===lc(r[1]));if(!k)throw`There is no column called “${r[1]}”.`;return S.items.map(i=>shown(S,i,k))};
  const nums=a=>col(a).filter(x=>x!==''&&!isNaN(x)).map(Number);
  const crit=a=>{if(a==null)throw'This formula needs a second part: what to match, in quotes.';const t=a.replace(/^"|"$/g,''),o=t.match(/^(>=|<=|>|<|<>)(.+)$/);if(!o)return x=>lc(x)===lc(t);const n=+o[2];return x=>x!==''&&({'>':+x>n,'<':+x<n,'>=':+x>=n,'<=':+x<=n,'<>':lc(x)!==lc(o[2])})[o[1]]};
  const sum=a=>a.reduce((x,y)=>x+y,0);
  switch(fn){case'SUM':return sum(nums(args[0]));case'AVG':{const n=nums(args[0]);return n.length?+(sum(n)/n.length).toFixed(2):0}
    case'MAX':return Math.max(0,...nums(args[0]));case'MIN':return Math.min(...nums(args[0]));case'COUNT':return col(args[0]).filter(x=>x!=='').length;
    case'COUNTIF':return col(args[0]).filter(crit(args[1])).length;
    case'SUMIF':{const c=crit(args[1]),v=col(args[2]);return sum(col(args[0]).map((x,n)=>c(x)?+v[n]||0:0))}}
  throw`This practice sheet knows SUM, AVG, MIN, MAX, COUNT, COUNTIF and SUMIF, not ${fn}.`;
}
// ---- Lab steps. Each op can check itself, do itself, and explain itself.
const eq=(a,b)=>lc(a)===lc(b), q=s=>`“${s}”`;
const OPS={
  add:{ok:(S,[n,g,p])=>{const i=it(S,n);return!!i.id&&(!g||eq(i.group,g))&&(!p||i.parent===it(S,p).id)},go:(S,[n,g,p])=>{const i=it(S,n);if(i.id){if(g)setv(S,i,'group',g)}else addItem(S,n,g,p?{parent:it(S,p).id,group:it(S,p).group}:C.addX?.(S))},
    how:([n,g,p])=>p?`Open ${q(p)}, type ${q(n)} in the ${C.v.sub} box and press Add.`:`Go to ${viewName(C.addView||C.views[0][0])}. ${g?`At the end of ${q(g)}, `:'At the bottom, '}type ${q(n)} in the add box and press Add.`},
  set:{ok:(S,[n,k,v])=>{const i=it(S,n);if(!i.id)return false;if(k==='tags')return i.tags.some(t=>eq(t,v));if(k==='dep'||k==='parent')return i[k]===(v?it(S,v).id:0);if(k==='start'||k==='due')return i[k]===day(v);return eq(i[k],v)},
    go:(S,[n,k,v])=>{const i=it(S,n);if(k==='tags'){if(!i.tags.includes(v))i.tags.push(v)}else setv(S,i,k,k==='dep'||k==='parent'?it(S,v).id:k==='start'||k==='due'?day(v):v)},
    how:([n,k,v])=>`Click ${q(n)} to open it. Next to ${lab(k)}, ${k==='tags'?`tick ${q(v)}`:k==='start'||k==='due'?`pick ${nice(day(v))}, 2027`:v===''?'choose the empty option':['points','budget','pct'].includes(k)?`type ${v}`:`choose ${q(v)}`}.`},
  untag:{ok:(S,[n,t])=>{const i=it(S,n);return!!i.id&&!i.tags.includes(t)},go:(S,[n,t])=>{const i=it(S,n);i.tags=i.tags.filter(x=>x!==t)},how:([n,t])=>`Open ${q(n)} and untick ${q(t)}.`},
  see:{ok:(S,a)=>OPS.set.ok(S,a),go(){},how:()=>''},
  chk:{ok:(S,[n,t])=>it(S,n).checks.some(c=>eq(c.t,t)),go:(S,[n,t])=>it(S,n).checks.push({t,d:false}),how:([n,t])=>`Open ${q(n)}. Under Checklist, type ${q(t)} and press Add.`},
  tick:{ok:(S,[n])=>{const c=it(S,n).checks;return c.length>0&&c.every(x=>x.d)},go:(S,[n])=>{const i=it(S,n);i.checks.forEach(c=>c.d=true);fire(S,i,'checklist')},how:([n])=>`Open ${q(n)} and tick every box in its checklist.`},
  say:{ok:(S,[n])=>it(S,n).comments.length>0,go:(S,[n])=>it(S,n).comments.push('Update posted.'),how:([n])=>`Open ${q(n)}. Type a sentence in the comment box at the bottom and press Post.`},
  grp:{ok:(S,[n])=>S.groups.some(g=>eq(g,n)),go:(S,[n])=>S.groups.push(n),how:([n])=>`Go to ${viewName(C.addView||C.views[0][0])}. Type ${q(n)} in the “New ${C.v.group}” box and press Add.`},
  view:{ok:(S,[v])=>S.view===v,go:(S,[v])=>S.view=v,how:([v])=>`Click the ${viewName(v)} tab at the top of the practice workspace.`},
  filter:{ok:(S,[f])=>['q','owner','status','tag'].every(k=>eq(S.filter[k]||'',f[k]||'')),go:(S,[f])=>S.filter={...f},how:([f])=>Object.keys(f).length?`Go to ${viewName(C.addView||C.views[0][0])}. In the filter row, ${Object.entries(f).map(([k,v])=>k==='q'?`type ${q(v)} in the search box`:`choose ${q(v)} under ${k==='tag'?lab('tags'):lab(k)}`).join(', then ')}. Leave the other filters empty.`:'Click “Clear filters” in the filter row.'},
  rule:{ok:(S,r)=>S.rules.some(x=>x[0]===r[0]&&(r[0]==='checklist'||eq(x[1],r[1]))&&x[2]===r[2]&&eq(x[3],r[3])),go:(S,r)=>S.rules.push([...r]),how:([t,v,a,to])=>`Open the ${viewName('auto')} tab. Set the first part to “${C.trigs[t]}${v?' '+v:''}” and the second part to “${C.acts[a]} ${to}”. Press “Turn on”.`},
  widget:{ok:(S,[w])=>S.widgets.includes(w),go:(S,[w])=>S.widgets.push(w),how:([w])=>`Open the ${viewName('dash')} tab and press the ${q('+ '+WID[w])} button.`},
  formula:{ok:(S,[f])=>{const F=f.match(/=(\w+)/)[1];return S.formulas.some(x=>new RegExp('^=\\s*'+F+'\\s*\\(','i').test(x.f)&&String(calc(S,x.f))===String(calc(S,f)))},go:(S,[f])=>S.formulas.push({n:'Result',f}),how:([f])=>`Open the ${viewName('calc')} tab. Give it any name, type ${f} and press Add.`},
  jql:{ok:(S,[f])=>{if(!S.query||S.query.err)return false;const a=jql(S,f).map(i=>i.id),b=S.query.ids;return a.join()===(/order by/i.test(f)?b:[...b].sort((x,y)=>x-y)).join()&&lc(S.query.q)!==''},go:(S,[f])=>S.query={q:f,ids:jql(S,f).map(i=>i.id)},how:([f])=>`Open the ${viewName('jql')} tab, type ${f} and press Search.`},
  save:{ok:(S,[n])=>S.saved.some(x=>eq(x.n,n)),go:(S,[n])=>S.saved.push({n,q:S.query?.q||''}),how:([n])=>`After searching, type ${q(n)} in “Save this filter as” and press Save.`},
  sprint:{ok:(S,[n])=>S.sprints.some(s=>eq(s.n,n)),go:(S,[n])=>S.sprints.push({n,st:'future',goal:''}),how:([n])=>`Open the Backlog tab. Type ${q(n)} in the “New sprint” box and press Create.`},
  goal:{ok:(S,[n])=>S.sprints.some(s=>eq(s.n,n)&&s.goal.trim().length>7),go:(S,[n])=>S.sprints.find(s=>eq(s.n,n)).goal='Customers can check out',how:([n])=>`In the Backlog tab, type one sentence in the goal box of ${q(n)}, then press Tab.`},
  start:{ok:(S,[n])=>S.sprints.some(s=>eq(s.n,n)&&s.st==='active'),go:(S,[n])=>startSprint(S,n),how:([n])=>`In the Backlog tab, press “Start sprint” beside ${q(n)}.`},
  finish:{ok:(S,[n])=>S.sprints.some(s=>eq(s.n,n)&&s.st==='closed'),go:(S,[n])=>endSprint(S,n),how:([n])=>`In the Backlog tab, press “Complete sprint” beside ${q(n)}.`},
  update:{ok:(S,[h])=>S.updates.some(u=>eq(u.h,h)&&u.t.trim().length>14),go:(S,[h])=>S.updates.unshift({h,t:'We are on schedule for the launch.'}),how:([h])=>`Open the ${viewName('upd')} tab, choose ${q(h)}, write a full sentence and press Post.`},
  tree:{ok:(S,[t,n,p])=>S.tree.some(x=>x.t===t&&eq(x.n,n)&&eq(x.p||'',p||'')),go:(S,[t,n,p])=>addTree(S,t,n,p),how:([t,n,p])=>`Open the ${viewName('tree')} tab. Choose ${q(t)}, type ${q(n)}${p?`, put it inside ${q(p)}`:''} and press Add.`},
  col:{ok:(S,[k])=>S.cols.includes(k),go:(S,[k])=>S.cols.push(k),how:([k])=>`Go to ${viewName('grid')}. In “Add a column”, choose ${q(lab(k))}.`},
  del:{ok:(S,[n])=>!it(S,n).id,go:(S,[n])=>S.items=S.items.filter(i=>!eq(i.name,n)),how:([n])=>`Open ${q(n)} and press “${C.v.del||'Delete'}” at the bottom.`},
  by:{ok:(S,[k])=>S.view==='board'&&S.groupBy===k,go:(S,[k])=>{S.view='board';S.groupBy=k},how:([k])=>`Go to ${viewName('board')} and change “Group by” to ${q(lab(k))}.`},
};
const WID={status:'Status chart',owner:'Workload by person',late:'Late and due soon',budget:'Budget total',progress:'Overall progress'};
const stepOk=(S,st)=>st.slice(1).every(([o,...a])=>OPS[o].ok(S,a));
const stepGo=(S,st)=>st.slice(1).forEach(([o,...a])=>{if(!OPS[o].ok(S,a))OPS[o].go(S,a)});
const stepHow=st=>st.slice(1).map(([o,...a])=>OPS[o].how(a)).filter(Boolean).join(' ');
function startSprint(S,n){if(S.sprints.some(s=>s.st==='active'))return'Finish the active sprint first.';const s=S.sprints.find(s=>eq(s.n,n));if(!S.items.some(i=>i.sprint===s.n))return'Add at least one work item to the sprint first.';s.st='active'}
function endSprint(S,n){const s=S.sprints.find(s=>eq(s.n,n));s.st='closed';let b=0;for(const i of S.items)if(i.sprint===s.n&&!isDone(i)){i.sprint='';b++}S.log.unshift(`${s.n} completed. ${b} unfinished item${b===1?'':'s'} went back to the backlog.`)}
function addTree(S,t,n,p){const par=S.tree.find(x=>eq(x.n,p||''));
  if(t!=='Space'&&!par)return'Choose where it goes: a '+(t==='Folder'?'Space.':'Space or a Folder.');
  if(t==='Folder'&&par.t!=='Space')return'A Folder has to sit inside a Space.';if(t==='List'&&par.t==='List')return'A List sits inside a Space or a Folder, not another List.';
  if(S.tree.some(x=>eq(x.n,n)))return'That name is already used.';
  S.tree.push({t,n,p:t==='Space'?'':par.n});if(t==='List')S.groups.push(n)}
