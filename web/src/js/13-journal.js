(()=>{
// Full control over a journal entry + "focused with" display
const $=id=>document.getElementById(id),esc=t=>String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),ymd=d=>new Date(d).toLocaleDateString('en-CA'),hm=d=>new Date(d).toTimeString().slice(0,5);
document.head.insertAdjacentHTML('beforeend',`<style>#jed{position:fixed;inset:0;z-index:58;background:#0006;display:none;align-items:flex-end}#jed>div{width:100%;max-height:92%;overflow:auto;background:#fffaf0;border-radius:24px 24px 0 0;padding:18px 18px calc(24px + env(safe-area-inset-bottom))}.kb #jed{bottom:var(--kb)}#jed h2{margin:0 0 2px}
#jed label{display:block;font-weight:900;font-size:11.5px;letter-spacing:.1em;text-transform:uppercase;color:#6b7a5f;margin:14px 0 5px}#jed input,#jed textarea{width:100%;padding:12px;border-radius:14px;border:2px solid #eadfc0;background:#fff;font-size:16px;font-family:inherit;color:inherit}#jed textarea{resize:none}#jed .two{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:10px}#jed .two>div{min-width:0}#jed,#jed *{box-sizing:border-box}#jed>div{overflow-x:hidden}
#jed input[type=date],#jed input[type=time]{-webkit-appearance:none;appearance:none;display:block;width:100%;min-width:0;max-width:100%;height:50px;margin:0;text-align:left;background:#fff;line-height:1.2}#jed input::-webkit-date-and-time-value{text-align:left;min-width:0;margin:0}#jed input::-webkit-datetime-edit{padding:0}
#jed,#frp,#achov{transition:bottom var(--kbd,.25s) cubic-bezier(.38,.7,.125,1)}#achov{position:fixed;inset:0;z-index:55;background:#0006;display:none;align-items:flex-end}#achov>div{width:100%;max-height:85%;overflow:auto;background:#fffaf0;border-radius:24px 24px 0 0;padding:18px 18px calc(24px + env(safe-area-inset-bottom))}.kb #achov{bottom:var(--kb)}#jed input[type=date],#jed input[type=time]{-webkit-appearance:none;appearance:none;display:block;width:100%;min-width:0;max-width:100%;box-sizing:border-box;height:50px;text-align:left;line-height:normal;margin:0}#jed input[type=date]::-webkit-date-and-time-value,#jed input[type=time]::-webkit-date-and-time-value{text-align:left;margin:0;min-height:1.2em}#jed input,#jed textarea{box-sizing:border-box;max-width:100%}
#jed .mchips,#jed .fchips{display:flex;flex-wrap:wrap;gap:8px}#jed .mchip,#jed .fchip{padding:9px 14px;border-radius:999px;border:2px solid #eadfc0;background:#fff;font-weight:800;color:#6b7a5f;transition:transform .2s cubic-bezier(.34,1.56,.64,1)}#jed .mchip:active,#jed .fchip:active{transform:scale(.94)}#jed .mchip.on{border-color:#7cc36a;background:#eef7e3;color:#2f5d3a}#jed .fchip.on{border-color:#4fb35a;background:#e3f4e0;color:#2f5d3a}#jed .hint{font-size:12.5px;color:#6b7a5f;margin:6px 2px 0}
#jed .acts{display:flex;gap:10px;margin-top:18px}#jed .acts button{flex:1;padding:14px;border-radius:16px;font-weight:900}#jed .acts .sv{background:#f2993a;color:#fff;box-shadow:0 4px 0 #d97f1f}#jed .acts .cx{background:#fff;border:2px solid #eadfc0;color:#2f5d3a}
.entry.together{border-left:5px solid #4fb35a}.with{display:flex;align-items:center;gap:8px;margin-top:9px;font-size:13px;font-weight:800;color:#2f5d3a}.gdot{width:9px;height:9px;border-radius:50%;background:#4fb35a;box-shadow:0 0 0 3px #4fb35a33;flex:none}</style>`);
const sheet=document.createElement('div');sheet.id='jed';sheet.innerHTML='<div></div>';document.body.append(sheet);sheet.onclick=e=>{if(e.target===sheet)sheet.style.display='none'};
function friends(s){const list=((window.__friendsList&&__friendsList())||[]).slice();(s.with||[]).forEach(w=>{if(!list.some(f=>f.id===w.id))list.push(w)});return list}
function openEditor(s){const sel=new Map((s.with||[]).map(w=>[w.id,w])),fr=friends(s),m=s.mood;let mood=m;
 sheet.firstChild.innerHTML=`<h2>Edit entry</h2><div class="hint">Everything about this session can be changed.</div>
 <label>What you focused on</label><input id="je_i" maxlength="80" value="${esc(s.intent)}" placeholder="What did you focus on?">
 <label>What you did</label><textarea id="je_n" rows="3" placeholder="Notes about the session">${esc(s.note)}</textarea>
 <div class="two"><div><label>Date</label><input id="je_d" type="date" value="${ymd(s.end)}"></div><div><label>Finished at</label><input id="je_t" type="time" value="${hm(s.end)}"></div></div>
 <label>How long (minutes)</label><input id="je_m" type="number" inputmode="numeric" min="1" max="720" value="${Math.max(1,Math.round(s.seconds/60))}">
 <label>How it felt</label><div class="mchips" id="je_mood">${MOODS.map((x,i)=>`<button class="mchip ${i===mood?'on':''}" data-m="${i}">${x[0]} ${esc(x[1])}</button>`).join('')}</div>
 <label>Focused with</label>${fr.length?`<div class="fchips" id="je_f">${fr.map(f=>`<button class="fchip ${sel.has(f.id)?'on':''}" data-id="${esc(f.id)}" data-n="${esc(f.name)}">${esc(f.name)}</button>`).join('')}</div><div class="hint">Tap to choose none, one or several.</div>`:'<div class="hint">Add friends in the Friends tab to tag who you focused with.</div>'}
 <div class="acts"><button class="cx" id="je_c">Cancel</button><button class="sv" id="je_s">Save changes</button></div>`;
 const q=id=>sheet.querySelector(id);
 q('#je_mood').onclick=e=>{const b=e.target.closest('button');if(!b)return;mood=+b.dataset.m;[...q('#je_mood').children].forEach(c=>c.classList.toggle('on',c===b))};
 const ff=q('#je_f');if(ff)ff.onclick=e=>{const b=e.target.closest('button');if(!b)return;b.classList.toggle('on');if(b.classList.contains('on'))sel.set(b.dataset.id,{id:b.dataset.id,name:b.dataset.n});else sel.delete(b.dataset.id)};
 q('#je_c').onclick=()=>sheet.style.display='none';
 q('#je_s').onclick=()=>{const end=new Date(q('#je_d').value+'T'+(q('#je_t').value||'12:00')),mins=parseInt(q('#je_m').value,10);
  if(isNaN(end))return toast('Please check the date and time');if(+end>Date.now()+6e4)return toast('That time is in the future');if(!(mins>=1&&mins<=720))return toast('Minutes must be between 1 and 720');
  s.intent=q('#je_i').value.trim();s.note=q('#je_n').value.trim();s.mood=mood;s.seconds=mins*60;s.end=+end;s.start=s.end-s.seconds*1000;s.with=[...sel.values()];delete s.mz;
  persist();sheet.style.display='none';renderAll();toast('Entry updated')};
 sheet.style.display='flex'}
// the original edit button calls openSheet(s,true): hand that to the full editor
const os=openSheet;openSheet=function(s,edit){return edit?openEditor(s):os.apply(this,arguments)};
// journal cards: a green dot and the names for sessions done together
const rj=renderJournal;renderJournal=function(){rj.apply(this,arguments);const all=[...db.sessions].sort((a,b)=>b.end-a.end);
 [...document.querySelectorAll('#list article.entry')].forEach((c,i)=>{const s=all[i];if(!s||!s.with||!s.with.length)return;c.classList.add('together');const w=document.createElement('div');w.className='with';w.innerHTML='<i class="gdot"></i><span>Focused with '+s.with.map(x=>esc(x.name)).join(', ')+'</span>';c.append(w)})};
})();
