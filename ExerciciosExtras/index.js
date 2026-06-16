
//----------------------- Como criar um array ----------------------------
// forma 1 de declarar um array
let numeros = [1, 2, 3, 4, 5];

console.log(numeros);

//forma 2 de declarar um array
let nomes = new Array ("Ana", "Pedro", "Lucas");
console.log(nomes);

//forma 3 de declarar um array, incorreta
const frutas = ["Maçã", "Banana", "Laranja"];
console.log(frutas);

//forma 4 de declarar um array
var carros = ["Fusca", "Gol", "Palio"];
console.log(carros);

//----------------------- Como adicionar elementos a um array ----------------------------

//forma 1 - usando o método push()
let cores = ["azul", "verde"];
cores.push("vermelho", "roxo"); // final
cores.unshift("amarelo", "preto"); // início
console.log(cores);

// exercício de fixação: lista de prioridade se > de 65 anos entra na frente, se menor no fim da fila

//lista vazia para aramazenar os dados dos clientes
let fila = [];

//laço para coletar os dados de 5 clientes
for (let i = 1; i <= 5; i++) {
    let nome = prompt (`(${i}/5) Digite o nome: `);
    let idade = parseInt(prompt(`Digite a idade de ${nome}: `));
}

//lógica de inserção:
if (idade >= 65) {
    fila.unshift({ nome, idade});
} else {
    fila.push({ nome, idade});
}

console.log("Fila final organizada: ");
console.table(fila);

//----------------------- Como remover elementos de um array ----------------------------

// forma 1 - usando o método pop() e shift() para remover o último e o primeiro elemento

let animais = ["gato", "cachorro", "pássaro"];
animais.pop(); // remove pássaro
animais.shift(); // remove gato
console.log(animais);

//exercício de fixação 2
let tecn = ["HTML","CSS","JavaScript","React"];
tecn.pop();
tecn.shift();
console.log(tecn);

//----------------------- Como remover um elemento epecífico de um array usando método splice() ----------------------------

let cores2 = ["azul", "verde", "roxo", "vermelho", "amarelo"];
cores2.splice(2, 1); // remove o elemento "vermelho" (índice 2, remove 1 elemento)
console.log(cores2);

//----------------------- Como saber o tamanho de uma array ----------------------------

// usando a propriedade leght
let cidades = ["São Paulo", "Rio", "Curitiba", "Recife"];
console.log(cidades.length);

//exercício de fixação 3
let alunos = ["João", "Maria", "Pedro", "Ana", "Lucas"];
console.log("Número de alunos: " + alunos.length);

//----------------------- Como saber se uma variável é um array ----------------------------
// usando método Array.isArray()

let lista = [1,2,3];
let lista2 = "Isabelly";

console.log(Array.isArray(lista)); // true
console.log(Array.isArray(lista2)); // false

//como unir dois arrays

let time1 = ["João", "Pedro"];
let time2 = ["Ana", "Maria"];
let time3 = ["Lucas", "Marcos"];
let time4 = ["Gerson", "Rosa"];
let time5 = ["Sofia", "Carlos"];

let timeCompleto = time1.concat(time2, time3, time4, time5);

console.log(timeCompleto);

//----------------------- Diferença entre map() e forEach() ----------------------------
//forEach
let numerosforach = [1,2,3];
numerosforach.forEach(function(n){
    console.log(n * 2);
});

//map
let numerosMap = [1,2,3];
let dobro = numerosMap.map(function(n){
    return n * 2;
});

console.log("Dobro: " + dobro);

//----------------------- Como encontrar um elemento ----------------------------

let frutasDoBebe = ["maçã","banana","laranja"];
console.log(frutasDoBebe.indexOf("banana"));
console.log(frutasDoBebe.includes("uva"));

//exercício de fixação 4
let tecsFavoritas = ["HTML", "CSS", "JS", "React"];
console.log(tecsFavoritas.indexOf("JS")); // 2
console.log(tecsFavoritas.includes("Angular")); //false

//----------------------- O que é um array esparso ----------------------------
//variável do tipo array que tem elementos em posições não cotíguas, ou seja, com "bur"
let arr = [];

//atribuindo valores a índices específicos, criando um array esperso
arr[0] = "A";
arr[3] = "B";

console.log(arr); //[ 'A', <2 empty items>, '8']
console.log(arr.length); // 4

//----------------------- Ordenação de arrays ----------------------------
let numerosDesordenados = [5, 2, 9, 1, 5, 6];
numerosDesordenados.sort(); //sem parametro, ordena como strings, o que pode levar a resultados inesperados
consosle.log(numerosDesordenados);

//exercicio 5 de fixação descrecente 
let numerosDesordenados2 = [5, 2, 9, 1, 5, 6, 23, 45, 12, 0, 3];
numerosDesordenados2.sort((a,b) => b - a);
console.log(numerosDesordenados2);
