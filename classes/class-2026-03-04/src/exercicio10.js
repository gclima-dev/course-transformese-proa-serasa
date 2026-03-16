// Exercício 10: Faça um algoritmo que leia a idade de uma pessoa expressa em anos, meses e dias, e escreva a idade dessa pessoa expressa apenas em dias. Considerar ano com 365 dias e mês com 30 dias.

alert("Converter idade de anos para dias");

let idadeAnos = parseInt(prompt("Informe quantos anos você tem: "));

let meses = parseInt(prompt("Informe quantos mêses se passaram desde o seu último aniversário: "));

let dias = parseInt(prompt("Informe quantos dias se passaram desde que completou mais um mês após seu aniversário: "));

let idadeEmDias = (idadeAnos * 365) + (meses * 30) + dias;

alert(`Sua idade em dias é de ${idadeEmDias} dias.`)