const form = document.querySelector("form")
const boton = document.querySelector("button")
const peso = document.querySelector("#peso")
const estatura = document.querySelector("#estatura")
const mensaje = document.querySelector("#mensaje")
let imc = 0;
form.addEventListener('submit', (e)=>{
    e.preventDefault()
    imc = peso.value / (estatura.value * estatura.value);
    mensaje.textContent = `${imc}`
})