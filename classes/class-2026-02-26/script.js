//for (let y = 0; y <= 10; y++) {
    //console.log(y);
//}



// Exemplo de condição lógica: if e else

let x = 5;

if (x == 5) {
    //console.log('A variável x é igual a 5')
} else {
    //console.log('A variável x não é igual a 5')
}



// Exemplo de condição lógica: if e else if
let y = 2;

if (y > 3) {
    //console.log('A variável y é maior que 3!')
} else if (y == 3) {
    //console.log('A variável y é igual a 3!')
} else if (y < 3) {
    //console.log('A variável y possui um valor diferente das verificações!')
} else {
    //console.log('O valor da variável y não é um número!')
}



// Exemplo de if
const elemento = document.getElementById('ex1');

const pegarHoras = new Date().getHours();
const pegarMinutos = new Date().getMinutes();
const pegarSegundos = new Date().getSeconds();
const horaAtual = String(pegarHoras) + ":" + String(pegarMinutos) + ":" + String(pegarSegundos);

console.log(horaAtual);

if (pegarHoras < 18) {
    elemento.innerHTML = "Bom dia!";
    elemento.style.color = "yellow";
} else {
    elemento.innerHTML = "Boa noite!";
    elemento.style.color = "blue";
}



// Exemplo de if 2
let idade = 18;
let texto = 'Você é novo demais para dirigir!';

if (idade >= 18) {
    texto = 'Você tem idade para dirigir, parabéns!'
}

document.getElementById('ex2').innerHTML = "Sua idade é de: " + idade + " anos. <br/>" + texto;