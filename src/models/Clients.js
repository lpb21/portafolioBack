const mongoose = require("mongoose");

const clientsSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  email: { type: String, required: true, unique: true, trim: true },
  message: { type: String, required: true, trim: true }, // Mensaje enviado desde el formulario
  source: { type: String, default: "portfolio", trim: true }, // Origen del contacto
  createdAt: { type: Date, default: Date.now },
}, {
  collection: 'Clientes', // Nombre de la coleccion en la BD
  versionKey: false // Desactiva el campo __v
});

const Clients = mongoose.model("Clients", clientsSchema);
module.exports = Clients;
