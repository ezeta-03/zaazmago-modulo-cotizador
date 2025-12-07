exports.up = function(knex) {
  return knex.schema.createTable('plantilla_items', table => {
    table.increments('id').primary();
    table.integer('plantilla_id').unsigned().notNullable();
    table.integer('producto_id').unsigned().notNullable();
    table.decimal('cantidad', 10, 2).defaultTo(1);
    table.integer('orden').defaultTo(0);
    
    table.foreign('plantilla_id').references('plantillas_servicio.id').onDelete('CASCADE');
    table.foreign('producto_id').references('productos.id').onDelete('CASCADE');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('plantilla_items');
};