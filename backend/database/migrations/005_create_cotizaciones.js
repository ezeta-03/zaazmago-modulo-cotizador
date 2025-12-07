exports.up = function(knex) {
  return knex.schema.createTable('cotizaciones', table => {
    table.increments('id').primary();
    table.string('numero', 50).notNullable().unique();
    table.integer('cliente_id').unsigned();
    table.integer('usuario_id').unsigned().notNullable();
    table.string('proyecto', 255).notNullable();
    table.text('descripcion');
    table.decimal('margen_utilidad', 5, 2).defaultTo(30.00);
    table.decimal('subtotal', 10, 2).defaultTo(0);
    table.decimal('utilidad', 10, 2).defaultTo(0);
    table.decimal('total', 10, 2).defaultTo(0);
    table.enum('estado', ['borrador', 'enviada', 'aprobada', 'rechazada', 'facturada']).defaultTo('borrador');
    table.date('fecha_cotizacion').notNullable();
    table.date('fecha_vencimiento');
    table.text('notas');
    table.timestamps(true, true);
    
    table.foreign('cliente_id').references('clientes.id').onDelete('SET NULL');
    table.foreign('usuario_id').references('usuarios.id').onDelete('CASCADE');
    
    table.index('cliente_id');
    table.index('usuario_id');
    table.index('estado');
    table.index('fecha_cotizacion');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('cotizaciones');
};