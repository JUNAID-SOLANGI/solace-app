(()=>{const K=window.solace3d,api=K&&K.com.example.threed,gc=document.createElement('canvas');
const gl=K&&gc.getContext('webgl',{preserveDrawingBuffer:true}),GL=!!gl;if(GL)api.init(gl);
GL&&document.head.insertAdjacentHTML('beforeend','<style>#scene>svg,#pet,#tree{display:none!important}.c3{width:100%;height:100%;display:block;touch-action:pan-y;border-radius:inherit}#treeWrap{height:360px;border-radius:22px;overflow:hidden}.seg{display:flex;gap:8px;justify-content:center;margin:8px}.item .c3{height:96px;border-radius:14px}</style>');
let yaw={meadow:0,tree:0},pitch={meadow:18,tree:16},born=0,seen=null;
document.head.insertAdjacentHTML('beforeend','<style>#ov input,#ov select,#ov textarea{box-sizing:border-box;max-width:100%;min-width:0}.when{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px}.when label{flex:1;min-width:0;font-weight:800;font-size:13px}.when input{box-sizing:border-box;width:100%;min-width:0;max-width:100%;-webkit-appearance:none;appearance:none;display:block;height:46px;text-align:left}.when input::-webkit-date-and-time-value{text-align:left;margin:0}.c3.t{touch-action:none}#ov{position:fixed;inset:0;z-index:50;background:#0006;display:none;align-items:flex-end}#ov>div{width:100%;max-height:85%;overflow:auto;background:#fffaf0;border-radius:24px 24px 0 0;padding:18px 18px calc(24px + env(safe-area-inset-bottom))}#ov input,#ov select,#ov textarea{width:100%;margin:4px 0;padding:10px;border:2px solid #eadfc0;border-radius:12px;background:#fff}#ov p{padding:9px 0;border-bottom:1px solid #eadfc0}.addp{display:block;width:100%;margin:8px 0}</style>');
const el2=(t,x,p,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;p&&p.append(e);return e};
const ov=el2('div','',document.body);ov.id='ov';const box=el2('div','',ov);const shut=()=>ov.style.display='none';ov.onclick=e=>{if(e.target===ov)shut()};
const open_=title=>{box.textContent='';el2('h1',title,box);ov.style.display='flex';box.scrollTop=0};
const monday=ms=>{const d=new Date(ms);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()-(window.WS?WS():1)+7)%7);return +d};
const rngL=k=>{const a=new Date(+k),b=new Date(+k+6*864e5),f=d=>d.toLocaleDateString([],{day:'numeric',month:'short'});return f(a)+' – '+f(b)};const nice=ms=>new Date(ms).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'});
// Past sessions are kept in baskets under the tree, never more than 12:
// the last 4 weeks one each, older ones a month each, and anything beyond that in one golden basket.
const hm=sec=>{const m=Math.round(sec/60);return m<60?m+'m':Math.floor(m/60)+'h'+(m%60?' '+m%60+'m':'')};
const monthName=(ms,o)=>new Date(ms).toLocaleDateString([],o||{month:'long',year:'numeric'});
const group=(list,key)=>{const m=new Map;list.forEach(s=>{const k=key(s);m.has(k)||m.set(k,[]);m.get(k).push(s)});return[...m]};
const pack=(key,kind,list)=>({key,kind,list,moods:list.map(s=>s.mood)});
let bk=null,bkAt=0;
function baskets(fresh){if(!fresh&&bk&&Date.now()-bkAt<1000)return bk;
 const now=monday(Date.now()),cut=monday(now-25*864e5),past=db.sessions.filter(s=>s.end<now).sort((a,b)=>b.end-a.end),asc=l=>l.slice().reverse();
 const weeks=group(past.filter(s=>s.end>=cut),s=>monday(s.end)).map(([k,l])=>pack('w'+k,'week',asc(l)));
 let months=group(past.filter(s=>s.end<cut),s=>{const d=new Date(s.end);return +new Date(d.getFullYear(),d.getMonth(),1)}).map(([k,l])=>pack('m'+k,'month',asc(l)));
 const room=12-weeks.length;if(months.length>room){const rest=months.slice(room);months=[...months.slice(0,room),Object.assign(pack('old','old',rest.slice().reverse().flatMap(m=>m.list)),{load:rest.length})]}
 bkAt=Date.now();return bk=[...weeks,...months]}
