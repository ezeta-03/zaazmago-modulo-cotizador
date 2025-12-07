exports.up = function(knex) {
  return knex.schema.createTable('plantillas_servicio', table => {
    table.increments('id').primary();
    table.string('nombre', 255).notNullable();
    table.text('descripcion');
    table.string('categoria', 100);
    table.boolean('activo').defaultTo(true);
    table.timestamps(true, true);
  });
};

exports.down = function(knex) {
  return knex.schema.dropTableIfExists('plantillas_servicio');
};