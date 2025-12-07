const bcrypt = require('bcrypt');
const db = require('../config/database');

exports.getAll = async (req, res, next) => {
  try {
    const { rol, activo, search } = req.query;
    let query = db('usuarios').select('id', 'nombre', 'email', 'rol', 'activo', 'creado_en');
    
    // Solo admin puede ver todos los usuarios
    if (req.user.rol !== 'admin') {
      return res.status(403).json({ error: 'No tienes permisos para ver usuarios' });
    }
    
    if (rol) {
      query = query.where('rol', rol);
    }
    
    if (activo !== undefined) {
      query = query.where('activo', activo === 'true');
    }
    
    if (search) {
      query = query.where(function() {
        this.where('nombre', 'like', `%${search}%`)
          .orWhere('email', 'like', `%${search}%`);
      });
    }
    
    const usuarios = await query.orderBy('nombre');
    res.json(usuarios);
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Solo admin o el mismo usuario puede ver sus datos
    if (req.user.rol !== 'admin' && req.user.id !== parseInt(id)) {
      return res.status(403).json({ error: 'No tienes permisos para ver este usuario' });
    }
    
    const usuario = await db('usuarios')
      .where('id', id)
      .select('id', 'nombre', 'email', 'rol', 'activo', 'creado_en', 'actualizado_en')
      .first();
    
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    // Obtener estadísticas del usuario
    const stats = await db('cotizaciones')
      .where('usuario_id', id)
      .select(
        db.raw('COUNT(*) as total_cotizaciones'),
        db.raw('COUNT(CASE WHEN estado = "aprobada" THEN 1 END) as cotizaciones_aprobadas'),
        db.raw('SUM(CASE WHEN estado = "aprobada" THEN total ELSE 0 END) as monto_aprobado')
      )
      .first();
    
    res.json({ ...usuario, estadisticas: stats });
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    // Solo admin puede crear usuarios
    if (req.user.rol !== 'admin') {
      return res.status(403).json({ error: 'No tienes permisos para crear usuarios' });
    }
    
    const { nombre, email, password, rol } = req.body;
    
    // Verificar si el email ya existe
    const existente = await db('usuarios').where('email', email).first();
    if (existente) {
      return res.status(409).json({ error: 'El email ya está registrado' });
    }
    
    const passwordHash = await bcrypt.hash(password, 10);
    
    const [id] = await db('usuarios').insert({
      nombre,
      email,
      password_hash: passwordHash,
      rol: rol || 'usuario'
    });
    
    const usuario = await db('usuarios')
      .where('id', id)
      .select('id', 'nombre', 'email', 'rol', 'activo', 'creado_en')
      .first();
    
    res.status(201).json(usuario);
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, email, password, rol, activo } = req.body;
    
    // Solo admin o el mismo usuario puede actualizar
    if (req.user.rol !== 'admin' && req.user.id !== parseInt(id)) {
      return res.status(403).json({ error: 'No tienes permisos para actualizar este usuario' });
    }
    
    const usuario = await db('usuarios').where('id', id).first();
    
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    const dataActualizar = {};
    
    if (nombre) dataActualizar.nombre = nombre;
    if (email) {
      // Verificar que el email no esté en uso por otro usuario
      const existente = await db('usuarios')
        .where('email', email)
        .whereNot('id', id)
        .first();
      
      if (existente) {
        return res.status(409).json({ error: 'El email ya está en uso' });
      }
      dataActualizar.email = email;
    }
    
    if (password) {
      dataActualizar.password_hash = await bcrypt.hash(password, 10);
    }
    
    // Solo admin puede cambiar rol y estado activo
    if (req.user.rol === 'admin') {
      if (rol) dataActualizar.rol = rol;
      if (activo !== undefined) dataActualizar.activo = activo;
    }
    
    await db('usuarios').where('id', id).update(dataActualizar);
    
    const usuarioActualizado = await db('usuarios')
      .where('id', id)
      .select('id', 'nombre', 'email', 'rol', 'activo', 'creado_en', 'actualizado_en')
      .first();
    
    res.json(usuarioActualizado);
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Solo admin puede eliminar usuarios
    if (req.user.rol !== 'admin') {
      return res.status(403).json({ error: 'No tienes permisos para eliminar usuarios' });
    }
    
    // No permitir eliminar al admin principal
    if (parseInt(id) === 1) {
      return res.status(403).json({ error: 'No se puede eliminar el administrador principal' });
    }
    
    // No permitir auto-eliminación
    if (req.user.id === parseInt(id)) {
      return res.status(403).json({ error: 'No puedes eliminar tu propio usuario' });
    }
    
    const usuario = await db('usuarios').where('id', id).first();
    
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    // En lugar de eliminar, desactivar (soft delete)
    await db('usuarios').where('id', id).update({ activo: false });
    
    res.json({ message: 'Usuario desactivado exitosamente' });
  } catch (error) {
    next(error);
  }
};

