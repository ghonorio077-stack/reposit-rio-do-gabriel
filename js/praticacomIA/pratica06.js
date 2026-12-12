let nota1 = Number(prompt('Qual a primeira nota?'));
let nota2 = Number(prompt('E qual sua segunda nota?'));
let nota3 = Number(prompt('E por último, qual a sua terceira nota?'));

if (nota1 >= 0 && nota1 <= 10 && nota2 >= 0 && nota2 <= 10 && nota3 >= 0 && nota3 <= 10) {
    let media = ((nota1 + nota2 + nota3) / 3).toFixed(1);

    if (Number(media) >= 7) {
        document.getElementById('resultado').textContent = `Você foi aprovado(a)! Sua média foi de ${media}! Parabéns!`;
    } else {
        document.getElementById('resultado').textContent = `Pode melhorar! Média = ${media}`;
    }
} else {
    document.getElementById('resultado').textContent = 'Valores não aceitos! Use notas de 0 a 10.';
}