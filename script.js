let nome = prompt("Digite seu nome:");
let idade = prompt("Digite sua idade:");
let genero = prompt("Digite seu gênero:");
let estado_civil = prompt("Digite seu estado civil:");

if (idade < 18) {
  alert(nome + " é menor de idade. " + idade + genero +  estado_civil);
} else {
  alert(nome + " é maior de idade." + idade +  genero +  estado_civil);
}

console.log("Nome:", nome);
console.log("Idade:", idade);
console.log("Gênero:", genero);
console.log("Estado civil:", estado_civil);



