import * as THREE from "three";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';


let scene = new THREE.Scene()
let camera = new THREE.PerspectiveCamera(75,window.innerWidth / window.innerHeight,0.1,10000)
let renderer = new THREE.WebGLRenderer()
renderer.setSize(window.innerWidth,window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.style.margin = 0
document.body.appendChild(renderer.domElement)

let controls = new OrbitControls( camera, renderer.domElement );

camera.position.set(7.716173280451858 ,6.678587400847806,-1.3193340213039983)
camera.rotation.set(-1.7658319966162779 ,0.84787037286103,1.8283842016989165)
function animate(){
  requestAnimationFrame(animate)
  controls.update();
  renderer.render(scene,camera)
}
animate()