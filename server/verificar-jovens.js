const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/database.db");

db.all(

    "PRAGMA table_info(jovens)",

    [],

    (err, rows) => {

        if(err){

            console.log(err);

            return;

        }

        console.log(rows);

        db.close();

    }

);