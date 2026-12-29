/* The musicians. Low-poly people whose hands go where the notes are: each one moves only when their own instrument plays. */
import {T,PI,mat,put,box,cyl,ball,group} from './kit.js?v=3';
const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z),UP=V(0,1,0),calm=matchMedia('(prefers-reduced-motion:reduce)').matches?0:1;
/* a stick between two points: arms, legs, drumsticks */
export const seg=(g,r1,r2,m,n=7)=>put(g,new T.CylinderGeometry(r2,r1,1,n),m);
const D=V();export const span=(o,a,b)=>{D.copy(b).sub(a);const l=D.length()||.001;o.position.copy(a).addScaledVector(D,.5);o.quaternion.setFromUnitVectors(UP,D.divideScalar(l));o.scale.y=l};
/* where the elbow or knee goes; if the hand can't reach, it stops as far out as the arm allows */
const bend=(a,b,l1,l2,pole,out)=>{const d=b.clone().sub(a);let L=d.length();const mx=(l1+l2)*.995;if(L>mx){d.multiplyScalar(mx/L);b.copy(a).add(d);L=mx}d.divideScalar(L);const x=(L*L+l1*l1-l2*l2)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),p=pole.clone().addScaledVector(d,-pole.dot(d)).normalize();return out.copy(a).addScaledVector(d,x).addScaledVector(p,h)};
/* people face +z. Their right hand is hand 0, on the -x side. */
export function person(g,x,y,z,ry,o){const root=group(g,x,y,z,ry),hip=o.sit||.87,skin=mat(o.skin),top=mat(o.top),leg=mat(o.legs),hair=mat(o.hair),sleeve=o.bare?skin:top;
const body=group(root,0,hip,0),head=group(body,0,.695,.015);
const ch=put(body,new T.CylinderGeometry(.175,.135,.44,10),top,0,.27,0);ch.scale.z=.66;const sh=ball(body,.12,top,0,.45,0,1);sh.scale.set(1.6,.62,.85);const pv=ball(body,.15,leg,0,.02,0,1);pv.scale.set(1,.62,.8);
if(o.vest){const v=put(body,new T.CylinderGeometry(.182,.145,.38,10,1,true,.35,2*PI-.7),mat(o.vest,{side:T.DoubleSide}),0,.26,0);v.scale.z=.7}
cyl(body,.05,.055,.14,skin,0,.56,0,8);
const f=ball(head,.125,skin,0,0,0,2);f.scale.set(.88,1.08,.94);const jaw=ball(head,.085,skin,0,-.07,.025,1);jaw.scale.set(.9,.75,.9);for(const s of[-1,1]){const e=ball(head,.026,skin,s*.11,-.005,0,0);e.scale.x=.6;box(head,.036,.009,.012,'#1c1210',s*.043,.014,.112,s*.25);box(head,.042,.01,.012,hair,s*.043,.047,.113,s*.25,0,-s*.12)}put(head,new T.ConeGeometry(.017,.045,5),skin,0,-.012,.122,-.25);const grin=(y,z)=>{const m=put(head,new T.TorusGeometry(.03,.0055,5,10,PI*.8),'#7a3a34',0,y+.028,z,0,0,PI*1.1);m.scale.y=.75};if(!o.beard)grin(-.062,.107);
if(o.glasses)for(const s of[-1,1])put(head,new T.TorusGeometry(.03,.005,5,12),'#17151c',s*.043,.012,.125);
if(o.beard){const b=ball(head,.088,hair,0,-.085,.03,1);b.scale.set(.96,.62,.92);grin(-.058,.114)}
({afro(){const a=ball(head,.185,hair,0,.075,-.045,1);a.scale.set(1.05,.95,.95)},
fade(){const a=ball(head,.124,hair,0,.045,-.02,1);a.scale.set(.9,.85,.95)},
locs(){const a=ball(head,.13,hair,0,.045,-.022,1);a.scale.set(.95,.88,.95);for(let i=0;i<9;i++){const q=PI*.98+i/8*PI*1.04;cyl(head,.016,.02,.24+.03*(i%2),hair,Math.cos(q)*.11,-.06,Math.sin(q)*.1-.02,5)}},
bun(){const a=ball(head,.128,hair,0,.04,-.022,1);a.scale.set(.93,.88,.95);ball(head,.07,hair,0,.155,-.06,1)},
hat(){const a=ball(head,.12,hair,0,.01,-.025,1);a.scale.set(.9,.9,.95);cyl(head,.19,.19,.014,o.hat,0,.075,0,16,-.08);cyl(head,.1,.122,.11,o.hat,0,.13,-.005,12,-.08);cyl(head,.124,.126,.028,o.band||'#1d1a22',0,.092,0,12,-.08)}})[o.do]();
if(o.earrings)for(const s of[-1,1])put(head,new T.TorusGeometry(.018,.004,5,10),mat('#e7c46a',{emissive:'#e7c46a',emissiveIntensity:.3}),s*.115,-.05,.005);
/* legs stay put */
const st=!!o.sit,foot=o.feet||[[-.13,.05,st?.42:.03],[.13,.05,st?.42:.07]];foot.forEach((p,i)=>{const s=i?1:-1,a=V(s*.085,hip-.02,0),b=V(...p),k=V();bend(a,b,.43,.42,V(s*(o.spread||.1),st?1:0,1),k);span(seg(root,.082,.06,leg),a,k);span(seg(root,.06,.042,leg),k,b);ball(root,.06,leg,k.x,k.y,k.z,1);const sh=box(root,.085,.07,.23,o.shoes||'#1f1a1c',b.x,.035,b.z+.05)});
const arm=[-1,1].map(s=>({s,u:seg(root,.05,.04,sleeve),l:seg(root,.038,.029,o.long?top:skin),el:ball(root,.041,sleeve,0,0,0,1),h:ball(root,.043,skin,0,0,0,1),at:V(s*.2,hip,.2),to:V(s*.2,hip,.2),e:V(),sh:V()}));arm.forEach(a=>a.h.scale.set(.9,.8,1.25));
const me={root,body,head,arm,ph:Math.random()*6,hit:[0,0],
/* a spot measured from the hips, moving with the body */
on:(x,y,z)=>V(x,y,z).applyEuler(body.rotation).add(body.position),
reach(i,p,fast=14){arm[i].to.copy(p);arm[i].k=fast},
update(t,dt,groove=1){const q=calm*groove;me.ph+=dt*2.4;body.rotation.set((o.lean||0)+Math.sin(me.ph)*.018*q,Math.sin(me.ph*.5)*.05*q,Math.sin(me.ph*.5+1)*.025*q);head.rotation.x=(o.nod||0)+Math.sin(me.ph)*.06*q;head.rotation.z=Math.sin(me.ph*.5)*.05*q;ch.scale.x=1+Math.sin(t*1.5+me.ph*.1)*.008;
for(const a of arm){a.sh.set(a.s*.185,.45,0).applyEuler(body.rotation).add(body.position);a.at.lerp(a.to,1-Math.exp(-dt*(a.k||14)));bend(a.sh,a.at,.3,.29,V(a.s*.7,-1,-.35),a.e);span(a.u,a.sh,a.e);span(a.l,a.e,a.at);a.el.position.copy(a.e);a.h.position.copy(a.at)}
me.hit[0]=Math.max(0,me.hit[0]-dt*5);me.hit[1]=Math.max(0,me.hit[1]-dt*5)}};
for(let i=0;i<30;i++)me.update(0,.05,0);return me}

