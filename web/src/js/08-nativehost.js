(()=>{const n=window.webkit?.messageHandlers?.native;if(!n)return; // only active inside the Xcode host app
const post=m=>{try{n.postMessage(m)}catch(e){}};let last='';
window.solaceCmd=c=>{const b=$(c==='finish'?'finish':'pause');b&&b.click()};
document.head.insertAdjacentHTML('beforeend','<style>nav{display:none!important}.view{padding-bottom:110px!important}</style>');
window.solaceTab=v=>document.querySelector('nav button[data-v='+v+']')?.click();
setInterval(()=>{const t=db.timer,s=t?[t.start,t.paused,t.intent,Math.round(t.endAt/1000),Math.round(t.left||0)].join():'none';if(s===last)return;last=s;
 post(t?{type:'timer',title:t.intent||'Deep focus',total:t.total,end:t.endAt,start:t.start,paused:!!t.paused,left:Math.ceil(remaining()),quote:document.getElementById('fquote')?.textContent||''}:{type:'timerEnd'})},700);
setInterval(()=>{const day=d=>{d=new Date(d);d.setHours(0,0,0,0);return+d},now=new Date(),mm=s=>Math.round(s/60),m0=day(now);let w=[0,0,0,0,0,0,0],mo=0,ms=0,today=0;const wk=m0-((now.getDay()+6)%7)*864e5;
 db.sessions.forEach(s=>{const d=new Date(s.end);if(day(d)===m0)today+=s.seconds;const i=Math.round((day(d)-wk)/864e5);if(i>=0&&i<7)w[i]+=s.seconds;if(d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear()){mo+=s.seconds;ms++}});
 post({type:'snapshot',today:mm(today),goal:db.goal||60,week:w.map(mm),month:mm(mo),monthSessions:ms,streak:stats().cur,stage:(document.getElementById('stage')?.textContent||'').trim()})},15000);
})();