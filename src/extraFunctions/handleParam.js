import numberInputValueControl from "./numberInputValueControl"

export default function handleParam(effect,param,panel,uniform){
    
    let value = (uniform ? effect.uniforms[param].value :effect[param]) 
    let row = createRow(param)
    let keyElement = createKeyElement(param)
    row.append(keyElement)
    // console.log(typeof value);
    
    if(typeof value  === 'number'){
        let parameter = createNumberInput(value)

        parameter.addEventListener("mousedown",(e)=>{
          initialMouseXPosition = e.clientX
          initialMouseYPosition = e.clientY
          
          window.addEventListener("mousemove",parameterHandleMovement)
          window.addEventListener('mouseup',(e)=>{
            window.removeEventListener('mousemove',parameterHandleMovement)
        })
        })
        parameter.addEventListener('input',(e)=>{          
          if (uniform) {
            effect.uniforms[param].value = +e.target.value
          } else {
            effect[param] = +e.target.value
          }
        })
        function parameterHandleMovement(event){
          let Xmulti = event.clientX - initialMouseXPosition 
          let Ymulti = initialMouseYPosition - event.clientY
          initialMouseXPosition = event.clientX 
          initialMouseYPosition = event.clientY
          numberInputValueControl(event,parameter,0.020, 0.000, 999999999,'',Xmulti,Ymulti)
          if (uniform) {
            effect.uniforms[param].value = +parameter.value
          } else {
            effect[param] = +parameter.value
          }

        }
        row.append(parameter)
    }else if(typeof value  === 'boolean'){
      let boolen = createCheckBoxContainer(effect,param,'')
      row.append(boolen)
    }else if(typeof value === 'object'){      
      if(value?.isVector2){
        let x = createNumberInput(value.x)        
        let y = createNumberInput(value.y)        
        x.addEventListener('input',(e)=>{
          if (uniform) {
            effect.uniforms[param].value.x = +x.value
          } else {
            effect[param].x = +x.value
          }

        })
        function xHandler(event) {
          let Xmulti = event.clientX - initialMouseXPosition 
          let Ymulti = initialMouseYPosition - event.clientY
          initialMouseXPosition = event.clientX 
          initialMouseYPosition = event.clientY
          numberInputValueControl(event,x,0.0020, -99999 , 99999999,'',Xmulti,Ymulti)     
          if (uniform) {
            effect.uniforms[param].value.x = +x.value
          } else {
            effect[param].x = +x.value
          }
        }
        x.addEventListener('mousedown',(event)=>{
          initialMouseXPosition = event.clientX 
          initialMouseYPosition = event.clientY
          window.addEventListener("mousemove",xHandler)
          window.addEventListener('mouseup',(e)=>{
            window.removeEventListener('mousemove',xHandler)
        })
        })
        if  (uniform) {
          x.value = +effect.uniforms[param].value.x 
        } else {
            x.value = +effect[param].x 
        }
        y.addEventListener('input',(e)=>{
          if (uniform) {
            effect.uniforms[param].value.y = +y.value
          } else {
            effect[param].y = +y.value
          }

        })
        function yHandler(event) {
          let Xmulti = event.clientX - initialMouseXPosition 
          let Ymulti = initialMouseYPosition - event.clientY
          initialMouseXPosition = event.clientX 
          initialMouseYPosition = event.clientY
          numberInputValueControl(event,y,0.0020, -99999 , 99999999,'',Xmulti,Ymulti)     
          if (uniform) {
            effect.uniforms[param].value.y = +y.value
          } else {
            effect[param].y = +y.value
          }
        }
        y.addEventListener('mousedown',(event)=>{
          initialMouseXPosition = event.clientX 
          initialMouseYPosition = event.clientY
          window.addEventListener("mousemove",yHandler)
          window.addEventListener('mouseup',(e)=>{
            window.removeEventListener('mousemove',yHandler)
        })
        })
        if  (uniform) {
          y.value = +effect.uniforms[param].value.y
        } else {
            y.value = +effect[param].y
        }

         row.append(x,y)
      }
    }
    panel.append(row)

  }