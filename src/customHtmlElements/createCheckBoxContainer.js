import createCheckBoxInput from "./createCheckBoxInput.js"
export default function createCheckBoxContainer(object,key,text){
    let container = document.createElement('div')
    let label = document.createElement('span')
    label.innerText = text
    label.id = "extraInfo"
    let box = createCheckBoxInput(object,key)
    container.append(box,label)
    return container
  }