export default  function createCustomText(innerText) {
    let text = document.createElement('span')
    text.innerText = innerText
    text.style.fontWeight = '300'
    text.style.fontSize = '12px'
    text.style.fontFamily = "American Typewriter"
    return text
  }