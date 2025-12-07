import React, { useState } from 'react';
import { ArrowLeft, Edit, Send, Check, X, FileText } from 'lucide-react';
import Button from '../components/common/Button';
import Card from '../components/common/Card';
import Badge from '../components/common/Badge';

const CotizacionDetalle = ({ cotizacion, onNavigate }) => {
  const [estado, setEstado] = useState(cotizacion?.estado || 'borrador');
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
    }).format(amount);
  };
  
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('es-PE', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };
  
  const getEstadoBadgeVariant = (estado) => {
    const variants = {
      borrador: 'default',
      enviada: 'info',
      aprobada: 'success',
      rechazada: 'danger',
      facturada: 'primary',
    };
    return variants[estado] || 'default';
  };
  
  const cambiarEstado = (nuevoEstado) => {
    setEstado(nuevoEstado);
    console.log('Cambiar estado a:', nuevoEstado);
  };
  
  if (!cotizacion) {
    return <div>Cotización no encontrada</div>;
  }
  
  return (
    <div>
      {/* Header */}
      <div className="mb-6">
        <Button
          variant="ghost"
          size="sm"
          icon={ArrowLeft}
          onClick={() => onNavigate('cotizaciones')}
          className="mb-4"
        >
          Volver a Cotizaciones
        </Button>
        
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {cotizacion.numero}
            </h1>
            <Badge variant={getEstadoBadgeVariant(estado)} size="lg">
              {estado.toUpperCase()}
            </Badge>
          </div>
          
          <div className="flex gap-2">
            {estado === 'borrador' && (
              <>
                <Button
                  variant="outline"
                  icon={Edit}
                  onClick={() => onNavigate('cotizacion-nueva', cotizacion)}
                >
                  Editar
                </Button>
                <Button
                  variant="primary"
                  icon={Send}
                  onClick={() => cambiarEstado('enviada')}
                >
                  Enviar
                </Button>
              </>
            )}
            
            {estado === 'enviada' && (
              <>
                <Button
                  variant="success"
                  icon={Check}
                  onClick={() => cambiarEstado('aprobada')}
                >
                  Aprobar
                </Button>
                <Button
                  variant="danger"
                  icon={X}
                  onClick={() => cambiarEstado('rechazada')}
                >
                  Rechazar
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
      
      {/* Información General */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        <Card title="Información del Cliente">
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Cliente</p>
              <p className="font-semibold text-gray-900">
                {cotizacion.cliente_nombre || 'Sin cliente asignado'}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Proyecto</p>
              <p className="font-semibold text-gray-900">{cotizacion.proyecto}</p>
            </div>
          </div>
        </Card>
        
        <Card title="Fechas">
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Fecha de Cotización</p>
              <p className="font-semibold text-gray-900">
                {formatDate(cotizacion.fecha_cotizacion)}
              </p>
            </div>
            {cotizacion.fecha_vencimiento && (
              <div>
                <p className="text-sm text-gray-600">Fecha de Vencimiento</p>
                <p className="font-semibold text-gray-900">
                  {formatDate(cotizacion.fecha_vencimiento)}
                </p>
              </div>
            )}
          </div>
        </Card>
        
        <Card title="Totales">
          <div className="space-y-3">
            <div>
              <p className="text-sm text-gray-600">Subtotal</p>
              <p className="font-semibold text-gray-900">
                {formatCurrency(cotizacion.total / (1 + cotizacion.margen_utilidad / 100))}
              </p>
            </div>
            <div>
              <p className="text-sm text-gray-600">Margen ({cotizacion.margen_utilidad}%)</p>
              <p className="font-semibold text-green-600">
                {formatCurrency(cotizacion.total - (cotizacion.total / (1 + cotizacion.margen_utilidad / 100)))}
              </p>
            </div>
            <div className="pt-2 border-t border-gray-200">
              <p className="text-sm text-gray-600">Total</p>
              <p className="text-2xl font-bold text-indigo-600">
                {formatCurrency(cotizacion.total)}
              </p>
            </div>
          </div>
        </Card>
      </div>
      
      {/* Items */}
      <Card title="Items de la Cotización">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-200">
                <th className="text-left py-3 px-4 font-semibold text-gray-700">Item</th>
                <th className="text-center py-3 px-4 font-semibold text-gray-700">Cantidad</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Precio</th>
                <th className="text-right py-3 px-4 font-semibold text-gray-700">Subtotal</th>
              </tr>
            </thead>
            <tbody>
              {cotizacion.items?.map((item, index) => (
                <tr key={index} className="border-b border-gray-100">
                  <td className="py-3 px-4">
                    <p className="font-medium text-gray-900">
                      {item.producto_nombre || `Item ${index + 1}`}
                    </p>
                    {item.descripcion && (
                      <p className="text-sm text-gray-600">{item.descripcion}</p>
                    )}
                  </td>
                  <td className="py-3 px-4 text-center text-gray-700">
                    {item.cantidad || 1} {item.unidad || 'unidad'}
                  </td>
                  <td className="py-3 px-4 text-right text-gray-700">
                    {formatCurrency(item.precio_venta || item.precio_costo || 0)}
                  </td>
                  <td className="py-3 px-4 text-right font-semibold text-gray-900">
                    {formatCurrency((item.cantidad || 1) * (item.precio_venta || item.precio_costo || 0))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
      
      {/* Notas */}
      {cotizacion.notas && (
        <Card title="Notas" className="mt-6">
          <p className="text-gray-700 whitespace-pre-wrap">{cotizacion.notas}</p>
        </Card>
      )}
    </div>
  );
};

export default CotizacionDetalle;