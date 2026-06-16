//spread operator 
const arr1 = [1, 2, 3];
const arr2 = [4, 5, 6];
const x = [1, 4, 7, 8, 9];
const combineArr= [...arr1, ...arr2];
console.log(combineArr);

//Spread Operator com objetos 
const obj1 = {a: 1, b: 2};
const obj2 = {c: 3, d: 4};
const combinedObj = { ...obj1, ...obj2 };
console.log(combinedObj);

//Spread Operator com strings 
const string = "Hello";
const chars = [...string];
console.log(chars);

//Spread Operator com funções 
function saudacao(nome) {
    return `Olá, ${nome}!`;
}

const nome = ["Alice", "Bob", "Charlie"];
const greetings = nome.map(nome => saudacao(nome));
console.log(greetings);

//Spread Operator com arrays aninhados
const ninhoArr = [[1, 2], [3, 4], [5, 6]];
const flatArr = ninhoArr.flat();
console.log(flatArr);

//spread operator com objetos alinhados
const ninhoObj = { a: 1, b: {c: 2, d: 3}};
const flatObj = {...ninhoObj, ...ninhoObj.b};
delete flatObj.b;
console.log(flatObj);

//Spread operator com funções variádicas
function multiplicar(...numeros) {
    return numeros.reduce((acc, curr) => acc * curr, 1);
}
console.log(multiplicar(2, 3, 4));

//Spread Operator com arrays e objetos misturados 
const arr3 = [7, 8, 9];
const obj3 = {e: 5, f: 6};
const combineMixed = [...arr3, ...Object.values(obj3)];
console.log(combineMixed);

//spread Operator com strings e arrays 
const string2 = "World";
const chars2 = [...string2];
console.log(chars2);

//Spread operator com objetos e funçoes 
const obj4 = {g: 7, h: 8};
function exibirValores({g, h}) {
    console.log(`g: ${g}, h: ${h}`);
}
exibirValores(obj4); //chamar função

//Spread Operator com arrays e funções 
const arr4 = [10, 20, 30];
function calcularMedia(...numeros) {
    const total = numeros.reduce((acc, curr) => acc + curr, 0);
    return total / numeros.length;
}
console.log(calcularMedia(...arr4));

//Spread Operator com objetos e arrays
const obj5 = {i: 9, j: 10};
const arr5 = [11,12];
const combineObjArr = {...obj5, ...arr5};
console.log(combineObjArr);

//Adição de elemntos a um array usando Spread Operator
const arr6 = [13, 14, 15, 16, 17, 18, 19, 20];
const newArr = [...arr6, 15, 16];
console.log(newArr);


