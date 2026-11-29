const input = document.querySelector("input")
const lista = document.querySelector("#lista")
const form = document.querySelector("form")

form.addEventListener('submit', (e) => {
    e.preventDefault()
    if (input.value) {
        lista.innerHTML += `<li>${input.value}</li>`
    }
    input.value = ""
})