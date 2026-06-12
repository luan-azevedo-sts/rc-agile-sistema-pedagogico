const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/database.db");

db.run(

`
ALTER TABLE jovens
ADD COLUMN turma TEXT
`

, (err)=>{

    if(err){

        console.log(err);

        return;

    }

    console.log(
        "Coluna turma adicionada!"
    );

    db.close();

});