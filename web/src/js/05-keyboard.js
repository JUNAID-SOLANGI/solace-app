(()=>{document.head.insertAdjacentHTML('beforeend',`<style>:root{--kbd:.25s;--kbe:cubic-bezier(.38,.7,.125,1)}html,body{overflow:hidden}
.view{transition:bottom var(--kbd) var(--kbe),padding-bottom var(--kbd) var(--kbe),opacity .3s,transform .3s}
.kb .view{bottom:var(--kb);padding-bottom:12px}
nav{transition:translate var(--kbd) var(--kbe),opacity .2s}.kb nav{translate:0 140%;opacity:0;pointer-events:none}
#ov,#sset{transition:bottom var(--kbd) var(--kbe)}.kb #ov,.kb #sset{bottom:var(--kb)}
.modal{transition:opacity .25s,visibility .25s,height var(--kbd) var(--kbe)!important}.kb .modal{top:0!important;height:calc(100% - var(--kb))!important}
.kb .sheet{max-height:calc(100% - var(--st) - 8px);padding-bottom:14px}.kb .sheet #quote{display:none}.kb .sheet textarea{height:96px}
#chat.on{display:flex;flex-direction:column}#chat>*{flex-shrink:0}#bar{margin-top:auto}</style>`);
const typing=e=>e&&e.matches('textarea,input:not([type=file])');
// h = keyboard height, d = the keyboard's own animation duration (seconds) so the page moves in lockstep with it
window.kb=(h,d)=>{const r=document.documentElement,dur=d||.25,ch=document.getElementById('chat');
 const stick=ch&&ch.classList.contains('on')&&ch.scrollHeight-ch.scrollTop-ch.clientHeight<220;
 r.style.setProperty('--kbd',dur+'s');r.style.setProperty('--kb',h+'px');r.classList.toggle('kb',h>0);
 if(stick){const t0=performance.now();(function f(){ch.scrollTop=ch.scrollHeight;if(performance.now()-t0<dur*1000+90)requestAnimationFrame(f)})()}
 else if(h>0)setTimeout(()=>{const a=document.activeElement;if(!typing(a))return;const c=a.closest('#ov>div,#achov>div,#jed>div,#frp>div,#sset>div,.view,.sheet');if(c&&c.id!=='chat')c.scrollTop+=a.getBoundingClientRect().top-c.getBoundingClientRect().top-c.clientHeight/3},dur*1000+40)};
// tap anywhere else (or press return) to close the keyboard
let x,y;addEventListener('pointerdown',e=>{x=e.clientX;y=e.clientY},true);
addEventListener('pointerup',e=>{const a=document.activeElement;if(typing(a)&&!e.target.closest('input,textarea,select,#bar')&&Math.hypot(e.clientX-x,e.clientY-y)<10)a.blur()},true);
document.querySelector('#bar button').addEventListener('pointerdown',e=>e.preventDefault());
addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')&&!e.target.closest('#bar'))e.target.blur()});
})();