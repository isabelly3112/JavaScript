//--------------------- Exemplo de closure em JavaScript------------------
function saudacao(nome) {
    return function () {
        console.log("Olá" + nome);
    }
}

//A função saudacao retorna uma função anônima que tem acesso à variável nome, mesmo após a execução de suadacao ter terminado. 
const saudacaoFinal = saudacao(" Isabelly");
saudacaoFinal();

//--------------------- Exemplo de closure para criar um contador------------------

function criarContador() {
    let contador = 0;
    return function () {
        contador++;
        console.log(contador);
    }
}

const contador1 = criarContador();
contador1();
contador1();
contador1();

const contador2 = criarContador();
contador2();
contador2();


const contador3 = criarContador();
contador3();

//--------------------- Estado privado usando Closure ------------------

function criarBanco() {
    let saldo = 0; // Variável privada para armazenar o saldo do banco    
    return {

        //Função
        depositar: function (valor) {
            if (valor > 0) {
                saldo += valor; // Acessa e modifica o saldo
                console.log("Depósito de R$" + valor + " realizado. Saldo atual: R$" + saldo);
            } else {
                console.log("Valor de depósito inválido.");
            }
        },

        //Função
        sacar: function (valor) {
            if (valor > 0 && valor <= saldo) {
                saldo -= valor; // Acessa e modifica o saldo
                console.log("Saque de R$" + valor + " realizado. Saldo atual: R$" + saldo);
            } else {
                console.log("Valor de saque inválido ou saldo insuficiente.");
            }
        },

        //Função
        consultarSaldo: function () {
            console.log("Saldo atual: R$" + saldo); // Acessa o saldo
        }
    }
}

const minhaConta = criarBanco();
minhaConta.depositar(100);
minhaConta.sacar(150);
minhaConta.consultarSaldo();

//--------------------- Closure para manipular eventos em JavaScript ------------------

/*function criarHandler() {

    let cliques = 0;

    return function () {
        cliques++;
        console.log("Cliques:", cliques);
    }
}

const botao = document.getElementById("btn");
botao.addEventListener("click", criarHandler());*/

//--------------------------------------- EXERCÍCIOS -----------------------------------------

//1
function criarSaudacao(nome) {
    console.log("Olá " + nome);
}

criarSaudacao("Isabelly"); 

//2
function criarContador() {
    let contador = 0; 

    return function() {
        contador++; 
        console.log(contador);
    };
}

const meuContador = criarContador();
meuContador(); 
meuContador(); 
meuContador(); 
meuContador(); 

//3
function criarCarrinho() {
    let itens = []; 

    return {
        adicionarItem: function(nome, preco) {
            itens.push({ nome, preco });
            console.log("Item " + nome + " adicionado!");
        },
        mostrarTotal: function() {
            let total = itens.reduce((soma, item) => soma + item.preco, 0);
            console.log("Total do carrinho: R$" + total);
        }
    };
}

const carrinho = criarCarrinho();
carrinho.adicionarItem("Camiseta", 50);
carrinho.adicionarItem("Tênis", 150);
carrinho.mostrarTotal(); 

//4

function criarUsuario(nomeInicial) {
    let nome = nomeInicial; 

    return {
        getNome: function() {
            return nome;
        }
    };
}

const usuario = criarUsuario("Isabelly");
console.log(usuario.getNome());
console.log(usuario.nome);



