import api from './axios';

export const productosAPI = {
  getAll: async (params = {}) => {
    const { data } = await api.get('/productos', { params });
    return data;
  },

  getById: async (id) => {
    const { data } = await api.get(`/productos/${id}`);
    return data;
  },

  getByProveedor: async (proveedorId) => {
    const { data } = await api.get(`/productos/proveedor/${proveedorId}`);
    return data;
  },

  create: async (productoData) => {
    const { data } = await api.post('/productos', productoData);
    return data;
  },

  update: async (id, productoData) => {
    const { data } = await api.put(`/productos/${id}`, productoData);
    return data;
  },

  delete: async (id) => {
    const { data } = await api.delete(`/productos/${id}`);
    return data;
  },
};