//Elaborar um programa que efetue a leitura de três valores (A,B e C) e apresente como resultado final o quadrado da soma dos três valores lidos.

alert('Programa que lê 3 valores inseridos pelo usuário, processa a soma dos 3 valores e processa o quadrado da soma dos 3 valores e imprima o resultado.');

let A = Number(prompt('Insira o valor de A:'));

let B = Number(prompt('Insira o valor de B:'));

let C = Number(prompt('Insira o valor de C:'));

const resultado = (A + B + C)**2;

alert(`O quadrado da soma entre ${A}, ${B} e ${C} é: ${resultado}.`);