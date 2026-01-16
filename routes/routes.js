const express = require('express')

const { 
  //subscribeToFund,
  sendClient,
  //leaveFund,
  getAllClientes,
  sendNotifications,
  //getAllUsers
 } = require('../controllers/portafolio');

 const router = express.Router()

 // Ruta para obtener todos los fclientes
  router.get("/clientes", getAllClientes);

// 📌 Endpoint para enviar datos del cliente (Formulario)
router.post("/sendClient", sendClient);

// 📌 Endpoint para enviar la notificacion
router.post("/sendNotification", sendNotifications);

  module.exports = router