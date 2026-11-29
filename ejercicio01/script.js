const nombre = document.getElementById("nombre")
const boton = document.getElementById("boton")
const parrafo = document.getElementById("parrafo")

boton.addEventListener('click', function () {
    if (nombre.value) {
        parrafo.textContent = `Hola, ¡${nombre.value}! Bienvenido `
    }
})