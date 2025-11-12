// db.js
const { Pool } = require('pg');

// Configuração do banco — ajuste conforme seu ambiente
const pool = new Pool({
  user: 'postgres',       // seu usuário
  host: 'localhost',
  database: 'meubanco',   // nome do banco
  password: '1234',       // sua senha
  port: 5432,
});

module.exports = pool;
