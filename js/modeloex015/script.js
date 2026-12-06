function verificar() {
    var data = new Date()
    var ano = data.getFullYear()
    var fano = document.getElementById('txtano')
    var res = document.querySelector('div#res')
    if (fano.value.length == 0 || fano.value > ano) {
        alert('[ERRO] Verifique os dados e tente novamente.')
    } else {
        var fsex = document.getElementsByName('radsex')
        var idade = ano - Number(fano.value)
        var genero = ''
        var img = document.createElement('img')
        img.classList.add('avatar-redondo')
        if (fsex[0].checked) {
            genero = 'homem'

            if(idade >=0 && idade < 10){
                //cria
                img.setAttribute('src', 'imagens/foto-cria-masc.jpg')
            } else if (idade < 21){
                //jove
                img.setAttribute('src', 'imagens/foto-jovem-masc.jpg')
            } else if (idade<50){
                //adulto
                img.setAttribute('src', 'imagens/foto-adulto-masc.jpg')
            } else {
                //idoso
                img.setAttribute('src', 'imagens/foto-idoso-masc.jpg')
            }
            
        } else if (fsex[1].checked) {
            genero = 'mulher'

            if(idade >=0 && idade < 10){
                //cria
                img.setAttribute('src', 'imagens/foto-cria-fem.jpg')
            } else if (idade < 21){
                //jove
                img.setAttribute('src', 'imagens/foto-jovem-fem.jpg')
            } else if (idade<50){
                //adulto
                img.setAttribute('src', 'imagens/foto-adulto-fem.jpg')
            } else {
                //idoso
                img.setAttribute('src', 'imagens/foto-idoso-fem.jpg')
            }

        }
        res.style.textAlign = 'center'
        res.innerHTML = `Detectamos um(a) ${genero} com ${idade} anos.`
        res.appendChild(img)
    }
}