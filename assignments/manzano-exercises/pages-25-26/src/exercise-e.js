// Exercise E) Efetuar o cálculo e a apresentação do valor de uma prestação em atraso, utilizando a fórmula PRESTACAO <-- VALOR + (VALOR * TAXA/100) * TEMPO).

alert('Cálculo e apresentação do calor de uma prestação em atraso');

let valor = Number(prompt('Digite o valor da prestação em R$:'));

let taxa = Number(prompt('Digite o valor da taxa em %:'));

let tempo = Number(prompt('Digite o o tempo de atraso da prestação em mêses:'));

const resultado = valor + (valor * taxa / 100) * tempo;

alert(`O valor a ser pago da prestação de valor R$${valor} com atraso de ${tempo} mêses e taxa de ${taxa}% é: R$${resultado}`);