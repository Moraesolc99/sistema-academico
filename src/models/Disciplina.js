const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Disciplina = sequelize.define('Disciplina', {
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true
  },
  nome: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  cargaHoraria: {
    type: DataTypes.INTEGER,
    allowNull: false,
  }
}, {
  tableName: 'disciplinas',
  timestamps: false,
});

module.exports = Disciplina;