const db = require("./database");

db.run(

    "UPDATE ocorrencias SET jovem_id = 9 WHERE id = 2",

    [],

    function(err){

        if(err){

            console.log(err);

        }else{

            console.log("Amanda corrigida!");

        }

        process.exit();

    }

);