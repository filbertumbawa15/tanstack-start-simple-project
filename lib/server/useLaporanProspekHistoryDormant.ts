// lib/server/useInisial.ts
import { useQuery } from 'react-query';
import { getAllLaporanProspekHistoryDormantFn } from '../apis/laporanprospekhistorydormant.api';

export const useGetAllLaporanProspekHistoryDormant = (filters: any, signal?: AbortSignal) => {
  let data: any;
  return useQuery(['laporanprospekhistorydormant', filters], async () => {
    (data = await getAllLaporanProspekHistoryDormantFn(filters)), {
      enabled: !signal?.aborted
    };
    return data;
  });
}
