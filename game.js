import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const root=document.querySelector('#game');
const scene=new THREE.Scene();
scene.background=new THREE.Color(0x080e17);
scene.fog=new THREE.FogExp2(0x101a24,.0067);
const camera=new THREE.PerspectiveCamera( sixty=62, innerWidth/innerHeight,.1,1200);
const renderer=new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));renderer.setSize(innerWidth,innerHeight);
renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;
renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.12;
root.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0xb8c9d6,0x55515a,1.35));
const moonLight=new THREE.DirectionalLight(0xd8e7f2,2.4);moonLight.position.set(-45,70,-75);moonLight.castShadow=true;
moonLight.shadow.mapSize.set(2048,2048);moonLight.shadow.camera.left=-90;moonLight.shadow.camera.right=90;moonLight.shadow.camera.top=90;moonLight.shadow.camera.bottom=-90;scene.add(moonLight);

const moon=new THREE.Mesh(new THREE.SphereGeometry(9,48,48),new THREE.MeshBasicMaterial({color:0xe9f0ee}));
moon.position.set(-58,57,-205);scene.add(moon);
const glow=new THREE.Mesh(new THREE.SphereGeometry(15,32,32),new THREE.MeshBasicMaterial({color:0x9cb8ca,transparent:true,opacity:.09}));
glow.position.copy(moon.position);scene.add(glow);

// Sparse stars, deliberately subtle.
const starGeo=new THREE.BufferGeometry(),starPos=[];
for(let i=0;i<550;i++){starPos.push((Math.random()-.5)*650,35+Math.random()*180,-Math.random()*850);}
starGeo.setAttribute('position',new THREE.Float32BufferAttribute(starPos,3));
scene.add(new THREE.Points(starGeo,new THREE.PointsMaterial({color:0xd9e4e9,size:.65,transparent:true,opacity:.65})));

// Pale ground, road and shoulders.
const groundMat=new THREE.MeshStandardMaterial({color:0xd9dedf,roughness:1});
const ground=new THREE.Mesh(new THREE.PlaneGeometry(700,1500),groundMat);ground.rotation.x=-Math.PI/2;ground.position.set(0,-.18,-680);ground.receiveShadow=true;scene.add(ground);
const shoulderMat=new THREE.MeshStandardMaterial({color:0xb8c2c6,roughness:1});
for(const x of [-7.8,7.8]){const sh=new THREE.Mesh(new THREE.BoxGeometry(3,.09,1500),shoulderMat);sh.position.set(x,-.1,-680);scene.add(sh);}
const road=new THREE.Mesh(new THREE.PlaneGeometry(12.5,1500),new THREE.MeshStandardMaterial({color:0x171d22,roughness:.94}));
road.rotation.x=-Math.PI/2;road.position.set(0,-.035,-680);road.receiveShadow=true;scene.add(road);
const edgeMat=new THREE.MeshStandardMaterial({color:0x8e9ba1,roughness:1});
for(const x of [-6.25,6.25]){const line=new THREE.Mesh(new THREE.BoxGeometry(.13,.035,1500),edgeMat);line.position.set(x,.015,-680);scene.add(line);}
const dashes=[];
for(let z=12;z>-1450;z-=24){const d=new THREE.Mesh(new THREE.BoxGeometry(.14,.035,8),new THREE.MeshStandardMaterial({color:0x9ca7ab,emissive:0x171d20}));d.position.set(0,.015,z);scene.add(d);dashes.push(d);}

// Rolling dunes as smooth low-poly mounds on both sides.
function dune(x,z,sx,sz,shade){const m=new THREE.Mesh(new THREE.SphereGeometry(1,28,16),new THREE.MeshStandardMaterial({color:shade,roughness:1,flatShading:true}));m.scale.set(sx,2.3+Math.random()*2,sz);m.position.set(x,-1.7,z);m.receiveShadow=true;scene.add(m);return m;}
const dunes=[];
for(let i=0;i<65;i++){const z=-30-i*22-Math.random()*12;dunes.push(dune(-24-Math.random()*55,z,18+Math.random()*25,24+Math.random()*28,i%2?0xd4dbdd:0xc2cbcf));dunes.push(dune(24+Math.random()*55,z-8,20+Math.random()*28,24+Math.random()*30,i%2?0xe1e5e5:0xcbd3d6));}

// Angular dead trees with twisted branches.
function tree(x,z,s){const g=new THREE.Group(),mat=new THREE.MeshStandardMaterial({color:0x35414a,roughness:1,flatShading:true});
const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.13*s,.34*s,4.7*s,5),mat);trunk.position.y=2.35*s;trunk.rotation.z=-.08;trunk.castShadow=true;g.add(trunk);
for(const [x1,y,ang,len] of [[-.65,2.6,-.8,1.5],[.6,3.15,.75,1.4],[-.35,3.8,-.55,1.25],[.25,4.4,.65,1.15]]){const b=new THREE.Mesh(new THREE.CylinderGeometry(.035*s,.12*s,len*s,5),mat);b.position.set(x1*s,y*s,0);b.rotation.z=ang;g.add(b);}
g.position.set(x,0,z);scene.add(g);}
for(let i=0;i<38;i++){const side=Math.random()<.5?-1:1;tree(side*(15+Math.random()*40),-38-i*34-Math.random()*20,.65+Math.random()*.8);}

