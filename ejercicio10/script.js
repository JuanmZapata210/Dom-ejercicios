const btnRojo = document.getElementById("btnRojo");
const btnAmarillo = document.getElementById("btnAmarillo")
const bntVerde = document.getElementById("btnVerde")
const estado = document.getElementById("estado")

function apagarTodos() {
  btnRojo.style.backgroundColor = "";
  btnAmarillo.style.backgroundColor = "";
  bntVerde.style.backgroundColor = "";
}

btnRojo.addEventListener('click', function(){
  apagarTodos()
  btnRojo.style.backgroundColor = "red"
  estado.textContent = "Detente"
  
})
btnAmarillo.addEventListener('click', function(){
  apagarTodos()
  btnAmarillo.style.backgroundColor = "gold"
  estado.textContent = "Precaucion"
})
bntVerde.addEventListener('click', function(){
  apagarTodos()
  bntVerde.style.backgroundColor = "green"
  estado.textContent = "Puede avanzar"
})