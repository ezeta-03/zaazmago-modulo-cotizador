import React, { useState } from 'react';
import { Save, X } from 'lucide-react';
import Input from '../common/Input';
import Button from '../common/Button';
import Card from '../common/Card';
import ItemsList from './ItemsList';

const CotizacionForm = ({ initialData, clientes, onSubmit, onCancel, loading }) => {
  const [formData, setFormData] = useState({
    cliente_id: initialData?.cliente_id || '',
    proyecto: initialData?.proyecto || '',
    descripcion: initialData?.descripcion || '',
    margen_utilidad: initialData?.margen_utilidad || 30,
    fecha_cotizacion: initialData?.fecha_cotizacion || new Date().toISOString().split('T')[0],
    fecha_vencimiento: initialData?.fecha_vencimiento || '',
    notas: initialData?.notas || '',
    items: initialData?.items || [],
  });
  
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };
  
  const handleAddItem = () => {
    const newItem = {
      id: Date.now(),
      producto_nombre: '',
      descripcion: '',
      cantidad: 1,
      unidad: 'unidad',
      precio_costo: 0,
    };
    setFormData(prev => ({
      ...prev,
      items: [...prev.items, newItem],
    }));
  };
  
  const handleUpdateItem = (index, field, value) => {
    const updatedItems = [...formData.items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    setFormData(prev => ({ ...prev, items: updatedItems }));
  };
  
  const handleRemoveItem = (index) => {
    setFormData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index),
    }));
  };
  
  const calcularTotales = () => {
    const subtotal = formData.items.reduce(
      (sum, item) => sum + (item.cantidad * item.precio_costo), 
      0
    );
    const utilidad = subtotal * (formData.margen_utilidad / 100);
    const total = subtotal + utilidad;
    
    return { subtotal, utilidad, total };
  };
  
  const handleSubmit = () => {
    if (!formData.proyecto || formData.items.length === 0) {
      alert('Por favor completa el nombre del proyecto y agrega al menos un item');
      return;
    }
    
    onSubmit(formData);
  };
  
  const { subtotal, utilidad, total } = calcularTotales();
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
    }).format(amount);
  };
  
  return (
    <div className="space-y-6">
      {/* Información General */}
      <Card title="Información General">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Cliente
            </label>
            <select
              value={formData.cliente_id}
              onChange={(e) => handleChange('cliente_id', e.target.value)}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            >
              <option value="">Seleccionar cliente (opcional)</option>
              {clientes?.map((cliente) => (
                <option key={cliente.id} value={cliente.id}>
                  {cliente.nombre}
                </option>
              ))}
            </select>
          </div>
          
          <Input
            label="Proyecto"
            required
            value={formData.proyecto}
            onChange={(e) => handleChange('proyecto', e.target.value)}
            placeholder="Nombre del proyecto"
          />
          
          <Input
            label="Fecha de Cotización"
            type="date"
            required
            value={formData.fecha_cotizacion}
            onChange={(e) => handleChange('fecha_cotizacion', e.target.value)}
          />
          
          <Input
            label="Fecha de Vencimiento"
            type="date"
            value={formData.fecha_vencimiento}
            onChange={(e) => handleChange('fecha_vencimiento', e.target.value)}
          />
          
          <Input
            label="Margen de Utilidad (%)"
            type="number"
            min="0"
            max="100"
            step="0.1"
            value={formData.margen_utilidad}
            onChange={(e) => handleChange('margen_utilidad', parseFloat(e.target.value) || 0)}
          />
        </div>
        
        <div className="mt-4">
          <label className="block text-sm font-semibold text-gray-700 mb-2">
            Descripción
          </label>
          <textarea
            value={formData.descripcion}
            onChange={(e) => handleChange('descripcion', e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
            rows="3"
            placeholder="Descripción del proyecto..."
          />
        </div>
      </Card>
      
      {/* Items */}
      <Card>
        <ItemsList
          items={formData.items}
          margenUtilidad={formData.margen_utilidad}
          onUpdateItem={handleUpdateItem}
          onRemoveItem={handleRemoveItem}
          onAddItem={handleAddItem}
        />
      </Card>
      
      {/* Resumen */}
      <Card title="Resumen Financiero">
        <div className="space-y-3">
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600 font-medium">Subtotal (Costos):</span>
            <span className="font-semibold text-gray-900">{formatCurrency(subtotal)}</span>
          </div>
          
          <div className="flex justify-between py-2 border-b border-gray-200">
            <span className="text-gray-600 font-medium">
              Utilidad ({formData.margen_utilidad}%):
            </span>
            <span className="font-semibold text-green-600">{formatCurrency(utilidad)}</span>
          </div>
          
          <div className="flex justify-between py-3 bg-indigo-50 px-4 rounded-lg">
            <span className="text-lg font-bold text-gray-900">TOTAL AL CLIENTE:</span>
            <span className="text-2xl font-bold text-indigo-600">{formatCurrency(total)}</span>
          </div>
        </div>
      </Card>
      
      {/* Notas */}
      <Card title="Notas Adicionales">
        <textarea
          value={formData.notas}
          onChange={(e) => handleChange('notas', e.target.value)}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
          rows="3"
          placeholder="Notas adicionales para esta cotización..."
        />
      </Card>
      
      {/* Acciones */}
      <div className="flex justify-end gap-3 pt-4">
        <Button
          variant="secondary"
          icon={X}
          onClick={onCancel}
          disabled={loading}
        >
          Cancelar
        </Button>
        
        <Button
          variant="primary"
          icon={Save}
          onClick={handleSubmit}
          loading={loading}
          disabled={loading}
        >
          Guardar Cotización
        </Button>
      </div>
    </div>
  );
};

export default CotizacionForm;