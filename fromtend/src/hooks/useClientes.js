import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { clientesAPI } from '../api/clientes';
import toast from 'react-hot-toast';

export const useClientes = (params = {}) => {
  return useQuery({
    queryKey: ['clientes', params],
    queryFn: () => clientesAPI.getAll(params),
  });
};

export const useCliente = (id) => {
  return useQuery({
    queryKey: ['cliente', id],
    queryFn: () => clientesAPI.getById(id),
    enabled: !!id,
  });
};

export const useCreateCliente = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: clientesAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries(['clientes']);
      toast.success('Cliente creado');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al crear cliente');
    },
  });
};

export const useUpdateCliente = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => clientesAPI.update(id, data),
    onSuccess: () => {
      queryClient.invalidateQueries(['clientes']);
      toast.success('Cliente actualizado');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al actualizar');
    },
  });
};