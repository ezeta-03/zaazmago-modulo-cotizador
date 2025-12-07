import React, { useState } from 'react';
import { Plus, Search, Filter } from 'lucide-react';
import Button from '../components/common/Button';
import Input from '../components/common/Input';
import CotizacionCard from '../components/cotizaciones/CotizacionCard';
import Loading from '../components/common/Loading';

const Cotizaciones = ({ onNavigate }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [estadoFiltro, setEstadoFiltro] = useState('todas');
  
  // Mock data - reemplazar con useCotizaciones()
  const cotizaciones = [
    {
      id: 1,
      numero: 'COT-0001',
      cliente_nombre: 'Empresa ABC',
      proyecto: 'Campaña Digital 2024',
      estado: 'aprobada',
      margen_utilidad: 30,
      total: 5500,
      fecha_cotizacion: '2024-12-01',
      items: [{}, {}, {}],
    },
    {
      id: 2,
      numero: 'COT-0002',
      cliente_nombre: 'Corporación XYZ',
      proyecto: 'Branding Corporativo',
      estado: 'enviada',
      margen_utilidad: 35,
      total: 12800,
      fecha_cotizacion: '2024-12-03',
      items: [{}, {}, {}, {}],
    },
    {
      id: 3,
      numero: 'COT-0003',
      cliente_nombre: null,
      proyecto: 'Evento Lanzamiento Producto',
      estado: 'borrador',
      margen_utilidad: 28,
      total: 8950,
      fecha_cotizacion: '2024-12-05',
      items: [{}, {}],
    },
  ];
  
  const loading = false;
  
  const handleView = (cotizacion) => {
    console.log('Ver cotización:', cotizacion);
    onNavigate('cotizacion-detalle', cotizacion);
  };
  
  const handleEdit = (cotizacion) => {
    console.log('Editar cotización:', cotizacion);
    onNavigate('cotizacion-nueva', cotizacion);
  };
  
  const handleDelete = (cotizacion) => {
    if (confirm(`¿Eliminar la cotización ${cotizacion.numero}?`)) {
      console.log('Eliminar:', cotizacion);
    }
  };
  
  const filteredCotizaciones = cotizaciones.filter(cot => {
    const matchSearch = cot.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       cot.proyecto.toLowerCase().includes(searchTerm.toLowerCase()) ||
                       (cot.cliente_nombre && cot.cliente_nombre.toLowerCase().includes(searchTerm.toLowerCase()));
    
    const matchEstado = estadoFiltro === 'todas' || cot.estado === estadoFiltro;
    
    return matchSearch && matchEstado;
  });
  
  return (
    <div>
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Cotizaciones</h1>
          <p className="text-gray-600 mt-1">Gestiona todas tus cotizaciones</p>
        </div>
        
        <Button
          variant="primary"
          icon={Plus}
          onClick={() => onNavigate('cotizacion-nueva')}
        >
          Nueva Cotización
        </Button>
      </div>
      
      {/* Filtros */}
      <div className="bg-white rounded-xl border border-gray-200 p-4 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <Input
              placeholder="Buscar por número, proyecto o cliente..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              icon={Search}
            />
          </div>
          
          <div>
            <select
              value={estadoFiltro}
              onChange={(e) => setEstadoFiltro(e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              <option value="todas">Todos los estados</option>
              <option value="borrador">Borrador</option>
              <option value="enviada">Enviada</option>
              <option value="aprobada">Aprobada</option>
              <option value="rechazada">Rechazada</option>
              <option value="facturada">Facturada</option>
            </select>
          </div>
        </div>
      </div>
      
      {/* Lista de Cotizaciones */}
      {loading ? (
        <Loading />
      ) : filteredCotizaciones.length === 0 ? (
        <div className="bg-white rounded-xl border border-gray-200 p-12 text-center">
          <Filter size={64} className="mx-auto text-gray-300 mb-4" />
          <h3 className="text-xl font-semibold text-gray-900 mb-2">
            No se encontraron cotizaciones
          </h3>
          <p className="text-gray-600 mb-6">
            {searchTerm || estadoFiltro !== 'todas' 
              ? 'Intenta cambiar los filtros de búsqueda'
              : 'Crea tu primera cotización para empezar'}
          </p>
          {!searchTerm && estadoFiltro === 'todas' && (
            <Button
              variant="primary"
              icon={Plus}
              onClick={() => onNavigate('cotizacion-nueva')}
            >
              Nueva Cotización
            </Button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCotizaciones.map((cotizacion) => (
            <CotizacionCard
              key={cotizacion.id}
              cotizacion={cotizacion}
              onView={handleView}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default Cotizaciones;