const perfil =
    localStorage.getItem("perfil");

if(perfil !== "gestor"){

    alert(
        "Acesso permitido apenas para gestores."
    );

    window.location.href =
        "dashboard.html";

}

const tabela =
document.getElementById(
    "tabelaTurmas"
);

async function carregarTurmas(){

    const resposta =
        await fetch("/api/turmas");

    const turmas =
        await resposta.json();

    tabela.innerHTML = "";

    for (const t of turmas) {

    const respostaJovens =
        await fetch(
            "/api/turmas/" + t.id + "/jovens"
        );

    const jovens =
        await respostaJovens.json();

    tabela.innerHTML += `

    <tr>

        <td>${t.nome}</td>

        <td>${t.curso}</td>

        <td>${t.turno}</td>

        <td>${t.educador}</td>

        <td>${jovens.length}</td>

        <td>

            <button onclick="verJovens(${t.id})">

                👥 Ver Jovens

            </button>

        </td>

    </tr>

    `;
    };

}

async function salvarTurma(){

    if(
    localStorage.getItem("perfil")
    !==
    "gestor"
){

    alert(
        "Somente gestores podem cadastrar turmas."
    );

    return;

}
    const nome =
        document.getElementById("nome").value;

    const curso =
        document.getElementById("curso").value;

    const turno =
        document.getElementById("turno").value;

    const educador =
        document.getElementById("educador").value;

    const resposta = await fetch(

        "/api/turmas",

        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                nome,
                curso,
                turno,
                educador

            })

        }

    );

    if(resposta.ok){

        document.getElementById("nome").value = "";
        document.getElementById("curso").value = "";
        document.getElementById("turno").value = "";
        document.getElementById("educador").value = "";

        carregarTurmas();

    }

}

carregarTurmas();
async function verJovens(id){

    const resposta =
        await fetch(
            "/api/turmas/" + id + "/jovens"
        );

    const jovens =
        await resposta.json();

    let lista = "";

    jovens.forEach(j => {

        lista +=
            "- " + j.nome + "\n";

    });

    alert(

        "Jovens da turma:\n\n" +
        lista

    );

}