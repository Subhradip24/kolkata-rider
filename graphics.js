// Gradient sky, balconies, rooftop tanks and festival lights
function upgrade(){
 const sky=new THREE.Mesh(new THREE.SphereGeometry(330,24,12),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{top:{value:new THREE.Color(CITY.sky)},low:{value:scene.fog.color}},vertexShader:'varying float h;void main(){h=normalize(position).y;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'uniform vec3 top,low;varying float h;void main(){gl_FragColor=vec4(mix(low,top,smoothstep(.02,.4,h)),1.);}'}));sky.renderOrder=-1;scene.add(sky);
 for(const g of builds){const h=g.children[0].scale.y;add(g,cyl,M('#2b2b2b'),.9,1.3,.9,R()*4-2,h+.85,R()*5-2.5);
  for(let i=0,y=4.4;i<CITY.floors&&y<h-1;i++,y+=2.7)for(const s of[-1,1]){const z=i%2?2:-2;B(g,.8,.14,3.4,'#efe6cf',s*3.85,y,z);B(g,.07,.55,3.4,'#2b4a63',s*4.22,y+.33,z)}}
 const strings=[0,1,2,3].map(()=>{const q=G();for(let x=-12;x<=12;x++)add(q,ball,M(CITY.bulbs[(x+12)%CITY.bulbs.length],1),.13,.18,.13,x,6.2+x*x/110,0);return q});
 const baseStep=step,baseReset=reset;reset=()=>{clearPax();baseReset()};
 step=dt=>{if(S.anim)for(const k in keys)keys[k]=0;baseStep(dt);if(S.busy)return;paxAnim(dt);
  sky.material.uniforms.top.value.set(rain.visible?CITY.rainSky:CITY.sky);
  strings.forEach((q,i)=>{const z=(S.d+i*60)%240-180;q.position.z=z;q.visible=Math.abs(z-junction.position.z)>24&&!(rail.visible&&Math.abs(z-rail.position.z)<10)})}}
