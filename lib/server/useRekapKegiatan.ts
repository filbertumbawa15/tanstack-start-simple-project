// lib/server/useInisial.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useToast } from '@/hooks/use-toast';
import { useDispatch } from 'react-redux';
import { setProcessed, setProcessing } from '../store/loadingSlice/loadingSlice';
import { getAllRekapKegiatanDetailByCabangFn, getAllRekapKegiatanFn } from '../apis/rekapkegiatanpertanggal.api';

export const useGetAllRekapKegiatan = (filters: any, signal?: AbortSignal) => {
  return useQuery(['rekapkegiatanpertanggal', filters], async () =>
    await getAllRekapKegiatanFn(filters, signal),
    {
      enabled: !signal?.aborted,
      staleTime: Infinity,
      cacheTime: Infinity,
    }
  );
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
