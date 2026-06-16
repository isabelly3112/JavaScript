//------------------------- Arow Function -----------------------------
//Função tradicional
//function somar(a, b) {
    //return a + b;//
//}//

//Arrow Function
//const somar = (a, b) => {
    //return a + b;
//}//

//Arrow function com retorno implicito
//const somar = (a, b) => a + b; //

//---------------------------- Outro Exemplo ----------------------------

const saudacao = (nome) => {
    return "Olá" + nome;
}
console.log(saudacao("Isabelly"));

const saudacaoArrow = nome => "Olá" + nome;
console.log(saudacaoArrow("Isabelly"));

//---------------------------------- MAP --------------------------------

//Exemplo com o MAP 
const numeros = [1, 2, 3, 4, 5, 12];
const quadrados = numeros.map(n => n * n);
console.log(quadrados); // 1, 4, 9, 16, 25. 144

//---------------------------------- FILTER -----------------------------------

const numerosFilter = [1, 2, 3, 4, 5];
const pares = numerosFilter.filter(n => n % 2 === 0);
console.log(pares); 

//-----------------------------Reduzir com reduce---------------------------

const numerosReduce = [1, 2, 3, 4];
const soma = numerosReduce.reduce((total, n) => total + n, 0);
console.log(soma);

//----------------------------- DESAFIO FINAL -----------------------------------------

const produtos = [
  { nome: 'Teclado', preco: 120 },
  { nome: 'Mouse', preco: 50 },
  { nome: 'Notebook', preco: 3000 }
];

const nomesProdutos = produtos.map(item => item.nome);


const precosComDesconto = produtos.map(item => item.preco * 0.9);

const valorTotal = produtos.reduce((total, item) => total + item.preco, 0);

// --- Exibindo os Resultados ---
console.log("Nomes:", nomesProdutos);
console.log("Preços com Desconto:", precosComDesconto);
console.log("Total da Compra: R$", valorTotal);





