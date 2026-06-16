//variável nome
const nome = "Isabelly";
let sobrenome = "dos Santos";
var nomedomeio = "Ribeiro";

const nomeCompleto = nome + " " + nomedomeio + " " + sobrenome;

//LOwercase
const nomeCompletoMinusculo = nomeCompleto.toLowerCase();
console.log(nomeCompletoMinusculo);

//UpperCase
const nomeCompletoMaiusculo = nomeCompleto.toUpperCase();
console.log(nomeCompletoMaiusculo);

//Legth
const comprimentoNomeCompleto = nomeCompleto.length;
console.log(comprimentoNomeCompleto);

//indexOf
const indiceSobrenome = nomeCompleto.indexOf(sobrenome);
console.log(indiceSobrenome);

//slice
const parteDoNome = nomeCompleto.slice(0, 6);
console.log(parteDoNome);

//replace
const nomeCompletoAlterado = nomeCompleto.replace("Isabelly", "Helena");
console.log(nomeCompletoAlterado);

//split
const partesDoNome = nomeCompleto.split(" ");
console.log(partesDoNome);

//trim 
const nomeComEspacos = " " + nomeCompleto + " ";
const nomeSemEspacos = nomeComEspacos.trim();
console.log(nomeComEspacos);

//includes
const temSobrenome = nomeCompleto.includes(sobrenome);
console.log(temSobrenome);

//CharAt
const primeiraLetra = nomeCompleto.charAt(0);
console.log(primeiraLetra);

//substring
const parteDoNome2 = nomeCompleto.substring(0, 6);
console.log(parteDoNome2);

//startswith
const comecaComIsabelly = nomeCompleto.startsWith("Isabelly");
console.log(comecaComIsabelly);

//endsWith
const terminaComdosSantos = nomeCompleto.endsWith("dos Santos");
console.log(terminaComdosSantos);

//repeat
const nomeRepetido = nome.repeat(3);
console.log(nomeRepetido);

//padStart
const nomePaddedStart = nome.padStart(10, "*");
console.log(nomePaddedStart);

//padEnd
const nomePaddedEnd = nome.padEnd(10, "*");
console.log(nomePaddedEnd);

//-----------------------------------------------------------------------

//EX 1 
function Username(nomeCompleto) {
  let nomeLimpo = nomeCompleto.trim();
  let nomePadronizado = nomeLimpo.toLowerCase();
  return nomePadronizado;
}

console.log(Username("Isabelly Ribeiro")); 


//ex - 3
function formatarTitulo(texto) {
    return texto.toLowerCase().split(" ").map(p => p.charAt(0).toUpperCase() + p.slice(1)).join(" ");
}
console.log(formatarTitulo(nomeCompleto));

//ex - 4
function validarSenha(senha) {
    const temOito = senha.length >= 8;
    const temMaiuscula = /[A-Z]/.test(senha);
    const temMinuscula = /[a-z]/.test(senha);
    const temNumero = /[0-9]/.test(senha);
    const temEspecial = /[!@#$%^&*]/.test(senha);
    return temOito && temMaiuscula && temMinuscula && temNumero && temEspecial;
}
console.log(validarSenha("Senha@123"));
