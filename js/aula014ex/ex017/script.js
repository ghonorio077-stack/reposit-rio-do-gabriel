var campoNumero = document.getElementById('numero')
var botaoGerar = document.getElementById('gerar')
var listaTabuada = document.getElementById('tabuada')

botaoGerar.addEventListener('click', function(){
    if(campoNumero.value == ''){
        alert('Digite um número primeiro!')
        return
    }
    var numero = Number(campoNumero.value)
    listaTabuada.innerHTML = ''
    for (var contador = 1; contador <= 10; contador++)  {
        var item = document.createElement('option')
        item.text = numero + ' x ' + contador + ' = ' + numero * contador
        listaTabuada.appendChild(item)
}
})

