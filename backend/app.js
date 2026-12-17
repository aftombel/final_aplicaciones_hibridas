const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const dataBase = require('./dataBase');
const routerAPI = require('./routes');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// Middlewares
app.use(express.json());
app.use(cors());

// Me conecto a la BD
dataBase.on('error', () => {
    console.error('Problema de conexion con la base de datos');
});

dataBase.once('open', () => {
    console.log('Conectado a la base de datos');
});

// Ruta principal
app.get('/', (req, res) => {
    res.send('<h1>Aplicaciones Hibridas - API REST Gestor de Proyectos</h1>');
});

// Llamo a nuestras rutas y le pasamos app
routerAPI(app);

// Manejo de rutas inexistentes
app.use((req, res) => {
    res.status(404).json({ msg: 'Ruta no encontrada' });
});

app.listen(port, () => {
    console.log('Servidor en el puerto', port);
});
