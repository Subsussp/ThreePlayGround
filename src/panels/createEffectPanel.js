import createRow from "../customHtmlElements/createRow.js"
import createKeyElement from "../customHtmlElements/createKeyElement.js"

export default function createEffectPanel(effect,panelContainer) {
    let panel = document.createElement('div')
    panel.id = 'effectPanel'
    panel.style.display = 'block'
    let row = createRow('effectType')
    let keyElement = createKeyElement('type')
    let displayedName = createCustomText(effect.name)
    displayedName.style.color = 'white'
    row.append(keyElement,displayedName)
    panel.append(row)
    
    if(changeableParameters[effect.name].uniforms){ 
      changeableParameters[effect.name].uniforms.forEach((key,i)=>{
        handleParam(effect,key,panel,true)
      })
    }else{
      changeableParameters[effect.name].forEach((param)=>handleParam(effect,param,panel))
    }
    panelContainer.appendChild(panel)
  }