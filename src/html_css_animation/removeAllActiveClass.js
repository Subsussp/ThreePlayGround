export default function removeAllActiveClass(){
  document.querySelectorAll('.layerActive').forEach((e)=>{
    e.classList.remove('layerActive')
  })
}
