// Exercise K) Elaborar um programa que efetue a apresentação do valor da conversão em dólar de um valor lido em real. O programa deve solicitar o valor da cotação do dólar e também a quantidade de reais disponível com o usuário, para que seja apresentado o valor em moeda americana.

// Nota: Não tinha lido o K) enquanto estava fazendo o J) kkkkkkkkk, então é a mesma coisa...

alert('Programa de conversão de valores em dólar americano para real brasileiro.')

let opcao = Number(prompt(`Selecione uma opção de conversão:
    
    1 - Converter dólares para reais.
    
    2 - Converter reais para dólares.`));

    if (opcao == 1) {
        let valor = Number(prompt('Digite o valor em dólares que você deseja converter para reais brasileiros.'));

        let cotacao = Number(prompt('Digite o valor da cotação dólar-real atual (Ex: se US$1 vale R$5.40, digite 5.40).'))

        resultado = valor * cotacao;

        alert(`O resultado da conversão de US$${valor} para reais na cotação de ${cotacao} é: R$${resultado}.`);
    } else if (opcao == 2) {
        let valor = Number(prompt('Digite o valor em reais que você deseja converter para dólares americanos.'));

        let cotacao = Number(prompt('Digite o valor da cotação real-dólar atual (Ex: se R$1 vale US$0.18, digite 0.18).'));

        resultado = valor * cotacao;

        alert(`O resultado da conversão de R$${valor} para dólares na cotação de ${cotacao} é: US$${resultado}.`);
    } else {
        alert('Você não digitou uma opção válida. Tente novamente.')
    };