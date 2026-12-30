
setInterval(()=>{if(document.hidden||document.documentElement.classList.contains('lite'))return;const p=document.createElement('i');p.className='drift';p.style.left=Math.random()*80+'%';
p.style.background=['#ff9ac1','#fff','#ffd45e','#7cc36a'][Math.random()*4|0];p.style.animationDuration=7+Math.random()*5+'s';
document.body.append(p);p.onanimationend=()=>p.remove()},1400);
