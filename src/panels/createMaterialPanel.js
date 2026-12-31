import createRow from "../customHtmlElements/createRow.js"
import createKeyElement from "../customHtmlElements/createKeyElement.js"
import createSettingSelect from "../extraFunctions/createSettingSelect.js"
import {materialProperties} from "../vars/materialProperties.js"
import {materials} from "../vars/materials.js";
import appendMaterialParameters from "../extraFunctions/appendMaterialParameters.js";
import createCustomButtonElement from "../customHtmlElements/createCustomButtonElement.js"

import * as THREE from "three"

const arrayOfMaterialNames = Object.keys(materialProperties)

export default function createMaterialPanel(object,panelContainer){
let panel = document.createElement('div')
panel.id = 'materialPanel'
let material;
let indexOfMaterial;
if(Array.isArray(object.material)){
    if(object.material.length > 0){        
        let row = createRow('Slot')
        let keyElement = createKeyElement('Slot')
        let slotSelect = createSettingSelect()
        slotSelect.style.textTransform = 'none'
        slotSelect.innerText = 1 + '. Material'
        slotSelect.value = 0
        indexOfMaterial = 0;
        material = object.material[0]
        object.material.forEach((material,i)=>{
            let option = document.createElement('option')
            option.innerText = (i + 1) + '. Material'
            option.value = (i)

            slotSelect.append(option);
        })
        slotSelect.addEventListener('change',(event)=>{
            material = object.material[+slotSelect.value]
            indexOfMaterial = slotSelect.value;
            typeSelect.value = arrayOfMaterialNames.indexOf(material.type)
            document.querySelectorAll('.removeable').forEach((child)=>child.remove())
            appendMaterialParameters(object.material[indexOfMaterial],panel,true)

        })
        row.append(keyElement,slotSelect)
        panel.append(row)
    }
}else{
    material = object.material
}

let row = createRow('materialType')
let keyElement = createKeyElement('type')
let typeSelect = createSettingSelect()
let reset = createCustomButtonElement('reset')

typeSelect.style.textTransform = 'none'
arrayOfMaterialNames.forEach((materialName,i)=>{
    let option = document.createElement('option')
    option.innerText = materialName
    const materialType = materials[materialName];
    option.value = i

    const objectType = {
    Sprite: "Sprite",
    Line: "Line",
    LineSegments: "Line",
    Points: "Points"
    }[object.type];

    if (!materialType?.Line && !materialType?.Sprite && !materialType?.Points) {
        typeSelect.append(option);
    }
    else if (materialType?.[objectType]) {
        typeSelect.append(option);
    }
    if(material)
    if(materialName == material.type){
        typeSelect.value = i
    }
})
typeSelect.addEventListener('change',(event)=>{    
    if(indexOfMaterial)object.material[indexOfMaterial] = new THREE[arrayOfMaterialNames[typeSelect.value]]
    else{object.material = new THREE[arrayOfMaterialNames[typeSelect.value]]}
    document.querySelectorAll('.removeable').forEach((child)=>child.remove())
    appendMaterialParameters(indexOfMaterial ? object.material[indexOfMaterial] : object.material,panel,true)
    panel.append(reset)
})
reset.addEventListener('click',(e)=>{
    if(indexOfMaterial)object.material[indexOfMaterial] = new THREE[arrayOfMaterialNames[typeSelect.value]]
    else{object.material = new THREE[arrayOfMaterialNames[typeSelect.value]]}
    document.querySelectorAll('.removeable').forEach((child)=>child.remove())
    appendMaterialParameters(indexOfMaterial ? object.material[indexOfMaterial] : object.material,panel,true)
    panel.append(reset)

})

row.append(keyElement,typeSelect)
panel.append(row)
appendMaterialParameters(material,panel,false)
panel.append(reset)

panelContainer.appendChild(panel)
}