// Exercise H) Elaborar um programa que calcule e apresente o volume de uma caixa retangular, por meio da fórmula VOLUME <-- COMPRIMENTO * LARGURA * ALTURA.

alert('Calcular volume de uma caixa retângular');

let comprimento = Number(prompt('Digite o comprimento da caixa retângular em Cm:'));

let largura = Number(prompt('Digite a largura da caixa retângular em Cm:'));

let altura = Number(prompt('Digite a altura da caixa retângular em Cm:'));

const volumeml = comprimento * largura * altura;

const volumel = volumeml / 1000;

alert(`O volume em ml da caixa retângular de comprimento ${comprimento}Cm, largura ${largura}Cm e altura ${altura}cm é de: ${volumeml}Ml ou ${volumel}L.`);