/* four bands' worth of clothes: one for each stage */
const S=['#8a5638','#a86d47','#70452f','#c08a62'],FIT=[
{piano:{top:'#c4553f',legs:'#2b2f4a'},bass:{top:'#e6dcc6',vest:'#3a4468',legs:'#2a2d40',hat:'#7a5a40'},drums:{top:'#2f7f86',legs:'#33303d'},lead:{top:'#e0a63c',legs:'#46324e'}},
{piano:{top:'#f0e2c6',legs:'#b98a5b'},bass:{top:'#2b8a94',legs:'#d9c7a2',hat:'#ecd9ae',band:'#c4553f'},drums:{top:'#e2654a',legs:'#5b7386'},lead:{top:'#7b4a86',legs:'#ead9b8'}},
{piano:{top:'#7d2f4d',legs:'#1f1d2a'},bass:{top:'#e9e2d6',vest:'#24243a',legs:'#24243a',hat:'#24243a',band:'#d9a441'},drums:{top:'#4a688a',legs:'#26242f'},lead:{top:'#d9a441',legs:'#2a2438'}},
{piano:{top:'#6d8f7a',legs:'#ece2cf'},bass:{top:'#f4ebdc',vest:'#8a6a4c',legs:'#5b4a3f',hat:'#cdb48a'},drums:{top:'#d98a9a',legs:'#4a5560'},lead:{top:'#41707a',legs:'#efe3d0'}}];
const WHO={piano:{skin:S[1],hair:'#1d1412',do:'afro',earrings:1,sit:.6,lean:.13,nod:.16,long:1},bass:{skin:S[2],hair:'#8f8a86',do:'hat',beard:1,glasses:1,long:1,nod:.08},drums:{skin:S[0],hair:'#17110f',do:'locs',sit:.6,lean:.06,nod:.08,spread:.9,feet:[[-.3,.05,.42],[.3,.05,.42]]},lead:{skin:S[3],hair:'#2a1a14',do:'bun',earrings:1,long:1,nod:.06}};
const cast=(k,n)=>({...WHO[k],...FIT[n%4][k]});

