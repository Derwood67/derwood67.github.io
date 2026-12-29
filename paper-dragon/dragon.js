/* The paper dragon, drawn in eight folds. dragonSVG(level, folds, animateLast) */
{
const HUE={1:['#4aa3df','Sky'],2:['#3fa45b','Leaf'],3:['#f0a818','Sun'],4:['#ea5a4a','Coral'],5:['#8a5bd0','Violet'],6:['#34436b','Midnight']};
const mix=(c,w,p)=>{const f=x=>[1,3,5].map(i=>parseInt(x.slice(i,i+2),16)),a=f(c),b=f(w);return'#'+a.map((v,i)=>Math.round(v+(b[i]-v)*p).toString(16).padStart(2,'0')).join('')};
const P=(pts,fill)=>`<polygon points="${pts.map(p=>p.map(n=>n.toFixed(1)).join(',')).join(' ')}" fill="${fill}" stroke="${fill}" stroke-width=".8" stroke-linejoin="round"/>`;
const fan=(ox,oy,a0,a1,n,len,c1,c2,c3)=>{let s='';for(let i=0;i<n;i++){const at=k=>{const t=(a0+(a1-a0)*k/n)*Math.PI/180,r=len(k/n)-(k%2?9:0);return[ox+r*Math.cos(t),oy+r*Math.sin(t)]};s+=P([[ox,oy],at(i),at(i+1)],i%2?c1:i%4===0?c2:c3)}return s};
const pleat=(top,bot,n,c1,c2)=>{let s='';for(let i=0;i<n;i++){const L=(l,k)=>{const t=k/n*(l.length-1),j=Math.min(l.length-2,Math.floor(t)),f=t-j;return[l[j][0]+(l[j+1][0]-l[j][0])*f,l[j][1]+(l[j+1][1]-l[j][1])*f]};const up=k=>{const p=L(top,k);return[p[0],p[1]-(k%2?6:0)]};s+=P([up(i),up(i+1),L(bot,i+1),L(bot,i)],i%2?c1:c2)}return s};
const STEPS=['Fold the body','Bend the neck','Pleat the belly','Open the far wing','Open the near wing','Curl the tail','Set the head','Draw the face'];
window.DRAGON={HUE,STEPS};
window.dragonSVG=(lv,folds,anim)=>{const c=HUE[lv][0],hi=mix(c,'#ffffff',.38),mid=mix(c,'#ffffff',.14),lo=mix(c,'#101828',.2),lo2=mix(c,'#101828',.38),cream='#fff3d6',cream2='#efd9a8';
const part=[
 [3,P([[252,392],[346,392],[352,196]],hi)+P([[346,392],[452,392],[352,196]],lo)+P([[346,392],[384,392],[352,196]],mid)],
 [2,P([[300,262],[352,196],[262,104],[232,128]],hi)+P([[352,196],[366,240],[318,250],[300,262],[326,222]],lo)+P([[262,104],[352,196],[300,190]],mid)],
 [4,pleat([[312,250],[286,310],[250,390]],[[336,262],[318,320],[296,392]],8,cream,cream2)],
 [0,fan(356,214,-168,-112,8,t=>150+70*Math.sin(t*2.6),lo2,lo,mix(c,'#101828',.28))],
 [5,fan(362,222,-96,-14,11,t=>232-70*t+22*Math.sin(t*5),lo,hi,mid)],
 [1,pleat([[420,348],[492,356],[540,328],[560,288],[556,240],[537,204]],[[440,392],[520,396],[588,352],[606,298],[590,238],[540,200]],12,lo,mid)],
 [6,P([[150,150],[246,84],[258,128]],hi)+P([[150,150],[258,128],[250,152],[196,166]],lo)+P([[246,84],[318,48],[258,112]],mid)+P([[258,128],[326,92],[262,116]],lo)],
 [7,'<path d="M208 122l24-10-4 13z" fill="#16202e"/><circle cx="168" cy="143" r="3" fill="#16202e"/>'],
];
const flat=folds===0?`<g class="new">${P([[300,120],[420,240],[300,360]],mid)+P([[300,120],[180,240],[300,360]],hi)}<path d="M300 120V360" stroke="${lo}" stroke-width="2" stroke-dasharray="6 6"/></g>`:'';
const o=part.map((p,i)=>({i,z:p[0],s:p[1]})).filter(p=>p.i<folds).sort((a,b)=>a.z-b.z);
return`<svg viewBox="108 -20 516 440" role="img" aria-label="${folds===0?'A flat square of paper':folds>=8?'A finished '+HUE[lv][1]+' paper dragon':'A paper dragon with '+folds+' of 8 folds done'}"><ellipse cx="370" cy="396" rx="${folds?210:130}" ry="13" fill="#00000030"/>${flat}${o.map(p=>`<g class="${anim&&p.i===folds-1?'new':''}">${p.s}</g>`).join('')}</svg>`};
}
