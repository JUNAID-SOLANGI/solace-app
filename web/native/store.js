// What the app stores require: permission before AI, reporting, terms and privacy, age, and deleting your data.
(()=>{const N=window.SolaceNative,C=window.SOLACE_CONFIG,L=window.SOLACE_LEGAL,$=id=>document.getElementById(id);
const mk=(tag,cls,parent,text)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text!=null)e.textContent=text;parent&&parent.append(e);return e};
document.head.insertAdjacentHTML('beforeend',`<style>.gate{position:fixed;inset:0;z-index:80;background:#0007;display:none;align-items:flex-end}.gate>div{width:100%;max-height:92%;overflow:auto;background:#fffaf0;border-radius:24px 24px 0 0;padding:20px 18px calc(22px + env(safe-area-inset-bottom));color:#3d3a2c;box-sizing:border-box}
.gate ul{padding-left:20px;margin:8px 0}.gate h1{margin:0 0 8px;font-size:24px}.gate h2{font-size:16px;color:#2f5d3a;margin:16px 0 4px}.gate p,.gate li{font-size:14.5px;line-height:1.45}.gate label{display:flex;gap:10px;align-items:flex-start;font-weight:800;font-size:14px;margin:12px 0}.gate input[type=checkbox]{width:22px;height:22px;flex:none;accent-color:#4f9a3a}
.gate .btn{width:100%;margin-top:8px}.gate .alt{display:block;width:100%;padding:12px;font-weight:800;color:#6b7a5f}.lnk{color:#1f7aa8;font-weight:800;text-decoration:underline}.flag{display:block;margin:8px 0 0 auto;font-size:11.5px;font-weight:800;color:#8d9680;background:none;padding:2px 0}
.why-r{display:block;width:100%;text-align:left;padding:13px;margin:6px 0;border-radius:14px;border:2px solid #eadfc0;background:#fff;font-weight:800}</style>`);
const gate=id=>{const o=mk('div','gate',document.body);o.id=id;mk('div',null,o);return o};
const minor=()=>+db.userAge>0&&+db.userAge<13;

// ---------- privacy policy and terms (bundled, so they open without internet) ----------
const legal=gate('legal');
function showLegal(which){const box=legal.firstChild;box.innerHTML=L[which];mk('button','btn',box,'Close').onclick=()=>legal.style.display='none';legal.style.display='flex';box.scrollTop=0}
window.__legal=showLegal;
const links=(p,text)=>{const d=mk('p',null,p);d.append(text+' ');const a=mk('span','lnk',d,'Terms of use');a.onclick=()=>showLegal('terms');d.append(' and ');const b=mk('span','lnk',d,'Privacy policy');b.onclick=()=>showLegal('privacy');d.append('.')};

// ---------- permission before anything goes to an AI company ----------
const con=gate('consent');let waiting=null;
function askConsent(){if(N.consented())return Promise.resolve(true);if(minor()){toast('Sprout is for people aged 13 and over');return Promise.resolve(false)}
 if(waiting)return waiting.p;const w={};w.p=new Promise(res=>w.res=res);waiting=w;
 const box=con.firstChild;box.textContent='';mk('h1',null,box,'Turn on Sprout? 🌱');
 mk('p',null,box,'Sprout and the Feed use outside services. If you turn them on, Solace sends:');
 const u=mk('ul',null,box);[['To Fireworks AI, which writes the replies: ','your messages, your name, age and occupation, your journal notes and totals, and your to-do list.'],['To Serper, a search service: ','short news searches based on the names of your habits.']].forEach(([a,b])=>{const li=mk('li',null,u);mk('b',null,li,a);li.append(b)});
 mk('p',null,box,'They pass through the Solace server. Do not write anything you would not want processed this way. AI replies can be wrong. You can turn this off at any time in Settings.');
 const lab=mk('label',null,box),ck=mk('input',null,lab);ck.type='checkbox';lab.append('I am 13 or older and I agree to send this data.');
 links(box,'See the');
 const done=ok=>{con.style.display='none';waiting=null;if(ok){localStorage.setItem('solace.consent',String(Date.now()));const h=$('msgs')?.previousElementSibling;if(h&&h.classList.contains('card'))h.hidden=true}w.res(ok)};
 mk('button','btn',box,'Agree and turn on').onclick=()=>ck.checked?done(true):toast('Please tick the box first');
 mk('button','alt',box,'Not now').onclick=()=>done(false);
 con.style.display='flex';return w.p}
window.__askConsent=askConsent;
window.__keys=()=>askConsent().then(ok=>{if(ok){toast('Sprout is on');document.querySelector('nav button.on')?.click()}});
document.querySelector('nav button[data-v=chat]')?.addEventListener('click',()=>{if(!N.consented()&&db.profileAsked&&!sessionStorage.getItem('asked')){sessionStorage.setItem('asked','1');askConsent()}});

