// Exercício 3: par ou ímpar
var n1 = Number(prompt('Digite um número:'));

if (n1 % 2 === 0) {
    document.getElementById('resultado').textContent = 'Este número é par!';
} else {
    document.getElementById('resultado').textContent = 'Este número é ímpar!';
}
