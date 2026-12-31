
"use strict";
const $=id=>document.getElementById(id);
const TAU=Math.PI*2;
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const MOODS=[['😵‍💫','Tough','#a8c94a'],['🙂','Okay','#f2b33d'],['😌','Good','#e8443a'],['🔥','On fire','#ff7aa8']];
const QUOTES=["Small steps still move you forward.","You showed up. That's the hard part.","Calm mind, steady hands.","One good session can change a whole day.","Be proud of the time you gave yourself.","Slow and steady grows the tallest trees.","Every minute of focus is a seed.","You're doing better than you think.","Rest well. You earned it.","Progress, not perfection.","Today's effort is tomorrow's ease.","Look at you, growing something good."];

/* storage: same key + format as before, so old data and backups keep working */
const KEY='orbit.v1';
let db={sessions:[],timer:null,pending:null,minutes:25,owned:[],companion:'bunny',extra:0,claimed:{},goal:60,sound:'off'};
try{const s=JSON.parse(localStorage.getItem(KEY));if(s&&Array.isArray(s.sessions))db=Object.assign(db,s)}catch(e){}
function persist(){try{localStorage.setItem(KEY,JSON.stringify(db))}catch(e){toast("Couldn't save. Turn off Private Browsing.")}}

const dayKey=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()};
const daysAgo=n=>{const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()-n);return d.getTime()};
const mins=l=>Math.round(l.reduce((a,s)=>a+s.seconds,0)/60);
const dur=m=>m<60?m+' min':Math.floor(m/60)+'h '+(m%60?m%60+'m':'');
const clock=t=>new Date(t).toLocaleTimeString([],{hour:'numeric',minute:'2-digit'});
const el=(tag,cls,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;return e};
const NS='http://www.w3.org/2000/svg';
const sv=(tag,attrs,parent)=>{const e=document.createElementNS(NS,tag);for(const k in attrs)e.setAttribute(k,attrs[k]);if(parent)parent.append(e);return e};
const weekStart=()=>{const d=new Date();d.setHours(0,0,0,0);d.setDate(d.getDate()-((d.getDay()+6)%7));return d.getTime()};
function stats(){const all=db.sessions,days=new Set(all.map(s=>dayKey(s.end)));
  let cur=0,i=days.has(dayKey(daysAgo(0)))?0:1;while(days.has(dayKey(daysAgo(i++))))cur++;
  const ts=[...new Set(all.map(s=>{const d=new Date(s.end);d.setHours(12,0,0,0);return d.getTime()}))].sort((a,b)=>a-b);
  let best=0,run=0,prev=null;ts.forEach(t=>{run=prev!==null&&Math.round((t-prev)/864e5)===1?run+1:1;best=Math.max(best,run);prev=t});
  return{n:all.length,min:mins(all),cur,best}}
const streak=()=>stats().cur;
let toastT;
function toast(msg,action,fn){const t=$('toast');t.textContent='';t.append(el('span','',msg));
  if(action){const b=el('button','',action);b.onclick=()=>{t.classList.remove('on');fn()};t.append(b)}
  t.classList.add('on');clearTimeout(toastT);toastT=setTimeout(()=>t.classList.remove('on'),action?6000:3200)}

/* ---------- coins & shop data ---------- */
const coinsFor=s=>Math.max(1,Math.round(s.seconds/300))+(s.note?1:0);
const DECOR={
 lantern:{n:'Stone lantern',p:10,x:238,y:232,svg:'<rect x="-5" y="-8" width="10" height="8" fill="#9a9584"/><rect x="-2.5" y="-24" width="5" height="17" fill="#a8a392"/><rect x="-9" y="-37" width="18" height="14" rx="2" fill="#b9b4a1"/><rect x="-5" y="-34" width="10" height="8" rx="1.5" fill="#ffd45e"/><path d="M-12 -37 L0 -47 L12 -37Z" fill="#7b7766"/>'},
 bench:{n:'Garden bench',p:15,x:36,y:248,svg:'<rect x="-20" y="-26" width="40" height="5" rx="2" fill="#b9803f"/><rect x="-20" y="-15" width="40" height="6" rx="2" fill="#d19a52"/><rect x="-17" y="-9" width="4" height="10" fill="#8a5a33"/><rect x="13" y="-9" width="4" height="10" fill="#8a5a33"/><rect x="-17" y="-24" width="4" height="10" fill="#8a5a33"/><rect x="13" y="-24" width="4" height="10" fill="#8a5a33"/>'},
 sunflowers:{n:'Sunflowers',p:18,x:360,y:266,svg:'<g class="sway"><line x1="-14" y1="0" x2="-14" y2="-30" stroke="#3d8247" stroke-width="3"/><circle cx="-14" cy="-34" r="10" fill="#ffd23f"/><circle cx="-14" cy="-34" r="5" fill="#7a4a21"/></g><g class="sway"><line x1="2" y1="0" x2="2" y2="-40" stroke="#3d8247" stroke-width="3"/><circle cx="2" cy="-45" r="12" fill="#ffcc2f"/><circle cx="2" cy="-45" r="6" fill="#7a4a21"/></g><g class="sway"><line x1="17" y1="0" x2="17" y2="-26" stroke="#3d8247" stroke-width="3"/><circle cx="17" cy="-30" r="9" fill="#ffd23f"/><circle cx="17" cy="-30" r="4.5" fill="#7a4a21"/></g>'},
 blossom:{n:'Cherry blossom tree',p:25,x:22,y:210,svg:'<rect x="-3.5" y="-30" width="7" height="30" rx="3" fill="#8a5a33"/><circle cx="0" cy="-44" r="22" fill="#ffb7d1"/><circle cx="-15" cy="-34" r="14" fill="#ffc9dc"/><circle cx="15" cy="-34" r="14" fill="#ff9ec2"/><circle cx="-6" cy="-52" r="9" fill="#ffd9e6" opacity=".8"/><circle class="petal" cx="-10" cy="-12" r="2" fill="#ffc9dc"/><circle class="petal" style="animation-delay:-2s" cx="8" cy="-14" r="2" fill="#ffb7d1"/><circle class="petal" style="animation-delay:-3.5s" cx="0" cy="-8" r="2" fill="#ffc9dc"/>'},
 windmill:{n:'Windmill',p:40,x:150,y:182,svg:'<path d="M-10 0 L-6 -38 L6 -38 L10 0Z" fill="#f4e7c8"/><path d="M-8 -38 L0 -49 L8 -38Z" fill="#d9805a"/><rect x="-3" y="-12" width="6" height="12" rx="2" fill="#8a5a33"/><g transform="translate(0,-40)"><g class="spin"><rect x="-1.5" y="-24" width="3" height="48" fill="#b9853a"/><rect x="-24" y="-1.5" width="48" height="3" fill="#b9853a"/><rect x="-1" y="-24" width="9" height="10" fill="#fff4d6" opacity=".9"/><rect x="-8" y="14" width="9" height="10" fill="#fff4d6" opacity=".9"/><rect x="14" y="-1" width="10" height="9" fill="#fff4d6" opacity=".9"/><rect x="-24" y="-8" width="10" height="9" fill="#fff4d6" opacity=".9"/></g></g>'},
 balloon:{n:'Hot air balloon',p:50,x:110,y:100,svg:'<g class="float"><circle cx="0" cy="-34" r="18" fill="#ff8a6b"/><path d="M-6 -50 Q-12 -34 -4 -17 L4 -17 Q12 -34 6 -50Z" fill="#ffd45e"/><path d="M-9 -20 L-5 -5 M9 -20 L5 -5" stroke="#8a5a33" stroke-width="1.2"/><rect x="-6" y="-5" width="12" height="8" rx="2" fill="#b9803f"/></g>'}
};
const PETS={bunny:{n:'Bunny',p:0,d:'Soft ears, loves to hop'},cat:{n:'Cat',p:30,d:'Calm company'},fox:{n:'Fox',p:60,d:'Curious and quick'},
  panda:{n:'Panda',p:90,d:'Takes it slow and steady'},penguin:{n:'Penguin',p:120,d:'Keeps a cool head'},owl:{n:'Owl',p:160,d:'For the late-night studier'}};
