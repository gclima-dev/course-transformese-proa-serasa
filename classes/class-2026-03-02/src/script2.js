// Exemplo do operador NOT
let usuarioLogado = false;

if (!usuarioLogado) {
    //console.log('Teste');
}

let lista = [];

if (!!lista.length) {
    //console.log ('A lista está vazia');
}

// Introdução a laços de repetição
// Exemplo de For Loop
//for (let valor = 0; valor > 1; valor++){
//console.log(valor);
//}

// Exemplo de While Loop
let acumuladora = 0;

while (acumuladora <= 10) {
    //console.log('O valor da acumuladora agora é: ' + acumuladora);
    acumuladora = acumuladora + 1;
}

// Exemplo de Do While Loop
let acumuladora2 = 0;

do {
    console.log("O valor da acumuladora agora é: " + acumuladora2);
    acumuladora2 = acumuladora2 + 1
} while (acumuladora2 <= 10);