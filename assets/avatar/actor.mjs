import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {DRACOLoader} from 'three/addons/loaders/DRACOLoader.js';
import {OrbitControls} from 'three/addons/controls/OrbitControls.js';
const clamp=x=>Math.max(0,Math.min(1,x));
function smooth(x){x=clamp(x);return x*x*(3-2*x);}
const envelope=(t,a,b,c,d)=>smooth((t-a)/(b-a))-smooth((t-c)/(d-c));
const rad=n=>n*Math.PI/180;

export async function mountActor(canvas, modelBuffer){
 const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,powerPreference:'low-power'});
 const scene=new THREE.Scene();renderer.setClearColor(0x000000,0);
 const camera=new THREE.OrthographicCamera(-1,1,1,-1,.05,12);
 let controls, resizeObserver;
 const draco=new DRACOLoader();
 try{
  const loader=new GLTFLoader().setDRACOLoader(draco);
  // An older cached homepage script can still call this without a prefetched buffer.
  const gltf=await (modelBuffer
   ? loader.parseAsync(modelBuffer,new URL('./',import.meta.url).href)
   : loader.loadAsync(new URL('./guide-expressions.glb',import.meta.url).href));
  const root=gltf.scene;root.updateMatrixWorld(true);scene.add(root);
  const frame=new THREE.Box3().setFromObject(root), center=frame.getCenter(new THREE.Vector3());
  const size=frame.getSize(new THREE.Vector3());
  const halfY=size.y*.61; // Leave room for the jump and overhead stretch.
  const restY=root.position.y, restScaleY=root.scale.y;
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
  const keys=['Chest','Head','UpperArmR','ForearmR','HandR','UpperArmL','ForearmL','HandL'];
  if(keys.some(n=>!j[n])||face.length===0)throw new Error('Incomplete rig');
  const rest=Object.fromEntries(keys.map(n=>[n,j[n].quaternion.clone()]));
  const e=j.Head.rotation.clone(), q=j.Head.quaternion.clone();
  const set=(n,x,y,z)=>j[n].quaternion.copy(rest[n]).multiply(q.setFromEuler(e.set(rad(x),rad(y),rad(z),'XYZ')));
  if(!face.some(o=>o.morphTargetDictionary.blink!==undefined)||!face.some(o=>o.morphTargetDictionary.smile!==undefined))throw new Error('Missing expressions');
  const durations={greet:3.2, notice:1.25, present:2.5, nod:2.35, cheer:2.65, settle:.78,
                   blink:.34, glance:3.2, stretch:3.7, breathe:3.4,
                   bow:2.4, openArms:2.65, hop:1.7, think:2.6};
  const social=new Set(['greet','present','nod','cheer','bow','openArms','hop','think','stretch']);
  const autonomous=['blink','glance','stretch','blink','think','breathe'];
  let raf=0, idle=0, previous=0, paused=false, action=null, drag=false, blendStart=null;
  let idleIndex=0, gazeX=0, gazeY=0, targetX=0, targetY=0, dragBlend=0;
  const blinkCurve=(t,offset)=>envelope(t,offset,offset+.075,offset+.106,offset+.225);
  const wavePose={greet:1,present:.63,nod:.19,cheer:.85,stretch:.28};
  function pose(kind,t,length,talking=false){
   const active=kind!=='rest';
   const force=active?envelope(t,.015,Math.min(.58,length*.23),length*.64,length):0;
   const speaking=talking;
   const lift=(wavePose[kind]??0)*force;
   const wave=(kind==='greet'||kind==='cheer') ? Math.sin(t*(kind==='cheer'?8:6.5))*lift:0;
   const weight=kind==='stretch'||kind==='breathe'?Math.sin(Math.PI*clamp(t/length))**2:0;
   const seek=kind==='glance'?(Math.sin(t*2.2-.7)*.65+.25)*force:0;
   const nod=(kind==='nod'||kind==='greet'||kind==='notice'||kind==='settle')
     ? envelope(t,.025,length*.22,length*.32,length*.70)
         +(kind==='nod'?.6*envelope(t,length*.43,length*.56,length*.64,length*.87):0)
     : 0;
   const bright=(speaking||kind==='notice'||kind==='settle')?force:0;
   const bow=kind==='bow'?envelope(t,.11,.63,1.06,1.84):0;
   const spread=kind==='openArms'?envelope(t,.07,.66,1.43,2.42):0;
   const study=kind==='think'?envelope(t,.13,.71,1.45,2.45):0;
   const stretch=kind==='stretch'?envelope(t,.14,.95,2.0,3.52):0;
   const prep=kind==='hop'?envelope(t,0,.24,.29,.44):0;
   const land=kind==='hop'?envelope(t,.66,.75,.82,1.28):0;
   const airborne=kind==='hop'&&t>.32&&t<.73?Math.sin(Math.PI*(t-.32)/.41):0;
   const squash=1-.035*prep-.048*land+.017*airborne;
   root.scale.y=restScaleY*squash;
   root.position.y=restY+(1-squash)*frame.min.y+size.y*.047*airborne;
   set('Chest',-1.5*bright-3.5*weight+2*dragBlend+16*bow+8*prep+6*land-4*airborne,
     1.7*gazeX-2.3*seek+4*force*(kind==='present')-5*study,-2.0*bright+5*dragBlend*gazeX+1.5*seek+4*study);
   set('Head',5.8*nod-6*gazeY-2.5*weight+11*bow+9*study-5*stretch,
     13*gazeX-17*seek-5*force*(kind==='present')-10*study,
     -2.8*gazeX+4.4*bright+6.3*force*(kind==='cheer')+3*seek+11*study-7*stretch);
   // The rig is mirrored across X; outward shoulder swing has opposite local Z signs.
   set('UpperArmR',-19*lift-3*weight-27*spread-28*stretch-30*study-19*airborne,
     -8*spread,-16*lift-4*dragBlend+40*spread+105*stretch+7*study+28*airborne+6*bow);
   set('ForearmR',-36*lift-3*weight-37*spread-20*stretch-69*study-30*airborne-9*bow,
     14*spread-6*study,-10*lift+8*wave-7*force*(kind==='present')+4*stretch);
   set('HandR',-6*lift+9*stretch,-9*lift+13*wave-22*spread+8*study,13*spread);
   set('UpperArmL',-25*spread-25*stretch-19*airborne,8*spread,-39*spread-99*stretch-28*airborne-5*bow);
   set('ForearmL',-31*spread-28*stretch-29*airborne-7*bow,-12*spread,-6*stretch);
   set('HandL',8*stretch,18*spread,-12*spread);
   if(blendStart){
    const a=smooth(t/.19);
    for(const n of keys)j[n].quaternion.slerp(blendStart[n],1-a);
    root.position.y=THREE.MathUtils.lerp(blendStart.y,root.position.y,a);
    root.scale.y=THREE.MathUtils.lerp(blendStart.scale,root.scale.y,a);
    if(a>=1||!active)blendStart=null;
   }
   const voiced=speaking && t<length-.23 && t>.12 && !(t>length*.43&&t<length*.53);
   const open=voiced?force*(.12+.52*Math.pow(.5+.5*Math.sin(t*19),2)):0;
   const blink=kind==='blink'?blinkCurve(t,.04):active?Math.max(blinkCurve(t,length*.21),blinkCurve(t,length*.66)):0;
   const smile=Math.min(1,.32+bright*.64+weight*.14+Math.hypot(gazeX,gazeY)*.11)*(1-.6*open);
   for(const o of face){
    const blinkIdx=o.morphTargetDictionary.blink;
    if(blinkIdx!==undefined){o.morphTargetInfluences[blinkIdx]=blink;o.visible=blink>(o.name.startsWith('EyeCrease')?.72:.025);}
    const smileIdx=o.morphTargetDictionary.smile;if(smileIdx!==undefined)o.morphTargetInfluences[smileIdx]=smile;
    const i=o.morphTargetDictionary.aa;if(i!==undefined)o.morphTargetInfluences[i]=open;
    if(o.name.includes('InnerMouth')||o.parent?.name.includes('InnerMouth'))o.visible=open>.035;
   }
   canvas.dataset.motion=drag?'drag':kind;
   canvas.dataset.lift=airborne.toFixed(3);
   canvas.dataset.gazeX=gazeX.toFixed(3);
   canvas.dataset.orbit=controls.getAzimuthalAngle().toFixed(3);
   canvas.dataset.actorProgress=t.toFixed(2);
   canvas.dataset.blink=blink.toFixed(2);canvas.dataset.smile=smile.toFixed(2);canvas.dataset.mouth=open.toFixed(2);
   draw();
  }
  function request(){
   if(!raf&&!paused){previous=0;raf=requestAnimationFrame(tick);}
  }
  function tick(ts){
   raf=0;if(paused)return;
   const dt=previous?Math.min(60,ts-previous):33;
   if(previous&&dt<29){raf=requestAnimationFrame(tick);return;}
   previous=ts;
   const damping=1-Math.exp(-dt/105);
   gazeX+=(targetX-gazeX)*damping;gazeY+=(targetY-gazeY)*damping;
   dragBlend+=((drag?1:0)-dragBlend)*damping;
   const t=action?Math.max(0,(ts-action.start)*.001):0;
   if(action&&t>=action.length){action=null;blendStart=null;scheduleIdle();}
   pose(action?.kind??'rest',action?t:0,action?.length??1,action?.talking);
   if(action||Math.abs(targetX-gazeX)+Math.abs(targetY-gazeY)+Math.abs((drag?1:0)-dragBlend)>.012){
    raf=requestAnimationFrame(tick);
   }
  }
  function scheduleIdle(){
   clearTimeout(idle);if(paused||drag)return;
   idle=setTimeout(()=>{
    if(paused||action||drag)return;
    play(autonomous[idleIndex++%autonomous.length]);
   },idleIndex===0?3200:5700+Math.random()*3600);
  }
  function play(kind,seconds=durations[kind],talking=false){
   if(paused)return;
   blendStart=Object.fromEntries(keys.map(n=>[n,j[n].quaternion.clone()]));
   blendStart.y=root.position.y;blendStart.scale=root.scale.y;
   clearTimeout(idle);action={kind,start:performance.now(),length:seconds,talking};request();
  }
  pose('rest',0,1);scheduleIdle();
  return {
   greet(seconds=3.2){play('greet',seconds,true);},
   react(kind){if(social.has(kind))play(kind,durations[kind],!['bow','hop','stretch'].includes(kind));},
   notice(){play('notice');},
   look(x,y){
    if(paused||drag)return;
    targetX=THREE.MathUtils.clamp(x,-1,1);targetY=THREE.MathUtils.clamp(y,-1,1);request();
   },
   drag(active){
    if(paused||drag===active)return;
    drag=active;
    if(active){action=null;targetX=targetY=0;clearTimeout(idle);request();}
    else play('settle');
   },
   pause(){
    paused=true;clearTimeout(idle);if(raf)cancelAnimationFrame(raf);raf=0;
    action=null;blendStart=null;drag=false;targetX=targetY=gazeX=gazeY=dragBlend=0;pose('rest',0,1);
   },
   resume(){paused=false;sizeCanvas();if(!action)scheduleIdle();}
  };
 }catch(error){resizeObserver?.disconnect();controls?.dispose();renderer.dispose();throw error;}
 finally{draco.dispose();}
}
