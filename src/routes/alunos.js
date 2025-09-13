const express = require("express");
const Aluno = require("../models/aluno");
const Disciplina = require("../models/disciplina");
const AlunoDisciplina = require("../models/alunoDisciplina");
const Log = require("../models/LogAcesso");
const router = express.Router();

// Criar aluno
router.post("/", async (req, res) => {
  try {
    const { nome, matricula, curso } = req.body;
    const aluno = await Aluno.create({ nome, matricula, curso });
    await Log.create({ usuario: 'usuario_ficticio', rotaAcessada: 'POST /alunos', dataHora: new Date() });
    res.status(201).json(aluno);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Listar alunos
router.get("/", async (req, res) => {
  try {
    const alunos = await Aluno.findAll();
    await Log.create({ usuario: 'usuario_ficticio', rotaAcessada: 'GET /alunos', dataHora: new Date() });
    res.json(alunos);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Atualizar aluno
router.put("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const { nome, matricula, curso } = req.body;
    const aluno = await Aluno.findByPk(id);
    if (!aluno) return res.status(404).json({ erro: "Aluno não encontrado" });

    aluno.nome = nome;
    aluno.matricula = matricula;
    aluno.curso = curso;
    await aluno.save();

    await Log.create({ usuario: 'usuario_ficticio', rotaAcessada: `PUT /alunos/${id}`, dataHora: new Date() });

    res.json(aluno);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Deletar aluno
router.delete("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    const aluno = await Aluno.findByPk(id);
    if (!aluno) return res.status(404).json({ erro: "Aluno não encontrado" });

    await aluno.destroy();
    await Log.create({ usuario: 'usuario_ficticio', rotaAcessada: `DELETE /alunos/${id}`, dataHora: new Date() });

    res.json({ mensagem: "Aluno removido com sucesso" });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Matricular aluno em disciplinas
router.post("/:id/matricular", async (req, res) => {
  try {
    const { id } = req.params;
    const { disciplinaIds } = req.body; // array de IDs de disciplinas
    const aluno = await Aluno.findByPk(id);
    if (!aluno) return res.status(404).json({ erro: "Aluno não encontrado" });

    await aluno.setDisciplinas(disciplinaIds); // faz a matrícula
    await Log.create({ usuario: 'usuario_ficticio', rotaAcessada: `POST /alunos/${id}/matricular`, dataHora: new Date() });

    res.json({ mensagem: "Matrícula realizada com sucesso" });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

// Listar disciplinas de um aluno
router.get("/:id/disciplinas", async (req, res) => {
  try {
    const { id } = req.params;
    const aluno = await Aluno.findByPk(id, { include: Disciplina });
    if (!aluno) return res.status(404).json({ erro: "Aluno não encontrado" });

    await Log.create({ usuario: 'usuario_ficticio', rotaAcessada: `GET /alunos/${id}/disciplinas`, dataHora: new Date() });

    res.json(aluno.Disciplinas);
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;