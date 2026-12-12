
let n1 = Number(prompt('Digite um número:'));
let n2 = Number(prompt('Digite outro número:'));

if (n1 > n2) {
    document.getElementById('resultado').textContent = `${n1} é maior que ${n2}!`;
} else if (n1 < n2) {
    document.getElementById('resultado').textContent = `${n2} é maior que ${n1}!`;
} else {
    document.getElementById('resultado').textContent = `${n1} é igual à ${n2}!`;
}