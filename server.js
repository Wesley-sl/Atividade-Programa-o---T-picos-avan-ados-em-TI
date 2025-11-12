// server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const pool = require('./db');

const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use(express.static(__dirname));

// Rota para salvar aluno
app.post('/alunos', async (req, res) => {
  try {
    const { nome, email, telefone, endereco } = req.body;
    await pool.query('INSERT INTO alunos (nome, email, telefone, endereco) VALUES ($1, $2, $3, $4)', [nome, email, telefone, endereco]);
    res.status(200).send('Aluno salvo com sucesso!');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao salvar no banco.');
  }
});

app.post('/livros', async (req, res) => {
  try {
    const { titulo, autor, datalancamento } = req.body;
    await pool.query('INSERT INTO livros (titulo, autor, datalancamento) VALUES ($1, $2, $3)', [titulo, autor, datalancamento]);
    res.status(200).send('Aluno salvo com sucesso!');
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao salvar no banco.');
  }
});

// Rota para listar alunos
app.get('/alunos', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM alunos');
    res.json(resultado.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao listar alunos.');
  }
});

app.get('/livros', async (req, res) => {
  try {
    const resultado = await pool.query('SELECT * FROM livros');
    res.json(resultado.rows);
  } catch (err) {
    console.error(err);
    res.status(500).send('Erro ao listar livros.');
  }
});

app.listen(3000, () => {
  console.log(' Servidor rodando em http://localhost:3000');
});
