import createRow from "../customHtmlElements/createRow.js"
import createKeyElement from "../customHtmlElements/createKeyElement.js"
import createCheckBoxContainer from "../customHtmlElements/createCheckBoxContainer.js"
import createTextInput from "../customHtmlElements/createTextInput.js"
import createInfoDisplaySpan from "../customHtmlElements/createInfoDisplaySpan.js"
import createRowWith3args from "../customHtmlElements/createRowWith3args.js"
import {initialMouseXPosition,setInitialMouseXPosition} from "../vars/initialMouseXPosition.js"
import {initialMouseYPosition,setInitialMouseYPosition} from "../vars/initialMouseYPosition.js"
import createSettingSelect from "../extraFunctions/createSettingSelect.js"
import * as THREE from "three"
import { cameras } from "../vars/cameras.js"
import createNumberInput from "../customHtmlElements/createNumberInput.js"
import { chosenCamera, setChosenCamera } from "../vars/chosenCamera.js";
import numberInputValueControl from "../extraFunctions/numberInputValueControl.js"
import changeObjectValue from "../extraFunctions/changeObjectValue.js"
export default function createObjectPanel(object,panelContainer,SelectionBox,TC,mainCamera,mainScene,orthoThree,layerContainer,show,chosenLayer){
    let panel = document.createElement('div')
    panel.id = 'objectPanel'  
    // name & uuid 
    let row = createRow('name')
    let keyElement = createKeyElement('name')
    let TextInput = createTextInput()
    let row1 = createRow('uuid')
    let keyElement1 = createKeyElement('uuid')
    let TextInput1 = createTextInput()
    TextInput1.disabled = true;
    TextInput1.value = object.uuid;
    row1.append(keyElement1,TextInput1)
    TextInput.value = object['name']
    TextInput.addEventListener('keydown',(e)=>{
    e.stopPropagation()
    })
    TextInput.addEventListener('input',(e)=>{
    object['name'] = e.target.value
    chosenLayer['name'] = e.target.value
    layerContainer.querySelector(`[data-uuid="${chosenLayer.uuid}"] #LayerName`).innerHTML = object['name']
    })
    row.append(keyElement,TextInput)
    panel.appendChild(row)
    // type 
    if(object?.type){
    let typeRow = createRow('type')
    let tkeyElement = createKeyElement('type')

    if(object.userData.name == "Camera"){
        panel.style.display = show ? "block" : 'none'

        function handleCameraSelection() {        
            let typeSelect = createSettingSelect()
            Object.keys(cameras).forEach((name)=>{
                let option = document.createElement('option')
                option.innerText = name
                typeSelect.appendChild(option)
            })
            typeSelect.value = object.type

            cameras[object.type].params.forEach((param)=>{
                let Row = createRow("camera"+param)
                let tkeyElement = createKeyElement(param)
                let numberinpu = createNumberInput(object[param])
                function cameraParamHandler(event){
                    let Xmulti = event.clientX - initialMouseXPosition 
                    let Ymulti = initialMouseYPosition - event.clientY
                    setInitialMouseXPosition(event.clientX); 

                    setInitialMouseYPosition(event.clientY);
                    numberInputValueControl(event,numberinpu,0.01,-99999,99999,param,Xmulti,Ymulti)
                    changeObjectValue(object,param,numberinpu)
                    object.updateProjectionMatrix()
                    }
                numberinpu.addEventListener('mousedown',(e)=>{
                    setInitialMouseXPosition(e.clientX); 
                    setInitialMouseYPosition(e.clientY); 
                    window.addEventListener("mousemove",cameraParamHandler)
                    window.addEventListener('mouseup',(e)=>{
                        window.removeEventListener('mousemove',cameraParamHandler)
                    })})

                    numberinpu.addEventListener('input',(e)=>{
                        object[param] = +e.target.value
                        object.updateProjectionMatrix()
                    })
                Row.append(tkeyElement,numberinpu)
                panel.appendChild(Row)
            })
            
            let main = mainScene.getObjectByProperty('type',"PerspectiveCamera")
            let ortho = mainScene.getObjectByProperty('type',"OrthographicCamera")
                    
            let elementLayer = layerContainer.querySelector(`[data-uuid="${object.uuid}"]`)
            typeSelect.addEventListener('change',(e)=>{
                panel.remove()
                if(e.target.value === "PerspectiveCamera"){
                    elementLayer.dataset.uuid = mainCamera.uuid
                    setChosenCamera(mainCamera)
                    createObjectPanel(main,panelContainer,SelectionBox,TC,mainCamera,mainScene,orthoThree,layerContainer,true,chosenLayer)
                }else{
                    elementLayer.dataset.uuid = orthoThree.uuid
                    setChosenCamera(orthoThree)
                    createObjectPanel(ortho,panelContainer,SelectionBox,TC,mainCamera,mainScene,orthoThree,layerContainer,true,chosenLayer)
                }
            })
            typeRow.append(tkeyElement,typeSelect)
    }
        handleCameraSelection()
    }else{
        let tTextInput = createTextInput()
        tTextInput.value = object.type
        tTextInput.disabled = true
        typeRow.append(tkeyElement,tTextInput)
    }
        panel.appendChild(typeRow)
    }


    panel.appendChild(row1)

    // position
    createRowWith3args(object,[object.position.x,object.position.y,object.position.z],panel,'position',.020,SelectionBox,TC)

    if(object?.type == 'Mesh' || object?.type == 'Group' || object?.type == 'Object3D'){  
    Object.keys(object).forEach((key)=>{    
    if(key == 'rotation'){
        createRowWith3args(object,[object.rotation.x,object.rotation.y,object.rotation.z],panel,key,1,SelectionBox,TC)
    }
    if(key == 'scale'){
        createRowWith3args(object,[object.scale.x,object.scale.y,object.scale.z],panel,key,.020 ,SelectionBox,TC )
    }
    if(key == 'castShadow'){
        let row = createRow(key)
        let keyElement = createKeyElement('shadow')
        let cast = createCheckBoxContainer(object,'castShadow','cast')
        let recieve = createCheckBoxContainer(object,'receiveShadow','recieve')
        row.append(keyElement,cast,recieve)
        panel.appendChild(row)
    }
    if(key == 'visible'){
        let row = createRow(key)
        let keyElement = createKeyElement(key)
        let boolen = createCheckBoxContainer(object,key,'')
        row.append(keyElement,boolen)
        panel.appendChild(row)
    }
    if(key == 'frustumCulled'){
        let row = createRow(key)
        let keyElement = createKeyElement(key)
        let boolen = createCheckBoxContainer(object,key,'')
        row.append(keyElement,boolen)
        panel.appendChild(row)
    }
    })
    }
    else if(object?.isLight){
    Object.keys(lightProperties[object.type]).forEach((key)=>{      
    if(lightProperties[object.type][key].type == 'color'){
        let row = createRow(key)
        let keyElement = createKeyElement(key)
        let color = createColorInput('#' + object.color.getHexString())
        color.addEventListener('input',(e)=>{
        object['color'].set(e.target.value)
        })
        row.append(keyElement,color)
        panel.appendChild(row)
    }
    if(lightProperties[object.type][key].type == 'number'){
        let row = createRow(key)
        let keyElement = createKeyElement(key)
        let number = createNumberInput(object[key].toFixed(3))
        
        function lightMouseMovementHandler(event){
        let Xmulti = event.clientX - initialMouseXPosition 
        let Ymulti = initialMouseYPosition - event.clientY
        setInitialMouseXPosition(event.clientX); 

        setInitialMouseYPosition(event.clientY);
        numberInputValueControl(event,number,lightProperties[object.type][key].step,lightProperties[object.type][key].min,lightProperties[object.type][key].max,key,Xmulti,Ymulti)
        changeObjectValue(object,key,number)

        }
        number.addEventListener('mousedown',(e)=>{
        setInitialMouseXPosition(e.clientX
    ); 
    setInitialMouseYPosition(e.clientY
    ); window.addEventListener("mousemove",lightMouseMovementHandler)
        window.addEventListener('mouseup',(e)=>{
            window.removeEventListener('mousemove',lightMouseMovementHandler)
        })})

        number.addEventListener('input',(e)=>{
            object[key] = +e.target.value

        })
        row.append(keyElement,number)
        panel.appendChild(row)
    }
    if(lightProperties[object.type][key].type == 'boolean'){        
        let row = createRow(key)
        let keyElement = createKeyElement(key == 'castShadow' ? 'Shadow' :key,)
        let boolen = createCheckBoxContainer(object,key == 'castShadow' ? 'castShadow' :key,key == 'castShadow' ? 'cast' :'')
        row.append(keyElement,boolen)
        panel.appendChild(row)
    }
    })
    }

    // Size display
    let sizeRow = createRow('Size')
    let sizeKey = createKeyElement('Size')
    let divForAttributes = document.createElement('div')
    let box3 = new THREE.Box3().setFromObject(object)
    let sizeVec = new THREE.Vector3()
    box3.getSize(sizeVec)

    let spanForDisplay = createInfoDisplaySpan('width',sizeVec.x)
    let spanForDisplay1 = createInfoDisplaySpan('height',sizeVec.y)
    let spanForDisplay2 = createInfoDisplaySpan('length',sizeVec.z)

    divForAttributes.style.display = 'flex'
    divForAttributes.style.flexDirection = 'column'
    divForAttributes.style.gap = '6px'
    divForAttributes.append(spanForDisplay,spanForDisplay1,spanForDisplay2)
    sizeRow.append(sizeKey,divForAttributes)
    panel.append(sizeRow)
    panelContainer.appendChild(panel)
}