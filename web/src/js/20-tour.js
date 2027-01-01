(()=>{
// One-time tutorial: three steps after the first launch, then one tip the first time each tab is opened.
// Only new people see it by itself. Anyone can replay it from Settings.
const $=i=>document.getElementById(i),nav=k=>document.querySelector('nav button[data-v="'+k+'"]');
const INTRO=[
 {t:['intent','start'],head:'Start here',text:'Name what you’re working on and start the timer.'},
 {nav:'journal',head:'Write it down',text:'When you finish, add a line about it. It lands here in your Journal.'},
 {nav:'wins',head:'Watch it grow',text:'Each session grows your tree.'}];
const TIPS={journal:['Your Journal','Your past sessions and notes are kept here.'],wins:['Your Tree','Your sessions grow it and fill its baskets.'],goals:['Goals','Your daily goal, your to-do list and my ideas for you.'],shop:['The Shop','Spend your coins on companions and decorations.'],chat:['Chat with me','Ask me about your own journal, or get help planning and revising.'],feed:['Your Feed','Reading picked from the habits you keep.'],friends:['Friends','Focus together and cheer each other on.']};
// decided once: no sessions and no name asked yet means a new person. Nothing is saved until they have answered
// the name screen, so that a journal being restored from the phone's spare copy is never overwritten.
const fresh=!db.tour&&!db.sessions.length&&!db.profileAsked&&!(db.chat||[]).length;
let replaying=false,shown='';
document.head.insertAdjacentHTML('beforeend','<style>#tour{position:fixed;inset:0;z-index:58;display:none;touch-action:none}#tour .hole{position:absolute;border-radius:18px;box-shadow:0 0 0 3px #ffd45e,0 0 0 9999px rgba(20,35,20,.62);pointer-events:none;transition:all .25s}#tour .say{position:absolute;left:16px;right:16px;max-width:380px;margin:0 auto;background:#fffaf0;border:2px solid #eadfc0;border-radius:22px;padding:15px 16px 12px;text-align:left;box-shadow:0 8px 24px #0004}#tour h3{margin:0 0 4px;font-size:18px;color:#2f5d3a}#tour p{margin:0;font-size:14.5px;line-height:1.4;color:#4d5a44;font-weight:600}#tour .row{display:flex;align-items:center;justify-content:space-between;margin-top:12px;gap:10px}#tour button{width:auto;margin:0;font-weight:800;border-radius:13px;font-size:14px}#tour .skip{background:none;border:0;color:#8b8a73;padding:9px 2px}#tour .next{background:#f2993a;border:2px solid #d97f1f;color:#fff;padding:9px 20px}#tour small{color:#8b8a73;font-weight:800;font-size:12px;margin-left:auto}</style>');
const o=document.createElement('div');o.id='tour';o.setAttribute('role','dialog');o.innerHTML='<div class="hole"></div><div class="say"><h3></h3><p></p><div class="row"><button class="skip">Skip tutorial</button><small></small><button class="next"></button></div></div>';document.body.append(o);
const hole=o.querySelector('.hole'),say=o.querySelector('.say');
const visible=e=>e&&getComputedStyle(e).display!=='none';
const busy=()=>{const s=$('splash');return s&&!s.classList.contains('off')||!!db.timer||['nmov','consent','legal','rep','rc','ov','sset','jed','frp','achov'].some(i=>visible($(i)))};
const tab=()=>document.querySelector('nav button.on')?.dataset.v;
function current(){const s=db.tour;if(!s||s.off)return null;
 const v=tab();if(s.step<INTRO.length)return v==='focus'?{key:'i'+s.step,...INTRO[s.step],count:(s.step+1)+' of '+INTRO.length}:null;
 return TIPS[v]&&!(s.seen||{})[v]?{key:v,nav:v,head:TIPS[v][0],text:TIPS[v][1]}:null}
function place(c){const els=(c.nav?[nav(c.nav)]:c.t.map($)).filter(Boolean);if(!els.length)return;
 const r=els.map(e=>e.getBoundingClientRect()),pad=6,top=Math.min(...r.map(x=>x.top))-pad,left=Math.min(...r.map(x=>x.left))-pad,right=Math.max(...r.map(x=>x.right))+pad,bottom=Math.max(...r.map(x=>x.bottom))+pad;
 Object.assign(hole.style,{top:top+'px',left:left+'px',width:right-left+'px',height:bottom-top+'px'});
 // the bubble goes on whichever side of the highlight has more room
 const below=innerHeight-bottom>top;say.style.top=below?bottom+14+'px':'auto';say.style.bottom=below?'auto':innerHeight-top+14+'px'}
function tick(){
 if(!db.tour&&fresh&&db.profileAsked&&!$('nmov')){db.tour={step:0,seen:{}};persist()}
 const c=busy()?null:current();
 if(!c){o.style.display='none';shown='';return}
 if(shown!==c.key){shown=c.key;o.querySelector('h3').textContent='🌱 '+c.head;o.querySelector('p').textContent=c.text;o.querySelector('small').textContent=c.count||'';o.querySelector('.next').textContent=c.count&&db.tour.step<INTRO.length-1?'Next':'Got it';o.style.display='block';c.t&&$(c.t[1]).scrollIntoView({block:'nearest'})}
 o.style.display='block';place(c)}
o.querySelector('.next').onclick=()=>{const s=db.tour,v=tab();if(s.step<INTRO.length)s.step++;else(s.seen=s.seen||{})[v]=1;persist();window.hap&&hap('light');tick()};
o.querySelector('.skip').onclick=()=>{db.tour={off:true};persist();tick()};
window.__tour={replay(){db.tour={step:0,seen:{}};persist();const sheet=$('sset');if(sheet)sheet.style.display='none';nav('focus').click();shown='';tick()}};
setInterval(tick,350);
})();
