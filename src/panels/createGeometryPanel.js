import createRow from "../customHtmlElements/createRow.js"
import createKeyElement from "../customHtmlElements/createKeyElement.js"
import createCustomButtonElement from "../customHtmlElements/createCustomButtonElement.js"
import createTextInput from "../customHtmlElements/createTextInput.js"
import createInfoDisplaySpan from "../customHtmlElements/createInfoDisplaySpan.js"
import createNumberInput from "../customHtmlElements/createNumberInput.js"
import numberInputValueControl from "../extraFunctions/numberInputValueControl.js"
import {initialMouseXPosition,setInitialMouseXPosition} from "../vars/initialMouseXPosition.js"
import {initialMouseYPosition,setInitialMouseYPosition} from "../vars/initialMouseYPosition.js"

import { VertexNormalsHelper } from 'three/addons/helpers/VertexNormalsHelper.js';

import * as THREE from "three"
import createCustomText from "../customHtmlElements/createCustomText.js"

export default function createGeometryPanel(object,panelContainer,mainScene){
let vertexNormalsHelper;
let panel = document.createElement('div')
let divForButtons = document.createElement('div')
let computeTangents = createCustomButtonElement('compute Tangents')
let computeVertexNormals = createCustomButtonElement('compute Vertex Normals')
let center = createCustomButtonElement('center')
let divForToNonIndex = document.createElement('div')
let toNonIndex;
let showVertexNormals = createCustomButtonElement('show Vertex Normals')
let Row = createRow('attribute')
let attributes = createKeyElement('attributes (points)')
let divForAttributes = document.createElement('div')
let spanForDisplay = createInfoDisplaySpan('index',object.geometry?.index?.count ?? 'Non Indexed')
let spanForDisplay1 = createInfoDisplaySpan('position',object.geometry?.attributes?.position?.count ?? 0)
let spanForDisplay2 = createInfoDisplaySpan('normal',object.geometry?.attributes?.normal?.count?? 0)
let spanForDisplay3 = createInfoDisplaySpan('uv',object.geometry?.attributes?.uv?.count ?? 0)

divForAttributes.style.display = 'flex'
divForAttributes.style.flexDirection = 'column'
divForAttributes.style.gap = '6px'
divForButtons.style.marginLeft = '140px'
divForToNonIndex.style.marginLeft = '140px'
let firstTime = true;
let toggle = true;
divForAttributes.append(spanForDisplay,spanForDisplay1,spanForDisplay2,spanForDisplay3)
computeTangents.addEventListener('click',(e)=>{      
    object.geometry.computeTangents()
})
computeVertexNormals.addEventListener('click',(e)=>{
    object.geometry.computeVertexNormals()
})
center.addEventListener('click',(e)=>{
    object.geometry.center()
})

showVertexNormals.addEventListener('click',(e)=>{
    if(firstTime){
    firstTime = false
    vertexNormalsHelper = new VertexNormalsHelper(object, 1);
    vertexNormalsHelper.userData.isVertexNormalsHelper = true
    vertexNormalsHelper.userData.skip = true
    mainScene.add(vertexNormalsHelper)
    object.userData.vertexNormalsHelper = vertexNormalsHelper.uuid
    }
    vertexNormalsHelper.visible = toggle
    toggle = !toggle
})
panel.id = 'geometryPanel'
// type
let row = createRow('name')
let keyElement = createKeyElement('type')
let TextInput = createTextInput()
TextInput.value = object.geometry['type']
TextInput.addEventListener('keydown',(e)=>{
    e.stopPropagation()
})
TextInput.addEventListener('input',(e)=>{
    object.geometry['type'] = e.target.value
    chosenLayer['type'] = e.target.value
    layerContainer.querySelector(`[data-uuid="${chosenLayer.uuid}"] #LayerName`).innerHTML = object.geometry['type']
})
row.append(keyElement,TextInput)
panel.appendChild(row)

let properties = object.geometry.parameters
if(properties){
    Object.keys(properties).forEach((key)=>{
        let row = createRow(key)
        let keyElement = createKeyElement(key)
    if(object.geometry.type == 'TextGeometry'){
    // !todo
    }else if(object.geometry.type == 'idk'){
    // !todo
    }else{

        let numberInput = createNumberInput(object.geometry.parameters[key])
        function GeometryParamsMouseMovementHandler(event){
            let Xmulti = event.clientX - initialMouseXPosition 
            let Ymulti = initialMouseYPosition - event.clientY
            setInitialMouseXPosition(event.clientX); 
            setInitialMouseYPosition(event.clientY);
            numberInputValueControl(event,numberInput,key.includes('Segments') ? 1 :0.020,key.includes('Segments') ? 1 :0.0,1000,key,Xmulti,Ymulti,key.includes('Segments') ? 0 : undefined)
            properties[key] = numberInput.value
            object.geometry = new THREE[object.geometry.type](...Object.values(properties))
        }
        numberInput.addEventListener('mousedown',(e)=>{
            setInitialMouseXPosition(e.clientX
    );     setInitialMouseYPosition(e.clientY
    );     window.addEventListener("mousemove",GeometryParamsMouseMovementHandler)
            window.addEventListener('mouseup',(e)=>{
            window.removeEventListener('mousemove',GeometryParamsMouseMovementHandler)
        })})
        row.append(keyElement,numberInput)
    }

        panel.appendChild(row)
    })
}
if(object.geometry?.index){
    toNonIndex = createCustomButtonElement('to_Non_Indexed')
    toNonIndex.addEventListener('click',(e)=>{
    object.geometry = object.geometry.toNonIndexed()
    Row.remove()
    divForToNonIndex.remove()
    let spanForDisplayVertex = createInfoDisplaySpan('vertex',object.geometry.attributes.position.count)
    divForAttributes.innerHTML = ''
    divForAttributes.append(spanForDisplayVertex)
    Row.append(attributes,divForAttributes)
    panel.appendChild(Row)
})
}
divForButtons.append(computeTangents,computeVertexNormals,center)
if(object.geometry?.index)divForToNonIndex.append(toNonIndex,showVertexNormals)
else{divForToNonIndex.append(showVertexNormals)}
Row.append(attributes,divForAttributes)
panel.appendChild(divForButtons)
panel.appendChild(Row)
panel.appendChild(divForToNonIndex)
panelContainer.appendChild(panel)
}