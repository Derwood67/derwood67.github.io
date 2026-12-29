/* Original soft jazz, made live in the browser. No recordings and no samples, so nothing to license.
   Jazz.play(), Jazz.pause(), Jazz.volume(0-1), Jazz.style(0-5), Jazz.air([...]), Jazz.chime(), Jazz.onnote = (who, strength) => {} */
{
const F=m=>440*Math.pow(2,(m-69)/12),rnd=(a,b)=>a+Math.random()*(b-a),pick=a=>a[Math.floor(Math.random()*a.length)];
/* chord: [bass note, piano voicing, notes that sound good over it] in F */
const C={F:[41,[57,60,64,67],[0,2,4,7,9]],Dm:[38,[53,57,60,64],[2,4,5,9,0]],Gm:[43,[53,57,58,62],[7,9,10,2,5]],C7:[36,[52,57,58,62],[0,2,4,9,10]],Am:[45,[55,60,64,67],[9,0,2,4,7]],D7:[38,[54,57,60,63],[2,3,6,9,0]],Cm:[36,[51,55,58,62],[0,2,3,7,10]],F7:[41,[51,55,57,62],[5,7,9,2,3]],Bb:[46,[50,53,57,60],[10,0,2,5,9]],Bbm:[46,[49,53,56,60],[10,0,1,5,8]],Eb7:[39,[49,53,55,60],[3,5,7,0,1]],C7b:[36,[52,55,58,61],[0,1,4,7,10]],A7:[45,[55,61,64,67],[9,1,4,7,10]],Eo:[40,[55,58,62,64],[4,7,10,2],6]};
const form=(A,B)=>[A,A,B,A].join(' ').split(' ').map(b=>b.split('+'));
/* six different tunes: each has its own chords, speed, key, lead instrument and feel */
const STYLE=[
{n:'Slow swing',bpm:74,sw:.64,key:0,lead:'vib',form:form('F Dm Gm C7 Am D7 Gm+C7 F','Cm F7 Bb Bbm+Eb7 Am D7 Gm C7b')},
{n:'Soft bossa',bpm:112,sw:.5,key:-2,lead:'guitar',oct:-12,feel:'bossa',form:form('Dm Dm Eo A7 Dm Dm Eo A7','Gm C7 F Bb Eo A7 Dm D7')},
{n:'Late ballad',bpm:56,sw:.62,key:3,lead:'horn',oct:-12,feel:'slow',form:form('Bb Bbm F D7 Gm C7 F C7','Am D7 Gm C7 Cm F7 Bb Bbm+Eb7')},
{n:'Morning stroll',bpm:96,sw:.66,key:5,lead:'flute',form:form('F F Bb Bb F D7 Gm C7','Bb Bbm F F7 Bb Bbm Am+D7 Gm+C7')},
{n:'Blue evening',bpm:66,sw:.66,key:-3,lead:'guitar',oct:-12,form:form('Dm Gm Dm D7 Gm Dm Eo+A7 Dm','Gm Gm Dm Dm Gm C7 Eo A7')},
{n:'Quiet piano',bpm:62,sw:.5,key:2,lead:'piano',feel:'solo',form:form('F Am Bb C7 F Am Bb Bbm','Dm Am Bb F Dm Am Gm C7')}];
const rooms=new WeakMap(); /* the echo and the brush noise are made once and shared by every tune */
function band(ctx,out){ /* builds the instruments on any audio context, so it can also be tested offline */
const mixr=ctx.createGain(),comp=ctx.createDynamicsCompressor(),warm=ctx.createBiquadFilter();comp.threshold.value=-20;comp.ratio.value=3;comp.attack.value=.01;comp.release.value=.25;warm.type='lowpass';warm.frequency.value=7500;mixr.connect(warm).connect(comp).connect(out);
if(!rooms.has(ctx)){const len=Math.floor(ctx.sampleRate*2.6),ir=ctx.createBuffer(2,len,ctx.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let l=0;for(let i=0;i<len;i++){l+=((Math.random()*2-1)-l)*.35;d[i]=l*Math.pow(1-i/len,3.2)}}
const nz=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;rooms.set(ctx,[ir,nz])}
const[ir,noise]=rooms.get(ctx);
const verb=ctx.createConvolver();verb.buffer=ir;const wet=ctx.createGain();wet.gain.value=.55;verb.connect(wet).connect(mixr);
const strip=(send,pan)=>{const g=ctx.createGain(),p=ctx.createStereoPanner(),s=ctx.createGain();p.pan.value=pan;s.gain.value=send;g.connect(p).connect(mixr);p.connect(s).connect(verb);return g};
const keys=strip(.35,-.18),bass=strip(.06,.05),vib=strip(.6,.28),drum=strip(.18,.1);
const osc=(t,f,type,g,dur)=>{const o=ctx.createOscillator();o.type=type;o.frequency.value=f;o.connect(g);o.start(t);o.stop(t+dur);return o};
return{
/* electric piano: one sine bending another, softer when played softly */
key(t,m,d,v){const f=F(m),g=ctx.createGain(),k=ctx.createGain(),o=ctx.createOscillator(),mod=ctx.createOscillator(),mg=ctx.createGain(),bell=ctx.createOscillator(),bg=ctx.createGain();o.frequency.value=f;mod.frequency.value=f;mg.gain.setValueAtTime(f*v*1.6,t);mg.gain.exponentialRampToValueAtTime(f*.05,t+.7);mod.connect(mg).connect(o.frequency);bell.frequency.value=f*7;bg.gain.setValueAtTime(v*.09,t);bg.gain.exponentialRampToValueAtTime(.0001,t+.22);bell.connect(bg).connect(g);o.connect(g);
g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.2,t+.012);g.gain.exponentialRampToValueAtTime(v*.09,t+Math.max(.1,d*.5));g.gain.setTargetAtTime(0,t+d,.12);k.gain.value=1;g.connect(k).connect(keys);const e=t+d+.8;for(const x of[o,mod,bell]){x.start(t);x.stop(e)}},
/* upright bass */
bass(t,m,d,v){const f=F(m),g=ctx.createGain(),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.Q.value=1.2;lp.frequency.setValueAtTime(900,t);lp.frequency.exponentialRampToValueAtTime(240,t+.25);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.38,t+.014);g.gain.exponentialRampToValueAtTime(v*.15,t+Math.max(.12,d*.7));g.gain.setTargetAtTime(0,t+d*.92,.06);lp.connect(g).connect(bass);const o=osc(t,f,'triangle',lp,d+.5);o.frequency.setValueAtTime(f*.985,t);o.frequency.linearRampToValueAtTime(f,t+.05);osc(t,f*2,'sine',lp,.35)},
/* vibraphone */
vib(t,m,d,v){const f=F(m),g=ctx.createGain(),tr=ctx.createGain(),l=ctx.createOscillator(),lg=ctx.createGain(),h=ctx.createGain();l.frequency.value=4.6;lg.gain.value=.22;tr.gain.value=.78;l.connect(lg).connect(tr.gain);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.24,t+.006);g.gain.exponentialRampToValueAtTime(.0008,t+d+1.7);h.gain.setValueAtTime(.32,t);h.gain.exponentialRampToValueAtTime(.001,t+.35);h.connect(g);osc(t,f*4,'sine',h,.5);osc(t,f,'sine',g,d+1.8);l.start(t);l.stop(t+d+1.8);g.connect(tr).connect(vib)},
/* soft nylon guitar */
guitar(t,m,d,v){const f=F(m),g=ctx.createGain(),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.Q.value=.8;lp.frequency.setValueAtTime(Math.min(5200,f*9),t);lp.frequency.exponentialRampToValueAtTime(f*1.8,t+.35);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.5,t+.005);g.gain.exponentialRampToValueAtTime(v*.12,t+.5);g.gain.exponentialRampToValueAtTime(.0008,t+d+.9);lp.connect(g).connect(vib);osc(t,f,'triangle',lp,d+1);const h=ctx.createGain();h.gain.value=.16;h.connect(lp);osc(t,f*1.002,'sawtooth',h,d+1)},
/* flute and mellow horn: they swell in, hold, and waver a little */
blow(t,m,d,v,o){const f=F(m),e=t+d+.4,g=ctx.createGain(),lp=ctx.createBiquadFilter(),l=ctx.createOscillator(),lg=ctx.createGain();lp.type='lowpass';lp.frequency.setValueAtTime(f*o.lo,t);lp.frequency.linearRampToValueAtTime(f*o.hi,t+.16);l.frequency.value=5;lg.gain.setValueAtTime(0,t);lg.gain.linearRampToValueAtTime(f*.006,t+.5);l.connect(lg);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*o.v,t+o.a);g.gain.setTargetAtTime(v*o.v*.75,t+o.a,.4);g.gain.setTargetAtTime(0,t+Math.max(d*.9,o.a+.02),.07);lp.connect(g).connect(vib);lg.connect(osc(t,f,o.w,lp,d+.4).frequency);l.start(t);l.stop(e);if(o.br){const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),n=ctx.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f*2;b.Q.value=2;n.gain.value=o.br;s.connect(b).connect(n).connect(g);s.start(t,Math.random());s.stop(t+Math.min(d,.9)+.4)}},
flute(t,m,d,v){this.blow(t,m,d,v,{w:'triangle',lo:1.5,hi:3,v:.3,a:.06,br:.16})},
horn(t,m,d,v){this.blow(t,m,d,v,{w:'sawtooth',lo:1.2,hi:3.2,v:.3,a:.07})},
piano(t,m,d,v){this.key(t,m,d,v*1.35)},
/* brushes, ride and hat: soft filtered noise */
hit(t,f,q,d,v,a=.004){const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noise;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(.0002,t+a+d);s.connect(b).connect(g).connect(drum);s.start(t,Math.random());s.stop(t+a+d+.05)},
air(lo,hi,vol,rate=0,depth=0){const s=ctx.createBufferSource(),h=ctx.createBiquadFilter(),l=ctx.createBiquadFilter(),g=ctx.createGain(),w=ctx.createGain();s.buffer=noise;s.loop=true;h.type='highpass';h.frequency.value=lo;l.type='lowpass';l.frequency.value=hi;g.gain.value=0;s.connect(h).connect(l).connect(w).connect(g).connect(ctx.destination);if(rate){const o=ctx.createOscillator(),d=ctx.createGain();o.frequency.value=rate;d.gain.value=depth;w.gain.value=1-depth;o.connect(d).connect(w.gain);o.start()}s.start();const set=v=>g.gain.setTargetAtTime(v?vol:0,ctx.currentTime,.8);set(airOut);return{set,stop(){set(false);setTimeout(()=>{try{s.stop()}catch(e){}},4000)}}},
noise}}
/* writes one bar of music */
function composer(){let last=74,rest=1,motif=null,walk=0;return(b,bar,t,S,say)=>{const q=60/S.bpm,at=x=>{const w=Math.floor(x),r=x-w;return t+(w+(r===.5?S.sw:r))*q},ch=S.form[bar%32],half=ch.length>1,cd=x=>C[ch[half&&x>=2?1:0]],nx=C[S.form[(bar+1)%32][0]],k=S.key,bossa=S.feel==='bossa',solo=S.feel==='solo',slow=solo||S.feel==='slow',j=()=>rnd(-.008,.012);
/* bass */
const low=m=>{while(m<33)m+=12;while(m>48)m-=12;return m},R=low(cd(0)[0]+k),R2=low(cd(2)[0]+k),fifth=low(half?R2:R+(cd(0)[3]||7));
const bs=(x,m,d,v)=>{b.bass(at(x)+j(),m,d*q,v);say(at(x),'bass',v)};
if(bossa){bs(0,R,1.4,.8);bs(1.5,fifth,.5,.55);bs(2,fifth,1.4,.75);bs(3.5,low(nx[0]+k),.5,.5)}
else if(!slow&&Math.random()<.38){const third=low(R+(cd(0)[2].includes((cd(0)[0]+4)%12)?4:3)),goal=low(nx[0]+k);bs(0,R,.95,.8);bs(1,half?R:third,.95,.65);bs(2,half?R2:fifth,.95,.72);bs(3,goal+(Math.random()<.5?1:-1),.9,.65)}
else{bs(0,R,1.9,.8);bs(2,fifth,1.7,.68);if(Math.random()<.35)bs(3.5,low(nx[0]+k)-1,.45,.45)}
/* piano */
const chord=(x,d,v)=>{cd(x)[1].forEach((m,i)=>b.key(at(x)+i*.011+j(),m+k,d*q,v*rnd(.85,1.05)));say(at(x),'piano',v)};
if(solo){[...cd(0)[1],cd(2)[1][2],cd(2)[1][1]].forEach((m,i)=>b.key(at(i*.5)+j(),m+k,1.6*q,rnd(.32,.42)));say(at(0),'piano',.5)}else if(slow){chord(0,3.4,.5);if(half)chord(2,1.7,.45)}else if(bossa){for(const x of pick([[0,1.5,3],[.5,2,3.5],[0,1.5,2.5]]))chord(x,.8,.42)}
else for(const[x,d]of half?[[0,1.6],[2,1.5]]:pick([[[0,3]],[[.5,1.2],[2.5,1.2]],[[0,1.3],[2.5,1]],[[1.5,2]],[[0,1.2],[1.5,2]]]))chord(x,d,.45);
/* melody on vibes: a phrase, then room to breathe; phrases come back so they sound like a tune */
if(bar%8===0&&bar%32!==8)motif=null;if(bar===0)rest=0;else if(bar%2===0)rest=bar%8===6?Math.random()<.3:Math.random()<.24;
if(!rest){const shapes=slow?[[0,2],[.5,1.5,3],[0,1.5]]:[[.5,1,1.5,3],[0,1.5,2.5],[1,1.5,2,2.5],[0,.5,1.5],[1.5,2,3]];const sh=motif&&Math.random()<.65?motif:(motif=pick(shapes));
sh.forEach((x,i)=>{const set=cd(x)[2],up=[];for(let m=66;m<=86;m++)if(set.includes(m%12))up.push(m);const near=up.filter(m=>Math.abs(m-last)<=(i?5:7)&&m!==last);last=near.length?pick(near.length>3&&(last>80||last<69)?near.filter(m=>last>80?m<last:m>last).concat(near[0]):near):76;const d=(sh[i+1]??3.8)-x,v=rnd(.45,.75)*(x%1?.85:1);b[S.lead](at(x)+j(),last+k+(S.oct||0),Math.min(d,1.6)*q,v);say(at(x),'vibes',v)})}
/* drums */
if(solo);else if(bossa){for(let x=0;x<4;x+=.5){b.hit(at(x),6800,.8,.05,x%1?.028:.045);say(at(x),'drums',.2)}for(const x of bar%2?[1,2.5]:[0,1.5,3])b.hit(at(x),1700,6,.05,.11)}
else{for(let x=0;x<4;x++){b.hit(at(x)-.02,3400,.6,q*.62,.03,q*.22);say(at(x),'drums',.3)}for(const x of[1,3])b.hit(at(x),7600,1.4,.06,.035);if(!slow)for(const x of[0,1,1.5,2,3,3.5])b.hit(at(x)+j(),8200,2.2,.32,x%1?.012:.02)}
return 4*q}}
let ctx,out,b,tb,gate=null,write,bar=0,when=0,tm=0,on=false,vol=.6,sty=0,air=null,airOut=true;const waits=new Set();
const J=window.Jazz={onnote:null,styles:STYLE.map(s=>s.n),band,composer,STYLE,
init(){if(ctx)return;ctx=new(window.AudioContext||window.webkitAudioContext)();out=ctx.createGain();out.gain.value=0;out.connect(ctx.destination);b=band(ctx,out);fresh()},
tick(){while(when<ctx.currentTime+2.2){const S=STYLE[sty];when+=write(tb,bar++,when,S,(t,w,v)=>{if(!J.onnote)return;const id=setTimeout(()=>{waits.delete(id);if(on)J.onnote(w,v)},Math.max(0,(t-ctx.currentTime)*1000));waits.add(id)})}},
play(){J.init();ctx.resume();if(on)return;on=true;if(when<ctx.currentTime)when=ctx.currentTime+.15;out.gain.cancelScheduledValues(0);out.gain.setTargetAtTime(vol,ctx.currentTime,.5);J.tick();tm=setInterval(J.tick,300)},
pause(){if(!on)return;on=false;clearInterval(tm);waits.forEach(clearTimeout);waits.clear();out.gain.setTargetAtTime(0,ctx.currentTime,.12);},
get on(){return on},get now(){return sty},volume(v){vol=v;if(ctx&&on)out.gain.setTargetAtTime(v,ctx.currentTime,.08)},
style(n){sty=n;if(ctx){fresh();if(on)J.tick()}},
/* background sound for each world: [low cut, high cut, loudness, waves per second, wave depth] */
air(a){J.init();if(air)air.stop();air=a?b.air(...a):null},airOn(v){airOut=v;if(air)air.set(v)},
chime(){J.init();ctx.resume();[79,84,88].forEach((m,i)=>b.vib(ctx.currentTime+.1+i*.42,m,2.4,.7))}};
/* Notes are lined up a few seconds ahead, so a new tune needs its own channel:
   the old channel fades out right away, with every note still waiting in it, and the new tune starts from the top. */
function fresh(){const old=gate;if(old){old.gain.setTargetAtTime(0,ctx.currentTime,.1);setTimeout(()=>old.disconnect(),1000)}
waits.forEach(clearTimeout);waits.clear();gate=ctx.createGain();gate.connect(out);tb=band(ctx,gate);write=composer();bar=0;when=ctx.currentTime+.3}
}
