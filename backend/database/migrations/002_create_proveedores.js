exports.up = function(knex) {
  return knex.schema.createTable('proveedores', table => {
    table.increments('id').primary();
    table.string('nombre', 255).notNullable();
    table.enum('categoria', ['impresion', 'diseno', 'audiovisual', 'digital', 'eventos']).notNullable();
    table.string('contacto', 255);
    table.string('telefono', 50);
    table.string('email', 255);
    table.text('direccion');
    table.text('notas');
    table.boolean('activo').defaultTo(true);
    table.timestamps(true, true);
    
    table.index('categoria');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('proveedores');
};