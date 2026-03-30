import { useMutation, useQuery, useQueryClient } from 'react-query';
import {
  createProspekFn,
  deleteProspekFn,
  getAllHistoryProspekFn,
  getAllProspekFn,
  getDataProspekAndKegiatanFn,
  updateProspekFn
} from '../apis/prospek.api';
import { useDispatch } from 'react-redux';
import { useToast } from '@/hooks/use-toast';
import {
  setProcessed,
  setProcessing
} from '../store/loadingSlice/loadingSlice';
import { ProspekInput } from '../validations/prospek.validation';
import { AxiosError } from 'axios';
import { IErrorResponse } from '../types/user.type';
import { useFormError } from '../hooks/formErrorContext';
import { useAlert } from '../store/client/useAlert';

export const useGetAllProspek = (filters: any, signal?: AbortSignal) => {
  return useQuery(
    ['prospek', filters],
    async () => await getAllProspekFn(filters, signal, undefined),
    {
      enabled: !signal?.aborted,
      staleTime: Infinity,
      cacheTime: Infinity,
    }
  );
};

export const useGetAllProspekById = (filters?: any, id?: number) => {
  return useQuery(
    ['prospek', id],
    () => getAllProspekFn(filters, undefined, id),
    {
      enabled: !!id
    }
  );
};

export const useCreateProspek = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  return useMutation(
    (newProspek: ProspekInput) => createProspekFn(newProspek),
    {
      onSuccess: () => {
        void queryClient.invalidateQueries('prospek');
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
              console.log('errorFields', errorFields);
              errorFields.forEach(
                (err: { path: string[]; message: string }) => {
                  const path = err.path[0]; // Ambil path error pertama (misalnya 'nama', 'akuntansi_id')
                  console.log(' path, err.message', path, err.message);
                  setError(path, err.message); // Update error di context
                }
              );
            }
          }
        }
      }
    }
  );
};

export const useUpdateProspek = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (updateProspek: { id: number; fields: ProspekInput }) =>
      updateProspekFn(updateProspek),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('prospek');
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;

        if (errorResponse !== undefined) {
          // 1. Ambil pesan raw
          let rawMessage = errorResponse.message;
          let errorFields = [];

          // 2. LOGIKA UTAMA: Cek apakah tipe-nya string?
          if (typeof rawMessage === 'string') {
            try {
              // Coba parsing string JSON menjadi Object/Array
              errorFields = JSON.parse(rawMessage);
            } catch (e) {
              // Jika error saat parsing, berarti itu cuma pesan error teks biasa (bukan array field error)
              console.log("Pesan bukan JSON format:", rawMessage);
              // Opsional: Anda bisa set error global/toast disini jika mau
              errorFields = [];
            }
          } else if (Array.isArray(rawMessage)) {
            // Jika dari backend sudah berbentuk Array, langsung pakai
            errorFields = rawMessage;
          }

          console.log('Final errorFields:', errorFields);

          // 3. Proses Error Fields
          if (errorResponse.statusCode === 400) {
            if (Array.isArray(errorFields)) {
              errorFields.forEach((err: { path: string[]; message: string }) => {
                // Pastikan path ada isinya
                if (err.path && err.path.length > 0) {
                  const path = err.path[0];
                  console.log('Set Error Path:', path);
                  setError(path, err.message);
                }
              });
            }
          }
        }
      }
    }
  );
};

export const useDeleteProspek = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  return useMutation((id: number) => deleteProspekFn(id), {
    onSuccess: () => {
      queryClient.invalidateQueries('prospek');
    },
    onError: (error: AxiosError) => {
      const errorResponse = error.response?.data as IErrorResponse;
      if (errorResponse !== undefined) {
        const errorFields = errorResponse.errors || [];
        if (errorResponse.statusCode === 400) {
          // Iterasi error message dan set error di form
          if (Array.isArray(errorFields)) {
            errorFields?.forEach(

              (err: { path: string[]; message: string }) => {
                const path = err.path[0]; // Ambil path error pertama (misalnya 'nama', 'akuntansi_id')
                setError(path, err.message); // Update error di context
              }
            );
          }
        }
      }
    }
  });
};


export const usePindahMarketingProspek = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (updateProspek: { id: number; fields: ProspekInput }) =>
      updateProspekFn(updateProspek),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('prospek');
        toast({
          title: 'Proses Berhasil',
          description: 'Pindah Prospek Marketing Berhasil'
        });
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;

        if (errorResponse !== undefined) {
          // 1. Ambil pesan raw
          let rawMessage = errorResponse.message;
          let errorFields = [];

          // 2. LOGIKA UTAMA: Cek apakah tipe-nya string?
          if (typeof rawMessage === 'string') {
            try {
              // Coba parsing string JSON menjadi Object/Array
              errorFields = JSON.parse(rawMessage);
            } catch (e) {
              // Jika error saat parsing, berarti itu cuma pesan error teks biasa (bukan array field error)
              console.log("Pesan bukan JSON format:", rawMessage);
              // Opsional: Anda bisa set error global/toast disini jika mau
              errorFields = [];
            }

          } else if (Array.isArray(rawMessage)) {
            // Jika dari backend sudah berbentuk Array, langsung pakai
            errorFields = rawMessage;
          }

          console.log('Final errorFields:', errorFields);

          // 3. Proses Error Fields
          if (errorResponse.statusCode === 400) {
            if (Array.isArray(errorFields)) {
              errorFields.forEach((err: { path: string[]; message: string }) => {
                // Pastikan path ada isinya
                if (err.path && err.path.length > 0) {
                  const path = err.path[0];
                  console.log('Set Error Path:', path);
                  setError(path, err.message);
                }
              });
            } else {
              alert({
                title: 'ERROR PINDAH MARKETING',
                variant: 'danger',
                submitText: 'OK'
              });
              return; 
            }
          }
        }
      }
    }
  );
};



export const useGetDataProspekAndKegiatan = (id?: string) => {
  return useQuery(
    ['dataprospekkegiatan', id],
    async () => await getDataProspekAndKegiatanFn(id!),
    {
      enabled: !!id
    }
  );
};

export async function getDataProspekAndKegiatan() {
  // call your API/db here — must be fetch/SQL without React hooks
  return { dataShipper: 500, dataKegiatan: 500 };
}


export const useGetDataProspekHistoryById = (filters?: any, id?: number) => {
  return useQuery(['historyprospekmilikmarketing', id], () => getAllHistoryProspekFn(filters, undefined, id), {
    enabled: !!id
  });
}