import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { proveedoresAPI } from '../api/proveedores';
import toast from 'react-hot-toast';

export const useProveedores = (params = {}) => {
  return useQuery({
    queryKey: ['proveedores', params],
    queryFn: () => proveedoresAPI.getAll(params),
  });
};

export const useProveedor = (id) => {
  return useQuery({
    queryKey: ['proveedor', id],
    queryFn: () => proveedoresAPI.getById(id),
    enabled: !!id,
  });
};

export const useCreateProveedor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: proveedoresAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries(['proveedores']);
      toast.success('Proveedor creado');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al crear proveedor');
    },
  });
};

export const useUpdateProveedor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => proveedoresAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['proveedores']);
      toast.success('Proveedor actualizado');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al actualizar');
    },
  });
};

export const useDeleteProveedor = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: proveedoresAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries(['proveedores']);
      toast.success('Proveedor eliminado');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al eliminar');
    },
  });
};
