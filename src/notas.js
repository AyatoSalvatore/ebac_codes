const notas = [
    { nome: 'Stefan', nota: 10 }, 
    { nome: 'Damon', nota: 5 },
    { nome: 'Elena', nota: 8 },
    { nome: 'Caroline', nota: 10 },
    { nome: 'Klaus', nota: 6 },
    { nome: 'Tyler', nota: 3 }
];

const alunosAprovados = notas.filter(aprovados => aprovados.nota >= 6);

console.log(alunosAprovados);