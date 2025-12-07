import React from 'react';
import { Package } from 'lucide-react';

export const PlaceholderPage = ({ title }) => (
  <div>
    <h1 className="text-3xl font-bold text-gray-900 mb-6">{title}</h1>
    <div className="bg-white rounded-xl shadow-sm p-12 border border-gray-200 text-center">
      <Package size={64} className="mx-auto text-gray-300 mb-4" />
      <p className="text-gray-600 text-lg mb-2">Sección en desarrollo</p>
      <p className="text-gray-500 text-sm">Esta funcionalidad estará disponible próximamente...</p>
    </div>
  </div>
);
