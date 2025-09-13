const mongoose = require('mongoose');
require('dotenv').config();

async function connectMongoose() {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log('MongoDB conectado');
  } catch (err) {
    console.error('Erro conectando MongoDB', err);
    process.exit(1);
  }
}

module.exports = connectMongoose;