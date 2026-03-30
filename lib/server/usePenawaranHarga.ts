// lib/server/useInisial.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import {
  getAllInisialFn,
  createInisialFn,
  updateInisialFn,
  deleteInisialFn
} from '../apis/inisial.api';
import { InisialInput } from '../validations/inisial.validation';
import { useToast } from '@/hooks/use-toast';
import { AxiosError } from 'axios';
import { IErrorResponse } from '../types/user.type';
import {
  createHitungmodalFn,
  createHitungmodalImportFn,
  deleteHitungmodalFn,
  deleteHitungmodalImportFn,
  getAllHitungmodalFn,
  getAllHitungmodalImportFn,
  updateHitungmodalFn,
  updateHitungmodalImportFn
} from '../apis/hitungmodal.api';
import { HitungmodalInput } from '../validations/hitungmodal.validation';
import { useDispatch } from 'react-redux';
import {
  setProcessed,
  setProcessing
} from '../store/loadingSlice/loadingSlice';
import { HitungmodalImportInput } from '../validations/hitungmodalimport.validation';
import { useFormError } from '../hooks/formErrorContext';
import {
  createPenawaranhargaFn,
  deletePenawaranhargaFn,
  getAllPenawaranByUserIdAndTanggal,
  getAllPenawaranhargaFn,
  getBiayaPenawaranFn,
  getPenawaranHargaDetailFn,
  updatePenawaranhargaFn
} from '../apis/penawaranharga.api';
import { PenawaranhargaInput } from '../validations/penawaranharga.validation';

export const useGetAllPenawaranharga = (filters: any,
  signal?: AbortSignal
) => {
  let data: any;

  return useQuery(['penawaranharga', filters], async () => {
    (data = await getAllPenawaranhargaFn(filters, undefined, signal)),
    {
      enabled: !signal?.aborted
    };
    return data;
  });
};

export const useGetAllPenawaranById = (filters?: any, id?: number) => {
  return useQuery(
    ['penawaranhargadetail', id],
    () => getAllPenawaranhargaFn(filters, id),
    {
      enabled: !!id
    }
  );
};

export const useGetAllPenawaranByUserIdAndTanggal = (
  filters?: any,
  id?: number,
  tgl?: string
) => {
  return useQuery(['penawaranhargadetail', id], () => getAllPenawaranByUserIdAndTanggal(filters, id, tgl), {
    enabled: !!id
  });
}

export const useCreatePenawaranharga = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (newHitungmodal: PenawaranhargaInput) =>
      createPenawaranhargaFn(newHitungmodal),
    {
      onSuccess: () => {
        void queryClient.invalidateQueries('penawaranharga');
        toast({
          title: 'Proses Berhasil',
          description: 'Data Penawaran Harga Berhasil Ditambahkan'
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
              errorFields.forEach(
                (err: { path: string[]; message: string }) => {
                  const path = err.path[0]; // Ambil path error pertama (misalnya 'nama', 'akuntansi_id')
                  console.log('path', path);
                  setError(path, err.message); // Update error di context
                }
              );
            } else {
              toast({
                variant: 'destructive',
                title: errorResponse.message ?? 'Gagal',
                description: 'Terjadi masalah dengan permintaan Anda'
              });
            }
          }
        }
      }
    }
  );
};

export const useUpdatePenawaranharga = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (updateHitungmodal: { id: number; fields: PenawaranhargaInput }) =>
      updatePenawaranhargaFn(updateHitungmodal),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('penawaranharga');
        toast({
          title: 'Proses Berhasil',
          description: 'Data hitung modal Berhasil Diperbarui'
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
    }
  );
};

export const useDeletePenawaranharga = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation((id: number) => deletePenawaranhargaFn(id), {
    onSuccess: () => {
      queryClient.invalidateQueries('penawaranharga');
      toast({
        title: 'Proses Berhasil',
        description: 'Data Penawaran Harga Berhasil Dihapus'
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

export const useGetBiayaPenawaran = (
  filters: {
    filters?: {
      namabiaya?: string;
      modifiedby?: string;
      created_at?: string;
      updated_at?: string;
      jenisorderan_id?: string;
    };
    page?: number;
    limit?: number;
    search?: string; // Kata kunci pencarian
    sortBy?: string;
    sortDirection?: string;
  } = {}
) => {
  return useQuery(
    ['biayapenawaran', filters],
    async () => await getBiayaPenawaranFn(filters)
  );
};

export const useGetPenawaranDetail = (id?: number) => {
  return useQuery(['penawaranhargadetail', id], () => getPenawaranHargaDetailFn(id!), {
    enabled: !!id
  });
};
