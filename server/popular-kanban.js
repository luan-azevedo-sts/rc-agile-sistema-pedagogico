const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/database.db");


const temas = [

"Comunicação Empresarial",

"Ética Profissional",

"Atendimento ao Cliente",

"Informática Básica",

"Excel Básico",

"Excel Intermediário",

"Postura Profissional",

"Educação Financeira",

"Trabalho em Equipe",

"Desenvolvimento Pessoal",

"Preparação para Entrevistas",

"Empregabilidade",

"Noções de Administração",

"Organização Corporativa"

];

temas.forEach(tema=>{

    db.run(

        `INSERT INTO kanban
        (
            titulo,
            status,
            turma,
            data_criacao
        )
        VALUES(?,?,?,?)`,

        [
            tema,
            "Não Abordado",
            "Sexta-Manhã ADM",
            new Date().toLocaleDateString("pt-BR")
        ]

    );

});

console.log("Kanban populado!");

db.close();