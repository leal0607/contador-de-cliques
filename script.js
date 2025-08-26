let contador = 0;

const botao = document.getElementById("botaoClique");
const displayContador = document.getElementById("contador");

botao.addEventListener("click", function () {
  contador++;
  displayContador.textContent = contador;
});

const botaoReiniciar = document.getElementById("botaoReiniciar");

botaoReiniciar.addEventListener("click", function () {
  contador = 0;
  displayContador.textContent = contador;
});
