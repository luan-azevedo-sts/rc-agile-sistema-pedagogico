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
    "tabelaEducadores"
);

async function carregarEducadores(){

    const resposta =
    await fetch(
        "/api/educadores"
    );

    const educadores =
    await resposta.json();

    tabela.innerHTML = "";

    educadores.forEach(e => {

    tabela.innerHTML += `

    <tr>

        <td>${e.nome}</td>

        <td>${e.formacao}</td>

        <td>${e.email}</td>

        <td>${e.turma}</td>

        <td>${e.perfil}</td>

        <td>

            <button onclick="editarEducador(${e.id})">

                ✏️

            </button>

            <button onclick="excluirEducador(${e.id})">

                🗑️

            </button>

        </td>

    </tr>

    `;

});

}

carregarEducadores();
async function salvarEducador(){

    if(
    localStorage.getItem("perfil")
    !==
    "gestor"
){

    alert(
        "Somente gestores podem cadastrar educadores."
    );

    return;

}

    const nome =
        document.getElementById("nome").value;

    const formacao =
        document.getElementById("formacao").value;

    const email =
        document.getElementById("email").value;

    const turma =
        document.getElementById("turma").value;

    const perfil =
        document.getElementById("perfil").value;

    const resposta = await fetch(

        "/api/educadores",

        {

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                nome,
                formacao,
                email,
                turma,
                perfil

            })

        }

    );

    if(resposta.ok){

        document.getElementById("nome").value = "";
        document.getElementById("formacao").value = "";
        document.getElementById("email").value = "";
        document.getElementById("turma").value = "";

        carregarEducadores();

    }

}
async function excluirEducador(id){

    const confirmar = confirm(

        "Deseja excluir este educador?"

    );

    if(!confirmar){

        return;

    }

    await fetch(

        "/api/educadores/" + id,

        {

            method:"DELETE"

        }

    );

    carregarEducadores();

}
async function editarEducador(id){

    const resposta =
        await fetch("/api/educadores");

    const educadores =
        await resposta.json();

    const educador =
        educadores.find(e => e.id == id);

    const nome = prompt(
        "Nome:",
        educador.nome
    );

    if(!nome){
        return;
    }

    const formacao = prompt(
        "Formação:",
        educador.formacao
    );

    const email = prompt(
        "Email:",
        educador.email
    );

    const turma = prompt(
        "Turma:",
        educador.turma
    );

    const perfil = prompt(
        "Perfil:",
        educador.perfil
    );

    await fetch(

        "/api/educadores/" + id,

        {

            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({

                nome,
                formacao,
                email,
                turma,
                perfil

            })

        }

    );

    carregarEducadores();

}