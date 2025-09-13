const LogAcesso = require('../models/LogAcesso');

async function registrarLog(req, res, next) {
  try {

    const usuario = req.headers['x-user'] || 'usuario_ficticio';
    const rotaAcessada = `${req.method} ${req.originalUrl}`;

 
    if (usuario && rotaAcessada) {
      await LogAcesso.create({
        usuario,
        rotaAcessada,
        dataHora: new Date()
      });
    }
  } catch (err) {
    console.error('Erro ao registrar log:', err);
  } finally {
    next();
  }
}

module.exports = registrarLog;
