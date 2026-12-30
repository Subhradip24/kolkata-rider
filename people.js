// Faces, men and women, and the passenger getting on and off
let DATA={skin:['#c68c5a'],hair:['#141010'],men:['#1657c9'],women:['#d62828']},CITY={sky:'#2f74d0',rainSky:'#39414f',floors:2,bulbs:['#ff3b3b','#ffd23f']},pax=null;
const loadData=()=>Promise.all([['people.json',DATA],['city.json',CITY]].map(([f,o])=>fetch(f).then(r=>r.json()).then(j=>Object.assign(o,j)).catch(()=>{})));
const dome=new THREE.SphereGeometry(1,14,8,0,Math.PI*2,0,Math.PI*.42),skirt=new THREE.CylinderGeometry(.55,1,1,12);
function head(p,y,z,fem,back,bare=true,skin=pick(DATA.skin)){const h=G(p),hair=pick(DATA.hair);h.position.set(0,y,z);if(back)h.rotation.y=Math.PI;
 add(h,ball,M(skin),.24,.26,.23,0,0,0);
 for(const s of[-1,1]){add(h,ball,M('#ffffff'),.06,.05,.03,s*.085,.04,.21);add(h,ball,M('#111111'),.03,.032,.02,s*.085,.04,.237);add(h,ball,M(skin),.045,.075,.045,s*.24,0,0);B(h,.09,.02,.02,hair,s*.085,.11,.215)}
 B(h,.05,.09,.08,skin,0,-.03,.235);B(h,.1,.025,.02,fem?'#c0392b':'#7a3b2e',0,-.13,.205);
 if(!fem)B(h,.13,.03,.03,hair,0,-.09,.225);
 if(bare){add(h,dome,M(hair),.262,.275,.252,0,.03,-.015);if(fem){B(h,.42,.44,.14,hair,0,-.13,-.17);add(h,ball,M(hair),.14,.14,.14,0,0,-.29);add(h,ball,M('#d62828'),.022,.022,.02,0,.14,.215);for(const s of[-1,1])add(h,ball,M('#ffd23f'),.03,.04,.03,s*.26,-.09,0)}}}
function person(g,fem){const c=pick(DATA[fem?'women':'men']),skin=pick(DATA.skin),leg=fem?skin:'#2f3b52';let sk;
 const legs=[-.12,.12].map(x=>{const hip=G(g);hip.position.set(x,.78,0);B(hip,.17,.4,.18,leg,0,-.2,0);const k=G(hip);k.position.y=-.4;B(k,.15,.38,.16,leg,0,-.19,0);B(k,.17,.09,.28,'#222222',0,-.36,.05);hip.userData.knee=k;return hip});
 if(fem){sk=add(g,skirt,M(c),.36,.85,.3,0,.55,0);B(g,.4,.58,.25,c,0,1.2,0);B(g,.12,.78,.27,'#ffd166',0,1.2,0).rotation.z=.6}else B(g,.5,.68,.3,c,0,1.14,0);
 const arms=[-1,1].map(s=>{const a=G(g);a.position.set(s*(fem?.27:.31),1.45,0);a.rotation.z=s*.12;B(a,.11,.6,.12,c,0,-.3,0);add(a,ball,M(skin),.07,.07,.07,0,-.63,0);return a});
 head(g,1.75,0,fem,false,true,skin);return{legs,arms,skirt:sk}}
function pose(g,s){const u=g.userData;u.legs.forEach((l,i)=>{l.rotation.x=-1.45*s;l.userData.knee.rotation.x=1.45*s;l.position.x=(i?1:-1)*(.12+(u.female?0:.2*s))});u.arms.forEach(a=>a.rotation.x=-1*s);if(u.skirt){u.skirt.scale.y=.85-.45*s;u.skirt.position.y=.55+.2*s}}
function clearPax(){if(pax){pax.g.parent.remove(pax.g);pax=null}if(S)S.anim=false}
function board(){const g=mark.userData.man;scene.add(g);g.position.add(mark.position);pax={g,t:0,off:false,from:g.position.clone()};S.anim=true;mark.userData.man=vehicle('man');mark.add(mark.userData.man)}
function alight(){if(!pax)return;pax.off=true;pax.t=0;scene.add(pax.g);S.anim=true}
function paxAnim(dt){mark.userData.man.userData.arms[1].rotation.z=2.6+Math.sin(t*7)*.35;
 if(!pax||!S.anim)return;const g=pax.g,u=g.userData,sit=u.female?-Math.PI/2:Math.PI,side={x:S.x-1.1,z:.75};pax.t+=dt;
 const walk=(a,b,k)=>{g.position.set(a.x+(b.x-a.x)*k,0,a.z+(b.z-a.z)*k);g.rotation.y=Math.atan2(b.x-a.x,b.z-a.z);u.legs.forEach((l,i)=>l.rotation.x=Math.sin(pax.t*11+i*Math.PI)*.6);u.arms[1].rotation.z=.12};
 const climb=k=>{pose(g,k);g.position.set(side.x+(S.x-side.x)*k,.5*k+Math.sin(k*Math.PI)*.45,.75);g.rotation.y=Math.PI/2+(sit-Math.PI/2)*k};
 if(!pax.off){if(pax.t<1.2)walk(pax.from,side,pax.t/1.2);else if(pax.t<2.2)climb(pax.t-1.2);else{lean.add(g);g.position.set(0,.5,.72);g.rotation.y=sit;pose(g,1);S.anim=false}}
 else if(pax.t<1)climb(1-pax.t);else if(pax.t<2.6){pose(g,0);walk(side,{x:-12.2,z:1.5},(pax.t-1)/1.6)}else clearPax()}
