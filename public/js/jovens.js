const perfil =
    localStorage.getItem("perfil");

if(perfil === "educador"){

    alert(
        "Acesso não autorizado."
    );

    window.location.href =
        "dashboard.html";

}
const pesquisa =
document.getElementById(
    "pesquisa"
);
const tabela = document.getElementById("tabelaJovens");

async function salvarJovem(){

    if(
    localStorage.getItem("perfil")
    !==
    "gestor"
){

    alert(
        "Somente gestores podem cadastrar jovens."
    );

    return;

}

    const nome =
        document.getElementById("nome").value;

    const empresa =
        document.getElementById("empresa").value;

    if(!nome || !empresa){

        alert("Preencha todos os campos");

        return;

    }

    const resposta = await fetch(
        "/api/jovens",
        {
            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                nome,
                empresa
            })
        }
    );

    if(resposta.ok){

        document.getElementById("nome").value = "";

        document.getElementById("empresa").value = "";

        carregarJovens();

        alert("Jovem cadastrado com sucesso!");

    }

}
async function carregarJovens(){

    try{

        const resposta = await fetch("/api/jovens");

       listaJovens = await resposta.json();

        tabela.innerHTML = "";

        listaJovens.forEach(jovem => {

            tabela.innerHTML += `
                <tr>

                    <td>${jovem.nome}</td>

                    <td>${jovem.empresa}</td>
                    <td>

    <button
    onclick="verHistorico(${jovem.id}, '${jovem.nome}')">

    Histórico

</button>

</td>

                    <td>

    ${
        localStorage.getItem("perfil")
        ===
        "gestor"

        ?

        `

        <button onclick="editar(${jovem.id})">

            Editar

        </button>

        <button onclick="excluir(${jovem.id})">

            Excluir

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
    catch(error){

        console.error(error);

    }

}

async function editar(id){

    const novoNome =
        prompt("Novo nome:");

    if(!novoNome){
        return;
    }

    const novaEmpresa =
        prompt("Nova empresa:");

    if(!novaEmpresa){
        return;
    }

    const resposta = await fetch(
        "/api/jovens/" + id,
        {
            method:"PUT",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify({
                nome:novoNome,
                empresa:novaEmpresa
            })
        }
    );

    if(resposta.ok){

        carregarJovens();

        alert("Jovem atualizado!");

    }

}

async function excluir(id){

    if(
    localStorage.getItem("perfil")
    !==
    "gestor"
){

    alert(
        "Somente gestores podem excluir jovens."
    );

    return;

}
    const confirmar =
        confirm("Deseja realmente excluir?");

    if(!confirmar){

        return;

    }

    const resposta = await fetch(
        "/api/jovens/" + id,
        {
            method:"DELETE"
        }
    );

    if(resposta.ok){

        carregarJovens();

    }

}

carregarJovens();
function pesquisarJovens(){

    const texto =
        pesquisa.value.toLowerCase();

    const filtrados =

        listaJovens.filter(j =>

            j.nome
            .toLowerCase()
            .includes(texto)

        );

    tabela.innerHTML = "";

    filtrados.forEach(jovem => {

        tabela.innerHTML += `

            <tr>

                <td>${jovem.nome}</td>

                <td>${jovem.empresa}</td>

            </tr>

        `;

    });

}
pesquisa.addEventListener(

    "keyup",

    pesquisarJovens

);
async function verHistorico(id,nome){

    const resposta =
    await fetch(

        "/api/jovens/" +
        id +
        "/perfil"

    );

const dados =
    await resposta.json();

    const jovem =
    dados.jovem;

const historico =
    dados.ocorrencias;

const elogios =

    historico.filter(

        h => h.tipo === "Elogio"

    ).length;

const destaques =

    historico.filter(

        h => h.tipo === "Destaque"

    ).length;

const faltas =

    historico.filter(

        h => h.tipo === "Falta"

    ).length;

const advertencias =

    historico.filter(

        h => h.tipo === "Advertência"

    ).length;

    document.getElementById(
        "tituloHistorico"
    ).innerText =
        nome;

    const conteudo =
        document.getElementById(
            "conteudoHistorico"
        );

   conteudo.innerHTML = `

    <h3>
        ${jovem.nome}
    </h3>

    <p>
        <strong>Empresa:</strong>
        ${jovem.empresa}
    </p>

    <p>
        <strong>Turma:</strong>
        ${jovem.turma}
    </p>

    <hr>

    <h3>
        📊 Indicadores
    </h3>

    <p>
        Elogios: ${elogios}
    </p>

    <p>
        Destaques: ${destaques}
    </p>

    <p>
        Faltas: ${faltas}
    </p>

    <p>
        Advertências: ${advertencias}
    </p>

    <hr>

    <h3>
        Histórico de Ocorrências
    </h3>

`;

    if(historico.length === 0){

        conteudo.innerHTML = `
            <p>
                Nenhuma ocorrência registrada.
            </p>
        `;

    }

    historico.forEach(h => {

        conteudo.innerHTML += `

            <div class="card">

                <h4>${h.tipo}</h4>

                <p>
                    ${h.descricao}
                </p>

                <p>
                    ${h.status}
                </p>

                <p>
                    ${h.data_registro}
                </p>

            </div>

        `;

    });

    document.getElementById(
        "modalHistorico"
    ).style.display =
        "block";

}

function fecharModal(){

    document.getElementById(
        "modalHistorico"
    ).style.display =
        "none";

}