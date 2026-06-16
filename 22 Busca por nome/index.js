// Array com alguns alupnos cadastrados
let alunos = ["Ana", "Carlos", "Mariana", "Pedro", "Juliana", "Bia"];

function buscarAluno() {

    //Captura o valor digitado no input
    let nomeDigitado = document.getElementById("nomeBusca").value;

    //Converte pra minusculo para evitar erro de comparação
    nomeDigitado = nomeDigitado.toLowerCase();

    //Variável para controlar se encontrou ou não
    let encontrado = false;
    
    //Percorre todo array
    for (let i=0; i < alunos.length; i++) {

        //Compara o nome digitado com a posição do array
        if (alunos[i].toLowerCase() === nomeDigitado) {
            encontrado = true;
            break; //Interrompe o loop se encontrar
        }
    }

    //Exibe o resultado na tela 
    let resultado = document.getElementById("resultado");

    if (encontrado) {
        resultado.textContent = `Aluno(a) ${nomeDigitado} encontrado(a!`;
        resultado.style.color = "green";
    } else {
        resultado.textContent = `Aluno(a) ${nomeDigitado} não encontrado(a)!`;
        resultado.style.color = "red";
    }
}