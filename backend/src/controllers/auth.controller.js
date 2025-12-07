const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const db = require('../config/database');

exports.register = async (req, res, next) => {
  try {
    const { nombre, email, password, rol } = req.body;
    
    const passwordHash = await bcrypt.hash(password, 10);
    
    const [id] = await db('usuarios').insert({
      nombre,
      email,
      password_hash: passwordHash,
      rol: rol || 'usuario'
    });
    
    const usuario = await db('usuarios')
      .where('id', id)
      .select('id', 'nombre', 'email', 'rol')
      .first();
    
    res.status(201).json(usuario);
  } catch (error) {
    next(error);
  }
};

exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    
    const usuario = await db('usuarios')
      .where({ email, activo: true })
      .first();
    
    if (!usuario) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    
    const validPassword = await bcrypt.compare(password, usuario.password_hash);
    
    if (!validPassword) {
      return res.status(401).json({ error: 'Credenciales inválidas' });
    }
    
    const token = jwt.sign(
      { id: usuario.id, email: usuario.email, rol: usuario.rol },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN }
    );
    
    res.json({
      token,
      usuario: {
        id: usuario.id,
        nombre: usuario.nombre,
        email: usuario.email,
        rol: usuario.rol
      }
    });
  } catch (error) {
    next(error);
  }
};

exports.me = async (req, res, next) => {
  try {
    const usuario = await db('usuarios')
      .where('id', req.user.id)
      .select('id', 'nombre', 'email', 'rol', 'creado_en')
      .first();
    
    if (!usuario) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }
    
    res.json(usuario);
  } catch (error) {
    next(error);
  }
};