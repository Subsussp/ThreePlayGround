 import * as THREE from 'three'
 export const materialProperties = {

    MeshBasicMaterial: {
      color: { type: "color", value: 0xffffff },
      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      side: {
        type: "select",
        value: THREE.FrontSide,
        options: {
          FrontSide: THREE.FrontSide,
          BackSide: THREE.BackSide,
          DoubleSide: THREE.DoubleSide
        }
      },

      vertexColors: { type: "boolean", value: false },
      wireframe: { type: "boolean", value: false },
      wireframeLinewidth: { type: "number", value: 1, min: null, max: null },
      fog: { type: "boolean", value: true },

      map: { type: "texture", value: null },
      alphaMap: { type: "texture", value: null },
      aoMap: { type: "texture", value: null },
      lightMap: { type: "texture", value: null },

      toneMapped: { type: "boolean", value: true }
    },


    MeshLambertMaterial: {
      color: { type: "color", value: 0xffffff },

      emissive: { type: "color", value: 0x000000 },
      emissiveIntensity: { type: "number", value: 1, min: null, max: null },

      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      side: {
        type: "select",
        value: THREE.FrontSide,
        options: {
          FrontSide: THREE.FrontSide,
          BackSide: THREE.BackSide,
          DoubleSide: THREE.DoubleSide
        }
      },

      vertexColors: { type: "boolean", value: false },
      wireframe: { type: "boolean", value: false },
      wireframeLinewidth: { type: "number", value: 1, min: null, max: null },
      fog: { type: "boolean", value: true },

      map: { type: "texture", value: null },
      alphaMap: { type: "texture", value: null },
      aoMap: { type: "texture", value: null },
      lightMap: { type: "texture", value: null },
      emissiveMap: { type: "texture", value: null },

      toneMapped: { type: "boolean", value: true }
    },


    MeshPhongMaterial: {
      color: { type: "color", value: 0xffffff },

      specular: { type: "color", value: 0x111111 },
      shininess: { type: "number", value: 30, min: null, max: null },

      emissive: { type: "color", value: 0x000000 },
      emissiveIntensity: { type: "number", value: 1, min: null, max: null },

      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      side: {
        type: "select",
        value: THREE.FrontSide,
        options: {
          FrontSide: THREE.FrontSide,
          BackSide: THREE.BackSide,
          DoubleSide: THREE.DoubleSide
        }
      },

      vertexColors: { type: "boolean", value: false },
      wireframe: { type: "boolean", value: false },
      wireframeLinewidth: { type: "number", value: 1, min: null, max: null },
      fog: { type: "boolean", value: true },

      map: { type: "texture", value: null },
      alphaMap: { type: "texture", value: null },
      aoMap: { type: "texture", value: null },
      lightMap: { type: "texture", value: null },
      emissiveMap: { type: "texture", value: null },

      bumpMap: { type: "texture", value: null },
      bumpScale: { type: "number", value: 1,  min: null, max: null  },

      normalMap: { type: "texture", value: null },
      normalScale: {
        type: "vector2",
        value: new THREE.Vector2(1, 1),
  min: null, max: null 
      },

      displacementMap: { type: "texture", value: null },
      displacementScale: { type: "number", value: 0, min: null, max: null },
      displacementBias: { type: "number", value: 0, min: null, max: null },

      specularMap: { type: "texture", value: null },

      flatShading: { type: "boolean", value: false },

      toneMapped: { type: "boolean", value: true }
    },


    MeshToonMaterial: {
      color: { type: "color", value: 0xffffff },

      emissive: { type: "color", value: 0x000000 },
      emissiveIntensity: { type: "number", value: 1, min: null, max: null },

      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      side: {
        type: "select",
        value: THREE.FrontSide,
        options: {
          FrontSide: THREE.FrontSide,
          BackSide: THREE.BackSide,
          DoubleSide: THREE.DoubleSide
        }
      },

      vertexColors: { type: "boolean", value: false },
      wireframe: { type: "boolean", value: false },
      wireframeLinewidth: { type: "number", value: 1, min: null, max: null },
      fog: { type: "boolean", value: true },

      map: { type: "texture", value: null },
      alphaMap: { type: "texture", value: null },
      aoMap: { type: "texture", value: null },
      lightMap: { type: "texture", value: null },
      emissiveMap: { type: "texture", value: null },

      bumpMap: { type: "texture", value: null },
      bumpScale: { type: "number", value: 1, min: null, max: null  },

      normalMap: { type: "texture", value: null },
      normalScale: {
        type: "vector2",
        value: new THREE.Vector2(1, 1),
  min: null, max: null 
      },

      displacementMap: { type: "texture", value: null },
      displacementScale: { type: "number", value: 0, min: null, max: null },
      displacementBias: { type: "number", value: 0, min: null, max: null },

      gradientMap: { type: "texture", value: null },

      flatShading: { type: "boolean", value: false },

      toneMapped: { type: "boolean", value: true }
    },


    MeshStandardMaterial: {
      color: { type: "color", value: 0xffffff },

      roughness: { type: "number", value: 1, min: 0, max: 1 },
      metalness: { type: "number", value: 0, min: 0, max: 1 },

      emissive: { type: "color", value: 0x000000 },
      emissiveIntensity: { type: "number", value: 1, min: null, max: null },

      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      side: {
        type: "select",
        value: THREE.FrontSide,
        options: {
          FrontSide: THREE.FrontSide,
          BackSide: THREE.BackSide,
          DoubleSide: THREE.DoubleSide
        }
      },

      vertexColors: { type: "boolean", value: false },
      wireframe: { type: "boolean", value: false },
      wireframeLinewidth: { type: "number", value: 1, min: null, max: null },
      fog: { type: "boolean", value: true },

      map: { type: "texture", value: null },
      alphaMap: { type: "texture", value: null },
      aoMap: { type: "texture", value: null },
      lightMap: { type: "texture", value: null },
      emissiveMap: { type: "texture", value: null },

      bumpMap: { type: "texture", value: null },
      bumpScale: { type: "number", value: 1,  min: null, max: null  },

      normalMap: { type: "texture", value: null },
      normalScale: {
        type: "vector2",
        value: new THREE.Vector2(1, 1),
        min: null, max: null 
      },

      displacementMap: { type: "texture", value: null },
      displacementScale: { type: "number", value: 0, min: null, max: null },
      displacementBias: { type: "number", value: 0, min: null, max: null },

      metalnessMap: { type: "texture", value: null },
      roughnessMap: { type: "texture", value: null },

      envMap: { type: "texture", value: null },
      envMapIntensity: { type: "number", value: 1, min: null, max: null },

      flatShading: { type: "boolean", value: false },

      toneMapped: { type: "boolean", value: true }
    },


    MeshPhysicalMaterial: {
      color: { type: "color", value: 0xffffff },

      roughness: { type: "number", value: 0.5, min: 0, max: 1 },
      metalness: { type: "number", value: 0, min: 0, max: 1 },

      emissive: { type: "color", value: 0x000000 },
      emissiveIntensity: { type: "number", value: 1, min: null, max: null },

      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      side: {
        type: "select",
        value: THREE.FrontSide,
        options: {
          FrontSide: THREE.FrontSide,
          BackSide: THREE.BackSide,
          DoubleSide: THREE.DoubleSide
        }
      },

      vertexColors: { type: "boolean", value: false },
      wireframe: { type: "boolean", value: false },
      wireframeLinewidth: { type: "number", value: 1, min: null, max: null },
      fog: { type: "boolean", value: true },

      map: { type: "texture", value: null },
      alphaMap: { type: "texture", value: null },
      aoMap: { type: "texture", value: null },
      lightMap: { type: "texture", value: null },
      emissiveMap: { type: "texture", value: null },

      bumpMap: { type: "texture", value: null },
      bumpScale: { type: "number", value: 1,  min: null, max: null  },

      normalMap: { type: "texture", value: null },
      normalScale: {
        type: "vector2",
        value: new THREE.Vector2(1, 1),
  min: null, max: null 
      },

      displacementMap: { type: "texture", value: null },
      displacementScale: { type: "number", value: 0, min: null, max: null },
      displacementBias: { type: "number", value: 0, min: null, max: null },

      metalnessMap: { type: "texture", value: null },
      roughnessMap: { type: "texture", value: null },

      envMap: { type: "texture", value: null },
      envMapIntensity: { type: "number", value: 1, min: null, max: null },

      clearcoat: { type: "number", value: 0, min: 0, max: 1 },
      clearcoatRoughness: { type: "number", value: 0, min: 0, max: 1 },

      clearcoatMap: { type: "texture", value: null },
      clearcoatRoughnessMap: { type: "texture", value: null },

      clearcoatNormalMap: { type: "texture", value: null },
      clearcoatNormalScale: {
        type: "vector2",
        value: new THREE.Vector2(1, 1),
        min: 0,
        max: 1
      },

      ior: { type: "number", value: 1.5, min: 1, max: 2.333 },

      specularIntensity: { type: "number", value: 1, min: 0, max: 1 },
      specularColor: { type: "color", value: 0xffffff },

      specularIntensityMap: { type: "texture", value: null },
      specularColorMap: { type: "texture", value: null },

      iridescence: { type: "number", value: 0, min: 0, max: 1 },
      iridescenceIOR: { type: "number", value: 1.3, min: 1, max: 2.333 },

      iridescenceThicknessRange: {
        type: "vector2",
        value: new THREE.Vector2(100, 400),
        min: null,
        max: null
      },

      iridescenceMap: { type: "texture", value: null },
      iridescenceThicknessMap: { type: "texture", value: null },

      sheen: { type: "number", value: 0, min: 0, max: 1 },
      sheenColor: { type: "color", value: 0x000000 },
      sheenRoughness: { type: "number", value: 1, min: 0, max: 1 },

      sheenColorMap: { type: "texture", value: null },
      sheenRoughnessMap: { type: "texture", value: null },

      transmission: { type: "number", value: 0, min: 0, max: 1 },
      transmissionMap: { type: "texture", value: null },

      thickness: { type: "number", value: 0, min: 0, max: null },
      thicknessMap: { type: "texture", value: null },

      attenuationDistance: {
        type: "number",
        value: Infinity,
        min: 0,
        max: null
      },

      attenuationColor: { type: "color", value: 0xffffff },

      anisotropy: { type: "number", value: 0, min: 0, max: 1 },
      anisotropyRotation: { type: "number", value: 1, min: null, max: null },
      anisotropyMap: { type: "texture", value: null },

      flatShading: { type: "boolean", value: false },

      toneMapped: { type: "boolean", value: true }
    },


    MeshNormalMaterial: {
      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      side: {
        type: "select",
        value: THREE.FrontSide,
        options: {
          FrontSide: THREE.FrontSide,
          BackSide: THREE.BackSide,
          DoubleSide: THREE.DoubleSide
        }
      },

      vertexColors: { type: "boolean", value: false },
      wireframe: { type: "boolean", value: false },
      wireframeLinewidth: { type: "number", value: 1, min: null, max: null },

      flatShading: { type: "boolean", value: false },

      bumpMap: { type: "texture", value: null },
      bumpScale: { type: "number", value: 1,  min: null, max: null  },

      normalMap: { type: "texture", value: null },
      normalScale: {
        type: "vector2",
        value: new THREE.Vector2(1, 1),
  min: null, max: null 
      },

      displacementMap: { type: "texture", value: null },
      displacementScale: { type: "number", value: 0, min: null, max: null },
      displacementBias: { type: "number", value: 0, min: null, max: null },

      toneMapped: { type: "boolean", value: true }
    },


    MeshMatcapMaterial: {
      color: { type: "color", value: 0xffffff },

      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      side: {
        type: "select",
        value: THREE.FrontSide,
        options: {
          FrontSide: THREE.FrontSide,
          BackSide: THREE.BackSide,
          DoubleSide: THREE.DoubleSide
        }
      },

      vertexColors: { type: "boolean", value: false },
      wireframe: { type: "boolean", value: false },
      wireframeLinewidth: { type: "number", value: 1, min: null, max: null },

      map: { type: "texture", value: null },
      matcap: { type: "texture", value: null },

      bumpMap: { type: "texture", value: null },
      bumpScale: { type: "number", value: 1,  min: null, max: null },

      normalMap: { type: "texture", value: null },
      normalScale: {
        type: "vector2",
        value: new THREE.Vector2(1, 1),
  min: null, max: null 
      },

      displacementMap: { type: "texture", value: null },
      displacementScale: { type: "number", value: 0, min: null, max: null },
      displacementBias: { type: "number", value: 0, min: null, max: null },

      flatShading: { type: "boolean", value: false },

      fog: { type: "boolean", value: true },

      toneMapped: { type: "boolean", value: true }
    },


    MeshDepthMaterial: {
      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      side: {
        type: "select",
        value: THREE.FrontSide,
        options: {
          FrontSide: THREE.FrontSide,
          BackSide: THREE.BackSide,
          DoubleSide: THREE.DoubleSide
        }
      },

      wireframe: { type: "boolean", value: false },
      wireframeLinewidth: { type: "number", value: 1, min: null, max: null },

      map: { type: "texture", value: null },
      alphaMap: { type: "texture", value: null },

      displacementMap: { type: "texture", value: null },
      displacementScale: { type: "number", value: 0, min: null, max: null },
      displacementBias: { type: "number", value: 0, min: null, max: null },

      depthPacking: {
        type: "select",
        value: THREE.BasicDepthPacking,
        options: {
          BasicDepthPacking: THREE.BasicDepthPacking,
          RGBADepthPacking: THREE.RGBADepthPacking
        }
      }
    },


    MeshDistanceMaterial: {
      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      side: {
        type: "select",
        value: THREE.FrontSide,
        options: {
          FrontSide: THREE.FrontSide,
          BackSide: THREE.BackSide,
          DoubleSide: THREE.DoubleSide
        }
      },

      map: { type: "texture", value: null },
      alphaMap: { type: "texture", value: null },

      displacementMap: { type: "texture", value: null },
      displacementScale: { type: "number", value: 0, min: null, max: null },
      displacementBias: { type: "number", value: 0, min: null, max: null }
    },


    ShadowMaterial: {
      color: { type: "color", value: 0x000000 },

      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: true },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      side: {
        type: "select",
        value: THREE.FrontSide,
        options: {
          FrontSide: THREE.FrontSide,
          BackSide: THREE.BackSide,
          DoubleSide: THREE.DoubleSide
        }
      },

      fog: { type: "boolean", value: true }
    },


    PointsMaterial: {
      color: { type: "color", value: 0xffffff },

      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      size: { type: "number", value: 1, min: null, max: null },
      sizeAttenuation: { type: "boolean", value: true },

      map: { type: "texture", value: null },
      alphaMap: { type: "texture", value: null },

      vertexColors: { type: "boolean", value: false },

      fog: { type: "boolean", value: true },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      toneMapped: { type: "boolean", value: true }
    },


    LineBasicMaterial: {
      color: { type: "color", value: 0xffffff },

      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      vertexColors: { type: "boolean", value: false },

      linewidth: { type: "number", value: 1, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      toneMapped: { type: "boolean", value: true }
    },


    LineDashedMaterial: {
      color: { type: "color", value: 0xffffff },

      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: false },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      vertexColors: { type: "boolean", value: false },

      linewidth: { type: "number", value: 1, min: null, max: null },

      dashSize: { type: "number", value: 3, min: null, max: null },
      gapSize: { type: "number", value: 1, min: null, max: null },
      scale: { type: "number", value: 1, min: null, max: null },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      toneMapped: { type: "boolean", value: true }
    },


    SpriteMaterial: {
      color: { type: "color", value: 0xffffff },

      opacity: { type: "number", value: 1, min: 0, max: 1 },
      transparent: { type: "boolean", value: true },
      alphaHash: { type: "boolean", value: false },
      alphaTest: { type: "number", value: 0, min: null, max: null },

      map: { type: "texture", value: null },
      alphaMap: { type: "texture", value: null },

      rotation: { type: "number", value: 0, min: null, max: null },

      sizeAttenuation: { type: "boolean", value: true },

      fog: { type: "boolean", value: true },

      depthTest: { type: "boolean", value: true },
      depthWrite: { type: "boolean", value: true },

      toneMapped: { type: "boolean", value: true }
    },
    ShaderMaterial: {
  opacity: { type: "number", value: 1, min: 0, max: 1 },
  transparent: { type: "boolean", value: false },
  alphaHash: { type: "boolean", value: false },
  alphaTest: { type: "number", value: 0, min: null, max: null },

  depthTest: { type: "boolean", value: true },
  depthWrite: { type: "boolean", value: true },

  side: {
    type: "select",
    value: THREE.FrontSide,
    options: {
      FrontSide: THREE.FrontSide,
      BackSide: THREE.BackSide,
      DoubleSide: THREE.DoubleSide
    }
  },

  wireframe: { type: "boolean", value: false },
  wireframeLinewidth: { type: "number", value: 1, min: null, max: null },

  vertexColors: { type: "boolean", value: false },
  fog: { type: "boolean", value: true },

  clipping: { type: "boolean", value: false },

  toneMapped: { type: "boolean", value: true },

  vertexShader: { type: "string", value: "" },
  fragmentShader: { type: "string", value: "" },

  uniforms: { type: "object", value: {} }
},
  };