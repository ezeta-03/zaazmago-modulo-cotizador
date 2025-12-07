import api from './axios';

export const cotizacionesAPI = {
  // Obtener todas las cotizaciones
  getAll: async (params = {}) => {
    const { data } = await api.get('/cotizaciones', { params });
    return data;
  },

  // Obtener una cotización por ID
  getById: async (id) => {
    const { data } = await api.get(`/cotizaciones/${id}`);
    return data;
  },

  // Crear nueva cotización
  create: async (cotizacionData) => {
    const { data } = await api.post('/cotizaciones', cotizacionData);
    return data;
  },

  // Actualizar cotización
  update: async (id, cotizacionData) => {
    const { data } = await api.put(`/cotizaciones/${id}`, cotizacionData);
    return data;
  },

  // Cambiar estado de cotización
  updateEstado: async (id, estado) => {
    const { data } = await api.patch(`/cotizaciones/${id}/estado`, { estado });
    return data;
  },

  // Eliminar cotización
  delete: async (id) => {
    const { data } = await api.delete(`/cotizaciones/${id}`);
    return data;
  },

  // Obtener estadísticas
  getEstadisticas: async () => {
    const { data } = await api.get('/cotizaciones/estadisticas');
    return data;
  },
};