const express = require('express');
const router = express.Router();
const productosController = require('../controllers/productos.controller');
const { authenticate, authorize } = require('../middleware/auth');

router.get('/', authenticate, productosController.getAll);
router.get('/:id', authenticate, productosController.getById);
router.get('/proveedor/:proveedorId', authenticate, productosController.getByProveedor);
router.post('/', authenticate, authorize('admin', 'vendedor'), productosController.create);
router.put('/:id', authenticate, authorize('admin', 'vendedor'), productosController.update);
router.delete('/:id', authenticate, authorize('admin'), productosController.delete);

module.exports = router;