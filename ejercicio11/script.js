const nombre = document.getElementById("nombre")
const correo = document.getElementById("correo")
const edad = document.getElementById("edad")
const form = document.querySelector("form")
const errorNombre = document.getElementById("errorNombre")
const errorCorreo = document.getElementById("errorCorreo")
const errorEdad = document.getElementById("errorEdad")
const mensaje = document.getElementById("mensaje") 

form.addEventListener('submit', (e) => {
  e.preventDefault()
  let esValido = true
  if (nombre.value.trim() === "") {
    errorNombre.textContent = "Ingrese el nombre"
    esValido = false
  } else {
    errorNombre.textContent = ""
  }
  if (correo.value.trim() === "" || !correo.value.includes("@")) {
    errorCorreo.textContent = "Escribe un correo válido"
    esValido = false
  } else {
    errorCorreo.textContent = ""
  }
  if (edad.value === "" || edad.value < 18) {
    errorEdad.textContent = "Debes tener 18 años o más"
    esValido = false
  } else {
    errorEdad.textContent = ""
  }
  if (esValido) {
    mensaje.textContent = "Registro completado correctamente"
    form.reset()
  } else {
    mensaje.textContent = ""
  }
})