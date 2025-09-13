const mongoose = require("mongoose");

const logSchema = new mongoose.Schema({
  mensagem: { type: String, required: true },
  data: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Log", logSchema);