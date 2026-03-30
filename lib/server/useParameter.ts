import { useToast } from '@/hooks/use-toast';
import { useMutation, useQuery, useQueryClient } from 'react-query';
import {
  deleteParameterFn,
  getParameterFn,
  storeParameterFn,
  updateParameterFn
} from '../apis/parameter.api';
import { AxiosError } from 'axios';
import { IErrorResponse } from '../types/user.type';
import { useFormError } from '../hooks/formErrorContext';

export const useCreateParameter = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(storeParameterFn, {
    onSuccess: () => {
      void queryClient.invalidateQueries('parameter');
    },
    onError: (error: AxiosError) => {
      const errorResponse = error.response?.data as IErrorResponse;
      console.log('errorResponse', errorResponse);
      if (errorResponse !== undefined) {

        const errorFields = errorResponse.message || [];
        if (errorResponse.statusCode === 400) {
          // Iterasi error message dan set error di form
          if (Array.isArray(errorFields)) {
            errorFields.forEach((err: { path: string[]; message: string }) => {
              const path = err.path[0]; // Ambil path error pertama (misalnya 'nama', 'akuntansi_id')
              console.log('path', path);
              setError(path, err.message); // Update error di context
            });
          }
        }
      }
    }
  });
};

export const useUpdateParameter = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(updateParameterFn, {
    onSuccess: () => {
      void queryClient.invalidateQueries('parameter');
    },
    onError: (error: AxiosError) => {
      const errorResponse = error.response?.data as IErrorResponse;
      console.log('errorResponse', errorResponse);
      if (errorResponse !== undefined) {

        const errorFields = errorResponse.message || [];
        if (errorResponse.statusCode === 400) {
          if (Array.isArray(errorFields)) {
            errorFields.forEach((err: { path: string[]; message: string }) => {
              const path = err.path[0];
              console.log('path', path);
              setError(path, err.message);
            });
          }
        }
      }
    }
  });
};

export const useDeleteParameter = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(deleteParameterFn, {
    onSuccess: () => {
      void queryClient.invalidateQueries('parameter');
      toast({
        title: 'Proses Berhasil.',
        description: 'Data Berhasil Dihapus.'
      });
    },
    onError: (error: AxiosError) => {
      const errorResponse = error.response?.data as IErrorResponse;
      if (errorResponse !== undefined) {
        toast({
          variant: 'destructive',
          title: errorResponse.message ?? 'Gagal',
          description: 'Terjadi masalah dengan permintaan Anda.'
        });
      }
    }
  });
};

export const useGetAllParameter = (
  filters: {
    filters?: {
      grp?: string; // Filter berdasarkan class
      subgrp?: string; // Filter berdasarkan method
      text?: string; // Filter berdasarkan nama
    };
    page?: number;
    search?: string; // Kata kunci pencarian
    sortBy?: string;
    sortDirection?: string;
    limit?: number;
  } = {} // Default to an empty object if no filters are provided
) => {
  return useQuery(
    ['parameter', filters],
    async () => await getParameterFn(filters)
  );
};
