const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/database.db");

db.run(`

CREATE TABLE kanban (

    id INTEGER PRIMARY KEY AUTOINCREMENT,

    titulo TEXT,

    status TEXT,

    turma TEXT,

    data_criacao TEXT

)

`, (err)=>{

    if(err){
        console.log(err);
        return;
    }

    console.log("Tabela Kanban criada!");

    db.close();

});