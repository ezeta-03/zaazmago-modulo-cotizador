const express = require('express');
const router = express.Router();
const plantillasController = require('../controllers/plantillas.controller');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, plantillasController.getAll);
router.get('/:id', authenticate, plantillasController.getById);
router.post('/', authenticate, plantillasController.create);
router.put('/:id', authenticate, plantillasController.update);
router.delete('/:id', authenticate, plantillasController.delete);

module.exports = router;