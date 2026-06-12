const express = require("express");
const cors = require("cors");
const db = require("./database");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.static("public"));

app.get("/api/usuarios", (req, res) => {
  db.all("SELECT * FROM usuarios", [], (err, rows) => {
    if (err) {
      res.status(500).json(err);
      return;
    }

    res.json(rows);
  });
});

app.get("/api/jovens", (req, res) => {

  db.all(
    `
SELECT *
FROM jovens
ORDER BY nome ASC
`,
    [],
    (err, rows) => {

      if (err) {
        return res.status(500).json(err);
      }

      res.json(rows);

    }
  );

});
app.post("/api/jovens", (req, res) => {

    const { nome, empresa } = req.body;

    db.run(
        "INSERT INTO jovens(nome, empresa) VALUES (?, ?)",
        [nome, empresa],
        function(err){

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                id: this.lastID,
                nome,
                empresa
            });

        }
    );

});
app.put("/api/jovens/:id", (req, res) => {

    const id = req.params.id;

    const { nome, empresa } = req.body;

    db.run(
        "UPDATE jovens SET nome = ?, empresa = ? WHERE id = ?",
        [nome, empresa, id],
        function(err){

            if(err){

                return res.status(500).json(err);

            }

            res.json({
                sucesso:true
            });

        }
    );

});
app.delete("/api/jovens/:id", (req, res) => {

    const id = req.params.id;

    db.run(
        "DELETE FROM jovens WHERE id = ?",
        [id],
        function(err){

            if(err){

                return res.status(500).json(err);

            }

            res.json({
                sucesso:true
            });

        }
    );

});
app.get("/api/ocorrencias", (req, res) => {

    db.all(

        `
        SELECT

        o.*,

        j.nome AS jovem_nome,
        j.turma
        FROM ocorrencias o

        LEFT JOIN jovens j
        ON j.id = o.jovem_id
        `,

        [],

        (err, rows) => {

            if(err){

                return res.status(500).json(err);

            }

            res.json(rows);

        }

    );

});
app.post("/api/ocorrencias", (req, res) => {

    const {

        jovem_id,
        tipo,
        descricao,
        educador

    } = req.body;

    const dataAtual =
        new Date().toLocaleString("pt-BR");

    db.run(

        `INSERT INTO ocorrencias
        (
            jovem_id,
            tipo,
            descricao,
            educador,
            data_registro,
            status
        )
        VALUES(?,?,?,?,?,?)`,

        [
            jovem_id,
            tipo,
            descricao,
            educador,
            dataAtual,
            "Pendente"
        ],

        function(err){

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                sucesso:true
            });

        }

    );

});
app.put("/api/ocorrencias/:id/status", (req, res) => {

    const id = req.params.id;

    const { status } = req.body;

    db.run(

        "UPDATE ocorrencias SET status = ? WHERE id = ?",

        [status, id],

        function(err){

            if(err){

                return res.status(500).json(err);

            }

            res.json({
                sucesso:true
            });

        }

    );

});
app.get("/api/kanban", (req,res)=>{

    db.all(

        "SELECT * FROM kanban",

        [],

        (err,rows)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json(rows);

        }

    );

});
app.put("/api/kanban/:id", (req,res)=>{

    const id = req.params.id;

    const { status } = req.body;

    db.run(

        "UPDATE kanban SET status = ? WHERE id = ?",

        [status,id],

        function(err){

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                sucesso:true
            });

        }

    );

});
app.get("/api/educadores", (req, res) => {

    db.all(

        "SELECT * FROM educadores",

        [],

        (err, rows) => {

            if (err) {

                return res.status(500).json(err);

            }

            res.json(rows);

        }

    );

});
app.post("/api/educadores", (req, res) => {

    const {

        nome,
        formacao,
        email,
        turma,
        perfil

    } = req.body;

    db.run(

        `INSERT INTO educadores
        (
            nome,
            formacao,
            email,
            usuario,
            senha,
            perfil,
            turma
        )
        VALUES(?,?,?,?,?,?,?)`,

        [

            nome,
            formacao,
            email,

            nome.toLowerCase().replaceAll(" ",""),

            "123456",

            perfil,

            turma

        ],

        function(err){

            if(err){

                return res.status(500).json(err);

            }

            res.json({

                sucesso:true,
                id:this.lastID

            });

        }

    );

});
app.delete("/api/educadores/:id", (req,res)=>{

    const id = req.params.id;

    db.run(

        "DELETE FROM educadores WHERE id = ?",

        [id],

        function(err){

            if(err){

                return res.status(500).json(err);

            }

            res.json({

                sucesso:true

            });

        }

    );

});
app.delete("/api/ocorrencias/:id", (req,res)=>{

    db.run(

        "DELETE FROM ocorrencias WHERE id = ?",

        [req.params.id],

        function(err){

            if(err){
                return res.status(500).json(err);
            }

            res.json({
                sucesso:true
            });

        }

    );

});
app.put("/api/educadores/:id", (req,res)=>{

    const id = req.params.id;

    const {

        nome,
        formacao,
        email,
        turma,
        perfil

    } = req.body;

    db.run(

        `UPDATE educadores
         SET nome = ?,
             formacao = ?,
             email = ?,
             turma = ?,
             perfil = ?
         WHERE id = ?`,

        [

            nome,
            formacao,
            email,
            turma,
            perfil,
            id

        ],

        function(err){

            if(err){

                return res.status(500).json(err);

            }

            res.json({

                sucesso:true

            });

        }

    );

});
app.get("/api/turmas", (req,res)=>{

    db.all(

        "SELECT * FROM turmas",

        [],

        (err,rows)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json(rows);

        }

    );

});
app.get("/api/turmas/:id/jovens", (req,res)=>{

    const id = req.params.id;

    db.get(

        "SELECT * FROM turmas WHERE id = ?",

        [id],

        (err,turma)=>{

            if(err){

                return res.status(500).json(err);

            }

            db.all(

                "SELECT * FROM jovens WHERE turma = ?",

                [turma.nome],

                (err,rows)=>{

                    if(err){

                        return res.status(500).json(err);

                    }

                    res.json(rows);

                }

            );

        }

    );

});
app.post("/api/turmas", (req,res)=>{

    const {

        nome,
        curso,
        turno,
        educador

    } = req.body;

    db.run(

        `INSERT INTO turmas
        (
            nome,
            curso,
            turno,
            educador
        )
        VALUES(?,?,?,?)`,

        [

            nome,
            curso,
            turno,
            educador

        ],

        function(err){

            if(err){

                return res.status(500).json(err);

            }

            res.json({

                sucesso:true,
                id:this.lastID

            });

        }

    );

});
app.get("/api/dashboard", async (req,res)=>{

    db.get(

        `
        SELECT
        (SELECT COUNT(*) FROM jovens) as totalJovens,
        (SELECT COUNT(*) FROM turmas) as totalTurmas,
        (SELECT COUNT(*) FROM educadores) as totalEducadores,
        (SELECT COUNT(*) FROM ocorrencias WHERE status='Pendente') as pendentes,
        (SELECT COUNT(*) FROM ocorrencias) as totalOcorrencias,
        (SELECT COUNT(*) FROM ocorrencias WHERE status='Aprovado') as aprovadas,
        (SELECT COUNT(*) FROM ocorrencias WHERE status='Rejeitado') as rejeitadas
        `,

        [],

        (err,row)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json(row);

        }

    );

});

