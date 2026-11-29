const numero = document.getElementById("numero")
const boton = document.getElementById("sumador")
const reiniciar = document.getElementById("reiniciar")
let cont = 0
boton.addEventListener('click', function(){

    numero.textContent = ++cont
})
reiniciar.addEventListener('click', function(){
    numero.textContent = cont = 0

})