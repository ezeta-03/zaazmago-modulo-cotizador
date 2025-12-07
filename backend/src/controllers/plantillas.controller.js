const db = require('../config/database');

exports.getAll = async (req, res, next) => {
  try {
    const { activo, categoria } = req.query;
    let query = db('plantillas_servicio');
    
    if (activo !== undefined) {
      query = query.where('activo', activo === 'true');
    }
    
    if (categoria) {
      query = query.where('categoria', categoria);
    }
    
    const plantillas = await query.orderBy('nombre');
    res.json(plantillas);
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const plantilla = await db('plantillas_servicio').where('id', id).first();
    
    if (!plantilla) {
      return res.status(404).json({ error: 'Plantilla no encontrada' });
    }
    
    const items = await db('plantilla_items')
      .join('productos', 'plantilla_items.producto_id', 'productos.id')
      .join('proveedores', 'productos.proveedor_id', 'proveedores.id')
      .where('plantilla_items.plantilla_id', id)
      .select(
        'plantilla_items.*',
        'productos.nombre as producto_nombre',
        'productos.precio_base',
        'productos.unidad',
        'proveedores.nombre as proveedor_nombre',
        'proveedores.id as proveedor_id'
      )
      .orderBy('plantilla_items.orden');
    
    res.json({ ...plantilla, items });
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const { nombre, descripcion, categoria, items } = req.body;
    
    const [plantillaId] = await db('plantillas_servicio').insert({
      nombre,
      descripcion,
      categoria
    });
    
    if (items && items.length > 0) {
      const itemsData = items.map((item, index) => ({
        plantilla_id: plantillaId,
        producto_id: item.producto_id,
        cantidad: item.cantidad || 1,
        orden: index
      }));
      
      await db('plantilla_items').insert(itemsData);
    }
    
    const plantilla = await db('plantillas_servicio').where('id', plantillaId).first();
    res.status(201).json(plantilla);
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion, categoria, items } = req.body;
    
    await db('plantillas_servicio').where('id', id).update({
      nombre,
      descripcion,
      categoria
    });
    
    if (items) {
      await db('plantilla_items').where('plantilla_id', id).del();
      
      if (items.length > 0) {
        const itemsData = items.map((item, index) => ({
          plantilla_id: id,
          producto_id: item.producto_id,
          cantidad: item.cantidad || 1,
          orden: index
        }));
        
        await db('plantilla_items').insert(itemsData);
      }
    }
    
    const plantilla = await db('plantillas_servicio').where('id', id).first();
    res.json(plantilla);
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db('plantillas_servicio').where('id', id).del();
    res.json({ message: 'Plantilla eliminada' });
  } catch (error) {
    next(error);
  }
};