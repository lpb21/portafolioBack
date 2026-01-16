const nodemailer = require("nodemailer");
const twilio = require("twilio");
const { Config } = require("../../src/config");

// Desactiva la validación de certificados SSL para Nodemailer (útil en entornos de desarrollo/pruebas)
process.env.NODE_TLS_REJECT_UNAUTHORIZED = "0";

const sendNotifications = async (req, res) => {
    try {
        let { userName, userEmail, userPhone, message } = req.body;

        // Si no viene el teléfono, asignamos uno por defecto
        if (!userPhone) {
            userPhone = Config.twilio_sender;
        }
        
        // Cuerpo del mensaje formateado
        const formattedMessage = `
            🚀 Nuevo contacto desde el Portafolio:
            
            👤 Nombre: ${userName}
            📧 Correo: ${userEmail}
            📱 Teléfono: ${userPhone || 'No proporcionado'}
            
            📝 Mensaje:
            ${message}
        `;

        // ----------------------------------------------------
        // 1️⃣ Enviar CORREO (Email)
        // ----------------------------------------------------
        const transporter = nodemailer.createTransport({
            host: "smtp.gmail.com",
            port: 587,
            secure: false, // true para 465, false para 587
            auth: {
                user: Config.email_user,
                pass: Config.email_pass_app,
            },
            tls: {
                rejectUnauthorized: false
            }
        });

        const mailOptions = {
            from: Config.email_user,
            to: Config.email_sender, // 📌 Correo del administrador
            subject: `Nuevo mensaje de ${userName}`,
            text: formattedMessage,
        };

        const emailPromise = transporter.sendMail(mailOptions);

        // ----------------------------------------------------
        // 2️⃣ Enviar SMS (Twilio)
        // ----------------------------------------------------
        const client = new twilio(Config.twilio_sid, Config.twilio_auth_token);

        const smsPromise = client.messages.create({
            body: `Nuevo contacto de ${userName} (${userEmail}): ${message}`, // Mensaje corto para SMS
            from: Config.twilio_phone,
            to: Config.twilio_sender, // 📌 Teléfono del administrador (definido en .env)
        });

        // Ejecutar ambos envíos en paralelo
        await Promise.all([emailPromise, smsPromise]);

        console.log(`✅ Notificaciones enviadas correctamente (Email + SMS)`);
        
        res.status(200).json({ 
            message: "Notificaciones enviadas correctamente (Email y SMS)" 
        });

    } catch (error) {
        console.error("❌ Error en sendNotifications:", error);
        res.status(500).json({ error: "Error interno del servidor al enviar notificaciones" });
    }
}

module.exports = {
    sendNotifications
};