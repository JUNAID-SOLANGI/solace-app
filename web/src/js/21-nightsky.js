(()=>{
// The odd shooting star behind the 3D meadow at night.
const scene=document.getElementById('scene');
if(!scene||!window.solace3d)return;
document.head.insertAdjacentHTML('beforeend','<style>#skyfx{position:absolute;inset:0;display:none;overflow:hidden;pointer-events:none;background:#243370}#skyfx.on{display:block}#scene>canvas.c3{position:relative}'+
'#skyfx b{position:absolute;width:70px;height:2px;border-radius:2px;background:linear-gradient(90deg,#fff0,#fff);box-shadow:0 0 6px #cfe0ff;opacity:0;animation:shoot 1.1s ease-in forwards}'+
'@keyframes shoot{0%{transform:rotate(var(--a)) translateX(0) scaleX(.3);opacity:0}20%{opacity:1}100%{transform:rotate(var(--a)) translateX(170px) scaleX(1);opacity:0}}'+'</style>');
const sky=document.createElement('div');sky.id='skyfx';sky.setAttribute('aria-hidden','true');scene.prepend(sky);
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
const showing=()=>sky.classList.contains('on')&&!document.hidden&&document.getElementById('focus').classList.contains('on');
function shoot(){
 const s=document.createElement('b'),left=Math.random()<.5;
 s.style.cssText='top:'+(4+Math.random()*24)+'%;left:'+(left?8+Math.random()*30:62+Math.random()*30)+'%;--a:'+(left?18+Math.random()*18:144+Math.random()*18)+'deg';
 s.onanimationend=()=>s.remove();sky.append(s)}
// first one soon after the meadow is on screen, then every 7 to 18 seconds
let next=Date.now()+3000;
setInterval(()=>{const night=isNight();sky.classList.toggle('on',night);window.__clearSky=night;
 if(!calm&&showing()&&Date.now()>=next){shoot();next=Date.now()+7000+Math.random()*11000}},700);
window.__clearSky=isNight();sky.classList.toggle('on',window.__clearSky);window.__shoot=shoot;
})();
