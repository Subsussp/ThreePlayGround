export default function createKeyElement(key,className){
    let keyElement = document.createElement('div')
    if(className)keyElement.className = 'Text ' + className
    else{keyElement.className = 'Text'}
    keyElement.innerHTML = key[0].toUpperCase() + key.slice(1) 
    return keyElement
  }