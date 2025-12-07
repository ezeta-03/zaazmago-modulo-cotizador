exports.up = function(knex) {
  return knex.schema.createTable('productos', table => {
    table.increments('id').primary();
    table.integer('proveedor_id').unsigned().notNullable();
    table.string('nombre', 255).notNullable();
    table.text('descripcion');
    table.decimal('precio_base', 10, 2).notNullable();
    table.string('unidad', 50).notNullable();
    table.boolean('activo').defaultTo(true);
    table.timestamps(true, true);
    
    table.foreign('proveedor_id').references('proveedores.id').onDelete('CASCADE');
    table.index('proveedor_id');
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('productos');
};