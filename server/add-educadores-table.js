const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/database.db");

db.run(`

CREATE TABLE educadores (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    nome TEXT,

    formacao TEXT,

    email TEXT,

    usuario TEXT,

    senha TEXT,

    perfil TEXT,

    turma TEXT

)

`, (err)=>{

    if(err){

        console.log(err);

        return;

    }

    console.log("Tabela Educadores criada!");

    db.close();

});