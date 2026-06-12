CREATE TABLE usuarios (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 nome TEXT,
 usuario TEXT,
 senha TEXT,
 perfil TEXT
);

INSERT INTO usuarios
(nome,usuario,senha,perfil)
VALUES
('Bruna Almeida','Bruna','BrunaBruna','educador');

INSERT INTO usuarios
(nome,usuario,senha,perfil)
VALUES
('Bruna Almeida','Bruna','Brunabruna','gestor');

CREATE TABLE jovens (
 id INTEGER PRIMARY KEY AUTOINCREMENT,
 nome TEXT,
 empresa TEXT
);

INSERT INTO jovens (nome,empresa) VALUES
('Lucas Silva','Ferreira Costa'),
('Ana Clara Souza','Atento'),
('João Pedro Lima','Neoenergia'),
('Maria Eduarda Alves','Banco do Nordeste'),
('Gabriel Santos','Solar Coca-Cola'),
('Pedro Henrique Costa','Grupo Moura'),
('Vitória Fernandes','Assaí'),
('Carlos Eduardo Lima','Carrefour'),
('Amanda Oliveira','Magazine Luiza'),
('Rafael Gomes','Riachuelo'),
('Beatriz Rocha','Santander'),
('Gustavo Melo','Bradesco'),
('Isabela Martins','Localiza'),
('Felipe Azevedo','Tupan');
CREATE TABLE ocorrencias (

 id INTEGER PRIMARY KEY AUTOINCREMENT,

 jovem_id INTEGER,

 tipo TEXT,

 descricao TEXT,

 educador TEXT,

 data_registro TEXT,

 status TEXT

);