const title=b=>b.kind==='week'?rngL(b.key.slice(1)):b.kind==='month'?monthName(+b.key.slice(1)):'Garden trolley';
const kindName=b=>b.kind==='week'?'Weekly basket':b.kind==='month'?'Monthly basket':'Older baskets, up to '+monthName(b.list[b.list.length-1].end,{month:'short',year:'numeric'});
function entry(s,p){const c=el2('div','',p,'wk-e');c.style.setProperty('--m',MOODS[s.mood][2]);
 const top=el2('div','',c,'wk-t');el2('b',(s.intent||'').trim()||'Focused session',top);el2('span',hm(s.seconds),top);
 el2('small',new Date(s.end).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'})+' · '+MOODS[s.mood][0]+' '+MOODS[s.mood][1],c);
 if(s.note)el2('p',s.note,c)}
function days(list,p){group(list.slice().reverse(),s=>new Date(s.end).toDateString()).reverse().forEach(([k,l])=>{
 const h=el2('div','',p,'wk-d');el2('b',new Date(l[0].end).toLocaleDateString([],{weekday:'long',day:'numeric',month:'short'}),h);el2('span',hm(l.reduce((a,s)=>a+s.seconds,0)),h);
 l.slice().reverse().forEach(s=>entry(s,p))})}
function summary(list){const t=el2('div','',box,'wk-tiles'),sec=list.reduce((a,s)=>a+s.seconds,0);
 [[list.length,'apples'],[hm(sec),'focused'],[new Set(list.map(s=>new Date(s.end).toDateString())).size,'days']].forEach(([v,l])=>{const d=el2('div','',t);el2('b',String(v),d);el2('small',l,d)});
 const top=group(list.filter(s=>(s.intent||'').trim()),s=>s.intent.trim().toLowerCase()).map(([k,l])=>[l[0].intent.trim(),l.reduce((a,s)=>a+s.seconds,0)]).sort((a,b)=>b[1]-a[1]).slice(0,4);
 if(top.length){const c=el2('div','',box,'wk-top');top.forEach(([n,v])=>el2('span',n+' · '+hm(v),c))}}
function header(text,sub,older,newer){box.textContent='';ov.style.display='flex';box.scrollTop=0;
 const h=el2('div','',box,'wk-h'),arrow=(ch,label,fn)=>{const b=el2('button',ch,h);b.setAttribute('aria-label',label);if(fn)b.onclick=()=>{window.hap&&hap('select');fn()};else b.disabled=true;return b};
 arrow('‹','Older basket',older);const m=el2('div','',h);el2('h1',text,m);el2('small',sub,m);arrow('›','Newer basket',newer)}
function openBasket(key){const all=baskets(true),i=all.findIndex(b=>b.key===key);if(i<0)return;const b=all[i];
 header(title(b),kindName(b),all[i+1]&&(()=>openBasket(all[i+1].key)),all[i-1]&&(()=>openBasket(all[i-1].key)));summary(b.list);
 if(b.kind==='week')days(b.list,box);
 else if(b.kind==='month')group(b.list,s=>monday(s.end)).reverse().forEach(([k,l],n)=>{const d=el2('details','',box,'wk-w');d.open=!n;const sm=el2('summary','',d);el2('b',rngL(k),sm);el2('span',l.length+' · '+hm(l.reduce((a,s)=>a+s.seconds,0)),sm);
  const fill=()=>{if(!d.dataset.f){d.dataset.f=1;days(l,d)}};d.ontoggle=()=>{if(d.open)fill()};if(d.open)fill()});
 else group(b.list.slice().reverse(),s=>monthName(s.end)).forEach(([name,l])=>{const r=el2('button','',box,'wk-m');el2('b',name,r);el2('span',l.length+' apples · '+hm(l.reduce((a,s)=>a+s.seconds,0))+'  ›',r);
  r.onclick=()=>{header(name,'From the garden trolley',()=>openBasket(key),null);const back=box.querySelector('.wk-h button');back.setAttribute('aria-label','Back');summary(l.slice().reverse());days(l.slice().reverse(),box);el2('button','Close',box,'link shut').onclick=shut}});
 el2('button','Close',box,'link shut').onclick=shut}
function view(kind,parent){const c=el2('canvas','',parent,'c3'+(kind==='tree'?' t':''));let x,y,moved;
 c.onpointerdown=e=>{x=e.clientX;y=e.clientY;moved=0;c.setPointerCapture(e.pointerId)};
 c.onpointermove=e=>{if(x==null)return;const dx=e.clientX-x,dy=e.clientY-y;x=e.clientX;y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);
  yaw[kind]-=dx*.5;pitch[kind]=Math.max(4,Math.min(55,pitch[kind]+dy*.3))};
 c.onpointercancel=()=>x=null;
 c.onpointerup=()=>x=null;
 c.onclick=e=>{x=null;if(moved>14||kind!=='tree')return;const r=c.getBoundingClientRect(),q=c.width/r.width,px=(e.clientX-r.left)*q,py=(e.clientY-r.top)*q;
  const wk=api.pickBasket(px,py,32*q);if(wk){choose(null);window.hap&&hap('select');return openBasket(wk)}const id=api.pick(px,py,28*q),s=db.sessions.find(s=>s.id===id);
  choose(!s||s===picked?null:s);if(s&&s.h!==1){s.h=1;db.extra=(db.extra||0)+1;persist();renderAll()}};return c}
