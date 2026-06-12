const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/database.db");

db.run(`
CREATE TABLE ocorrencias (

 id INTEGER PRIMARY KEY AUTOINCREMENT,

 jovem_id INTEGER,

 tipo TEXT,

 descricao TEXT,

 educador TEXT,

 data_registro TEXT,

 status TEXT

)
`, (err) => {

    if(err){
        console.log(err);
        return;
    }

    console.log("Tabela ocorrencias criada!");

    db.close();

});