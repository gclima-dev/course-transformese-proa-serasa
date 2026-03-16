// Exercise B) Ler uma temperatura em graus Fahrenheit e apresentá-la convertida em graus Celsius. A fórmula de conversão é C <-- (F - 32) * (5/9) , sendo F a temperatura em Fahrenheit e C a temperatura em Celsius.

alert('Conversor de Fahrenheit para Celsius')

let fahrenheit = Number(prompt('Digite a temperatura em graus Fahrenheit que deseja converter:'));

const resultado = (fahrenheit - 32) * (5/9);

alert(`A temperatura ${fahrenheit}° Fahrenheit em graus Celsius é igual a: ${resultado}° Celsius`);