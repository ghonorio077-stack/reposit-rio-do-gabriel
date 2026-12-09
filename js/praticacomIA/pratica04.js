// Exercício 4: positivo, negativo ou zero
var n1 = Number(prompt('Digite um número. Nada de operações matemáticas, apenas um número. Exemplo: (3;4;-3;-4)'));

if (n1 > 0) {
    document.getElementById('resultado').textContent = 'Este número é positivo!';
} else if (n1 < 0) {
    document.getElementById('resultado').textContent = 'Este número é negativo!';
} else if(n1 === 0){
    document.getElementById('resultado').textContent = 'Este número é o zero!';
}else {
    document.getElementById('resultado').textContent = 'Dados inválidos, tente novamente.';
}
