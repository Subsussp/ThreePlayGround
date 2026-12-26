import * as THREE from 'three'
import {spriteTexture} from "./spriteTexture.js"

export let materials = {
    MeshBasicMaterial:{
      args:[{color:'white',visible:true}]
    },
    ShaderMaterial:{
      args:[{visible:true}]
    },
    MeshDepthMaterial:{
      args:[{
      depthPacking: THREE.RGBADepthPacking
  }]
    },
    MeshNormalMaterial:{
      args:[]
    },
    MeshPhongMaterial:{
      args:[]
    },
    MeshPhysicalMaterial:{
      args:[]
    },
    MeshStandardMaterial:{
      args:[]
    },
    MeshToonMaterial:{
      args:[]
    },
    PointsMaterial:{
      args:[]
    },
    ShadowMaterial:{
      args:[]
    },
    SpriteMaterial:{
      args:[{ transparent: true, map:spriteTexture }],
      Sprite:true
    },
    PointsMaterial:{
      args:[{
  color: 0x00ff00,
  size: 20,
  sizeAttenuation: false,
}],
      Points:true
    },
     LineBasicMaterial:{
      args:[{ color: 0xffffff }],
      Line:true
    },
    LineDashedMaterial:{
      args:[ {
        color: 0xffffff,
        scale: 1,
        dashSize: .1,
        gapSize: .3,

  } ],
      Line:true
    },

  }