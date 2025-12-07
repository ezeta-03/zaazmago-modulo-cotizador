const express = require('express');
const router = express.Router();
const clientesController = require('../controllers/clientes.controller');
const { authenticate } = require('../middleware/auth');

router.get('/', authenticate, clientesController.getAll);
router.get('/:id', authenticate, clientesController.getById);
router.post('/', authenticate, clientesController.create);
router.put('/:id', authenticate, clientesController.update);
router.delete('/:id', authenticate, clientesController.delete);

module.exports = router;