import assert from 'node:assert/strict';
import { TorusKnotGeometry, PerspectiveCamera, Vector3, Euler } from 'three';
import { sculptureShape, sculptureFloat, sculptureCameraDistance } from '../src/scene-framing.js';

const geometry=new TorusKnotGeometry(...sculptureShape);
geometry.computeBoundingSphere();
const radius=geometry.boundingSphere.radius+geometry.boundingSphere.center.length();
const vertex=new Vector3();
const rotation=new Euler();
const positions=geometry.getAttribute('position');
let oldClipped=false;
let samples=0;
// Narrow tablet columns, mobile canvases, and wide desktop layouts.
for(const [width,height] of [[220,450],[300,450],[342,340],[460,340],[520,520],[700,600]]) {
 const camera=new PerspectiveCamera(36,width/height,.1,1000);
 const distance=sculptureCameraDistance(radius,camera.fov,camera.aspect);
 for(const z of [7.5,distance]) {
  camera.position.set(0,0,z);
  camera.updateMatrixWorld();
  for(let turn=0;turn<72;turn++) {
   rotation.set(.25+Math.sin(turn)*.18,turn*Math.PI/36,-.35+Math.cos(turn)*.15);
   for(const float of [-sculptureFloat,sculptureFloat]) {
    for(let i=0;i<positions.count;i++) {
     vertex.fromBufferAttribute(positions,i).applyEuler(rotation);
     vertex.y+=float;
     vertex.project(camera);
     const extent=Math.max(Math.abs(vertex.x),Math.abs(vertex.y));
     if(z===7.5) {if(extent>1)oldClipped=true;}
     else {
      assert.ok(extent<.9,`Clipped at ${width}×${height}, rotation ${turn}`);
      assert.ok(vertex.z>-1&&vertex.z<1,'Geometry must stay between depth planes');
      samples++;
     }
    }
   }
  }
 }
}
geometry.dispose();
assert.ok(oldClipped,'The regression must reproduce clipping with the old camera');
console.log(`Passed: reproduced old clipping; ${samples.toLocaleString()} projected vertices fit with margin across rotations and six canvas sizes.`);
