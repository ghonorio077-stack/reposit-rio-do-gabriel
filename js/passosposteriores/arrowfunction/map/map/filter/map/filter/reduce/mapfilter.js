const numbers = [1,2,3,4,5];

const numbersMultipliedByTwo = numbers.map(function(number){
    return number * 2
})

const ages = [8, 13, 27, 30, 22, 40];

//const evenparesAges = ages.filter(function(age){
//    return age % 2 === 0
//})

const sumOfages = ages.reduce(function(age, accumulator){
    return accumulator + age
}, 0)

console.log(sumOfages)



const entradas = [250, 100, 250, 50, 750];

// 1. MAP: "Quero transformar cada valor em 80% dele"
const fundoCuritiba = entradas.map(valor => valor * 0.8);
// Resultado: [200, 80, 200, 40, 600]

// 2. FILTER: "Quero só as entradas de fumo (250 ou mais)"
const apenasFumo = entradas.filter(valor => valor >= 250);
// Resultado: [250, 250, 750]

// 3. REDUCE: "Quero somar tudo para saber o total"
const total = entradas.reduce((acumulador, valor) => acumulador + valor, 0);
// Resultado: 1400