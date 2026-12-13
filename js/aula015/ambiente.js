let num = [5,8,7,8,4]
num.sort()
num.push(1)
num.sort()
console.log(`Nosso vetor é o ${num}`)
console.log(`O vetor tem ${num.length} posições`)
console.log(`O primeiro valor do vetor é ${num[0]}`)
let pos = num.indexOf(2)
if(pos == -1){
    console.log(`O valor não foi encontrado!`)
}else{
    console.log(`o valor 8 está na posição ${pos}`)
}
