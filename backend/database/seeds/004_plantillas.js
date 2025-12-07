exports.seed = async function(knex) {
  await knex('plantilla_items').del();
  await knex('plantillas_servicio').del();
  
  await knex('plantillas_servicio').insert([
    {
      id: 1,
      nombre: 'Lanzamiento de Producto',
      descripcion: 'Campaña completa para lanzar un nuevo producto al mercado',
      categoria: 'marketing',
      activo: true
    },
    {
      id: 2,
      nombre: 'Branding Básico',
      descripcion: 'Identidad visual para nuevas empresas o emprendimientos',
      categoria: 'branding',
      activo: true
    },
    {
      id: 3,
      nombre: 'Evento Corporativo',
      descripcion: 'Organización completa de evento empresarial',
      categoria: 'eventos',
      activo: true
    }
  ]);
  
  await knex('plantilla_items').insert([
    // Lanzamiento de Producto
    { plantilla_id: 1, producto_id: 203, cantidad: 1, orden: 0 }, // Identidad corporativa
    { plantilla_id: 1, producto_id: 301, cantidad: 1, orden: 1 }, // Video corporativo
    { plantilla_id: 1, producto_id: 403, cantidad: 1, orden: 2 }, // Campaña Facebook/Instagram
    { plantilla_id: 1, producto_id: 103, cantidad: 3, orden: 3 }, // Banners
    
    // Branding Básico
    { plantilla_id: 2, producto_id: 201, cantidad: 1, orden: 0 }, // Logo
    { plantilla_id: 2, producto_id: 202, cantidad: 3, orden: 1 }, // Diseño flyer/banner
    { plantilla_id: 2, producto_id: 101, cantidad: 1, orden: 2 }, // Tarjetas presentación
    
    // Evento Corporativo
    { plantilla_id: 3, producto_id: 501, cantidad: 1, orden: 0 }, // Stand modular
    { plantilla_id: 3, producto_id: 502, cantidad: 1, orden: 1 }, // Pantalla LED
    { plantilla_id: 3, producto_id: 503, cantidad: 1, orden: 2 }, // Sistema sonido
    { plantilla_id: 3, producto_id: 104, cantidad: 2, orden: 3 }  // Gigantografías
  ]);
};