app.get("/api/alertas", (req,res)=>{

    db.all(

        `
        SELECT

            j.nome,

            COUNT(*) as total

        FROM ocorrencias o

        JOIN jovens j
        ON j.id = o.jovem_id

        WHERE o.tipo = 'Falta'

        GROUP BY j.nome

        ORDER BY total DESC
        `,

        [],

        (err,faltas)=>{

            if(err){

                return res.status(500).json(err);

            }

            db.all(

                `
                SELECT

                    j.nome,

                    COUNT(*) as total

                FROM ocorrencias o

                JOIN jovens j
                ON j.id = o.jovem_id

                WHERE o.tipo = 'Elogio'

                GROUP BY j.nome

                ORDER BY total DESC
                `,

                [],

                (err,elogios)=>{

                    if(err){

                        return res.status(500).json(err);

                    }

                    res.json({

                        faltas,
                        elogios

                    });

                }

            );

        }

    );

});

app.get("/api/ranking", (req,res)=>{

    db.all(

        `
        SELECT

            j.nome,

            COUNT(*) as total

        FROM ocorrencias o

        JOIN jovens j
        ON j.id = o.jovem_id

        WHERE o.tipo = 'Elogio'

        GROUP BY j.nome

        ORDER BY total DESC

        LIMIT 5
        `,

        [],

        (err,rows)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json(rows);

        }

    );

});

