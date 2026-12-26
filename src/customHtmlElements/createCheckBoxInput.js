export default function createCheckBoxInput(object,key){
    let box = document.createElement('input')
    box.className = 'checkbox'
    box.type = 'checkbox'
    box.checked = object[key]
    box.addEventListener('change',(e)=>{    
      object[key] = e.target.checked 
    })
    return box
  }