const nome = "Eduardo Mark";
let nome2 = "";
let pessoaDefault = {
    nome:'Edu',
    idade: "33",
    trabalho: "dono de casa"
}

let nomes = ["Edu", "Mark", "Markinhos"];

let pessoasListaVazia = [];

let pessoas = [{
    nome:'Edu',
    idade: "33",
    trabalho: "dono de casa"
},{
    nome:'Marks',
    idade: "30",
    trabalho: "dono de casa"
}
];

console.log(pessoas)

function alterarNome() {
    nome2 = "Eduzin"
console.log("valor alterado:");
console.log(nome2); 
}

function recebeEalteraNome(novoNome) {
nome2 = novoNome;
console.log("valor alterado recebendo um nome:");
console.log(nome2); 
}

function imprimirpessoa(pessoa){
console.log("nome:");
console.log(pessoa.nome);

console.log("idade:");
console.log(pessoa.idade);

console.log("trabalho:");
console.log(pessoa.trabalho);
}

console.log(nomes[1]);

function adicionarpessoa(pessoa) {
    pessoas.push(pessoa)
}

adicionarpessoa({
    nome:"Paulo Henrique",
    idade: "28",
    trabalho: "dj"

});

console.log(pessoas);

//imprimirpessoa(pessoaDefault);

// imprimirpessoa({
//     nome:'Mark',
//     idade: "33",
//     trabalho: "dono de casa"
// });

//recebeEalteraNome("Joao Silva Pereira");
//recebeEalteraNome("Maria Silvinha")

//alterarnome();


