(()=>{
// Your focus wall: a word cloud of what you focused on, sized by time, sessions or the days you came back
const mk=(tag,cls,parent,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;parent&&parent.append(e);return e};
const COL=['#2f5d3a','#c2620f','#1f7aa8','#7a4a2b','#4a8f3c','#2b93c9','#a0612f','#e07a1f'];
const hm=sec=>{const m=Math.round(sec/60);return m<60?m+'m':Math.floor(m/60)+'h'+(m%60?' '+m%60+'m':'')};
const card=mk('div','card wall');document.getElementById('lastweek').before(card);
const head=mk('div','wallh',card),ht=mk('div',null,head);mk('b',null,ht,'Your focus wall');mk('div','sub',ht,'Everything you gave your time to');
const fold=mk('button','wfold',head),setFold=()=>{card.classList.toggle('shut',!!db.wallShut);fold.textContent=db.wallShut?'Show':'Hide';fold.setAttribute('aria-expanded',!db.wallShut)};setFold();
const seg=(opts,get,set)=>{const s=mk('div','seg3',card);opts.forEach(([v,t])=>{const b=mk('button',get()===v?'on':'',s,t);b.onclick=()=>{set(v);[...s.children].forEach(c=>c.classList.toggle('on',c===b));sig='';draw();window.hap&&hap('select')}})};
let metric=db.wallBy||'time',range='all',sig='';
seg([['time','Time'],['n','Sessions'],['days','Consistency']],()=>metric,v=>{metric=db.wallBy=v;persist()});
seg([['all','All time'],['year','This year'],['month','This month']],()=>range,v=>{range=v});
const box=mk('div','cloud',card),info=mk('div','winfo',card);
fold.onclick=()=>{db.wallShut=!db.wallShut;persist();setFold();sig='';draw();window.hap&&hap('select')};
function data(){const n=new Date(),from=range==='all'?0:range==='year'?+new Date(n.getFullYear(),0,1):+new Date(n.getFullYear(),n.getMonth(),1),m=new Map;
 db.sessions.forEach(s=>{const t=(s.intent||'').trim().replace(/\s+/g,' ');if(!t||s.end<from)return;const k=t.toLowerCase(),x=m.get(k)||{name:t,time:0,n:0,d:new Set};x.name=t;x.time+=s.seconds;x.n++;x.d.add(new Date(s.end).toDateString());m.set(k,x)});
 return [...m.values()].map(x=>({name:x.name,time:x.time,n:x.n,days:x.d.size})).sort((a,b)=>b[metric]-a[metric]||b.time-a.time).slice(0,40)}
const twoLines=n=>{if(n.length<=18)return[n];const mid=n.length/2,cuts=[...n.matchAll(/[ _\-.\/]/g)].map(m=>m.index+1),at=cuts.length?cuts.reduce((a,b)=>Math.abs(b-mid)<Math.abs(a-mid)?b:a):Math.ceil(mid);
  return[n.slice(0,at),n.slice(at)].map(l=>{l=l.trim();return l.length>30?l.slice(0,29)+'…':l}).filter(Boolean)};
 const ctx=document.createElement('canvas').getContext('2d'),font=()=>getComputedStyle(document.body).fontFamily;
function draw(){const W=box.clientWidth;if(!W)return;const L=data(),key=metric+range+W+JSON.stringify(L);if(key===sig)return;sig=key;box.textContent='';
 if(!L.length){box.style.height='120px';mk('div','wempty',box,'Name your focus sessions and your wall will grow here.');info.textContent='';return}
 const max=L[0][metric],min=L[L.length-1][metric],placed=[],H0=Math.min(310,150+L.length*7),f=font();
 const free=(x,y,w,h)=>x>=0&&x+w<=W&&y>=0&&y+h<=H0&&!placed.some(p=>x<p.x+p.w&&x+w>p.x&&y<p.y+p.h&&y+h>p.y);
 L.forEach((t,i)=>{const lines=twoLines(t.name),label=lines.join('\n'),k=max===min?(L.length<4?.8:.45):Math.sqrt((t[metric]-min)/(max-min));
  let size=Math.round(13+k*(L.length<6?27:31)),spot=null,w,h;
  while(!spot&&size>=11){ctx.font=`800 ${size}px ${f}`;w=Math.ceil(Math.max(...lines.map(l=>ctx.measureText(l).width)))+10;h=Math.ceil(size*1.15*lines.length)+3;
   if(w<=W)for(let a=0;a<900;a+=.35){const r=2.6*a/(Math.PI),x=W/2+Math.cos(a)*r*1.35-w/2,y=H0/2+Math.sin(a)*r*.8-h/2;if(free(x,y,w,h)){spot={x,y,w,h};break}}
   if(!spot)size-=3}
  if(!spot)return;placed.push(spot);const e=mk('button','word',box,label);
  e.style.cssText=`white-space:pre;line-height:1.15;font-size:${size}px;color:${COL[i%COL.length]};left:${spot.x}px;top:${spot.y}px;width:${spot.w}px;height:${spot.h}px;animation-delay:${Math.min(i,24)*35}ms`;
  e.onclick=()=>{box.querySelectorAll('.word').forEach(x=>x.classList.toggle('dim',x!==e));info.textContent=`${t.name} · ${hm(t.time)} · ${t.n} session${t.n===1?'':'s'} · ${t.days} day${t.days===1?'':'s'}`;window.hap&&hap('select')};
  e.dataset.row='1'});
 // trim the empty space above and below
 const top=Math.min(...placed.map(p=>p.y)),bottom=Math.max(...placed.map(p=>p.y+p.h));[...box.children].forEach(c=>c.style.top=(parseFloat(c.style.top)-top+6)+'px');box.style.height=(bottom-top+12)+'px';
 info.textContent='Tap a word to see the details'}
window.__wallData=()=>{const m=new Map;db.sessions.forEach(s=>{const t=(s.intent||'').trim().replace(/\s+/g,' ');if(!t)return;const k=t.toLowerCase(),x=m.get(k)||{t:t.slice(0,24),m:0,n:0,d:new Set};x.m+=s.seconds/60;x.n++;x.d.add(new Date(s.end).toDateString());m.set(k,x)});
 return [...m.values()].map(x=>({t:x.t,m:Math.round(x.m),n:x.n,d:x.d.size})).sort((a,b)=>b.m-a.m).slice(0,25)};
window.__wallCloud=L=>{const box=mk('div','fwall'),max=Math.max(1,...L.map(x=>+x.m||0));L.map((x,i)=>[x,i]).sort((a,b)=>(a[1]%2?1:-1)*a[1]-(b[1]%2?1:-1)*b[1]).forEach(([x,i])=>{const e=mk('span',null,box,String(x.t));e.style.cssText=`font-size:${Math.round(13+17*Math.sqrt((+x.m||0)/max))}px;color:${COL[i%COL.length]}`;e.title=hm(x.m*60)});return box.outerHTML};
document.head.insertAdjacentHTML('beforeend','<style>.fwall{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:4px 12px;background:#fffdf6;border:2px solid #eadfc0;border-radius:20px;padding:14px;font-weight:800;line-height:1.25}.wfr{display:block;margin:8px auto 0;padding:9px 14px;border-radius:14px;background:#fff;border:2px solid #eadfc0;font-weight:800;font-size:13px;color:#2f5d3a}</style>');
const shareBtn=mk('button','wfr',card,'👥 Show my wall to friends');shareBtn.onclick=()=>window.__toggleWall&&__toggleWall();
window.__wallLabel=on=>{shareBtn.textContent=on?'👥 Friends can see your wall · turn off':'👥 Show my wall to friends'};
const rj=renderJournal;renderJournal=function(){rj();draw()};
document.querySelector('nav button[data-v=journal]').addEventListener('click',()=>setTimeout(draw,60));addEventListener('resize',draw);setTimeout(draw,800);
})();
