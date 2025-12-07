const bcrypt = require('bcrypt');

exports.seed = async function(knex) {
  await knex('usuarios').del();
  
  const passwordHash = await bcrypt.hash('admin123', 10);
  
  await knex('usuarios').insert([
    {
      id: 1,
      nombre: 'Administrador',
      email: 'admin@cotizador.com',
      password_hash: passwordHash,
      rol: 'admin',
      activo: true
    },
    {
      id: 2,
      nombre: 'Juan Vendedor',
      email: 'vendedor@cotizador.com',
      password_hash: await bcrypt.hash('vendedor123', 10),
      rol: 'vendedor',
      activo: true
    }
  ]);
};