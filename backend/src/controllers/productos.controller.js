const db = require('../config/database');

exports.getAll = async (req, res, next) => {
  try {
    const { proveedor_id, activo, search } = req.query;
    let query = db('productos')
      .join('proveedores', 'productos.proveedor_id', 'proveedores.id')
      .select(
        'productos.*',
        'proveedores.nombre as proveedor_nombre',
        'proveedores.categoria as proveedor_categoria'
      );
    
    if (proveedor_id) {
      query = query.where('productos.proveedor_id', proveedor_id);
    }
    
    if (activo !== undefined) {
      query = query.where('productos.activo', activo === 'true');
    }
    
    if (search) {
      query = query.where('productos.nombre', 'like', `%${search}%`);
    }
    
    const productos = await query.orderBy('productos.nombre');
    res.json(productos);
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const producto = await db('productos')
      .join('proveedores', 'productos.proveedor_id', 'proveedores.id')
      .where('productos.id', id)
      .select(
        'productos.*',
        'proveedores.nombre as proveedor_nombre',
        'proveedores.categoria as proveedor_categoria'
      )
      .first();
    
    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    
    res.json(producto);
  } catch (error) {
    next(error);
  }
};

exports.getByProveedor = async (req, res, next) => {
  try {
    const { proveedorId } = req.params;
    const productos = await db('productos')
      .where('proveedor_id', proveedorId)
      .orderBy('nombre');
    
    res.json(productos);
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const [id] = await db('productos').insert(req.body);
    const producto = await db('productos').where('id', id).first();
    res.status(201).json(producto);
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db('productos').where('id', id).update(req.body);
    const producto = await db('productos').where('id', id).first();
    
    if (!producto) {
      return res.status(404).json({ error: 'Producto no encontrado' });
    }
    
    res.json(producto);
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db('productos').where('id', id).del();
    res.json({ message: 'Producto eliminado' });
  } catch (error) {
    next(error);
  }
};