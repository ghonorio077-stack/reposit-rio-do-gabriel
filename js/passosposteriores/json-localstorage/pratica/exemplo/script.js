let tarefas = JSON.parse(localStorage.getItem("minhasTarefas")) || [];

function salvarTarefa(){
    localStorage.setItem("minhasTarefas", JSON.stringify(tarefas))
}

function addTarefa(nome){
    const novaTarefa = {
        id: Date.now(),
        nome,
        feito: false
    }

    tarefas.push(novaTarefa)
    salvarTarefa()
    console.log("Lista atualizada", tarefas)
}

function alternarTarefa(id){
    tarefas = tarefas.map((tarefa) =>
        tarefa.id === id ? {...tarefa, feito: !tarefa.feito} : tarefa
    );

    salvarTarefa();
    console.log("Atualizadas:", tarefas)
}

function removerTarefa(id){
        tarefas = tarefas.filter((tarefa) => tarefa.id !== id
    );

    salvarTarefa()
    console.log("Restantes:", tarefas)
}