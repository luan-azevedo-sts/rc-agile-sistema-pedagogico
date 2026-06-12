

    async function carregarDashboard(){

    console.log("Dashboard carregou");

    const resposta =
        await fetch("/api/dashboard");

    const dados =
        await resposta.json();

    document.getElementById(
        "totalJovens"
    ).innerText =
        dados.totalJovens;

    document.getElementById(
        "totalTurmas"
    ).innerText =
        dados.totalTurmas;

    document.getElementById(
        "totalEducadores"
    ).innerText =
        dados.totalEducadores;

    document.getElementById(
        "pendentes"
    ).innerText =
        dados.pendentes;
    
    document.getElementById(
    "totalOcorrencias"
).innerText =
    dados.totalOcorrencias;

document.getElementById(
    "aprovadas"
).innerText =
    dados.aprovadas;

document.getElementById(
    "rejeitadas"
).innerText =
    dados.rejeitadas;

}

async function carregarJovens(){

    const resposta =
        await fetch("/api/jovens");

    const jovens =
        await resposta.json();

    const tbody =
        document.getElementById(
            "jovens"
        );

    tbody.innerHTML = "";

    jovens.forEach(jovem => {

        tbody.innerHTML += `
            <tr>
                <td>${jovem.nome}</td>
                <td>${jovem.empresa}</td>
            </tr>
        `;

    });

}

async function carregarAlertas(){

    const resposta =
        await fetch("/api/alertas");

    const dados =
        await resposta.json();

    const alertas =
        document.getElementById(
            "alertas"
        );

    alertas.innerHTML = "";

    alertas.innerHTML += `
        <h3>
            ⚠ Jovens com Faltas
        </h3>
    `;

    dados.faltas.forEach(j => {

        alertas.innerHTML += `
            <p>

                ${j.nome}
                (${j.total} faltas)

            </p>
        `;

    });

    alertas.innerHTML += `
        <hr>

        <h3>
            ⭐ Jovens em Destaque
        </h3>
    `;

    dados.elogios.forEach(j => {

        alertas.innerHTML += `
            <p>

                ${j.nome}
                (${j.total} elogios)

            </p>
        `;

    });

}

async function carregarRanking(){

    const resposta =
        await fetch("/api/ranking");

    const ranking =
        await resposta.json();

    const div =
        document.getElementById(
            "ranking"
        );

    div.innerHTML = "";

    ranking.forEach((jovem,index) => {

        div.innerHTML += `

            <p>

                ${index + 1}º -

                ${jovem.nome}

                (${jovem.total} elogios)

            </p>

        `;

    });

}

async function carregarSemaforo(){

    const resposta =
        await fetch("/api/semaforo");

    const jovens =
        await resposta.json();

    const div =
        document.getElementById(
            "semaforo"
        );

    div.innerHTML = "";

    jovens.forEach(j => {

        let status = "";

        if(j.faltas >= 3){

            status = "🔴";

        }
        else if(j.faltas >= 1){

            status = "🟡";

        }
        else{

            status = "🟢";

        }

        div.innerHTML += `

            <p>

                ${status}

                ${j.nome}

                (${j.faltas} faltas)

            </p>

        `;

    });

}

async function carregarProgresso(){

    const resposta =
        await fetch("/api/progresso");

    const dados =
        await resposta.json();

    const div =
        document.getElementById(
            "progressoTurma"
        );

    div.innerHTML = `

    <p>
        ✅ Concluídos:
        ${dados.concluidos}
    </p>

    <p>
        🟡 Em andamento:
        ${dados.andamento}
    </p>

    <p>
        ⚪ Não abordados:
        ${dados.naoIniciados}
    </p>

    <div class="barra-progresso">

        <div
            class="barra-preenchida"
            style="width:${dados.percentual}%">

        </div>

    </div>

    <h3>

        Progresso Geral:
        ${dados.percentual}%

    </h3>

`;

}

carregarDashboard();
carregarJovens();
carregarAlertas();
carregarRanking();
carregarSemaforo();
carregarProgresso();

async function carregarGrafico(){

    const resposta =
        await fetch(
            "/api/graficos/ocorrencias"
        );

    const dados =
        await resposta.json();

    const labels =
        dados.map(d => d.tipo);

    const valores =
        dados.map(d => d.total);

    new Chart(

        document.getElementById(
            "graficoOcorrencias"
        ),

        {

            type:"bar",

            data:{

                labels,

                datasets:[{

                    label:"Ocorrências",

                    data:valores

                }]

            }

        }

    );

}
carregarGrafico();