const nome = "Melhor Terceirão do SESI";
document.getElementById("app").innerHTML = `<h1>Olá ${nome}</h1>`;

//Produto
const produto = {
    nome: "Notebook",
    preco: 8000
};

function renderProduto(){
    document.getElementById("produto").innerHTML = 
    `<h2>${produto.nome}</h2>
    <p>Preço: R$ ${produto.preco}</p>`
}

renderProduto()


//---------------------------------------------------------------------------------------


//Dinâmica - Contador
//Estado muda -> render() -> UI atualizada 
let numero = 0;

function render(){
    document.getElementById("contador").innerHTML = `<h1>${numero}</h1>`
}

function incrementar(){
    numero++;
    render();
}

function decrementar(){
    numero--;
    render();
}

render();


//---------------------------------------------------------------------------------------


//Condicional
const logado = true;

function renderStatus () {
    
    if(logado) {
        document.getElementById("status").innerHTML =
        "<p>Usuário logado</p>";
    } else {
        document.getElementById("status").innerHTML =
        "<p>Faça Login</p>";
    }
}

renderStatus();


//---------------------------------------------------------------------------------------


//Lista de itens
const tarefas = [
    "Estudar JS",
    "Treinar React",
    "Fazer exercícios",
    "Fortalecer a base"
];

function renderLista(){
    const lista = document.getElementById("lista");
    lista.innerHTML = "";

    tarefas.forEach(tarefa => {
        lista.innerHTML += `<li>${tarefa}</li>`;
    });
}

renderLista();


//---------------------------------------------------------------------------------------


//Exemplo com Map
function renderListaMap(){
    const lista = document.getElementById("renderListaMap");
    lista.innerHTML = "";

    const itens = tarefas.map(tarefa => `<li>${tarefa}</li>`);
    lista.innerHTML = itens.join("");
}

renderListaMap();


//---------------------------------------------------------------------------------------


//Mini aplicação (lista de produtos)
const produtos = [
    {nome:"Mouse", preco:50},
    {nome:"Teclado", preco:120},
    {nome:"Monitor", preco:900},
];

function renderProdutos() {

    const container = document.getElementById("produtos");

    container.innerHTML = "";

    produtos.forEach(p => {
        container.innerHTML += `
        <div>
            <h3>${p.nome}</h3>
            <p>R$ ${p.preco}</p>
        </div>
        `;
    });
}

renderProdutos();


//---------------------------------------------------------------------------------------
//Renderização conndicional
// 1- Exibir o painel de adminstrador se a senha e usuário forem corretos

const usuario1 = "Admin";
const senha1 = "123";

function verificarLogin(usuario, senha) {
    const container = document.getElementById("painelAdmin");
    
    if (usuario === usuario1 && senha === senha1) {
        container.innerHTML = `
            <h2>Painel Administrativo</h2>
            <p>Status: Logado como ${usuario}</p>`;
    } else {
        container.innerHTML = "<p>Acesso Negado</p>";
    }
}

// Execução de teste
verificarLogin("Admin", "123");


//Renderizar lista 
// 2- Crie uma lista do seu gostos ao menos 10 itens e 3 atributo por item e exiba


const interesses = [
    { nome: "Rio de Janeiro", tipo: "Lugar", nota: 10 },
    { nome: "Verão", tipo: "Estação", nota: 8 },
    { nome: "Como se fosse a primeira vez", tipo: "Filme", nota: 10 },
    { nome: "Batata Frita", tipo: "Comida", nota: 9 },
    { nome: "Ballet", tipo: "Arte", nota: 8 },
    { nome: "Brigadeiro", tipo: "Doce", nota: 10},
    { nome: "Cantar", tipo: "Arte", nota: 8 },
    { nome: "Bíblia", tipo: "Leitura", nota: 10 },
    { nome: "Cachorro", tipo: "Pets", nota: 10 },
    { nome: "Suco de Maracujá", tipo: "Bebida", nota: 10 }
];

function exibirGostos() {
    const container = document.getElementById("listaGostos");
    
    const htmlGerado = interesses.map(item => `
        <div>
            ${item.nome} - ${item.tipo} (Nota: ${item.nota})
        </div>
    `).join(""); 
    
    container.innerHTML = htmlGerado;
}
exibirGostos();

//Sistema de tarefas 
// 3- Um array que eu possa ir adicionando tarefas todas vez, incie o array vazio

const tarefasDiarias = [];

function adicionarTarefa(novaTarefa) {
    if (novaTarefa !== "") {
        tarefasDiarias.push(novaTarefa);
        renderListaDiaria();
    }
}

function renderListaDiaria() {
    const listaUI = document.getElementById("lista2");
    listaUI.innerHTML = ""; // Limpa antes de renderizar

    tarefasDiarias.forEach(item => {
        listaUI.innerHTML += `<li>${item}</li>`;
    });
}

// Exemplos de uso:
adicionarTarefa("Ir a escola");
adicionarTarefa("Estudar");