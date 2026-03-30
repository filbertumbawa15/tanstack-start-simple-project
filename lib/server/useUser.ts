import { useMutation, useQuery, useQueryClient } from 'react-query';
import { AxiosError } from 'axios';
import { IErrorResponse } from '../types/user.type';
import { useToast } from '@/hooks/use-toast';
import {
  deleteUserFn,
  getAllUserFn,
  getUserAclFn,
  getUserRoleFn,
  storeUserFn,
  updateUserAclFn,
  updateUserFn,
  updateUserRoleFn
} from '../apis/user.api';
import { useFormError } from '../hooks/formErrorContext';
import { UserInput } from '../validations/user.validation';

export const useGetAllUser = (
  filters: any,
  signal?: AbortSignal
) => {
  let data: any;
  return useQuery(['users', filters], async () => {
    (data = await getAllUserFn(filters, signal)),
    {
      enabled: !signal?.aborted
    };
    return data;
  });
};

export const useCreateUser = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();

  return useMutation(
    (newHitungmodal: UserInput) => storeUserFn(newHitungmodal),
    {
      onSuccess: () => {
        void queryClient.invalidateQueries('users');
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
    });
};
export const useUpdateUser = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();

  return useMutation(updateUserFn, {
    onSuccess: () => {
      void queryClient.invalidateQueries('users');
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
            errorFields.forEach(
              (err: { path: string[]; message: string }) => {
                const path = err.path[0]; // Ambil path error pertama (misalnya 'nama', 'akuntansi_id')
                console.log('path', path);
                setError(path, err.message); // Update error di context
              }
            );
          }
        }
      }
    }
  });
};
export const useDeleteUser = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();

  return useMutation(deleteUserFn, {
    onSuccess: () => {
      void queryClient.invalidateQueries('users');
    },
    onError: (error: AxiosError) => {
      const errorResponse = error.response?.data as IErrorResponse;
      if (errorResponse !== undefined) {
        // Menangani error berdasarkan path

        const errorFields = errorResponse.errors || [];
        if (errorResponse.statusCode === 400) {
          // Iterasi error message dan set error di form
          if (Array.isArray(errorFields)) {
            errorFields?.forEach(
              (err: { path: string[]; message: string }) => {
                const path = err.path[0];
                setError(path, err.message);
              }
            );
          }
        }
      }
    }
  });
};
export const useUpdateUserRole = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(updateUserRoleFn, {
    onSuccess: () => {
      void queryClient.invalidateQueries('users');
      toast({
        title: 'Proses Berhasil.',
        description: 'Data Berhasil Diubah.'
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
export const useUpdateUserAcl = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(updateUserAclFn, {
    onSuccess: () => {
      void queryClient.invalidateQueries('users');
      toast({
        title: 'Proses Berhasil.',
        description: 'Data Berhasil Diubah.'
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
export const useGetUserRole = (id?: number) => {
  return useQuery(['user-role', id], async () => await getUserRoleFn(id!), {
    enabled: !!id
  });
};
export const useGetUserAcl = (id?: number) => {
  return useQuery(['user-acl', id], async () => await getUserAclFn(id!), {
    enabled: !!id
  });
};
