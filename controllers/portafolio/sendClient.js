const Clients = require('../../src/models/Clients');

const sendClient = async (req, res) => {
    try {
        const { name, email, message } = req.body;

        // Validar que los campos necesarios vengan en el body
        if (!name || !email || !message) {
            return res.status(400).json({ 
                message: "Faltan campos obligatorios: name, email, message" 
            });
        }

        // Crear el nuevo cliente
        const newClient = new Clients({
            name,
            email,
            message,
            source: "portfolio" // Valor por defecto, pero se puede sobrescribir si viene en el body
        });

        // Guardar en la base de datos
        await newClient.save();

        console.log(`✅ Cliente registrado: ${name} (${email})`);

        res.status(201).json({
            message: "Datos enviados exitosamente",
            client: newClient
        });
        
    } catch (error) {
        console.error("Error en sendClient:", error);
        
        // Manejo de error por email duplicado (si el modelo tiene unique: true)
        if (error.code === 11000) {
            return res.status(400).json({ message: "El correo electrónico ya está registrado." });
        }

        res.status(500).json({ error: "Error interno del servidor" });
    }
}

module.exports = {
    sendClient
};