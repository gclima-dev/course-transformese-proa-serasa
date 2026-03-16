// Ler dois valores (inteiros, reais ou caracteres) para as variáveis A e B, e efetuar a troca dos valores de forma que a variável A passe a possuir o valor da variável B e a variável B passe a possuir o valor da variável A. Apresentar os valores trocados.

alert('Troca de valores entre 2 variáveis')

let A = prompt('Digite o valor da variável A (pode ser números ou caracteres)');

let B = prompt('Digite o valor da variável B (pode ser números ou caracteres)');

const C = A;

A = B;

B = C;

alert(`Os valores foram invertidos.
    
    O valor de A agora é "${A}"

    O valor de B agora é "${B}"`);