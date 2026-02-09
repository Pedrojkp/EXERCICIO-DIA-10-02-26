function exerc1() {

let numeros =  [2, 4, 6, 8, 10];

let soma = 0;
let maior = numeros[0];
let menor = numeros[0];

 for ( let i = 0; i < numeros.length; i++){
        soma += numeros [i];

        if (numeros[i] > maior){
            maior = numeros[i];
        }

          if (numeros[i] < menor){
            menor = numeros[i];
        }
    }
        let media = soma / numeros.length;

document.getElementById("maior").innerText= "O maior valor do vetor é:" + maior;
document.getElementById("menor").innerText= "O menor valor do vetor é:" + menor;
document.getElementById("soma").innerText= "A soma valor do vetor é:" + soma;
}