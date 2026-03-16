//Exercício 09: Escreva um algoritmo que leia as dimensões de um triângulo (base e altura), calcule e escreva a área de um triângulo.

alert("Calcular Área de um Trapézio");

let = baseMaior = parseFloat(prompt("Informe o valor da base maior: "));

let baseMenor = parseFloat(prompt("Informe o valor da base menor: "));

let altura = parseFloat(prompt("Informe o valor da altura: "))

let resultado = ((baseMaior + baseMenor) * altura)/2;

alert(`O resultado da área do trapézio de base maior${baseMaior}, base menor ${baseMenor} e altura ${altura} é: ${resultado}`);