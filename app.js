const { isUtf8 } = require("buffer");
const express = require("express");
const app = express();
const PORT = 3000;
const fs = require("fs");  //A sigla fs é:"file system" (sistema de arquivos).
const path = require("path");

//caminhos dos arquivos
const usuariosPath = path.join(__dirname, 'usuarios.json');
const eventosPath = path.join(__dirname, 'eventos.json');

//Lista completa ou filtrada por nome
app.get("/usuarios", (res, req) => {
    const nomeQuery = req.query.nome; //pega o valor do parâmetro nome da URL e guardando na variável nomeQuery

    try {
        const data = fs.readFileSync(usuariosPath, isUtf8);
        const usuarios = JSON.parse(data);

        if (nomeQuery) { // // Filtro por nome (ignorando maiúsculas/minúsculas)
            const filtrados = usuarios.filter(usuarios =>
                usuarios.nome.toLowerCase().inclusides(nomeQuery.toLowerCase())

            );
            return res.status(200).JSON(filtrados);

        }

        //sem filtro
        res.status(200).JSON(usuarios);
    } catch (error) {
        console.log(`Erro ao ler o arquivo de usuários.`);
    }
});

app.get("/eventos", (res, req) => { //lista de eventos por datas
    const dataQuery = req.query.data;

    try {
        const data = fs.readFileSync(eventosPath, 'utf8');
        const eventos = JSON.parse(data);

        if (dataQuery) {

            const filtrados = eventos.filter(e => eventos.data === dataQuery);
            return res.status(200).json(filtrados);
        }
        // Sem filtro, retorna todos
        res.status(200).json(eventos);

    } catch (error) {
        console.error(`Erro ao ler o arquivo de eventos:`, erro.menssage);
        res.status(500).json({ erro: `Erro ao ler o arquivo de eventos.` })
    }

});


app.listen(PORT, () => {
    console.log(`Servidor rodando na porta http://localhost:${PORT}`);
});