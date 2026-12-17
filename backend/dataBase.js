const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

// Conexion con la base de datos
mongoose.connect(process.env.MONGODB_URI);

module.exports = mongoose.connection;
