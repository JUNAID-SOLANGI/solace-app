(()=>{
// Haptics: sparing and purposeful. UIKit feedback also follows the system's own haptics setting.
const quiet=()=>db.noHaptic||(db.timer&&!db.timer.paused);
window.hap=k=>{try{if(k!=='done'&&k!=='milestone'&&quiet())return;if(db.noHaptic)return;(window.AndroidAI?AndroidAI.hap(k):webkit.messageHandlers.hap.postMessage(k))}catch(e){}};
// tabs: a light tick for tabs, a softer touch for Sprout
const nav=document.querySelector('nav');
nav.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||b.classList.contains('on'))return;hap(b.dataset.v==='chat'?'soft':'select')},true);
// sending a message, and tapping Sprout's suggestions
const bar=document.getElementById('bar');
if(bar)bar.querySelector('button').addEventListener('click',()=>{if(bar.querySelector('textarea').value.trim())hap('light')},true);
document.getElementById('chat')?.addEventListener('click',e=>{const c=e.target.closest('#chat .chip');if(c&&!c.closest('#tools')&&!c.closest('#bar'))hap('select')},true);
// session finished (full-length sessions and early finishes alike); stronger at real milestones
const finish=complete;
complete=function(seconds,end,full){const before=db.sessions.reduce((a,s)=>a+s.seconds,0)/3600,after=before+seconds/3600,n=db.sessions.length+1;
 const big=[10,25,50,100,250,365,500].includes(n)||[5,10,25,50,100,250,500].some(h=>before<h&&after>=h)||seconds>=3600;
 const r=finish.apply(this,arguments);hap(big?'milestone':'done');return r};
// meadow unlocks (adopting a friend or buying a decoration in the shop)
let sn=db.sessions.length,owned=db.owned.length,stage=null,streak=stats().cur;
setInterval(()=>{const n=db.owned.length;if(n>owned&&document.getElementById('shop').classList.contains('on'))hap('unlock');owned=n;
 const st=(document.getElementById('stage')?.textContent||'').split('·')[0];if(stage!==null&&st&&st!==stage&&!document.hidden)hap('milestone');if(st)stage=st;
 if(sn!==db.sessions.length){sn=db.sessions.length;const c=stats().cur;if(c>streak&&[3,7,14,30,60,100].includes(c))hap('milestone');streak=c}},700);
// Sprout speaks up on its own: a slightly different, two-part pattern
const speak0=window.sproutInsight;window.sproutInsight=()=>hap('insight');
// settings toggle (next to the sound toggle)
const t=document.createElement('button');t.className='chip';t.textContent=db.noHaptic?'📳 Haptics off':'📳 Haptics on';
t.onclick=()=>{db.noHaptic=!db.noHaptic;persist();t.textContent=db.noHaptic?'📳 Haptics off':'📳 Haptics on';if(!db.noHaptic)hap('select')};
document.getElementById('tools')?.append(t);
})();