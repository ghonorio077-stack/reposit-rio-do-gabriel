// 1. OBJETO person
// Chaves: name, age, job, instagram
const person = {
    name: 'Gabriel',
    age: '23',
    job: 'software engineer',
    instagram: '_.gabrielhonorio',
};

// 2. OBJETO jobInfo
// Chaves: yearsofExperience, stacks
const jobInfo = {
    yearsofExperience: 3,

    // ARRAY stacks
    // Índices: 0 = javascript; 1 = html
    stacks: ['javascript', 'html'],
};

// 3. OBJETO result
// Contém todas as propriedades de person e jobInfo
const result = {
    ...person,
    ...jobInfo,
};

console.log(result);


// 4. Desestruturação do OBJETO person
// name recebe person.name
// age recebe person.age
// ig recebe person.instagram
const { name, age, instagram: ig } = person;

console.log(name, age, ig);


// 5. ARRAY frutas
// Índices: 0 = maçã; 1 = banana; 2 = abacate
const frutas = ['maçã', 'banana', 'abacate'];

/*
// 6. Desestruturação do ARRAY frutas
// fruta1 recebe o elemento do índice 0
// fruta2 recebe o elemento do índice 1
// restFruits recebe os elementos restantes em outro ARRAY
const [fruta1, fruta2, ...restFruits] = frutas;

console.log(fruta1, fruta2, restFruits);
*/

const updatedFruits = [...frutas, 'laranja'];
console.log(updatedFruits)

const numbers1 = [1, 2 ,3 ]
const numbers2 = [5,6,7]

const numbers3 = [
    ...numbers1,
    4,
    ...numbers2,
];

console.log(numbers3)