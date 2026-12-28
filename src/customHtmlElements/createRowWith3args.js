import createRow from './createRow.js';
import createKeyElement from "./createKeyElement.js";
import createNumberInput from "./createNumberInput.js";
import {initialMouseXPosition,setInitialMouseXPosition} from "../vars/initialMouseXPosition.js"
import {initialMouseYPosition,setInitialMouseYPosition} from "../vars/initialMouseYPosition.js"
import numberInputValueControl from "../extraFunctions/numberInputValueControl.js"
import changeObjectTransformValueBasedOnMouseDrag from "../extraFunctions/changeObjectTransformValueBasedOnMouseDrag.js"
import changeObjectValue from "../extraFunctions/changeObjectValue.js"
export default function createRowWith3args(object,ObjectArgsValue,parent,key,offset,selectionBox,TC){
    let row = createRow(key)
    let keyElement = createKeyElement(key)
    let firstArg = createNumberInput(key == 'rotation' ? (ObjectArgsValue[0] * 180 / Math.PI).toFixed(2) +  '°': ObjectArgsValue[0].toFixed(3))
    let secondArg = createNumberInput(key == 'rotation' ? (ObjectArgsValue[1] * 180 / Math.PI).toFixed(2) +  '°': ObjectArgsValue[1].toFixed(3))
    let thirdArg = createNumberInput(key == 'rotation' ? (ObjectArgsValue[2] * 180 / Math.PI).toFixed(2) +  '°': ObjectArgsValue[2].toFixed(3))
    const mouseFirstArgHandler = (event) => {
      let Xmulti = event.clientX - initialMouseXPosition 
      let Ymulti = initialMouseYPosition - event.clientY
     setInitialMouseXPosition(event.clientX) 
      setInitialMouseYPosition(event.clientY)
      numberInputValueControl(event,firstArg,offset, null, null,key,Xmulti,Ymulti)
      changeObjectTransformValueBasedOnMouseDrag(event,'x',firstArg,object,key,selectionBox,TC);
    };
    const mouseSecondArgHandler = (event) => {
      let Xmulti = event.clientX - initialMouseXPosition 
      let Ymulti = initialMouseYPosition - event.clientY
     setInitialMouseXPosition(event.clientX) 
      setInitialMouseYPosition(event.clientY)
      numberInputValueControl(event,secondArg,offset, null, null,key,Xmulti,Ymulti)
      changeObjectTransformValueBasedOnMouseDrag(event,'y',secondArg,object,key,selectionBox,TC);
    };
    const mouseThirdArgHandler = (event) => {
      let Xmulti = event.clientX - initialMouseXPosition 
      let Ymulti = initialMouseYPosition - event.clientY
     setInitialMouseXPosition(event.clientX) 
      setInitialMouseYPosition(event.clientY)
      numberInputValueControl(event,thirdArg,offset, null, null,key,Xmulti,Ymulti)
      changeObjectTransformValueBasedOnMouseDrag(event,'z',thirdArg,object,key,selectionBox,TC);
  };
    firstArg.addEventListener("mousedown",(e)=>{
     setInitialMouseXPosition(e.clientX);
      setInitialMouseYPosition(e.clientY
   )   
      window.addEventListener("mousemove",mouseFirstArgHandler)
      window.addEventListener('mouseup',(e)=>{
        window.removeEventListener('mousemove',mouseFirstArgHandler)
    })
    })
    secondArg.addEventListener("mousedown",(e)=>{
     setInitialMouseXPosition(e.clientX);
    setInitialMouseYPosition(e.clientY
   )   
      window.addEventListener("mousemove",mouseSecondArgHandler)
      
      window.addEventListener('mouseup',(e)=>{
        window.removeEventListener('mousemove',mouseSecondArgHandler)
    })
    })
    thirdArg.addEventListener("mousedown",(e)=>{
     setInitialMouseXPosition(e.clientX);
     setInitialMouseYPosition(e.clientY
   )   
      window.addEventListener("mousemove",mouseThirdArgHandler)
      window.addEventListener('mouseup',(e)=>{
        window.removeEventListener('mousemove',mouseThirdArgHandler)
    })
    })

    firstArg.addEventListener('input',(e)=>{
    if(key != "rotation" ){
        object[key]['set'+ 'x'.toUpperCase()](+e.target.value)
      }else{
        object[key]['x'] = +(e.target.value.replace('°','')) / 180 * Math.PI 
      }
      selectionBox.update()
    })
    secondArg.addEventListener('input',(e)=>{
      if(key != "rotation" ){
        object[key]['set'+ 'y'.toUpperCase()](+e.target.value)
      }else{
        object[key]['y'] = +(e.target.value.replace('°','')) / 180 * Math.PI 
      }
      selectionBox.update()
    })
    thirdArg.addEventListener('input',(e)=>{
      if(key != "rotation" ){
        object[key]['set'+ 'z'.toUpperCase()](+e.target.value)
      }else{
        object[key]['z'] = +(e.target.value.replace('°','')) / 180 * Math.PI 
      }
      selectionBox.update()
    })
    row.append(keyElement,firstArg,secondArg,thirdArg)
    parent.appendChild(row)
  }