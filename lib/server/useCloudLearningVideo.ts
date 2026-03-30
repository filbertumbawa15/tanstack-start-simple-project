import { useMutation, useQuery, useQueryClient } from 'react-query';
import { useDispatch } from 'react-redux';
import { useToast } from '@/hooks/use-toast';
import { AxiosError } from 'axios';
import { IErrorResponse } from '../types/user.type';
import { useFormError } from '../hooks/formErrorContext';
import { createCloudLearningFn, createCloudLearningSoalFn, deleteCloudLearningFn, deleteCloudLearningSoalFn, getAllCloudLearningFn, getAllCloudLearningPartisipanFn, getAllCloudLearningSoalFn, updateCloudLearningFn, updateCloudLearningSoalFn } from '../apis/cloudlearningvideo.api';
import { CloudLearningInput } from '../validations/cloudlearningvideo.validation';
import { id_ID } from '@faker-js/faker';
import { useAlert } from '../store/client/useAlert';
import { CloudLearningSoalInput } from '../validations/cloudlearningsoal.validation';
import { BulkSyncSoalPayload } from '../types/cloudlearningvideo.type';

// =========================================================================
// 1. HOOK GET ALL DATA (GRID)
// =========================================================================
export const useGetAllCloudLearning = (filters: any, signal?: AbortSignal) => {
  return useQuery(
    ['cloudlearningvideo', filters],
    async () => await getAllCloudLearningFn(filters, signal),
    {
      enabled: !signal?.aborted,
      staleTime: Infinity,
      cacheTime: Infinity,
    }
  );
};

// =========================================================================
// 2. HOOK CREATE DATA
// =========================================================================
export const useCreateCloudLearning = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    (newVideo: CloudLearningInput) => createCloudLearningFn(newVideo),
    {
      onSuccess: () => {
        void queryClient.invalidateQueries('cloudlearningvideo');
        toast({
          title: 'Berhasil',
          description: 'Materi Video baru berhasil ditambahkan'
        });
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;
        if (errorResponse !== undefined && errorResponse.statusCode === 400) {
          const errorFields = errorResponse.message || [];
          if (Array.isArray(errorFields)) {
            errorFields.forEach((err: { path: string[]; message: string }) => {
              const path = err.path[0];
              setError(path, err.message);
            });
          }
        }
      }
    }
  );
};

// =========================================================================
// 3. HOOK UPDATE DATA
// =========================================================================
export const useUpdateCloudLearning = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    (payload: { id: number; fields: CloudLearningInput }) =>
      updateCloudLearningFn(payload),
    {
      onSuccess: () => {
        void queryClient.invalidateQueries('cloudlearningvideo');
        toast({
          title: 'Update Berhasil',
          description: 'Materi Video berhasil diperbarui'
        });
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;
        if (errorResponse !== undefined && errorResponse.statusCode === 400) {
          let errorFields = [];
          const rawMessage = errorResponse.message;

          // Handle string JSON atau Array format
          if (typeof rawMessage === 'string') {
            try { errorFields = JSON.parse(rawMessage); } catch (e) { errorFields = []; }
          } else if (Array.isArray(rawMessage)) {
            errorFields = rawMessage;
          }

          if (Array.isArray(errorFields)) {
            errorFields.forEach((err: { path: string[]; message: string }) => {
              if (err.path && err.path.length > 0) {
                setError(err.path[0], err.message);
              }
            });
          }
        }
      }
    }
  );
};

// =========================================================================
// 4. HOOK DELETE DATA
// =========================================================================
export const useDeleteCloudLearning = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    (id: number) => deleteCloudLearningSoalFn(id),
    {
      onSuccess: () => {
        void queryClient.invalidateQueries('cloudlearningvideo');
        toast({
          title: 'Hapus Berhasil',
          description: 'Materi Video telah dihapus dari sistem'
        });
      },
      onError: (error: AxiosError) => {
        toast({
          variant: 'destructive',
          title: 'Gagal Menghapus',
          description: 'Terjadi kesalahan saat mencoba menghapus data.'
        });
      }
    }
  );
};

export const useGetAllCloudLearningSoal = (id?: number) => {
  return useQuery(
    ['cloudlearningsoal', id],
    async () => await getAllCloudLearningSoalFn(id),
    {
      enabled: !!id,
    }
  );
};

// =========================================================================
// 2. HOOK DELETE DATA SOAL
// =========================================================================
export const useDeleteCloudLearningSoal = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(
    (id: number) => deleteCloudLearningSoalFn(id),
    {
      onSuccess: () => {
        // Refresh tabel soal otomatis setelah berhasil dihapus
        void queryClient.invalidateQueries('cloudlearningsoal');
        toast({
          title: 'Hapus Berhasil',
          description: 'Data soal evaluasi berhasil dihapus dari sistem.'
        });
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;
        toast({
          variant: 'destructive',
          title: 'Gagal Menghapus',
          description: errorResponse?.message || 'Terjadi kesalahan saat mencoba menghapus data.'
        });
      }
    }
  );
};

export const useCreateCloudLearningSoal = () => {
  const { alert } = useAlert();
  return useMutation(
    async (data: CloudLearningSoalInput) => await createCloudLearningSoalFn(data),
    {
      onSuccess: () => {
        alert({
          title: 'Berhasil',
          variant: 'success',
          submitText: 'OK'
        });
      },
      onError: (error: any) => {
        alert({
          title: 'Gagal Menyimpan',
          variant: 'danger',
          submitText: 'OK'
        });
      }
    }
  );
};

export const useUpdateCloudLearningSoal = () => {
  return useMutation(
    (data: BulkSyncSoalPayload) => updateCloudLearningSoalFn(data),
    {
      onError: (error: any) => {
        console.error('Error saat sinkronisasi soal:', error);
      },
    }
  );
};



export const useGetAllCloudLearningPartisipan = (id?: number) => {
  return useQuery(
    ['cloudlearningpartisipan', id],
    async () => await getAllCloudLearningPartisipanFn(id),
    {
      enabled: !!id,
    }
  );
};