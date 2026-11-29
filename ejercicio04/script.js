const tarjeta = document.getElementById("tarjeta")
const colores = document.getElementById("colores")
const azul = document.getElementById("azul")
const verde = document.getElementById("verde")
const amarillo = document.getElementById("amarillo")
const rosa = document.getElementById("rosa")
tarjeta.style.backgroundColor = String(colores.value)
colores.addEventListener('change', function (){
  if(colores.value=="azul"){
    tarjeta.style.backgroundColor = "blue"
  }
  if(colores.value=="verde"){
    tarjeta.style.backgroundColor = "green"
  }
  if(colores.value == "amarillo"){
    tarjeta.style.backgroundColor = "gold"
  }
  if(colores.value == "rosa"){
    tarjeta.style.backgroundColor = "pink"
  }
})