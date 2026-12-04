var chaveProgresso = "desafiosLogicaConcluidos";
var exerciciosConcluidos = JSON.parse(localStorage.getItem(chaveProgresso));

if (exerciciosConcluidos === null) {
    exerciciosConcluidos = ["1", "2"];
    localStorage.setItem(chaveProgresso, JSON.stringify(exerciciosConcluidos));
}

var botoesConclusao = document.querySelectorAll(".botao-conclusao");

for (var i = 0; i < botoesConclusao.length; i++) {
    var botao = botoesConclusao[i];
    var idExercicio = botao.getAttribute("data-exercicio");
    var item = botao.closest("li");

    if (exerciciosConcluidos.indexOf(idExercicio) !== -1) {
        botao.textContent = "Desmarcar como concluído";
        botao.setAttribute("aria-pressed", "true");
        item.classList.add("concluido");
    }

    botao.addEventListener("click", function () {
        var id = this.getAttribute("data-exercicio");
        var itemClicado = this.closest("li");
        var estaConcluido = this.getAttribute("aria-pressed") === "true";

        if (estaConcluido) {
            this.textContent = "Marcar como concluído";
            this.setAttribute("aria-pressed", "false");
            itemClicado.classList.remove("concluido");
            exerciciosConcluidos.splice(exerciciosConcluidos.indexOf(id), 1);
        } else {
            this.textContent = "Desmarcar como concluído";
            this.setAttribute("aria-pressed", "true");
            itemClicado.classList.add("concluido");
            exerciciosConcluidos.push(id);
        }

        localStorage.setItem(chaveProgresso, JSON.stringify(exerciciosConcluidos));
    });
}
