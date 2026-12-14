let num = document.getElementById("numero");
let lista = document.getElementById("lista");
let res = document.getElementById("res");
let valores = [];

function isNumero(n) {
  if (Number(n) >= 1 && Number(n) <= 100) {
    return true;
  } else {
    return false;
  }
}

function inLista(n, l) {
  if (l.indexOf(Number(n)) != -1) {
    return true;
  } else {
    return false;
  }
}

function add() {
  if (isNumero(num.value) && !inLista(num.value, valores)) {
    let valor = Number(num.value);
    valores.push(valor);

    let item = document.createElement("option");
    item.text = `Valor ${valor} adicionado!`;
    lista.appendChild(item);

    num.value = "";
    num.focus();
  } else {
    alert("Valor inválido ou já encontrado na lista!");
  }
}

function finalizar() {
  if (valores.length == 0) {
    alert("A lista está vazia. Adicione um número!");
    return;
  }
  res.innerHTML += `Ao todo, temos ${valores.length} números cadastrados`;

  let maior = valores[0];
  for (let i = 1; i < valores.length; i++) {
    if (valores[i] > maior) {
      maior = valores[i];
    }
  }
  res.innerHTML += `<p>O maior valor informado é ${maior}</p>`;

  let menor = valores[0];
  for (let i = 1; i < valores.length; i++) {
    if (valores[i] < menor) {
      menor = valores[i];
    }
  }
  res.innerHTML += `<p>O menor valor informado é ${menor}</p>`;

  let soma = 0;
  for (let i = 0; i < valores.length; i++) {
    soma += valores[i];
  }
  res.innerHTML += `<p>Somando todos os valores, temos ${soma}</p>`;

  let media = soma/valores.length
  res.innerHTML += `<p>A média dos valores informados é ${media}</p>`;
}
