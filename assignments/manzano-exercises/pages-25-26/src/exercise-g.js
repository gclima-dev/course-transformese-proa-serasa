// Ler quatro números inteiros e apresentar o resultado da adição e multiplicação, baseando-se na utilização do conceito da propriedade distributiva. Ou seja, se forem lidas as variáveis A, B, C, e D, devem ser somadas e multiplicadas A com B, A com C e A com D. Depois B com C, B com D e por fim C com D. Perceba que será necessário efetuar seis operações de adição e seis operações de multiplicação e apresentar doze resultados de saída.

alert('Ler 4 números inteiros e apresentar o resultado da adição e mutiplicação baseando-se na utilização do conceito da propriedade distributiva');

let A = Number(prompt('Digite o valor de A:'));

let B = Number(prompt('Digite o valor de B:'));

let C = Number(prompt('Digite o valor de C:'));

let D = Number(prompt('Digite o valor de D:'));

const adicaoA01 = A + B;

const adicaoA02 = A + C;

const adicaoA03 = A + D;

const adicaoB01 = B + C;

const adicaoB02 = B + D;

const adicaoC01 = C + D;

const multiplicacaoA01 = A * B;

const multiplicacaoA02 = A * C;

const multiplicacaoA03 = A * D;

const multiplicacaoB01 = B * C;

const multiplicacaoB02 = B * D;

const multiplicacaoC01 = C * D;

alert(`O resultado de todas as 6 operações de adição e 6 operações de multiplicação é:
    
    Adição:
    A(${A}) + B(${B}): ${adicaoA01};
    A(${A}) + C(${C}): ${adicaoA02};
    A(${A}) + D(${D}): ${adicaoA03};
    B(${B}) + C(${C}): ${adicaoB01};
    B(${B}) + D(${D}): ${adicaoB02};
    C(${C}) + D(${D}): ${adicaoC01}.
    
    Multiplicação:
    A(${A}) * B(${B}): ${multiplicacaoA01};
    A(${A}) * C(${C}): ${multiplicacaoA02};
    A(${A}) * D(${D}): ${multiplicacaoA03};
    B(${B}) * C(${C}): ${multiplicacaoB01};
    B(${B}) * D(${D}): ${multiplicacaoB02};
    C(${C}) * D(${D}): ${multiplicacaoC01}.`);