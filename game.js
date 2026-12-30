import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

const mount = document.querySelector('#game');
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x080d14);
scene.fog = new THREE.FogExp2(0x111a22, 0.0085);

const camera = new THREE.PerspectiveCamera(62, innerWidth/innerHeight, 0.1, 900);
camera.position.set(0, 4.3, 10);

const renderer = new THREE.WebGLRenderer({antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;
mount.appendChild(renderer.domElement);

scene.add(new THREE.HemisphereLight(0x9caebd, 0x34343b, 1.25));
const moonLight = new THREE.DirectionalLight(0xdce9f5, 2.0);
moonLight.position.set(-35, 55, -25);
moonLight.castShadow = true;
scene.add(moonLight);

const moon = new THREE.Mesh(new THREE.SphereGeometry(7, 40, 40), new THREE.MeshBasicMaterial({color:0xe9f1f3}));
moon.position.set(-48, 48, -180);
scene.add(moon);
const moonGlow = new THREE.Mesh(new THREE.SphereGeometry(10, 32, 32), new THREE.MeshBasicMaterial({color:0x9fb8c8,transparent:true,opacity:.08}));
moonGlow.position.copy(moon.position); scene.add(moonGlow);

// Distant layered dunes
function makeDune(z, y, scale, color, x=0){
  const geo = new THREE.SphereGeometry(1, 32, 18);
  const mesh = new THREE.Mesh(geo, new THREE.MeshStandardMaterial({color, roughness:1}));
  mesh.scale.set(scale, scale*.24, scale*1.6); mesh.position.set(x,y,z);
  mesh.receiveShadow = true; scene.add(mesh); return mesh;
}
for(let i=0;i<34;i++){
  const z = -i*24-25;
  makeDune(z, -1.7+(i%3)*.15, 20+(i%5)*7, i%2?0xd9dfe0:0xbfc9ce, -38-(i%4)*8);
  makeDune(z-7, -1.8, 24+(i%4)*6, i%2?0xcbd3d7:0xe5e8e8, 40+(i%3)*9);
}

// Ground and long road
const ground = new THREE.Mesh(new THREE.PlaneGeometry(500, 1100), new THREE.MeshStandardMaterial({color:0xd9dfe1,roughness:1}));
ground.rotation.x=-Math.PI/2; ground.position.set(0,-.12,-470); ground.receiveShadow=true; scene.add(ground);
const road = new THREE.Mesh(new THREE.PlaneGeometry(12, 1100), new THREE.MeshStandardMaterial({color:0x171d22,roughness:.92}));
road.rotation.x=-Math.PI/2; road.position.set(0,.015,-470); road.receiveShadow=true; scene.add(road);
const edgeMat = new THREE.MeshStandardMaterial({color:0x9da8ad,roughness:1});
for(const x of [-6.15,6.15]){
  const line = new THREE.Mesh(new THREE.BoxGeometry(.12,.035,1100),edgeMat);
  line.position.set(x,.05,-470); scene.add(line);
}
const dashMat = new THREE.MeshStandardMaterial({color:0xb6c0c3,emissive:0x242b2e});
for(let z=8;z>-1050;z-=22){
  const dash=new THREE.Mesh(new THREE.BoxGeometry(.13,.04,8),dashMat);
  dash.position.set(0,.06,z); scene.add(dash);
}

// Stylized low-poly dead trees
function makeTree(x,z,s=1){
  const g=new THREE.Group();
  const mat=new THREE.MeshStandardMaterial({color:0x303b43,roughness:1});
  const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.13*s,.28*s,4.2*s,5),mat);
  trunk.position.y=2.1*s; trunk.rotation.z=-.08; g.add(trunk);
  const branches=[[-.8,2.7,-.2,.9], [.7,3.1,.1,1.1],[-.35,3.7,0,.85],[.35,4.1,0,.8]];
  for(const [x1,y,z1,h] of branches){
    const b=new THREE.Mesh(new THREE.CylinderGeometry(.035*s,.11*s,h*s,4),mat);
    b.position.set(x1*s,y*s,z1*s); b.rotation.z=x1<0?-.65:.65; g.add(b);
  }
  g.position.set(x,0,z); scene.add(g);
}
for(let i=0;i<45;i++){
  const z=-25-i*23-Math.random()*12;
  const side=Math.random()<.5?-1:1;
  makeTree(side*(13+Math.random()*35),z,.65+Math.random()*1.25);
}

