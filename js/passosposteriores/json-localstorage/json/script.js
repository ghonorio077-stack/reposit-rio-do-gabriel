const objs = [
    {
        "nome": "Gabriel",
        "idade": 14,
        "esta_trabalhando": true,
        "detalhes_profissao":{
            "profissao": "Software Engineer",
            "empresa": "Empresa X"
        },
        "hobbies": ["Programar", "Correr", "Ler"]
    },
    {
        "nome": "Alice",
        "idade": 14,
        "esta_trabalhando": false,
        "detalhes_profissao":{
            "profissao": "Doctor",
            "empresa": null
        },
        "hobbies": ["Academia", "Assistir", "Ler"]
    }
]


//JSON
//converter objeto para json
const jsonData =  JSON.stringify(objs)

console.log(objs)
console.log(typeof jsonData)


//CONVERTER JSON PARA OBJETO
const objData = JSON.parse(jsonData)

console.log(objData)
console.log(typeof objData)

objData.map((pessoa) => {
    console.log(pessoa.nome)
})