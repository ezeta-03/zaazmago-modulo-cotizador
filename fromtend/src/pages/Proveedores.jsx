import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, ShoppingCart, Mail, Phone } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';
import Badge from '../components/common/Badge';
import Loading from '../components/common/Loading';

const Proveedores = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoriaFiltro, setCategoriaFiltro] = useState('todas');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProveedor, setEditingProveedor] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    categoria: 'impresion',
    contacto: '',
    telefono: '',
    email: '',
    direccion: '',
    notas: '',
  });
  
  // Mock data
  const proveedores = [
    {
      id: 1,
      nombre: 'Imprenta Digital Pro',
      categoria: 'impresion',
      contacto: 'Carlos Pérez',
      telefono: '987654321',
      email: 'ventas@imprentapro.com',
    },
    {
      id: 2,
      nombre: 'Diseño Creativo SAC',
      categoria: 'diseno',
      contacto: 'María García',
      telefono: '912345678',
      email: 'contacto@disenocreativo.com',
    },
  ];
  
  const categorias = [
    { value: 'impresion', label: 'Impresión', color: 'primary' },
    { value: 'diseno', label: 'Diseño', color: 'success' },
    { value: 'audiovisual', label: 'Audiovisual', color: 'warning' },
    { value: 'digital', label: 'Marketing Digital', color: 'info' },
    { value: 'eventos', label: 'Eventos', color: 'danger' },
  ];
  
  const getCategoriaInfo = (categoria) => {
    return categorias.find(c => c.value === categoria) || categorias[0];
  };
  
  const handleOpenModal = (proveedor = null) => {
    if (proveedor) {
      setEditingProveedor(proveedor);
      setFormData(proveedor);
    } else {
      setEditingProveedor(null);
      setFormData({
        nombre: '',
        categoria: 'impresion',
        contacto: '',
        telefono: '',
        email: '',
        direccion: '',
        notas: '',
      });
    }
    setIsModalOpen(true);
  };
  
  const handleSubmit = () => {
    console.log('Guardar proveedor:', formData);
    setIsModalOpen(false);
  };
  
  const filteredProveedores = proveedores.filter(prov => {
    const matchSearch = prov.nombre.toLowerCase().includes(searchTerm.toLowerCase());
    const matchCategoria = categoriaFiltro === 'todas' || prov.categoria === categoriaFiltro;
    return matchSearch && matchCategoria;
  });
  
  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Proveedores</h1>
          <p className="text-gray-600 mt-1">Gestiona tus proveedores de servicios</p>
        </div>
        
        <Button variant="primary" icon={Plus} onClick={() => handleOpenModal()}>
          Nuevo Proveedor
        </Button>
      </div>
      
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Input
            placeholder="Buscar proveedor..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            icon={Search}
          />
          
          <select
            value={categoriaFiltro}
            onChange={(e) => setCategoriaFiltro(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          >
            <option value="todas">Todas las categorías</option>
            {categorias.map(cat => (
              <option key={cat.value} value={cat.value}>{cat.label}</option>
            ))}
          </select>
        </div>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredProveedores.map((proveedor) => {
          const catInfo = getCategoriaInfo(proveedor.categoria);
          return (
            <Card key={proveedor.id} hover>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-indigo-100 rounded-lg">
                    <ShoppingCart className="text-indigo-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{proveedor.nombre}</h3>
                    <Badge variant={catInfo.color} size="sm">{catInfo.label}</Badge>
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                {proveedor.contacto && (
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Users size={14} />
                    <span>{proveedor.contacto}</span>
                  </div>
                )}
                
                {proveedor.telefono && (
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Phone size={14} />
                    <span>{proveedor.telefono}</span>
                  </div>
                )}
                
                {proveedor.email && (
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Mail size={14} />
                    <span className="truncate">{proveedor.email}</span>
                  </div>
                )}
              </div>
              
              <div className="flex gap-2 pt-3 border-t border-gray-200">
                <Button
                  variant="outline"
                  size="sm"
                  icon={Edit}
                  onClick={() => handleOpenModal(proveedor)}
                  className="flex-1"
                >
                  Editar
                </Button>
                <Button variant="danger" size="sm" icon={Trash2}>
                  <span className="sr-only">Eliminar</span>
                </Button>
              </div>
            </Card>
          );
        })}
      </div>
      
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={editingProveedor ? 'Editar Proveedor' : 'Nuevo Proveedor'}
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
            label="Nombre del Proveedor"
            required
            value={formData.nombre}
            onChange={(e) => setFormData({...formData, nombre: e.target.value})}
          />
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Categoría <span className="text-red-500">*</span>
            </label>
            <select
              value={formData.categoria}
              onChange={(e) => setFormData({...formData, categoria: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              {categorias.map(cat => (
                <option key={cat.value} value={cat.value}>{cat.label}</option>
              ))}
            </select>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input label="Contacto" value={formData.contacto} onChange={(e) => setFormData({...formData, contacto: e.target.value})} />
            <Input label="Teléfono" value={formData.telefono} onChange={(e) => setFormData({...formData, telefono: e.target.value})} />
          </div>
          
          <Input label="Email" type="email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} />
        </div>
      </Modal>
    </div>
  );
};

export default Proveedores;