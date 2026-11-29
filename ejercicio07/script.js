const input = document.querySelector("input")
const mensaje = document.querySelector("#mensaje")

input.addEventListener('input', function () {
    if (input.value.length <= 6 && input.value.length > 0) {
        mensaje.style.color = "red"
        mensaje.textContent = "Contraseña muy corta"
    } else if (input.value.length > 6 && input.value.length <= 9) {
        mensaje.style.color = "gold"
        mensaje.textContent = "Contraseña aceptable"
    } else if (input.value.length > 9) {
        mensaje.style.color = "green"
        mensaje.textContent = "Contraseña fuerte"

    } else {
        mensaje.textContent = ""

    }
})