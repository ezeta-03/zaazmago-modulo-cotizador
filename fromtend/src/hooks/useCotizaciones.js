import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { cotizacionesAPI } from '../api/cotizaciones';
import toast from 'react-hot-toast';

export const useCotizaciones = (params = {}) => {
  return useQuery({
    queryKey: ['cotizaciones', params],
    queryFn: () => cotizacionesAPI.getAll(params),
  });
};

export const useCotizacion = (id) => {
  return useQuery({
    queryKey: ['cotizacion', id],
    queryFn: () => cotizacionesAPI.getById(id),
    enabled: !!id,
  });
};

export const useCreateCotizacion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cotizacionesAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries(['cotizaciones']);
      toast.success('Cotización creada exitosamente');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al crear cotización');
    },
  });
};

export const useUpdateCotizacion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, data }) => cotizacionesAPI.update(id, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries(['cotizaciones']);
      queryClient.invalidateQueries(['cotizacion', variables.id]);
      toast.success('Cotización actualizada');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al actualizar');
    },
  });
};

export const useUpdateEstadoCotizacion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, estado }) => cotizacionesAPI.updateEstado(id, estado),
    onSuccess: () => {
      queryClient.invalidateQueries(['cotizaciones']);
      toast.success('Estado actualizado');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al cambiar estado');
    },
  });
};

export const useDeleteCotizacion = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: cotizacionesAPI.delete,
    onSuccess: () => {
      queryClient.invalidateQueries(['cotizaciones']);
      toast.success('Cotización eliminada');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al eliminar');
    },
  });
};

export const useEstadisticas = () => {
  return useQuery({
    queryKey: ['estadisticas'],
    queryFn: cotizacionesAPI.getEstadisticas,
  });
};