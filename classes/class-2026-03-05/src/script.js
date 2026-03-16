// Exemplo de utilização de length em string
let texto ="ABCDEFGHIJKLMNOPQRSTUVWXYZ";

let tamanho = texto.length;

const elemento = document.querySelector('.ex1');

elemento.innerHTML = `<style>
                        .container {
                        display: flex;
                        gap: 30px;
                        background-color: orange;
                        }

                        .container div {
                        color: black;
                        width: 100px;
                        height: 100px;
                        background-color: blanchedalmond;
                        }
                        </style>
                        <h1>ESSE É UM NOVO H1</h1>
                        <h3>Isso tudo foi criado diretamente no JavaScript</h3>
                            <div class="container">
                            <div>Item 01</div>
                            <div>Item 02</div>
                            <div>Item 03</div>
                        </div>`;

// Exemplo de utilização do caractere de escape
let texto02 = 'Somente a dor \'coletiva\' gera a união.';

let texto03 = 'Somente a dor \"coletiva\" gera a união.';

let texto04 = 'Somente a dor \\ coletiva gera a união.';

let texto05 = 'Somente a dor \n coletiva gera a união';

let texto06 = 'Somente a dor \f coletiva gera a união';

let texto07 = 'Somente a dor \b coletiva gera a união';

let texto08 = 'Somente a dor \n coletiva gera a união';

//console.log(texto02);
//console.log(texto03);
//console.log(texto04);
//console.log(texto05);
//console.log(texto06);
//console.log(texto07);
//console.log(texto08);

// Exemplo de template string
let nome = "Guilherme Caetano";
let idade = 18;
let frase = `Meu nome é ${nome} e minha idade é de ${idade} anos`;
let frase2 = "Meu nome é " + nome + " e minha idade é de " + idade + " anos";

console.log(frase);
console.log(frase2);

// Exemplo de adição de HTML com template string em JS
const elemento2 = document.querySelector('.ex2');

elemento2.innerHTML = `
    <style>
        .container2 {
        display: flex;
        justify-content: center;
        gap: 20px;
        background-color: orangered;
        }

        .container2 div {
        text-align: center;
        align-content: center;
        color: darkgreen;
        width: 100px;
        height: 100px;
        background-color: orange;
        }
    </style>

    <div class="container2">
        <div>Item 01</div>
        <div>Item 02</div>
        <div>Item 03</div>
    </div>
`;