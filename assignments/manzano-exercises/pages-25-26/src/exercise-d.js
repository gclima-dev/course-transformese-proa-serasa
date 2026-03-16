// Exercise D) Efetuar o cálculo da quantidade de litros de combustível gasta em uma viagem, utilizando um automóvel que faz 12 Km por litro. Para obter o cálculo, o usuário deve fornecer o tempo gasto (TEMPO) e a velocidade média (VELOCIDADE)  durante a viagem. Desta forma, será possível obter a distância percorrida com a fórmula DISTANCIA <-- TEMPO * VELOCIDADE. Possuindo o valor da distância, basta calcular a quantidade de litros de combustível utilizada na viagem com a fórmula LITROS_USADOS <-- DISTANCIA / 12. Ao final, o programa deve apresentar os valores da velocidade média (VELOCIDADE), tempo gasto na viagem (TEMPO), a distancia percorrida (DISTANCIA) e a quantidade de litros (LITROS_USADOS) utilizada na viagem.

alert('Calcular litros de combustível gasto em viagem com automóvel que faz 12 Km por litro:');

let tempoGasto = Number(prompt('Informe o tempo gasto em minutos na viagem:'));

let velocidadeMedia = Number(prompt('Informe a velocidade média em Km/H do automóvel na viagem:'));

const distanciaPercorrida = tempoGasto * velocidadeMedia;

const distanciaPercorridaEmKm = distanciaPercorrida / 60;

const combustivelGasto = distanciaPercorridaEmKm / 12;

alert(`A distância percorrida e a quantidade de litros de combustível gastos em uma viagem de ${tempoGasto} minutos com uma velocidade média de ${velocidadeMedia} Km/H é igual a:
    
    - Distância percorrida: ${distanciaPercorridaEmKm} Km;
    
    - Litros de combustível gastos: ${combustivelGasto} Litros.`);