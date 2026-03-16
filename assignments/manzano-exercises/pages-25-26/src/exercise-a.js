// Exercise A) Ler uma temperatura em graus Celsius e apresentá-la convertida em graus Fahrenheit. A fórmula de conversão é F <-- (9 * C + 160) / 5, sendo F a temperatura em Fahrenheit e C a temperatura em Celsius.

alert('Conversor de Graus Celsius para Fahrenheit');

let celsius = Number(prompt('Digite a temperatura em Graus Celsius que deseja converter:'));

const resultado = (9 * celsius + 160) / 5;

alert(`A temperatura ${celsius}º Celsius em Fahrenheit é igual a: ${resultado}° Fahrenheit`);