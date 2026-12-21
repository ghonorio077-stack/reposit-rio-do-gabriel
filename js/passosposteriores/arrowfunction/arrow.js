function subtracao(a,b){
    return a-b;
}

const subtracao2 = (a,b) => a-b;



function somar2(a){
    return a+2;
}

const somar2versao2 = a => a+2;



function diadomes(){
    return (new Date()).getDate();
}




function superfuncao(a,b){
    let subtracao = a-b;
    subtracao = subtracao - 2
    //subtracao -= 2
    let diadomes = (new Date()).getDate();
    return diadomes;
}

const superfuncao2= (a,b) => {
    let subtracao = a-b;
    subtracao = subtracao - 2
    //subtracao -= 2
    let diadomes = (new Date()).getDate();
    return diadomes;
}





const diadomes2 = () => (new Date()).getDate();



console.log(diadomes2());