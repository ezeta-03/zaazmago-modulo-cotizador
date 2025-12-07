exports.up = function(knex) {
  return knex.schema.createTable('cotizacion_historial', table => {
    table.increments('id').primary();
    table.integer('cotizacion_id').unsigned().notNullable();
    table.enum('estado_anterior', ['borrador', 'enviada', 'aprobada', 'rechazada', 'facturada']);
    table.enum('estado_nuevo', ['borrador', 'enviada', 'aprobada', 'rechazada', 'facturada']).notNullable();
    table.integer('usuario_id').unsigned();
    table.text('notas');
    table.timestamp('creado_en').defaultTo(knex.fn.now());
    
    table.foreign('cotizacion_id').references('cotizaciones.id').onDelete('CASCADE');
    table.foreign('usuario_id').references('usuarios.id').onDelete('SET NULL');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('cotizacion_historial');
};