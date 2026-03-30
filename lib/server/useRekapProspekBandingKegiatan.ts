// lib/server/useInisial.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import { useToast } from '@/hooks/use-toast';
import { useDispatch } from 'react-redux';
import { setProcessed, setProcessing } from '../store/loadingSlice/loadingSlice';
import { getAllRekapProspekBandingKegiatanFn } from '../apis/rekapprospekbandingkegiatan.api';

export const useGetAllRekapProspekBandingKegiatan = (filters: any, signal?: AbortSignal) => {
  return useQuery(['rekapprospekbandingkegiatan', filters], async () => 
    await getAllRekapProspekBandingKegiatanFn(filters, signal),
    {
      enabled: !signal?.aborted,
      staleTime: Infinity,
      cacheTime: Infinity,
    }
  );
}
