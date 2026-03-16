// Exercicio 03: O usuário vai informar 2 valores e será efetuada sua divisão.
alert("Calculadora de Divisão")


let valor01 = parseFloat(prompt("Informe o primeiro valor para efetuar a divisão: "));

let valor02 = parseFloat(prompt("Informe o segundo valor para efetuar a divisão: "));

let resultado;

if (valor02 === 0) {
    alert("Não é possível dividir por 0, insira valores válidos.");
} else {
    resultado = (valor01 / valor02);
}

alert("O resultado da divisão " + valor01 + " / " + valor02 + " é: " + resultado);