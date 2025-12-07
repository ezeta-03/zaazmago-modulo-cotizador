import React from 'react';
import { ArrowLeft } from 'lucide-react';
import Button from '../components/common/Button';
import CotizacionForm from '../components/cotizaciones/CotizacionForm';

const CotizacionNueva = ({ onNavigate, editData }) => {
  // Mock clientes - reemplazar con useClientes()
  const clientes = [
    { id: 1, nombre: 'Empresa ABC' },
    { id: 2, nombre: 'Corporación XYZ' },
    { id: 3, nombre: 'Negocio 123' },
  ];
  
  const handleSubmit = (formData) => {
    console.log('Crear/Actualizar cotización:', formData);
    // Aquí conectar con useCreateCotizacion() o useUpdateCotizacion()
    alert('Cotización guardada exitosamente!');
    onNavigate('cotizaciones');
  };
  
  const handleCancel = () => {
    onNavigate('cotizaciones');
  };
  
  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          icon={ArrowLeft}
          onClick={handleCancel}
          className="mb-4"
        >
          Volver a Cotizaciones
        </Button>
        
        <h1 className="text-3xl font-bold text-gray-900">
          {editData ? 'Editar Cotización' : 'Nueva Cotización'}
        </h1>
        <p className="text-gray-600 mt-1">
          {editData ? 'Actualiza los datos de la cotización' : 'Crea una nueva cotización en minutos'}
        </p>
      </div>
      
      {/* Formulario */}
      <CotizacionForm
        initialData={editData}
        clientes={clientes}
        onSubmit={handleSubmit}
        onCancel={handleCancel}
        loading={false}
      />
    </div>
  );
};

export default CotizacionNueva;