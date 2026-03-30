// lib/server/useInisial.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useToast } from '@/hooks/use-toast';
import { useDispatch } from 'react-redux';
import { setProcessed, setProcessing } from '../store/loadingSlice/loadingSlice';
import { getAllRekapKegiatanCabangFn } from '../apis/rekapkegiatancabangpertanggal.api';

export const useGetAllRekapKegiatanCabang = (filters: any) => {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  return useQuery(['rekapkegiatanpertanggal', filters], async () => {
    if (filters.page === 1) {
      dispatch(setProcessing());
    }

    try {
      const data = await getAllRekapKegiatanCabangFn(filters);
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
