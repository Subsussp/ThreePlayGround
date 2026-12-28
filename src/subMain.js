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

camera.position.set(-3.3577885114766697 ,6.503271214514882,15.566764214398148)
camera.rotation.set(-0.39572781384020694 ,-0.19646472958770636,-0.08136932234877803)
let TetrahedronGeometry1 = new THREE.TetrahedronGeometry(1, 0)
let MeshBasicMaterial = new THREE.MeshBasicMaterial({
})
let Tetrahedron = new THREE.Mesh(TetrahedronGeometry1,MeshBasicMaterial)

let LatheGeometry1 = new THREE.LatheGeometry([new THREE.Vector2(0, -0.5), new THREE.Vector2(0.5, 0), new THREE.Vector2(0, 0.5)], 12, 0, 6.283185307179586)
let MeshBasicMaterial1 = new THREE.MeshBasicMaterial({
})
let Lathe = new THREE.Mesh(LatheGeometry1,MeshBasicMaterial1)

let ExtrudeGeometry1 = new THREE.ExtrudeGeometry([{"type": "Shape", "arcLengthDivisions": 200, "needsUpdate": false, "cacheArcLengths": null, "curves": [new THREE.LineCurve(new THREE.Vector2(0.5, 0.5), new THREE.Vector2(-0.5, 0.5)), new THREE.LineCurve(new THREE.Vector2(-0.5, 0.5), new THREE.Vector2(-0.5, -0.5)), new THREE.LineCurve(new THREE.Vector2(-0.5, -0.5), new THREE.Vector2(0.5, -0.5))], "autoClose": false, "currentPoint": new THREE.Vector2(0.5, -0.5), "uuid": "beeec0e7-f44a-4440-bbcc-187cc8de7fd3", "holes": []}], {})
let MeshBasicMaterial2 = new THREE.MeshBasicMaterial({
})
let Extrude = new THREE.Mesh(ExtrudeGeometry1,MeshBasicMaterial2)
Extrude.position.set(-5.398489965880812 ,0,0)

scene.add(Tetrahedron)
scene.add(Lathe)
scene.add(Extrude)
function animate(){
  requestAnimationFrame(animate)
  controls.update();
  renderer.render(scene,camera)
}
animate()