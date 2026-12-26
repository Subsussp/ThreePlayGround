export default function createNumberInput(number) {
    let numberInput = document.createElement('input')
    numberInput.className = 'Number'
    numberInput.value = number
    numberInput.addEventListener('keydown',(e)=>{
      e.stopPropagation()
    })
    return numberInput
  }