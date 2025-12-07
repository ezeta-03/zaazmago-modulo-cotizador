import React, { useState } from 'react';
import { Plus, Search, Edit, Trash2, Users, Mail, Phone, MapPin } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import Card from '../components/common/Card';
import Modal from '../components/common/Modal';
import Loading from '../components/common/Loading';

const Clientes = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCliente, setEditingCliente] = useState(null);
  const [formData, setFormData] = useState({
    nombre: '',
    ruc: '',
    contacto: '',
    telefono: '',
    email: '',
    direccion: '',
    notas: '',
  });
  
  // Mock data - reemplazar con useClientes()
  const clientes = [
    {
      id: 1,
      nombre: 'Empresa ABC SAC',
      ruc: '20123456789',
      contacto: 'Juan Pérez',
      telefono: '987654321',
      email: 'contacto@abc.com',
      direccion: 'Av. Principal 123, Lima',
      notas: 'Cliente frecuente',
    },
    {
      id: 2,
      nombre: 'Corporación XYZ',
      ruc: '20987654321',
      contacto: 'María García',
      telefono: '912345678',
      email: 'ventas@xyz.com',
      direccion: 'Jr. Los Olivos 456, Lima',
      notas: '',
    },
  ];
  
  const loading = false;
  
  const handleOpenModal = (cliente = null) => {
    if (cliente) {
      setEditingCliente(cliente);
      setFormData(cliente);
    } else {
      setEditingCliente(null);
      setFormData({
        nombre: '',
        ruc: '',
        contacto: '',
        telefono: '',
        email: '',
        direccion: '',
        notas: '',
      });
    }
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCliente(null);
  };
  
  const handleSubmit = () => {
    console.log('Guardar cliente:', formData);
    // Conectar con useCreateCliente() o useUpdateCliente()
    handleCloseModal();
  };
  
  const handleDelete = (cliente) => {
    if (confirm(`¿Eliminar el cliente ${cliente.nombre}?`)) {
      console.log('Eliminar cliente:', cliente);
    }
  };
  
  const filteredClientes = clientes.filter(cliente =>
    cliente.nombre.toLowerCase().includes(searchTerm.toLowerCase()) ||
    cliente.ruc?.includes(searchTerm) ||
    cliente.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );
  
  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Clientes</h1>
          <p className="text-gray-600 mt-1">Gestiona tu base de clientes</p>
        </div>
        
        <Button
          variant="primary"
          icon={Plus}
          onClick={() => handleOpenModal()}
        >
          Nuevo Cliente
        </Button>
      </div>
      
      {/* Búsqueda */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <Input
          placeholder="Buscar por nombre, RUC o email..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          icon={Search}
        />
      </div>
      
      {/* Lista de Clientes */}
      {loading ? (
        <Loading />
      ) : filteredClientes.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <Users size={64} className="mx-auto text-gray-300 mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              No se encontraron clientes
            </h3>
            <p className="text-gray-600 mb-6">
              {searchTerm ? 'Intenta con otro término de búsqueda' : 'Agrega tu primer cliente para empezar'}
            </p>
            {!searchTerm && (
              <Button
                variant="primary"
                icon={Plus}
                onClick={() => handleOpenModal()}
              >
                Nuevo Cliente
              </Button>
            )}
          </div>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredClientes.map((cliente) => (
            <Card key={cliente.id} hover>
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-indigo-100 rounded-lg">
                    <Users className="text-indigo-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-900">{cliente.nombre}</h3>
                    {cliente.ruc && (
                      <p className="text-sm text-gray-500">RUC: {cliente.ruc}</p>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="space-y-2 mb-4">
                {cliente.contacto && (
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Users size={14} />
                    <span>{cliente.contacto}</span>
                  </div>
                )}
                
                {cliente.telefono && (
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Phone size={14} />
                    <span>{cliente.telefono}</span>
                  </div>
                )}
                
                {cliente.email && (
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <Mail size={14} />
                    <span className="truncate">{cliente.email}</span>
                  </div>
                )}
                
                {cliente.direccion && (
                  <div className="flex items-center gap-2 text-gray-600 text-sm">
                    <MapPin size={14} />
                    <span className="truncate">{cliente.direccion}</span>
                  </div>
                )}
              </div>
              
              <div className="flex gap-2 pt-3 border-t border-gray-200">
                <Button
                  variant="outline"
                  size="sm"
                  icon={Edit}
                  onClick={() => handleOpenModal(cliente)}
                  className="flex-1"
                >
                  Editar
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  icon={Trash2}
                  onClick={() => handleDelete(cliente)}
                >
                  <span className="sr-only">Eliminar</span>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}
      
      {/* Modal de Crear/Editar */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingCliente ? 'Editar Cliente' : 'Nuevo Cliente'}
        size="lg"
        footer={
          <>
            <Button variant="secondary" onClick={handleCloseModal}>
              Cancelar
            </Button>
            <Button variant="primary" onClick={handleSubmit}>
              {editingCliente ? 'Actualizar' : 'Guardar'}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <Input
            label="Nombre de la Empresa"
            required
            value={formData.nombre}
            onChange={(e) => setFormData({...formData, nombre: e.target.value})}
            placeholder="Empresa ABC SAC"
          />
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="RUC"
              value={formData.ruc}
              onChange={(e) => setFormData({...formData, ruc: e.target.value})}
              placeholder="20123456789"
            />
            
            <Input
              label="Contacto"
              value={formData.contacto}
              onChange={(e) => setFormData({...formData, contacto: e.target.value})}
              placeholder="Nombre del contacto"
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Input
              label="Teléfono"
              value={formData.telefono}
              onChange={(e) => setFormData({...formData, telefono: e.target.value})}
              placeholder="987654321"
            />
            
            <Input
              label="Email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              placeholder="contacto@empresa.com"
            />
          </div>
          
          <Input
            label="Dirección"
            value={formData.direccion}
            onChange={(e) => setFormData({...formData, direccion: e.target.value})}
            placeholder="Av. Principal 123, Lima"
          />
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Notas
            </label>
            <textarea
              value={formData.notas}
              onChange={(e) => setFormData({...formData, notas: e.target.value})}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              rows="3"
              placeholder="Notas adicionales..."
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Clientes;