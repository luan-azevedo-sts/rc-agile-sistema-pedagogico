const fs = require("fs");
const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/database.db");

const sql = fs.readFileSync("./database/init.sql").toString();

db.exec(sql, (err) => {

    if(err){
        console.error(err);
        return;
    }

    console.log("Banco criado com sucesso!");

    db.close();

});