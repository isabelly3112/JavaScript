//------------------------------------- Júnior e Pleno --------------------------------------

//false - desligado
let sistemaAtivo = false;

const btnAtivar = document.getElementById('btn-ativar');
const statusTexto = document.getElementById('status-sistema');


function ativarPainel() {
    const senha = prompt("Digite a Senha de Acesso:");

    //validação
    if (senha === "1234") {
        sistemaAtivo = true;
        
        //atualização do sistema
        statusTexto.innerText = "SISTEMA PRONTO";
        statusTexto.style.color = "#FF69B4"; 
        
        btnAtivar.innerText = "SISTEMA ONLINE";
        btnAtivar.disabled = true;
        btnAtivar.style.opacity = "0.5";

        console.log("ACESSO LIBERADO!");
    } else {
        alert("ACESSO NEGADO!");
    }
}


function ajustarVelocidade(motor, nivel) {
    //verificação de ativação de sistema 
    if (!sistemaAtivo) {
        alert("ERRO: Ative o painel de controle primeiro!");
        return;
    }

    const engrenagem = document.getElementById('engrenagem-' + motor);
    const card = document.getElementById('card-' + motor);

    //limpa as anteriores 
    engrenagem.classList.remove('v1', 'v2', 'v3');
    
    card.style.backgroundColor = ""; 

    //nova velocidade
    if (nivel > 0) {
        engrenagem.classList.add('v' + nivel);
    }

    //aviso
    if (nivel === 3) {
        card.style.backgroundColor = "	#FFD700";
        console.warn("ALERTA: Rotação máxima atingida no " + motor);
    }
}

//chamar a função
btnAtivar.addEventListener('click', ativarPainel);