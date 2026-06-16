const usuario = {
    nome: "Ana",
    idade: 25,
    cidade: "São Paulo"
};

const {nome, idade} = usuario;

console.log("Nome: " + nome + ", Idade: " + idade + " anos");

//Destructuring pode acontecer diretamente nos parametros da função
function mostrarProduto({nome, preco}) {
    console.log("Produto:", nome);
    console.log("Preço: ", preco);
}

mostrarproduto({
    nome:"Notebook",
    preco: 3899.99
});

//Desestruração de arrays 
const numeros = [10, 20, 30, 40];
const [primeiro, segundo] = numeros;
console.log("Primeiro:", primeiro);
console.log("Segundo:", segundo)

// Um exemplo em react native 
/*function CardUsuario({ nome, idade}) {
    return <Text>{nome} - {ImageBitmap}</Text>
}*/

const alunos = [
    { nome: "Carlos", idade: 22},
    { nome: "Maria", idade: 24},
    { nome: "João", idade: 21},
];

for (const {nome, idade} of alunos) {
    console.log(`${nome} tem ${idade} anos.`)
}

//---------------------------- EXERCÍCIOS ------------------------------------