app.get("/api/semaforo", (req,res)=>{

    db.all(

        `
        SELECT

            j.nome,

            COUNT(

                CASE

                    WHEN o.tipo = 'Falta'

                    THEN 1

                END

            ) as faltas

        FROM jovens j

        LEFT JOIN ocorrencias o
        ON o.jovem_id = j.id

        GROUP BY j.id

        ORDER BY j.nome
        `,

        [],

        (err,rows)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json(rows);

        }

    );

});

app.listen(3000, () => {
  console.log("Servidor iniciado");
  console.log("http://localhost:3000");
});
app.get("/api/graficos/ocorrencias", (req,res)=>{

    db.all(

        `
        SELECT
            tipo,
            COUNT(*) as total
        FROM ocorrencias
        GROUP BY tipo
        `,

        [],

        (err,rows)=>{

            if(err){
                return res.status(500).json(err);
            }

            res.json(rows);

        }

    );

});
const PDFDocument = require("pdfkit");
app.get("/api/relatorio", (req,res)=>{

    const doc = new PDFDocument();

    res.setHeader(
        "Content-Type",
        "application/pdf"
    );

    doc.pipe(res);

    doc.fontSize(20)
       .text("Relatório Pedagógico");

    doc.moveDown();

    db.all(

        `
        SELECT
        o.*,
        j.nome as jovem_nome
        FROM ocorrencias o
        LEFT JOIN jovens j
        ON j.id = o.jovem_id
        `,

        [],

        (err,rows)=>{

            rows.forEach(o=>{

                doc.text(
                    `${o.jovem_nome} - ${o.tipo} - ${o.status}`
                );

            });

            doc.end();

        }

    );

});
app.get("/api/jovens/:id/historico", (req,res)=>{

    const id = req.params.id;

    db.all(

        `
        SELECT *
        FROM ocorrencias
        WHERE jovem_id = ?
        ORDER BY id DESC
        `,

        [id],

        (err,rows)=>{

            if(err){

                return res.status(500).json(err);

            }

            res.json(rows);

        }

    );

});
app.get("/api/jovens/:id/perfil", (req,res)=>{

    const id = req.params.id;

    db.get(

        `
        SELECT *
        FROM jovens
        WHERE id = ?
        `,

        [id],

        (err,jovem)=>{

            if(err){

                return res.status(500).json(err);

            }

            db.all(

                `
                SELECT *
                FROM ocorrencias
                WHERE jovem_id = ?
                `,

                [id],

                (err,ocorrencias)=>{

                    if(err){

                        return res.status(500).json(err);

                    }

                    res.json({

                        jovem,
                        ocorrencias

                    });

                }

            );

        }

    );

});

app.get("/api/progresso", (req,res)=>{

    db.all(

        "SELECT status FROM kanban",

        [],

        (err,rows)=>{
          console.log(rows);
            if(err){

                return res.status(500).json(err);

            }

            const concluidos =
                rows.filter(
                    r => r.status === "Concluído"
                ).length;

            const andamento =
                rows.filter(
                    r => r.status === "Em Andamento"
                ).length;

            const naoIniciados =
                rows.filter(
                    r => r.status === "Não Abordado"
                ).length;

            const total =
                rows.length;

            const percentual =
                total > 0

                ?

                Math.round(
                    (concluidos / total) * 100
                )

                :

                0;

            res.json({

                concluidos,
                andamento,
                naoIniciados,
                percentual

            });

        }

    );

});