const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController');
const { validarToken } = require('../middlewares/authMiddleware');

router.get('/', validarToken, teamController.getTeams);
router.get('/:id', validarToken, teamController.getTeamById);
router.post('/', validarToken, teamController.create);
router.put('/:id', validarToken, teamController.update);
router.delete('/:id', validarToken, teamController.delete);

module.exports = router;
