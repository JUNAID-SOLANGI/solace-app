(()=>{
const $=id=>document.getElementById(id),mk=(tag,cls,parent,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;parent&&parent.append(e);return e};
// ---------- every bottom sheet can be swiped down to close
const SHEETS=['frp','sset','jed','achov','ov','rc','modal'];
SHEETS.forEach(id=>{const o=$(id);if(!o)return;o.classList.add('swipe');let p,y0,x0,t0,dy=0,state=0;
 const close=()=>{if(id==='modal')closeSheet();else if(id==='ov'||id==='frp'||id==='sset'||id==='jed'||id==='achov'||id==='rc')o.style.display='none'};
 const reset=()=>{if(p){p.style.transition='';p.style.transform=''}o.style.opacity='';state=0;dy=0};
 o.addEventListener('touchstart',e=>{reset();if(e.touches.length>1)return;p=id==='modal'?o.querySelector('.sheet'):o.firstElementChild;if(!p||!p.contains(e.target))return;
  // a brand-new session or a recovery code must never be swiped away by accident
  if((id==='modal'&&!isEdit)||p.querySelector('.codebig'))return;
  const inner=e.target.closest('textarea');if(p.scrollTop>0||(inner&&inner.scrollTop>0)||e.target.closest('input[type=range],canvas'))return;
  y0=e.touches[0].clientY;x0=e.touches[0].clientX;t0=Date.now();state=1},{passive:true});
 o.addEventListener('touchmove',e=>{if(!state)return;const d=e.touches[0].clientY-y0,dx=Math.abs(e.touches[0].clientX-x0);
  if(state===1){if(d<-6||dx>12){state=0;return}if(d<8)return;state=2;p.style.transition='none'}
  dy=Math.max(0,d);p.style.transform='translateY('+dy+'px)';e.preventDefault()},{passive:false});
 const end=()=>{if(state!==2){state=0;return}const fast=dy/(Date.now()-t0+1)>.55;p.style.transition='transform .24s cubic-bezier(.3,.7,.2,1)';
  if(dy>110||(fast&&dy>35)){p.style.transform='translateY(105%)';setTimeout(()=>{close();reset()},230)}else{p.style.transform='';setTimeout(reset,250)}state=0};
 o.addEventListener('touchend',end);o.addEventListener('touchcancel',end)});

// ---------- settings as a clean list (each row drives the original button underneath)
const tools=$('tools'),sheet=tools&&tools.parentElement,setup=sheet&&sheet.querySelector('.key');
if(tools){
 const ic=d=>`<svg viewBox="0 0 24 24">${d}</svg>`;
 const I={key:ic('<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l3 3"/>'),bell:ic('<path d="M6 10a6 6 0 0112 0c0 6 2 7 2 7H4s2-1 2-7M10 21h4"/>'),spark:ic('<path d="M12 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2z"/>'),brain:ic('<path d="M4 12a8 8 0 108-8 8 8 0 00-6 3M5 3v5h5"/>'),trash:ic('<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>'),sound:ic('<path d="M4 9v6h4l5 4V5L8 9zM16 9a4 4 0 010 6"/>'),phone:ic('<rect x="7" y="3" width="10" height="18" rx="3"/><path d="M3 9v6M21 9v6"/>'),cal:ic('<rect x="4" y="5" width="16" height="15" rx="3"/><path d="M4 10h16M9 3v4M15 3v4"/>'),user:ic('<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>')};
 const orig=re=>[...tools.querySelectorAll('button')].find(b=>re.test(b.textContent));
 const list=mk('div','setl');tools.before(list);tools.style.display='none';const rows=[];
 const group=t=>{mk('div','seth',list,t);return mk('div','setg',list)};
 const row=(g,icon,color,title,sub,type,re,act)=>{const b=orig(re);if(!b&&!act)return;const r=mk('button','setr',g);r.innerHTML=`<i style="background:${color}">${I[icon]}</i><span><b></b><small></small></span><u class="${type}"></u>`;
  r.querySelector('b').textContent=title;r.querySelector('small').textContent=sub;
  const draw=()=>{const u=r.querySelector('u');if(type==='sw'){const on=!/off\s*$/i.test(b.textContent);u.classList.toggle('on',on);r.setAttribute('aria-pressed',on)}else if(type==='val')u.textContent=(title==='About you'?db.userName||'Add':b.textContent.split(':').pop().trim())};
  r.onclick=()=>{act?act():b.click();draw();setTimeout(draw,400)};rows.push(draw);draw();return r};
 let g=group('Sprout');
 row(g,'bell','#f2993a','Reminders','Gentle nudges about your habits','sw',/Reminders/);
 row(g,'spark','#9b6bd6','Insights','Links between today and past sessions','sw',/Insights/);
 row(g,'spark','#e0a92e','Suggestions','Task ideas and free-time questions','sw',/Suggestions/);
 row(g,'user','#2f8f83','Clear my answers','Busy times and rejected ideas','go',/^$/,()=>window.__resetAnswers&&__resetAnswers());
 row(g,'brain','#4aa3df','Forget what Sprout remembers','Your journal stays as it is','go',/^$/,()=>{if(confirm('Clear Sprout\'s long-term memory? Your journal is not deleted.')){__memory.forget();toast('Memory cleared')}});
 const c=orig(/Clear chat/);if(c)row(g,'trash','#e8443a','Clear chat','Remove this conversation','go',/Clear chat/,()=>{if(confirm('Clear the whole chat?'))c.click()});
 g=group('Sound and touch');
 row(g,'sound','#4fa35a','Sounds','Little sounds in the chat','sw',/Sound/);
 row(g,'phone','#3b8fd6','Haptics','Vibration feedback','sw',/Haptics/);
 g=group('General');
 row(g,'cal','#a0612f','Week starts on','','val',/Week starts/);
 row(g,'spark','#f2993a','Replay tutorial','The short tour and tab tips','go',/^$/,()=>window.__tour&&__tour.replay());
 row(g,'user','#5f8f4e','About you','Name, age, occupation','val',/About you/);
 document.querySelector('.gear')?.addEventListener('click',()=>rows.forEach(f=>f()));
}
})();
