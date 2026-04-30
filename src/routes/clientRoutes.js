const express = require('express');
const router = express.Router();
const pool = require('../config/database');

router.post('/clientes', async (req, res) => {
  try {
    const { nome, email, telefone, cidade, estado } = req.body;

    if (!nome || !email) {
      return res.status(400).json({
        mensagem: 'Nome e e-mail são obrigatórios.'
      });
    }

    const sql = `
      INSERT INTO clientes (nome, email, telefone, cidade, estado)
      VALUES (?, ?, ?, ?, ?)
    `;

    await pool.execute(sql, [nome, email, telefone, cidade, estado]);

    return res.status(201).json({
      mensagem: 'Cliente cadastrado com sucesso!'
    });
  } catch (error) {
    console.error('Erro ao cadastrar cliente:', error);

    if (error.code === 'ER_DUP_ENTRY') {
      return res.status(400).json({
        mensagem: 'Este e-mail já está cadastrado.'
      });
    }

    return res.status(500).json({
      mensagem: 'Erro interno no servidor.'
    });
  }
});

module.exports = router;