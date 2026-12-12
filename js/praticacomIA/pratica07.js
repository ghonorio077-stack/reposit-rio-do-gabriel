let resposta = prompt('Dificuldades com tabuada? Digite o número e irei lhe mostrar a tabuada dele!');

while (resposta !== null && (resposta === '' || isNaN(resposta))) {
    alert('Você precisa escrever algum número!');
    resposta = prompt('Digite-o.');
}

if (resposta === null) {
    document.getElementById('resultado').textContent = 'Você cancelou o exercício.';
} else {
    let numero = Number(resposta);

    for (let multiplicador = 1; multiplicador <= 10; multiplicador++) {
        document.getElementById('resultado').textContent += numero + ' x ' + multiplicador + ' = ' + numero * multiplicador + '\n';
    }
}