// lib/server/useInisial.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { InisialInput } from '../validations/inisial.validation';
import { useToast } from '@/hooks/use-toast';
import { AxiosError } from 'axios';
import { IErrorResponse } from '../types/user.type';
import { createKegiatanFn, deleteKegiatanFn, getAllKegiatanByUserIdAndTanggal, getAllKegiatanFn, getAllKegiatanGroupByIdFn, getAllKegiatanGroupByRincianIdFn, updateKegiatanFn } from '../apis/kegiatan.api';
import { KegiatanInput } from '../validations/kegiatan.validation';
import { useDispatch } from 'react-redux';
import { setProcessed, setProcessing } from '../store/loadingSlice/loadingSlice';
import { useFormError } from '../hooks/formErrorContext';

export const useGetAllKegiatan = (
  filters: any,
  signal?: AbortSignal,
) => {
  let data: any;
  return useQuery(['kegiatan', filters], async () => {
    (data = await getAllKegiatanFn(filters, signal, undefined, undefined)), 
    { enabled: !signal?.aborted };
    return data;
  });
}

export const useGetAllKegiatanDataById = (filters?: any, id?: number) => {
  return useQuery(['rekapkegiatandatapertanggal', id], () => getAllKegiatanGroupByRincianIdFn(filters, undefined, id), {
    enabled: !!id
  });
}

export const useGetAllKegiatanByUserIdAndTanggal = (filters?: any, id?: number, tgl?: string) => {
  return useQuery(['rekapkegiatandatapertanggal', id], () => getAllKegiatanByUserIdAndTanggal(filters, undefined, id,), {
    enabled: !!id
  });
}


export const useGetAllKegiatanById = (filters?: any, id?: number) => {
  return useQuery(['rekapkegiatanpertanggal', id], () => getAllKegiatanGroupByIdFn(filters, undefined, id), {
    enabled: !!id
  });
}

export const useCreateKegiatan = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (newKegiatan: KegiatanInput) => createKegiatanFn(newKegiatan),
    {
      onSuccess: () => {
        void queryClient.invalidateQueries('kegiatan');
        toast({
          title: 'Proses Berhasil',
          description: 'Data kegiatan Berhasil Ditambahkan'
        });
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

export const useUpdateKegiatan = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (updateKegiatan: { id: number; fields: KegiatanInput }) =>
      updateKegiatanFn(updateKegiatan),
    {
      onSuccess: () => {

        queryClient.invalidateQueries('kegiatan');
        toast({
          title: 'Proses Berhasil',
          description: 'Data hitung modal Berhasil Diperbarui'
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
    }
  );
};

export const useDeleteKegiatan = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation((id: number) => deleteKegiatanFn(id), {
    onSuccess: () => {
      queryClient.invalidateQueries('kegiatan');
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