const spent=()=>db.owned.reduce((a,id)=>a+((DECOR[id]||PETS[id]||{}).p||0),0);
const earned=()=>db.sessions.reduce((a,s)=>a+coinsFor(s),0)+(db.extra||0);
const coins=()=>Math.max(0,earned()-spent());

/* ---------- companions (drawn in a 100x100 box) ---------- */
const PET_SVG={
bunny:`<g class="tail"><circle class="o" cx="76" cy="82" r="7" fill="#fff"/></g><g class="body"><ellipse class="o" cx="50" cy="74" rx="23" ry="19" fill="#fff"/><ellipse class="o" cx="34" cy="91" rx="9" ry="5" fill="#fff"/><ellipse class="o" cx="66" cy="91" rx="9" ry="5" fill="#fff"/></g>
<ellipse class="o" cx="39" cy="24" rx="7" ry="19" fill="#fff" transform="rotate(-10 39 24)"/><ellipse cx="39" cy="26" rx="3.4" ry="13" fill="#ffb6c8" transform="rotate(-10 39 26)"/><ellipse class="o" cx="61" cy="24" rx="7" ry="19" fill="#fff" transform="rotate(10 61 24)"/><ellipse cx="61" cy="26" rx="3.4" ry="13" fill="#ffb6c8" transform="rotate(10 61 26)"/>
<circle class="o" cx="50" cy="52" r="19" fill="#fff"/><ellipse cx="37" cy="59" rx="4.2" ry="2.8" fill="#ffc1d0"/><ellipse cx="63" cy="59" rx="4.2" ry="2.8" fill="#ffc1d0"/>
<g class="eo"><circle cx="43" cy="52" r="2.7" fill="#3d3a2c"/><circle cx="57" cy="52" r="2.7" fill="#3d3a2c"/><circle cx="42" cy="51" r=".9" fill="#fff"/><circle cx="56" cy="51" r=".9" fill="#fff"/></g>
<path class="ec" d="M40 52 Q43 55 46 52 M54 52 Q57 55 60 52" stroke="#3d3a2c" stroke-width="1.8" fill="none" stroke-linecap="round"/><path class="eh" d="M40 53 Q43 48 46 53 M54 53 Q57 48 60 53" stroke="#3d3a2c" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M47.5 57 L52.5 57 L50 60Z" fill="#ff8fa8"/><path d="M50 60 Q47 63 44.5 61 M50 60 Q53 63 55.5 61" stroke="#8a5a5a" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
cat:`<g class="tail"><path d="M70 86 Q94 86 88 62 Q86 56 80 60" stroke="#e8964a" stroke-width="9" fill="none" stroke-linecap="round"/></g><g class="body"><ellipse class="o" cx="50" cy="75" rx="22" ry="19" fill="#f4b26a"/><ellipse cx="50" cy="80" rx="10" ry="12" fill="#fff3df"/><ellipse class="o" cx="35" cy="91" rx="8" ry="4.5" fill="#f4b26a"/><ellipse class="o" cx="65" cy="91" rx="8" ry="4.5" fill="#f4b26a"/></g>
<path class="o" d="M32 42 L32 18 L48 31Z" fill="#f4b26a"/><path class="o" d="M68 42 L68 18 L52 31Z" fill="#f4b26a"/><path d="M36 36 L36 25 L43 31Z" fill="#ffb6c8"/><path d="M64 36 L64 25 L57 31Z" fill="#ffb6c8"/>
<circle class="o" cx="50" cy="50" r="20" fill="#f4b26a"/><path d="M50 31 V37 M43 32 L44 38 M57 32 L56 38" stroke="#d9822b" stroke-width="2" stroke-linecap="round"/><ellipse cx="50" cy="57" rx="9" ry="6" fill="#fff3df"/>
<g class="eo"><ellipse cx="42" cy="49" rx="2.8" ry="3.2" fill="#3d3a2c"/><ellipse cx="58" cy="49" rx="2.8" ry="3.2" fill="#3d3a2c"/><circle cx="41" cy="48" r="1" fill="#fff"/><circle cx="57" cy="48" r="1" fill="#fff"/></g>
<path class="ec" d="M39 50 Q42 53 45 50 M55 50 Q58 53 61 50" stroke="#3d3a2c" stroke-width="1.8" fill="none" stroke-linecap="round"/><path class="eh" d="M39 51 Q42 46 45 51 M55 51 Q58 46 61 51" stroke="#3d3a2c" stroke-width="2" fill="none" stroke-linecap="round"/>
<path d="M47.5 54.5 L52.5 54.5 L50 57Z" fill="#ff8fa8"/><path d="M50 57 Q47 60 44 58 M50 57 Q53 60 56 58" stroke="#8a5a3a" stroke-width="1.2" fill="none" stroke-linecap="round"/><path d="M28 54 L38 56 M28 60 L38 58 M72 54 L62 56 M72 60 L62 58" stroke="#b88a5a" stroke-width="1" stroke-linecap="round"/>`,
fox:`<g class="tail"><ellipse class="o" cx="80" cy="76" rx="8.5" ry="18" fill="#f07a2c" transform="rotate(35 80 76)"/><ellipse cx="88" cy="62" rx="5" ry="6.5" fill="#fff" transform="rotate(35 88 62)"/></g><g class="body"><ellipse class="o" cx="50" cy="75" rx="21" ry="19" fill="#f07a2c"/><ellipse cx="50" cy="80" rx="11" ry="13" fill="#fff"/><ellipse class="o" cx="37" cy="91" rx="7.5" ry="4.5" fill="#6b3a1e"/><ellipse class="o" cx="63" cy="91" rx="7.5" ry="4.5" fill="#6b3a1e"/></g>
<path class="o" d="M30 44 L27 18 L46 33Z" fill="#f07a2c"/><path class="o" d="M70 44 L73 18 L54 33Z" fill="#f07a2c"/><path d="M31 37 L29.5 25 L40 33Z" fill="#3d2a1e"/><path d="M69 37 L70.5 25 L60 33Z" fill="#3d2a1e"/>
<path class="o" d="M50 69 L26 51 Q29 31 50 32 Q71 31 74 51Z" fill="#f07a2c"/><path d="M50 69 L29 53 Q40 58 50 55 Q60 58 71 53Z" fill="#fff"/>
<g class="eo"><ellipse cx="41" cy="48" rx="2.6" ry="3" fill="#3d2a1e"/><ellipse cx="59" cy="48" rx="2.6" ry="3" fill="#3d2a1e"/><circle cx="40" cy="47" r=".9" fill="#fff"/><circle cx="58" cy="47" r=".9" fill="#fff"/></g>
<path class="ec" d="M38 49 Q41 52 44 49 M56 49 Q59 52 62 49" stroke="#3d2a1e" stroke-width="1.8" fill="none" stroke-linecap="round"/><path class="eh" d="M38 50 Q41 45 44 50 M56 50 Q59 45 62 50" stroke="#3d2a1e" stroke-width="2" fill="none" stroke-linecap="round"/>
<circle cx="50" cy="61" r="3" fill="#3d2a1e"/><path d="M50 64 Q47 67 44 65 M50 64 Q53 67 56 65" stroke="#3d2a1e" stroke-width="1.2" fill="none" stroke-linecap="round"/>`,
panda:`<g class="body"><ellipse class="o" cx="50" cy="76" rx="23" ry="18" fill="#fff"/><ellipse cx="30" cy="72" rx="8" ry="13" fill="#2b2b30" transform="rotate(25 30 72)"/><ellipse cx="70" cy="72" rx="8" ry="13" fill="#2b2b30" transform="rotate(-25 70 72)"/><ellipse cx="34" cy="91" rx="10" ry="6" fill="#2b2b30"/><ellipse cx="66" cy="91" rx="10" ry="6" fill="#2b2b30"/></g><circle cx="32" cy="28" r="10" fill="#2b2b30"/><circle cx="68" cy="28" r="10" fill="#2b2b30"/><circle class="o" cx="50" cy="47" r="23" fill="#fff"/><ellipse cx="40" cy="47" rx="7" ry="8.5" fill="#2b2b30" transform="rotate(35 40 47)"/><ellipse cx="60" cy="47" rx="7" ry="8.5" fill="#2b2b30" transform="rotate(-35 60 47)"/><circle cx="41" cy="46" r="3.6" fill="#fff"/><circle cx="59" cy="46" r="3.6" fill="#fff"/><g class="eo"><circle cx="41" cy="46" r="2.3" fill="#24222a"/><circle cx="59" cy="46" r="2.3" fill="#24222a"/><circle cx="40" cy="45" r=".9" fill="#fff"/><circle cx="58" cy="45" r=".9" fill="#fff"/></g><path class="ec" d="M38 46 Q41 49 44 46 M56 46 Q59 49 62 46" stroke="#24222a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path class="eh" d="M38 47 Q41 42 44 47 M56 47 Q59 42 62 47" stroke="#24222a" stroke-width="1.8" fill="none" stroke-linecap="round"/><ellipse cx="50" cy="57" rx="4" ry="3" fill="#2b2b30"/><path d="M50 60 Q47 63 44 61 M50 60 Q53 63 56 61" stroke="#555" stroke-width="1.3" fill="none" stroke-linecap="round"/>`,
penguin:`<g class="tail"><ellipse cx="24" cy="68" rx="7" ry="18" fill="#29385a" transform="rotate(28 24 68)"/><ellipse cx="76" cy="68" rx="7" ry="18" fill="#29385a" transform="rotate(-28 76 68)"/></g><ellipse cx="39" cy="92" rx="10" ry="4.5" fill="#ff9f29"/><ellipse cx="61" cy="92" rx="10" ry="4.5" fill="#ff9f29"/><g class="body"><ellipse cx="50" cy="63" rx="26" ry="30" fill="#29385a"/><ellipse class="o" cx="50" cy="69" rx="18" ry="22" fill="#fff"/></g><circle cx="50" cy="40" r="22" fill="#29385a"/><circle cx="42" cy="43" r="10" fill="#fff"/><circle cx="58" cy="43" r="10" fill="#fff"/><g class="eo"><circle cx="43" cy="42" r="2.7" fill="#24222a"/><circle cx="57" cy="42" r="2.7" fill="#24222a"/><circle cx="42" cy="41" r=".9" fill="#fff"/><circle cx="56" cy="41" r=".9" fill="#fff"/></g><path class="ec" d="M40 42 Q43 45 46 42 M54 42 Q57 45 60 42" stroke="#24222a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path class="eh" d="M40 43 Q43 38 46 43 M54 43 Q57 38 60 43" stroke="#24222a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M44 50 L56 50 L50 58Z" fill="#ff9f29"/>`,
owl:`<g class="tail"><ellipse cx="25" cy="67" rx="9" ry="20" fill="#72492b" transform="rotate(14 25 67)"/><ellipse cx="75" cy="67" rx="9" ry="20" fill="#72492b" transform="rotate(-14 75 67)"/></g><ellipse cx="40" cy="92" rx="7" ry="4" fill="#ff9f29"/><ellipse cx="60" cy="92" rx="7" ry="4" fill="#ff9f29"/><g class="body"><ellipse cx="50" cy="62" rx="26" ry="30" fill="#99683d"/><ellipse cx="50" cy="71" rx="17" ry="19" fill="#f5dfab"/></g><path d="M28 36 L27 15 L44 27Z M72 36 L73 15 L56 27Z" fill="#80532f"/><circle cx="50" cy="42" r="23" fill="#99683d"/><circle cx="40" cy="42" r="11" fill="#fff"/><circle cx="60" cy="42" r="11" fill="#fff"/><circle cx="40" cy="42" r="6" fill="#ff9f29"/><circle cx="60" cy="42" r="6" fill="#ff9f29"/><g class="eo"><circle cx="40" cy="42" r="3.4" fill="#24222a"/><circle cx="60" cy="42" r="3.4" fill="#24222a"/><circle cx="39" cy="41" r=".9" fill="#fff"/><circle cx="59" cy="41" r=".9" fill="#fff"/></g><path class="ec" d="M37 42 Q40 45 43 42 M57 42 Q60 45 63 42" stroke="#24222a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path class="eh" d="M37 43 Q40 38 43 43 M57 43 Q60 38 63 43" stroke="#24222a" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M45.5 49 L54.5 49 L50 57Z" fill="#e8891c"/>`
};
const ZZ='<g class="zz"><text x="68" y="34" font-size="13">z</text><text x="74" y="26" font-size="10">z</text><text x="79" y="19" font-size="8">z</text></g>';
const petMarkup=k=>PET_SVG[k]+ZZ;
function drawPet(){$('pet').innerHTML=petMarkup(db.companion)}
let cheerT;
function cheer(ms){const p=$('pet');p.classList.add('cheer');clearTimeout(cheerT);cheerT=setTimeout(()=>p.classList.remove('cheer'),ms||3000)}
$('pet').addEventListener('click',()=>cheer(1100));

