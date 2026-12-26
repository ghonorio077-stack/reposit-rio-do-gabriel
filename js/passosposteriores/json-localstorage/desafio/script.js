function carregarTarefas(){
    const dados = localStorage.getItem("minhasTarefas")

    if(!dados){
        return [];
    }

    return JSON.parse(dados);
} 

function adicionarTarefa(titulo, tempoMinutos){
    const tarefas = carregarTarefas()
    const novaTarefa = {
        id: Date.now(),
        titulo,
        tempoMinutos,
        concluida:false,
    };
}