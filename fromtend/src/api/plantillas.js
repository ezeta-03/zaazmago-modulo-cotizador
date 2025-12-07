import api from './axios';

export const plantillasAPI = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/plantillas', { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/plantillas/${id}`);
    return data;
  },

  create: async (plantillaData) => {
    const { data } = await api.post('/plantillas', plantillaData);
    return data;
  },

  update: async (id, plantillaData) => {
    const { data } = await api.put(`/plantillas/${id}`, plantillaData);
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/plantillas/${id}`);
    return data;
  },
};