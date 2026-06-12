const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/database.db");

db.run(

`
INSERT INTO educadores
(
nome,
formacao,
email,
usuario,
senha,
perfil,
turma
)

VALUES

(
'Bruna Almeida',
'Pedagogia',
'bruna@redecidada.org.br',
'Bruna',
'BrunaBruna',
'educador',
'Sexta-Manhã ADM'
)

`
);

db.run(

`
INSERT INTO educadores
(
nome,
formacao,
email,
usuario,
senha,
perfil,
turma
)

VALUES

(
'Bruna Almeida',
'Pedagogia',
'gestor@redecidada.org.br',
'Bruna',
'Brunabruna',
'gestor',
'Todas'
)

`
);

console.log("Educadores inseridos!");

db.close();