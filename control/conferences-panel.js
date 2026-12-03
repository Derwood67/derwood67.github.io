/* ---------- Parent conferences panel (Control Center) ----------
   Sign-ups arrive by email (FormSubmit). Here the teacher marks times taken so parents can't pick them.
   Taken times are saved to /classgate.json as confBooked. Each sign-up email has a "Mark this time taken"
   link to /control/#confbook=YYYY-MM-DDTHH:MM, which marks it here in one tap. */
(function(){var P=document.getElementById("conf"),GA=window.GateAdmin,CF=window.CONF;if(!P||!GA||!CF)return;
  var C={loaded:false,list:[],saved:"[]",busy:false,msg:"",bad:false};
  function esc(s){return String(s==null?"":s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
  function toast(t){var e=document.getElementById("toast");if(!e)return;e.textContent=t;e.classList.add("on");setTimeout(function(){e.classList.remove("on")},2600)}
  function pad(n){return String(n).padStart(2,"0")}
  var MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"],WD=["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
  function vk(k){return typeof k==="string"&&/^\d{4}-\d\d-\d\dT\d\d:\d\d$/.test(k)}
  function t12(h){var a=h.split(":").map(Number);return ((a[0]+11)%12+1)+":"+pad(a[1])}
  function days(){var out=[],a=CF.first.split("-").map(Number),b=CF.last.split("-").map(Number),t=Date.UTC(a[0],a[1]-1,a[2]),end=Date.UTC(b[0],b[1]-1,b[2]);
    while(t<=end){var d=new Date(t),w=d.getUTCDay();if(w>0&&w<6)out.push({iso:d.getUTCFullYear()+"-"+pad(d.getUTCMonth()+1)+"-"+pad(d.getUTCDate()),lab:WD[w]+", "+MON[d.getUTCMonth()]+" "+d.getUTCDate()});t+=864e5}return out}
  function label(k){var p=k.split("T"),a=p[0].split("-").map(Number),w=new Date(Date.UTC(a[0],a[1]-1,a[2])).getUTCDay();return WD[w]+", "+MON[a[1]-1]+" "+a[2]+" at "+t12(p[1])+" PM"}
  function nowNY(){try{var o={};new Intl.DateTimeFormat("en-US",{timeZone:"America/New_York",year:"numeric",month:"2-digit",day:"2-digit",hour:"2-digit",minute:"2-digit",hourCycle:"h23"}).formatToParts(new Date()).forEach(function(x){o[x.type]=x.value});return o.year+"-"+o.month+"-"+o.day+"T"+o.hour+":"+o.minute}catch(e){return ""}}
  var DAYS=days();
  function dirty(){return JSON.stringify(C.list.slice().sort())!==C.saved}

  function draw(){var now=nowNY(),up=C.list.filter(function(k){return k>now}).length;
    var h='<div class="mrow"><h2>Parent conferences</h2>'+(C.loaded?'<span class="tag lk-open">'+up+' taken</span>':'')+'<div class="links"><a class="btn gh" href="/conferences/" target="_blank" rel="noopener">Sign-up page ↗</a><button class="btn gh" type="button" id="cfLink">Copy parent link</button><a class="btn gh" href="/conferences/#test" target="_blank" rel="noopener">Turn on email / send test ↗</a></div></div>';
    h+='<p class="note" style="margin:0 0 8px">Sign-ups come to <b>'+esc(CF.email)+'</b> by email. Each email has a <b>“Mark this time taken”</b> link: tap it and that time is blocked for other parents. You can also tap times below, then press <b>Save</b>.</p>';
    if(!C.loaded){P.innerHTML=h+'<p class="note">Loading…</p>';return}
    h+='<div style="overflow-x:auto"><table style="border-collapse:collapse;font-size:14.5px"><tbody>'+DAYS.map(function(d){
      return '<tr style="border-bottom:1px solid var(--line)"><td style="padding:6px 10px 6px 0;white-space:nowrap;font-weight:600">'+d.lab+'</td>'+CF.times.map(function(t){var k=d.iso+"T"+t,on=C.list.indexOf(k)>=0,past=k<=now;
        return '<td style="padding:4px"><button type="button" class="cfT" data-k="'+k+'" aria-pressed="'+on+'" style="font:inherit;font-size:14px;min-width:84px;padding:7px 8px;border-radius:8px;cursor:pointer;border:2px solid '+(on?'#d9452b':'var(--line)')+';background:'+(on?'#fde9e4':'transparent')+';color:inherit;'+(past?'opacity:.45':'')+'">'+t12(t)+(on?' · Taken':'')+'</button></td>'}).join('')+'</tr>'}).join('')+'</tbody></table></div>';
    h+='<div class="links" style="margin-top:8px"><button class="btn pri" type="button" id="cfSave" '+(dirty()&&!C.busy?'':'disabled')+'>'+(C.busy?'Saving…':'Save')+'</button><span class="note" id="cfMsg" style="font-weight:600;'+(C.bad?'color:#a83226':'')+'">'+esc(C.msg)+'</span></div>';
    P.innerHTML=h}

  function save(){if(!GA.hasKey()){C.msg="This computer needs your GitHub key to save. Add it on the “Class list, blocked names & GitHub key” page, then try again.";C.bad=true;draw();return Promise.resolve(false)}
    C.busy=true;C.msg="";draw();var want=C.list.slice().sort();
    return GA.load().then(function(g){g=g||{};g.confBooked=want;return GA.save(g)}).then(function(){C.busy=false;C.saved=JSON.stringify(want);C.bad=false;C.msg="Saved. Parents see it in about a minute.";
      if(window.EC_CONFB_SAVED)window.EC_CONFB_SAVED(want);draw();return true},function(){C.busy=false;C.bad=true;C.msg="Saving failed. Check your GitHub key and internet, then press Save again.";draw();return false})}

  P.addEventListener("click",function(e){var t=e.target.closest("button");if(!t)return;
    if(t.id==="cfLink"){var v=location.origin+"/conferences/";(navigator.clipboard?navigator.clipboard.writeText(v):Promise.reject()).then(function(){toast("Parent link copied")},function(){window.prompt("Copy this link:",v)})}
    if(t.id==="cfSave")save();
    if(t.classList.contains("cfT")){var k=t.dataset.k,i=C.list.indexOf(k);if(i>=0)C.list.splice(i,1);else C.list.push(k);C.msg="";draw()}});

  /* one-tap link from a sign-up email: /control/#confbook=2026-12-08T14:30 */
  function fromEmail(){var m=/^#confbook=(\d{4}-\d\d-\d\dT\d\d:\d\d)$/.exec(location.hash);if(!m||!C.loaded)return;var k=m[1];
    history.replaceState(null,"",location.pathname+location.search+"#conf");setTimeout(function(){P.scrollIntoView({block:"start"})},300);
    if(C.list.indexOf(k)>=0){C.msg=label(k)+" is already marked taken.";C.bad=false;draw();return}
    C.list.push(k);save().then(function(ok){if(ok){C.msg="✓ "+label(k)+" is now marked taken.";draw();toast("Time marked taken")}})}

  GA.load().then(function(j){C.list=((j&&j.confBooked)||[]).filter(vk);C.saved=JSON.stringify(C.list.slice().sort());C.loaded=true;draw();fromEmail()},function(){C.loaded=true;draw();fromEmail()});
  window.addEventListener("hashchange",fromEmail);
  if(location.hash==="#conf"||location.hash.indexOf("#confbook=")===0)setTimeout(function(){P.scrollIntoView({block:"start"})},300);
  draw();
})();
