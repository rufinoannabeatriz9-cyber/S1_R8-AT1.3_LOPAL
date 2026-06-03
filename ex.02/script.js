let idades = [];
for (let i = 1; i <= 7; i++) {
    idades[i] = Number(prompt("Digite a idade da pessoa"));
}
for (let i = 1; i <= 7; i++) {
    if (idades[i] > 25) {
        alert("A pessoa " + i + " tem mais de 25 anos.");
    }       
}