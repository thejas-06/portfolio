import { useRef, useEffect, useLayoutEffect } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { PMREMGenerator, MathUtils } from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { sculptureShape, sculptureFloat, sculptureCameraDistance } from './scene-framing';

function Sculpture({ paused }) {
 const mesh=useRef(); const {gl,scene,camera,size,invalidate}=useThree();
 useEffect(()=>{const pmrem=new PMREMGenerator(gl);const room=new RoomEnvironment();const env=pmrem.fromScene(room,0.04);scene.environment=env.texture;return()=>{scene.environment=null;env.dispose();room.dispose();pmrem.dispose();};},[gl,scene]);
 useLayoutEffect(()=>{
  if(!mesh.current || size.width<=0 || size.height<=0)return;
  const geometry=mesh.current.geometry;
  geometry.computeBoundingSphere();
  // Include an off-center geometry bound, since the mesh rotates about its origin.
  const radius=geometry.boundingSphere.radius+geometry.boundingSphere.center.length();
  camera.aspect=size.width/size.height;
  camera.position.set(0,0,sculptureCameraDistance(radius,camera.fov,camera.aspect));
  camera.updateProjectionMatrix();
  camera.updateMatrixWorld();
  invalidate();
 },[camera,size.width,size.height,invalidate]);
 useFrame((state,delta)=>{if(!mesh.current||paused)return; const t=state.clock.elapsedTime;mesh.current.rotation.y+=Math.min(delta,.05)*.12;mesh.current.rotation.x=MathUtils.damp(mesh.current.rotation.x,.25+state.pointer.y*.18,2,delta);mesh.current.rotation.z=MathUtils.damp(mesh.current.rotation.z,-.35+state.pointer.x*.15,2,delta);mesh.current.position.y=Math.sin(t*.6)*sculptureFloat;});
 return <><ambientLight intensity={.4}/><directionalLight position={[3,5,3]} intensity={4} color="#ffffff"/><directionalLight position={[-4,0,2]} intensity={2} color="#c5ff75"/><mesh ref={mesh} rotation={[.25,.4,-.35]}><torusKnotGeometry args={sculptureShape}/><meshPhysicalMaterial color="#dbe0dd" metalness={1} roughness={.16} clearcoat={1} clearcoatRoughness={.1} envMapIntensity={2.4}/></mesh></>;
}
export default function Scene({paused}){return <Canvas camera={{position:[0,0,7.5],fov:36}} dpr={[1,1.5]} frameloop={paused?'demand':'always'} gl={{alpha:true,antialias:true,powerPreference:'low-power'}} aria-hidden="true"><Sculpture paused={paused}/></Canvas>;}
