import { ADDITION, Brush,Evaluator,INTERSECTION,SUBTRACTION } from "three-bvh-csg";
import * as THREE from 'three'
let evaluator = new Evaluator()
let operations = {union: ADDITION,substract: SUBTRACTION,intersect:INTERSECTION}


function toBrush(mesh){
    mesh.updateWorldMatrix(true,false)
    let brush = new Brush(mesh.geometry.clone(),mesh.material)
    brush.geometry.applyMatrix4(mesh.matrixWorld)
    brush.updateMatrixWorld()
    return brush
}


export function combine(mesh1,mesh2,type){

    let out = evaluator.evaluate(toBrush(mesh1),toBrush(mesh2),operations[type])
    let mesh = new THREE.Mesh(out.geometry,out.material)
    mesh.geometry.computeBoundingBox();
    const center = mesh.geometry.boundingBox.getCenter(new THREE.Vector3())
    mesh.geometry.translate(-center.x,-center.y,-center.z)
    mesh.position.copy(center)
    mesh.name = `${type} result`
    return mesh
    
}