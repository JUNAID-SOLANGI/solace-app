(()=>{if(!window.AndroidAI)return;
navigator.canShare=()=>true;
navigator.share=async d=>{const f=d.files&&d.files[0];if(!f)return;const r=new FileReader();r.onload=()=>AndroidAI.save(f.name,String(r.result).split(',')[1]);r.readAsDataURL(f)};
window.SolaceNative?.platform!=='ios'&&document.head.insertAdjacentHTML('beforeend','<style>html,body{overflow-x:hidden!important;max-width:100vw;overscroll-behavior:none}.lite .view,.lite nav button,.lite .card,.lite .btn{transition:none!important;animation:none!important}</style>');
// the window shrinks when the keyboard opens: hide the tab bar so the chat box sits right on the keyboard
let base=innerHeight;addEventListener('resize',()=>{base=Math.max(base,innerHeight);window.SolaceNative?.platform!=='ios'&&window.kb&&kb(innerHeight<base*.8?.01:0)});
window.solaceCmd=c=>{if(!db.timer)return;const b=document.getElementById(c==='finish'?'finish':'pause');b&&b.click()};
let last='',ls='';setInterval(()=>{const t=db.timer,s=t?[t.paused,t.endAt,t.intent,t.up].join():'';if(s===last)return;last=s;let left=0;try{left=Math.ceil(remaining())}catch(e){}
 AndroidAI.timer(JSON.stringify(t?{run:1,paused:!!t.paused,end:t.endAt,left,title:t.intent||'Deep focus',up:t.up?1:0,start:t.start}:{run:0}))},700);
const snap=()=>{const day=d=>{d=new Date(d);d.setHours(0,0,0,0);return+d},now=new Date(),mm=s=>Math.round(s/60),m0=day(now),wk=m0-((now.getDay()-(window.WS?WS():1)+7)%7)*864e5;let w=[0,0,0,0,0,0,0],mo=0,ms=0,today=0;
 db.sessions.forEach(s=>{const d=new Date(s.end);if(day(d)===m0)today+=s.seconds;const i=Math.round((day(d)-wk)/864e5);if(i>=0&&i<7)w[i]+=s.seconds;if(d.getMonth()===now.getMonth()&&d.getFullYear()===now.getFullYear()){mo+=s.seconds;ms++}});
 AndroidAI.snap(JSON.stringify({today:mm(today),goal:db.goal||60,week:w.map(mm),month:mm(mo),monthSessions:ms,streak:stats().cur}))};
setInterval(()=>{const k=db.sessions.length+':'+Math.floor(Date.now()/6e4);if(k!==ls){ls=k;snap()}},20000);setTimeout(snap,4000);
window.SolaceNative?.platform!=='ios'&&document.head.insertAdjacentHTML('beforeend','<style>.shopgrid{grid-template-columns:repeat(2,minmax(0,1fr))!important}.item{min-width:0;overflow:hidden}.item .mini{max-width:100%;white-space:normal;padding:8px 10px}.item svg,.item canvas{max-width:100%}</style>');
})();