/*

    DOMINANDO ARRAYS no JS

    Map(Mapear item por item do Array)
        - Criar um novo array com a mesma quantidade de itens do array original.
        - O novo array você pode alterar oque quiser em relação do array original.
        - Você tem acesso a 3 dados:
            - Item por Item do array
            - Posição atual do array
            - Array completo

     Reduce (Reduzir o Array a um único valor)
        - Reduz um array inteiro a um ÚNICO valor
        - Você tem acesso a 4 dados:
            - Acumulador
            - Valor Atual
            - Posição atual
            - Array Completo  
            
    Filter (Filtrar o array)
        - Cria um novo array filtrando os valores desejados do array Original
        - Você tem acesso a 3 dados:
            - Item por Item do array
            - Posição atual do Array
            - Array Completo

*/            





/*
const numeros = [1,2,3,4,5]

const dobroN = numeros.map((numero, index, arrayCompleto) => {
    return numero * 4
})

console.log(dobroN)
*/





const produtos = [
  { id: 1, nome: "Smartphone Galaxy S21", preco: 3999.99, temDesconto: true, quantidade: 1 },
  { id: 2, nome: "Notebook Dell Inspiron", preco: 4500.00, temDesconto: false, quantidade: 3 },
  { id: 3, nome: "Smart TV LG 55", preco: 2799.00, temDesconto: true, quantidade: 5 },
  { id: 4, nome: "Fone de Ouvido Bluetooth JBL", preco: 299.90, temDesconto: false, quantidade: 2 },
  { id: 5, nome: "Câmera DSLR Canon", preco: 3200.00, temDesconto: true, quantidade: 1 },
  { id: 6, nome: "Tablet iPad Air", preco: 4199.00, temDesconto: false, quantidade: 8 },
  { id: 7, nome: "Console PlayStation 5", preco: 4699.00, temDesconto: true, quantidade: 2 },
  { id: 8, nome: "Smartwatch Apple Watch", preco: 2499.00, temDesconto: false, quantidade: 7 },
  { id: 9, nome: "Impressora HP Multifuncional", preco: 599.90, temDesconto: true, quantidade: 5 },
  { id: 10, nome: "Caixa de Som Portátil Sony", preco: 1000.00, temDesconto: false, quantidade: 3 }
];







//CRIAR UM NOVO ARRAY FORMATANDO A MOEDA E DANDO DESCONTO AOS CLIENTES

const novosProdutos = produtos.map((produto) => {
  const precoBruto = produto.temDesconto ? produto.preco * 0.9 : produto.preco;
  const precoLimpo = Math.round(precoBruto * 100) / 100;

  return {
    id: produto.id,
    nome: produto.nome,
    preco: precoLimpo,
    precoFormatado: precoLimpo.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    }),
    quantidade: produto.quantidade,
    temDesconto: produto.temDesconto,
  };
});

//console.log(novosProdutos);






//QUAL SERÁ O FATURAMENTO SE VENDERMOS TODO O ESTOQUE?

const totalVendas = produtos.reduce((acumulador, produto) =>{


    return acumulador + (produto.preco * produto.quantidade)
},0)

//console.log(totalVendas.toLocaleString("pt-BR", {
//      style: "currency",
//      currency: "BRL",
//    }))

/*
const numeros = [1,2,3,4,5]

const soma = numeros.reduce((acumulador, atual) => {
    const total = acumulador + atual

    return total
},10)

console.log(soma)
*/








//FILTRAR SOMENTE OS PRODUTOS EM PROMOÇÃO

const promocao = produtos.filter(produto => !produto.temDesconto)

//console.log(promocao)





/*
const numeros = [1,2,3,4,5,6,7,8,9,10]

const pares = numeros.filter(numero => {
    return numero % 2 === 0
})

console.log(pares)
*/




//ADD + 10 EM CADA PRODUTO
//FILTRAR SÓ OS EM PROMOÇÃO
//SABER QUAL É O FATURAMENTO SE VENDERMOS TODOS EM PROMOÇÃO
//NUM SÓ CODE

const faturamentoTotal = produtos
    .map(produto => {
        return {...produto, quantidade: produto.quantidade + 10}
    })
    .filter(produto => produto.temDesconto)
    .reduce(
        (acumulador, produto) => acumulador + (produto.preco * produto.quantidade)
        ,0
)



console.log(faturamentoTotal.toLocaleString('pt-br', {style: 'currency', currency: 'BRL'}))