/* at the keys. keyZ: how far the keys are in front of the player. */
export function pianist(g,x,z,n,o={}){const p=person(g,x,0,z,PI,{...cast('piano',n),...o}),ky=o.keyY||.945,kz=o.keyZ||.53,home=[-.24,.2],px=[...home];let side=0;
return{p,note(v,lead){const i=lead?0:side^=1;const c=lead?-.36:home[i];px[i]=c+(Math.random()-.5)*(lead?.32:.2);p.hit[i]=1;if(!lead){p.hit[1-i]=.8;px[1-i]=home[1-i]+(Math.random()-.5)*.14}},update(t,dt,on){for(const i of[0,1])on?p.reach(i,V(px[i],ky+.055*(1-p.hit[i])*calm,kz),16):p.reach(i,V(i?.12:-.12,.72,.24),3);p.update(t,dt,on?1:.35)}}}
export function bassist(g,n){const p=person(g,-.31,0,-.2,.55,cast('bass',n)),inv=q=>p.root.worldToLocal(g.localToWorld(q));let ny=1.6;
return{p,note(){p.hit[0]=1;ny=1.42+Math.random()*.4},update(t,dt,on){g.updateWorldMatrix(true,true);const h=p.hit[0];p.reach(0,on?inv(V(-.045+.05*h*calm,1.13-.02*h,.27)):V(-.24,.86,.1),on?20:3);p.reach(1,inv(V(.03,on?ny:1.5,.22)),9);p.update(t,dt,on?1:.35)}}}
export function drummer(g,n){const p=person(g,0,0,-.72,0,cast('drums',n)),st=[0,1].map(()=>seg(p.root,.011,.008,'#e8cf9e',5)),tip=V();let b=0;
return{p,note(v){p.hit[0]=1;if(b++%2||v<.25)p.hit[1]=1},update(t,dt,on){const a=p.hit[0]*calm,c=p.hit[1]*calm;p.reach(0,on?V(-.33,1.0+.09*(1-a),.36):V(-.16,.74,.27),on?18:3);p.reach(1,on?V(.22+Math.sin(t*2.2)*.05*calm,.86+.05*(1-c),.32+Math.cos(t*2.2)*.03*calm):V(.16,.74,.27),on?16:3);p.update(t,dt,on?1:.35);
const A=p.arm;span(st[0],A[0].at,on?tip.set(-.52,1.14+.1*(1-a),.62):tip.copy(A[0].at).add(V(.12,.0,.3)));span(st[1],A[1].at,on?tip.set(A[1].at.x+.13,.76+.05*(1-c),.56):tip.copy(A[1].at).add(V(-.12,.02,.3)))}}}
/* the lead player picks up whatever the tune calls for */
export function leader(g,n,vibes){const p=person(g,0,0,-.4,0,cast('lead',n)),brass=mat('#e2b04a',{emissive:'#a8741e',emissiveIntensity:.35}),silver=mat('#dfe3ea',{emissive:'#8d93a3',emissiveIntensity:.35});
const G=group(p.body,-.07,.13,.19);G.rotation.z=.34;{const s=new T.Shape();s.moveTo(-.2,0);s.bezierCurveTo(-.2,.19,0,.15,.05,.09);s.bezierCurveTo(.1,.14,.21,.12,.21,0);s.bezierCurveTo(.21,-.12,.1,-.14,.05,-.09);s.bezierCurveTo(0,-.15,-.2,-.19,-.2,0);put(G,new T.ExtrudeGeometry(s,{depth:.075,bevelEnabled:false}),'#c9803f',0,0,-.04);cyl(G,.042,.042,.006,'#2a1712',.07,0,.038,14,PI/2);box(G,.5,.04,.025,'#4a2c1e',.42,0,.035);box(G,.1,.058,.02,'#3a2218',.71,0,.03);box(G,.02,.09,.012,'#3a2218',-.09,0,.042);for(const y of[-.01,0,.01])box(G,.76,.0025,.0025,'#f4ead2',.28,y,.052)}
const H=group(p.body,0,.628,.14);cyl(H,.011,.011,.46,brass,0,0,.23,8,PI/2);put(H,new T.CylinderGeometry(.075,.014,.17,14,1,true),mat('#e2b04a',{emissive:'#a8741e',emissiveIntensity:.35,side:T.DoubleSide}),0,0,.51,PI/2);const lp=put(H,new T.TorusGeometry(.045,.01,6,16),brass,0,-.045,.24,0,PI/2);lp.scale.x=1.9;for(let i=0;i<3;i++){cyl(H,.014,.014,.1,brass,0,-.03,.2+i*.035,8);cyl(H,.01,.01,.02,'#f4ead2',0,.035,.2+i*.035,8)}
const F=group(p.body,.05,.63,.15);cyl(F,.011,.011,.64,silver,-.3,-.01,.02,8,0,.06,PI/2);for(let i=0;i<8;i++)cyl(F,.009,.009,.01,'#fff',-.2-i*.045,.004,.026,6);
const ml=[0,1].map(()=>[seg(p.root,.008,.008,'#d8b98a',5),ball(p.root,.026,'#c4553f',0,0,0,1)]),mx=[-.25,.2],tip=V();let kind='',i=0;
const set=k=>{if(k===kind)return;kind=k;G.visible=k==='guitar';H.visible=k==='horn';F.visible=k==='flute';const v=k==='vib'||k==='piano';vibes.visible=v;ml.forEach(m=>m.forEach(o=>o.visible=v))};set('vib');let gx=.4;
return{p,set,note(){i^=1;p.hit[i]=1;mx[i]=(i?.05:-.5)+Math.random()*.45;gx=.32+Math.random()*.24},update(t,dt,on){const h=Math.max(...p.hit)*calm,w=on&&kind!=='piano';
if(kind==='guitar'){const L=(x,y,z)=>{const c=Math.cos(.34),s=Math.sin(.34);return p.on(-.07+x*c-y*s,.13+x*s+y*c,.19+z)};p.reach(0,L(.03,w?.035-.07*h:.02,.075),20);p.reach(1,L(w?gx:.35,-.03,.05),10)}
else if(kind==='horn'){H.rotation.x=.1-(w?.16*h:0);p.reach(0,p.on(-.035,.628+.02*h,.37),12);p.reach(1,p.on(.045,.575,.35),12)}
else if(kind==='flute'){p.reach(0,p.on(-.38,.603+.012*h,.18),12);p.reach(1,p.on(-.12,.608-.012*h,.21),12)}
else for(const j of[0,1])p.reach(j,w?V(mx[j]*.75,1.03+.1*(1-p.hit[j])*calm,.22):V(j?.17:-.17,1.0,.2),w?15:3);
p.update(t,dt,on?1:.35);if(ml[0][0].visible)ml.forEach(([s,b],j)=>{const a=p.arm[j].at;tip.set(w?mx[j]:a.x*.6,w?.9+.13*(1-p.hit[j])*calm:.96,w?.42:.42);span(s,a,tip);b.position.copy(tip)})}}}
