// lib/server/useInisial.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useToast } from '@/hooks/use-toast';
import { useDispatch } from 'react-redux';
import { setProcessed, setProcessing } from '../store/loadingSlice/loadingSlice';
import { getAllLaporanRekapMarketingFn } from '../apis/laporanrekapmarketing.api';

export const useGetAllLaporanRekapMarketing = (filters: any, signal?: AbortSignal) => {
  let data: any;
  return useQuery(['laporanrekapmarketing', filters], async () => {
    (data = await getAllLaporanRekapMarketingFn(filters)), {
      enabled: !signal?.aborted
    };
    return data;
  });
}
