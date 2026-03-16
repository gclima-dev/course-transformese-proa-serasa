// Exercise I) Ler dois inteiros (variáveis A e B) e imprimir o resultado do quadrado da diferença do primeiro valor pelo segundo.

alert('Programa que processa a diferença entre A e B, e imprime o quadrado da diferença')

let A = Number(prompt('Digite o valor de A:'));

let B = Number(prompt('Digite o valor de B:'));

resultadoDiferenca = A - B;

resultadoDiferenca = resultadoDiferenca**2;

alert(`O resultado do quadrado da diferença entre ${A} e ${B} é: ${resultadoDiferenca}.`);