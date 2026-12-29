import {T} from './kit.js?v=3';
import {WORLDS} from './worlds.js?v=3';
const $=s=>document.querySelector(s),still=matchMedia('(prefers-reduced-motion:reduce)').matches,esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
let ren=null,cam,scene,w=null,def=null,view=0,yaw=0,pitch=0,ty=0,tp=0,from=null,go=1,last=0,raf=0,t=0,min=5,end=0,tick=0,rel=null,relT=0,br=0,home=true,keys={};
const V=(a)=>new T.Vector3(...a),pos=new T.Vector3(),look=new T.Vector3();
try{ren=new T.WebGLRenderer({canvas:$('#v'),antialias:true,powerPreference:'high-performance'})}catch(e){}
cam=new T.PerspectiveCamera(58,1,.05,900);
const size=()=>{if(!ren)return;ren.setPixelRatio(Math.min(1.5,devicePixelRatio||1));const c=$('#v'),W=c.clientWidth||innerWidth,H=c.clientHeight||innerHeight;ren.setSize(W,H,false);cam.aspect=W/H;cam.fov=cam.aspect<.8?74:58;cam.updateProjectionMatrix()};
$('#five').innerHTML=WORLDS.map(o=>`<button data-w="${o.id}" style="background-image:url(shots/${o.id}.jpg?v=3)!important"><span><strong>${o.name}</strong>${o.line}</span></button>`).join('');
let sayT=0;const say=(s,ms=4200)=>{$('#say').textContent=s;$('#say').classList.add('on');clearTimeout(sayT);sayT=setTimeout(()=>$('#say').classList.remove('on'),ms)};
function free(){if(!scene)return;scene.traverse(o=>{if(o.geometry)o.geometry.dispose();if(o.isInstancedMesh)o.dispose()});scene=null;w=null;rel=null}
/* each world opens with its own tune; Next tune goes on from there */
const TUNE={lake:'Late ballad',beach:'Soft bossa',roof:'Slow swing',cabin:'Quiet piano',garden:'Morning stroll'};
function enter(id,quiet){def=WORLDS.find(o=>o.id===id)||WORLDS[0];free();home=false;$('#start').hidden=true;$('#top').hidden=$('#hud').hidden=false;scrollTo(0,0);
if(!ren){say('This computer can’t show 3D, but the music still plays.',9000)}else{scene=new T.Scene();w=def.make(scene);w.note=w.note||(()=>{});seat(0,true);size();last=performance.now();cancelAnimationFrame(raf);raf=requestAnimationFrame(frame)}
if(!quiet){Jazz.onnote=(k,v)=>w&&w.note(k,v);try{Jazz.style(Math.max(0,Jazz.styles.indexOf(TUNE[def.id])));Jazz.play();Jazz.air(def.air)}catch(e){say('The music couldn’t start on this computer.')}music();clock(min);say(`${def.name}. Drag to look around.`)}
try{history.replaceState(null,'','?w='+def.id)}catch(e){}if(!quiet)$('#v').focus({preventScroll:true})}
function leave(){home=true;free();cancelAnimationFrame(raf);Jazz.pause();Jazz.air(null);stopClock();breathe(false);$('#card').hidden=true;$('#start').hidden=false;$('#top').hidden=$('#hud').hidden=true;try{history.replaceState(null,'',location.pathname)}catch(e){}$(`[data-w=${def.id}]`).focus()}
function seat(n,snap){view=(n+w.views.length)%w.views.length;const[,p,l]=w.views[view];from=snap||still?null:[pos.clone(),look.clone()];go=from?0:1;pos.p=V(p);look.p=V(l);if(!from){pos.copy(pos.p);look.copy(look.p)}ty=tp=0;if(still||snap)yaw=pitch=0}
function frame(now){raf=requestAnimationFrame(frame);if(!w)return;const dt=Math.min(.05,(now-last)/1000);last=now;t+=dt;
if(go<1){go=Math.min(1,go+dt/2.6);const e=go*go*(3-2*go);pos.lerpVectors(from[0],pos.p,e);look.lerpVectors(from[1],look.p,e)}
ty+=((keys.ArrowLeft?1:0)-(keys.ArrowRight?1:0))*dt*.9;tp+=((keys.ArrowUp?1:0)-(keys.ArrowDown?1:0))*dt*.6;ty=Math.max(-2.6,Math.min(2.6,ty));tp=Math.max(-.5,Math.min(.7,tp));const k=1-Math.exp(-dt*6);yaw+=(ty-yaw)*k;pitch+=(tp-pitch)*k;
cam.position.copy(pos);if(!still)cam.position.y+=Math.sin(t*.7)*.018;const d=look.clone().sub(pos),b=Math.atan2(-d.x,-d.z)+yaw+(still?0:Math.sin(t*.13)*.02),a=Math.atan2(d.y,Math.hypot(d.x,d.z))+pitch;cam.rotation.set(a,b,0,'YXZ');
w.update(t,dt,Jazz.on);if(rel){relT+=dt;if(rel(relT))rel=null}ren.render(scene,cam)}
/* looking around, and tapping the water */
{const c=$('#v');let h=null,moved=0;c.onpointerdown=e=>{h=[e.clientX,e.clientY];moved=0;c.setPointerCapture(e.pointerId)};c.onpointermove=e=>{if(!h)return;const x=e.clientX-h[0],y=e.clientY-h[1];moved+=Math.abs(x)+Math.abs(y);ty+=x*.0032;tp+=y*.0026;h=[e.clientX,e.clientY]};
c.onpointerup=e=>{if(h&&moved<7&&w&&w.tap){const r=new T.Raycaster();const q=c.getBoundingClientRect();r.setFromCamera(new T.Vector2((e.clientX-q.left)/q.width*2-1,1-(e.clientY-q.top)/q.height*2),cam);const p=new T.Vector3();if(r.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),.1),p)&&p.distanceTo(cam.position)<70)w.tap(p)}h=null};c.onpointercancel=()=>h=null;
c.onkeydown=e=>{if(/^Arrow/.test(e.key)){keys[e.key]=1;e.preventDefault()}};c.onkeyup=e=>delete keys[e.key];c.onblur=()=>keys={}}
/* timer */
const stopClock=()=>{clearInterval(tick);tick=0;end=0;$('#left').hidden=true};
function clock(m){stopClock();if(!m)return;end=Date.now()+m*6e4;const f=()=>{const s=Math.max(0,Math.ceil((end-Date.now())/1000));$('#left').textContent=Math.floor(s/60)+':'+String(s%60).padStart(2,'0');if(!s){stopClock();over()}};$('#left').hidden=false;f();tick=setInterval(f,500)}
function dialog(h){const c=$('#card');c.innerHTML=h;c.hidden=false;(c.querySelector('textarea')||c.querySelector('button')).focus()}
const shut=()=>{$('#card').hidden=true;$('#v').focus({preventScroll:true})};
function over(){breathe(false);if(Jazz.on)Jazz.volume($('#vol').value/250);Jazz.chime();dialog('<h2 id="ct">Your break is done</h2><p>Stay a little longer, or head back when you’re ready.</p><div class="r"><button class="go" data-a="more">2 more minutes</button><button data-a="stay">Turn off the timer</button><button data-a="home">I’m ready to go back</button></div>')}
/* breathing: in for 4, out for 6, eight times */
let bT=0;function breathe(on){br=on?1:0;clearTimeout(bT);$('#br').hidden=!on;$('[data-a=breathe]').setAttribute('aria-pressed',!!on);if(!on)return;const i=$('#br i'),b=$('#br b');let n=0;const step=inn=>{if(!br)return;if(n>=16){breathe(false);say('Nice. Eight slow breaths.');return}n++;b.textContent=inn?'Breathe in':'Breathe out';i.style.transition=still?'none':`transform ${inn?4:6}s ease-in-out`;requestAnimationFrame(()=>i.style.transform=`scale(${inn?1.35:.55})`);bT=setTimeout(()=>step(!inn),inn?4000:6000)};step(true)}
function music(){const b=$('[data-a=music]');b.setAttribute('aria-pressed',Jazz.on);b.textContent=Jazz.on?'Music on':'Music off'}
let airOn=true;
$('#app').onclick=e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.m!==undefined){min=+d.m;document.querySelectorAll('[data-m]').forEach(x=>x.setAttribute('aria-pressed',x===b));return}if(d.w)return enter(d.w);
({home:leave,view(){if(!w)return;seat(view+1);say(w.views[view][0])},band(){if(!w)return;seat(w.views.length-1);say(w.views[view][0])},breathe(){breathe(!br)},music(){Jazz.on?Jazz.pause():Jazz.play();music()},tune(){const n=(Jazz.now+1)%Jazz.styles.length;Jazz.style(n);if(!Jazz.on){Jazz.play();music()}say('Now playing: '+Jazz.styles[n])},air(){airOn=!airOn;Jazz.airOn(airOn);b.setAttribute('aria-pressed',airOn)},
let(){dialog(`<h2 id="ct">Let something go</h2><label for="tx">Write one thing you want to put down for now. Nobody sees it, and it isn’t saved.</label><textarea id="tx" maxlength="110"></textarea><div class="r"><button class="go" data-a="send">${esc(def.let)}</button><button data-a="shut">Never mind</button></div>`)},
send(){const v=$('#tx').value.trim();if(!v)return $('#tx').focus();shut();if(!w)return say(def.done);if(rel)while(!rel(relT+=1));seat(0);const run=()=>{if(!w)return;relT=0;rel=w.release(v);const id=def.id;setTimeout(()=>{if(!home&&def.id===id)say(def.done,5000)},def.id==='beach'?11500:9000)};setTimeout(run,still?100:1500)},shut,
more(){Jazz.volume($('#vol').value/100);clock(2);shut()},stay(){Jazz.volume($('#vol').value/100);shut()}})[d.a]?.()};
$('#card').onkeydown=e=>{if(e.key==='Escape'){Jazz.volume($('#vol').value/100);shut()}if(e.key==='Tab'){const f=[...$('#card').querySelectorAll('button,textarea')],i=f.indexOf(document.activeElement);if(e.shiftKey&&i===0){f.at(-1).focus();e.preventDefault()}else if(!e.shiftKey&&i===f.length-1){f[0].focus();e.preventDefault()}}};
$('#vol').oninput=e=>Jazz.volume(e.target.value/100);
addEventListener('resize',size);document.addEventListener('visibilitychange',()=>{last=performance.now()});
if(document.fonts)document.fonts.load('600 40px "Josefin Sans"').catch(()=>{});
/* a link can point at one world; the person still clicks once so the browser lets music play */
const U=new URLSearchParams(location.search).get('w');if(U&&WORLDS.some(o=>o.id===U)){const b=$(`[data-w=${U}]`);b.focus();b.scrollIntoView({block:'center'})}
window.Break={enter,seat:n=>seat(n,true),get w(){return w},get ren(){return ren},ready:true};
