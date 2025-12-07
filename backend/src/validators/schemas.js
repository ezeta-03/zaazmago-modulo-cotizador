const { z } = require('zod');

const loginSchema = z.object({
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Contraseña debe tener al menos 6 caracteres')
});

const usuarioSchema = z.object({
  nombre: z.string().min(2, 'Nombre debe tener al menos 2 caracteres'),
  email: z.string().email('Email inválido'),
  password: z.string().min(6, 'Contraseña debe tener al menos 6 caracteres'),
  rol: z.enum(['admin', 'vendedor', 'usuario']).optional()
});

const proveedorSchema = z.object({
  nombre: z.string().min(2),
  categoria: z.enum(['impresion', 'diseno', 'audiovisual', 'digital', 'eventos']),
  contacto: z.string().optional(),
  telefono: z.string().optional(),
  email: z.string().email().optional(),
  direccion: z.string().optional(),
  notas: z.string().optional()
});

const productoSchema = z.object({
  proveedor_id: z.number().positive(),
  nombre: z.string().min(2),
  descripcion: z.string().optional(),
  precio_base: z.number().positive(),
  unidad: z.string().min(1)
});

const clienteSchema = z.object({
  nombre: z.string().min(2),
  ruc: z.string().optional(),
  contacto: z.string().optional(),
  telefono: z.string().optional(),
  email: z.string().email().optional(),
  direccion: z.string().optional(),
  notas: z.string().optional()
});

const cotizacionSchema = z.object({
  cliente_id: z.number().positive().optional(),
  proyecto: z.string().min(2),
  descripcion: z.string().optional(),
  margen_utilidad: z.number().min(0).max(100).optional(),
  fecha_cotizacion: z.string(),
  fecha_vencimiento: z.string().optional(),
  notas: z.string().optional(),
  items: z.array(z.object({
    producto_id: z.number().positive().optional(),
    producto_nombre: z.string(),
    descripcion: z.string().optional(),
    cantidad: z.number().positive(),
    unidad: z.string(),
    precio_costo: z.number().min(0),
    precio_venta: z.number().min(0)
  })).min(1, 'Debe haber al menos un item')
});

module.exports = {
  loginSchema,
  usuarioSchema,
  proveedorSchema,
  productoSchema,
  clienteSchema,
  cotizacionSchema
};