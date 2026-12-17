const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const taskController = require('../controllers/taskController');
const { validarToken } = require('../middlewares/authMiddleware');

router.get('/', validarToken, projectController.getProjects);
router.get('/:id', validarToken, projectController.getProjectById);
router.get('/:id/tasks', validarToken, taskController.getTasksByProjectId);
router.post('/', validarToken, projectController.create);
router.put('/:id', validarToken, projectController.update);
router.delete('/:id', validarToken, projectController.delete);

module.exports = router;