/* ---------- scene ---------- */
(function(){const g=$('flowers'),cols=['#ff9ac1','#fff','#ffd45e','#ff8a6b'];
  for(let i=0;i<16;i++){const x=12+i*24.5+(i%3)*4,y=250+(i*37%40)+Math.sin(i)*6,s=sv('g',{class:'sway',transform:'translate('+x+','+y+')'},g);
    sv('line',{x1:0,y1:0,x2:0,y2:-11,stroke:'#3d8247','stroke-width':2},s);sv('circle',{cy:-13,r:4.2,fill:cols[i%4]},s);sv('circle',{cy:-13,r:1.6,fill:'#ffb347'},s)}
  const st=$('stars');for(let i=0;i<16;i++)sv('circle',{cx:(i*53+17)%390+5,cy:(i*29+11)%110+8,r:i%3?1.1:1.8,fill:'#fff',class:'twinkle',style:'animation-delay:-'+(i%5)+'s'},st);
  const ff=$('fireflies');for(let i=0;i<9;i++)sv('circle',{cx:(i*47+30)%360+20,cy:200+(i*31)%85,r:2.4,fill:'#fff6a8',class:'ff',style:'animation-delay:-'+(i%4)+'s;animation-duration:'+(4+i%3)+'s'},ff)})();
