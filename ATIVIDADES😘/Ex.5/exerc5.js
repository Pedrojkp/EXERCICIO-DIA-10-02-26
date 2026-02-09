let numeroSorteado =
Math.floor(Math.random() * 10) + 1;

function jogar() {
    letpalpite =
Number (document.getElementById("palpite").value);
      let resultado = "";

      if (palpite === numeroSorteado) {
        resultado = "Você acerto";
      } else {
        resultado = "Você errou. O número era :" + numeroSorteado;
      }

      document.getElementById("resultado").innerText = resultado;
}