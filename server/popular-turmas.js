const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./database/database.db");

db.run(`
INSERT INTO turmas
(nome,curso,turno,educador)
VALUES
(
'Sexta-Manhã ADM',
'Administração',
'Manhã',
'Bruna Almeida'
)
`);

db.run(`
INSERT INTO turmas
(nome,curso,turno,educador)
VALUES
(
'Segunda-Noite TI',
'Tecnologia da Informação',
'Noite',
'Carlos Henrique'
)
`);

db.run(`
INSERT INTO turmas
(nome,curso,turno,educador)
VALUES
(
'Terça-Manhã Vigilância',
'Vigilância',
'Manhã',
'Fernanda Souza'
)
`);

console.log("Turmas cadastradas!");

db.close();