// ---------- report something offensive (AI replies, feed items, people) ----------
const rep=gate('rep');
function report(kind,content,target){const box=rep.firstChild;box.textContent='';mk('h1',null,box,kind==='user'?'Report this person':'Report this '+(kind==='ai'?'reply':'article'));
 mk('p',null,box,kind==='user'?'We review reports within 24 hours.':'The text is sent to the developer with your report.');
 ['Offensive or hateful','Sexual content','Harmful or dangerous','Harassment or bullying','Wrong or misleading','Something else'].forEach(r=>{mk('button','why-r',box,r).onclick=async()=>{rep.style.display='none';
  try{await N.rpc('submit_report',{p_kind:kind,p_content:content,p_reason:r,p_target:target||null});toast('Thank you. Your report was sent')}catch(e){toast('Could not send the report. Check your connection')}}});
 mk('button','alt',box,'Cancel').onclick=()=>rep.style.display='none';rep.style.display='flex'}
function decorate(){
 document.querySelectorAll('#msgs p:not(.me):not(.live):not(.dots)').forEach(p=>{if(p.querySelector('.flag')||/^Could not reply/.test(p.innerText))return;const text=p.innerText;mk('button','flag',p,'⚑ Report').onclick=()=>report('ai',text)});
 document.querySelectorAll('#feed .it').forEach(i=>{if(!i.querySelector('.flag'))mk('button','flag',i,'⚑ Report').onclick=()=>report('feed',i.innerText.slice(0,1500))});
 const blk=document.querySelector('#frp [data-a=blk]');if(blk&&!blk.parentElement.querySelector('.rp')){const b=mk('button',blk.className+' rp',blk.parentElement,'Report');b.onclick=()=>report('user',document.querySelector('#frp h1')?.textContent||'',blk.dataset.v)}
 const join=document.querySelector('#friends [data-a=join]');if(join&&!$('agree')){const lab=document.createElement('label');lab.style.cssText='display:flex;gap:10px;align-items:flex-start;font-size:13px;font-weight:800;margin:8px 0';const ck=mk('input',null,lab);ck.type='checkbox';ck.id='agree';ck.style.cssText='width:22px;height:22px;flex:none';ck.checked=!!db.agreed;ck.onchange=()=>{db.agreed=ck.checked;persist()};
  lab.append('I am 13 or older. I will be respectful, and I accept the terms and privacy policy.');join.before(lab);const d=document.createElement('div');links(d,'Read the');d.style.fontSize='13px';join.before(d)}
}
let queued=false;new MutationObserver(()=>{if(queued)return;queued=true;requestAnimationFrame(()=>{queued=false;decorate()})}).observe(document.body,{childList:true,subtree:true});decorate();
document.addEventListener('click',e=>{const j=e.target.closest('#friends [data-a=join]');if(j&&(!db.agreed||minor())){e.stopImmediatePropagation();toast(minor()?'Friends is for people aged 13 and over':'Please tick the box to accept the terms')}},true);

// ---------- settings ----------
const list=document.querySelector('#sset .setl');
if(list){mk('div','seth',list,'Privacy');const g=mk('div','setg',list);
 const row=(title,sub,color,fn,value)=>{const r=mk('button','setr',g);r.innerHTML=`<i style="background:${color}"><svg viewBox="0 0 24 24"><path d="M12 3l7 3v5c0 5-3 8-7 10-4-2-7-5-7-10V6z"/></svg></i><span><b></b><small></small></span><u class="${value?'val':'go'}"></u>`;r.querySelector('b').textContent=title;r.querySelector('small').textContent=sub;
  const draw=()=>{if(value)r.querySelector('u').textContent=value()};draw();r.onclick=async()=>{await fn();draw()};document.querySelector('.gear')?.addEventListener('click',draw);return r};
 row('Sprout and Feed','Permission to use AI services','#4f9a3a',async()=>{if(N.consented()){if(confirm('Turn off Sprout and the Feed? Nothing more will be sent to the AI services.')){localStorage.removeItem('solace.consent');toast('Sprout is off')}}else await askConsent()},()=>N.consented()?'On':'Off');
 row('Privacy policy','What is collected and why','#3b8fd6',()=>showLegal('privacy'));
 row('Terms of use','The rules for using Solace','#a0612f',()=>showLegal('terms'));
 row('Contact support',C.supportEmail||'Not set up yet','#e07a1f',()=>{if(C.supportEmail)location.href='mailto:'+C.supportEmail});
 row('Delete all my data','Phone, server and Friends account','#e8443a',async()=>{
  if(!confirm('Delete your journal, chat, coins and any Friends account? This cannot be undone.'))return;if(!confirm('Are you sure? There is no way to get it back.'))return;
  try{if(window.__deleteFriends)await __deleteFriends();await N.deleteAiAccount()}catch(e){toast('Connect to the internet to delete your server data, then try again');return}
  window.persist=()=>{};await N.wipeDevice();location.reload()})}
})();
