// Broken roads, speed breakers, rallies with a jump cart, riot police and captions
function events(){
 const ROUGH=[2,5,7],RALLY=[0,3,6,8],LINES={
  pick:['Uthe porun, dada! The meter is running.','New fare! Hold on to your jhola.','‘I had to be there ten minutes ago!’','‘Slowly, dada. I ate four rosogollas.’'],
  drop:['‘Khub bhalo!’ Five stars, no tip.','Delivered with all bones accounted for.','‘Next time I’ll walk, dada.’'],
  hit:['‘Ei je! Chokh ki barite rekhe elen?’','‘My chai! My beautiful chai!’','ওরে বাবা রে!','Phuchka everywhere. The city mourns.','‘Arre! Is this a road or a bowling alley?’'],
  bump:['BOING!','Your backbone has filed a complaint.','Free massage, courtesy of the road.'],
  rough:['Welcome to the moon. Mind the craters.','This road was repaired. In a dream.'],
  jump:['Udte Kolkata! Airborne!','Dada is flying!'],
  rally:['Straight into the michil! The whole thana is coming.']};
 const bubble=document.createElement('div');bubble.style.cssText='position:fixed;left:50%;top:27%;transform:translateX(-50%) rotate(-2deg);width:max-content;max-width:88vw;text-align:center;background:#fff;color:#14213d;border:4px solid #14213d;border-radius:18px;padding:6px 16px;font:800 clamp(16px,4vw,24px) "Baloo Da 2",sans-serif;box-shadow:6px 6px 0 #ffc21a;pointer-events:none;display:none';document.body.append(bubble);
 let ct=0,last=-1;const cap=k=>{bubble.textContent=pick(LINES[k]);bubble.style.display='';ct=2.4};
 const wrap=(v,n)=>(v%n+n)%n,zoneAt=z=>wrap(Math.floor((S.d-z)/400)+S.off,10);
 const tiles=[...Array(12)].map(()=>{const q=G();for(let i=0;i<14;i++){const x=R()*20-10,z=R()*20-10;if(i<6)add(q,cyl,M('#17140f'),.5+R()*1.1,.04,.4+R()*.8,x,.03,z);else if(i<9)add(q,cyl,M('#7a5a36'),1+R(),.03,1+R(),x,.025,z);else add(q,ball,M('#8b8b86'),.12+R()*.2,.12,.15+R()*.2,x,.07,z)}return q});
 const bumps=[0,1].map(()=>{const q=G();for(let x=-9.5;x<10;x++)if(Math.abs(x)>1)add(q,cyl,M(Math.floor(x+10)%2?'#ffc21a':'#151515'),.3,1,.3,x,.04,0).rotation.z=Math.PI/2;return q});
 const rally=G(),crowd=[...Array(16)].map((_,i)=>{const o=vehicle('man');rally.add(o);o.position.set(-11+i%8*1.45,0,i<8?-1:-3.2);if(i%3==0){B(o,.06,2,.06,'#6b4226',.4,1.8,0);B(o,.9,.55,.04,i%2?'#7b2cbf':'#0a9396',.85,2.55,0)}return o});
 for(const x of[-11.6,-.9])B(rally,.15,7.6,.15,'#6b4226',x,3.8,-4);sign(rally,text('মিছিল চলছে  RALLY','#5a189a'),10.6,1.4,-6.25,7,-4);
 const cart=G(rally);cart.position.set(-5,0,9);const bed=G(cart);bed.position.y=.75;bed.rotation.x=.24;B(bed,3,.2,6,'#a9713b',0,0,0);for(let z=-2.5;z<3;z++)B(bed,3.05,.06,.18,'#6b4226',0,.12,z);for(const x of[-1.65,1.65])wheel(cart,.7,x,-1.6,[]);
 sign(rally,text('ঠেলা  JUMP ▲','#14213d','#ffd34d'),3,.8,-8.6,1.6,10);
 const mob=[...Array(5)].map(()=>{const o=vehicle('cop');o.visible=false;return o});
 const clear=()=>{S.riot=null;mob.forEach(o=>o.visible=false)};
 const bStep=step,bReset=reset,bOff=offence,bCaught=caught,bCrash=crash,bBoard=board,bAlight=alight;
 board=()=>{bBoard();cap('pick')};alight=()=>{bAlight();cap('drop')};crash=()=>{bCrash();cap('hit')};
 offence=(why,n)=>{if(why=='Hit and run')cap('hit');if(S.riot)S.heat=Math.min(1000,S.heat+n);else bOff(why,n)};
 caught=()=>{$('tea').style.display='';bCaught()};
 reset=()=>{bReset();clear()};
 step=dt=>{if(S.busy)return bStep(dt);S.y=S.y||0;S.vy=S.vy||0;
  const rough=ROUGH.includes(S.zone)&&Math.abs(S.v)>4&&!S.y;if(rough){S.shake=Math.max(S.shake,.5);if(S.v>20)S.v=20}
  bStep(dt);if(S.busy)return;if(rough&&S.chase)S.cg+=10*dt;
  if(S.zone!==last){last=S.zone;if(ROUGH.includes(last))cap('rough')}
  if(S.y>0||S.vy){S.vy-=22*dt;S.y+=S.vy*dt;if(S.y<=0){S.y=S.vy=0;S.shake=.8;noise(.2,.3)}}
  const jz=junction.position.z;let rz=wrap(S.d-300,400);if(rz>100)rz-=400;const was=rally.position.z+9;rally.position.z=rz;rally.visible=RALLY.includes(zoneAt(rz));
  tiles.forEach((q,i)=>{const z=wrap(S.d+i*20,240)-180;q.position.z=z;q.visible=ROUGH.includes(zoneAt(z))&&Math.abs(z-jz)>22});
  bumps.forEach((q,i)=>{const z=wrap(S.d+i*170,340)-240,prev=q.position.z;q.position.z=z;q.visible=Math.abs(z-jz)>25&&!(rally.visible&&Math.abs(z-rz)<45);
   if(q.visible&&prev<0&&z>=0&&z<3&&!S.y&&S.v>8&&Math.abs(S.x)<11){S.vy=3+S.v*.12;noise(.15,.3);cap('bump')}});
  if(rally.visible){crowd.forEach((o,i)=>o.userData.arms[1].rotation.z=2.5+Math.sin(t*8+i)*.4);
   if(was<0&&rz+9>=0&&!S.y&&S.v>14&&Math.abs(S.x+5)<1.8){S.vy=13;cap('jump');tone(300,.8,.15,'triangle',900)}
   const id=Math.round((S.d-rz-300)/400);crowd.forEach((o,i)=>o.position.x=S.broke===id?(i%8<4?-12.2:-1.7)+i%3*.4:-11+i%8*1.45);
   if(S.broke!==id&&rz>.2&&rz<4.8&&S.x<-.7&&S.y<2){S.broke=id;S.v*=.4;S.shake=1;if(!S.riot){S.riot={gap:24,n:4+(R()<.5)};cap('rally');say('Police are coming! Ride!')}}}
  for(const o of things){const k=o.userData.type;if(k!='tram'&&k!='stall')o.visible=!(rally.visible&&o.position.x<0&&Math.abs(o.position.z-rz)<22)}
  const P=S.riot;if(P){S.chase=false;cop.visible=false;P.gap=Math.max(2,P.gap+(Math.abs(S.v)-(rough?18:29))*dt);const s=Math.sin(S.h),c=Math.cos(S.h);
   mob.forEach((o,i)=>{const side=(i-2)*1.5,g=P.gap+Math.abs(i-2)*1.6;o.visible=i<P.n;o.position.set(S.x+s*g+c*side,0,c*g-s*side);o.rotation.y=S.h});
   if((S.sir-=dt)<0){S.sir=.35;tone(650,.35,.1,'triangle',1100)}
   if(P.gap<2.6){const f=Math.round(Math.min(3000,1500+S.heat*1.5));S.busy=true;S.v=0;for(const k in keys)keys[k]=0;if(eg)eg.gain.value=0;officer.position.set(S.x+1.3,0,-1.5);officer.visible=true;
    $('fine').textContent=`${P.n} police have surrounded you. Fine: ₹${f}. No tea money this time.`;$('pay').textContent=`Pay the ₹${f} fine`;$('tea').style.display='none';$('cop').hidden=false;
    $('pay').onclick=()=>{S.money-=f;S.heat=0;S.busy=false;S.inv=2;officer.visible=false;$('cop').hidden=true;clear();say('Challan paid. Ouch.')}}
   else if(P.gap>60){clear();say('You outran the whole thana!')}}
  bike.position.y=S.y+(rough?Math.abs(Math.sin(S.d*1.9))*.22:0);lean.rotation.x=S.y?.18*Math.sign(S.vy):rough?Math.sin(S.d*2.7)*.05:0;
  if(ct>0&&(ct-=dt)<=0)bubble.style.display='none'}}
