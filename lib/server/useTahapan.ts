// lib/server/useTahapan.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import {
  getAllTahapanFn,
  createTahapanFn,
  updateTahapanFn,
  deleteTahapanFn,
  getTahapanDetailFn,
} from '../apis/tahapan.api';
import { TahapanInput } from '../validations/tahapan.validation';
import { TahapanDetailInput } from '../validations/tahapandetail.validation';
import { useFormError } from '../hooks/formErrorContext';
import { useToast } from '@/hooks/use-toast';
import { AxiosError } from 'axios';
import { IErrorResponse } from '../types/user.type';

export const useGetAllTahapan = (filters: any) =>
  useQuery(['tahapan', filters], () => getAllTahapanFn(filters), {
    keepPreviousData: true,
  });

export const useCreateTahapan = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (newTahapan: TahapanInput) => createTahapanFn(newTahapan),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('tahapan');
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;
        console.log('errorResponse', errorResponse);
        if (errorResponse !== undefined) {
          // Menangani error berdasarkan path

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
    }
  );
};

export const useUpdateTahapan = () => {
  const queryClient = useQueryClient();
  return useMutation(
    (updatedTahapan: { id: number; fields: TahapanInput }) =>
      updateTahapanFn(updatedTahapan),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('tahapan');
      },
    }
  );
};

export const useDeleteTahapan = () => {
  const queryClient = useQueryClient();
  return useMutation((id: number) => deleteTahapanFn(id), {
    onSuccess: () => {
      queryClient.invalidateQueries('tahapan');
    },
  });
};

export const useGetTahapanDetail = (id?: number) => {
  return useQuery(['tahapan', id], () => getTahapanDetailFn(id!), {
    enabled: !!id
  });
}