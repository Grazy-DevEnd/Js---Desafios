function primeiro() {
let primeiro = Number(prompt("Digite um número:"));
let segundo = Number(prompt("Digite outro número:"));
let soma = primeiro + segundo;
alert("A soma total fica: " + soma);
}

function segundo() {
let primeiro = Number(prompt("Digite um número:"));
let segundo = Number(prompt("Digite outro número:"));
let subtracao = primeiro - segundo;
alert("Subtraindo fica: " + subtracao);
}


function terceiro() {
let primeiro = Number(prompt("Digite o primeiro número:"));
let segundo = Number(prompt("Digite o segundo número:"));
let total = primeiro * segundo;
alert("Multiplicando fica: " + total);
}

function quarto() {
let primeiro = Number(prompt("Digite o primeiro número:"));
let segundo = Number(prompt("Digite o segundo número:"));

if (segundo === 0) {
alert("Erro: não é possível dividir por zero!");
} 
else {
let total = primeiro / segundo;
alert("A divisão é: " + total);
}
}

function quinto() {
let numero = Number(prompt("Digite um número:"));
if (numero % 2 === 0) {
alert("O número é par!");
} 
else {
alert("O número é ímpar!");
}
}

function sexto() {
let numero = Number(prompt("Digite um número:"));
if (numero > 0) {
alert("O número é positivo!");
} 
else if (numero < 0) {
alert("O número é negativo!");
} 
else {
alert("O número é zero!");
}
}

function setimo() {
let nome = prompt("Qual é o seu nome?");
alert("Olá, " + nome + "!");
}

function oitavo() {
let idade = Number(prompt("Digite a idade do professor:"));
if (idade >= 18) {
alert("O professor é maior de idade!");
} 
else {
alert("O professor é menor de idade!");
}
}

function nono() {
let primeiro = Number(prompt("Digite o primeiro número:"));
let segundo = Number(prompt("Digite o segundo número:"));
if (primeiro > segundo) {
alert("O maior número é: " + primeiro);
} 
else if (segundo > primeiro) {
alert("O maior número é: " + segundo);
} 
else {
alert("Os números são iguais, professor!");
}
}

function decimo() {
let primeiro = Number(prompt("Digite o primeiro número:"));
let segundo = Number(prompt("Digite o segundo número:"));
if (primeiro === segundo) {
alert("Os números são iguais, professor!");
} 
else {
alert("Os números são diferentes, professor!");
}
}