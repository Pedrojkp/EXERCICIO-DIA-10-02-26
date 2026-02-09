function verificarNota() {
    let nota = document.getElementById("nota").value;

    if (nota === "") {
        document.getElementById("resultado").innerText = "Digite uma nota!";
        return;
    }

    nota = Number(nota);
    let resultado = "";

    if (nota >= 7) {
        resultado = "Aprovado";
    } else if (nota >= 5 && nota <= 6) {
        resultado = "Recuperação";
    } else {
        resultado = "Reprovado";
    }

    document.getElementById("resultado").innerText = resultado;
}
