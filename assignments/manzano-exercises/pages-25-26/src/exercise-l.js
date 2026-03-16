// Elaborar um programa que efetue a leitura de três valores (A, B e C) e apresente como resultado final à soma dos quadrados dos três valores lidos.

alert('Programa que lê 3 valores inseridos pelo usuário, processa os quadrados de cada valor, processa a soma desses quadrados e imprima o resultado.');

let A = Number(prompt('Digite o valor de A:'));

let B = Number(prompt('Digite o valor de B:'));

let C = Number(prompt('Digite o valor de C:'));

const quadradoA = A**2;

const quadradoB = B**2;

const quadradoC = C**2;

const resultado = quadradoA + quadradoB + quadradoC;

alert(`O resultado da soma de ${quadradoA}, ${quadradoB} e ${quadradoC} é: ${resultado}.`);