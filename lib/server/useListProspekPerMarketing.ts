// lib/server/useInisial.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useToast } from '@/hooks/use-toast';
import { useDispatch } from 'react-redux';
import { setProcessed, setProcessing } from '../store/loadingSlice/loadingSlice';
import { getAllRekapKegiatanDetailByCabangFn, getAllListProspekPerMarketingFn, updateProspekPerMarketingFn } from '../apis/listprospekpermarketing.api';
import { AxiosError } from 'axios';
import { IErrorResponse } from '../types/user.type';
import { useFormError } from '../hooks/formErrorContext';

export const useGetAllListProspekPerMarketing = (filters: any) => {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  return useQuery(['listprospekpermarketing', filters], async () => {
    if (filters.page === 1) {
      dispatch(setProcessing());
    }

    try {
      const data = await getAllListProspekPerMarketingFn(filters);
      return data;
    } catch (error) {
      // Show error toast and dispatch processed
      dispatch(setProcessed());
      toast({
        variant: 'destructive',
        title: 'Gagal',
        description: 'Terjadi masalah dengan permintaan Anda.'
      });
      throw error;
    } finally {
      dispatch(setProcessed());
    }
  }, {
    onSettled: () => {
      if (filters.page === 1) {
        dispatch(setProcessed());
      }
    }
  });
}

export const useDeleteProspekPerMarketing = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  return useMutation(updateProspekPerMarketingFn, {
    onSuccess: () => {
      void queryClient.invalidateQueries('roles');
      toast({
        title: 'Proses Berhasil.',
        description: 'Data Berhasil Diubah.'
      });
    },
    onError: (error: AxiosError) => {
      const errorResponse = error.response?.data as IErrorResponse;
      console.log('errorResponse', errorResponse);
      if (errorResponse !== undefined) {
        // Menangani error berdasarkan path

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
}


// export const useGetAllRekapKegiatanByCabang = (filters?: any, id?: number, tgl?: string) => {
//   const dispatch = useDispatch();
//   const { toast } = useToast();
//   const queryClient = useQueryClient();
//   return useQuery(['rekapkegiatanpertanggal', filters], async () => {
//     if (filters.page === 1) {
//       dispatch(setProcessing());
//     }
//     console.log('useGetAllRekapKegiatanByCabang', { filters, id, tgl });
//     try {
//       const filterBener = {
//         ...filters,
//         idcabangnya: id,
//         tglcabangnya: tgl,
//       }
//       console.log(filterBener);
//       throw Error("asdf");
//       const data = await getAllRekapKegiatanFn(filterBener, id, tgl);
//       return data; 
//     } catch (error) {
//       // Show error toast and dispatch processed
//       dispatch(setProcessed());
//       toast({
//         variant: 'destructive',
//         title: 'Gagal',
//         description: 'Terjadi masalah dengan permintaan Anda.'
//       });
//       throw error;
//     } finally {
//       dispatch(setProcessed());
//     }
//   }, {
//     onSettled: () => {
//       if (filters.page === 1) {
//         dispatch(setProcessed());
//       }
//     }
//   });
// }

export const useGetAllRekapKegiatanByCabang = (filters?: any, id?: number, tgl?: string) => {
  return useQuery(['rekapkegiatanpertanggal', id], () => getAllRekapKegiatanDetailByCabangFn(filters, id, tgl), {
    enabled: !!id
  });
}
