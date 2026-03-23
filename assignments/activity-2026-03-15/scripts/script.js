// Criando a lista de alunos (array)
const alunos = [
    {
        nome: "Maria Antonela",
        idade: 20,
        curso: "Informática",
        nota: 8.5
    },
    {
        nome: "João Henrique",
        idade: 18,
        curso: "Design Gráfico",
        nota: 6.0
    },
    {
        nome: "Ana Lopes",
        idade: 19,
        curso: "Banco de Dados",
        nota: 9.0
    }
];

// O forEach verifica cada item (aluno) da lista (array)

alunos.forEach(aluno => {
    console.log(`Aluno: ${aluno.nome}. Curso: ${aluno.curso}. Nota: ${aluno.nota}`);

    if (aluno.nota >= 7) {
        console.log('Situação: Aprovado(a).');
    } else {
        console.log('Situação: Reprovado(a).');
    }

    console.log(' ');
});