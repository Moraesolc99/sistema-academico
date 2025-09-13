const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const AlunoDisciplina = sequelize.define('AlunoDisciplina', {
    alunoId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'Alunos',
            key: 'id'
        }
    },
    disciplinaId: {
        type: DataTypes.INTEGER,
        references: {
            model: 'Disciplinas',
            key: 'id'
        }
    }
}, {
    tableName: 'aluno_disciplina',
    timestamps: false
});

module.exports = AlunoDisciplina;