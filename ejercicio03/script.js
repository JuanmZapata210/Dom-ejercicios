const palabra = document.getElementById("palabra")
const espejo = document.getElementById("espejo")

palabra.addEventListener('input', function(){
    espejo.textContent = palabra.value
})