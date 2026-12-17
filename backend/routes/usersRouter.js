const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');
const { validarToken } = require('../middlewares/authMiddleware');

// Rutas publicas para registro y login
router.post('/register', userController.create);
router.post('/login', userController.authentication);

// Rutas protegidas con JWT
router.get('/', validarToken, userController.users);
router.get('/:id', validarToken, userController.userById);
router.put('/:id', validarToken, userController.update);
router.delete('/:id', validarToken, userController.delete);

module.exports = router;