// Sword-shaped silhouettes planted in the sand, intentionally original/simple props.
function makeSword(x,z,angle=0){
  const g=new THREE.Group();
  const blade=new THREE.Mesh(new THREE.BoxGeometry(.16,2.4,.09),new THREE.MeshStandardMaterial({color:0xc9d2d7,metalness:.65,roughness:.3}));
  blade.position.y=1.15; blade.rotation.z=.12; g.add(blade);
  const guard=new THREE.Mesh(new THREE.BoxGeometry(.72,.12,.16),new THREE.MeshStandardMaterial({color:0x252c32,metalness:.5}));
  guard.position.y=2.25; g.add(guard);
  const grip=new THREE.Mesh(new THREE.CylinderGeometry(.09,.09,.75,6),new THREE.MeshStandardMaterial({color:0x171b20}));
  grip.position.y=2.68; g.add(grip);
  g.position.set(x,-.05,z); g.rotation.z=angle; scene.add(g);
}
makeSword(-10,-95,.12); makeSword(15,-210,-.2); makeSword(-19,-355,.3); makeSword(9,-520,-.1);

// Car: simple original low-poly coupe
const car = new THREE.Group(); scene.add(car);
const bodyMat=new THREE.MeshStandardMaterial({color:0x171c22,metalness:.45,roughness:.38});
const glassMat=new THREE.MeshStandardMaterial({color:0x253743,metalness:.25,roughness:.2});
const body=new THREE.Mesh(new THREE.BoxGeometry(2.15,.62,4.1),bodyMat); body.position.y=.85; body.castShadow=true; car.add(body);
const cabin=new THREE.Mesh(new THREE.BoxGeometry(1.65,.72,1.9),glassMat); cabin.position.set(0,1.48,-.15); cabin.castShadow=true; car.add(cabin);
const hood=new THREE.Mesh(new THREE.BoxGeometry(1.9,.18,1.25),bodyMat); hood.position.set(0,1.15,-1.35); car.add(hood);
for(const x of [-1.12,1.12]) for(const z of [-1.35,1.35]){
  const wheel=new THREE.Mesh(new THREE.CylinderGeometry(.42,.42,.24,16),new THREE.MeshStandardMaterial({color:0x080a0c,roughness:1}));
  wheel.rotation.z=Math.PI/2; wheel.position.set(x,.48,z); car.add(wheel);
}
for(const x of [-.72,.72]){
  const lamp=new THREE.SpotLight(0xd9edff,3,48,.32,.6,1.4); lamp.position.set(x,1,-2); lamp.target.position.set(x*.8,0,-38); car.add(lamp,lamp.target);
}
const tailMat=new THREE.MeshBasicMaterial({color:0x9b1e25});
for(const x of [-.78,.78]){const t=new THREE.Mesh(new THREE.BoxGeometry(.28,.16,.05),tailMat);t.position.set(x,.92,2.08);car.add(t);}

const keys={};
addEventListener('keydown',e=>{keys[e.key.toLowerCase()]=true;if(['arrowup','arrowdown','arrowleft','arrowright',' '].includes(e.key.toLowerCase()))e.preventDefault();if(e.key.toLowerCase()==='c')cameraMode=(cameraMode+1)%2;});
addEventListener('keyup',e=>keys[e.key.toLowerCase()]=false);
let cameraMode=0, speed=0, steer=0, distance=0;
const speedEl=document.querySelector('#speed');
const message=document.querySelector('#message');
let lastMessage=0;
function animate(){
  requestAnimationFrame(animate);
  const forward=keys.w||keys.arrowup, brake=keys.s||keys.arrowdown;
  if(forward)speed=Math.min(speed+.055,1.8); else speed=Math.max(speed-.018,0);
  if(brake)speed=Math.max(speed-.09,0);
  const left=keys.a||keys.arrowleft, right=keys.d||keys.arrowright;
  steer+=(left?-.045:0)+(right?.045:0); steer*=.88; steer=THREE.MathUtils.clamp(steer,-.7,.7);
  car.position.x=THREE.MathUtils.clamp(car.position.x+steer*speed*.055,-4.3,4.3);
  car.position.z=0; car.rotation.y=-steer*.22;
  distance+=speed*.18;
  // Move the world toward the car to create an endless road.
  const shift=speed*.18;
  for(const obj of scene.children){
    if(obj.userData.scenery) obj.position.z+=shift;
  }
  // road markings are recycled
  scene.children.forEach(o=>{if(o.geometry?.type==='BoxGeometry' && o.position.y===.06 && o.position.z>18)o.position.z-=1080;});
  // Follow camera
  if(cameraMode===0){
    camera.position.lerp(new THREE.Vector3(car.position.x*.55,4.2,10.5),.07);
    camera.lookAt(car.position.x*.35,1,-9);
  }else{
    camera.position.lerp(new THREE.Vector3(car.position.x,2.05,.15),.12);
    camera.lookAt(car.position.x,1.8,-25);
  }
  speedEl.textContent=String(Math.round(speed*72)).padStart(3,'0');
  if(distance-lastMessage>170){message.textContent='На обочине что-то блеснуло…';lastMessage=distance;}
  renderer.render(scene,camera);
}
animate();
addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
