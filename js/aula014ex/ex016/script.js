var campoinicio = document.getElementById('inicio')
var campofim = document.getElementById('fim')
var campopasso = document.getElementById('passo')
var campocontar = document.getElementById('contar')
var res = document.getElementById('resultado')

campocontar.addEventListener('click', function() {
    if(campoinicio.value == ''){
        alert('Digite o início!')
        return
    }

    if (campofim.value == '') {
        alert('Digite o fim!')
        return
    }

    var inicio = Number(campoinicio.value)
    var fim = Number(campofim.value)
    var passo = Number(campopasso.value)

    if(passo<=0){
        alert('Passo inválido! Considerarei o passo como 1.')
        passo = 1
        campopasso.value = passo
    }

    res.innerHTML = 'Contando:  <br>'

    if(inicio<= fim){
        for(var contador = inicio; contador <= fim;contador+= passo){
            res.innerHTML+= contador + ' -> '
        }
    }else{
        for(var contador = inicio;contador >= fim; contador -= passo){
            res.innerHTML += contador + ' -> '
        } 
    }
    res.innerHTML += 'Fim!'
})