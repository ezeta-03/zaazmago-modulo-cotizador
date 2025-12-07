exports.seed = async function(knex) {
  await knex('proveedores').del();
  
  await knex('proveedores').insert([
    {
      id: 1,
      nombre: 'Imprenta Digital Pro',
      categoria: 'impresion',
      contacto: 'Carlos Pérez',
      telefono: '987654321',
      email: 'ventas@imprentapro.com',
      activo: true
    },
    {
      id: 2,
      nombre: 'Diseño Creativo SAC',
      categoria: 'diseno',
      contacto: 'María García',
      telefono: '987654322',
      email: 'contacto@disenocreativo.com',
      activo: true
    },
    {
      id: 3,
      nombre: 'MediaPro Audiovisual',
      categoria: 'audiovisual',
      contacto: 'Roberto Silva',
      telefono: '987654323',
      email: 'info@mediapro.com',
      activo: true
    },
    {
      id: 4,
      nombre: 'Marketing Digital Plus',
      categoria: 'digital',
      contacto: 'Ana Torres',
      telefono: '987654324',
      email: 'hola@marketingplus.com',
      activo: true
    },
    {
      id: 5,
      nombre: 'Eventos & Producción',
      categoria: 'eventos',
      contacto: 'Luis Mendoza',
      telefono: '987654325',
      email: 'eventos@produccion.com',
      activo: true
    }
  ]);
};