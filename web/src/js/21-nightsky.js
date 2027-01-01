(()=>{
// Northern lights and the odd shooting star, behind the 3D meadow at night.
const scene=document.getElementById('scene');
if(!scene||!window.solace3d)return;
document.head.insertAdjacentHTML('beforeend','<style>#skyfx{position:absolute;inset:0;display:none;overflow:hidden;pointer-events:none;background:linear-gradient(#0b1236,#1c2c63 55%,#2f4479)}#skyfx.on{display:block}#scene>canvas.c3{position:relative}'+
'#skyfx i{position:absolute;display:block;top:-6%;height:82%;border-radius:45%;filter:blur(9px);transform-origin:50% 100%;will-change:transform,opacity;-webkit-mask-image:linear-gradient(transparent,#000 38%,#000 62%,transparent);mask-image:linear-gradient(transparent,#000 38%,#000 62%,transparent)}'+
'#skyfx .a1{left:-12%;width:72%;background:repeating-linear-gradient(97deg,#4dffb000 0,#5dffb8f0 5%,#4dffb070 9%,#4dffb000 15%);animation:aur 11s ease-in-out infinite alternate}'+
'#skyfx .a2{left:28%;width:80%;top:2%;background:repeating-linear-gradient(83deg,#37e6d000 0,#45f0dcd0 6%,#a48cff80 11%,#37e6d000 18%);animation:aur 14s ease-in-out -5s infinite alternate-reverse}'+
'#skyfx .a3{left:8%;width:88%;top:-14%;background:linear-gradient(100deg,#0000,#5dffa0a0 30%,#c48cffa0 62%,#0000);animation:aur 17s ease-in-out -9s infinite alternate}'+
'@keyframes aur{0%{transform:translateX(-7%) skewX(-9deg) scaleY(.85);opacity:.7}50%{opacity:1}100%{transform:translateX(9%) skewX(10deg) scaleY(1.12);opacity:.8}}'+
'#skyfx b{position:absolute;width:70px;height:2px;border-radius:2px;background:linear-gradient(90deg,#fff0,#fff);box-shadow:0 0 6px #cfe0ff;opacity:0;animation:shoot 1.1s ease-in forwards}'+
'@keyframes shoot{0%{transform:rotate(var(--a)) translateX(0) scaleX(.3);opacity:0}20%{opacity:1}100%{transform:rotate(var(--a)) translateX(170px) scaleX(1);opacity:0}}'+
'@media (prefers-reduced-motion:reduce){#skyfx i{animation:none;opacity:.6}}</style>');
const sky=document.createElement('div');sky.id='skyfx';sky.setAttribute('aria-hidden','true');sky.innerHTML='<i class="a3"></i><i class="a1"></i><i class="a2"></i>';scene.prepend(sky);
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
