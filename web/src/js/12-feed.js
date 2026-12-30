(()=>{
// Daily Feed: topics come from the habits in your journal; Serper finds fresh reads; the LLM writes the feed. Once per day.
const nat=window.__nat,nav=document.querySelector('nav'),dk=t=>new Date(t).toDateString(),esc=t=>String(t==null?'':t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;'),PAL=['#4f9a3a','#e07a1f','#3b8fd6','#9b6bd6'];
document.head.insertAdjacentHTML('beforeend',`<style>.fd .hero{background:linear-gradient(135deg,#2f5d3a,#4f9a3a);color:#fffaf0;border-radius:24px;padding:16px 18px;margin:12px 0;box-shadow:0 6px 0 #234a2d}.fd .hero small{letter-spacing:.14em;opacity:.8;font-weight:800}.fd .hero p{margin:6px 0 0;font-weight:700;font-size:16px;line-height:1.4}
.fd .hh{display:flex;align-items:center;gap:10px;margin:22px 4px 6px}.fd .hh i{width:12px;height:12px;border-radius:50%}.fd .hh b{font-size:19px}.fd .hh span{margin-left:auto;font-size:12px;color:#6b7a5f;font-weight:700}.fd .blurb{margin:0 4px 8px;color:#6b7a5f}
.fd .it{background:#fffaf0;border-radius:22px;padding:14px 16px;margin:10px 0;box-shadow:0 4px 0 #eadfc0;border-left:5px solid var(--c)}.fd .it .m{font-size:12px;color:#6b7a5f;font-weight:700}.fd .it h3{margin:4px 0 6px;font-size:17px;line-height:1.3}.fd .it p{margin:0;color:#4f5f47;line-height:1.5}
.fd .why{margin:10px 0 2px;padding:8px 12px;background:#f0f6e3;border-radius:14px;font-size:13px;color:#2f5d3a}.fd .why b{display:block;font-size:11px;letter-spacing:.12em;margin-bottom:2px}
.fd .acts{display:flex;gap:8px;margin-top:12px}.fd .acts a,.fd .acts button{padding:9px 14px;border-radius:14px;font-weight:800;font-size:13px;text-decoration:none;background:#fff;border:2px solid #eadfc0;color:#2f5d3a}.fd .acts a.go{background:#f2993a;border-color:#d97f1f;color:#fff}
.fd .sk{height:120px;border-radius:22px;margin:12px 0;background:linear-gradient(90deg,#fffaf0 25%,#f3ecd7 50%,#fffaf0 75%);background-size:200% 100%;animation:fdsh 1.3s infinite}@keyframes fdsh{to{background-position:-200% 0}}
.fd .chips{display:flex;gap:8px;overflow-x:auto;margin:10px 0}.fd .chips span{white-space:nowrap;padding:7px 12px;border-radius:999px;background:#fffaf0;border:2px solid #eadfc0;font-weight:800;font-size:13px}.fd .st{margin:6px 4px;color:#6b7a5f;font-size:13px;font-weight:700}
.fd .card2{background:#fffaf0;border-radius:24px;padding:22px 18px;margin:16px 0;text-align:center;box-shadow:0 4px 0 #eadfc0}.fd .card2 p{color:#4f5f47}.fd .view-in{animation:fdup .5s cubic-bezier(.16,1,.3,1) backwards}@keyframes fdup{from{opacity:0;transform:translateY(14px)}}
nav button{min-width:0;padding-left:0!important;padding-right:0!important}nav button span,nav button{font-size:10.5px}</style>`);
const view=document.createElement('section');view.className='view fd';view.id='feed';document.getElementById('chat').after(view);
const b=document.createElement('button');b.dataset.v='feed';b.innerHTML='<svg viewBox="0 0 24 24"><path d="M4 5h13v14H4zM17 8h3v9a2 2 0 0 1-2 2M7 9h7M7 13h7"/></svg>Feed';nav.append(b);
b.onclick=()=>{nav.querySelectorAll('button').forEach(x=>x.classList.toggle('on',x===b));document.querySelectorAll('.view').forEach(x=>x.classList.toggle('on',x===view));draw()};
let S={busy:'',err:null};
function habits(){const from=Date.now()-30*864e5,m={};db.sessions.forEach(s=>{const n=(s.intent||'').trim();if(!n||s.end<from)return;const k=n.toLowerCase(),h=m[k]=m[k]||{name:n,n:0,w:0,notes:[]};h.n++;h.w+=1+Math.max(0,1-(Date.now()-s.end)/(14*864e5));if(s.note&&h.notes.length<3)h.notes.push(s.note.slice(0,80))});return Object.values(m).sort((a,c)=>c.w-a.w).slice(0,4)}
const jparse=t=>{const a=t.indexOf('{'),z=t.lastIndexOf('}');let x=t.slice(a,z+1);try{return JSON.parse(x)}catch(e){return JSON.parse(x.replace(/,\s*([}\]])/g,'$1'))}};
async function aiJSON(prompt){let last;for(const [model,tk] of [[db.aiModel||__M1,3000],[__M2,3000],[db.aiModel||__M1,5000]]){try{const raw=await nat({op:'chat',payload:JSON.stringify({model,max_tokens:tk,temperature:.3,messages:[{role:'system',content:'You are a precise assistant. Reply with ONLY valid JSON, no markdown fences, no commentary.'},{role:'user',content:prompt}]})});
 const t=(JSON.parse(raw).choices?.[0]?.message?.content||'').replace(/<think>[\s\S]*?<\/think>/g,'');return jparse(t)}catch(e){last=e}}throw 'The AI answer was unreadable, tap Refresh to try again.'}
async function refresh(manual){if(S.busy)return;S={busy:'Reading your habits...'};draw();
 try{const H=habits();if(!H.length)throw'NOHABITS';
  const ok=async svc=>{try{return await nat({op:'hasKey',svc})}catch(e){return false}};if(!await ok('serper'))throw'NOSERPER';if(!await ok('fireworks'))throw'NOFW';
  const plan=await aiJSON(`The user journals these habits (name, session count, sample notes):\n${H.map(h=>`- ${h.name} (${h.n} sessions)${h.notes.length?' notes: '+h.notes.join(' / '):''}`).join('\n')}\nFor each habit write ONE Google News search query (max 8 words) that finds fresh, genuinely useful reads for someone with that habit (e.g. Reading -> new book releases or reading science; Data management -> data engineering and governance news). Format: {"topics":[{"habit":"exact habit name","query":"..."}]}`).catch(()=>({topics:H.map(h=>({habit:h.name,query:h.name+' latest'}))}));
  S.busy='Searching the web...';draw();const seen=new Set(db.feedLinks||[]);let all=[],groups=[];
  await Promise.all(H.map(async(h,i)=>{const q=(plan.topics||[]).find(t=>String(t.habit).toLowerCase()===h.name.toLowerCase())?.query||h.name+' latest';
   let res=[];for(const tbs of ['qdr:w','qdr:m']){try{res=JSON.parse(await nat({op:'serper',payload:JSON.stringify({q,num:8,tbs})})).news||[]}catch(e){res=[]}res=res.filter(r=>r.link&&!seen.has(r.link));if(res.length>=3)break}
   groups[i]=res.slice(0,5).map(r=>({...r,habit:h.name}))}));
  groups.forEach(g=>all.push(...(g||[])));if(!all.length)throw'No fresh results came back. Check your internet and try again.';
  S.busy='Writing your feed...';draw();
  const src=all.map((r,i)=>`[${i+1}] (${r.habit}) ${r.title} | ${r.snippet||''} | ${r.source||''} | ${r.date||''}`).join('\n');
  const j=await aiJSON(`Write today's personal reading feed for a learner (${new Date().toDateString()}). ${db.userRole?'They are a '+db.userRole.toLowerCase()+'. ':''}Their habits: ${H.map(h=>h.name+' ('+h.n+' sessions)').join(', ')}. Use ONLY these numbered search results, never invent anything, skip weak, clickbait or duplicate items. Format: {"headline":"warm one-line title for today","pick":"ONE concrete thing to read or do today and why, 1-2 sentences","sections":[{"habit":"exact habit name","blurb":"one friendly sentence about this habit","items":[{"h":"headline","s":"1-2 sentence summary","why":"why it fits this person's habit, one sentence","n":1}]}]} where n is the result number. 2-3 items per habit.\n\nRESULTS:\n${src}`);
  const used=[];(j.sections||[]).forEach(s=>(s.items||[]).forEach(i=>{const r=all[(+i.n||0)-1]||{};i.link=r.link;i.src=r.source;i.date=r.date;if(r.link)used.push(r.link)}));
  const counts={};H.forEach(h=>counts[h.name.toLowerCase()]=h.n);
  db.feed={t:Date.now(),j,counts};db.feedLinks=[...used,...(db.feedLinks||[])].slice(0,80);persist();window.hap&&hap('done');S={busy:''}}
 catch(e){S={busy:'',err:String(e&&e.message||e)}}draw()}
function draw(){const f=db.feed,j=f&&f.j;let body='';
 if(S.busy)body=`<div class="st">${esc(S.busy)}</div><div class="sk"></div><div class="sk"></div><div class="sk"></div>`;
 else if(S.err==='NOSERPER'||S.err==='NOFW'||(!f&&!S.err&&!window.SolaceNative?.consented()))body=`<div class="card2"><h2 style="margin:0 0 6px">Turn on your Feed</h2><p>The feed uses AI and news search, based on the habits in your journal.</p><button class="btn" id="fdk">Turn on</button></div>`;
 else if(S.err==='NOHABITS')body=`<div class="card2"><h2 style="margin:0 0 6px">Your feed grows with your habits</h2><p>Give your focus sessions a name, like "Reading", "Data management" or "Learn about AI". After a session or two, Solace will find fresh reads for each habit.</p></div>`;
 else if(S.err)body=`<div class="card2"><h2 style="margin:0 0 6px">That did not work</h2><p>${esc(S.err)}</p><button class="btn" id="fdr">Try again</button></div>`;
 if(!S.busy&&j&&!(S.err==='NOSERPER'||S.err==='NOFW'||S.err==='NOHABITS')){
  body+=`<div class="chips">${(j.sections||[]).map((s,i)=>`<span style="color:${PAL[i%4]}">${esc(s.habit)} · ${(f.counts||{})[String(s.habit).toLowerCase()]||''}</span>`).join('')}</div>`;
  if(j.pick)body+=`<div class="hero view-in"><small>TODAY'S PICK</small><p>${esc(j.pick)}</p></div>`;
  (j.sections||[]).forEach((s,si)=>{const c=PAL[si%4];body+=`<div class="hh"><i style="background:${c}"></i><b>${esc(s.habit)}</b><span>${(f.counts||{})[String(s.habit).toLowerCase()]||0} sessions</span></div>${s.blurb?`<div class="blurb">${esc(s.blurb)}</div>`:''}`;
   (s.items||[]).forEach((i,ii)=>{body+=`<div class="it view-in" style="--c:${c};animation-delay:${(si*3+ii)*50}ms"><div class="m">${esc(i.src||'')}${i.date?' · '+esc(i.date):''}</div><h3>${esc(i.h)}</h3><p>${esc(i.s)}</p><div class="why"><b>WHY FOR YOU</b>${esc(i.why)}</div><div class="acts">${i.link?`<a class="go" href="${esc(i.link)}">Read</a>`:''}<button data-ask="${si}:${ii}">Ask Sprout</button></div></div>`})})}
 const when=f?`Updated ${new Date(f.t).toLocaleString([],{weekday:'short',hour:'numeric',minute:'2-digit'})} · refreshes once a day`:'Not generated yet';
 view.innerHTML=`<h1>Your Feed</h1><div class="sub">${j?esc(j.headline||'Fresh reads for your habits'):'Fresh reads, picked from what you actually do.'}</div><div class="row" style="display:flex;align-items:center;gap:10px;margin:8px 0"><span class="st" style="flex:1;margin:0">${esc(when)}</span><button class="chip" id="fdrf" style="flex:none;padding:8px 16px">Refresh</button></div>${body}`;
 const q=id=>view.querySelector(id);q('#fdrf').onclick=()=>{const f2=db.feed;if(f2&&Date.now()-f2.t<6*36e5&&!S.err)return toast('Your feed refreshes once a day. Next fresh batch tomorrow.');refresh(true)};
 q('#fdk')&&(q('#fdk').onclick=()=>window.__keys&&__keys().then(()=>window.SolaceNative?.consented()&&refresh(true)));q('#fdr')&&(q('#fdr').onclick=()=>refresh(true));
 view.querySelectorAll('[data-ask]').forEach(x=>x.onclick=()=>{const[a,c]=x.dataset.ask.split(':'),sec=j.sections[a],i=sec.items[c],one=t=>String(t||'').replace(/\s+/g,' ').replace(/[\[\]]/g,'').slice(0,400);
  const info=`[From the Solace Feed]\nHabit: ${one(sec.habit)}\nHeadline: ${one(i.h)}\nSummary: ${one(i.s)}\nSource: ${one(i.src)}\nWhy it was picked: ${one(i.why)}\n[End of article]`;
  document.querySelector('nav button[data-v=chat]').click();setTimeout(()=>window.__ask&&__ask('Tell me more about “'+i.h+'” and why it matters for me.',false,info),350)})}
draw();
const daily=async()=>{if(document.hidden||S.busy)return;if(db.feed&&dk(db.feed.t)===dk(Date.now()))return;try{if(!habits().length||!await nat({op:'hasKey',svc:'serper'})||!await nat({op:'hasKey',svc:'fireworks'}))return}catch(e){return}refresh(false)};
document.addEventListener('visibilitychange',daily);setTimeout(daily,4000);
})();
