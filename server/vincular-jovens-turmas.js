const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/database.db");

db.run(

`
UPDATE jovens
SET turma = 'Sexta-Manhã ADM'
`

, (err)=>{

    if(err){

        console.log(err);

        return;

    }

    console.log(
        "Jovens vinculados!"
    );

    db.close();

});