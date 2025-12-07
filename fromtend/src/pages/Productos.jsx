import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Package, DollarSign, Tag } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';
import Badge from '../components/common/Badge';

const Productos = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [proveedorFiltro, setProveedorFiltro] = useState('todos');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProducto, setEditingProducto] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    proveedor_id: '',
    descripcion: '',
    precio_base: '',
    unidad: 'unidad',
  });
  
  // Mock data
  const productos = [
    {
      id: 1,
      nombre: 'Tarjetas de presentación (1000 unid)',
      proveedor_id: 1,
      proveedor_nombre: 'Imprenta Digital Pro',
      proveedor_categoria: 'impresion',
      precio_base: 150,
      unidad: 'millar',
      descripcion: 'Tarjetas full color, papel couché 300gr',
    },
    {
      id: 2,
      nombre: 'Logo empresarial',
      proveedor_id: 2,
      proveedor_nombre: 'Diseño Creativo SAC',
      proveedor_categoria: 'diseno',
      precio_base: 400,
      unidad: 'servicio',
      descripcion: 'Diseño de logo profesional con 3 propuestas',
    },
    {
      id: 3,
      nombre: 'Video corporativo (1-2 min)',
      proveedor_id: 3,
      proveedor_nombre: 'MediaPro Audiovisual',
      proveedor_categoria: 'audiovisual',
      precio_base: 1500,
      unidad: 'video',
      descripcion: 'Video profesional con edición incluida',
    },
  ];
  
  const proveedores = [
    { id: 1, nombre: 'Imprenta Digital Pro' },
    { id: 2, nombre: 'Diseño Creativo SAC' },
    { id: 3, nombre: 'MediaPro Audiovisual' },
  ];
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
    }).format(amount);
  };
  
  const getCategoriaColor = (categoria) => {
    const colors = {
      impresion: 'primary',
      diseno: 'success',
      audiovisual: 'warning',
      digital: 'info',
      eventos: 'danger',
    };
    return colors[categoria] || 'default';
  };
  
  const handleOpenModal = (producto = null) => {
    if (producto) {
      setEditingProducto(producto);
      setFormData({
        nombre: producto.nombre,
        proveedor_id: producto.proveedor_id,
        descripcion: producto.descripcion || '',
        precio_base: producto.precio_base,
        unidad: producto.unidad,
      });
    } else {
      setEditingProducto(null);
      setFormData({
        nombre: '',
        proveedor_id: '',
        descripcion: '',
        precio_base: '',
        unidad: 'unidad',
      });
    }
    setIsModalOpen(true);
  };
  
  const handleSubmit = () => {
    console.log('Guardar producto:', formData);
    setIsModalOpen(false);
  };
  
  const filteredProductos = productos.filter(prod => {
    const matchSearch = prod.nombre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchProveedor = proveedorFiltro === 'todos' || prod.proveedor_id === parseInt(proveedorFiltro);
    return matchSearch && matchProveedor;
  });
  
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Productos y Servicios</h1>
          <p className="text-gray-600 mt-1">Catálogo de productos disponibles</p>
        </div>
        
        <Button variant="primary" icon={Plus} onClick={() => handleOpenModal()}>
          Nuevo Producto
        </Button>
      </div>
      
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            placeholder="Buscar producto..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={Search}
          />
          
          <select
            value={proveedorFiltro}
            onChange={(e) => setProveedorFiltro(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          >
            <option value="todos">Todos los proveedores</option>
            {proveedores.map(prov => (
              <option key={prov.id} value={prov.id}>{prov.nombre}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProductos.map((producto) => (
          <Card key={producto.id} hover>
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-100 rounded-lg">
                  <Package className="text-purple-600" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-gray-900 text-sm leading-tight">
                    {producto.nombre}
                  </h3>
                  <Badge variant={getCategoriaColor(producto.proveedor_categoria)} size="sm" className="mt-1">
                    {producto.proveedor_nombre}
                  </Badge>
                </div>
              </div>
            </div>
            
            {producto.descripcion && (
              <p className="text-sm text-gray-600 mb-4 line-clamp-2">
                {producto.descripcion}
              </p>
            )}
            
            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between py-2 px-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-2 text-gray-600 text-sm">
                  <DollarSign size={16} />
                  <span className="font-medium">Precio Base:</span>
                </div>
                <span className="text-lg font-bold text-indigo-600">
                  {formatCurrency(producto.precio_base)}
                </span>
              </div>
              
              <div className="flex items-center gap-2 text-gray-600 text-sm">
                <Tag size={14} />
                <span>Unidad: <strong>{producto.unidad}</strong></span>
              </div>
            </div>
            
            <div className="flex gap-2 pt-3 border-t border-gray-200">
              <Button
                variant="outline"
                size="sm"
                icon={Edit}
                onClick={() => handleOpenModal(producto)}
                className="flex-1"
              >
                Editar
              </Button>
              <Button variant="danger" size="sm" icon={Trash2}>
                <span className="sr-only">Eliminar</span>
              </Button>
            </div>
          </Card>
        ))}
      </div>
      
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProducto ? 'Editar Producto' : 'Nuevo Producto'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>Cancelar</Button>
            <Button variant="primary" onClick={handleSubmit}>Guardar</Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Nombre del Producto/Servicio"
            required
            value={formData.nombre}
            onChange={(e) => setFormData({...formData, nombre: e.target.value})}
            placeholder="Ej: Tarjetas de presentación"
          />
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Proveedor <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.proveedor_id}
              onChange={(e) => setFormData({...formData, proveedor_id: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              <option value="">Seleccionar proveedor</option>
              {proveedores.map(prov => (
                <option key={prov.id} value={prov.id}>{prov.nombre}</option>
              ))}
            </select>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Descripción
            </label>
            <textarea
              value={formData.descripcion}
              onChange={(e) => setFormData({...formData, descripcion: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              rows="3"
              placeholder="Descripción del producto o servicio"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Precio Base"
              type="number"
              required
              min="0"
              step="0.01"
              value={formData.precio_base}
              onChange={(e) => setFormData({...formData, precio_base: e.target.value})}
              placeholder="0.00"
            />
            
            <Input
              label="Unidad"
              required
              value={formData.unidad}
              onChange={(e) => setFormData({...formData, unidad: e.target.value})}
              placeholder="Ej: unidad, m², hora"
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Productos;