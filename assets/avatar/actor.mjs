import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const clamp=x=>Math.max(0,Math.min(1,x));
function smooth(x){x=clamp(x);return x*x*(3-2*x);}
const envelope=(t,a,b,c,d)=>smooth((t-a)/(b-a))-smooth((t-c)/(d-c));
const rad=n=>n*Math.PI/180;

export async function mountActor(canvas){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'low-power'});
 const scene=new THREE.Scene();scene.background=new THREE.Color(0x182439);
 const camera=new THREE.OrthographicCamera(-1,1,1,-1,.05,12);
 let controls, resizeObserver;
 const draco=new DRACOLoader();
 try{
  const loader=new GLTFLoader().setDRACOLoader(draco);
  const gltf=await loader.loadAsync(new URL('./guide.glb',import.meta.url).href);
  const root=gltf.scene;root.updateMatrixWorld(true);scene.add(root);
  const frame=new THREE.Box3().setFromObject(root), center=frame.getCenter(new THREE.Vector3());
  const size=frame.getSize(new THREE.Vector3());
  const halfY=size.y*.565;
  camera.position.copy(center).add(new THREE.Vector3(0,.016,3.3));
  controls=new OrbitControls(camera,canvas);
  controls.target.copy(center);controls.enablePan=false;controls.enableZoom=false;
  controls.minAzimuthAngle=-Math.PI*.48;controls.maxAzimuthAngle=Math.PI*.48;
  controls.minPolarAngle=1.22;controls.maxPolarAngle=1.9;controls.update();
  scene.add(new THREE.HemisphereLight(0xffffff,0x9e9ebc,2.1));
  for(const [xyz,power,color] of [[[-2,4,5],2.1,0xffe8d1],[[3,2,3],.65,0xcfdeff]]){
   const lamp=new THREE.DirectionalLight(color,power);lamp.position.set(...xyz);scene.add(lamp);
  }
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.05;
  const draw=()=>renderer.render(scene,camera);
  const sizeCanvas=()=>{
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
   const vertical=Math.max(halfY, size.x*.57*h/w);
   camera.left=-vertical*w/h;camera.right=vertical*w/h;camera.top=vertical;camera.bottom=-vertical;
   camera.updateProjectionMatrix();
   renderer.setPixelRatio(Math.min(1.5,devicePixelRatio||1));renderer.setSize(w,h,false);draw();
  };
  controls.addEventListener('change',draw);
  resizeObserver=new ResizeObserver(sizeCanvas);resizeObserver.observe(canvas);
  sizeCanvas();
  const j={}, face=[];
  root.traverse(o=>{
   if(o.isBone)j[o.name]=o;
   if(o.morphTargetDictionary)face.push(o);
   if(o.isSkinnedMesh)o.frustumCulled=false;
  });
  const keys=['Chest','Head','UpperArmR','ForearmR','HandR'];
  if(keys.some(n=>!j[n])||face.length===0)throw new Error('Incomplete rig');
  const rest=Object.fromEntries(keys.map(n=>[n,j[n].quaternion.clone()]));
  const e=j.Head.rotation.clone(), q=j.Head.quaternion.clone();
  const set=(n,x,y,z)=>j[n].quaternion.copy(rest[n]).multiply(q.setFromEuler(e.set(rad(x),rad(y),rad(z),'XYZ')));
  let raf=0, start=0, length=3.2, paused=false, previous=0;
  function pose(t){
   const greeting=envelope(t,.03,.54,length*.58,length);
   const wave=Math.sin(t*7.1)*greeting;
   const nod=envelope(t,.09,.34,.41,.82)-.45*envelope(t,1.52,1.82,1.91,2.23);
   set('Chest',-1.4*greeting,2.6*greeting,-2*greeting);
   set('Head',5.3*nod,-4.1*greeting,3.1*greeting);
   set('UpperArmR',-16*greeting,0,-12*greeting);
   set('ForearmR',-39*greeting,0,-11*greeting+6*wave);
   set('HandR',-5*greeting,-10*greeting+12*wave,0);
   const voiced=t<length-.1 && t>.13 && !(t>1.16&&t<1.37);
   const open=voiced?greeting*(.16+.54*Math.pow(.5+.5*Math.sin(t*19),2)):0;
   for(const o of face){
    const i=o.morphTargetDictionary.aa;if(i!==undefined)o.morphTargetInfluences[i]=open;
    if(o.name.includes('InnerMouth')||o.parent?.name.includes('InnerMouth'))o.visible=open>.035;
   }
   canvas.dataset.actorProgress=t.toFixed(2);
   draw();
  }
  function tick(ts){
   raf=0;if(paused)return;const t=(ts-start)*.001;
   if(t>=length){pose(0);return;}
   if(ts-previous>=30){pose(t);previous=ts;}
   raf=requestAnimationFrame(tick);
  }
  pose(0);
  return {
   greet(seconds=3.2){if(paused)return;if(raf)cancelAnimationFrame(raf);start=performance.now();length=seconds;raf=requestAnimationFrame(tick);},
   pause(){paused=true;if(raf)cancelAnimationFrame(raf);raf=0;pose(0);},
   resume(){paused=false;sizeCanvas();}
  };
 }catch(error){resizeObserver?.disconnect();controls?.dispose();renderer.dispose();throw error;}
 finally{draco.dispose();}
}
