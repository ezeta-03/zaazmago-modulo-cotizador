const express = require('express');
const router = express.Router();
const usuariosController = require('../controllers/usuarios.controller');
const { authenticate, authorize } = require('../middleware/auth');

// Obtener mis estadísticas (cualquier usuario autenticado)
router.get('/me/estadisticas', authenticate, usuariosController.getMisEstadisticas);

// CRUD de usuarios (solo admin excepto actualizar propio)
router.get('/', authenticate, authorize('admin'), usuariosController.getAll);
router.get('/:id', authenticate, usuariosController.getById);
router.post('/', authenticate, authorize('admin'), usuariosController.create);
router.put('/:id', authenticate, usuariosController.update);
router.delete('/:id', authenticate, authorize('admin'), usuariosController.delete);

// Cambiar contraseña (usuario propio)
router.patch('/:id/password', authenticate, usuariosController.cambiarPassword);

module.exports = router;