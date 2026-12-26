export default  function createInfoDisplaySpan(thingValue,Vvalue){
    let div = document.createElement('div')
    div.className = "DisplayDiv"
    let thing = document.createElement('div')
    thing.style.width = '60px'
    thing.innerText = thingValue
    let value = document.createElement('div')
    value.innerText = Vvalue
    div.append(thing,value)
    return div
  }