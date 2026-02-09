function processarFrase() {
    let frase = document.getElementById("frase").value;


    let palavras = frase.trim().split(" ");

    let quantidade = palavras.length;
    let maiuscula = frase.toUpperCase();
    let minuscula = frase.toLowerCase();

    document.getElementById("resultado").innerHTML =
        "Quantidade de palavras: " + quantidade + "<br>" +
        "Maiúsculas: " + maiuscula + "<br>" +
        "Minúsculas: " + minuscula;

        //JAVA

        // O (getElemntById) seleciona o texto digitado.
        // O ( split("") ) separa as frase em palavras.
        // O *toUpperCaase e o toLowerCase* transforma a letra em maiúscula e minúscula.
        // O innerHTML mostra o resultado.

        //HTML

        // O input  e onde vai ser digitado a frase
        // O button chama aa função ( processarFrase() )
        // <script src="exerc2"></script> para ligar o java com o html
        
}