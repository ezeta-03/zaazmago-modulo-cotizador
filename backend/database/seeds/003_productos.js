exports.seed = async function(knex) {
  await knex('productos').del();
  
  await knex('productos').insert([
    // Imprenta Digital Pro
    { id: 101, proveedor_id: 1, nombre: 'Tarjetas de presentación (1000 unid)', precio_base: 150.00, unidad: 'millar', activo: true },
    { id: 102, proveedor_id: 1, nombre: 'Flyers A5 full color (500 unid)', precio_base: 200.00, unidad: 'lote', activo: true },
    { id: 103, proveedor_id: 1, nombre: 'Banner 2x1m', precio_base: 80.00, unidad: 'unidad', activo: true },
    { id: 104, proveedor_id: 1, nombre: 'Gigantografía 3x2m', precio_base: 250.00, unidad: 'unidad', activo: true },
    { id: 105, proveedor_id: 1, nombre: 'Volantes A6 (1000 unid)', precio_base: 120.00, unidad: 'millar', activo: true },
    
    // Diseño Creativo SAC
    { id: 201, proveedor_id: 2, nombre: 'Logo empresarial', precio_base: 400.00, unidad: 'servicio', activo: true },
    { id: 202, proveedor_id: 2, nombre: 'Diseño de flyer/banner', precio_base: 80.00, unidad: 'pieza', activo: true },
    { id: 203, proveedor_id: 2, nombre: 'Identidad corporativa completa', precio_base: 1200.00, unidad: 'paquete', activo: true },
    { id: 204, proveedor_id: 2, nombre: 'Diseño web responsivo', precio_base: 800.00, unidad: 'servicio', activo: true },
    { id: 205, proveedor_id: 2, nombre: 'Retoque fotográfico', precio_base: 50.00, unidad: 'foto', activo: true },
    
    // MediaPro Audiovisual
    { id: 301, proveedor_id: 3, nombre: 'Video corporativo (1-2 min)', precio_base: 1500.00, unidad: 'video', activo: true },
    { id: 302, proveedor_id: 3, nombre: 'Fotografía productos (10 fotos)', precio_base: 350.00, unidad: 'sesión', activo: true },
    { id: 303, proveedor_id: 3, nombre: 'Spot publicitario 30seg', precio_base: 2500.00, unidad: 'video', activo: true },
    { id: 304, proveedor_id: 3, nombre: 'Edición de video', precio_base: 200.00, unidad: 'hora', activo: true },
    { id: 305, proveedor_id: 3, nombre: 'Animación 2D básica', precio_base: 600.00, unidad: 'pieza', activo: true },
    
    // Marketing Digital Plus
    { id: 401, proveedor_id: 4, nombre: 'Gestión RRSS mensual', precio_base: 500.00, unidad: 'mes', activo: true },
    { id: 402, proveedor_id: 4, nombre: 'Campaña Google Ads', precio_base: 400.00, unidad: 'campaña', activo: true },
    { id: 403, proveedor_id: 4, nombre: 'Campaña Facebook/Instagram Ads', precio_base: 350.00, unidad: 'campaña', activo: true },
    { id: 404, proveedor_id: 4, nombre: 'Email marketing (diseño + envío)', precio_base: 250.00, unidad: 'campaña', activo: true },
    { id: 405, proveedor_id: 4, nombre: 'Community management', precio_base: 600.00, unidad: 'mes', activo: true },
    
    // Eventos & Producción
    { id: 501, proveedor_id: 5, nombre: 'Stand modular 3x3m', precio_base: 1800.00, unidad: 'evento', activo: true },
    { id: 502, proveedor_id: 5, nombre: 'Pantalla LED alquiler', precio_base: 500.00, unidad: 'día', activo: true },
    { id: 503, proveedor_id: 5, nombre: 'Sistema de sonido', precio_base: 350.00, unidad: 'día', activo: true },
    { id: 504, proveedor_id: 5, nombre: 'Impulsadoras (4 personas)', precio_base: 400.00, unidad: 'día', activo: true },
    { id: 505, proveedor_id: 5, nombre: 'Producción evento corporativo', precio_base: 2000.00, unidad: 'evento', activo: true }
  ]);
};