document.head.insertAdjacentHTML('beforeend','<style>#peek.on{background:#fffaf0;border:2px solid #eadfc0;border-radius:20px;padding:12px;white-space:pre-line;color:#2f5d3a;font-size:15px;animation:pickin .35s cubic-bezier(.3,1.8,.5,1)}@keyframes pickin{from{opacity:0;transform:scale(.7)}}</style>');
const plain=peek;peek=function(){plain();const s=picked;$('peek').classList.toggle('on',!!s);if(!s)return;
 $('peek').textContent=MOODS[s.mood][0]+' '+MOODS[s.mood][1]+' · '+Math.round(s.seconds/60)+' min\n'+(s.intent||'Focused session')+'\n'+new Date(s.end).toLocaleString([],{weekday:'short',day:'numeric',month:'short',hour:'numeric',minute:'2-digit'})+(s.note?'\n“'+s.note+'”':'')};
function choose(s){picked=s||null;peek()}
const hero=GL&&view('meadow',$('scene')),main=GL&&view('tree',$('treeWrap')),weeks=el2('div');weeks.id='weeks';$('harvest').after(weeks);

// phones without 3D cannot tap a basket, so they get one button for them
if(!GL){const b=el2('button','🧺 Open my baskets',weeks,'chip addp');b.onclick=()=>{const l=baskets(true);l.length?openBasket(l[0].key):toast('Your first basket fills up after this week')}}
// adding sessions from another app
function addOne(date,mins,intent,note,mood){let m=String(date).trim().match(/^(\d{4})-(\d\d?)-(\d\d?)(?:[ T](\d\d?):(\d\d))?$/),y,mo,d;
 if(m)[,y,mo,d]=m;else{m=String(date).trim().match(/^(\d\d?)\/(\d\d?)\/(\d{4})(?: (\d\d?):(\d\d))?$/);if(!m)return 0;[,d,mo,y]=m}
 const t=new Date(+y,mo-1,+d,+(m[4]??12),+(m[5]??0)),sec=Math.round(parseFloat(mins)*60);
 if(t.getMonth()!==mo-1||t>Date.now()||!(sec>=60&&sec<=86400))return 0;
 const id='imp'+(+t)+'_'+sec+'_'+(intent||'');if(db.sessions.some(s=>s.id===id))return 0;
 const md=['tough','okay','good','on fire'].indexOf(String(mood||'').trim().toLowerCase());
 db.sessions.push({id,start:+t-sec*1000,end:+t,seconds:sec,intent:intent||'',note:note||'',mood:md<0?2:md,harvested:false});return 1}
