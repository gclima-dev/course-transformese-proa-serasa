// Exercise C) Calcular e apresentar o valor do volume de uma lata de óleo, utilizando a fórmula: Volume <-- PI * Raio² * Altura.

alert('Cálculo de volume de lata de óleo')

let raio = Number(prompt('Digite o raio da lata de óleo em centímetros:'));

let altura = Number(prompt('Digite a altura da lata de óleo em centímetros:'));

const resultado = 3.14 * raio**2 * altura;

alert (`O volume da lata de óleo com raio ${raio} centímetros e altura ${altura} centímetros é igual a: ${resultado} milímitros`);