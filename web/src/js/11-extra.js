(()=>{
// To-do list for today. Write things down here so your head stays free for the focus session.
const goals=document.getElementById('goals');if(!goals)return;
const el=(t,x,p,c)=>{const e=document.createElement(t);if(x)e.textContent=x;if(c)e.className=c;p&&p.append(e);return e};
const today=()=>new Date().toDateString(),svg=d=>`<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
document.head.insertAdjacentHTML('beforeend','<style>#brain{padding:14px;margin:12px 0}#brain h2{margin:0 0 2px;font-size:20px}.bt{display:flex;align-items:center;gap:10px;padding:9px 0;border-bottom:1px solid #eadfc0}.bt:last-child{border:0}.bt .t{flex:1;min-width:0;font-weight:700;word-break:break-word;text-align:left}.bt.done .t{text-decoration:line-through;opacity:.5}.bt button{flex:none;width:34px;height:34px;border-radius:50%;display:flex;align-items:center;justify-content:center;color:#2f5d3a}.bt .ck{border:2px solid #b9c9a4;background:#fff}.bt.done .ck{background:#7cc36a;border-color:#7cc36a;color:#fff}.bt .go{background:#dff1c8}.bt .rm{color:#a58f6a}.badd{display:flex;gap:8px;margin-top:10px}.badd input{flex:1;min-width:0}.badd button{flex:none;padding:0 16px}.bempty{padding:10px 0;color:#6b7a5f;text-align:center}</style>');
const card=el('div','',null,'card');card.id='brain';
const h=goals.querySelector('h1'),sub=h&&h.nextElementSibling&&h.nextElementSibling.classList.contains('sub')?h.nextElementSibling:h;(sub||goals.firstChild).after(card);
el('h2','To-do list',card);const meta=el('div','',card,'sub');const list=el('div','',card);list.style.marginTop='6px';
const add=el('div','',card,'badd'),inp=el('input','',add,'field');inp.placeholder='What is on your mind?';inp.maxLength=120;inp.enterKeyHint='done';const ab=el('button','Add',add,'chip');
const get=()=>{db.brain=(db.brain||[]).filter(t=>!t.done||t.doneDay===today());return db.brain};
function draw(){const L=get(),left=L.filter(t=>!t.done).length;meta.textContent=L.length?left+' left · '+(L.length-left)+' done today':'Empty your head here, then focus on one thing at a time.';list.textContent='';
 if(!L.length)el('div','Nothing yet. Add the first thing you want out of your head.',list,'bempty');
 L.slice().sort((a,b)=>a.done-b.done).forEach(t=>{const r=el('div','',list,'bt'+(t.done?' done':''));
  const c=el('button','',r,'ck');c.innerHTML=t.done?svg('<path d="M5 12.5l4.500 4.500L19 7.500"/>'):'';c.setAttribute('aria-label','Done');
  c.onclick=()=>{t.done=!t.done;t.doneDay=t.done?today():null;persist();draw();window.hap&&hap(t.done&&L.every(x=>x.done)?'unlock':'select')};
  el('div',t.t,r,'t');
  if(!t.done){const g=el('button','',r,'go');g.innerHTML=svg('<path d="M8 5l11 7-11 7z" fill="currentColor"/>');g.setAttribute('aria-label','Focus on this');g.onclick=()=>{const f=document.getElementById('intent');if(f&&!db.timer){f.value=t.t;f.dispatchEvent(new Event('input'))}document.querySelector('nav button[data-v=focus]').click();window.hap&&hap('select')}}
  const x=el('button','',r,'rm');x.innerHTML=svg('<path d="M6 6l12 12M18 6L6 18"/>');x.setAttribute('aria-label','Delete');x.onclick=()=>{db.brain=db.brain.filter(y=>y!==t);persist();draw()}})}
const addTask=()=>{const v=inp.value.trim();if(!v)return;(db.brain=db.brain||[]).push({id:Date.now()+Math.random(),t:v,done:false,day:today()});inp.value='';persist();draw();window.hap&&hap('light')};
ab.onclick=addTask;inp.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();addTask();}};
window.__todoDraw=draw;draw();document.addEventListener('visibilitychange',()=>{if(!document.hidden)draw()});
})();
