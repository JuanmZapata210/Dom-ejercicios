const imagenPrincipal = document.getElementById("imagenPrincipal");
const tituloImagen = document.getElementById("tituloImagen");
const miniaturas = document.querySelectorAll(".mini");

miniaturas.forEach((mini) => {
  mini.addEventListener("click", () => {
    imagenPrincipal.src = mini.src;
    tituloImagen.textContent = mini.dataset.titulo;
  });
});