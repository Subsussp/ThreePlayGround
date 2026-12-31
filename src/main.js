import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/addons/loaders/DRACOLoader.js";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { TransformControls } from "three/addons/controls/TransformControls.js";
import MouseFollower from "mouse-follower";
import gsap from "gsap";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "mouse-follower/dist/mouse-follower.min.css";
import { FBXLoader } from 'three/addons/loaders/FBXLoader.js';
import { PLYLoader } from 'three/addons/loaders/PLYLoader.js';
import { STLLoader } from 'three/addons/loaders/STLLoader.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { OBJLoader } from 'three/addons/loaders/OBJLoader.js';
import { ColladaLoader } from 'three/addons/loaders/ColladaLoader.js';
import { USDLoader } from 'three/addons/loaders/USDLoader.js';

import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
// import { BloomPass } from 'three/addons/postprocessing/BloomPass.js';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { AfterimagePass } from 'three/addons/postprocessing/AfterimagePass.js';
import { FilmPass } from 'three/addons/postprocessing/FilmPass.js';
import { SSAOPass } from 'three/addons/postprocessing/SSAOPass.js';
// import { SAOPass } from 'three/addons/postprocessing/SAOPass.js';
import { GlitchPass } from 'three/addons/postprocessing/GlitchPass.js';
// import { OutlinePass } from 'three/addons/postprocessing/OutlinePass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { HalftonePass } from 'three/addons/postprocessing/HalftonePass.js';
import { FXAAPass } from 'three/addons/postprocessing/FXAAPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { RGBShiftShader } from 'three/addons/shaders/RGBShiftShader.js';
import { VignetteShader } from 'three/addons/shaders/VignetteShader.js';
import { BrightnessContrastShader } from 'three/addons/shaders/BrightnessContrastShader.js';
import { HueSaturationShader } from 'three/addons/shaders/HueSaturationShader.js';
// import { SobelOperatorShader } from 'three/addons/shaders/SobelOperatorShader.js';
import { DotScreenShader } from 'three/addons/shaders/DotScreenShader.js';
import { SepiaShader } from 'three/addons/shaders/SepiaShader.js';
import { ColorifyShader } from 'three/addons/shaders/ColorifyShader.js';
import { TechnicolorShader } from 'three/addons/shaders/TechnicolorShader.js';
import { BleachBypassShader } from 'three/addons/shaders/BleachBypassShader.js';
import { KaleidoShader } from 'three/addons/shaders/KaleidoShader.js';
// import { FreiChenShader } from 'three/addons/shaders/FreiChenShader.js';
// import { ColorCorrectionShader } from 'three/addons/shaders/ColorCorrectionShader.js';
// import { GammaCorrectionShader } from 'three/addons/shaders/GammaCorrectionShader.js';
import Sortable from "sortablejs";
import { EditorView,basicSetup } from "codemirror";
import { glsl } from "@actualwave/codemirror-lang-glsl";
import {EditorState} from "@codemirror/state";
// custom cursor when Dragging
import { Timer } from "three";
import interact from "interactjs";
import createObjectPanel from "./panels/createObjectPanel.js"
import createEffectPanel from "./panels/createEffectPanel.js"
import createGeometryPanel from "./panels/createGeometryPanel.js"
import createRow from "./customHtmlElements/createRow.js"
import createKeyElement from "./customHtmlElements/createKeyElement.js"
import createNumberInput from "./customHtmlElements/createNumberInput.js"
import createRowWith3args from "./customHtmlElements/createRowWith3args.js"
import createSettingSelect from "./extraFunctions/createSettingSelect.js"
import createMaterialPanel from "./panels/createMaterialPanel.js"
import {materialDefaultProperties} from "./vars/materialDefaultProperties.js"
import createColorInput from "./customHtmlElements/createColorInput.js"
import {materials} from "./vars/materials.js"
import {spriteTexture} from "./vars/spriteTexture.js"
import addActiveClass from "./html_css_animation/addActiveClass.js"
import removeAllActiveClass from "./html_css_animation/removeAllActiveClass.js"
import {initialMouseXPosition,setInitialMouseXPosition} from "./vars/initialMouseXPosition.js"
import {initialMouseYPosition,setInitialMouseYPosition} from "./vars/initialMouseYPosition.js"
import { chosenCamera ,setChosenCamera} from "./vars/chosenCamera.js";
import {timeOutHandle,setTimeOutHandle, timeoutShader, setTimeoutShader} from "./vars/timeOutHandle.js"
import createCustomText from "./customHtmlElements/createCustomText.js"
import numberInputValueControl from "./extraFunctions/numberInputValueControl.js";
import { TextGeometry } from 'three/addons/geometries/TextGeometry.js';
import { FontLoader } from 'three/addons/loaders/FontLoader.js';
import { combine } from "./helpers/csg.js";
THREE.ObjectLoader.registerGeometry('TextGeometry', TextGeometry);
export function makeWindow(element, preview) {
    interact(element)
        .draggable({
            allowFrom: ".window-header",
            ignoreFrom: "button",
            listeners: {
                move(event) {
                    const target = event.target;

                    const x = (parseFloat(target.dataset.x) || 0) + event.dx;
                    const y = (parseFloat(target.dataset.y) || 0) + event.dy;

                    target.style.transform = `translate(${x}px, ${y}px)`;

                    target.dataset.x = x;
                    target.dataset.y = y;
                }
            }
        })
        .resizable({
            edges: {
                left: true,
                right: true,
                bottom: true,
                top: true
            },
            margin: 10,
            listeners: {
                move(event) {
                    const target = event.target;

                    let x = parseFloat(target.dataset.x) || 0;
                    let y = parseFloat(target.dataset.y) || 0;

                    x += event.deltaRect.left;
                    y += event.deltaRect.top;

                    Object.assign(target.style, {
                        width: `${event.rect.width}px`,
                        height: `${event.rect.height}px`,
                        transform: `translate(${x}px, ${y}px)`
                    });

                    target.dataset.x = x;
                    target.dataset.y = y;

                    preview.resize();
                }
            },
            modifiers: [
                interact.modifiers.restrictSize({
                    min: { width: 200, height: 150 }
                })
            ]
        });
    document.querySelector("#close-preview").onclick = () => {
      document.querySelectorAll(".shader-related").forEach((e)=>e.style.display = "none")
    };
}
let PORT = 43127 
const theme = EditorView.theme({
  "&": {
    height: "100%",
    fontSize: "13px",
    backgroundColor: "#111",
    color: "#ccc"
  },

  ".cm-content": {
    fontFamily: "monospace",
    caretColor: "#fff !important",
  },
  ".cm-cursor, .cm-dropCursor": {
    borderLeft: "2px solid #ffffff !important"
  },

  ".cm-cursor": {
    borderLeftColor: "#ffffff !important"
  },
  ".cm-gutters": {
    backgroundColor: "#111",
    color: "#555",
    border: "none"
  },

  ".cm-activeLine": {
    backgroundColor: "#ffffff08"
  },

  ".cm-activeLineGutter": {
    backgroundColor: "#ff000008"
  },

  "&.cm-focused": {
    outline: "none"
  }
});
let lastClick = performance.now();
let customArrangement = []
export class ShaderPreview {
  constructor(container,codeValue) {
    this.container = container;
    this.resizeObserver = new ResizeObserver(() => {
        this.resize();
    });

    this.resizeObserver.observe(this.container);
    this.renderer = new THREE.WebGLRenderer({
      antialias: false,
      alpha: false,
      powerPreference: "low-power"
    });

    this.renderer.setPixelRatio(1);
    this.renderer.setSize(
      container.clientWidth,
      container.clientHeight
    );

    container.appendChild(this.renderer.domElement);

    this.scene = new THREE.Scene();

    this.camera = new THREE.OrthographicCamera(
      -1, 1, 1, -1, 0, 1
    );

    this.uniforms = {
      uTime: { value: 0 },
      uResolution: {
        value: new THREE.Vector2(
          container.clientWidth,
          container.clientHeight
        )
      },
      uMouse: {
        value: new THREE.Vector2(0,0)
      }
    };
     this.handleMouse = (e)=>{
          const rect = container.getBoundingClientRect();
          const x = e.clientX - rect.left;
          
          const y = (e.clientY - rect.top);
          this.uniforms.uMouse.value.set(x,y)
          
      }
    this.material = new THREE.ShaderMaterial({
      uniforms: this.uniforms,
      vertexShader: `
        varying vec2 vUv;

        void main() {
          vUv = uv;
          gl_Position = vec4(position, 1.0);
        }
      `,
      fragmentShader: codeValue
    });

    this.mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(2, 2),
      this.material
    );

    this.scene.add(this.mesh);

    this.Timer = new Timer();
    container.addEventListener('mousemove',this.handleMouse)
    this.animate();
   
  }
  animate = () => {
    this.animationId = requestAnimationFrame(this.animate);

    this.uniforms.uTime.value = this.Timer.getElapsed();

    this.renderer.render(this.scene, this.camera);
  };
  updateShader(fragmentShader) {
    this.material.fragmentShader = fragmentShader;
    this.material.needsUpdate = true;
}

  resize() {
      const width = this.container.clientWidth;
      const height = this.container.clientHeight;

      if (!width || !height) return;

      this.renderer.setSize(width, height, true);
      this.uniforms.uResolution.value.set(width, height);
  }
  destroy() {
    cancelAnimationFrame(this.animationId);

    this.Timer.dispose()
    this.mesh.geometry.dispose();
    this.material.dispose();
    this.resizeObserver.disconnect();
    this.renderer.dispose();
    this.renderer.domElement.remove();
  }
}
let fragmentShaderPreview;
export class ShaderEditor {
  constructor(parent, initialCode = "") {
    this.view = new EditorView({
      parent,
      state: EditorState.create({
        doc: initialCode,
        extensions: [
          basicSetup,
          glsl(),
          theme,
          EditorView.updateListener.of(update => {
            if (update.docChanged) {
              this.onChange?.(update.state.doc.toString());
            }
          })
        ]
      })
    });
  }

  getValue() {
    return this.view.state.doc.toString();
  }

  setValue(code) {
    this.view.dispatch({
      changes: {
        from: 0,
        to: this.view.state.doc.length,
        insert: code
      }
    });
  }

  setOnChange(callback) {
    this.onChange = callback;
  }

  destroy() {
    this.view.destroy();
  }
}
MouseFollower.registerGSAP(gsap);
const cursor = new MouseFollower({
    speed: 0.3,
  });
cursor.addState("-fade-out");
const codeEditor = new ShaderEditor(document.querySelector('#shader-editor'),`
  void main(){
    gl_FragColor = vec4(1.0)
  }
`)

codeEditor.setOnChange((code) => {
  clearTimeout(timeoutShader)
  setTimeoutShader(setTimeout(() => {
    fragmentShaderPreview.updateShader(code)
  }, 300));
})
const rayCast = new THREE.Raycaster()

let layerObjects = [];

let isDraggingTransformControls = true;
let isUsingTransformControls = false;

let db;
let settingFromLocalstorage = window.localStorage.getItem('setting')
let SCENE_DEFAULT_BACKGROUND_COLOR = new THREE.Color('#333333')


const fbxLoader = new FBXLoader();
const stloader = new STLLoader();
const objLoader = new OBJLoader();
const plyLoader = new PLYLoader();
const svgLoader = new SVGLoader();
const loader = new GLTFLoader();
const dracoLoader = new DRACOLoader();
const colladaLoader = new ColladaLoader();
const usdLoader = new USDLoader();

