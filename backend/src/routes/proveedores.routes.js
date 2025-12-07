const express = require('express');
const router = express.Router();
const proveedoresController = require('../controllers/proveedores.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, proveedoresController.getAll);
router.get('/:id', authenticate, proveedoresController.getById);
router.post('/', authenticate, authorize('admin', 'vendedor'), proveedoresController.create);
router.put('/:id', authenticate, authorize('admin', 'vendedor'), proveedoresController.update);
router.delete('/:id', authenticate, authorize('admin'), proveedoresController.delete);

module.exports = router;