const remaining=()=>{const t=db.timer;if(!t)return db.minutes*60;if(t.up&&!t.paused)return Math.max(0,(Date.now()-t.start)/1000);return t.paused?t.left:Math.max(0,(t.endAt-Date.now())/1000)};
const progress=()=>db.timer?(db.timer.up?Math.min(1,remaining()/db.timer.total):1-remaining()/db.timer.total):0;
const isNight=()=>{const h=new Date().getHours();return h>=19||h<6};
let forceNight=null,lastNight=null;
function setNight(n){
  $('scene').classList.toggle('night',n);
  $('stars').style.display=n?'':'none';
  $('nightov').setAttribute('opacity',n?.3:0);
  renderWorld()}
function drawScene(){
  const n=forceNight!==null?forceNight:isNight();if(n!==lastNight){lastNight=n;setNight(n)}
  const p=db.timer?progress():.3,x=50+300*p,y=190-Math.sin(Math.PI*p)*120+p*40;
  $('sun').style.transform='translate('+x.toFixed(1)+'px,'+y.toFixed(1)+'px)';
  $('tint').setAttribute('opacity',(db.timer&&!lastNight?Math.pow(p,2)*.3:0).toFixed(2));
  const pet=$('pet');pet.classList.toggle('sleep',!!(db.timer&&db.timer.paused));pet.classList.toggle('work',!!(db.timer&&!db.timer.paused));
  $('scene').classList.toggle('paused',!!(db.timer&&db.timer.paused));
}
const WORLD=[{id:'flowers',at:1,name:'Wildflowers',e:'🌼'},{id:'house',at:3,name:'A cozy house',e:'🏡'},{id:'pond',at:8,name:'A pond with ducks',e:'🦆'},{id:'sheep',at:15,name:'Fluffy sheep',e:'🐑'},{id:'village',at:25,name:'A little village',e:'🏘️'}];
const unlocked=n=>WORLD.filter(w=>n>=w.at).length;
function renderWorld(){
  const st=stats(),n=st.n,show=(id,on)=>$(id).style.display=on?'':'none';
  show('w-house',n>=3);show('w-pond',n>=8);show('w-sheep',n>=15);show('w-village',n>=25);
  const fl=Math.min(16,n*2);[...$('flowers').children].forEach((f,i)=>f.style.display=i<fl?'':'none');
  const sc=.5+Math.min(n,20)/40;$('treeG').setAttribute('transform','translate(300,206) scale('+sc.toFixed(2)+') translate(0,-86)');
  show('rainbow',st.cur>=3&&!lastNight);show('fireflies',!!lastNight&&st.cur>=2);
  $('decor').innerHTML=db.owned.filter(id=>DECOR[id]).map(id=>{const d=DECOR[id];return '<g transform="translate('+d.x+','+d.y+')">'+d.svg+'</g>'}).join('');
}

/* ---------- ambient sound (generated, no files) ---------- */
let ac,lock,amb=null,noiseBuf=null;
const SND=['off','rain','wind','birds'],SICON=['🔇','🌧️','🍃','🐦'];
function unlockAudio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch(e){}}
function chime(){if(!ac)return;try{ac.resume();[523.25,659.25,783.99,1046.5].forEach((f,i)=>{const o=ac.createOscillator(),g=ac.createGain(),t=ac.currentTime+i*.17;
  o.frequency.value=f;o.connect(g);g.connect(ac.destination);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.2,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+1.3);o.start(t);o.stop(t+1.4)})}catch(e){}}
async function wake(on){try{if(on&&navigator.wakeLock){lock=await navigator.wakeLock.request('screen')}else if(lock){await lock.release();lock=null}}catch(e){}}
function ambStop(){if(!amb)return;const a=amb;amb=null;clearInterval(a.t);try{a.g.gain.setTargetAtTime(0,ac.currentTime,.25);setTimeout(()=>a.nodes.forEach(n=>{try{n.stop&&n.stop();n.disconnect()}catch(e){}}),900)}catch(e){}}
function ambStart(mode){
  try{
    if(!noiseBuf){noiseBuf=ac.createBuffer(1,ac.sampleRate*2,ac.sampleRate);const d=noiseBuf.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}
    const g=ac.createGain();g.gain.value=0;g.connect(ac.destination);g.gain.setTargetAtTime(1,ac.currentTime,.6);
    const src=ac.createBufferSource();src.buffer=noiseBuf;src.loop=true;const f=ac.createBiquadFilter(),v=ac.createGain(),nodes=[src,f,v];
    if(mode==='rain'){f.type='bandpass';f.frequency.value=1500;f.Q.value=.35;v.gain.value=.16}
    else{f.type='lowpass';f.frequency.value=mode==='wind'?450:300;v.gain.value=mode==='wind'?.1:.04;
      const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=.11;lg.gain.value=mode==='wind'?.06:.02;l.connect(lg);lg.connect(v.gain);l.start();nodes.push(l,lg)}
    src.connect(f);f.connect(v);v.connect(g);src.start();
    const a={mode,g,nodes:[...nodes,g],t:0};
    if(mode==='birds')a.t=setInterval(()=>{if(Math.random()<.35)return;const base=ac.currentTime,f0=2300+Math.random()*1800,k=2+Math.floor(Math.random()*3);
      for(let i=0;i<k;i++){const o=ac.createOscillator(),e=ac.createGain(),t=base+i*.14;o.type='sine';o.frequency.setValueAtTime(f0,t);o.frequency.exponentialRampToValueAtTime(f0*(1.25+Math.random()*.3),t+.09);
        e.gain.setValueAtTime(0,t);e.gain.linearRampToValueAtTime(.07,t+.015);e.gain.exponentialRampToValueAtTime(.001,t+.11);o.connect(e);e.connect(g);o.start(t);o.stop(t+.12)}},2600);
    amb=a}catch(e){amb=null}
}
function syncAmbient(){const want=db.timer&&!db.timer.paused&&db.sound!=='off';
  if(!want){ambStop();return}
  if(!ac)return;if(amb&&amb.mode===db.sound)return;ambStop();ambStart(db.sound)}
function drawSound(){$('sndBtn').textContent=SICON[SND.indexOf(db.sound)]||'🔇'}
$('sndBtn').onclick=()=>{unlockAudio();db.sound=SND[(SND.indexOf(db.sound)+1)%4];persist();drawSound();
  toast(db.sound==='off'?'Sounds off':'Plays during your focus sessions: '+db.sound);syncAmbient()};

