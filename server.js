const express = require("express")
const {connectDB} = require('./db/database');
const cors = require('cors')
const { Config } = require("./src/config/index")
const routes = require("./routes/routes")
const app = express()

app.use(cors({ origin: "*" }));

// Middleware para analizar JSON
app.use(express.json({limit: '150mb'}));
app.use(express.urlencoded({limit: '150mb', extended: true}));

connectDB();

// Rutas principales
app.use('/v1', routes)

app.get('/', (req, res) => {
  res.send('¡Hola desde mi aplicación Node.js!');
});

app.use((req, res) => {
  res.status(404).json({
    error: "Not Found",
    message: `La ruta ${req.originalUrl} no existe en este servidor`
  });
});

app.listen(Config.port, () => {
  console.log(`🚀 Servidor escuchando en el puerto  ${Config.port}`);
});
