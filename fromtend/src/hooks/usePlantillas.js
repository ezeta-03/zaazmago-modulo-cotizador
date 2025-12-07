import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { plantillasAPI } from '../api/plantillas';
import toast from 'react-hot-toast';

export const usePlantillas = (params = {}) => {
  return useQuery({
    queryKey: ['plantillas', params],
    queryFn: () => plantillasAPI.getAll(params),
  });
};

export const usePlantilla = (id) => {
  return useQuery({
    queryKey: ['plantilla', id],
    queryFn: () => plantillasAPI.getById(id),
    enabled: !!id,
  });
};

export const useCreatePlantilla = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: plantillasAPI.create,
    onSuccess: () => {
      queryClient.invalidateQueries(['plantillas']);
      toast.success('Plantilla creada');
    },
    onError: (error) => {
      toast.error(error.response?.data?.error || 'Error al crear plantilla');
    },
  });
};