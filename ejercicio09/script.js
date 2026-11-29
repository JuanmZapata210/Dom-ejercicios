const inputNombre = document.getElementById("inputNombre");
const inputProfesion = document.getElementById("inputProfesion");
const inputFoto = document.getElementById("inputFoto");

const cardNombre = document.getElementById("cardNombre");
const cardProfesion = document.getElementById("cardProfesion");
const cardFoto = document.getElementById("cardFoto");

inputNombre.addEventListener("input", () => {
  cardNombre.textContent = inputNombre.value;
});

inputProfesion.addEventListener("input", () => {
  cardProfesion.textContent = inputProfesion.value;
});

inputFoto.addEventListener("input", () => {
  if (inputFoto.value.trim() !== "") {
    cardFoto.src = inputFoto.value;
  }
});