/*
const nomeLocal = "Gabriel"

localStorage.setItem("nome", nomeLocal)

const nome = localStorage.getItem("nome")
console.log(nome)

localStorage.removeItem("nome")
localStorage.clear()
*/



/*
const usuario = {
    nome: "Gabriel",
    email: "ghonorio077@gmail.com",
    senha: "123",
}

localStorage.setItem('usuario', JSON.stringify(usuario))

const nomeUsuario = JSON.parse(localStorage.getItem("usuario"))

console.log(usuario.nome)
console.log('-----')
console.log(nomeUsuario.email)
*/


document.addEventListener('DOMContentLoaded', function(){
    const login = document.getElementById('Login')
    const localStorageUser = localStorage.getItem("usuario")
    login.innerHTML = localStorageUser
})

function getName(){
    const nomeUsuario = document.getElementById('nome-usuario').value
    const login = document.getElementById('Login')

    localStorage.setItem("usuario", nomeUsuario)

    const localStorageUser = localStorage.getItem("usuario")

    login.innerHTML = localStorageUser

}