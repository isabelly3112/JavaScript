let alunos = [];


function mascaraTelefone(input) {
    let v = input.value.replace(/\D/g, ""); 
    v = v.replace(/^(\d{2})(\d)/g, "($1) $2"); 
    v = v.replace(/(\d{5})(\d)/, "$1-$2"); 
    input.value = v;
}

function mascaraCPF(input) {
    let v = input.value.replace(/\D/g, ""); 
    v = v.replace(/(\d{3})(\d)/, "$1.$2"); 
    v = v.replace(/(\d{3})(\d)/, "$1.$2"); 
    v = v.replace(/(\d{3})(\d{1,2})$/, "$1-$2"); 
    input.value = v;
}

// --- VALIDAÇÕES ---

function validarTelefone(telefone) {
    // Valida o formato (99) 99999-9999 ou (99) 9999-9999
    let regex = /^\(\d{2}\)\s\d{4,5}-\d{4}$/;
    return regex.test(telefone);
}

function validarEmail(email) {
    let regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

function validarCPF(cpf) {
    cpf = cpf.replace(/\D/g, ""); // Trabalha apenas com os números
    
    // Elimina CPFs com todos os números iguais (comum em testes)
    if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;

    // Algoritmo Real de Cálculo do CPF
    let soma = 0;
    let resto;

    // Cálculo do 1º dígito verificador
    for (let i = 1; i <= 9; i++) soma += parseInt(cpf.substring(i - 1, i)) * (11 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(9, 10))) return false;

    // Cálculo do 2º dígito verificador
    soma = 0;
    for (let i = 1; i <= 10; i++) soma += parseInt(cpf.substring(i - 1, i)) * (12 - i);
    resto = (soma * 10) % 11;
    if (resto === 10 || resto === 11) resto = 0;
    if (resto !== parseInt(cpf.substring(10, 11))) return false;

    return true;
}

// --- FUNÇÕES DE INTERAÇÃO ---

function cadastrarAluno() {
    let nome = document.getElementById("nome").value;
    let telefone = document.getElementById("telefone").value;
    let email = document.getElementById("email").value;
    let cpf = document.getElementById("cpf").value;

    // Validações
    if (nome.trim() === "") { alert("Informe o nome!"); return; }
    if (!validarTelefone(telefone)) { alert("Telefone inválido! Use (99) 99999-9999"); return; }
    if (!validarEmail(email)) { alert("Email inválido!"); return; }
    if (!validarCPF(cpf)) { alert("CPF inválido ou inexistente!"); return; }

    let aluno = { nome, telefone, email, cpf };
    alunos.push(aluno);

    listarAlunos();
    limparCampos();
}

function listarAlunos() {
    let lista = document.getElementById("listaAlunos");
    lista.innerHTML = ""; 

    alunos.forEach(aluno => {
        let li = document.createElement("li");
        li.textContent = `${aluno.nome} | ${aluno.telefone} | ${aluno.email} | ${aluno.cpf}`;
        lista.appendChild(li);
    });
}

function limparCampos() {
    document.getElementById("nome").value = "";
    document.getElementById("telefone").value = "";
    document.getElementById("email").value = "";
    document.getElementById("cpf").value = "";
}