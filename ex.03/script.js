let numero = [];
for (let i = 1; i <= 15; i++) {
    numero[i] = Number(prompt("Digite um número"));
}
for (let i = 1; i <= 15; i++) {
    alert("O número " + numero[i] );
} 
for (let i = 1; i <= 15; i++) {
    if (numero[i] % 10 == 0) {
        alert("O número " + numero[i] + " é múltiplo de 10 e está na posição " + i);
    }
}