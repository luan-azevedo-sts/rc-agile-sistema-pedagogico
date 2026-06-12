const naoAbordado =
document.getElementById("naoAbordado");

const emAndamento =
document.getElementById("emAndamento");

const concluido =
document.getElementById("concluido");

let cardArrastado = null;

async function carregarKanban(){

    const resposta =
    await fetch("/api/kanban");

    const cards =
    await resposta.json();

    naoAbordado.innerHTML =
      "<h2>🔵 Não Abordado</h2>";

    emAndamento.innerHTML =
      "<h2>🟡 Em Andamento</h2>";

    concluido.innerHTML =
      "<h2>🟢 Concluído</h2>";

    cards.forEach(card=>{

        const div =
        document.createElement("div");

        div.classList.add("card-kanban");

        div.draggable = true;

        div.dataset.id = card.id;

        div.innerHTML = `

            <h4>${card.titulo}</h4>

            <p>${card.turma}</p>

        `;

        div.addEventListener("dragstart", ()=>{

            cardArrastado = card.id;

        });

        if(card.status === "Não Abordado"){

            naoAbordado.appendChild(div);

        }

        if(card.status === "Em Andamento"){

            emAndamento.appendChild(div);

        }

        if(card.status === "Concluído"){

            concluido.appendChild(div);

        }

    });

}

async function alterarStatus(id,status){

    await fetch(

        "/api/kanban/" + id,

        {
            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                status
            })

        }

    );

    carregarKanban();

}

function configurarDrop(coluna,status){

    coluna.addEventListener("dragover",(e)=>{

        e.preventDefault();

    });

    coluna.addEventListener("drop",()=>{

        alterarStatus(
            cardArrastado,
            status
        );

    });

}

configurarDrop(
    naoAbordado,
    "Não Abordado"
);

configurarDrop(
    emAndamento,
    "Em Andamento"
);

configurarDrop(
    concluido,
    "Concluído"
);

carregarKanban();