exports.cambiarPassword = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { password_actual, password_nuevo } = req.body;
    
    // Solo el mismo usuario puede cambiar su contraseña
    if (req.user.id !== parseInt(id)) {
      return res.status(403).json({ error: 'No puedes cambiar la contraseña de otro usuario' });
    }
    
    if (!password_actual || !password_nuevo) {
      return res.status(400).json({ error: 'Se requiere contraseña actual y nueva' });
    }
    
    if (password_nuevo.length < 6) {
      return res.status(400).json({ error: 'La nueva contraseña debe tener al menos 6 caracteres' });
    }
    
    const usuario = await db('usuarios').where('id', id).first();
    
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    // Verificar contraseña actual
    const validPassword = await bcrypt.compare(password_actual, usuario.password_hash);
    
    if (!validPassword) {
      return res.status(401).json({ error: 'Contraseña actual incorrecta' });
    }
    
    // Actualizar contraseña
    const nuevoHash = await bcrypt.hash(password_nuevo, 10);
    await db('usuarios').where('id', id).update({ password_hash: nuevoHash });
    
    res.json({ message: 'Contraseña actualizada exitosamente' });
  } catch (error) {
    next(error);
  }
};

exports.getMisEstadisticas = async (req, res, next) => {
  try {
    const usuarioId = req.user.id;
    
    const stats = await db('cotizaciones')
      .where('usuario_id', usuarioId)
      .select(
        db.raw('COUNT(*) as total_cotizaciones'),
        db.raw('COUNT(CASE WHEN estado = "borrador" THEN 1 END) as borradores'),
        db.raw('COUNT(CASE WHEN estado = "enviada" THEN 1 END) as enviadas'),
        db.raw('COUNT(CASE WHEN estado = "aprobada" THEN 1 END) as aprobadas'),
        db.raw('COUNT(CASE WHEN estado = "rechazada" THEN 1 END) as rechazadas'),
        db.raw('SUM(CASE WHEN estado = "aprobada" THEN total ELSE 0 END) as monto_total_aprobado'),
        db.raw('AVG(CASE WHEN estado = "aprobada" THEN total ELSE NULL END) as ticket_promedio')
      )
      .first();
    
    // Cotizaciones del mes actual
    const mesActual = await db('cotizaciones')
      .where('usuario_id', usuarioId)
      .whereRaw('MONTH(fecha_cotizacion) = MONTH(CURRENT_DATE())')
      .whereRaw('YEAR(fecha_cotizacion) = YEAR(CURRENT_DATE())')
      .select(
        db.raw('COUNT(*) as cotizaciones_mes'),
        db.raw('SUM(CASE WHEN estado = "aprobada" THEN total ELSE 0 END) as ventas_mes')
      )
      .first();
    
    res.json({
      ...stats,
      mes_actual: mesActual
    });
  } catch (error) {
    next(error);
  }
};

module.exports = exports;