/* ---------- timer ---------- */
function drawChips(){const c=$('chips');c.textContent='';const presets=[15,25,45,60];
  presets.forEach(m=>{const b=el('button','chip'+(db.minutes===m?' sel':''),m+'m');b.onclick=()=>setMinutes(m);c.append(b)});
  const custom=!presets.includes(db.minutes),b=el('button','chip'+(custom?' sel':''),custom?db.minutes+'m':'Custom');
  b.onclick=()=>{const v=parseInt(prompt('How many minutes? (1 to 180)',db.minutes),10);if(v>=1&&v<=180)setMinutes(v)};c.append(b)}
function setMinutes(m){db.minutes=m;persist();drawChips();tick()}
function tick(){
  const t=db.timer,r=Math.ceil(remaining());
  $('time').textContent=String(Math.floor(r/60)).padStart(2,'0')+':'+String(r%60).padStart(2,'0');
  $('phase').textContent=!t?'Ready when you are':t.paused?'Paused. Your friend is napping':(t.intent||'Deep focus')+(t.with&&t.with.length?' · with '+t.with.map(w=>w.name).join(', '):'');
  $('pause').textContent=t&&t.paused?'Resume':'Pause';
  $('focus').classList.toggle('busy',!!t);
  document.title=t?$('time').textContent+' · Solace':'Solace';
  drawScene();
  if(t&&!t.paused&&remaining()<=0)complete(t.total,t.endAt,true);
}
$('start').onclick=()=>{unlockAudio();$('intent').blur();const total=db.minutes*60;
  db.timer={total,endAt:Date.now()+total*1000,start:Date.now(),paused:false,left:total,intent:$('intent').value.trim()};persist();wake(true);tick();syncAmbient()};
$('pause').onclick=()=>{const t=db.timer;if(!t)return;unlockAudio();
  if(t.paused){if(t.up)t.start=Date.now()-t.left*1000;t.endAt=Date.now()+t.left*1000;t.paused=false;wake(true)}else{t.left=remaining();t.paused=true;wake(false)}persist();tick();syncAmbient()};
$('finish').onclick=()=>{const t=db.timer;if(!t)return;unlockAudio();const done=t.up?remaining():t.total-remaining();
  if(done<60){toast('Focus for at least 1 minute to log it');return}complete(done,Date.now(),false)};
$('cancel').onclick=()=>{if(confirm('Discard this session? It will not be saved.')){db.timer=null;persist();wake(false);tick();syncAmbient()}};
function complete(seconds,end,full){const t=db.timer;
  db.pending={id:Date.now().toString(36)+Math.random().toString(36).slice(2,6),start:t.start,end,seconds:Math.round(seconds),intent:t.intent,with:t.with||[],note:'',mood:2};
  db.timer=null;persist();wake(false);$('intent').value='';if(full){chime();burst()}tick();syncAmbient();cheer(3500);openSheet(db.pending,false)}

/* ---------- reflection sheet ---------- */
let editing=null,isEdit=false,mood=2;
function openSheet(s,edit){editing=s;isEdit=edit;mood=s.mood;
  $('sheetTitle').textContent=edit?'Edit entry':'Lovely work! 🌱';
  $('sheetSub').textContent=dur(Math.max(1,Math.round(s.seconds/60)))+' of focus'+(s.intent?' on '+s.intent:'');
  $('quote').textContent=edit?'':'“'+QUOTES[Math.floor(Math.random()*QUOTES.length)]+'”';
  $('note').value=s.note;$('skip').textContent=edit?'Close without changes':"Don't save this session";
  const m=$('moods');m.textContent='';
  MOODS.forEach((x,i)=>{const b=el('button',i===mood?'sel':'',x[0]);b.append(el('small','',x[1]));b.onclick=()=>{mood=i;[...m.children].forEach((c,j)=>c.classList.toggle('sel',i===j))};m.append(b)});
  $('modal').classList.add('on')}
function closeSheet(){$('note').blur();$('modal').classList.remove('on');editing=null}
$('note').oninput=()=>{if(!isEdit&&db.pending){db.pending.note=$('note').value;persist()}};
let newId=null;
$('save').onclick=()=>{if(!editing)return;
  const before=unlocked(stats().n);
  editing.note=$('note').value.trim();editing.mood=mood;
  let msg='';
  if(!isEdit){db.sessions.push(editing);newId=editing.id;db.pending=null;
    msg='+'+coinsFor(editing)+' 🪙 · A new apple grew 🍎';
    const after=WORLD.filter(w=>stats().n>=w.at);if(after.length>before)msg='+'+coinsFor(editing)+' 🪙 · New in your meadow: '+after[after.length-1].name+' '+after[after.length-1].e}
  persist();closeSheet();renderAll();if(!isEdit){burst();cheer(3000);toast(msg)}};
$('skip').onclick=()=>{if(!isEdit){if(!confirm('Throw away this session?'))return;db.pending=null;persist()}closeSheet()};


/* ---------- journal ---------- */
function iconBtn(label,path,fn){const b=el('button','icon');b.setAttribute('aria-label',label);b.innerHTML='<svg viewBox="0 0 24 24"><path d="'+path+'"/></svg>';b.onclick=fn;return b}
function renderJournal(){const list=$('list');list.textContent='';
  const all=[...db.sessions].sort((a,b)=>b.end-a.end);
  $('journalSub').textContent=all.length?'Everything you have done. Look at that!':'';
  const lw=$('lastweek');lw.textContent='';
  const wk=all.filter(s=>dayKey(s.end)===dayKey(daysAgo(7)));
  if(wk.length){const c=el('div','lw card');c.append(el('b','','📅 A week ago today you focused for '+dur(mins(wk))));
    const t=wk.find(s=>s.note)||wk[0];c.append(el('p','',t.note?'“'+t.note.slice(0,120)+'”':'You did '+wk.length+(wk.length===1?' session.':' sessions.')));lw.append(c)}
  if(!all.length){const e=el('div','empty');e.append(el('div','','🍎'),el('p','','No entries yet. Finish a focus session and your first win lands here.'));list.append(e);return}
  let last='';
  all.forEach((s,i)=>{const k=dayKey(s.end);
    if(k!==last){last=k;const name=k===dayKey(daysAgo(0))?'Today':k===dayKey(daysAgo(1))?'Yesterday':new Date(s.end).toLocaleDateString([],{weekday:'long',month:'short',day:'numeric'});
      const h=el('div','day');h.append(el('span','',name),el('span','',dur(mins(all.filter(x=>dayKey(x.end)===k)))));list.append(h)}
    const card=el('article','entry card');card.style.animationDelay=Math.min(i,8)*45+'ms';
    const top=el('div','top'),meta=el('div','meta');
    const long=(s.intent||'').length>22; // a long topic gets its own full-width line under the header
    meta.append(el('b','',dur(Math.max(1,Math.round(s.seconds/60)))),el('small','',clock(s.end)+(s.intent&&!long?' · '+s.intent:'')));
    top.append(el('div','badge',MOODS[s.mood][0]),meta,
      iconBtn('Edit entry','M4 20h4L19 9l-4-4L4 16zM13 7l4 4',()=>openSheet(s,true)),
      iconBtn('Delete entry','M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v5M14 11v5',()=>remove(s,card)));
    card.append(top);if(long)card.append(el('div','topic',s.intent));if(s.note)card.append(el('div','note',s.note));list.append(card)})}
