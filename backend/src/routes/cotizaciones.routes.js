const express = require('express');
const router = express.Router();
const cotizacionesController = require('../controllers/cotizaciones.controller');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, cotizacionesController.getAll);
router.get('/estadisticas', authenticate, cotizacionesController.getEstadisticas);
router.get('/:id', authenticate, cotizacionesController.getById);
router.post('/', authenticate, cotizacionesController.create);
router.put('/:id', authenticate, cotizacionesController.update);
router.patch('/:id/estado', authenticate, cotizacionesController.updateEstado);
router.delete('/:id', authenticate, cotizacionesController.delete);

module.exports = router;