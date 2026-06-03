let idade = [];
let soma = 0;
for (let i = 1; i <= 8; i++) {
    idade[i] = Number(prompt("Digite a idade da pessoa"));
    soma += idade[i];
}
let media = soma / 8;   
alert("A média de idade é: " + media);