function remove(s,card){if(card.classList.contains('gone'))return;card.classList.add('gone');
  db.sessions=db.sessions.filter(x=>x.id!==s.id);persist();setTimeout(renderAll,300);
  toast('Entry deleted','Undo',()=>{db.sessions.push(s);persist();renderAll()})}

/* ---------- apple tree (tap a ripe apple to harvest it) ---------- */
let picked=null;
function renderTree(){
  const T=$('tree');T.textContent='';
  const defs=sv('defs',{},T),lg=sv('linearGradient',{id:'ts',x1:0,y1:0,x2:0,y2:1},defs);
  sv('stop',{offset:0,'stop-color':'#9bd7f2'},lg);sv('stop',{offset:1,'stop-color':'#f4f7d4'},lg);
  sv('rect',{width:400,height:380,fill:'url(#ts)'},T);
  sv('circle',{cx:340,cy:60,r:26,fill:'#ffe27a'},T);
  const cl=sv('g',{class:'cl a',opacity:.9},T),cg=sv('g',{transform:'translate(0,34)'},cl);
  sv('ellipse',{cx:40,cy:20,rx:36,ry:13,fill:'#fff'},cg);sv('ellipse',{cx:54,cy:11,rx:20,ry:13,fill:'#fff'},cg);
  sv('path',{d:'M0 300 Q100 262 200 290 T400 272 V380 H0Z',fill:'#8ccf74'},T);
  sv('path',{d:'M0 335 Q120 305 240 328 T400 318 V380 H0Z',fill:'#6bbb5f'},T);
  sv('path',{d:'M184 330 Q192 270 188 210 L212 210 Q208 270 220 330Z',fill:'#8a5a33'},T);
  const can=sv('g',{class:'leaves'},T);
  [[200,140,96],[130,170,66],[270,170,66],[170,100,60],[240,100,60],[200,190,58]].forEach((c,i)=>sv('circle',{cx:c[0],cy:c[1],r:c[2],fill:i%2?'#5dba62':'#4fa35a'},can));
  [[160,90,22],[250,120,18],[120,160,16]].forEach(c=>sv('circle',{cx:c[0],cy:c[1],r:c[2],fill:'#86d57a',opacity:.6},can));
  const all=db.sessions,shown=all.slice(-60),N=Math.max(shown.length,12);
  if(!all.some(s=>s===picked))picked=null;
  shown.forEach((s,i)=>{
    const r=Math.sqrt((i+.5)/N),a=i*2.39996,x=200+Math.cos(a)*r*118,y=145+Math.sin(a)*r*84;
    const g=sv('g',{class:'apple'+(s.id===newId?' new':''),transform:'translate('+x.toFixed(1)+','+y.toFixed(1)+')'},can);g.dataset.i=all.length-shown.length+i;
    const c=sv('g',{class:'c'},g);
    if(s.h!==1)sv('circle',{r:18,fill:'#ffe27a',opacity:.55},c);
    sv('circle',{r:13,fill:MOODS[s.mood][2]},c);sv('circle',{cx:-4,cy:-4,r:3.4,fill:'#fff',opacity:.55},c);
    sv('path',{d:'M0 -11 Q1 -17 4 -18',stroke:'#6b4423','stroke-width':2,fill:'none','stroke-linecap':'round'},c);
    sv('ellipse',{cx:7,cy:-15,rx:5,ry:2.6,fill:'#3d8247',transform:'rotate(-25 7 -15)'},c);
    if(s===picked)sv('circle',{r:19,fill:'none',stroke:'#fff','stroke-width':3},g);
    sv('circle',{r:20,fill:'transparent'},g)});
  const fallen=all.length-shown.length;
  if(fallen>0){const b=sv('g',{transform:'translate(300,332)'},T);sv('path',{d:'M-30 -6 H30 L24 22 H-24Z',fill:'#c98a4a'},b);sv('path',{d:'M-30 -6 H30',stroke:'#a8692e','stroke-width':4,'stroke-linecap':'round'},b);
    [-16,0,16].forEach((x,i)=>sv('circle',{cx:x,cy:-10,r:10,fill:MOODS[(i+1)%4][2]},b));const t=sv('text',{x:0,y:44,'text-anchor':'middle','font-size':14,'font-weight':800,fill:'#2f5d3a'},b);t.textContent='+'+fallen+' in basket'}
  newId=null;
  const ripe=all.filter(s=>s.h!==1).length;$('harvest').style.display=ripe?'':'none';$('harvest').textContent='Harvest all ('+ripe+' ripe) · +'+ripe+' 🪙'}
$('tree').addEventListener('click',e=>{const g=e.target.closest('.apple');
  if(!g){picked=null}else{const s=db.sessions[+g.dataset.i];picked=s;if(s&&s.h!==1){s.h=1;db.extra=(db.extra||0)+1;persist();toast('+1 🪙 apple harvested')}}
  renderTree();peek();renderHead()});
$('harvest').onclick=()=>{const r=db.sessions.filter(s=>s.h!==1);r.forEach(s=>s.h=1);db.extra=(db.extra||0)+r.length;persist();burst();toast('Harvested '+r.length+' apples: +'+r.length+' 🪙');renderAll()};
function peek(){const n=db.sessions.length;
  $('peek').textContent=picked?MOODS[picked.mood][0]+' '+new Date(picked.end).toLocaleDateString([],{month:'short',day:'numeric'})+' · '+dur(Math.max(1,Math.round(picked.seconds/60)))+' · '+(picked.note||picked.intent||'Focused session').slice(0,90)
    :n?'You showed up '+n+(n===1?' time':' times')+'. That counts. 💚':''}
function renderWins(){
  const all=db.sessions,today=all.filter(s=>dayKey(s.end)===dayKey(Date.now()));
  $('winsSub').textContent=all.length?'One apple per session. Tap a glowing apple to harvest it.':'Your first session grows the first apple.';
  const st=$('stats');st.textContent='';
  [[dur(mins(today)),'focused today'],[streak()+' 🔥','day streak'],[all.length,'sessions done'],[dur(mins(all)),'all time']].forEach(([v,l])=>{const d=el('div','stat card');d.append(el('b','',v),el('span','',l));st.append(d)});
  const vals=[6,5,4,3,2,1,0].map(n=>{const t=daysAgo(n);return{m:mins(all.filter(s=>dayKey(s.end)===dayKey(t))),l:new Date(t).toLocaleDateString([],{weekday:'narrow'})}});
  const max=Math.max(30,...vals.map(v=>v.m)),bars=$('bars');bars.textContent='';
  vals.forEach((v,i)=>{const b=el('div','bar'),c=el('div','col'+(v.m?'':' zero'));c.style.height=Math.max(5,v.m/max*92)+'px';c.style.animationDelay=i*60+'ms';b.append(el('span','',v.m||''),c,el('span','',v.l));bars.append(b)});
  renderTree();peek()}

