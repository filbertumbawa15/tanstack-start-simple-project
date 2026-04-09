import { createCabangFn, deleteCabangFn, updateCabangFn } from '@/routes/api/cabang.api';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { AxiosError } from 'axios';
import { IErrorResponse } from '../types/cabang.types';

export const useCreateCabang = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCabangFn,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['cabang'] });
    },
    onError: (error: AxiosError) => {
      const errorResponse = error.response?.data as IErrorResponse;

      if (errorResponse !== undefined) {
        // Menangani error berdasarkan path

        const errorFields = Array.isArray(errorResponse.message)
          ? errorResponse.message
          : [];
        // if (errorResponse.statusCode === 400) {
        //   errorFields?.forEach((err: { path: string[]; message: string }) => {
        //     const path = err.path[0];
        //     setError(path, err.message);
        //   });
        // } else {
          alert({
            variant: 'destructive',
            title: errorResponse.message ?? 'Gagal',
            description: 'Terjadi masalah dengan permintaan Anda'
          });
        // }
      }
    }
  });
};


export const useUpdateCabang = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCabangFn,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['cabang'] });
    },
    onError: (error: AxiosError) => {
      const errorResponse = error.response?.data as IErrorResponse;

      if (errorResponse !== undefined) {
        const errorFields = Array.isArray(errorResponse.message)
          ? errorResponse.message
          : [];

        // if (errorResponse.statusCode === 400) {
        //   errorFields?.forEach((err: { path: string[]; message: string }) => {
        //     const path = err.path[0];
        //     setError(path, err.message);
        //   });
        // } else {
          alert({
            variant: 'destructive',
            title: errorResponse.message ?? 'Gagal',
            description: 'Terjadi masalah dengan permintaan Anda'
          });
        // }
      }
    }
  });
};

export const useDeleteCabang = () => {
  const queryClient = useQueryClient();
//   const { toast } = useToast();

  return useMutation({
    mutationFn: deleteCabangFn,
    onSuccess: () => {
      void queryClient.invalidateQueries({ queryKey: ['cabang'] });
    },
    onError: (error: AxiosError) => {
      const errorResponse = error.response?.data as IErrorResponse;
    //   if (errorResponse !== undefined) {
    //     toast({
    //       variant: 'destructive',
    //       title: errorResponse.message ?? 'Gagal',
    //       description: 'Terjadi masalah dengan permintaan Anda'
    //     });
    //   }
    }
  });
};
