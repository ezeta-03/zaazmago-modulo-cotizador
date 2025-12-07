const db = require('../config/database');

exports.getAll = async (req, res, next) => {
  try {
    const { estado, cliente_id } = req.query;
    let query = db('cotizaciones')
      .leftJoin('clientes', 'cotizaciones.cliente_id', 'clientes.id')
      .leftJoin('usuarios', 'cotizaciones.usuario_id', 'usuarios.id')
      .select(
        'cotizaciones.*',
        'clientes.nombre as cliente_nombre',
        'usuarios.nombre as usuario_nombre'
      );
    
    // Si no es admin, solo ver sus cotizaciones
    if (req.user.rol !== 'admin') {
      query = query.where('cotizaciones.usuario_id', req.user.id);
    }
    
    if (estado) {
      query = query.where('cotizaciones.estado', estado);
    }
    
    if (cliente_id) {
      query = query.where('cotizaciones.cliente_id', cliente_id);
    }
    
    const cotizaciones = await query.orderBy('cotizaciones.creado_en', 'desc');
    
    res.json(cotizaciones);
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { cliente_id, proyecto, descripcion, margen_utilidad, fecha_cotizacion, fecha_vencimiento, notas, items } = req.body;
    
    // Calcular totales
    let subtotal = 0;
    items.forEach(item => {
      subtotal += item.cantidad * item.precio_costo;
    });
    
    const margen = margen_utilidad || 30;
    const utilidad = subtotal * (margen / 100);
    const total = subtotal + utilidad;
    
    // Generar número de cotización
    const ultimaCot = await db('cotizaciones')
      .select('numero')
      .orderBy('id', 'desc')
      .first();
    
    let numeroSecuencia = 1;
    if (ultimaCot) {
      const match = ultimaCot.numero.match(/COT-(\\d+)/);
      if (match) {
        numeroSecuencia = parseInt(match[1]) + 1;
      }
    }
    const numero = `COT-\${String(numeroSecuencia).padStart(4, '0')}`;
    
    // Insertar cotización
    const [cotizacionId] = await db('cotizaciones').insert({
      numero,
      cliente_id: cliente_id || null,
      usuario_id: req.user.id,
      proyecto,
      descripcion,
      margen_utilidad: margen,
      subtotal,
      utilidad,
      total,
      fecha_cotizacion,
      fecha_vencimiento,
      notas
    });
    
    // Insertar items
    const itemsConPrecioVenta = items.map((item, index) => ({
      cotizacion_id: cotizacionId,
      producto_id: item.producto_id || null,
      proveedor_nombre: item.proveedor_nombre,
      producto_nombre: item.producto_nombre,
      descripcion: item.descripcion,
      cantidad: item.cantidad,
      unidad: item.unidad,
      precio_costo: item.precio_costo,
      precio_venta: item.precio_costo * (1 + margen / 100),
      orden: index
    }));
    
    await db('cotizacion_items').insert(itemsConPrecioVenta);
    
    // Retornar cotización creada
    const cotizacion = await db('cotizaciones')
      .where('id', cotizacionId)
      .first();
    
    res.status(201).json(cotizacion);
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { cliente_id, proyecto, descripcion, margen_utilidad, fecha_cotizacion, fecha_vencimiento, notas, items } = req.body;
    
    const cotizacion = await db('cotizaciones').where('id', id).first();
    
    if (!cotizacion) {
      return res.status(404).json({ error: 'Cotización no encontrada' });
    }
    
    // Verificar permisos
    if (req.user.rol !== 'admin' && cotizacion.usuario_id !== req.user.id) {
      return res.status(403).json({ error: 'No tienes permiso para editar esta cotización' });
    }
    
    // Calcular totales
    let subtotal = 0;
    items.forEach(item => {
      subtotal += item.cantidad * item.precio_costo;
    });
    
    const margen = margen_utilidad || cotizacion.margen_utilidad;
    const utilidad = subtotal * (margen / 100);
    const total = subtotal + utilidad;
    
    // Actualizar cotización
    await db('cotizaciones').where('id', id).update({
      cliente_id: cliente_id || null,
      proyecto,
      descripcion,
      margen_utilidad: margen,
      subtotal,
      utilidad,
      total,
      fecha_cotizacion,
      fecha_vencimiento,
      notas
    });
    
    // Eliminar items antiguos y crear nuevos
    await db('cotizacion_items').where('cotizacion_id', id).del();
    
    const itemsConPrecioVenta = items.map((item, index) => ({
      cotizacion_id: id,
      producto_id: item.producto_id || null,
      proveedor_nombre: item.proveedor_nombre,
      producto_nombre: item.producto_nombre,
      descripcion: item.descripcion,
      cantidad: item.cantidad,
      unidad: item.unidad,
      precio_costo: item.precio_costo,
      precio_venta: item.precio_costo * (1 + margen / 100),
      orden: index
    }));
    
    await db('cotizacion_items').insert(itemsConPrecioVenta);
    
    const cotizacionActualizada = await db('cotizaciones')
      .where('id', id)
      .first();
    
    res.json(cotizacionActualizada);
  } catch (error) {
    next(error);
  }
};

exports.updateEstado = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;
    
    const cotizacion = await db('cotizaciones').where('id', id).first();
    
    if (!cotizacion) {
      return res.status(404).json({ error: 'Cotización no encontrada' });
    }
    
    const estadoAnterior = cotizacion.estado;
    
    await db('cotizaciones').where('id', id).update({ estado });
    
    // Registrar en historial
    await db('cotizacion_historial').insert({
      cotizacion_id: id,
      estado_anterior: estadoAnterior,
      estado_nuevo: estado,
      usuario_id: req.user.id
    });
    
    res.json({ message: 'Estado actualizado', estado });
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const cotizacion = await db('cotizaciones').where('id', id).first();
    
    if (!cotizacion) {
      return res.status(404).json({ error: 'Cotización no encontrada' });
    }
    
    // Verificar permisos
    if (req.user.rol !== 'admin' && cotizacion.usuario_id !== req.user.id) {
      return res.status(403).json({ error: 'No tienes permiso para eliminar esta cotización' });
    }
    
    await db('cotizaciones').where('id', id).del();
    
    res.json({ message: 'Cotización eliminada' });
  } catch (error) {
    next(error);
  }
};

exports.getEstadisticas = async (req, res, next) => {
  try {
    const stats = await db('cotizaciones')
      .select(
        db.raw('COUNT(*) as total'),
        db.raw('COUNT(CASE WHEN estado = "borrador" THEN 1 END) as borradores'),
        db.raw('COUNT(CASE WHEN estado = "enviada" THEN 1 END) as enviadas'),
        db.raw('COUNT(CASE WHEN estado = "aprobada" THEN 1 END) as aprobadas'),
        db.raw('COUNT(CASE WHEN estado = "rechazada" THEN 1 END) as rechazadas'),
        db.raw('SUM(CASE WHEN estado = "aprobada" THEN total ELSE 0 END) as total_aprobado')
      )
      .first();
    
    res.json(stats);
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const cotizacion = await db('cotizaciones').where('id', id).first();
    if (!cotizacion) return res.status(404).json({ error: 'Cotización no encontrada' });
    res.json(cotizacion);
  } catch (error) {
    next(error);
  }
};