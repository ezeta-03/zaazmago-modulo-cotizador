exports.up = function(knex) {
  return knex.schema.createTable('cotizacion_items', table => {
    table.increments('id').primary();
    table.integer('cotizacion_id').unsigned().notNullable();
    table.integer('producto_id').unsigned();
    table.string('proveedor_nombre', 255);
    table.string('producto_nombre', 255).notNullable();
    table.text('descripcion');
    table.decimal('cantidad', 10, 2).notNullable();
    table.string('unidad', 50).notNullable();
    table.decimal('precio_costo', 10, 2).notNullable();
    table.decimal('precio_venta', 10, 2).notNullable();
    table.integer('orden').defaultTo(0);
    
    table.foreign('cotizacion_id').references('cotizaciones.id').onDelete('CASCADE');
    table.foreign('producto_id').references('productos.id').onDelete('SET NULL');
    
    table.index('cotizacion_id');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('cotizacion_items');
};