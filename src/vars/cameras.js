import * as THREE from 'three'

export let cameras = {
  'PerspectiveCamera':{
    params:["near","far","fov","zoom"]
  },
  'OrthographicCamera':{  
    params:["bottom","top","left","right","far","fov","zoom"],
    init:new THREE.OrthographicCamera( window.innerWidth / - 2, window.innerWidth  / 2, window.innerHeight  / 2, window.innerHeight  / - 2, 1, 1000 )
  }
};