// A few weathered sword-like relics, not replicas of specific licensed designs.
function relic(x,z,tilt){const g=new THREE.Group();const steel=new THREE.MeshStandardMaterial({color:0xbac7cd,metalness:.72,roughness:.28});const dark=new THREE.MeshStandardMaterial({color:0x20272e,metalness:.35,roughness:.55});
const blade=new THREE.Mesh(new THREE.BoxGeometry(.14,2.3,.075),steel);blade.position.y=1.15;blade.rotation.z=.08;g.add(blade);
const guard=new THREE.Mesh(new THREE.BoxGeometry(.62,.11,.14),dark);guard.position.y=2.18;g.add(guard);
const handle=new THREE.Mesh(new THREE.CylinderGeometry(.075,.075,.68,6),dark);handle.position.y=2.56;g.add(handle);
g.position.set(x,-.1,z);g.rotation.z=tilt;scene.add(g);}
[[-10,-115,.14],[17,-270,-.2],[-21,-440,.24],[11,-625,-.12],[-15,-810,.1]].forEach(v=>relic(...v));

// Detailed but stylized midnight coupe.
const car=new THREE.Group();scene.add(car);
const paint=new THREE.MeshStandardMaterial({color:0x171e25,metalness:.72,roughness:.27});
const trim=new THREE.MeshStandardMaterial({color:0x080c10,metalness:.45,roughness:.32});
const glass=new THREE.MeshStandardMaterial({color:0x172b37,metalness:.45,roughness:.16});
const body=new THREE.Mesh(new THREE.BoxGeometry(2.22,.58,4.35),paint);body.position.y=.86;body.castShadow=true;car.add(body);
const hood=new THREE.Mesh(new THREE.BoxGeometry(2.08,.2,1.42),paint);hood.position.set(0,1.17,-1.35);car.add(hood);
const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.72,.76,2.12),glass);cabin.position.set(0,1.48,.05);cabin.castShadow=true;car.add(cabin);
const roof=new THREE.Mesh(new THREE.BoxGeometry(1.55,.09,1.5),paint);roof.position.set(0,1.88,.1);car.add(roof);
for(const x of [-1.12,1.12])for(const z of [-1.42,1.42]){
const tire=new THREE.Mesh(new THREE.CylinderGeometry(.43,.43,.27,20),trim);tire.rotation.z=Math.PI/2;tire.position.set(x,.48,z);tire.castShadow=true;car.add(tire);
const hub=new THREE.Mesh(new THREE.CylinderGeometry(.19,.19,.285,12),new THREE.MeshStandardMaterial({color:0x77848a,metalness:.8,roughness:.3}));hub.rotation.z=Math.PI/2;hub.position.set(x*1.005,.48,z);car.add(hub);}
const bumperMat=new THREE.MeshStandardMaterial({color:0x303a41,metalness:.55,roughness:.35});
for(const z of [-2.2,2.2]){const bumper=new THREE.Mesh(new THREE.BoxGeometry(2.12,.16,.13),bumperMat);bumper.position.set(0,.62,z);car.add(bumper);}
const headMat=new THREE.MeshBasicMaterial({color:0xe4f3ff});
for(const x of [-.78,.78]){const h=new THREE.Mesh(new THREE.BoxGeometry(.42,.16,.05),headMat);h.position.set(x,1.02,-2.19);car.add(h);const lamp=new THREE.SpotLight(0xd9edff,5,62,.3,.5,1.5);lamp.position.set(x,1.05,-2.1);lamp.target.position.set(x*.7,0,-38);car.add(lamp,lamp.target);}
const tailMat=new THREE.MeshBasicMaterial({color:0x9f2730});for(const x of [-.78,.78]){const t=new THREE.Mesh(new THREE.BoxGeometry(.35,.15,.05),tailMat);t.position.set(x,.95,2.2);car.add(t);}

const keys={};let mode=0,speed=0,steer=0,travel=0;
addEventListener('keydown',e=>{const k=e.key.toLowerCase();keys[k]=true;if(k==='c')mode=(mode+1)%2;if(k.startsWith('arrow'))e.preventDefault();});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
const speedNode=document.querySelector('#speed'),status=document.querySelector('#status');
const clock=new THREE.Clock();
function loop(){requestAnimationFrame(loop);const dt=Math.min(clock.getDelta(),.04);
const forward=keys.w||keys.arrowup,brake=keys.s||keys.arrowdown,left=keys.a||keys.arrowleft,right=keys.d||keys.arrowright;
if(forward)speed=Math.min(speed+dt*1.1,1.8);else speed=Math.max(0,speed-dt*.24);
if(brake)speed=Math.max(0,speed-dt*2.2);
steer+=(left?-1:0)+(right?1:0);steer*=Math.pow(.08,dt);steer=THREE.MathUtils.clamp(steer,-1,1);
car.position.x=THREE.MathUtils.clamp(car.position.x+steer*speed*dt*2.1,-4.7,4.7);car.rotation.y=-steer*.13;
const move=speed*dt*12;travel+=move;
for(const d of dashes){d.position.z+=move;if(d.position.z>22)d.position.z-=1464;}
for(const d of dunes){d.position.z+=move*.82;if(d.position.z>90)d.position.z-=1500;}
if(mode===0){camera.position.lerp(new THREE.Vector3(car.position.x*.5,4.7,10.8),.07);camera.lookAt(car.position.x*.28,1,-10);}
else{camera.position.lerp(new THREE.Vector3(car.position.x,2.15,.3),.12);camera.lookAt(car.position.x,1.8,-28);}
speedNode.textContent=String(Math.round(speed*75)).padStart(3,'0');
if(travel>350)status.textContent='SOMEWHERE IN THE WHITE SANDS, A BLADE CATCHES THE MOONLIGHT';
renderer.render(scene,camera);}
loop();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
