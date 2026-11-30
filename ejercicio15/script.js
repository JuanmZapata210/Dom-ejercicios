const form = document.querySelector("form")
const nombre = document.getElementById("nombre")
const presupuesto = document.getElementById("presupuesto")
const valor = document.getElementById("valor")
const lista = document.getElementById("lista")
const resumen = document.getElementById("resumen")
const mensaje = document.getElementById("mensaje")
let totalGastado = 0
form.addEventListener('submit', (e) => {
  e.preventDefault()
  if (valor.value && presupuesto.value && nombre.value) {
    presupuesto.disabled = true
    const restante = Gastado(Number(presupuesto.value), Number(valor.value))
    lista.innerHTML += `<li>${nombre.value}: $${valor.value}</li>`
    resumen.textContent = `El resumen de su compra es: Su presupuesto inicial: $${presupuesto.value}, Total gastado: $${totalGastado}, Su valor restante es: $${restante}`
    nombre.value = ""
    valor.value = ""
  }
})
function Gastado(pres, val) {
  totalGastado += val 
  const restante = pres - totalGastado
  return restante
}