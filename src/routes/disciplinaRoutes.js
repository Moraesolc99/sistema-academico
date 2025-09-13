const express = require('express');
const Disciplina = require('../models/disciplina');
const Aluno = require('../models/aluno');
const AlunoDisciplina = require('../models/alunoDisciplina');
const Log = require('../models/LogAcesso');
const router = express.Router();

// Criar disciplina
router.post('/', async (req, res) => {
  try {
    const { nome, cargaHoraria } = req.body;
    const disciplina = await Disciplina.create({ nome, cargaHoraria });

    await Log.create({ usuario: 'usuario_ficticio', rotaAcessada: 'POST /disciplinas', dataHora: new Date() });

    res.status(201).json(disciplina);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Listar disciplinas
router.get('/', async (req, res) => {
  try {
    const disciplinas = await Disciplina.findAll();
    await Log.create({ usuario: 'usuario_ficticio', rotaAcessada: 'GET /disciplinas', dataHora: new Date() });
    res.json(disciplinas);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Atualizar disciplina
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, cargaHoraria } = req.body;
    const disciplina = await Disciplina.findByPk(id);

    if (!disciplina) return res.status(404).json({ erro: "Disciplina não encontrada" });

    disciplina.nome = nome;
    disciplina.cargaHoraria = cargaHoraria;
    await disciplina.save();

    await Log.create({ usuario: 'usuario_ficticio', rotaAcessada: `PUT /disciplinas/${id}`, dataHora: new Date() });

    res.json(disciplina);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Deletar disciplina
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const disciplina = await Disciplina.findByPk(id);

    if (!disciplina) return res.status(404).json({ erro: "Disciplina não encontrada" });

    await disciplina.destroy();
    await Log.create({ usuario: 'usuario_ficticio', rotaAcessada: `DELETE /disciplinas/${id}`, dataHora: new Date() });

    res.json({ mensagem: "Disciplina removida com sucesso" });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;