/* ---------- goals, quests, badges ---------- */
const QUESTS=[
 {id:'s5',t:'Complete 5 sessions',need:5,r:10,f:ss=>ss.length},
 {id:'m150',t:'Focus for 150 minutes',need:150,r:15,f:ss=>mins(ss)},
 {id:'am3',t:'3 sessions before noon',need:3,r:12,f:ss=>ss.filter(s=>new Date(s.end).getHours()<12).length},
 {id:'d4',t:'Focus on 4 different days',need:4,r:12,f:ss=>new Set(ss.map(s=>dayKey(s.end))).size},
 {id:'long',t:'Finish a 45-minute session',need:1,r:10,f:ss=>ss.some(s=>s.seconds>=2700)?1:0},
 {id:'pm2',t:'2 sessions after 6 PM',need:2,r:8,f:ss=>ss.filter(s=>new Date(s.end).getHours()>=18).length},
 {id:'note4',t:'Write notes in 4 sessions',need:4,r:8,f:ss=>ss.filter(s=>s.note).length}];
function renderGoals(){
  const today=mins(db.sessions.filter(s=>dayKey(s.end)===dayKey(Date.now()))),goal=db.goal||60,pct=Math.min(1,today/goal),C=2*Math.PI*46;
  const ring=$('ring');ring.textContent='';
  ring.innerHTML='<svg viewBox="0 0 112 112"><circle cx="56" cy="56" r="46" fill="none" stroke="#e6dcc0" stroke-width="11"/><circle cx="56" cy="56" r="46" fill="none" stroke="'+(pct>=1?'#7cc36a':'#ffb347')+'" stroke-width="11" stroke-linecap="round" stroke-dasharray="'+(C*pct).toFixed(1)+' '+C.toFixed(1)+'" transform="rotate(-90 56 56)"/><text x="56" y="63" text-anchor="middle" font-size="22" font-weight="800" fill="#3d3a2c">'+Math.round(pct*100)+'%</text></svg>';
  const t=el('div');t.append(el('b','','Daily goal'),el('span','',dur(today)+' of '+dur(goal)));
  const bb=el('button','mini','Change goal');bb.style.marginTop='10px';bb.onclick=changeGoal;t.append(el('br'),bb);ring.append(t);
  const wk=weekStart(),ws=db.sessions.filter(s=>s.end>=wk),wn=Math.floor(wk/(7*864e5)),q=$('quests');q.textContent='';
  [0,1,2].map(k=>QUESTS[(wn+k*2)%7]).forEach(Q=>{
    const v=Q.f(ws),done=v>=Q.need,key=wk+':'+Q.id,got=!!db.claimed[key];
    const c=el('div','quest card'),top=el('div','qt');top.append(el('span','',Q.t));
    const b=el('button','mini '+(got?'ok':done?'':'off'),got?'Claimed ✓':done?'Claim +'+Q.r+' 🪙':'+'+Q.r+' 🪙');
    b.onclick=()=>{if(!done||got)return;db.claimed[key]=1;db.extra=(db.extra||0)+Q.r;persist();burst();toast('Quest complete! +'+Q.r+' 🪙');renderAll()};
    top.append(b);const bar=el('div','qb'),fill=el('b');fill.style.width=Math.min(100,v/Q.need*100)+'%';bar.append(fill);
    c.append(top,bar,el('small','',Math.min(v,Q.need)+' / '+Q.need));q.append(c)});
  const st=stats(),w=$('world');w.textContent='';
  WORLD.forEach(x=>{const ok=st.n>=x.at,d=el('div','ms card'+(ok?'':' lock'));const m=el('div');m.append(el('div','',x.name),el('small','',ok?'Unlocked':'Unlocks at '+x.at+' sessions ('+Math.max(0,x.at-st.n)+' to go)'));d.append(el('span','',ok?x.e:'🔒'),m);w.append(d)});
  [['🌈','Rainbow','Keep a 3-day streak',st.cur>=3],['✨','Fireflies','2-day streak, after dark',st.cur>=2]].forEach(([e,n,h,ok])=>{const d=el('div','ms card'+(ok?'':' lock')),m=el('div');m.append(el('div','',n),el('small','',ok?'Active':h));d.append(el('span','',ok?e:'🔒'),m);w.append(d)});}
function changeGoal(){const v=parseInt(prompt('Daily goal in minutes? (10 to 600)',db.goal||60),10);if(v>=10&&v<=600){db.goal=v;persist();renderAll()}}
$('goalBtn').onclick=changeGoal;

/* ---------- shop ---------- */
function petIcon(k){return '<svg viewBox="0 0 100 100" class="pet">'+PET_SVG[k]+'</svg>'}
function shopItem(id,it,own,using,art,onClick){const c=el('div','item card'+(using?' using':own?' mine':''));c.dataset.id=id;c.innerHTML=art;
  c.append(el('span','iname',it.n));if(it.d)c.append(el('small','',it.d));
  const b=el('button','mini'+(using?' ok':own||coins()>=it.p?'':' off'),using?using:own?'Choose':'🪙 '+it.p);b.onclick=onClick;c.append(b);return c}
function renderShop(){
  const have=coins(),all=[...Object.entries(PETS),...Object.entries(DECOR)],owns=k=>k==='bunny'||db.owned.includes(k),short=n=>'You need '+(n-coins())+' more coins';
  const next=all.filter(([k])=>!owns(k)).sort((a,b)=>a[1].p-b[1].p).find(([,v])=>v.p>have),ready=all.filter(([k,v])=>!owns(k)&&v.p<=have).length;
  const bal=$('bal');bal.textContent='🪙 '+have;
  $('nextTxt').textContent=ready?ready+(ready===1?' thing':' things')+' you can unlock now':next?(next[1].p-have)+' coins to '+next[1].n:'You collected everything 🎉';
  $('nextFill').style.width=(ready||!next?100:Math.round(have/next[1].p*100))+'%';
  const pets=$('pets');pets.textContent='';
  $('petCount').textContent=Object.keys(PETS).filter(owns).length+' of '+Object.keys(PETS).length;
  Object.entries(PETS).forEach(([k,P])=>pets.append(shopItem(k,P,owns(k),db.companion===k&&'With you ✓',petIcon(k),()=>{if(db.companion===k)return;if(!owns(k)){if(coins()<P.p){toast(short(P.p));return}db.owned.push(k);toast('You adopted the '+P.n.toLowerCase()+'! 💛')}db.companion=k;persist();drawPet();cheer(2500);renderAll()})));
  const ds=$('decos');ds.textContent='';
  $('decoCount').textContent=Object.keys(DECOR).filter(owns).length+' of '+Object.keys(DECOR).length;
  Object.entries(DECOR).sort((a,b)=>a[1].p-b[1].p).forEach(([k,D])=>ds.append(shopItem(k,D,owns(k),owns(k)&&'In meadow ✓','<svg viewBox="-34 -62 68 72">'+D.svg+'</svg>',()=>{if(owns(k))return;if(coins()<D.p){toast(short(D.p));return}db.owned.push(k);persist();toast(D.n+' added to your meadow!');renderAll()})))}

