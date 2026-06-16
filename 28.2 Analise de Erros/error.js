//------------------- Try - catch ----------------------
//Exemplo

try {
    const numero = undefined;
    console.log(numero.toUpperCase());
} catch (erro) {
    console.log("Erro capturado:", erro.message);
}

//--------------------------  Lançando um erro personalizado com throw na função ------------------------------
function dividir(a,b){

    try{
        if(b === 0) {
            throw new Error("Divisão por zero não permitida");
        }
        return a / b;
    } catch(erro) {
        console.log(erro.message);
    }
}
dividir(10, 0);

//--------------------------  Tratamento de erros em requisições assíncronas com fetch ------------------------------
async function buscarUsuarios() {
    try {
        const resposta = await fetch("https://jsonplaceholder.typicode.com/users");

        if(!resposta.ok){
            throw new Error("Erro na requisição");
        }

        const dados = await resposta.json();

        console.log(dados);

    }catch(erro){
        console.log("Erro:", erro.message);
    }
}
buscarUsuarios();

//--------------------------  Finally ------------------------------
try{
    console.log("Buscando dados...");
} catch (erro) {
    console.log("Erro");
} finally {
    console.log("Finalizou");
}

//--------------------------  Exemplo Completo ------------------------------
async function carregarUsuarios() {
    
    const container = document.getElementById("app");

    try {
        container.innerHTML = "Carregando...";

        const resposta = await fetch("https://jsonplaceholder.typicode.com/users");

        if(!resposta.ok){
            throw new Error("Erro ao carregar usuários");
        }

        const usuários = await resposta.json();

        container.innerHTML = "";

        usuários.forEach(u => {
            container.innerHTML += `<p>${u.name}</p>`;
        });

    } catch(erro) {
        container.innerHTML = `<p style="color: red">${erro.message}</p>`;
    }
}

//----------------------------------  Exercícios ----------------------------------

//1

function verificarLength(item) {
  try {
    console.log("O tamanho é: " + item.length);
  } catch (erro) {
    console.error("Não foi possível ler o length");
  }
}
verificarLength(null);

//2

function validarIdade(idade) {
  try {
    if (idade < 18) {
      throw new Error("Menor de idade"); 
    }
    console.log("Acesso autorizado!");
  } catch (erro) {
    console.log("Bloqueado: " + erro.message);
  }
}

validarIdade(17);

//3

async function buscarDadosComErro() {
  try {
    const resposta = await fetch("https://jsonplaceholder.typicode.com/errado");
    
    if (!resposta.ok) {
      throw new Error("Página não encontrada!");
    }
    
    const dados = await resposta.json();

    console.log(dados);

  } catch (erro) {
    console.error("Erro: " + erro.message);
  }
}
buscarDadosComErro();

//4
//5
//---------------------------------------------------------------------------------------

try {
    setLoading(true);
    const data = await fetchAPI();
    setUsers(data);
} catch (e) {
    SpeechSynthesisErrorEvent(true);
} finally {
    setLoading(false);
}

//na tela
if(loading) return <Text></Text>
