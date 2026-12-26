const form = document.getElementById("form-afazer");
const inputAfazer = document.getElementById("input-afazer");
const inputMinutos = document.getElementById("input-minutos");
const lista = document.getElementById("lista");
const resultado = document.getElementById("resultado");

function carregarTarefas() {
  const salvo = localStorage.getItem("tarefas");
  if (!salvo) {
    return [];
  }
  return JSON.parse(salvo);
}

let tarefas = carregarTarefas();

function salvarTarefas() {
  localStorage.setItem("tarefas", JSON.stringify(tarefas));
}

function alternarConcluida(id) {
  tarefas = tarefas.map((tarefa) => {
    if (tarefa.id === id) {
      return {
        id: tarefa.id,
        titulo: tarefa.titulo,
        minutos: tarefa.minutos,
        concluida: !tarefa.concluida
      };
    }
    return tarefa;
  });

  salvarTarefas();
  renderizar();
}

function removerTarefa(id) {
  tarefas = tarefas.filter((tarefa) => tarefa.id !== id);
  salvarTarefas();
  renderizar();
}

function renderizar() {
  lista.innerHTML = "";

  tarefas.forEach((tarefa) => {
    const li = document.createElement("li");
    li.classList.add("item");
    if (tarefa.concluida) {
      li.classList.add("concluida");
    }

    const texto = document.createElement("span");
    texto.classList.add("texto");
    texto.textContent = `${tarefa.titulo} - ${tarefa.minutos} min`;

    const acoes = document.createElement("div");
    acoes.classList.add("acoes");

    const btnConcluir = document.createElement("button");
    btnConcluir.type = "button";
    btnConcluir.textContent = tarefa.concluida ? "Desfazer" : "Concluir";
    btnConcluir.addEventListener("click", () => alternarConcluida(tarefa.id));

    const btnRemover = document.createElement("button");
    btnRemover.type = "button";
    btnRemover.classList.add("btn-remover");
    btnRemover.textContent = "Remover";
    btnRemover.addEventListener("click", () => removerTarefa(tarefa.id));

    acoes.append(btnConcluir, btnRemover);
    li.append(texto, acoes);
    lista.appendChild(li);
  });

  const totalMin = tarefas.reduce((soma, tarefa) => soma + tarefa.minutos, 0);
  resultado.textContent = `${tarefas.length} itens • ${totalMin} min`;
}

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const titulo = inputAfazer.value.trim();
  const minutos = Number(inputMinutos.value);

  if (!titulo || !minutos || minutos <= 0) {
    return;
  }

  const novaTarefa = {
    id: Date.now(),
    titulo,
    minutos,
    concluida: false
  };

  tarefas.push(novaTarefa);
  salvarTarefas();

  inputAfazer.value = "";
  inputMinutos.value = "";
  inputAfazer.focus();
  renderizar();
});

renderizar();