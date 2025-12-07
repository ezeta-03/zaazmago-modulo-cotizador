import React from 'react';
import { FileText, Calendar, User, TrendingUp, Eye, Edit, Trash2 } from 'lucide-react';
import Button from '../common/Button';
import Badge from '../common/Badge';

const CotizacionCard = ({ cotizacion, onView, onEdit, onDelete }) => {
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
  
  const getEstadoLabel = (estado) => {
    const labels = {
      borrador: 'Borrador',
      enviada: 'Enviada',
      aprobada: 'Aprobada',
      rechazada: 'Rechazada',
      facturada: 'Facturada',
    };
    return labels[estado] || estado;
  };
  
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('es-PE', {
      style: 'currency',
      currency: 'PEN',
    }).format(amount);
  };
  
  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('es-PE', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };
  
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-lg transition-shadow duration-200">
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-indigo-100 rounded-lg">
            <FileText className="text-indigo-600" size={24} />
          </div>
          <div>
            <h3 className="text-lg font-bold text-gray-900">{cotizacion.numero}</h3>
            <Badge variant={getEstadoBadgeVariant(cotizacion.estado)} size="sm">
              {getEstadoLabel(cotizacion.estado)}
            </Badge>
          </div>
        </div>
        
        <div className="text-right">
          <p className="text-2xl font-bold text-indigo-600">
            {formatCurrency(cotizacion.total)}
          </p>
          <p className="text-sm text-gray-500">
            Margen: {cotizacion.margen_utilidad}%
          </p>
        </div>
      </div>
      
      {/* Info */}
      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-gray-600">
          <User size={16} />
          <span className="text-sm font-medium">{cotizacion.cliente_nombre || 'Sin cliente'}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <FileText size={16} />
          <span className="text-sm">{cotizacion.proyecto}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <Calendar size={16} />
          <span className="text-sm">{formatDate(cotizacion.fecha_cotizacion)}</span>
        </div>
        
        <div className="flex items-center gap-2 text-gray-600">
          <TrendingUp size={16} />
          <span className="text-sm">{cotizacion.items?.length || 0} items</span>
        </div>
      </div>
      
      {/* Actions */}
      <div className="flex gap-2 pt-4 border-t border-gray-200">
        <Button
          variant="outline"
          size="sm"
          icon={Eye}
          onClick={() => onView(cotizacion)}
          className="flex-1"
        >
          Ver
        </Button>
        
        {cotizacion.estado === 'borrador' && (
          <Button
            variant="primary"
            size="sm"
            icon={Edit}
            onClick={() => onEdit(cotizacion)}
            className="flex-1"
          >
            Editar
          </Button>
        )}
        
        <Button
          variant="danger"
          size="sm"
          icon={Trash2}
          onClick={() => onDelete(cotizacion)}
        >
          <span className="sr-only">Eliminar</span>
        </Button>
      </div>
    </div>
  );
};

export default CotizacionCard;