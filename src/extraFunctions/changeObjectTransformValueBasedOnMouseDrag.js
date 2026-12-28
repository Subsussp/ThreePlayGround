 export default function changeObjectTransformValueBasedOnMouseDrag(event,valueSymbol,element,object,key,selectionBox,TC){
    
    if((object?.isLight || object?.userData?.userData?.isTarget) && object?.userData.object){    
      mainScene.getObjectByProperty('uuid', object.userData.object).update()
    }
    if(key != "rotation" ){
      object[key]['set'+ valueSymbol.toUpperCase()](+element.value)
    }else{
      object[key][valueSymbol] = +(((+(element.value.replace('°','')) / 180 * Math.PI)))
    }
    object.updateMatrixWorld(true);
    selectionBox.update()
    TC.update()  
  }