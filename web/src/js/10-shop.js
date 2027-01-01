(()=>{
const add={mushrooms:{n:'Mushroom patch',p:60,x:150,y:262,svg:'<rect x="-3" y="-14" width="6" height="14" fill="#f4ecd4"/><ellipse cx="0" cy="-15" rx="13" ry="9" fill="#dc4a3e"/><circle cx="-4" cy="-17" r="2" fill="#fff"/><circle cx="5" cy="-14" r="1.6" fill="#fff"/><rect x="12" y="-8" width="4" height="8" fill="#f4ecd4"/><ellipse cx="14" cy="-9" rx="8" ry="5" fill="#e0603f"/>'},
fountain:{n:'Garden fountain',p:150,x:300,y:252,svg:'<ellipse cx="0" cy="-4" rx="26" ry="9" fill="#b9b4a1"/><ellipse cx="0" cy="-6" rx="21" ry="6" fill="#8fd3ee"/><rect x="-3" y="-26" width="6" height="20" fill="#b9b4a1"/><ellipse cx="0" cy="-27" rx="9" ry="3" fill="#8fd3ee"/><circle class="sway" cx="-6" cy="-32" r="2" fill="#bfe9fb"/><circle cx="6" cy="-34" r="2" fill="#bfe9fb"/>'},
fireflies:{n:'Fireflies',p:180,x:60,y:150,svg:'<circle cx="0" cy="0" r="2.5" fill="#ffe86a"/><circle cx="26" cy="-14" r="2" fill="#fff3a0"/><circle cx="-18" cy="-22" r="2" fill="#ffe86a"/><circle cx="44" cy="8" r="2.5" fill="#fff3a0"/>'},
gazebo:{n:'Garden gazebo',p:220,x:92,y:212,svg:'<ellipse cx="0" cy="0" rx="30" ry="8" fill="#d6c19a"/><rect x="-24" y="-34" width="4" height="34" fill="#efe4c8"/><rect x="20" y="-34" width="4" height="34" fill="#efe4c8"/><path d="M-34 -34 L0 -58 L34 -34Z" fill="#d1524a"/><circle cx="0" cy="-59" r="3" fill="#ffd45e"/>'}};
// the old 500-coin rainbow is gone; dropping it gives the coins back (the streak rainbow is still free)
if(db.owned.includes('rainbow')){db.owned=db.owned.filter(i=>i!=='rainbow');persist()}
// the floating islet is no longer sold; anyone who bought it gets the coins back
if(db.owned.includes('islet')){db.owned=db.owned.filter(i=>i!=='islet');persist()}
Object.assign(DECOR,add);renderAll();})();