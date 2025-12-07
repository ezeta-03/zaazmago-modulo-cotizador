import api from './axios';

export const proveedoresAPI = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/proveedores', { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/proveedores/${id}`);
    return data;
  },

  create: async (proveedorData) => {
    const { data } = await api.post('/proveedores', proveedorData);
    return data;
  },

  update: async (id, proveedorData) => {
    const { data } = await api.put(`/proveedores/${id}`, proveedorData);
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/proveedores/${id}`);
    return data;
  },
};