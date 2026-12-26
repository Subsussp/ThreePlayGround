
  export default function createColorInput(color){
    let colorInput = document.createElement('input')
    colorInput.className = 'Color'
    colorInput.type = "Color"
    colorInput.value = color
    return colorInput
  }