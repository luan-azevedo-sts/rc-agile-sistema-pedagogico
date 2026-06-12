const tabela =
    document.getElementById("tabelaOcorrencias");

const filtroTurma =
    document.getElementById("filtroTurma");

const selectJovem =
    document.getElementById("jovem");

async function aprovar(id){

if(
    localStorage.getItem("perfil")
    !==
    "gestor"
){

    alert(
        "Somente gestores podem aprovar ocorrências."
    );

    return;

}

    await fetch(

        "/api/ocorrencias/" + id + "/status",

        {
            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                status:"Aprovado"

            })

        }

    );

    carregarOcorrencias();

}

async function rejeitar(id){

    if(
    localStorage.getItem("perfil")
    !==
    "gestor"
){

    alert(
        "Somente gestores podem rejeitar ocorrências."
    );

    return;

}
    await fetch(

        "/api/ocorrencias/" + id + "/status",

        {
            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                status:"Rejeitado"

            })

        }

    );

    carregarOcorrencias();

}

async function carregarJovens(){

    const resposta =
        await fetch("/api/jovens");

    const jovens =
        await resposta.json();

    selectJovem.innerHTML = "";

    filtroTurma.innerHTML = `
        <option value="">
            Todas as Turmas
        </option>
    `;

    const turmas =
        [...new Set(jovens.map(j => j.turma))];

    turmas.forEach(turma => {

        if(turma){

            filtroTurma.innerHTML += `
                <option value="${turma}">
                    ${turma}
                </option>
            `;

        }

    });

    jovens.forEach(jovem => {

        selectJovem.innerHTML += `
            <option value="${jovem.id}">
                ${jovem.nome}
            </option>
        `;

    });

}


    carregarOcorrencias();


async function carregarOcorrencias(){

    const resposta =
        await fetch("/api/ocorrencias");

    const ocorrencias =
        await resposta.json();
        tabela.innerHTML = "";
        const turmaSelecionada =

filtroTurma.value;
let listaFiltrada =
ocorrencias;
if(turmaSelecionada){

    listaFiltrada =

    ocorrencias.filter(o =>

        o.turma === turmaSelecionada

    );

}

    tabela.innerHTML = "";

listaFiltrada.forEach(o => {

    tabela.innerHTML += `

        <tr>

            <td>${o.jovem_nome}</td>

            <td>${o.tipo}</td>

            <td>${o.descricao}</td>

            <td>${o.educador}</td>

            <td>${o.data_registro}</td>

            <td>${o.status}</td>

           <td>

    ${
        localStorage.getItem("perfil")
        ===
        "gestor"

        ?

        `

        <button onclick="aprovar(${o.id})">

            Aprovar

        </button>

        <button onclick="rejeitar(${o.id})">

            Rejeitar

        </button>

        `

        :

        ""

    }

</td>

        </tr>

    `;

});
}

async function salvarOcorrencia(){


    const tipo =
        document.getElementById("tipo").value;

    const descricao =
        document.getElementById("descricao").value;

    const resposta = await fetch(

        "/api/ocorrencias",

        {
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                jovem_id,
                tipo,
                descricao,
                educador:"Bruna"

            })

        }

    );

    if(resposta.ok){

        document.getElementById("descricao").value="";

        carregarOcorrencias();

    }

}
filtroTurma.addEventListener(
    "change",
    carregarOcorrencias
);

carregarOcorrencias();
filtroTurma.addEventListener(

    "change",

    carregarOcorrencias

);