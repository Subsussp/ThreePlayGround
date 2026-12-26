 import formatNumber from "./formatNumber.js"
 export default function numberInputValueControl(event,element,offset,min,max,key,Xmulti,Ymulti,fixNum){ 
    
    if(key != "rotation"){      
      let newValue = formatNumber(+element.value + offset * (Xmulti + Ymulti),fixNum !== undefined ? fixNum : 3) 
      if(Number.isFinite(min) && Number.isFinite(max) ){
        if(min <= newValue && max >= newValue){
          element.value = newValue
        }else if(min >= newValue){          
          element.value = formatNumber(min,fixNum !== undefined ? fixNum : 3)
        }else{
          element.value = formatNumber(max,fixNum !== undefined ? fixNum : 3)
        }
      }else{
        element.value = newValue
      }
    }else{
      let newValue = (+element.value.replace('°','')+ offset * (Xmulti + Ymulti)).toFixed(fixNum !== undefined ? fixNum : 2) 
      if(Number.isFinite(min) && Number.isFinite(max) ){
        if(min <= newValue && max >= newValue){
          element.value = `${(element.value.replace('°','')+ offset * (Xmulti + Ymulti) ).toFixed(fixNum !== undefined ? fixNum : 2)}°` 
        }
      }else{
        element.value = `${(+element.value.replace('°','')+ offset * (Xmulti + Ymulti) ).toFixed(fixNum !== undefined ? fixNum : 2)}°` 
      }
    }
  }