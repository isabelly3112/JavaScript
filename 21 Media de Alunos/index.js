let notas = [];

function adicionarNota() {
  let inputNota = document.getElementById("nota");
  let valor = parseFloat(inputNota.value);
  let lista = document.getElementById("listaNotas");

  // Validar nota 
  if (isNaN(valor) || valor < 0 || valor > 10) {
    alert("Por favor, digite uma nota válida entre 0 e 10.");
    return;
  }

  // Limitar a 5 notas
  if (notas.length >= 5) {
    alert("Limite de 5 notas atingido!");
    return;
  }

  // Adicionar no array
  notas.push(valor);

  // Atualizar lista 
  let novoItem = document.createElement("li");
  novoItem.textContent = `Nota ${notas.length}: ${valor.toFixed(1)}`;
  lista.appendChild(novoItem);

  // Limpar campo 
  inputNota.value = "";
  inputNota.focus();
}

function calcularMedia() {
  if (notas.length === 0) {
    alert("Adicione ao menos uma nota primeiro.");
    return;
  }

  let soma = 0;

  // Calcular média usando for
  for (let i = 0; i < notas.length; i++) {
    soma += notas[i];
  }

  let media = soma / notas.length;

  // 6. Exibir resultado 
  let displayResultado = document.getElementById("resultado");
  displayResultado.textContent = `Média Final: ${media.toFixed(2)}`;
  
}