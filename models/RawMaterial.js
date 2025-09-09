const mongoose = require("mongoose");

const rawMaterialSchema = new mongoose.Schema({
  materialName: String,
  quantity: Number, // kg এ রাখবি
  date: { type: Date, default: Date.now },
});

module.exports = mongoose.model("RawMaterial", rawMaterialSchema);
