const form = document.querySelector("form")
const mensaje = document.querySelector("#mensaje")
const input = document.getElementById("input")

form.addEventListener('submit', (e)=>{
    e.preventDefault()
    mensaje.textContent = input.value
    input.value = ""
})