const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/database.db");

db.run(`

CREATE TABLE turmas (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    nome TEXT,

    curso TEXT,

    turno TEXT,

    educador TEXT

)

`, (err)=>{

    if(err){

        console.log(err);

        return;

    }

    console.log("Tabela Turmas criada!");

    db.close();

});