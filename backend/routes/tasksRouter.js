const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');
const { validarToken } = require('../middlewares/authMiddleware');

router.get('/', validarToken, taskController.getTasks);
router.get('/:id', validarToken, taskController.getTaskById);
router.post('/', validarToken, taskController.create);
router.put('/:id', validarToken, taskController.update);
router.delete('/:id', validarToken, taskController.delete);

module.exports = router;