dracoLoader.setDecoderPath(
  'https://www.gstatic.com/draco/versioned/decoders/1.5.7/'
); 
loader.setDRACOLoader(dracoLoader);
window.addEventListener('DOMContentLoaded', () => {
  const request = indexedDB.open("threejs-editor", 1);

  request.onupgradeneeded = (event) => {
      const db = event.target.result;
      
      if (!db.objectStoreNames.contains("states")) {
        db.createObjectStore("states");
    }
    createEditor(new THREE.Group(),true)

  };

  request.onsuccess = (event) => {
      db = event.target.result;
      let tx = db.transaction('states', 'readwrite');
      const sceneData = tx.objectStore('states');
      let data = sceneData.get(0)
      data.onsuccess = async () => {
        if(data.result){
          let laoder = new THREE.ObjectLoader()
          let kadf = laoder.parse(data.result)
          createEditor(kadf,false,data.result)
        }else{
          createEditor(new THREE.Group(), true);
        }

      };
  };
})
async function createEditor(mainscene,initialization,rawObject){
  let appElement = document.getElementById("app")
  let objectContainer = document.getElementById('ObjectsContainer')
  let mainOption = document.querySelector('[data-type="main"]')
  let newbutton = document.getElementById("new");
  let VsCodebridge = document.getElementById("VsCodebridge");
  let panelEle = document.getElementById("panel");
  let infoP = document.getElementById('infoPanel');
  let sceneSettings = document.getElementById('sceneSettings');
  const Grid = document.querySelector("#G")
  const Axes = document.querySelector("#Ax")
  let layerControl = document.getElementById('layersControl');
  let layerSearch = document.getElementById('layerSearch');
  let layerContainer = document.getElementById('layersContainer');
  layerContainer.innerHTML = ''
  let upload = document.getElementById('upload')
  const Photo = document.getElementById('photoInput'); 
  const glb = await loader.loadAsync('https://cdn.jsdelivr.net/gh/Subsussp/THE@gh-pages/3D/Statue.glb' )
  let statue = glb.scene
  const fontloader = new FontLoader();
  const font = await fontloader.loadAsync( 'public/fonts/Helvetica_Regular.typeface.json' );

  let gmaterial = new THREE.MeshStandardMaterial({color: 0xffffff, 
    roughness: 0.2, 
    metalness: 0,
    side: THREE.FrontSide
  });
  statue.traverse(child => {
    if (child.isMesh) {
      if (child.geometry) {
        child.geometry.center();;    
      }
      child.material = gmaterial
    }
  });
  const fog = new THREE.Fog(0x644600, 0.10, 50);
  const fogExpo = new THREE.FogExp2(0x644600, 0.05);
  let exportCode;
  let importSection;
  let codeSection;
  let sceneAddSection;
  let animateSection;
  let mainRenderer;
  let mainComposer;
  let fullscreen;
  let lastFrameTime = 0;
  let vertexEditing = window.localStorage.getItem('vertexEditing') != undefined ? window.localStorage.getItem('vertexEditing') == 'true' : false;  
  let fileName;
  let functionAfterPhotoUpload;
  let holdingAlt = false;
  let MultipleSelectedLayersUuids = [];
  let MultipleSelectedLayers = [];
  let effectsNames = [];
  let sceneEffects = [];
  let chosenLayer;
  let chosenEffect;
  let mainScene;
  let MainRealscene;
  let mainCamera;
  let orthoCamera;
  let mainCameraParam = {
    "PerspectiveCamera":[ 75, window.innerWidth / window.innerHeight, 0.1, 10000 ],
    "OrthographicCamera":["window.innerWidth / - 2, window.innerWidth  / 2, window.innerHeight  / 2, window.innerHeight  / - 2", 1,1000]
  };
  let animationId;
  let controls;
  let TC;
  let names = {};
  let selectionBox;
  let renderer = new THREE.WebGLRenderer({antialias:true});
  const copyButton = document.querySelector(".copy-button");
  const code = document.querySelector("#language-js");
  let codecont = document.getElementById('language-jsContain');
  let vertexEdit = document.getElementById('vertexEditing');
  let autosave = document.getElementById('auto_save');
  let autoscene = document.getElementById('auto_scene');
  let showHelpers = document.getElementById('showHelpers');
  let shaderPreview = document.getElementById('shaderPreview');
  let fullScreen = document.getElementById('fullScreen');
  let save = document.getElementById('save');
  const contextMenu = document.querySelector('#contextMenu');
  let out = false
  let htmlLayers = []
  let copyTimeout;

  // Elements Event Listeners
  function updateExportText() {
    let text = ``
    exportCode = ``
    names = {}
    importSection = `import * as THREE from "three";
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';

`;        
    codeSection = `\nlet scene = new THREE.Scene()
let camera = new THREE.${chosenCamera.type}(${[...mainCameraParam[chosenCamera.type].map((c,index)=>index === 1 ? 'window.innerWidth / window.innerHeight': c)]})
let renderer = new THREE.${mainRenderer?.isWebGLRenderer ? 'WebGLRenderer' : mainRenderer?.isWebGPURenderer ? 'WebGPURenderer' : 'EDIT_THIS_AND_USE_ANY_RENDERER'  }()
renderer.setSize(window.innerWidth,window.innerHeight)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
document.body.style.margin = 0
document.body.appendChild(renderer.domElement)

let controls = new OrbitControls( camera, renderer.domElement );

`
    changeIfNotDefaultTransformValues(mainCamera,'camera')
    if(mainComposer){
      importSection += `import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
`;
      
      text = `let composer = new EffectComposer(renderer);
let renderPass = new RenderPass(scene,camera);
composer.addPass( renderPass );

`

      effectsNames.forEach((effect,i)=>{
        let constructorName = effects[effect].constructor;
      importSection += `import { ${constructorName} } from 'three/addons/${getAddonType(constructorName)}/${constructorName}.js';\n`;
      text +=`let ${effects[effect].name.toLowerCase().replaceAll(' ','_')} = new ${constructorName}(${ i != 0 && i != (mainComposer.passes.length -1)? effects[effectsNames[i - 1]].stringParams : i == (mainComposer.passes.length -1) ? '': 'scene,camera'})
composer.addPass( ${effects[effect].name.toLowerCase().replaceAll(' ','_')} )

`
      })
      text+= `let outputPass = new OutputPass();
composer.addPass( outputPass );
`
    }
    sceneAddSection = ``
    animateSection = ``
    mainScene.children.forEach(handleExport)
    exportCode += importSection 
    exportCode += codeSection 
    exportCode += sceneAddSection 
    exportCode += text
    handleAnimate()
    
    exportCode += animateSection 
  }
  copyButton.addEventListener("click", async () => {
      try {
          await navigator.clipboard.writeText(code.textContent);

          copyButton.classList.add("copied");
          copyButton.setAttribute("aria-label", "Copied");

          clearTimeout(copyTimeout);

          copyTimeout = setTimeout(() => {
              copyButton.classList.remove("copied");
              copyButton.setAttribute("aria-label", "Copy code");
          }, 1500);

      } catch (error) {
          console.error("Failed to copy:", error);
      }
  });
  shaderPreview.addEventListener('click',(e)=>{   
    if(!chosenLayer){
      showMessage('Select a mesh',4400)
      return
    }
    if(chosenLayer?.material?.type != "ShaderMaterial"){
      showMessage('Material needs to be a ShaderMaterial',4400)
      return
    }
    if(!fragmentShaderPreview){
      document.querySelectorAll(".shader-related").forEach((e)=>e.style.display = "block")
      fragmentShaderPreview = new ShaderPreview(
        document.querySelector("#shader-preview"),
        chosenLayer.material.fragmentShader
      );
      codeEditor.setValue(chosenLayer.material.fragmentShader)
      codeEditor.setOnChange((code)=>{
        clearTimeout(timeoutShader)
        setTimeoutShader(setTimeout(() => {
          fragmentShaderPreview.updateShader(code)
            chosenLayer.material.fragmentShader = code
            chosenLayer.material.needsUpdate = true

        }, 400));
      });
      makeWindow(
        document.querySelector("#shader-preview"),
        fragmentShaderPreview
      );
    }else{
      document.querySelectorAll(".shader-related").forEach((e)=>e.style.display = "block")
    }
  })
  newbutton.addEventListener('click',(e)=>{
    if(!confirm('Are u sure you want to clear your scene'))return
    disposeEverything()
    saveSceneState()
  })
  function filterOutLayers(search) {
    htmlLayers.map((element)=>{
        let name = element.querySelector('#LayerName').innerHTML.toLowerCase()
        if(name.includes(search)){
          element.style.display = ""
        }else{
          element.style.display = "none"
        }
      })
  }
  layerSearch.addEventListener('input',(e)=>{
    e.stopPropagation()
    if(e.target.value){
      filterOutLayers(e.target.value.toLowerCase().trim())
    }else{
      htmlLayers.map((element)=>{
          element.style.display = ""
      })
    }

  })
  let bridgeTokene = document.getElementById('bridgeToken')
  let bridgeToken = window.localStorage.getItem("bridgeToken")
  bridgeToken && (bridgeTokene.value = bridgeToken)
  bridgeTokene.addEventListener('input',(e)=>{
    e.stopPropagation()
    window.localStorage.setItem("bridgeToken",e.target.value)
    bridgeToken = e.target.value
  })

  VsCodebridge.addEventListener('click',connectToBridge)
  async function connectToBridge(e) {
    updateExportText()
    try {      
      await fetch(`http://127.0.0.1:${PORT}/scene`,{method:'POST',body:exportCode,    headers: {
      'Content-Type': 'text/plain',
      'Authorization': `Bearer ${bridgeToken}`
    },})
      showMessage("File Created",3000)
    } catch (error) {
      showMessage(error.message == "Load failed" ? "Turn on the extension server" :error.message,3000)
    }
  }
  Photo.addEventListener('change', (event) => {
    const file = event.target.files[0];
    if (!file) return;
    const url = URL.createObjectURL(file);    
    functionAfterPhotoUpload(url)
    event.target.value = '';
})
  codecont.addEventListener('mouseover',(e)=>out = false)
  codecont.addEventListener('mouseout',(e)=>out = true)
  document.querySelectorAll('.export').forEach((e)=>{    
    e.addEventListener('mouseup',async (element)=>{
      element.stopPropagation()
      
      let exportFileExtention = element.target.innerText

      
      if(exportFileExtention.toLowerCase() == 'drc'){
        const { DRACOExporter } = await import( 'three/addons/exporters/DRACOExporter.js' );
        let exporter = new DRACOExporter()
        
        const options = {
          decodeSpeed: 5,
          encodeSpeed: 5,
          encoderMethod: DRACOExporter.MESH_EDGEBREAKER_ENCODING,
          quantization: [ 16, 8, 8, 8, 8 ],
          exportUvs: true,
          exportNormals: true,
          exportColor: chosenLayer?.geometry?.hasAttribute( 'color' )
      };
      
        let data = await exporter.parseAsync(chosenLayer,options);
        saveBuffer(data, 'model.drc')
      }else if(exportFileExtention.toLowerCase() == 'glb' || exportFileExtention.toLowerCase() == 'gltf' ){
        const { GLTFExporter } = await import( 'three/addons/exporters/GLTFExporter.js' );
        let exporter = new GLTFExporter();
        const copyOfChildren = mainScene.children.filter((child) => {
            return !(
                child?.isTransformControls ||
                child.name === "TransformControlsHelper" ||
                child?.userData?.isVertexNormalsHelper
            );
        });
        exporter.parse(copyOfChildren,function (result){
          saveBuffer(exportFileExtention == 'GLTF' ? JSON.stringify(result, null, 2) : result, `scene.${element.target.innerText.toLowerCase()}`)
        })
      }else if(exportFileExtention.toLowerCase() == 'stl' ){
        //stl exporter
        const { STLExporter }= await import('three/addons/exporters/STLExporter.js');
        let exporter = new STLExporter();
        let newScene = mainScene.clone()
        newScene.children = [...(mainScene.children.filter((child) => {
            return !(
                child?.isTransformControls ||
                child.name === "TransformControlsHelper" ||
                child?.userData?.isVertexNormalsHelper
            );
        }))]
        const result = exporter.parse(newScene,{binary:true})
        saveBuffer(result, `scene.${element.target.innerText.toLowerCase()}`)
      }
      else if(exportFileExtention.toLowerCase() == 'ply' ){
        const { PLYExporter }= await import('three/addons/exporters/PLYExporter.js');
        let exporter = new PLYExporter();
        let newScene = mainScene.clone()
        newScene.children = [...(mainScene.children.filter((child) => {
            return !(
                child?.isTransformControls ||
                child.name === "TransformControlsHelper" ||
                child?.userData?.isVertexNormalsHelper
            );
        }))]
        exporter.parse(newScene,function (result){
          saveBuffer(result, `scene.${element.target.innerText.toLowerCase()}`)
        })
      }
      else if(exportFileExtention.toLowerCase() == 'obj' ){
        const { OBJExporter }= await import('three/addons/exporters/OBJExporter.js');
        let exporter = new OBJExporter();
        let newScene = mainScene.clone()
        newScene.children = [...(mainScene.children.filter((child) => {
            return !(
                child?.isTransformControls ||
                child.name === "TransformControlsHelper" ||
                child?.userData?.isVertexNormalsHelper
            );
        }))]
        let result = exporter.parse(newScene)
        saveBuffer(result, `scene.${element.target.innerText.toLowerCase()}`)

      }
      else if(exportFileExtention.toLowerCase() == 'usdz'){
        const { USDZExporter }= await import('three/addons/exporters/USDZExporter.js');
        let exporter = new USDZExporter();

        let newScene = mainScene.clone()
        newScene.children = [...(mainScene.children.filter((child) => {
            return !(
                child?.isTransformControls ||
                child.name === "TransformControlsHelper" ||
                child?.userData?.isVertexNormalsHelper
            );
        }))]
        let result = exporter.parse(newScene)
        saveBuffer(result, `scene.${element.target.innerText.toLowerCase()}`)
 
      }

    })
  })
  vertexEdit.addEventListener('click',(e)=>{
    vertexEditing = !vertexEdit.classList.contains('beforeChecked')
    addOrRemoveVertices(true)
    window.localStorage.setItem('vertexEditing',vertexEditing) 
  })

  showHelpers.addEventListener('click',(e)=>{
    settings.showHelpers = String(!showHelpers.classList.contains('beforeChecked'))
    if(settings.showHelpers === "true" ){
      showHelpers.classList.add('beforeChecked');
    }else{
      showHelpers.classList.remove('beforeChecked');
    }

    mainScene.traverse((object)=>{
      if(object?.userData.isLightHelper){
        object.visible = settings.showHelpers === "true"
      }
    })
    saveSettingState()
    window.localStorage.setItem('showHelpers',showHelpers) 
  })
  autosave.addEventListener('click',(e)=>{
    settings.autosave = String(!autosave.classList.contains('beforeChecked'))
    if(settings.autosave === "true" ){
      autosave.classList.add('beforeChecked');
    }else{
      autosave.classList.remove('beforeChecked');
    }
    saveSettingState()
    window.localStorage.setItem('autosave',autosave) 
  })
  autoscene.addEventListener('click',(e)=>{
    settings.autoscene = String(!autoscene.classList.contains('beforeChecked'))
    if(settings.autoscene === "true" ){
      autoscene.classList.add('beforeChecked');
    }else{
      autoscene.classList.remove('beforeChecked');
    }
    saveSettingState()
  })
  fullScreen.addEventListener('click',(e)=>enterFullScreen())
  save.addEventListener('click',(e)=>{
    saveSceneState()
  })
  // delete the loaderMap after you finish
  let loaderMap = {
    glb: 'GLTFLoader',
    gltf: 'GLTFLoader',
    fbx: 'FBXLoader',
    obj: 'OBJLoader',
    stl: 'STLLoader',
    ply: 'PLYLoader',
    svg: 'SVGLoader',
  }

  let settings =settingFromLocalstorage ? JSON.parse(settingFromLocalstorage) :{
    defaultGeomtriesMaterial: 'MeshBasicMaterial',
    showHelpers: true,
    showTransformControls: true,
    wireframe: false,
    preview_3D: true,
    openPanelOnChange: true,
    buildImportedModelsFromScratch: false,
    autosave: true,
    autoscene: false,
  }

  // Set the material to a wireframe standard as a default for the geometries
  const spmaterial = new THREE.SpriteMaterial( { map: spriteTexture.clone() } );

  let geometries = {
    BoxGeometry:{

    },
    CapsuleGeometry:{

    },
    CircleGeometry:{

    },
    ConeGeometry:{

    },
    CylinderGeometry:{

    },
    DodecahedronGeometry:{

    },
    ExtrudeGeometry:{

    },
    IcosahedronGeometry:{

    },
    LatheGeometry:{

    },
    OctahedronGeometry:{

    },
    PlaneGeometry:{

    },
    RingGeometry:{

    },
    ShapeGeometry:{

    },
    SphereGeometry:{

    },
    TetrahedronGeometry:{

    },
    TorusGeometry:{

    },
    TorusKnotGeometry:{

    },
    TubeGeometry:{

    },
  }


  
  const effects = {

      bloom: {
          name: 'Bloom',
          constructor: 'UnrealBloomPass',
          stringParams: `new THREE.Vector2(
                      renderer.domElement.width,
                      renderer.domElement.height
                  ),
                  1,
                  0.79,
                  0.85`,
          create: (renderer, scene, camera) => {
              return new UnrealBloomPass(
                  new THREE.Vector2(
                      renderer.domElement.width,
                      renderer.domElement.height
                  ),
                  1,
                  0.79,
                  0.85
              );
          }
      },

      depthOfField: {
          name: 'Depth of Field',
          constructor: 'BokehPass',
          stringParams: `scene, camera, {
                  focus: 4,
                  aperture: 0.0001,
                  maxblur: 0.01
              }`,
          create: (renderer, scene, camera) => {
              return new BokehPass(scene, camera, {
                  focus: 4,
                  aperture: 0.0001,
                  maxblur: 0.01
              });
          }
      },

      motionBlur: {
          name: 'Motion Blur',
          constructor: 'AfterimagePass',
          stringParams: `0.95`,
          create: () => {
              return new AfterimagePass(0.95);
          }
      },

      chromaticAberration: {
          name: 'Chromatic Aberration',
          constructor: 'ShaderPass',
          stringParams: `RGBShiftShader`,
          create: () => {
              const pass = new ShaderPass(RGBShiftShader);
              pass.uniforms.amount.value = 0.02;
              pass.uniforms.angle.value = 2;
              return pass;
          }
      },

      vignette: {
          name: 'Vignette',
          constructor: 'ShaderPass',
          stringParams: ``,
          create: () => {
              const pass = new ShaderPass(VignetteShader);
              pass.uniforms.darkness.value = 1.9;
              pass.uniforms.offset.value = 2.0;
              return pass;
          }
      },

      filmGrain: {
          name: 'Film Grain',
          constructor: 'FilmPass',
          stringParams: `1.0,false`,
          create: () => {
              return new FilmPass(
                  1.0,
                  false
              );
          }
      },

      brightnessContrast: {
          name: 'Brightness / Contrast',
          constructor: 'ShaderPass',
          stringParams: `BrightnessContrastShader`,
          create: () => {
              const pass = new ShaderPass(BrightnessContrastShader);
              pass.uniforms.brightness.value = 0.1;
              pass.uniforms.contrast.value = 0.8;
              return pass;
          }
      },

      hueSaturation: {
          name: 'Hue / Saturation',
          constructor: 'ShaderPass',
          stringParams: `HueSaturationShader`,
          create: () => {
              const pass = new ShaderPass(HueSaturationShader);
              pass.uniforms.saturation.value = 0.8;
              setInterval(() => {
                  pass.uniforms.hue.value = 2.0 * Math.random() - 1;
              }, 200);
              return pass;
          }
      },

      ssao: {
          name: 'SSAO',
          constructor: 'SSAOPass',
          stringParams: `scene,
                  camera,
                  renderer.domElement.width,
                  renderer.domElement.height`,
          create: (renderer, scene, camera) => {
              const pass = new SSAOPass(
                  scene,
                  camera,
                  renderer.domElement.width,
                  renderer.domElement.height
              );

              pass.kernelRadius = 16;
              pass.minDistance = 0.005;
              pass.maxDistance = 0.1;

              return pass;
          }
      },

      glitch: {
          name: 'Glitch',
          constructor: 'GlitchPass',
          stringParams: ``,
          create: () => {
              const pass = new GlitchPass();
              pass.goWild = false;
              return pass;
          }
      },

      fxaa: {
          name: 'FXAA',
          constructor: 'FXAAPass',
          stringParams: ``,
          create: () => {
              return new FXAAPass();
          }
      },

      smaa: {
          name: 'SMAA',
          constructor: 'SMAAPass',
          stringParams: `renderer.domElement.width,
  renderer.domElement.height`,
          create: (renderer) => {
              return new SMAAPass(
                  renderer.domElement.width,
                  renderer.domElement.height
              );
          }
      },

      halftone: {
          name: 'Halftone',
          constructor: 'HalftonePass',
          stringParams: `{
      shape: 1,
      radius: 0.2,
      rotateR: Math.PI / 12,
      rotateG: Math.PI / 12,
      rotateB: Math.PI / 12,
      scatter: 1,
      blending: 1,
      blendingMode: 1,
      greyscale: false,
      disable: false
              }`,
          create: () => {
              return new HalftonePass({
                  shape: 1,
                  radius: 0.2,
                  rotateR: Math.PI / 12,
                  rotateG: Math.PI / 12,
                  rotateB: Math.PI / 12,
                  scatter: 1,
                  blending: 1,
                  blendingMode: 1,
                  greyscale: false,
                  disable: false
              });
          }
      },

      dotScreen: {
          name: 'Dot Screen',
          constructor: 'ShaderPass',
          stringParams: `DotScreenShader`,
          create: () => {
              const pass = new ShaderPass(DotScreenShader);
              pass.uniforms.scale.value = 1;
              pass.uniforms.angle.value = 1.57;
              return pass;
          }
      },

      sepia: {
          name: 'Sepia',
          constructor: 'ShaderPass',
          stringParams: `SepiaShader`,
          create: () => {
              const pass = new ShaderPass(SepiaShader);
              pass.uniforms.amount.value = 1;
              return pass;
          }
      },

      colorify: {
          name: 'Colorify',
          constructor: 'ShaderPass',
          stringParams: `ColorifyShader`,
          create: () => {
              const pass = new ShaderPass(ColorifyShader);
              pass.uniforms.color.value.set(0xffffff);
              return pass;
          }
      },

      technicolor: {
          name: 'Technicolor',
          constructor: 'ShaderPass',
          stringParams: `TechnicolorShader`,
          create: () => {
              return new ShaderPass(TechnicolorShader);
          }
      },

      bleachBypass: {
          name: 'Bleach Bypass',
          constructor: 'ShaderPass',
          stringParams: `BleachBypassShader`,
          create: () => {
              return new ShaderPass(BleachBypassShader);
          }
      },

      kaleido: {
          name: 'Kaleidoscope',
          constructor: 'ShaderPass',
          stringParams: `KaleidoShader`,
          create: () => {
              const pass = new ShaderPass(KaleidoShader);
              pass.uniforms.sides.value = 6;
              pass.uniforms.angle.value = 0;
              return pass;
          }
      }

  };
  const changeableParameters = {

      bloom: [
          'strength',
          'radius',
          'threshold'
      ],

      depthOfField: {
          uniforms: [
              'focus',
              'aperture',
              'maxblur'
          ]
      },

      motionBlur: {
          uniforms: [
              'damp'
          ]
      },

      chromaticAberration: {
          uniforms: [
              'amount',
              'angle'
          ]
      },

      vignette: {
          uniforms: [
              'offset',
              'darkness'
          ]
      },

      filmGrain: {
          uniforms: [
              'intensity',
              'grayscale'
          ]
      },

      brightnessContrast: {
          uniforms: [
              'brightness',
              'contrast'
          ]
      },

      hueSaturation: {
          uniforms: [
              'hue',
              'saturation'
          ]
      },

      ssao: [
          'kernelRadius',
          'minDistance',
          'maxDistance',
          'output'
      ],

      glitch: [
          'goWild'
      ],

      fxaa: {
          uniforms: []
      },

      smaa: [],

      halftone: {
          uniforms: [
              'shape',
              'radius',
              'rotateR',
              'rotateG',
              'rotateB',
              'scatter',
              'blending',
              'blendingMode',
              'greyscale',
              'disable'
          ]
      },

      dotScreen: {
          uniforms: [
              'center',
              'angle',
              'scale'
          ]
      },

      sepia: {
          uniforms: [
              'amount'
          ]
      },

      colorify: {
          uniforms: [
              'color'
          ]
      },

      technicolor: {
          uniforms: []
      },

      bleachBypass: {
          uniforms: [
              'opacity'
          ]
      },

      kaleido: {
          uniforms: [
              'sides',
              'angle'
          ]
      }

  };
  const addonTypes = {
  postprocessing: [
    'EffectComposer',
    'RenderPass',
    'ShaderPass',
    'AfterimagePass',
    'BloomPass',
    'BokehPass',
    'ClearPass',
    'DotScreenPass',
    'FilmPass',
    'GlitchPass',
    'HalftonePass',
    'LUTPass',
    'MaskPass',
    'OutlinePass',
    'OutputPass',
    'PixelationPass',
    'RenderPixelatedPass',
    'SAOPass',
    'SSAARenderPass',
    'SSAOPass',
    'SSRPass',
    'SavePass',
    'SMAAPass',
    'TAARenderPass',
    'TexturePass',
    'UnrealBloomPass',
  ],

  shaders: [
    'AfterimageShader',
    'BleachBypassShader',
    'BlendShader',
    'BokehShader',
    'BrightnessContrastShader',
    'ColorCorrectionShader',
    'ColorifyShader',
    'ConvolutionShader',
    'CopyShader',
    'DigitalGlitch',
    'DotScreenShader',
    'FilmShader',
    'FocusShader',
    'FreiChenShader',
    'GammaCorrectionShader',
    'GodRaysShader',
    'HalftoneShader',
    'HorizontalBlurShader',
    'HorizontalTiltShiftShader',
    'HueSaturationShader',
    'KaleidoShader',
    'LuminosityShader',
    'LuminosityHighPassShader',
    'MirrorShader',
    'PixelShader',
    'RGBShiftShader',
    'SepiaShader',
    'SobelOperatorShader',
    'SSAOShader',
    'SSRShader',
    'TechnicolorShader',
    'ToonShader',
    'TrianglesDrawShader',
    'UnpackDepthRGBAShader',
    'VerticalBlurShader',
    'VerticalTiltShiftShader',
    'VignetteShader',
    'VolumeShader',
  ]
};
  let lights = {
    AmbientLight:{
      args: [ 0x404040 , 10],
      hparg:[],
      mainArgs: [ 0x404040 , 10],
      mainHarg:[],
      pos:[2,5,20]
    },
    DirectionalLight:{
      args: [0xffffff, 1.0],
      mainArgs: [0xffffff, 1.0],
      mainHarg:[1],
      hparg:[30],
      hasTarget:true,
      pos:[40,5,-4],
    },
    HemisphereLight:{
      args: [ 0xffffff, 0x080820, 1],
      hparg:[20],
      mainArgs: [ 0xffffff, 0x080820, 1],
      mainHarg:[1],
      pos:[40,5,-300]
      // pos:[80,10,-10]
    },
    PointLight:{
      args: [ 0xffffff, 200, 100],
      hparg:[0.2],
      mainArgs: [ 0xffffff, 200, 100],
      mainHarg:[0.2],
      pos:[0,0,40]
      // pos:[10,5,50]
    },
    SpotLight:{
      args: [ 0xffffff , 560,0,Math.PI/6,1,1.9],
      mainArgs: [ 0xffffff , 560,0,Math.PI/6,1,1.9],
      hparg:[],
      mainHarg:[],
      hasTarget:true,
      
      pos:[40, 30,15]
      // pos:[40, 35,100]

    }

  }
  const lightProperties = {
      AmbientLight: {
        color: {
          type: 'color'
        },
        intensity: {
          type: 'number',
          step: 0.01
        },
        visible: {
            type: 'boolean'
        },
      },

      DirectionalLight: {
        color: {
          type: 'color'
        },
        intensity: {
          type: 'number',
          min: 0,
          max: 10,
          step: 0.01
        },
        visible: {
          type: 'boolean'
        },
        castShadow: {
            type: 'boolean'
        },
      },

      HemisphereLight: {

          color: {
              type: 'color'
          },
          groundColor: {
              type: 'color'
          },
          intensity: {
              type: 'number',
              step: 0.01
          },
          visible: {
              type: 'boolean'
          },
      },

      PointLight: {

          color: {
              type: 'color'
          },
          intensity: {
              type: 'number',
              step: 0.01
          },
          distance: {
              type: 'number',
              min: 0,
              max: 1000,
              step: 0.1
          },
          decay: {
              type: 'number',
              min: 0,
              max: 10,
              step: 0.01
          },
          visible: {
              type: 'boolean'
          },
          castShadow: {
              type: 'boolean'
          },
      },

      SpotLight: {

          color: {
              type: 'color'
          },
          intensity: {
              type: 'number',
              step: 0.01
          },
          distance: {
              type: 'number',
              min: 0,
              max: 1000,
              step: 0.1
          },
          angle: {
              type: 'number',
              min: 0,
              max: 90,
              step: 0.1,
              unit: 'degrees'
          },
          penumbra: {
              type: 'number',
              min: 0,
              max: 1,
              step: 0.01
          },
          decay: {
              type: 'number',
              min: 0,
              max: 10,
              step: 0.01
          },
          visible: {
              type: 'boolean'
          },
          castShadow: {
              type: 'boolean'
          },
      },


  };



function serializeValue(value) {
    if (value === null) return 'null';
    if (value === undefined) return 'undefined';

    if (typeof value === 'number') {
        if (Number.isNaN(value)) return 'NaN';
        if (value === Infinity) return 'Infinity';
        if (value === -Infinity) return '-Infinity';
        return Object.is(value, -0) ? '-0' : String(value);
    }

    if (typeof value !== 'object') {
        return JSON.stringify(value);
    }

    if (Array.isArray(value)) {
        return `[${value.map(serializeValue).join(', ')}]`;
    }

    // Typed arrays
    if (ArrayBuffer.isView(value)) {
        return `new ${value.constructor.name}(${serializeValue(Array.from(value))})`;
    }

    // Vectors
    if (value.isVector2 || (
        !value.isVector3 &&
        !value.isVector4 &&
        'x' in value && 'y' in value &&
        Object.keys(value).length === 2
    )) {
        return `new THREE.Vector2(${value.x}, ${value.y})`;
    }

    if (value.isVector3) {
        return `new THREE.Vector3(${value.x}, ${value.y}, ${value.z})`;
    }

    if (value.isVector4) {
        return `new THREE.Vector4(${value.x}, ${value.y}, ${value.z}, ${value.w})`;
    }

    if (value.isColor) {
        return `new THREE.Color(${value.getHex()})`;
    }

    if (value.isEuler) {
        return `new THREE.Euler(${value.x}, ${value.y}, ${value.z}, ${JSON.stringify(value.order)})`;
    }

    if (value.isQuaternion) {
        return `new THREE.Quaternion(${value.x}, ${value.y}, ${value.z}, ${value.w})`;
    }

    if (value.isMatrix4) {
        return `new THREE.Matrix4().fromArray(${serializeValue(value.elements)})`;
    }

    if (value.isMatrix3) {
        return `new THREE.Matrix3().fromArray(${serializeValue(value.elements)})`;
    }

    // Shapes and Paths
    if (value.isShape || value.type === 'Shape' ||
        value.isPath || value.type === 'Path') {

        const isShape = value.isShape || value.type === 'Shape';
        const curves = value.curves || [];

        const start = curves[0]?.v1 ||
            curves[0]?.getPoint(0) ||
            value.currentPoint ||
            { x: 0, y: 0 };

        const commands = curves.map(curve => {
            if (curve.isLineCurve || curve.type === 'LineCurve') {
                return `path.lineTo(${curve.v2.x}, ${curve.v2.y})`;
            }

            if (curve.isQuadraticBezierCurve || curve.type === 'QuadraticBezierCurve') {
                return `path.quadraticCurveTo(${curve.v1.x}, ${curve.v1.y}, ${curve.v2.x}, ${curve.v2.y})`;
            }

            if (curve.isCubicBezierCurve || curve.type === 'CubicBezierCurve') {
                return `path.bezierCurveTo(${curve.v1.x}, ${curve.v1.y}, ${curve.v2.x}, ${curve.v2.y}, ${curve.v3.x}, ${curve.v3.y})`;
            }

            if (curve.isEllipseCurve || curve.type === 'EllipseCurve') {
                return `path.absellipse(${curve.aX}, ${curve.aY}, ${curve.xRadius}, ${curve.yRadius}, ${curve.aStartAngle}, ${curve.aEndAngle}, ${curve.aClockwise}, ${curve.aRotation})`;
            }

            if (curve.isSplineCurve || curve.type === 'SplineCurve') {
                return `path.splineThru(${serializeValue(curve.points)})`;
            }

            throw new Error(`Unsupported curve: ${curve.type || curve.constructor.name}`);
        });

        return `(() => {
            const path = new THREE.${isShape ? 'Shape' : 'Path'}();
            path.moveTo(${start.x}, ${start.y});
            ${commands.join(';\n')};
            ${isShape ? (value.holes || []).map(hole =>
                `path.holes.push(${serializeValue(hole)});`
            ).join('\n') : ''}
            return path;
        })()`;
    }

    // Curves
    if (value.isLineCurve3) {
        return `new THREE.LineCurve3(${serializeValue(value.v1)}, ${serializeValue(value.v2)})`;
    }

    if (value.isLineCurve) {
        return `new THREE.LineCurve(${serializeValue(value.v1)}, ${serializeValue(value.v2)})`;
    }

    if (value.isQuadraticBezierCurve3) {
        return `new THREE.QuadraticBezierCurve3(${serializeValue(value.v0)}, ${serializeValue(value.v1)}, ${serializeValue(value.v2)})`;
    }

    if (value.isQuadraticBezierCurve) {
        return `new THREE.QuadraticBezierCurve(${serializeValue(value.v0)}, ${serializeValue(value.v1)}, ${serializeValue(value.v2)})`;
    }

    if (value.isCubicBezierCurve3) {
        return `new THREE.CubicBezierCurve3(${serializeValue(value.v0)}, ${serializeValue(value.v1)}, ${serializeValue(value.v2)}, ${serializeValue(value.v3)})`;
    }

    if (value.isCubicBezierCurve) {
        return `new THREE.CubicBezierCurve(${serializeValue(value.v0)}, ${serializeValue(value.v1)}, ${serializeValue(value.v2)}, ${serializeValue(value.v3)})`;
    }

    if (value.isCatmullRomCurve3) {
        return `new THREE.CatmullRomCurve3(${serializeValue(value.points)}, ${value.closed}, ${JSON.stringify(value.curveType)}, ${value.tension})`;
    }

    if (value.isSplineCurve) {
        return `new THREE.SplineCurve(${serializeValue(value.points)})`;
    }

    if (value.isEllipseCurve) {
        return `new THREE.EllipseCurve(${value.aX}, ${value.aY}, ${value.xRadius}, ${value.yRadius}, ${value.aStartAngle}, ${value.aEndAngle}, ${value.aClockwise}, ${value.aRotation})`;
    }

    // Generic objects
    return `{${Object.entries(value)
        .filter(([, val]) => val !== undefined && typeof val !== 'function')
        .map(([key, val]) =>
            `${JSON.stringify(key)}: ${serializeValue(val)}`
        ).join(', ')}}`;
}




const geometrySerializers = {
    BoxGeometry: p => [
        p.width, p.height, p.depth,
        p.widthSegments, p.heightSegments, p.depthSegments
    ],

    CapsuleGeometry: p => [
        p.radius, p.length, p.capSegments, p.radialSegments
    ],

    CircleGeometry: p => [
        p.radius, p.segments, p.thetaStart, p.thetaLength
    ],

    ConeGeometry: p => [
        p.radius, p.height, p.radialSegments,
        p.heightSegments, p.openEnded, p.thetaStart, p.thetaLength
    ],

    CylinderGeometry: p => [
        p.radiusTop, p.radiusBottom, p.height,
        p.radialSegments, p.heightSegments,
        p.openEnded, p.thetaStart, p.thetaLength
    ],

    DodecahedronGeometry: p => [p.radius, p.detail],
    IcosahedronGeometry: p => [p.radius, p.detail],
    OctahedronGeometry: p => [p.radius, p.detail],
    TetrahedronGeometry: p => [p.radius, p.detail],

    PlaneGeometry: p => [
        p.width, p.height, p.widthSegments, p.heightSegments
    ],

    RingGeometry: p => [
        p.innerRadius, p.outerRadius,
        p.thetaSegments, p.phiSegments,
        p.thetaStart, p.thetaLength
    ],

    SphereGeometry: p => [
        p.radius, p.widthSegments, p.heightSegments,
        p.phiStart, p.phiLength, p.thetaStart, p.thetaLength
    ],

    TorusGeometry: p => [
        p.radius, p.tube, p.radialSegments,
        p.tubularSegments, p.arc
    ],

    TorusKnotGeometry: p => [
        p.radius, p.tube, p.tubularSegments,
        p.radialSegments, p.p, p.q
    ],

    LatheGeometry: p => [
        p.points, p.segments, p.phiStart, p.phiLength
    ],

    PolyhedronGeometry: p => [
        p.vertices, p.indices, p.radius, p.detail
    ],

    ShapeGeometry: p => [
        p.shapes, p.curveSegments
    ],

    ExtrudeGeometry: p => [
        p.shapes, p.options
    ],

    TubeGeometry: p => [
        p.path, p.tubularSegments, p.radius,
        p.radialSegments, p.closed
    ]
};

    let mat2 = new THREE.ShaderMaterial({
      uniforms: {uTime: {value: 0.0}},
      side:THREE.DoubleSide,
  transparent:true, 
    depthTest: true,

  depthWrite: true,
  blending:THREE.NormalBlending,  
  vertexShader: ` 
    uniform float uTime;
    void main() {
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      gl_PointSize = 1.0;
    }
  `,fragmentShader:`
  #ifdef GL_ES
precision mediump float;
#endif
  uniform float uTime;

    void main() {
      vec3 st = gl_FragCoord.xyz;
      gl_FragColor = vec4(0.3,sin(st.y / 2.0),1.0,sin(st.y * uTime)); 
    }
  `})
  let smat = mat2.clone()
  smat.vertexShader = `varying vec2 vUv;

void main() {
    vUv = uv;

    gl_Position = projectionMatrix
        * modelViewMatrix
        * vec4(position, 1.0);
}`
  smat.fragmentShader = `uniform float uTime;

varying vec2 vUv;

#define PI 3.14159265359

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    f = f * f * (3.0 - 2.0 * f);

    return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
        f.y
    );
}

float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;

    for (int i = 0; i < 6; i++) {
        v += noise(p) * a;
        p *= 2.0;
        a *= 0.5;
    }

    return v;
}

void main() {
    vec2 uv = vUv - 0.5;
    uv *= 3.0;

    float t = uTime * 0.2;

    float n = fbm(uv * 2.0 + t);
    float n2 = fbm(uv * 3.0 - t * 1.5 + n);

    vec2 p = uv;

    p += vec2(
        sin(p.y * 3.0 + t * 2.0),
        cos(p.x * 3.0 - t)
    ) * 0.3;

    float d = length(p);

    float wave = sin(
        d * 9.0 -
        n * 8.0 +
        n2 * 5.0 -
        t * 5.0
    );

    float pattern = smoothstep(-0.3, 0.8, wave);

    vec3 c1 = vec3(0.015, 0.008, 0.045);
    vec3 c2 = vec3(0.25, 0.035, 0.55);
    vec3 c3 = vec3(0.0, 0.65, 0.75);
    vec3 c4 = vec3(0.95, 0.12, 0.4);

    vec3 color = mix(c1, c2, n);
    color = mix(color, c3, pattern * n2);
    color = mix(color, c4, smoothstep(0.5, 1.0, n));

    float veins = pow(
        abs(sin(wave * 3.0 + n2 * 5.0)),
        12.0
    );

    color += veins * vec3(0.2, 0.65, 0.85);

    float glow = exp(-d * 1.2);

    color += glow * vec3(0.08, 0.025, 0.2);

    color *= 1.0 - smoothstep(1.0, 2.0, d);

    gl_FragColor = vec4(color, 1.0);
}`
  let vmat = mat2.clone()
  vmat.vertexShader = `varying vec2 vUv;

void main() {
    vUv = uv;

    gl_Position = projectionMatrix
        * modelViewMatrix
        * vec4(position, 1.0);
}`
  vmat.fragmentShader = `uniform float uTime;
varying vec2 vUv;

#define PI 3.14159265359

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float particles(vec2 uv, float scale) {
    vec2 gv = fract(uv * scale) - 0.5;
    vec2 id = floor(uv * scale);

    float rnd = hash(id);
    float size = 0.015 + rnd * 0.035;

    return smoothstep(size, 0.0, length(gv));
}

void main() {
    vec2 uv = vUv - 0.5;
    uv *= 2.0;

    float t = uTime * 0.25;

    float r = length(uv);
    float a = atan(uv.y, uv.x);

    float spiral = a + r * 8.0 - t * 3.0;

    vec2 p = vec2(
        cos(spiral),
        sin(spiral)
    ) * r;

    float distortion = sin(r * 18.0 - t * 5.0);

    p *= 1.0 + distortion * 0.08;

    float field = exp(-abs(sin(spiral * 3.0 + r * 5.0)) * 4.0);

    float core = exp(-r * 9.0);

    float dust = particles(
        uv + vec2(t * 0.2, -t * 0.1),
        100.0
    );

    float stars = particles(
        uv * 1.4 + p * 0.3,
        180.0
    );

    float energy = field * exp(-r * 1.5);

    vec3 color = vec3(0.005, 0.003, 0.02);

    color += energy * vec3(0.25, 0.05, 0.9);
    color += energy * energy * vec3(0.1, 0.5, 1.0);

    color += core * vec3(0.8, 0.3, 1.0);

    color += dust * vec3(0.3, 0.7, 1.0);
    color += stars * vec3(0.8, 0.5, 1.0);

    float rings = pow(
        max(0.0, sin(r * 35.0 - t * 8.0)),
        18.0
    );

    color += rings * exp(-r * 2.0) * vec3(0.3, 0.5, 1.0);

    color *= 1.0 - smoothstep(0.5, 1.4, r);

    gl_FragColor = vec4(color, 1.0);
}`
  let dmat = mat2.clone()
  dmat.vertexShader = `varying vec2 vUv;

void main() {
    vUv = uv;

    gl_Position = projectionMatrix
        * modelViewMatrix
        * vec4(position, 1.0);
}`
  dmat.fragmentShader = `uniform float uTime;
varying vec2 vUv;

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    f = f * f * (3.0 - 2.0 * f);

    return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
        f.y
    );
}

float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;

    for (int i = 0; i < 6; i++) {
        v += noise(p) * a;
        p = p * 2.0 + 17.1;
        a *= 0.5;
    }

    return v;
}

float particleField(vec2 uv, float scale) {
    vec2 p = uv * scale;
    vec2 id = floor(p);
    vec2 f = fract(p) - 0.5;

    float rnd = hash(id);
    float d = length(f);

    float radius = 0.025 + rnd * 0.035;

    return smoothstep(radius, 0.0, d) * step(0.94, rnd);
}

void main() {
    vec2 uv = (vUv - 0.5) * 2.0;

    float t = uTime * 0.3;

    vec2 p = uv;

    float n1 = fbm(p * 3.0 + t);
    float n2 = fbm(p * 5.0 - t * 1.4);

    p += vec2(
        sin(p.y * 4.0 + t * 2.0),
        cos(p.x * 4.0 - t * 1.5)
    ) * 0.2;

    p += (n1 - 0.5) * 0.6;

    float turbulence = fbm(p * 6.0 + n2 * 3.0);

    float filaments = pow(
        abs(sin(turbulence * 35.0 + n1 * 12.0)),
        8.0
    );

    float energy = exp(-abs(n1 - 0.5) * 5.0);

    float particles1 = particleField(
        uv + vec2(t * 0.15, t * 0.08),
        90.0
    );

    float particles2 = particleField(
        uv - vec2(t * 0.1, t * 0.2),
        150.0
    );

    vec3 color = vec3(0.005, 0.003, 0.02);

    color += energy * vec3(0.35, 0.02, 0.65);
    color += filaments * vec3(0.05, 0.5, 0.9);
    color += turbulence * vec3(0.4, 0.05, 0.5);

    color += particles1 * vec3(0.2, 0.8, 1.0);
    color += particles2 * vec3(1.0, 0.3, 0.7);

    color += pow(energy, 3.0) * vec3(0.2, 0.3, 0.8);

    float vignette = 1.0 - smoothstep(0.5, 1.4, length(uv));

    color *= vignette;

    gl_FragColor = vec4(color, 1.0);
}`
  let omat = mat2.clone()
  omat.vertexShader = `varying vec2 vUv;

void main() {
    vUv = uv;

    gl_Position = projectionMatrix
        * modelViewMatrix
        * vec4(position, 1.0);
}`
  omat.fragmentShader = `uniform float uTime;
varying vec2 vUv;

#define PI 3.14159265359

float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);

    f = f * f * (3.0 - 2.0 * f);

    return mix(
        mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
        mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
        f.y
    );
}

float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;

    for (int i = 0; i < 5; i++) {
        v += noise(p) * a;
        p *= 2.0;
        a *= 0.5;
    }

    return v;
}

float particleLayer(vec2 uv, float scale, float threshold) {
    vec2 p = uv * scale;
    vec2 id = floor(p);
    vec2 gv = fract(p) - 0.5;

    float rnd = hash(id);

    gv += (vec2(
        hash(id + 13.1),
        hash(id + 71.7)
    ) - 0.5) * 0.7;

    float d = length(gv);

    float radius = 0.008 + rnd * 0.025;

    float particle = smoothstep(radius, 0.0, d);

    return particle * step(threshold, rnd);
}

void main() {
    vec2 uv = (vUv - 0.5) * 2.0;

    float t = uTime * 0.12;

    float r = length(uv);
    float a = atan(uv.y, uv.x);

    // Organic flowing distortion
    vec2 p = uv;

    float n1 = fbm(p * 2.5 + t);
    float n2 = fbm(p * 4.0 - t * 0.7);

    p += vec2(
        sin(p.y * 3.0 + t),
        cos(p.x * 3.0 - t)
    ) * 0.16;

    p += (n1 - 0.5) * 0.35;

    // Flowing particle streams
    float flow = sin(
        a * 5.0 +
        r * 12.0 -
        t * 5.0 +
        n1 * 8.0
    );

    float streams = exp(-abs(flow) * 9.0);

    // Multiple particle scales
    float dust = particleLayer(
        uv + vec2(t * 0.15, -t * 0.08),
        90.0,
        0.65
    );

    float stars = particleLayer(
        uv + p * 0.25,
        155.0,
        0.88
    );

    float fineDust = particleLayer(
        uv - vec2(t * 0.08, t * 0.12),
        220.0,
        0.94
    );

    // Silver luminous filaments
    float filaments = pow(
        abs(sin(n2 * 28.0 + n1 * 14.0)),
        16.0
    );

    filaments *= exp(-r * 1.2);

    // Elegant monochromatic palette
    vec3 color = vec3(0.003, 0.003, 0.004);

    color += streams * vec3(0.18, 0.18, 0.19);
    color += filaments * vec3(0.35, 0.35, 0.37);

    color += dust * vec3(0.35, 0.35, 0.38);
    color += stars * vec3(0.85, 0.85, 0.9);
    color += fineDust * vec3(0.55, 0.55, 0.58);

    // Soft central illumination
    float glow = exp(-r * 2.5);

    color += glow * 0.035;

    // Subtle vignette
    color *= 1.0 - smoothstep(0.5, 1.5, r);

    gl_FragColor = vec4(color, 1.0);
}`

  let geo = new THREE.PlaneGeometry(20,20,10,10)
  let textgeo = new TextGeometry( 'Hello world!', {
      font: font,
      size: 2,
      depth: 5,
      curveSegments: 12
    } )
  textgeo.parameters.options.text = "Hello world!";
  const customPresets = {
    sprite: {
     mesh: new THREE.Sprite( spmaterial.clone() ),
    },
    statue: {
      mesh: statue 
    },
    plane: {
      mesh: new THREE.Mesh(geo,mat2)
    },
    plane2:{
      mesh:
      new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        smat
      )
  },
    plane3:{
      mesh:
      new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        vmat
      )
  },
    plane4:{
      mesh:
      new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        dmat
      )
  },
    plane5:{
      mesh:
      new THREE.Mesh(
        new THREE.PlaneGeometry(2, 2),
        omat
      )
  },
    gold:{
      mesh:
      new THREE.Mesh(
        new THREE.SphereGeometry(50),
        new THREE.MeshStandardMaterial({color:0xffc356,metalness:1,roughness:0.25})
      )
  },
    plastic:{
      mesh:
      new THREE.Mesh(
        new THREE.SphereGeometry(50),
        new THREE.MeshPhysicalMaterial({color:0xd62828,roughness:0.4,clearcoat:0.5})
      )
  },
    glass:{
      mesh:
      new THREE.Mesh(
        new THREE.SphereGeometry(50),
        new THREE.MeshPhysicalMaterial({roughness:0.05,ior:1.5,thickness:0.5,transmission:1})
      )
  },text:{
    mesh:
    new THREE.Mesh(textgeo
      , new THREE.MeshNormalMaterial())
  }
  }

  function hideAllExtraOptions(){
    sceneSetting.background?.color && (sceneSetting.background.color.style.display = 'none')
    sceneSetting.background?.textureHtmlElement && (sceneSetting.background.textureHtmlElement.style.display = 'none')
    sceneSetting.background?.equirectHtmlElement && (sceneSetting.background.equirectHtmlElement.style.display = 'none')
  }
  let sceneSetting = {
    'background':{
      properties:{
        default: ()=>{
          hideAllExtraOptions()
          MainRealscene.background = SCENE_DEFAULT_BACKGROUND_COLOR
        },
        color: ()=>{
          hideAllExtraOptions()
          MainRealscene.background = new THREE.Color(sceneSetting.background.color.value)
          sceneSetting.background.color.style.display = 'block'
        },
        texture: ()=>{
          hideAllExtraOptions()
          MainRealscene.background = sceneSetting.background.texture ?? SCENE_DEFAULT_BACKGROUND_COLOR
          sceneSetting.background.textureHtmlElement.style.display = 'block'

        },
        equirect:()=>{
          hideAllExtraOptions()
          MainRealscene.background = sceneSetting.background.equirect ?? SCENE_DEFAULT_BACKGROUND_COLOR
          sceneSetting.background.equirectHtmlElement.style.display = 'block'

        }
      },
      initialize:(container)=>{
        // color
        let color = createColorInput('#000000')
        
        color.style.display ='none'
        color.addEventListener('input',(e)=>{
          MainRealscene.background = new THREE.Color(e.target.value)
        })
        sceneSetting.background.color = color
        container.appendChild(color)
        
        // texture 
        let square = document.createElement('div')
        square.style.display ='none'
        square.style.width = '30px'
        square.style.height = '20px'
        square.style.cursor = 'pointer'
        square.style.backgroundColor = 'white'
        square.addEventListener('click',(event)=>{
          Photo.click()
          functionAfterPhotoUpload = (url)=>{
            const loader = new THREE.TextureLoader();
            sceneSetting.background.texture = null
            MainRealscene.background = null;
            loader.load(url, (texture) => {
              sceneSetting.background.texture = texture
              MainRealscene.background = texture;
              URL.revokeObjectURL(url);
            });
          }

        })
        sceneSetting.background.textureHtmlElement = square
        container.appendChild(square)

        // equirect
        let square2 = document.createElement('div')
        square2.style.display ='none'
        square2.style.width = '30px'
        square2.style.height = '20px'
        square2.style.cursor = 'pointer'
        square2.style.backgroundColor = 'white'
        square2.addEventListener('click',(event)=>{
          Photo.click()
          functionAfterPhotoUpload = (url)=>{
            const loader = new THREE.TextureLoader();
            loader.load(url, (texture) => {
              texture.mapping = THREE.EquirectangularReflectionMapping;
              sceneSetting.background.equirect = texture
              MainRealscene.background = texture;
              URL.revokeObjectURL(url);
            });
          }

        })
        sceneSetting.background.equirectHtmlElement = square2
        container.appendChild(square2)
      }
    },
    'environment':{
      properties:{
        default: ()=>{
          sceneSetting.environment.equirectHtmlElement.style.display = 'none'
          MainRealscene.environment = null
        },
        equirect:()=>{
          MainRealscene.environment = sceneSetting.environment.equirect ?? null
          sceneSetting.environment.equirectHtmlElement.style.display = 'block'

        }
      },
      initialize:(container)=>{
        // equirect
        let square = document.createElement('div')
        square.style.display ='none'
        square.style.width = '30px'
        square.style.height = '20px'
        square.style.cursor = 'pointer'
        square.style.backgroundColor = 'white'
        square.addEventListener('click',(event)=>{
          Photo.click()
          functionAfterPhotoUpload = (url)=>{
            const loader = new THREE.TextureLoader();
            loader.load(url, (texture) => {
              texture.mapping = THREE.EquirectangularReflectionMapping;
              sceneSetting.environment.equirect = null
              MainRealscene.environment = null;
              sceneSetting.environment.equirect = texture
              MainRealscene.environment = texture;
              URL.revokeObjectURL(url);
            });
          }

        })
        sceneSetting.environment.equirectHtmlElement = square
        container.appendChild(square)
        }
    },
    'fog':{
      properties:{
      none: ()=>{
        sceneSetting.fog.color.style.display = 'none'
        MainRealscene.fog = null

      },
      linear: ()=>{
        sceneSetting.fog.color.style.display = 'block'
        sceneSetting.fog.fogProp.style.display = 'inline-block'
        sceneSetting.fog.fogExpo.style.display = 'none'
        MainRealscene.fog = fog

      },
      exponential:()=>{
        sceneSetting.fog.color.style.display = 'block'
        sceneSetting.fog.fogProp.style.display = 'none'
        sceneSetting.fog.fogExpo.style.display = 'inline-block'
        MainRealscene.fog = fogExpo
      }
    },
    initialize:(container)=>{
        let row = createRow('fog')
        row.style.marginLeft = '160px'        
        let color = createColorInput('#' + fog.color.getHexString())
        color.style.padding = 0
        color.style.width = '32px'
        color.style.height = '22px'
        color.style.outline = '2px white'
        color.style.backgroundColor = 'transparent'
        let fogPropDiv = document.createElement('div')
        let fogNear = createNumberInput(fog.near)
        let fogFar = createNumberInput(fog.far)
        let fogExpoDensity = createNumberInput(fogExpo.density)
        fogNear.style.width = '40px'
        fogFar.style.width = '40px'
        fogExpoDensity.style.width = '40px'
        fogPropDiv.style.display = 'none'
        fogExpoDensity.style.display = 'none'

        function fogNearHandleMovement(event){
          let Xmulti = event.clientX - initialMouseXPosition 
          let Ymulti = initialMouseYPosition - event.clientY
          setInitialMouseXPosition(event.clientX); 
          setInitialMouseYPosition(event.cli);entY
          numberInputValueControl(event,fogNear,0.020, 0.000, 999999999,'',Xmulti,Ymulti)
          MainRealscene.fog.near = +fogNear.value
        }
        function fogFarHandleMovement(event){
          let Xmulti = event.clientX - initialMouseXPosition 
          let Ymulti = initialMouseYPosition - event.clientY
          setInitialMouseXPosition(event.clientX); 
          setInitialMouseYPosition(event.cli);entY
          numberInputValueControl(event,fogFar,0.020, 0.000, 999999999,'',Xmulti,Ymulti)
            MainRealscene.fog.far = +fogFar.value

        }
        function fogDensityHandleMovement(event){
          let Xmulti = event.clientX - initialMouseXPosition 
          let Ymulti = initialMouseYPosition - event.clientY
          setInitialMouseXPosition(event.clientX); 
          setInitialMouseYPosition(event.cli);entY
          numberInputValueControl(event,fogExpoDensity,0.00020, 0.0000, 0.100,'',Xmulti,Ymulti)
            MainRealscene.fog.density = +fogExpoDensity.value
            
        }

        fogNear.addEventListener("mousedown",(e)=>{
          setInitialMouseXPosition(e.clientX
   );       setInitialMouseYPosition(e.clientY);
          
          window.addEventListener("mousemove",fogNearHandleMovement)
          window.addEventListener('mouseup',(e)=>{
            window.removeEventListener('mousemove',fogNearHandleMovement)
        })
        })
        fogNear.addEventListener('input',(e)=>{          
          MainRealscene.fog.near = +(e.target.value)
        })

        fogFar.addEventListener("mousedown",(e)=>{
          setInitialMouseXPosition(e.clientX
   );       setInitialMouseYPosition(e.clientY);
          
          window.addEventListener("mousemove",fogFarHandleMovement)
          window.addEventListener('mouseup',(e)=>{
            window.removeEventListener('mousemove',fogFarHandleMovement)
        })
        })
        fogFar.addEventListener('input',(e)=>{
          MainRealscene.fog.far = +(e.target.value)
        })

        fogExpoDensity.addEventListener("mousedown",(e)=>{
          setInitialMouseXPosition(e.clientX
   );       setInitialMouseYPosition(e.clientY);
          
          window.addEventListener("mousemove",fogDensityHandleMovement)
          window.addEventListener('mouseup',(e)=>{
            window.removeEventListener('mousemove',fogDensityHandleMovement)
        })
        })
        fogExpoDensity.addEventListener('input',(e)=>{
            MainRealscene.fog.density = +(e.target.value)
        })



        row.style.display ='none'
        color.addEventListener('input',(e)=>{
          MainRealscene.fog.color = new THREE.Color(e.target.value)
        })
        sceneSetting.fog.color = row
        sceneSetting.fog.fogProp = fogPropDiv
        sceneSetting.fog.fogExpo = fogExpoDensity
        fogPropDiv.append(fogNear,fogFar)
        row.append(color,fogPropDiv,fogExpoDensity)
        
        sceneSettings.appendChild(row)
        
    }
    }
  }
  settings.showHelpers && showHelpers.classList.add('beforeChecked');

  // html & Css & Animations

  function toggleFirstAnimation(d){
      d.getElementById('fda').classList.toggle('scl')
      d.getElementById('lda').classList.toggle('scln')
  }

  function handleActivation(htmlLayer){
    if(MultipleSelectedLayers.length == 1)removeAllActiveClass()
    addActiveClass(htmlLayer)
  }


  function appendOptionObjects(objects,mode){
    objectContainer.innerHTML = ``
    for(let i =0;i < objects.length;i++){
      let protoContainer = document.createElement('div');
      let proto = document.createElement('div');
      let label = document.createElement('div');
      let intersectedObject; 
      label.className = "ll";
      label.innerText = objects[i];
      proto.className = `prototype`;
      proto.dataset.TE = objects[i];
      protoContainer.dataset.TE = objects[i];
      protoContainer.className = "prototypeContainer";
      settings.preview_3D && protoContainer.appendChild(proto);
      protoContainer.appendChild(label);
      objectContainer.appendChild(protoContainer);
      let color;
      protoContainer.addEventListener('pointerdown',(e)=>{
        document.body.style.cursor = "grabbing";
        protoContainer.style.cursor = 'grabbing'
        cursor.removeState("-fade-out");
        if(mode == "material"){
          hideTransformAndSelectionBox()
          window.addEventListener('mousemove',checkintersect);
      }
        function checkintersect(e){
          let x = (e.clientX / (window.innerWidth / 2) - 1 )
          let y = -(e.clientY / (window.innerHeight / 2) - 1 )
          if(isInsideCanvas(e.clientX)){
            panelEle.classList.remove('optrans')
            rayCast.setFromCamera(new THREE.Vector2(x,y),mainCamera)
            let filters = [];

            mainScene.traverseVisible((child)=>{
              if((child?.type == 'Mesh') && child?.material?.visible && (!child?.isLightHelper && !child.isTransformControlsRoot && !child?.type.includes("Grid") && !child?.type.includes("Axes"))){
                filters.push(child)
              }
            })
            let intersectObjs = rayCast.intersectObjects(filters,false)

            if(intersectObjs.length > 0 && intersectedObject != intersectObjs[0]?.object){
              if(intersectedObject){              
                intersectedObject.material.color.set(color)
                intersectedObject = null  
              }
              document.body.style.cursor = "cell";
              let intersectObj = intersectObjs[0].object
              
              const hex = intersectObj.material?.color?.getHex() || 0;
              if (hex != 0xb30907){
                color = hex
              }
              if(intersectObj.material?.color){
                intersectObj.material.color.set(0xb30907) 
              }
              intersectedObject = intersectObj  
            }else if(intersectObjs.length < 1){
              if(intersectedObject){            
                if(intersectedObject.material?.color){
                  intersectedObject.material.color.set(color)
                }  
                intersectedObject = null  
              }
             document.body.style.cursor !== "grabbing" && (document.body.style.cursor = "grabbing")

            }
          }else{ 
            panelEle.classList.add('optrans')
            if(intersectedObject){              
              intersectedObject.material.color.set(color)
              intersectedObject = null  
            }
          }
        }
        window.addEventListener('pointerup',(e)=>{
          document.body.style.cursor = "";
          protoContainer.style.cursor = ''

          if(mode == "material"){
            panelEle.classList.add('optrans')
            window.removeEventListener('mousemove',checkintersect)
          }
          cursor.addState("-fade-out");
          if(document.getElementById('optionMenu').getBoundingClientRect().x > e.clientX){
          let obj;
          if(mode == "light"){
            const light = new THREE[objects[i]](...lights[objects[i]].mainArgs);
            obj=light;
            chosenLayer = obj

            let geometry = new THREE.SphereGeometry(2,4,2)
            let material = new THREE.MeshBasicMaterial({color: 'white',visible:false})
            let picker = new THREE.Mesh(geometry,material)
            let target = new THREE.Object3D()
            if(lights[objects[i]]?.hasTarget){
              target.userData.isTarget = true
              target.position.set(0,0,0)
              target.name = light.type + "Target"
              light.target = target
              mainScene.add(target);
            }
            if(Object.keys(THREE).includes(objects[i] + "Helper")){
              const lighthelper = new THREE[objects[i] + "Helper"](light,...lights[objects[i]]?.mainHarg);
              lighthelper.userData.isLightHelper = true;
              lighthelper.visible = settings.showHelpers;
              mainScene.add(lighthelper);
              lighthelper.add(picker)
              light.userData.object = lighthelper.uuid
              target.userData.object = lighthelper.uuid
              lighthelper.update()
            }

            picker.name = 'picker';
            picker.userData.object = obj.uuid
            updateInfo()
          }
          if(mode == "geometry"){
            let geo = new THREE[objects[i]]()          
            let material = (new THREE[settings.defaultGeomtriesMaterial](...materials[settings.defaultGeomtriesMaterial].args)).clone()
            material.wireframe = settings.wireframe
            obj = new THREE.Mesh(geo,material);
            obj.name = objects[i].slice(0,objects[i].indexOf('Geometry'))
            chosenLayer = obj
            updateInfo()
          }
          if(mode == "material"){
            if(intersectedObject){
              let material = new THREE[objects[i]](...materials[objects[i]].args)
              intersectedObject.material = material
              chosenLayer = intersectedObject
              handleTranformControlsAndBoxHelper(chosenLayer)
              settings.openPanelOnChange && mainInit() 
            }
            return
          }  
          if(mode == 'specialEffects'){
            mainComposer = new EffectComposer(mainRenderer)
            let renderPass = new RenderPass(mainScene,mainCamera)
            mainComposer.addPass( renderPass )
            
            let specialEffect = effects[objects[i]].create(mainRenderer,mainScene,mainCamera)
            effectsNames.push(objects[i])
            specialEffect.name = objects[i]
            sceneEffects.push(specialEffect)
            mainComposer.addPass( specialEffect )
            let outputPass = new OutputPass()
            mainComposer.addPass( outputPass )
            saveSceneState()
            return
          }
          if(mode == 'customPreset'){
            obj = customPresets[objects[i]].mesh.clone()
            chosenLayer = obj
            if(objects[i] == 'sprite'){
              obj.position.set(0, -1, 0);
              obj.scale.set(100, 100, 1)
            }
            if(objects[i] == 'statue'){
              obj.scale.set(0.1, 0.1, 0.1)
            }

          }
          MultipleSelectedLayers = [chosenLayer]
          MultipleSelectedLayersUuids = [chosenLayer.uuid]
            mainScene.add(obj)
            settings.openPanelOnChange && mainInit()
          }
          
        },{once:true})
      })
    }
  }
  let resolutionScale = 1

  function optionDemo(mode){
    const prototypes = document.querySelectorAll(`.prototype`);
    const previews = [];

    renderer.setSize(window.innerWidth,window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.autoClear = false;
    renderer.setScissorTest(true);

    objectContainer.appendChild(renderer.domElement);

    renderer.domElement.style.position = "fixed";
    renderer.domElement.style.top = "0";
    renderer.domElement.style.left = "0";
    renderer.domElement.style.width = "100vw";
    renderer.domElement.style.height = "100vh";
    renderer.domElement.style.pointerEvents = "none";
    renderer.domElement.style.zIndex = "0";
    
    for (let i = 0; i < prototypes.length; i++) {
      let mesh;
        const scene = new THREE.Scene();
        const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 1000);
        let effectComposer;
        if(mode == "light"){
          camera.position.set(0, .3,200);
          let lightObj= lights[prototypes[i].dataset.TE]
          let pos = lightObj.pos
          const light = new THREE[prototypes[i].dataset.TE](...lightObj.args);
          light.position.set(...pos);

          if(Object.keys(THREE).includes(prototypes[i].dataset.TE + "Helper")){
            const lighthelper = new THREE[prototypes[i].dataset.TE + "Helper"](light,...lightObj?.hparg);
            light.add(lighthelper);
          }

          scene.add(light);
          mesh = statue.clone()
        }
        if(mode == "geometry"){
          camera.position.set(0, .3,5);
          camera.lookAt(new THREE.Vector3(0,0,0))
          let geo = new THREE[prototypes[i].dataset.TE]()
          let material = new THREE.MeshBasicMaterial({color: "white",wireframe:true})
          mesh = new THREE.Mesh(geo,material);
        }
        if(mode == "material"){
          camera.position.set(0, .3,200);
          let material = new THREE[prototypes[i].dataset.TE](...materials[prototypes[i].dataset.TE].args)
          let AmbientLight = new THREE.DirectionalLight(0x404040,10)
          scene.add(AmbientLight)
          mesh = statue.clone()
          mesh.traverse((child) => {
          if (child.isMesh) {
            child.material = material
          }
          if(material?.isPointsMaterial){
            const pointsGeometry = new THREE.BufferGeometry().setFromPoints([
              new THREE.Vector3(-40, 1, 0),
              new THREE.Vector3(0, 4, 0),
              new THREE.Vector3(40, 1, 0),
            ]);
            mesh = new THREE.Points(
              pointsGeometry,
              material
            );
          }
          if(material?.isLineDashedMaterial || material?.isLineBasicMaterial ){
            camera.position.set(0, 6,0);
            camera.lookAt(new THREE.Vector3(0,0,0))
            const lineGeometry = new THREE.BufferGeometry().setFromPoints([
              new THREE.Vector3(-3, 0, 0),
              new THREE.Vector3(3, 0, 0),
            ]);
            mesh = new THREE.Line(
              lineGeometry,
              material
            );
            mesh.computeLineDistances();
          }
          if(material?.isSpriteMaterial){
            const pivot = new THREE.Object3D();
            let sprite = new THREE.Sprite(
              material
            );
            sprite.position.set(100, -1, 0);
            sprite.scale.set(100, 100, 1)
            pivot.add(sprite);
            mesh = pivot
          }
      });
        }   
        if(mode == "specialEffects"){
          camera.position.set(0, .3,200);
          const keyLight = new THREE.DirectionalLight(0xDFF6FF, 3);
          keyLight.position.set(3, 4, 5);
          const rimLight = new THREE.PointLight(0xffffff, 5);
          rimLight.position.set(-3, 2, -3);
          scene.add(keyLight);
          scene.add(rimLight);
          mesh = statue.clone()
          effectComposer = new EffectComposer(renderer)
          let renderPass = new RenderPass(scene,camera)
          effectComposer.addPass( renderPass )
          let specialEffect = effects[prototypes[i].dataset.TE].create(renderer,scene,camera)
          effectComposer.addPass( specialEffect )
          let outputPass = new OutputPass()
          effectComposer.addPass( outputPass )
        }   
        if(mode == "customPreset"){
        camera.position.set(100, .3,180);
          mesh = customPresets[prototypes[i].dataset.TE].mesh.clone()
          mesh.position.set(100, -1, 0);
          if(prototypes[i].dataset.TE === "statue"){
            let dirc = new THREE.DirectionalLight()
            scene.add(dirc)
          }else if(prototypes[i].dataset.TE === "gold"||prototypes[i].dataset.TE === "plastic" ||prototypes[i].dataset.TE === "glass"  ){
            let dirc = new THREE.DirectionalLight()
            dirc.position.set(10, 0, 10);
            scene.add(dirc)   
          }
          else{
            mesh.scale.set(100, 100, 1)
          }
          // scene.add(light)
        }

        scene.add(mesh);
        scene.background = new THREE.Color('black')
        previews.push({
            element: prototypes[i],
            scene,
            camera,
            mesh,
            effectComposer
        });
    }
    function animate(time) {
        requestAnimationFrame(animate);
        renderer.clear();
        let delta = ((time - lastFrameTime))
        let fps = 0
        if(settings.preview_3D){
          if(delta > 0){
            fps = 1000 / delta

            if(fps < 30){
              resolutionScale = Math.max(0.4, resolutionScale - fps < 16 ? 0.2 : 0.1)
            }
            if(fps > 55){
              resolutionScale = Math.min(1, resolutionScale + 0.05)
            }
            renderer.setPixelRatio(window.devicePixelRatio * resolutionScale)
          }
          for (const preview of previews) {
            const rect = preview.element.getBoundingClientRect();
                  
            if (
              rect.bottom <= 0 ||
              rect.top >= window.innerHeight ||
              rect.right <= 0 ||
              rect.left >= window.innerWidth
            ) {
              continue;
            }
      
            const left = rect.left;
            const bottom = window.innerHeight - rect.bottom;
            const width = rect.width;
            const height = rect.height;

            renderer.setViewport(left, bottom, width, height);
            renderer.setScissor(left, bottom, width, height);
            
            preview.camera.aspect = width / height;
            preview.camera.updateProjectionMatrix();
            preview.mesh.rotation.y += 0.01;
            if(preview?.effectComposer){
              preview.effectComposer.setPixelRatio(resolutionScale * window.devicePixelRatio)
              preview.effectComposer.render()
            }else{
              renderer.render(preview.scene, preview.camera);
            }
        
          }
        }
        lastFrameTime=time

      }

    animate();

    window.addEventListener("resize", () => {
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
  }
  createSceneSettings()
  // Init 

  function mainInit(v){
    if(chosenLayer){
      if(!mainOption.classList.contains('opop') && settings.openPanelOnChange)  
  {
        mainOption.click()
      }    
      if(v== 'main' && !mainOption.classList.contains('opop')){
        document.body.querySelectorAll('.opop').forEach((c)=>{c.classList.remove('opop')})
        toggleFirstAnimation(mainOption.firstElementChild)
        objectContainer.classList.remove('grid-layout')
        mainOption.classList.add('opop')
      }
      SelectLayerVisual()
      let meshComponentContainer = document.createElement('div')
      meshComponentContainer.id = 'meshComponentContainer'    

      let panelContainer = document.createElement('div')
      panelContainer.id = "panelContainer"

      let label = document.createElement('div')
      label.className ='vertwr'
      label.innerHTML ='Object'
      meshComponentContainer.appendChild(label)
      label.addEventListener("click",selectLabel)
      
      createObjectPanel(chosenLayer,panelContainer,selectionBox,TC,mainCamera,MainRealscene,orthoCamera,layerControl,chosenLayer)
      if(chosenLayer?.geometry) {
        let label = document.createElement('div')
        label.classList.add('vertwr')
        label.innerHTML ='Geometry'
        label.addEventListener("click",selectLabel)
        createGeometryPanel(chosenLayer,panelContainer,mainScene)
        meshComponentContainer.appendChild(label)
      }
      if(chosenLayer?.material) {
        let label = document.createElement('div')
        label.classList.add('vertwr')
        label.innerHTML ='Material'
        label.addEventListener("click",selectLabel)
        createMaterialPanel(chosenLayer,panelContainer)
        meshComponentContainer.appendChild(label)
      }
      if((rawObject?.effectsNames?.length ?? 0 > 0) || mainComposer){
        let label = document.createElement('div')
        label.classList.add('vertwr')
        label.innerHTML ='Effects'
        label.addEventListener("click",selectLabel)
        meshComponentContainer.appendChild(label)
        let effectsContainer = document.createElement('div')
        effectsContainer.id = 'effectsPanel'
        let effectStack = document.createElement('div')
        effectStack.id = 'effectStack'



        new Sortable(effectStack, {
          animation: 150,
          handle: '.handle',
          onEnd: () => {
              updateComposerOrder();
          }})
;
      function updateComposerOrder() {
    const order = [...effectStack.children]
        .map(el => el.children[1].dataset.effect);

    const renderPass = new RenderPass(mainScene, mainCamera);

    mainComposer.passes = [renderPass];

    for (const effect of order) {
        const effectPass = effects[effect].create(
            mainRenderer,
            mainScene,
            mainCamera
        );
        mainComposer.passes.push(effectPass);
    }
}
      function handleEffects(sceneEffect) {
        sceneEffect.forEach((effectName,i)=>{
            let effect = document.createElement('div')
            let effectSpan = document.createElement('span')
            effect.className = 'effect'
            effectSpan.innerHTML = effectName
            effectSpan.dataset.effect = effectName
            effect.innerHTML = `<i class="far fa-arrows-alt handle"></i>` + effectSpan.outerHTML + `<i class="far fa-trash-alt delete-effect"></i>`
            
            effectStack.append(effect) 
            effect.addEventListener('click',(e)=>{
              if(e.target.closest('.delete-effect')){
                e.stopPropagation()
                effect.remove()
                TC.detach()
                effectsNames.splice(i,1)
                sceneEffects.splice(i,1)
                mainComposer.passes.splice((i + 1),1)
                chosenEffect = null;
                chosenLayer = null;
                if(mainComposer.passes.length == 2){
                  mainComposer = null;
                }else{
                  updateComposerOrder()
                }
                saveSceneState()
                return
              }
              activeEffect(effect,effectName)

            })
          })

      }
      function activeEffect(effect,effectName) {
          panelContainer.querySelector('#effectPanel')?.remove()
          panelContainer.querySelectorAll('.effect.active').forEach((element)=>element.classList.remove('active'))
          chosenEffect = sceneEffects.find((effect)=>effect.name == effectName)
          effect.classList.add('active') 
          createEffectPanel(chosenEffect,effectsContainer)
      }
      effectsContainer.appendChild(effectStack)
      panelContainer.appendChild(effectsContainer)
      if((rawObject?.effectsNames?.length ?? 0 > 0)){
          handleEffects(rawObject.effectsNames)
        }else{
          handleEffects(effectsNames)
        }
      }
      objectContainer.innerHTML = ""
      objectContainer.appendChild(meshComponentContainer)
      objectContainer.appendChild(panelContainer)
      label.click()

    }else{
      if(mainOption.classList.contains('opop')){
        objectContainer.innerHTML = ""  
      }
      
    }
  }
  function geometryInit(){
    appendOptionObjects(Object.keys(geometries),"geometry")
    if(settings.preview_3D){
      optionDemo("geometry")  
    }
  }
  function materialInit(){
    appendOptionObjects(Object.keys(materials),"material")
    if(settings.preview_3D){
      optionDemo("material")
    }
  }
  function lightInit(){
    appendOptionObjects(Object.keys(lights),"light")
    if(settings.preview_3D){
      optionDemo("light")
    }
  }
  function specialEffectsInit(){
    appendOptionObjects(Object.keys(effects),"specialEffects")
    if(settings.preview_3D){
      optionDemo("specialEffects")  
    }
  }
  function customPresetsInit(){
    appendOptionObjects(Object.keys(customPresets),'customPreset')
    if(settings.preview_3D){
      optionDemo("customPreset")
    }

  }
  function settingInit(){
    let jsonDiv = document.createElement('div')

    jsonDiv.style.whiteSpace = 'pre';
    jsonDiv.style.textWrap = 'wrap';
    
    
    jsonDiv.append(`{\n`);
    Object.keys(settings).forEach((key)=>{
      let text = createCustomText(`   ${key}: `)
      let select = createBooleanSelect()
      select.style.display = 'inline';
      select.value = settings[key]

      if(key == 'defaultGeomtriesMaterial'){
        select = document.createElement('select')
        let firstOption = document.createElement('option')
        firstOption.style.fontSize = '13px'
        firstOption.innerHTML = `THREE.${settings.defaultGeomtriesMaterial}()`
        select.append(firstOption)
        Object.keys(materials).forEach((mat)=>{
          if(mat != settings.defaultGeomtriesMaterial){
            let object = document.createElement('option')
            object.innerHTML = `THREE.${mat}()`;
            select.append(object);
          }
        })
        select.addEventListener('change',(event)=>{
          settings.defaultGeomtriesMaterial = event.target.value.slice(event.target.value.indexOf('.') + 1,event.target.value.indexOf('('))
          saveSettingState()
        })
      }
      else if(key == 'showHelpers'){
        select.addEventListener('change',(event)=>{
          settings.showHelpers = event.target.value === "true"
          mainScene.traverse((object)=>{
            if(object?.userData.isLightHelper){
              object.visible = event.target.value === "true"
            }
          })
          saveSettingState()
        })
      }
      else if(key == 'showTransformControls'){
        select.addEventListener('change',(event)=>{
          settings.showTransformControls = event.target.value === "true"
          saveSettingState()
          
          if(event.target.value === "true"){
            showTransform();
          }
          else{    
            TC.enabled = false
            TC.getHelper().visible = false 
  }
        })
      }
      else if(key == 'wireframe'){
        select.addEventListener('change',(event)=>{
          settings.wireframe = event.target.value === "true"
          
          mainScene.traverse((object)=>{
            if (!object.material || object?.type.includes("Grid") || object?.type.includes("Axes") || object?.name == 'TransformControlsHelper') return;
              
              if (Array.isArray(object.material)) {
                  object.material.forEach((material) => {
                      material.wireframe = settings.wireframe;
                  });
              } else {
                  object.material.wireframe = settings.wireframe;
              }
          })

          saveSettingState()
        })
      }   
      else if(key == 'buildImportedModelsFromScratch'){
        select.addEventListener('change',(event)=>{
          settings.buildImportedModelsFromScratch = event.target.value === "true"
          saveSettingState()
        })
      }   
      else {
        select.addEventListener('change',(event)=>{
          settings[key] = event.target.value === "true"
          saveSettingState()
        })
      }
      jsonDiv.append(text);
      jsonDiv.append(select);
      jsonDiv.append(`\n`);
    })

    jsonDiv.append(`}`);
    jsonDiv.className = 'jsonDiv'
    objectContainer.append(jsonDiv)
  }
  function uploadInit(){
    upload.click()
    upload.addEventListener("change",uploadListener)
  }

  // Create Functions Section

  function createSceneSettings(){
    Object.keys(sceneSetting).forEach((key)=>{
      let row = createRow(key)
      let keyElement = createKeyElement(key,'tabs title')
      let containerDiv = document.createElement('div')
      containerDiv.style.width = '150px'
      containerDiv.style.display = 'flex'
      containerDiv.style.gap = '8px'

      let select = createSettingSelect()
      Object.keys(sceneSetting[key].properties).forEach((optionName)=>{
        let option = document.createElement('option')
        option.innerText = optionName
        option.value = optionName
        select.append(option)
      })

      select.addEventListener('change',(event)=>{
        sceneSetting[key].properties[event.target.value]()
      })
      containerDiv.appendChild(select)
      row.append(keyElement,containerDiv)
      sceneSettings.append(row)
      sceneSetting[key].initialize(containerDiv)
      
    })

  }




  

  function createBooleanSelect(){
    let select = document.createElement('select')
    let TrueBoolean = document.createElement('option')
    let FalseBoolean = document.createElement('option')
    TrueBoolean.innerText = 'true'
    FalseBoolean.innerText = 'false'
    TrueBoolean.value = 'true'
    FalseBoolean.value = 'false'
    select.append(TrueBoolean)
    select.append(FalseBoolean)
    return select
  }

  let feedbackTimer;
  // Helping functions
  function showMessage(message,duration){
    // handle showing the text 
     const bar = document.querySelector(".feedback-bar");
    bar.querySelector("span").textContent = message;
    bar.classList.add("show");
    clearTimeout(feedbackTimer);
    feedbackTimer = setTimeout(() => bar.classList.remove("show"), duration);
  }


  function saveSettingState(){
    window.localStorage.setItem('setting',JSON.stringify(settings))
    saveSceneState()
  }
  function SelectLayerVisual(){    
    MultipleSelectedLayersUuids.forEach((uuid)=>{      
      let htmlLayer = layerControl.querySelector(`[data-uuid="${uuid}"]`)
      htmlLayer && handleActivation(htmlLayer)
    })
  }
  function handleTranformControlsAndBoxHelper(obj){
      hideTransformAndSelectionBox()  
      if(obj?.isLight){
        attachTranformControls(obj)
      }else{
        attachTranformControls(obj)
        attachBoxHelper(obj)
      }
  }

  function attachTranformControls(obj){    
    TC.attach(obj)
    showTransform()
  }

  function attachBoxHelper(obj){
    selectionBox.setFromObject(obj);
    showBoxHelper()
  }

  function hideTransformAndSelectionBox(){
    TC.enabled = false
    TC.getHelper().visible = false 
    selectionBox.visible = false;
  }

  function showTransform(){
    TC.enabled = settings.showTransformControls;
    TC.getHelper().visible = settings.showTransformControls;
  }

  function showBoxHelper(){
    
    selectionBox.visible = true;
  }

  function selectLabel(e){
    if(!e.target.classList.contains('selected')){
      document.querySelectorAll('.selected').forEach((e)=>e.classList.remove('selected'))
      document.querySelectorAll('.panelOpen').forEach((e)=>e.classList.remove('panelOpen'))
      document.querySelector(`#${e.target.innerHTML.toLowerCase() + 'Panel'}`).classList.add('panelOpen')
      e.target.classList.add('selected')
    }

  }




  function addOrRemoveVertices() {
    if(vertexEditing){
      vertexEdit.classList.add('beforeChecked');

      [...mainScene.children].forEach((child)=>{
        if(child.isMesh){
          let checkForCustomPoints = child.children.find((child)=>child.userData.vertexVisual)
          
          if(child.geometry && !checkForCustomPoints ){          
            if(child.geometry.type !== 'BufferGeometry')child.geometry = child.geometry.toNonIndexed()
            let positions = child.geometry.attributes.position.array
            let unique = [];
            let index = [];
            let seen = new Map();
            for (let i = 0; i < positions.length; i += 3) {
                let x = positions[i];
                let y = positions[i + 1];
                let z = positions[i + 2];
                let vertexIndex = i / 3;
                let key = `${x},${y},${z}`;
                if (!seen.has(key)) {
                    seen.set(key, unique.length);
                    unique.push([x, y, z,]);
                    index.push([vertexIndex]);
                }else{
                  let uniqueIndex = seen.get(key);
                  index[uniqueIndex].push(vertexIndex);
                }
            }
            let mat = new THREE.MeshBasicMaterial({color: 'grey'})
            unique.forEach((cord,i)=>{              
              let buffer = new THREE.BufferGeometry()
              let vertices = new Float32Array([
                cord[0],cord[1],cord[2]
              ])
              buffer.setAttribute('position', new THREE.BufferAttribute(vertices, 3))
              const geometry = new THREE.SphereGeometry(0.020, 8, 8);
              let points = new THREE.Mesh( geometry,mat)
              points.position.set( cord[0],cord[1],cord[2])
              points.userData.skip = true              
              points.userData.index = index[i][0]
              points.userData.indexArray = index[i]
              points.userData.vertexVisual = true
              child.add(points)
            })                    
          }
            
        }
      })
    }else{
      vertexEdit.classList.remove('beforeChecked');
      let toRemove = []
      mainScene.traverse((child)=>{
        if(child.userData?.vertexVisual)toRemove.push(child);
      })
      toRemove.forEach((child)=>{
         child.removeFromParent()
      })
    }

  }
  function handleExport(child) {   

    if(child.type && Object.hasOwn(THREE,child.type) && !child.userData?.isLightHelper && !child?.isTransformControlsRoot){
        // if(child?.userData?.isFileImport && child.isGroup){
        //   handleImportedSceneExport(child)
        //   return null
        // }
        if(child?.userData?.isFileImport && !settings.buildImportedModelsFromScratch){
          handleImportedSceneExport(child)
          return null
        }
        if(child?.children.length >= 1){
          let name = generateName('group')
          codeSection += `let ${name} = new THREE.Group()\n`
          changeIfNotDefaultTransformValues(child)
          sceneAddSection += `scene.add(${name})\n`
          child.children.forEach((groupChild)=>handleExport(groupChild,name))
          return
      
        }

        console.log(child)  ;

        if(child?.isLight){
          handleLightExport(child)
        }
        if(child?.isMesh){
          handleMeshExport(child)
      }
  }

  function checkWhichMaterialValuesChanged(material) {
    let finalParamObject = '{\n';
    Object.entries(materialDefaultProperties[material.type]).forEach(element => {
      let propertyName = element[0]
      let propertyValues = element[1]
      let MatValue = material[propertyName];
      let valueText = null;
      
      if(MatValue?.isVector2 ||MatValue?.isVector3 || MatValue?.isEuler){
        if(MatValue?.isEuler){
          MatValue = MatValue.toArray().slice(0,3)
        }else{ 
          MatValue = MatValue.toArray()
        }
      }

      if(MatValue?.isColor){
        valueText = `0x${MatValue.getHexString()}`
        MatValue = MatValue.getHex()
      }

      if(Array.isArray(MatValue) && Array.isArray(propertyValues)){
        if(!checkIfArraysEqual(MatValue,propertyValues)){
          finalParamObject += `${propertyName}: ${valueText ?? MatValue},\n`
        }
      }
      else if(MatValue !== propertyValues){
        finalParamObject += `${propertyName}: ${valueText ?? MatValue},\n`
      }
    });
    finalParamObject += '}'
    return finalParamObject
  }
  function checkIfArraysEqual(arr,arr1){
    return arr.length === arr1.length && arr.every((value,i)=>value == arr1[i])
  }
  function handleImportedSceneExport(child){
    let fileNameWithoutExtention = child.userData.fileName
    importSection += `import { ${loaderMap[child.userData.fileExtention]} } from 'three/addons/loaders/${loaderMap[child.userData.fileExtention]}.js';\n`
    codeSection += `let loader = THREE.${loaderMap[child.userData.fileExtention]}()
let ${fileNameWithoutExtention.replaceAll(' ', "_")} = await loader.loadAsync("./assets/${child.userData.name}")\n`
    changeIfNotDefaultTransformValues(child,fileNameWithoutExtention)
sceneAddSection += `scene.add(${fileNameWithoutExtention}.scene)\n` 
  }

  function handleMeshExport(child,group){
    let meshVarName = generateName((child?.userData?.name ? child.userData.name : child.name ? child.name : child.type).replaceAll('.','_'));
    let geoVarName;
    let matVarName;
    
    if(child?.geometry){
      geoVarName = generateName((child.geometry?.userData?.name ? child.geometry.userData.name : child.geometry.name ? child.geometry.name : child.geometry.type).replaceAll('.','_'))

      if(child.geometry.type == 'BufferGeometry'){
        codeSection += `let ${geoVarName} = new THREE.BufferGeometry()\n`
        for (let i = 0; i < Object.entries(child.geometry.attributes).length; i++) {
          const attribute = Object.entries(child.geometry.attributes)[i][0];
          const value = Object.entries(child.geometry.attributes)[i][1];
          
          if(value){
            let vert = generateName(attribute + 'Vertices')
            codeSection += `const ${vert} = new Float32Array( [${[...child.geometry.attributes[attribute].array]}] );\n`
            codeSection += `${geoVarName}.setAttribute( '${attribute}', new THREE.BufferAttribute( ${vert}, ${child.geometry.attributes[attribute].itemSize} ) );;\n`

          }
        }
        if(child.geometry?.index){
          let indexName = generateName('indexArray')
          let bufferName = generateName('bufferArray')
          codeSection += `let ${indexName} = new Uint16Array([${[...child.geometry?.index.array]}])
let ${bufferName} =  new THREE.BufferAttribute( ${indexName}, ${child.geometry?.index.itemSize} )
${geoVarName}.setIndex(${bufferName})\n`            
        }
      }else{
        let Params =child.geometry.parameters
        let geoParams = Object.values(child.geometry.parameters)
        let serializer = geometrySerializers[child.geometry.type]
        if(serializer){
          Params = serializer(Params)
        }else{
          Params=geoParams
        }
    
        geoVarName = generateName((child.geometry?.userData?.name ? child.geometry.userData.name : child.geometry.name ? child.geometry.name : child.geometry.type).replaceAll('.','_'))
        codeSection += `let ${geoVarName} = new THREE.${child.geometry.type}(${Params ? Params.map(serializeValue).join(', ') : ''})\n`
      }
    }
    if(child?.material){
      let matParam = checkWhichMaterialValuesChanged(child.material)
      matVarName = generateName((child.material?.userData?.name ? child.material.userData.name : child.material.name ? child.material.name : child.material.type).replaceAll('.','_'))
      codeSection += `let ${matVarName} = new THREE.${child.material.type}(${matParam ? matParam : ''})\n`
    }
    codeSection += `let ${meshVarName} = new THREE.${child.type}(${child?.geometry ? geoVarName : ''},${child?.material ? matVarName : ''})\n`
    changeIfNotDefaultTransformValues(child,meshVarName)
    codeSection += '\n'
    sceneAddSection += `${group ?? 'scene'}.add(${meshVarName})\n` 
  }
  function handleLightExport(child,group) {
    let lightName = generateName(child.type)    
    codeSection += `let ${lightName} = new THREE.${child.type}();\n`
    changeIfNotDefaultTransformValues(child,lightName)
    sceneAddSection += `${group ?? 'scene'}.add(${lightName});\n` 

  }
  }
  function handleAnimate() {
    animateSection = `function animate(){
  requestAnimationFrame(animate)
  controls.update();
  ${mainComposer ? 'composer.render()' : 'renderer.render(scene,camera)'}
}
animate()`
  }
  function generateName(name) {
    if(Object.hasOwn(names,name)){
      names[name] += 1
      return name + (+names[name] - 1)
    }else{
      names[name] = 1
      return name
    }
    
  }
  function changeIfNotDefaultTransformValues(child,varName) {
    if(checkIfDefaultPosition(child)){
      codeSection += `${varName}.position.set(${child.position.x} ,${child.position.y},${child.position.z})\n`
    }
    if(checkIfDefaultRotation(child)){
      codeSection += `${varName}.rotation.set(${child.rotation.x} ,${child.rotation.y},${child.rotation.z})\n`
    }
    if(checkIfDefaultScale(child)){
      codeSection += `${varName}.scale.set(${child.scale.x} ,${child.scale.y},${child.scale.z})\n`
    }

  }
  function checkIfDefaultPosition(child) {
    return child.position.x !== 0 || child.position.y !== 0  || child.position.z !== 0 
  }
  function checkIfDefaultRotation(child) {
    return child.rotation.x !== 0 || child.rotation.y !== 0  || child.rotation.z !== 0 
  }
  function checkIfDefaultScale(child) {
    return child.scale.x !== 1 || child.scale.y !== 1  || child.scale.z !== 1
  }
  function layerFiltering(e,parent = layerContainer){   
     
      if(!e?.isCamera && !e?.userData.isLightHelper && !e?.controls && !e?.type.includes("Grid") && !e?.type.includes("Axes") && e?.name !== 'TransformControlsHelper' && !e?.isTransformControlsRoot && !e?.userData.skip ){ 
        if(!layerObjects.includes(e.uuid)){
          if(e?.children.length >= 1 && !e.children.every((s)=>s?.userData?.vertexVisual)){            
            if(e?.isGroup){
              e.userData.name = e?.userData.isFileImport ? fileName ?? e.userData.name : e.name
            }
            let subContainer= document.createElement('div')
            let layer = appendLayer(e ,parent,'type ',e?.isGroup && !e?.userData.isFileImport)
            subContainer.setAttribute("data-uuid",e?.uuid)
            subContainer.style.marginLeft = "22px"
            e?.children.forEach((f)=>{
              let subSubContainer= document.createElement('div')
              layerFiltering(f,subSubContainer)
              subContainer.appendChild(subSubContainer)
            })
            parent.appendChild(subContainer)
          }else{
            layerObjects.push(e.uuid)
            let classy = ''
            if(e?.isLight){
              classy += "light"
            }
            if(e?.isMesh){
              classy += "mesh"
            }           
            appendLayer(e ,parent ,'type '+ classy,true)
          }
        }
      }
  }

  function appendLayer(object,parent,markC,opener,fixed){
    let layer = document.createElement('div')
    layer.className = "layer"
    layer.setAttribute('data-uuid',object.uuid)
    let isAgroup = (object.children.length > 0 && !object?.children.every((s)=>s?.userData?.vertexVisual) && !fixed)
    layer.innerHTML = `
      ${opener ? `<span class="opener"></span>` : ""}
      <span class="${ isAgroup ?  'yes' : markC}"></span>
      <span id="LayerName">${object?.userData?.name ? object.userData.name : object.name ? object.name : object.type}</span>
      ${object?.geometry !== undefined ? '<span class="type geometry"></span>' : ''}
      ${object?.material !== undefined ? '<span class="type material"></span>' : ''}
  `
    layer.addEventListener('click',(e)=>{
      
      if(mainScene.uuid == object.uuid){
        chosenLayer = mainScene
      }
      else if(object.userData.name === "Camera"){
        chosenLayer = MainRealscene.getObjectByProperty("uuid",layer.dataset.uuid)
        object = chosenLayer
      }
      else{
        chosenLayer = mainScene.getObjectByProperty("uuid",object.uuid)
        handleTranformControlsAndBoxHelper(chosenLayer)        
      }
      if(holdingAlt && !MultipleSelectedLayersUuids.includes(chosenLayer.uuid)){
          MultipleSelectedLayers.push(chosenLayer)
          MultipleSelectedLayersUuids.push(chosenLayer.uuid)
      }else{
        MultipleSelectedLayers = [chosenLayer]
        MultipleSelectedLayersUuids = [chosenLayer.uuid]
      }
      mainInit('main')
    })

    if(isAgroup){
      
      let collapse = layer.querySelector('.yes')
      collapse?.addEventListener('click',(e)=>{      
      
        if(e.target.classList.contains('yeye')){
          
          (e.target.parentElement.nextElementSibling).style.display = "block"
        }else{
          (e.target.parentElement.nextElementSibling).style.display = "none"
        }
        e.target.classList.toggle('yeye')
      })      
    }
    fixed ? parent.prepend(layer) : parent.appendChild(layer)
    return layer
  }

  function updateInfo(){
    let arr = ["x",'y','z']
      for (let i = 0; i < infoP.children.length; i++) {
        infoP.children.item(i).innerHTML = `${arr[i]}:  ${(+chosenLayer?.position[arr[i]]).toFixed(5) || 0}`;
      }
  }

  function uploadListener(e){ 
    for (let i = 0; i < e.target.files.length; i++) {
      const element = e.target.files[i];
      fileName = element.name
      let blobUrl = URL.createObjectURL(element)
      let extention = (element.name).split('.').pop().toLowerCase()
      let fileNameWithoutExtention = (element.name).split('.').shift().toLowerCase()
      switch (extention) {
        case 'glb' :
        case 'gltf' :
          loader.load(blobUrl,(e)=>{            
            e.scene.userData.fileExtention = extention
            e.scene.userData.isFileImport = true
            e.scene.userData.fileName = fileNameWithoutExtention.replaceAll('.','_')
            chosenLayer = e.scene
            mainScene.add(e.scene)
          })
          break;
        case 'fbx':
          fbxLoader.load(blobUrl,(e)=>{
            e.userData.fileExtention = extention
            e.userData.isFileImport = true
            e.userData.fileName = fileNameWithoutExtention.replaceAll('.','_')
            if(e.material){
             e.material.wireframe = settings.wireframe
            }
            chosenLayer = e       
            mainScene.add(e)
          })
          break; 
        case 'svg':
          svgLoader.load(blobUrl,(data)=>{
          const paths = data.paths;
          const group = new THREE.Group();
          for ( let i = 0; i < paths.length; i ++ ) {
            const path = paths[ i ];
            const material = new THREE.MeshBasicMaterial( {
              color: path.color,
              side: THREE.DoubleSide,
              depthWrite: false,
              wireframe:settings.wireframe
            } );
            const shapes = SVGLoader.createShapes( path );
            for ( let j = 0; j < shapes.length; j ++ ) {
              const shape = shapes[ j ];
              const geometry = new THREE.ShapeGeometry( shape );
              const mesh = new THREE.Mesh( geometry, material );
              group.add( mesh );
            }
          }
          group.userData.fileExtention = extention
          group.userData.isFileImport = true
          group.userData.fileName = fileNameWithoutExtention.replaceAll('.','_')
          chosenLayer =group 
          mainScene.add( group );
          });

          break; 
        case 'obj':
          objLoader.load(blobUrl,(e)=>{
            e.userData.fileExtention = extention
            e.userData.isFileImport = true
            e.userData.fileName = fileNameWithoutExtention.replaceAll('.','_')
            if(e.material){
             e.material.wireframe = settings.wireframe
            }
            chosenLayer = e            
            mainScene.add(e)
          })
          break; 
        case 'stl' :
          stloader.load( blobUrl,(e)=>{
            let stlMesh;
            if ( e.hasColors ) {
              material = new THREE.MeshPhongMaterial( { opacity: e.alpha, vertexColors: true, wireframe: settings.wireframe} );
              stlMesh = new THREE.Mesh( e, material );
            }else{
              stlMesh = new THREE.Mesh( e ) ;
            }
            stlMesh.userData.fileExtention = extention
            stlMesh.userData.isFileImport = true
            stlMesh.userData.fileName = fileNameWithoutExtention.replaceAll('.','_')
            chosenLayer = stlMesh

            mainScene.add(stlMesh);
          } )

          break; 
        case 'ply':
          plyLoader.load( blobUrl,(e)=>{            
            let plyMesh = new THREE.Mesh( e )
            plyMesh.userData.fileExtention = extention
            plyMesh.userData.isFileImport = true
            plyMesh.userData.fileName = fileNameWithoutExtention.replaceAll('.','_')
            chosenLayer = plyMesh
            
            mainScene.add(plyMesh);
          })
          break; 
        case 'dae':
          colladaLoader.load(blobUrl,(result)=>{
            result.scene.userData.fileExtention = extention
            result.scene.userData.isFileImport = true
            result.scene.userData.fileName = fileNameWithoutExtention.replaceAll('.','_')
            chosenLayer = result.scene
            mainScene.add( result.scene );})
        case 'usdz':
          usdLoader.load(blobUrl,(result)=>{
            result.userData.fileExtention = extention
            result.userData.isFileImport = true
            result.userData.fileName = fileNameWithoutExtention.replaceAll('.','_')
            chosenLayer = result
            mainScene.add(result)})
        default:
          break;
      }
    }
    MultipleSelectedLayers = [chosenLayer]
    MultipleSelectedLayersUuids = [chosenLayer.uuid]
    e.target.value = ''
  }
  function enterFullScreen() {
    fullscreen = true
    panelEle.style.display = 'none'
    document.getElementById('nav').style.display = 'none'
    document.getElementById('middleNav').style.display = 'none'
  }
  function exitFullScreen() {
    fullscreen = false
    panelEle.style.display = 'flex'
    document.getElementById('nav').style.display = 'block'
    document.getElementById('middleNav').style.display = 'flex'    
  }
  
  initializeCanvas(mainscene)
  async function initializeCanvas(mainscene){
    mainScene = mainscene;
    let light = new THREE.AmbientLight("white",10)
    mainRenderer = new THREE.WebGLRenderer({antialias:true})

    mainRenderer.shadowMap.enabled = true;

    mainRenderer.setSize(window.innerWidth,window.innerHeight)
    mainRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    mainRenderer.domElement.id = 'THECANVAS'
    appElement.appendChild(mainRenderer.domElement)


    mainCamera = new THREE.PerspectiveCamera(...mainCameraParam["PerspectiveCamera"]);
    orthoCamera = new THREE.OrthographicCamera( window.innerWidth / - 2, window.innerWidth  / 2, window.innerHeight  / 2, window.innerHeight  / - 2, 1, 1000);
    setChosenCamera(mainCamera)
    if(rawObject){    
      if(rawObject?.effectsNames?.length ?? 0 > 0){
          mainComposer = new EffectComposer(mainRenderer)
          let renderPass = new RenderPass(mainScene,mainCamera)
          mainComposer.addPass( renderPass )    
          // handle effects parameters here                     
          effectsNames = rawObject.effectsNames
          rawObject.effectsNames.forEach((effect)=>{
            let specialEffect = effects[effect].create(mainRenderer,mainScene,mainCamera)
            specialEffect.name = effect
            sceneEffects.push( specialEffect )
            mainComposer.addPass( specialEffect )
          })
          
          let outputPass = new OutputPass()
          mainComposer.addPass( outputPass )
      }
      [...mainScene.children].forEach((child)=>{        
        if(child?.isTransformControls || child.name == "TransformControlsHelper" || child?.userData?.isVertexNormalsHelper){
          child.removeFromParent()
        }
      })
      mainCamera.position.set(...rawObject.cameraPosition);
    }else{
      mainCamera.position.set(3,5,20);
    }
    mainCamera.name = 'Camera'
    orthoCamera.name = 'Camera'
    mainCamera.userData.name = 'Camera'
    orthoCamera.userData.name = 'Camera'
    controls = new OrbitControls( mainCamera, mainRenderer.domElement );
    controls.zoomSpeed = 2

    const AxesHelper = new THREE.AxesHelper(3)
    const GridHelper = new THREE.GridHelper(30,40,0x565656,0x444444)

    if(window.localStorage.getItem("Ax") != null){
      Axes.checked = (window.localStorage.getItem("Ax")== "false" ? false : true)
      AxesHelper.visible = (window.localStorage.getItem("Ax")== "false" ? false : true)
    }else{
      Axes.checked = false
      AxesHelper.visible = false
    }
    if(window.localStorage.getItem("G") != null){
      Grid.checked = (window.localStorage.getItem("G")== "false" ? false : true)
      GridHelper.visible = (window.localStorage.getItem("G")== "false" ? false : true)
    }else{
      Grid.checked = true
      GridHelper.visible = true
    }
    MainRealscene = new THREE.Scene()
    mainScene.name = 'Scene'
    MainRealscene.background = SCENE_DEFAULT_BACKGROUND_COLOR
    MainRealscene.add(mainCamera)
    MainRealscene.add(orthoCamera)
    MainRealscene.add(AxesHelper)
    MainRealscene.add(GridHelper)
    MainRealscene.add(mainScene)



    function animate(t){
      mat2.uniforms.uTime.value = t/1000
      smat.uniforms.uTime.value = t/1000
      vmat.uniforms.uTime.value = t/1000
      omat.uniforms.uTime.value = t/1000
      dmat.uniforms.uTime.value = t/1000
      animationId = requestAnimationFrame(animate)
      if (controls) {
          controls.update();
      }
      if(mainComposer){
        mainComposer.render()
      }else{
        chosenCamera.type == "PerspectiveCamera" ?mainRenderer.render(MainRealscene,mainCamera) :mainRenderer.render(MainRealscene,orthoCamera)
      }
    }
    animate()
    addOrRemoveVertices()

    selectionBox = new THREE.BoxHelper();
    selectionBox.visible = false;
    TC = new TransformControls(mainCamera,mainRenderer.domElement)
    TC.setMode('translate')
    TC.enabled = true;    
    if(rawObject?.chosenLayer){
      chosenLayer = mainScene.getObjectByProperty('uuid', rawObject.chosenLayer)
      handleTranformControlsAndBoxHelper(chosenLayer)
    }
    TC.isTransformControls = true
    const helper = TC.getHelper();
    helper.name = "TransformControlsHelper";
    mainScene.add(helper);
    MainRealscene.add(selectionBox);

    let positionMapArr = ['x','y','z']

  


    let panel1 = document.createElement('div')
    panel1.id = 'objectPanel'  
    let panelContainer = document.createElement('div')
    panelContainer.id = "panelContainer"

    createRowWith3args(mainScene,[mainScene.position.x,mainScene.position.y,mainScene.position.z],panel1,'position',0.020,selectionBox,TC)


    panelContainer.appendChild(panel1)
    objectContainer.appendChild(panelContainer)

    document.querySelectorAll('.option').forEach((a)=> { 
      a.addEventListener('click',(b)=>{
        if(b.target.classList.contains('opop')){
          // then remove the selection from every option and close the panel 
          document.body.querySelectorAll('.opop').forEach((c)=>{
            if(c.dataset.type == "main"){
              toggleFirstAnimation(c.firstElementChild) 
            }
            c.classList.remove('opop')
          }
          ) 
          panelEle.classList.remove('optrans') 

        }
        else{
          objectContainer.innerHTML = ``
          // then remove selection from every option that is selected 
          document.body.querySelectorAll('.opop').forEach((c)=>{
            if(c.dataset.type == "main"){
              toggleFirstAnimation(c.firstElementChild) 
            }
            if(c.dataset.type == "setting" || c.dataset.type == "main"){
              objectContainer.classList.add('grid-layout')
            }
            c.classList.remove('opop')
          }
          ) 
          if(b.target.dataset.type == 'upload'){        
            uploadInit()
            return
          }
          b.target.classList.add('opop')
          if(!panelEle.classList.contains('optrans')){
            panelEle.classList.add('optrans')
          } 
          // and after than check what you clicked
          if(b.target.dataset.type == "main"){
            objectContainer.classList.remove('grid-layout')
            toggleFirstAnimation(b.target.firstElementChild)
            mainInit()
            return
          }
          objectContainer.classList.add('grid-layout')
          if(b.target.dataset.type == "light"){
            lightInit()
          }
          if(b.target.dataset.type == "geometry"){
            geometryInit()
          }
          if(b.target.dataset.type == "material"){
            materialInit()
          }
          if(b.target.dataset.type == "specialEffects"){
            specialEffectsInit()
          }
          if(b.target.dataset.type == "customPreset"){
            customPresetsInit()
          }
          if(b.target.dataset.type == "setting"){
            objectContainer.classList.remove('grid-layout')
            settingInit()
          }

        }
    })
    })



    // Event Listeners
    window.addEventListener("mouseup",(e)=>{
      if(e.target.id == "THECANVAS"){
        if(isDraggingTransformControls && document.getElementById('optionMenu').getBoundingClientRect().x > e.clientX){
          let x = (e.clientX / (window.innerWidth / 2) - 1 )
          let y = -(e.clientY / (window.innerHeight / 2) - 1 )
          rayCast.setFromCamera(new THREE.Vector2(x,y),mainCamera)
          let filters = [];
          mainScene.traverseVisible((child)=>{
            if((child.type == 'Mesh' || child?.isLight || child.name == 'picker') && (!child?.userData.isLightHelper && !child.isTransformControlsRoot && !child?.type.includes("Grid") && !child?.type.includes("Axes"))){
              filters.push(child)
            }
          })
          let intersectObj = rayCast.intersectObjects(filters,false)
          if(intersectObj.length > 0 ){
            let mesh = intersectObj[0].object
            if(mesh.userData.object !== undefined){
              chosenLayer = mainScene.getObjectByProperty('uuid', mesh.userData.object )
            }else{
              chosenLayer = mesh
            }
            if(holdingAlt && !MultipleSelectedLayersUuids.includes(chosenLayer.uuid)){
              MultipleSelectedLayers.push(chosenLayer)
              MultipleSelectedLayersUuids.push(chosenLayer.uuid)
            }else{
              MultipleSelectedLayers= [chosenLayer]
              MultipleSelectedLayersUuids= [chosenLayer.uuid]

            }
            hideTransformAndSelectionBox()
            handleTranformControlsAndBoxHelper(chosenLayer)
            objectContainer.classList.remove('grid-layout')
            mainInit()

            saveSceneState()
            updateInfo()
          }else if(intersectObj.length < 1 && !holdingAlt){
            chosenLayer = null
            MultipleSelectedLayers = []
            MultipleSelectedLayersUuids = []
            hideTransformAndSelectionBox()
            removeAllActiveClass()
          }
        }
      }
    })

    window.addEventListener("resize", () => {
      mainCamera.aspect = window.innerWidth / window.innerHeight;
      mainCamera.updateProjectionMatrix();

      mainRenderer.setSize(window.innerWidth, window.innerHeight);
      mainRenderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    window.addEventListener("mousedown",(e)=>{
      isDraggingTransformControls = true
    })

    window.addEventListener("mousemove",(e)=>{
      isDraggingTransformControls = false
    })

    window.addEventListener('keydown',(e)=>{     
      const target = e.target;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target.isContentEditable;

      if (isTyping) return;
      if(e.key == "Alt"){
        holdingAlt = true
      }      
      if(e.code == "Backspace" || e.code == "Delete"){
        if(chosenLayer?.uuid == mainCamera.uuid){
          showMessage("You can't delete the main camera")
          return
        }
        if(chosenLayer && chosenLayer.uuid !== mainScene.uuid && (document.querySelector('#shader-editor').style.display == "none" || document.querySelector('#shader-editor').style.display == "" )){
          TC.detach()
          hideTransformAndSelectionBox()
          let chosenHtmlLayer = layerContainer.querySelectorAll(`[data-uuid="${chosenLayer.uuid}"]`)
          chosenHtmlLayer.forEach((layer)=>layer.remove())
          if(chosenLayer?.isLight){
            chosenLayer.userData?.object && (mainScene.getObjectByProperty('uuid', chosenLayer.userData.object))?.removeFromParent()
            
            if(chosenLayer.target && !chosenLayer.userData.isTargetRemoved){
              layerContainer.querySelector(`[data-uuid="${chosenLayer.target.uuid}"]`).remove()
              mainScene.getObjectByProperty('uuid', chosenLayer.target.uuid)?.removeFromParent()
            }
          }
          if(chosenLayer?.userData.isTarget){
             mainScene.getObjectByProperty('uuid', chosenLayer.userData.object).light.userData.isTargetRemoved = true
          }

          chosenLayer.removeFromParent() 
          chosenLayer = null
          mainInit()
          saveSceneState()
          
        }
      }
      if(e.key.toLocaleLowerCase() == 't'){
        TC.setMode('translate')
      }
      if(e.key.toLocaleLowerCase() == 'r'){
        TC.setMode('rotate')
      }
      if(e.key.toLocaleLowerCase() == 's'){
        TC.setMode('scale')
      }
      if(e.code =="ArrowUp"){
        e.preventDefault()
        if(chosenLayer && (document.querySelector('#shader-editor').style.display == "none" || document.querySelector('#shader-editor').style.display == "" )){

          let element =  layerControl.querySelector(`[data-uuid="${chosenLayer.uuid}"]`)
          let previousElement ;    
          let previousUuid ;    

          if(element?.parentElement?.previousElementSibling?.classList.contains('layer') && !element.previousElementSibling ){
            previousUuid = element.parentElement.previousElementSibling?.dataset?.uuid    
            previousElement = element.parentElement.previousElementSibling  
          }else{
            previousUuid = element.previousElementSibling?.dataset?.uuid    
            previousElement = element.previousElementSibling  
          }     
          previousElement?.scrollIntoView({
              behavior:'smooth',
              block:'nearest'
          })   
          if(previousUuid){
            let previousObject = MainRealscene.getObjectByProperty('uuid',previousUuid)   
   
            chosenLayer = previousObject
            if(chosenLayer !== mainScene && chosenLayer !== mainCamera){
              handleTranformControlsAndBoxHelper(chosenLayer)
            }
            MultipleSelectedLayers =[previousObject] 
            MultipleSelectedLayersUuids =[previousObject.uuid] 

            SelectLayerVisual()
          }
          mainInit('main')

        }
      }
      if(e.code =="ArrowDown"){
        e.preventDefault()
        
        if(chosenLayer && (document.querySelector('#shader-editor').style.display == "none" || document.querySelector('#shader-editor').style.display == "" )){
          
          let element =  layerControl.querySelector(`[data-uuid="${chosenLayer.uuid}"]`)
          let nextElement;      
          let nextUuid ;      

          if(element.nextElementSibling == layerContainer){
            nextUuid = element.nextElementSibling.firstElementChild?.dataset?.uuid    
            nextElement = element.nextElementSibling.firstElementChild
          }else{
            nextUuid = element.nextElementSibling?.dataset?.uuid    
            nextElement = element.nextElementSibling  
          }
          nextElement?.scrollIntoView({
              behavior:'smooth',
              block:'nearest'
          }) 
          if(nextUuid){
            let nextObject = MainRealscene.getObjectByProperty('uuid',nextUuid)          
            chosenLayer = nextObject
            if(chosenLayer !== mainScene && chosenLayer !== mainCamera){
              handleTranformControlsAndBoxHelper(chosenLayer)
            }
            MultipleSelectedLayers =[nextObject] 
            MultipleSelectedLayersUuids =[nextObject.uuid] 
            SelectLayerVisual()
          }
          mainInit('main')

        }
      }
      if(e.code == "KeyF"){
        if(fullscreen){
          exitFullScreen()
        }else{
          enterFullScreen()
        }
      }
      if(e.code == "KeyC"){
        document.querySelectorAll('.menu-tab').forEach((e)=>{
          if(appElement.classList.contains('greyout')){
            e.draggable = false;
          }else{
            e.draggable = true;
            e.addEventListener('dragstart',(event)=>{
              event.dataTransfer.setData('text/plain', e.id);              
            })
          }
        })
        appElement.classList.toggle('greyout')
      }
    })
    window.addEventListener('keyup',(e)=>{      
      if(e.key == "Alt"){
        holdingAlt = false
      }
    })
    Grid.addEventListener("change",(e)=>{
      window.localStorage.setItem('G',e.target.checked)
      GridHelper.visible = e.target.checked
    })

    Axes.addEventListener("change",(e)=>{
      window.localStorage.setItem('Ax',e.target.checked)
      AxesHelper.visible = e.target.checked
    })

    TC.addEventListener("dragging-changed", (event) => {
      controls.enabled = !event.value;      
      isDraggingTransformControls = event.value;
    })
    TC.addEventListener('mouseDown', () => {
    isUsingTransformControls = true;
    });

    TC.addEventListener('mouseUp', () => {
        isUsingTransformControls = false;
    });
    TC.addEventListener('change',(e)=>{
      if(chosenLayer?.userData?.vertexVisual){
        for (let i = 0; i < chosenLayer.userData.indexArray.length; i++) {      
            chosenLayer.parent.geometry.attributes.position.setXYZ(chosenLayer.userData.indexArray[i],chosenLayer.position.x ,chosenLayer.position.y,chosenLayer.position.z)
            chosenLayer.parent.geometry.attributes.position.needsUpdate = true;
            chosenLayer.parent.geometry.computeVertexNormals()
            chosenLayer.parent.geometry.attributes.normal.needsUpdate = true;
          }

        autoSaveUnlessChanged()
      }
      if(chosenLayer?.userData?.vertexNormalsHelper){
        let ob = mainScene.getObjectByProperty('uuid', chosenLayer.userData.vertexNormalsHelper);
        if(ob?.update)ob.update()
      }
      if((chosenLayer?.isLight || chosenLayer?.userData?.isTarget) && chosenLayer?.userData.object){    
        let ob = mainScene.getObjectByProperty('uuid', chosenLayer.userData.object);
        if(ob?.update)ob.update()
      }
    if(chosenLayer){
      if(TC.mode == "translate"){
          updateInfo()    
          document.querySelectorAll('.position input').forEach((e,i)=>{
            let positionValue = +chosenLayer.position[positionMapArr[i]]
            if(!Number.isNaN(positionValue)){
              e.value = (positionValue).toFixed(3)
            }
          })
        }
      if(TC.mode == "rotate"){document.querySelectorAll('.rotation input').forEach((e,i)=>{
        let rotationValue = +chosenLayer.rotation[positionMapArr[i]]
        if(!Number.isNaN(rotationValue)){
          e.value = (+(rotationValue).toFixed(3) * 180 / Math.PI).toFixed(3)
        }
      })}
      if(TC.mode == "scale"){
        document.querySelectorAll('.scale input').forEach((e,i)=>{
          let scaleValue = +chosenLayer.scale[positionMapArr[i]]
          if(!Number.isNaN(scaleValue)){
          e.value = (scaleValue).toFixed(3)
        }})
        }
      }
      selectionBox.update()

    })
    mainScene.addEventListener("childadded",updateLayers)

    appendLayer(mainScene,layerControl,'type scene',false,true)
    appendLayer(mainCamera,layerControl,'type camera',false,true)

    function updateLayers(e){
      handleTranformControlsAndBoxHelper(chosenLayer)
      layerFiltering(e.child)
      saveSceneState()
      htmlLayers = []
      layerContainer.childNodes.forEach((child)=>{
        htmlLayers.push(child)
      })
      filterOutLayers(layerSearch.value.toLowerCase().trim())
    }

    // Export Code 

    document.getElementById('export-code').addEventListener('click',(event)=>{
      showMessage('It might take some time',4000)
      event.stopPropagation()
      document.getElementById('language-jsContain').hidden = false
      updateExportText()
      if(exportCode.length > 1000000){
        downloadText(exportCode)
      }else{
        let codeExportElement = document.getElementById('language-js')
        codeExportElement.textContent = exportCode
        Prism.highlightElement(codeExportElement);
      }
      })

    function getConstructorParamters(object){
      let source = object.toString()
      let match = source.match(/this\.parameters\s*=\s*\{([\s\S]*?)\}/)
      return match[1].split(',').map(param => param.trim())
    }
    function downloadText(textContent){
      const blob = new Blob([textContent],{type:"text/plain;charset=utf-8" })
      const url = URL.createObjectURL(blob)
      const a = document.createElement("a")
      a.href = url
      a.download = 'code.js'
      document.body.append(a)
      a.click()
      a.remove()
      URL.revokeObjectURL(url)
    }
    // End of Export Code 


    [...mainScene.children].forEach((child)=>{
      
        if(child.userData.isLightHelper){
          child.removeFromParent()
          return null
        }
        if (child.isPointLight) {
          let geometry = new THREE.SphereGeometry(2,4,2)
          let material = new THREE.MeshBasicMaterial({color: 'white',visible:false})
          let picker = new THREE.Mesh(geometry,material)
          picker.name = 'picker';
          picker.userData.object = child.uuid
          const helper = new THREE.PointLightHelper(child, ...lights['PointLight']?.mainHarg);
          helper.userData.isLightHelper = true;
          helper.visible = settings.showHelpers;
          mainScene.add(helper);
          helper.add(picker)
          child.userData.object = helper.uuid
          
          helper.update()
        }
        if (child.isHemisphereLight) {
          let geometry = new THREE.SphereGeometry(2,4,2)
          let material = new THREE.MeshBasicMaterial({color: 'white',visible:false})
          let picker = new THREE.Mesh(geometry,material)
          picker.name = 'picker';
          picker.userData.object = child.uuid
          const helper = new THREE.HemisphereLightHelper(child, ...lights['HemisphereLight']?.mainHarg);
          helper.userData.isLightHelper = true;
          helper.visible = settings.showHelpers;
          mainScene.add(helper);
          helper.add(picker)
          child.userData.object = helper.uuid
          
          helper.update()
        }
        if (child.isDirectionalLight) {
            let geometry = new THREE.SphereGeometry(2,4,2)
            let material = new THREE.MeshBasicMaterial({color: 'white',visible:false})
            let picker = new THREE.Mesh(geometry,material)
            picker.name = 'picker';
            picker.userData.object = child.uuid
            const helper = new THREE.DirectionalLightHelper(child, ...lights['DirectionalLight']?.mainHarg);
            helper.userData.isLightHelper = true;
            helper.visible = settings.showHelpers;
            mainScene.add(helper);
            helper.add(picker)
            child.userData.object = helper.uuid
            child.target.userData.object =  helper.uuid      
            helper.update()
      
        }
        if (child.isSpotLight) {
            let geometry = new THREE.SphereGeometry(2,4,2)
            let material = new THREE.MeshBasicMaterial({color: 'white',visible:false})
            let picker = new THREE.Mesh(geometry,material)
            picker.name = 'picker';
            picker.userData.object = child.uuid
            const helper = new THREE.SpotLightHelper(child);
            helper.userData.isLightHelper = true;
            helper.visible = settings.showHelpers;
            mainScene.add(helper);
            helper.add(picker)
            child.userData.object = helper.uuid
            child.target.userData.object =  helper.uuid      
            helper.update()
        }

      layerFiltering(child)
    })
    htmlLayers = []
    layerContainer.childNodes.forEach((child)=>{
      htmlLayers.push(child)
    })
     if(initialization){
      saveSceneState()
    }

    let mouseIsDown = false
    let firstMouseDown = true
    let referencePoint;
    let index;
    let instantIndex;
    let instantCords;
    const dragPlane = new THREE.Plane();

    const cameraDirection = new THREE.Vector3();
    mainCamera.getWorldDirection(cameraDirection);

    window.addEventListener(('mousemove'),(e)=>{            
      if(!isInsideCanvas(e.clientX) || isUsingTransformControls)return
      
      let x = (e.clientX / (window.innerWidth / 2) - 1 )
      let y = -(e.clientY / (window.innerHeight / 2) - 1 )
      rayCast.setFromCamera(new THREE.Vector2(x,y),mainCamera)
    
    mainScene.children.forEach((child)=>{
      if(child.type === "Mesh" && vertexEditing){        
        let point;
        let intersectObjects = rayCast.intersectObject(child,false)
        if(mouseIsDown){
            point = new THREE.Vector3();
            if(referencePoint){
              dragPlane.setFromNormalAndCoplanarPoint(
                cameraDirection,
                referencePoint
              );
              rayCast.ray.intersectPlane(dragPlane, point);
            }
            
        }
        if(intersectObjects.length > 0){
          
          intersectObjects.forEach((intersect)=>{
          let cords = checkIfValidPoint(intersect.object,intersect.point);
          instantIndex = cords[3]
          instantCords = cords
          let positions = intersect.object.geometry.attributes.position
          
          if(mouseIsDown){
            index == undefined && (index = instantIndex)
            controls.enabled = false
            point = new THREE.Vector3();
            if(referencePoint){
                dragPlane.setFromNormalAndCoplanarPoint(
                cameraDirection,
                referencePoint
              );
              rayCast.ray.intersectPlane(dragPlane, point);
            }
              let THEpoint = intersect.object.children.find((child)=>index.includes(child.userData.index))        
                
            for (let i = 0; i < index.length; i++) {      
                intersect.object.geometry.attributes.position.setXYZ(index[i],point.x ,point.y,point.z)
                intersect.object.geometry.attributes.position.needsUpdate = true;
            }
            // THEpoint.geometry.attributes.position.setXYZ(0,point.x ,point.y,point.z)
            if(THEpoint){
              THEpoint.position.set(point.x ,point.y,point.z)
            }
            selectionBox.update()    
          }
    
        })
        }
        else if(point){
          let cords = checkIfValidPoint(child,point);
          // debug here 
          // console.log(cords);
          
          if(cords){
            // console.log('found a close point by');
            instantIndex = cords[3]
            instantCords = cords
            let positions = child.geometry.attributes.position          
            index == undefined && (index = cords[3])
            controls.enabled = false
            let THEpoint = child.children.find((child)=>index.includes(child.userData.index))        

            for (let i = 0; i < index.length; i++) {              
                child.geometry.attributes.position.setXYZ(index[i],point.x ,point.y,point.z)
                child.geometry.attributes.position.needsUpdate = true
            }
            if(THEpoint){
              THEpoint.position.set(point.x ,point.y,point.z)
            }
            selectionBox.update()
    
          }else{
            if(firstMouseDown){
              mouseIsDown = false
            }
          }

        }else{
          if(firstMouseDown){
            mouseIsDown = false
          }
        }
  
  }}
  
  )
    firstMouseDown = false
  })
    window.addEventListener('mousedown',(event)=>{
      if(!isInsideCanvas(event.clientX))return
      mouseIsDown= true
      firstMouseDown = true
      if(instantCords){      
        referencePoint = new THREE.Vector3(instantCords[0],instantCords[1],instantCords[2])
      }
      if(instantIndex){
        index = instantIndex
      }
    })

    let navele = document.getElementById('nav')
    navele.addEventListener('drop',(e)=>{
      const draggedId = e.dataTransfer.getData('text/plain');
      
      const draggedElement = document.getElementById(draggedId);
      
      if (!draggedElement) return;
      let target = e.target.closest('.menu-tab')
      
      let element = e.target
      let naveleDim = navele.getBoundingClientRect()
      let elementDim = element.getBoundingClientRect()
      let targetLeft = elementDim.left - naveleDim.left
      let targetRight = elementDim.right - naveleDim.right
      let mouseX = e.x - naveleDim.left
      if(target == draggedElement){
        return
      }
      if((targetLeft+ (elementDim.width) / 2)>mouseX){
        // left
        
        if(navele.contains(target)){

          draggedElement.remove()
          if(target == navele.firstElementChild){
            navele.prepend(draggedElement)
          }else{
            navele.insertBefore(draggedElement,target)
          }
        }
      }else{
        if(navele.contains(target)){
          let nextSib = target?.nextElementSibling
          if(nextSib){
            if(navele.contains(nextSib)){
              draggedElement.remove()
              navele.insertBefore(draggedElement,nextSib)
            }
          }else{
            navele.append(draggedElement)
          }
        }
      }
    })
    navele.addEventListener('dragover',(e)=>{
      e.preventDefault()
    })
    window.addEventListener('mouseup',(event)=>{
      out && (codecont.hidden = true)
      let deltaTime = performance.now() - lastClick
      if(deltaTime < 250 && layerSearch.value){
        layerSearch.value = null
        layerSearch.dispatchEvent(new Event('input',{bubbles:true}))
        layerControl.querySelector(`[data-uuid="${chosenLayer.uuid}"]`).scrollIntoView({
          behavior:'smooth',
          block:'nearest'
        })
      }
      lastClick = performance.now()
      if(!isInsideCanvas(event.clientX))return
      controls.enabled = true
      firstMouseDown = true
      mouseIsDown= false})
    layerControl.addEventListener('contextmenu', (e) => {
      e.preventDefault();
    contextMenu.style.display = 'block';
    document.querySelector('#ungroupLayers').style.display = (chosenLayer.children.length > 1 && !chosenLayer?.children.every((s)=>s?.userData?.vertexVisual))? "block": "none"
    document.querySelector('#groupLayers').style.display = MultipleSelectedLayers.length > 1 ? "block": "none"
    document.querySelector('#union').style.display = MultipleSelectedLayers.length === 2 ? "block": "none"
    document.querySelector('#subtract').style.display =  MultipleSelectedLayers.length === 2 ? "block": "none"
    document.querySelector('#intersect').style.display =  MultipleSelectedLayers.length === 2 ? "block": "none"
     const rect = contextMenu.getBoundingClientRect();

    contextMenu.style.left = Math.min(
        e.clientX,
        window.innerWidth - rect.width - 5
    ) + 'px';

    contextMenu.style.top = Math.min(
        e.clientY,
        window.innerHeight - rect.height - 5
    ) + 'px';
});
    document.addEventListener('click',(e)=>{
      contextMenu.style.display = 'none';
    })
    layerControl.addEventListener('click',(e)=>{
        if(!holdingAlt){
          if(chosenLayer){
            MultipleSelectedLayers =[chosenLayer]
            MultipleSelectedLayersUuids =[chosenLayer.uuid]
          }else{
            MultipleSelectedLayers =[]
            MultipleSelectedLayersUuids =[]  
          }
          SelectLayerVisual()
        }
    })
    document.querySelector('#groupLayers').addEventListener("click",(e)=>{
      let layers = []
      MultipleSelectedLayersUuids.forEach((uuid)=>{
        layers.push(layerControl.querySelector(`[data-uuid="${uuid}"]`))
      })
      let condition = MultipleSelectedLayers.every((e,i)=>{        
        if(i != (layers.length - 1)){
          return MultipleSelectedLayers[i].parent.uuid === MultipleSelectedLayers[i + 1].parent.uuid
        }else{
          return true
        }
      })
      if(condition){
        // only working with the new added geomtries it doesn't work with imported 3d models 
        let parent = MultipleSelectedLayers[0].parent
        let group = new THREE.Group()
        group.add(...MultipleSelectedLayers)
        parent.add(group)
        MultipleSelectedLayers = []
        MultipleSelectedLayersUuids = []
        chosenLayer = group
        MultipleSelectedLayers = [chosenLayer]
        MultipleSelectedLayersUuids = [chosenLayer.uuid]
        hideTransformAndSelectionBox()
        removeAllActiveClass()

        let containers = layerControl.querySelectorAll(`[data-uuid="${group.uuid}"]`)[1]
        containers.innerHTML = ''
        layers.forEach((layer)=>{
          layer.remove()
          let div = document.createElement('div')
          let container = layerControl?.querySelectorAll(`[data-uuid="${layer.dataset.uuid}"]`)
          div.appendChild(layer)
          if(container.length > 0){
            div.appendChild(container[0])

          }
          containers.appendChild(div)
        })
        // contparent.prepend(containers)

        
      }
      contextMenu.style.display = 'none';
    })
    document.querySelector('#ungroupLayers').addEventListener('click',(e)=>{
      if(!chosenLayer?.parent) return;
      let group = chosenLayer;
      let parent = group.parent;
      let chosenHtmlLayer = layerContainer.querySelectorAll(`[data-uuid="${chosenLayer.uuid}"]`);
      let firstArg = chosenHtmlLayer[0];
      [...group.children].forEach(child => {
          parent.attach(child);
      });      
      
      chosenHtmlLayer.forEach((layer,i)=>{
        if(i !==0){
          for (const child of layer.children){
            firstArg.parentElement.append(child.children[0])
          }
          layer.remove()
        }
        })
      firstArg.remove()
      parent.remove(group);
      MultipleSelectedLayers = []
      MultipleSelectedLayersUuids = []
      TC.detach()
      hideTransformAndSelectionBox()
      removeAllActiveClass()
      chosenLayer = null
    })
    document.querySelector('#deleteLayer').addEventListener('click',(e)=>{
      let chosenHtmlLayer = layerContainer.querySelectorAll(`[data-uuid="${chosenLayer.uuid}"]`)
      chosenHtmlLayer.forEach((layer)=>layer.remove())
      MultipleSelectedLayers.forEach((layer)=>{
        layer.removeFromParent()
      })
        MultipleSelectedLayers = []
        MultipleSelectedLayersUuids = []
        TC.detach()
        hideTransformAndSelectionBox()
        removeAllActiveClass()
        chosenLayer = null
        saveSceneState()
      })
    document.querySelector('#duplicate').addEventListener('click',(e)=>{      
      let duplicated = chosenLayer.clone()
      chosenLayer.parent.add(duplicated)
      updateLayers({child:duplicated})
    })
    document.querySelector('#union').addEventListener('click',(e)=>{
      let mesh = combine(MultipleSelectedLayers[0],MultipleSelectedLayers[1],e.target.id)
      const [a, b] = MultipleSelectedLayers;
      const parent = a.parent === b.parent ? a.parent : mainscene;
      hideTransformAndSelectionBox()
      TC.detach()
      removeAllActiveClass()
      parent.attach(mesh)
      a.removeFromParent();
      b.removeFromParent();
      [a, b].forEach((old) => {
        layerContainer.querySelectorAll(`[data-uuid="${old.uuid}"]`)
          .forEach((row) => row.remove())
      })
      chosenLayer = mesh
      MultipleSelectedLayers = [mesh]
      MultipleSelectedLayersUuids = [mesh.uuid]
      updateLayers({ child: mesh })
    })
    document.querySelector('#subtract').addEventListener("click",(e)=>{
      let mesh = combine(...MultipleSelectedLayers,e.target.id)
      console.log(mesh);
      const [a, b] = MultipleSelectedLayers;
      const parent = a.parent === b.parent ? a.parent : mainscene;
      hideTransformAndSelectionBox()
      TC.detach()
      removeAllActiveClass()
      parent.attach(mesh)
      a.removeFromParent();
      b.removeFromParent();
      [a, b].forEach((old) => {
        layerContainer.querySelectorAll(`[data-uuid="${old.uuid}"]`)
          .forEach((row) => row.remove())
      })
      chosenLayer = mesh
      MultipleSelectedLayers = [mesh]
      MultipleSelectedLayersUuids = [mesh.uuid]
      updateLayers({ child: mesh })
    })
    document.querySelector('#intersect').addEventListener("click",(e)=>{
      let mesh = combine(...MultipleSelectedLayers,e.target.id)
      console.log(mesh);
      const [a, b] = MultipleSelectedLayers;
      const parent = a.parent === b.parent ? a.parent : mainscene;
      hideTransformAndSelectionBox()
      TC.detach()
      removeAllActiveClass()
      parent.attach(mesh)
      a.removeFromParent();
      b.removeFromParent();
      chosenLayer = mesh;
      [a, b].forEach((old) => {
        layerContainer.querySelectorAll(`[data-uuid="${old.uuid}"]`)
          .forEach((row) => row.remove())
      })
      MultipleSelectedLayers = [mesh]
      MultipleSelectedLayersUuids = [mesh.uuid]
      updateLayers({ child: mesh })
    })
  }

  function checkIfPointExist(mainScene,cords) {
    let exist = false
    mainScene.children.forEach((child)=>{
      if(child?.children && child.type == 'Mesh'){
        child.children.forEach((subChild)=>{
          if(subChild.type == 'Points' && subChild.userData.customPoint == true){
            let pointCords = subChild.geometry.attributes.position.array
            if(cords[0] == pointCords[0] && cords[1] == pointCords[1] && cords[2] == pointCords[2]){
              exist = true
            }
          }
        })
      }
      })
    return exist
  }
  function getAddonType(name) {
    for (const [type, names] of Object.entries(addonTypes)) {
      if (names.includes(name)) return type;
    }

    return null;
  }
  function checkIfValidPoint(object,point) {
    let positions = object.geometry.attributes.position.array
    let found = false;
    let indexOfAllPoints = []
    let cords = []
    
    for (let i = 0; i < positions.length; i+= 3) {
      if((Math.abs(point.x - positions[i]) < .3)
        && (Math.abs(point.y - positions[i + 1]) < .3)
      && (Math.abs(point.z - positions[i + 2]) < .3))
      {
        cords = [positions[i],positions[i + 1],positions[i + 2]]
        indexOfAllPoints.push((i / 3))
        found = true
      }
    }
    cords.push(indexOfAllPoints)
    if(found)return cords
    return false
        
  }
  function isInsideCanvas(mouseX){
    return document.getElementById('optionMenu').getBoundingClientRect().x > mouseX
  }

  function disposeEverything() {
    mainComposer = null
    effectsNames = []
    chosenLayer = null
    MultipleSelectedLayers = []
    MultipleSelectedLayersUuids = []
    let childrenToRemove = []
    document.getElementById('panelContainer') && document.getElementById('panelContainer').remove()
    hideTransformAndSelectionBox()  
    if(TC)TC.detach();
    function traverseScene(object) {

      if (object.isTransformControlsRoot) return;

      let layer = layerContainer.querySelector(`[data-uuid="${object.uuid}"]`);
      if (layer) layer.remove();

      childrenToRemove.push(object);

      for (const child of [...object.children]) {
          traverseScene(child);
      }
  }

    for (const child of [...mainScene.children]) {
        traverseScene(child);
    }
    for (const childToRemove of childrenToRemove){
      childToRemove.removeFromParent()
    }
    
  
  }
  function autoSaveUnlessChanged() {
    if(timeOutHandle){
      clearTimeout(timeOutHandle)
    }
    setTimeOutHandle(setTimeout(() => {
      saveSceneState()
      setTimeOutHandle(null);
      console.log('saved state to indexedDB.');
      
    }, 3000));
  }
  function saveSceneState(){        
    let pasr = mainScene.toJSON()

    pasr.cameraPosition = mainCamera.position.toArray(); 
    if(chosenLayer)pasr.chosenLayer = chosenLayer.uuid
    else{
      pasr.chosenLayer = undefined
    }
    if(effectsNames?.length ?? 0 > 0)pasr.effectsNames = effectsNames;
    const tx = db.transaction("states", "readwrite");
    const store = tx.objectStore("states");     
    const putRequest = store.put(pasr,0);
    if(settings?.autoscene == "true"){
      connectToBridge()
    }
}
}

function saveBuffer(data,downloadFileName){
    const blob = new Blob([data], {
    type: 'application/octet-stream'
  })
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a')
    a.href = url
    a.download = downloadFileName
    a.click()
    URL.revokeObjectURL(url)
}