const done=n=>{db.sessions.sort((a,b)=>a.end-b.end);persist();renderAll();toast(n+' session'+(n===1?'':'s')+' added')};
const cells=l=>(l.match(/("(?:[^"]|"")*"|[^,;\t]*)([,;\t]|$)/g)||[]).map(c=>c.replace(/[,;\t]$/,'').replace(/^"|"$/g,'').replace(/""/g,'"').trim());
function openAdd(){open_('Add past sessions');const inp=(type,ph)=>{const i=el2('input','',box);i.type=type;i.placeholder=ph;return i};
 const when=el2('div','',box,'when'),field=(label,type,val)=>{const l=el2('label',label,when),i=el2('input','',l);i.type=type;i.value=val;return i};
 const now=new Date(Date.now()-60000),two=v=>String(v).padStart(2,'0');
 const day_=field('Date','date',now.getFullYear()+'-'+two(now.getMonth()+1)+'-'+two(now.getDate())),at=field('Time','time',two(now.getHours())+':'+two(now.getMinutes()));
 const n=inp('number','Minutes'),i=inp('text','What did you work on?'),o=inp('text','Note (optional)'),md=el2('select','',box);
 ['Good','Tough','Okay','On fire'].forEach(v=>el2('option',v,md));
 el2('button','Add this session',box,'btn').onclick=()=>{if(addOne(day_.value+' '+at.value,n.value,i.value,o.value,md.value)){done(1);n.value=i.value=o.value=''}else toast('Check the date and minutes')};
 el2('p','Or add many at once. One per line: date, minutes, task, note, mood. Date as 2026-11-25 or 25/11/2026.',box);
 const a=el2('textarea','',box);a.rows=5;a.placeholder='25/11/2026, 45, Maths, chapter 3, good';
 const f=inp('file','');f.accept='.csv,.txt';f.onchange=async()=>{if(f.files[0])a.value=await f.files[0].text()};
 el2('button','Import lines',box,'btn').onclick=()=>{const lines=a.value.split(/\r?\n/).filter(l=>l.trim());let ok=0;const bad=[];
  lines.forEach(l=>{if(addOne(...cells(l)))ok++;else bad.push(l)});done(ok);a.value=bad.join('\n');if(bad.length)toast(ok+' added, '+bad.length+' skipped (left in the box)')};
 el2('button','Close',box,'link shut').onclick=shut}
['wins','journal'].forEach(v=>{const b=el2('button','＋ Add past sessions',null,'chip addp');b.onclick=openAdd;$(v).querySelector('h1').after(b)});
function paint(c,kind,s,t,y,p=16){const r=c.getBoundingClientRect();if(!r.width||r.bottom<0||r.top>innerHeight)return;
 const q=Math.min(devicePixelRatio,2),w=Math.round(r.width*q),h=Math.round(r.height*q);if(c.width!==w||c.height!==h){c.width=w;c.height=h}
 if(gc.width<w)gc.width=w;if(gc.height<h)gc.height=h;globalThis.__seeThrough=kind==='meadow'&&!!window.__clearSky;api.draw(kind,s,w,h,t,y,p);globalThis.__seeThrough=false;const x=c.getContext('2d');x.clearRect(0,0,w,h);x.drawImage(gc,0,gc.height-h,w,h,0,0,w,h)}
// the shop: flat cards, and one 3D preview of whichever one was tapped
let pv=null,pvc,pvName,pvBtn;const spin={y:20,drag:null};
if(GL){const shop=$('shop'),first=shop.querySelector('#pets').previousElementSibling,card=el2('div','',null,'card');card.id='pv';
 document.head.insertAdjacentHTML('beforeend','<style>#pv{padding:10px;margin:12px 0}#pv .stage{position:relative;height:210px;border-radius:18px;overflow:hidden;background:linear-gradient(#bfe6f7,#e9f6e0)}#pv .stage:after{content:"";position:absolute;left:30%;right:30%;bottom:14%;height:14px;border-radius:50%;background:radial-gradient(closest-side,#3c5a3c30,#0000);pointer-events:none}#pv canvas{position:relative;z-index:1;touch-action:pan-y}#pv small{position:absolute;z-index:2;left:10px;bottom:10px;background:#fffd;border-radius:12px;padding:5px 11px;font-size:12px;font-weight:800;color:#55664c}#pv .bar{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:10px 4px 2px}#pv .bar b{font-size:17px;text-align:left}#pv .bar button{width:auto;margin:0;flex:none;padding:10px 18px}</style>');
 const stage=el2('div','',card,'stage');pvc=el2('canvas','',stage,'c3');el2('small','3D preview · drag to turn',stage);
 const bar=el2('div','',card,'bar');pvName=el2('b','',bar);pvBtn=el2('button','',bar,'mini');first.before(card);
 pv={id:db.companion||'bunny'};
 pvc.onpointerdown=e=>{spin.drag=e.clientX;pvc.setPointerCapture(e.pointerId)};
 pvc.onpointermove=e=>{if(spin.drag==null)return;spin.y-=(e.clientX-spin.drag)*.6;spin.drag=e.clientX};
 pvc.onpointerup=pvc.onpointercancel=()=>spin.drag=null;
 // capture phase: remember which card was tapped before its button redraws the grid
 shop.addEventListener('click',e=>{const it=e.target.closest('.item');if(!it)return;pv.id=it.dataset.id;spin.y=20;syncPreview();
  if(!e.target.closest('button'))card.scrollIntoView({behavior:'smooth',block:'nearest'})},true);
 pvBtn.onclick=()=>{const b=document.querySelector('#shop .item[data-id="'+pv.id+'"] button');b&&b.click();syncPreview()}}
function syncPreview(){const it=document.querySelector('#shop .item[data-id="'+pv.id+'"]');if(!it){pv.id='bunny';return}
 const b=it.querySelector('button'),n=it.querySelector('.iname').textContent;
 if(pvName.textContent!==n)pvName.textContent=n;if(pvBtn.innerHTML!==b.innerHTML)pvBtn.innerHTML=b.innerHTML;if(pvBtn.className!==b.className)pvBtn.className=b.className}
let last=0;function loop(now){requestAnimationFrame(loop);if(document.hidden||now-last<33||document.querySelector('#splash:not(.off)'))return;last=now;const t=now/1000,v=document.querySelector('.view.on');if(!v)return;
 const all=db.sessions;if(seen===null)seen=all.length;if(all.length>seen)born=t;seen=all.length;
 if(v.id==='focus'){const r=!!db.timer;paint(hero,'meadow',{progress:r?progress():.3,running:r,paused:!!(r&&db.timer.paused),count:all.length,streak:stats().cur,pet:db.companion,owned:db.owned,sessions:all.filter(s=>s.end>=monday(Date.now()))},t,yaw.meadow,pitch.meadow)}
 if(v.id==='wins'){$('winsSub').textContent='This week grows on the tree. Tap a basket to look back.';
  const now=monday(Date.now());paint(main,'tree',{sessions:all.filter(s=>s.end>=now),weeks:baskets()},t,yaw.tree,pitch.tree)}
 if(v.id==='shop'&&pv){syncPreview();paint(pvc,'shop',{id:pv.id},t,spin.drag==null?spin.y=(spin.y+.6)%360:spin.y)}}
GL&&requestAnimationFrame(loop)})();
