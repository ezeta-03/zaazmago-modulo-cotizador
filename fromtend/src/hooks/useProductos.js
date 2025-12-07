import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { productosAPI } from '../api/productos';
import toast from 'react-hot-toast';

export const useProductos = (params = {}) => {
  return useQuery({
    queryKey: ['productos', params],
    queryFn: () => productosAPI.getAll(params),
  });
};

export const useProducto = (id) => {
  return useQuery({
    queryKey: ['producto', id],
    queryFn: () => productosAPI.getById(id),
    enabled: !!id,
  });
};

export const useProductosByProveedor = (proveedorId) => {
  return useQuery({
    queryKey: ['productos', 'proveedor', proveedorId],
    queryFn: () => productosAPI.getByProveedor(proveedorId),
    enabled: !!proveedorId,
  });
};

export const useCreateProducto = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: productosAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries(['productos']);
      toast.success('Producto creado');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al crear producto');
    },
  });
};