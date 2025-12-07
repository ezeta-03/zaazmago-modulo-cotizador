const db = require('../config/database');

exports.getAll = async (req, res, next) => {
  try {
    const { activo, search } = req.query;
    let query = db('clientes');
    
    if (activo !== undefined) {
      query = query.where('activo', activo === 'true');
    }
    
    if (search) {
      query = query.where(function() {
        this.where('nombre', 'like', `%${search}%`)
          .orWhere('ruc', 'like', `%${search}%`)
          .orWhere('email', 'like', `%${search}%`);
      });
    }
    
    const clientes = await query.orderBy('nombre');
    res.json(clientes);
  } catch (error) {
    next(error);
  }
};

exports.getById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const cliente = await db('clientes').where('id', id).first();
    
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    
    const cotizaciones = await db('cotizaciones')
      .where('cliente_id', id)
      .orderBy('fecha_cotizacion', 'desc')
      .limit(10);
    
    res.json({ ...cliente, cotizaciones });
  } catch (error) {
    next(error);
  }
};

exports.create = async (req, res, next) => {
  try {
    const [id] = await db('clientes').insert(req.body);
    const cliente = await db('clientes').where('id', id).first();
    res.status(201).json(cliente);
  } catch (error) {
    next(error);
  }
};

exports.update = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db('clientes').where('id', id).update(req.body);
    const cliente = await db('clientes').where('id', id).first();
    
    if (!cliente) {
      return res.status(404).json({ error: 'Cliente no encontrado' });
    }
    
    res.json(cliente);
  } catch (error) {
    next(error);
  }
};

exports.delete = async (req, res, next) => {
  try {
    const { id } = req.params;
    await db('clientes').where('id', id).del();
    res.json({ message: 'Cliente eliminado' });
  } catch (error) {
    next(error);
  }
};