const db = require('../config/database');

exports.getAll = async (req, res, next) => {
  try {
    const { categoria, activo } = req.query;
    let query = db('proveedores');
    
    if (categoria) {
      query = query.where('categoria', categoria);
    }
    
    if (activo !== undefined) {
      query = query.where('activo', activo === 'true');
    }
    
    const proveedores = await query.orderBy('nombre');
    res.json(proveedores);
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const proveedor = await db('proveedores').where('id', id).first();
    
    if (!proveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }
    
    const productos = await db('productos').where('proveedor_id', id);
    
    res.json({ ...proveedor, productos });
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const [id] = await db('proveedores').insert(req.body);
    const proveedor = await db('proveedores').where('id', id).first();
    res.status(201).json(proveedor);
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db('proveedores').where('id', id).update(req.body);
    const proveedor = await db('proveedores').where('id', id).first();
    
    if (!proveedor) {
      return res.status(404).json({ error: 'Proveedor no encontrado' });
    }
    
    res.json(proveedor);
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db('proveedores').where('id', id).del();
    res.json({ message: 'Proveedor eliminado' });
  } catch (error) {
    next(error);
  }
};