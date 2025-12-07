import React from 'react';
import { Trash2, Plus } from 'lucide-react';
import Button from '../common/Button';
import Input from '../common/Input';

const ItemsList = ({ items, onUpdateItem, onRemoveItem, onAddItem, margenUtilidad }) => {
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
    }).format(amount);
  };
  
  const calcularPrecioVenta = (precioCosto) => {
    return precioCosto * (1 + margenUtilidad / 100);
  };
  
  const calcularSubtotal = (item) => {
    return item.cantidad * item.precio_costo;
  };
  
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold text-gray-900">Items de la Cotización</h3>
        <Button
          variant="outline"
          size="sm"
          icon={Plus}
          onClick={onAddItem}
        >
          Agregar Item
        </Button>
      </div>
      
      {items.length === 0 ? (
        <div className="text-center py-12 bg-gray-50 rounded-lg border-2 border-dashed border-gray-300">
          <FileText size={48} className="mx-auto text-gray-400 mb-3" />
          <p className="text-gray-600 font-medium mb-2">No hay items agregados</p>
          <p className="text-gray-500 text-sm mb-4">Agrega productos o servicios a esta cotización</p>
          <Button variant="primary" size="sm" icon={Plus} onClick={onAddItem}>
            Agregar Primer Item
          </Button>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((item, index) => (
            <div 
              key={item.id || index} 
              className="bg-white border border-gray-200 rounded-lg p-4 hover:border-indigo-300 transition-colors"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <Input
                    placeholder="Nombre del producto/servicio"
                    value={item.producto_nombre}
                    onChange={(e) => onUpdateItem(index, 'producto_nombre', e.target.value)}
                    className="font-semibold"
                  />
                  <Input
                    placeholder="Descripción (opcional)"
                    value={item.descripcion || ''}
                    onChange={(e) => onUpdateItem(index, 'descripcion', e.target.value)}
                    className="mt-2 text-sm"
                  />
                </div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => onRemoveItem(index)}
                  className="ml-2"
                >
                  <Trash2 size={18} className="text-red-500" />
                </Button>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-4 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Cantidad
                  </label>
                  <Input
                    type="number"
                    min="1"
                    step="0.01"
                    value={item.cantidad}
                    onChange={(e) => onUpdateItem(index, 'cantidad', parseFloat(e.target.value) || 1)}
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Unidad
                  </label>
                  <Input
                    placeholder="ej: unidad, m², hora"
                    value={item.unidad}
                    onChange={(e) => onUpdateItem(index, 'unidad', e.target.value)}
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Costo Unit.
                  </label>
                  <Input
                    type="number"
                    min="0"
                    step="0.01"
                    value={item.precio_costo}
                    onChange={(e) => onUpdateItem(index, 'precio_costo', parseFloat(e.target.value) || 0)}
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">
                    Subtotal
                  </label>
                  <div className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg">
                    <p className="font-bold text-indigo-600">
                      {formatCurrency(calcularSubtotal(item))}
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="mt-2 pt-2 border-t border-gray-100">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-gray-600">Precio de venta (con {margenUtilidad}% margen):</span>
                  <span className="font-semibold text-gray-900">
                    {formatCurrency(calcularPrecioVenta(item.precio_costo))} / {item.unidad}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ItemsList;