import createRow from "../customHtmlElements/createRow.js"
import createKeyElement from "../customHtmlElements/createKeyElement.js"
import createNumberInput from "../customHtmlElements/createNumberInput.js"
import createCheckBoxInput from "../customHtmlElements/createCheckBoxInput.js"
import createSettingSelect from "./createSettingSelect.js"
import {materialProperties} from "../vars/materialProperties.js"
import createColorInput from "../customHtmlElements/createColorInput.js"
import {initialMouseXPosition,setInitialMouseXPosition} from "../vars/initialMouseXPosition.js"
import {initialMouseYPosition,setInitialMouseYPosition} from "../vars/initialMouseYPosition.js"
import numberInputValueControl from "./numberInputValueControl.js"
import { setTimeOutHandle, timeOutHandle ,timeoutShader,setTimeoutShader} from "../vars/timeOutHandle.js"

export default function appendMaterialParameters(material,container,initialize){
    Object.entries(materialProperties[material.type]).forEach(property => {
      let propertyName = property[0]
      let objectMaterial = material
      let propValue = initialize ? property[1].value : objectMaterial[propertyName]
      let row = createRow(propertyName)
      row.classList.add('removeable')
      let keyElement = createKeyElement(propertyName)
      row.appendChild(keyElement)
      
      if(property[1].type === "color"){
        if(!initialize)propValue = '#' + propValue.getHexString()
        let color = createColorInput(propValue)
        color.addEventListener('input',(e)=>{
          objectMaterial[propertyName].set(e.target.value)
        })
         row.appendChild(color)
      }
      if(property[1].type === "number"){
        let number = createNumberInput(propValue)
        number.addEventListener('input',(e)=>{
          objectMaterial[propertyName] = +number.value
        })
        function valueHandler(event) {
          let Xmulti = event.clientX - initialMouseXPosition 
          let Ymulti = initialMouseYPosition - event.clientY
          setInitialMouseXPosition(event.clientX) 
          setInitialMouseYPosition(event.clientY)
          numberInputValueControl(event,number,0.0020, property[1].min , property[1].max,'',Xmulti,Ymulti)     
          objectMaterial[propertyName] = +number.value   
        }
        number.addEventListener('mousedown',(event)=>{
          setInitialMouseXPosition(event.clientX) 
          setInitialMouseYPosition(event.clientY)
          window.addEventListener("mousemove",valueHandler)
          window.addEventListener('mouseup',(e)=>{
            window.removeEventListener('mousemove',valueHandler)
        })
        })
        number.value = +objectMaterial[propertyName]

         row.appendChild(number)

      }
      if(property[1].type === "boolean"){
        let boolean = createCheckBoxInput(objectMaterial,property[0])
        boolean.addEventListener('input',(e)=>{
          objectMaterial[propertyName] = e.target.checked
          objectMaterial.needsUpdate = true;              

        })
        
        boolean.checked =  objectMaterial[propertyName] 
        row.appendChild(boolean)
      }
      if(property[1].type === "select"){
        let select = createSettingSelect()

        select.style.textTransform = 'none'
        Object.keys(property[1].options).forEach((optionName)=>{
          let option = document.createElement('option')
          option.innerText = optionName
          select.append(option)
        })

        select.addEventListener('change',(e)=>{
          objectMaterial[propertyName] = property[1].options[e.target.value]
        })

        select.value = Object.keys(property[1].options).find(key => property[1].options[key] === propValue);
        row.appendChild(select)
      
      }
      if(property[1].type === "texture"){
        let square = document.createElement('div')
        square.style.width = '30px'
        square.style.height = '20px'
        square.style.cursor = 'pointer'
        square.style.backgroundColor = 'white'
        square.addEventListener('click',(event)=>{
          Photo.click()
          functionAfterPhotoUpload = (url)=>{
            const loader = new THREE.TextureLoader();
            loader.load(url, (texture) => {
             objectMaterial[propertyName] = texture;
             objectMaterial.needsUpdate = true;              
              URL.revokeObjectURL(url);
            });
          }

        })
        row.appendChild(square)

      }
      if(property[1].type === "vector2"){

      }
      if(property[1].type === "vector3"){

      }
      if(property[1].type === "vector4"){

      }
      if(property[1].type === "string"){                

        let text = document.createElement('textarea')
        text.addEventListener('keydown',(e)=>{
          e.stopPropagation()   
        })
        text.addEventListener('input',(e)=>{
          e.stopPropagation()
          if(timeOutHandle){
            clearTimeout(timeOutHandle)
          }
          setTimeOutHandle(setTimeout(() => {
            objectMaterial[propertyName]= e.target.value
            objectMaterial.needsUpdate = true

          }, 1900));
          
        })
        text.innerText = objectMaterial[propertyName]
        row.appendChild(text)
        if(propertyName == "fragmentShader"){
          let previewShader = document.createElement('div')
          previewShader.innerText = "⦵"
          previewShader.style.color = "white"
          previewShader.style.width = "30px"
          previewShader.style.height = "15px"
          previewShader.style.scale = "1.5"
          previewShader.style.display = "flex"
          previewShader.style.justifyContent = "center"
          previewShader.style.alignItems = "center"
          previewShader.addEventListener('click',(e)=>{
            document.querySelectorAll(".shader-related").forEach((e)=>e.style.display = "block")
            if(!fragmentShaderPreview){
              fragmentShaderPreview = new ShaderPreview(
                document.querySelector("#shader-preview"),
                objectMaterial[propertyName]
              );
              codeEditor.setValue(objectMaterial[propertyName])
              codeEditor.setOnChange((code)=>{
                clearTimeout(timeoutShader)
                setTimeoutShader(setTimeout(() => {
                  fragmentShaderPreview.updateShader(code)
                    objectMaterial[propertyName] = code
                    objectMaterial.needsUpdate = true

                }, 400));
              });
              makeWindow(
                document.querySelector("#shader-preview"),
                fragmentShaderPreview
              );
            }
          })
          row.appendChild(previewShader)
        }
      }
      container.append(row)
    });
  }