function renderHead(){const h=new Date().getHours();
  $('hello').textContent=h<5?'Night owl':h<12?'Good morning':h<18?'Good afternoon':'Good evening';
  const m=mins(db.sessions.filter(s=>dayKey(s.end)===dayKey(Date.now())));
  $('todayLine').textContent=m?dur(m)+' focused today':"Let's get one session in";
  $('streakPill').textContent='🔥 '+streak();$('coinPill').textContent='🪙 '+coins();
  const goal=db.goal||60;$('goalTxt').textContent='Daily goal · '+Math.min(m,goal)+' / '+goal+' min'+(m>=goal?' ✓':'');$('goalFill').style.width=Math.min(100,m/goal*100)+'%'}
function renderAll(){renderHead();renderJournal();renderWins();renderGoals();renderShop();renderWorld()}

/* ---------- backup (old Orbit backups still work) ---------- */
$('export').onclick=async()=>{const name='orbit-backup.json',data=JSON.stringify({v:2,sessions:db.sessions,owned:db.owned,companion:db.companion,extra:db.extra||0,claimed:db.claimed,goal:db.goal,brain:db.brain,ach:db.ach,chat:db.chat,memory:db.memory,prefs:db.prefs,userName:db.userName,userAge:db.userAge,userRole:db.userRole,profileAsked:db.profileAsked,weekStart:db.weekStart});
  try{const f=new File([data],name,{type:'application/json'});if(navigator.canShare&&navigator.canShare({files:[f]})){await navigator.share({files:[f]});return}}catch(e){if(e.name==='AbortError')return}
  const a=el('a');a.href=URL.createObjectURL(new Blob([data],{type:'application/json'}));a.download=name;a.click()};
$('import').onclick=()=>$('file').click();
$('file').onchange=async e=>{const f=e.target.files[0];if(!f)return;
  try{const raw=JSON.parse(await f.text()),inc=raw.sessions,have=new Set(db.sessions.map(s=>s.id));
    const good=inc.filter(s=>s&&s.id&&!have.has(s.id)&&Number.isFinite(s.end)&&Number.isFinite(s.seconds)).map(s=>({id:String(s.id),start:+s.start||s.end,end:s.end,seconds:s.seconds,intent:String(s.intent||''),note:String(s.note||''),mood:MOODS[s.mood]?s.mood:2,h:s.h===1?1:0,mz:s.mz===1?1:0,with:Array.isArray(s.with)?s.with.filter(w=>w&&w.id).map(w=>({id:String(w.id),name:String(w.name||'A friend')})):[]}));
    db.sessions.push(...good);
    if(raw.v===2){(raw.owned||[]).forEach(id=>{if((DECOR[id]||PETS[id])&&!db.owned.includes(id))db.owned.push(id)});
      if(PETS[raw.companion]&&(raw.companion==='bunny'||db.owned.includes(raw.companion)))db.companion=raw.companion;
      db.extra=Math.max(db.extra||0,+raw.extra||0);Object.assign(db.claimed,raw.claimed||{});if(raw.goal>=10)db.goal=raw.goal;
      db.ach=Object.assign({},raw.ach||{},db.ach||{});if(Array.isArray(raw.brain)){const have_=new Set((db.brain||[]).map(t=>t.id));db.brain=[...(db.brain||[]),...raw.brain.filter(t=>t&&t.t&&!have_.has(t.id))]}
      if(!(db.chat||[]).length&&Array.isArray(raw.chat))db.chat=raw.chat.filter(m=>m&&typeof m.content==='string').map(m=>({role:m.role==='user'?'user':'assistant',content:m.content,hidden:!!m.hidden}));
      if(!db.prefs&&raw.prefs&&typeof raw.prefs==='object'){const a=v=>Array.isArray(v)?v.filter(x=>typeof x==='string').slice(0,50):[],k=v=>a(v).filter(x=>['morning','afternoon','evening'].includes(x));db.prefs={busy:k(raw.prefs.busy),free:k(raw.prefs.free),rejected:a(raw.prefs.rejected),gapsOff:!!raw.prefs.gapsOff}}
      if(!db.memory&&raw.memory&&typeof raw.memory.text==='string')db.memory=raw.memory;if(!db.userName&&raw.userName)db.userName=String(raw.userName).slice(0,30);if(!db.userAge&&+raw.userAge>=5&&+raw.userAge<=99)db.userAge=+raw.userAge;if(!db.userRole&&raw.userRole)db.userRole=String(raw.userRole).slice(0,40);if([0,1,6].includes(raw.weekStart))db.weekStart=raw.weekStart}
    persist();drawPet();renderAll();toast('Restored '+good.length+' entries')}catch(err){toast("That file isn't a backup")}
  e.target.value=''};
$('wipe').onclick=()=>{if(confirm('Delete ALL your sessions? Your coins and shop items stay. This cannot be undone.')){db.sessions=[];persist();renderAll();toast('All entries deleted')}};

/* ---------- navigation ---------- */
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{const v=b.dataset.v;
  document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x===b));
  document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x.id===v));renderAll();$(v).scrollTop=0});

/* ---------- petal burst: loop runs only while petals are falling ---------- */
const fx=$('fx'),fc=fx.getContext('2d');let bits=[],raf=0,last=0;
function burst(){if(calm)return;const cols=['#ff9ac1','#ffd45e','#7cc36a','#fff','#ffb347'];
  fx.width=innerWidth;fx.height=innerHeight;
  for(let i=0;i<60;i++){const a=Math.random()*TAU,v=Math.random()*320+80;bits.push({x:innerWidth/2,y:innerHeight*.4,vx:Math.cos(a)*v,vy:Math.sin(a)*v-220,r:Math.random()*TAU,vr:Math.random()*8-4,life:2,c:cols[i%5]})}
  if(!raf){last=performance.now();raf=requestAnimationFrame(step)}}
function step(now){const dt=Math.min(.05,(now-last)/1000);last=now;fc.clearRect(0,0,fx.width,fx.height);
  bits=bits.filter(b=>(b.life-=dt)>0);
  bits.forEach(b=>{b.vy+=420*dt;b.vx*=.985;b.x+=b.vx*dt;b.y+=b.vy*dt;b.r+=b.vr*dt;fc.save();fc.translate(b.x,b.y);fc.rotate(b.r);fc.globalAlpha=Math.min(1,b.life);fc.fillStyle=b.c;fc.beginPath();fc.ellipse(0,0,7,3.5,0,0,TAU);fc.fill();fc.restore()});
  raf=bits.length?requestAnimationFrame(step):0;if(!raf)fc.clearRect(0,0,fx.width,fx.height)}

/* ---------- boot ---------- */
drawPet();drawSound();drawChips();renderAll();tick();
if(db.pending)openSheet(db.pending,false);
setInterval(()=>{if(!document.hidden)tick()},1000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){tick();renderHead();if(db.timer&&!db.timer.paused)wake(true)}});
const sp=$('splash');const hideSplash=()=>{sp.classList.add('off');document.documentElement.classList.remove('booting')};sp.onclick=hideSplash;
const startSplash=()=>requestAnimationFrame(()=>requestAnimationFrame(()=>{sp.classList.add('go');setTimeout(hideSplash,calm?900:3100)}));
document.readyState==='complete'?startSplash():addEventListener('load',startSplash);
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js').catch(()=>{});
