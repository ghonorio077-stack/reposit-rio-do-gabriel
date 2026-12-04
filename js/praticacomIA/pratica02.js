var n1 = Number(prompt('Diga um número'));
var n2 = Number(prompt('Digite outro número'));
var soma = n1 + n2;
var sabe = prompt('Você sabe quanto dá a soma? Digite sim ou não.');

if (sabe.trim().toLowerCase() === 'sim') {
    var tentativa = Number(prompt('Qual é a soma?'));
    if (tentativa === soma) {
        document.getElementById('resultado').textContent = `Você está correto! A soma de ${n1} e ${n2} é igual a ${soma}!`;
    } else {
        document.getElementById('resultado').textContent = `Você errou! A solução é ${n1} + ${n2} = ${soma}`;
    }
} else if (sabe.trim().toLowerCase() === 'não') {
    document.getElementById('resultado').textContent = `Tudo bem! A solução é ${n1} + ${n2} = ${soma}. Agora você aprendeu!`;
} else {
    document.getElementById('resultado').textContent = `Dado inválido! Digite "sim" ou "não".`;
}
