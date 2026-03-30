// lib/server/useAsalProspek.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import {
  getAllAsalProspekFn,
  createAsalProspekFn,
  updateAsalProspekFn,
  deleteAsalProspekFn,
} from '../apis/asalProspek.api'; // Ensure correct path
import { AsalProspekInput } from '../validations/asalProspek.validation';
import { useToast } from '@/hooks/use-toast';
import { AxiosError } from 'axios';
import { IErrorResponse } from '../types/user.type';
import { useFormError } from '../hooks/formErrorContext';

export const useGetAllAsalProspek = (filters: any) =>
  useQuery(['asalProspek', filters], () => getAllAsalProspekFn(filters), {
    keepPreviousData: true,
  });

export const useCreateAsalProspek = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  return useMutation(
    (newAsalProspek: AsalProspekInput) => createAsalProspekFn(newAsalProspek),
    {
      onSuccess: () => {
        void queryClient.invalidateQueries('asalProspek');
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

export const useUpdateAsalProspek = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  return useMutation(
    (updatedAsalProspek: { id: number; fields: AsalProspekInput }) =>
      updateAsalProspekFn(updatedAsalProspek),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('asalProspek');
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

export const useDeleteAsalProspek = () => {
  const queryClient = useQueryClient();
  return useMutation((id: number) => deleteAsalProspekFn(id), {
    onSuccess: () => {
      queryClient.invalidateQueries('asalProspek');
    },
  });
};