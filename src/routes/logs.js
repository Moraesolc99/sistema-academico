const express = require('express');
const Log = require('../models/LogAcesso');
const router = express.Router();

// GET /logs?usuario=&start=&end=&page=&limit=&sort=
router.get('/', async (req, res) => {
  try {
    const { usuario, start, end, page = 1, limit = 10, sort = 'desc' } = req.query;

    const filtro = {};
    if (usuario) filtro.usuario = usuario;
    if (start || end) filtro.dataHora = {};
    if (start) filtro.dataHora.$gte = new Date(start);
    if (end) filtro.dataHora.$lte = new Date(end);

    const logs = await Log.find(filtro)
      .sort({ dataHora: sort === 'asc' ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(parseInt(limit));

    const total = await Log.countDocuments(filtro);

    res.json({
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      logs
    });
  } catch (err) {
    res.status(500).json({ erro: err.message });
  }
});

module.exports = router;
