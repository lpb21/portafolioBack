const Clients = require("../../src/models/Clients");

const getAllClientes = async (req, res) => {
    try {
        const clients = await Clients.find({ })
        .sort({ createdAt: -1 }) // Ordenar por fecha descendente
      .limit(10); // Obtener solo las últimos 10 clientes

      res.json(clients);
        
    } catch (error) {
        console.error("Error al obtener los clientes:", error);
        res.status(500).json({ error: "Error interno del servidor" });
        
    }
}

module.exports = { 
    getAllClientes
 };