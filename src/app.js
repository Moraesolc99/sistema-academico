require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');

// Configurações de banco
const sequelize = require('./config/db');        // Postgres (SQL)
const connectMongoose = require('./config/db_mongoose'); // MongoDB (NoSQL)

// Models Sequelize
const Aluno = require('./models/aluno');
const Disciplina = require('./models/disciplina');
const AlunoDisciplina = require('./models/alunoDisciplina');

// Middleware
const logMiddleware = require('./middlewares/logMiddleware');

// Rotas
const alunosRouter = require('./routes/alunos');
const disciplinasRouter = require('./routes/disciplinaRoutes');
const logsRouter = require('./routes/logs');

// Cria app Express
const app = express();
app.use(cors());
app.use(bodyParser.json());

// Conecta no MongoDB
connectMongoose();

// Relacionamentos do Sequelize
Aluno.belongsToMany(Disciplina, { through: AlunoDisciplina, foreignKey: 'alunoId' });
Disciplina.belongsToMany(Aluno, { through: AlunoDisciplina, foreignKey: 'disciplinaId' });

// Middleware de log aplicado **antes das rotas**
app.use(['/alunos', '/disciplinas'], logMiddleware);

// Rotas
app.use('/alunos', alunosRouter);
app.use('/disciplinas', disciplinasRouter);
app.use('/logs', logsRouter);

// Inicia servidor
(async () => {
  try {
    await sequelize.authenticate();
    console.log('✅ Conexão com Postgres estabelecida!');
    await sequelize.sync({ alter: true });

    const PORT = process.env.PORT || 3000;
    app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));
  } catch (err) {
    console.error('❌ Erro ao iniciar o app:', err);
  }
})();
