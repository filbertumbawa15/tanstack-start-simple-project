// src/lib/server/useKegiatan.ts
import { useQuery } from '@tanstack/react-query';
import { getAllKegiatanFn } from '../apis/kegiatan.api';

// --- HOOK GET ALL KEGIATAN ---
export const useGetAllKegiatan = (filters: any) => {
  return useQuery({
    queryKey: ['kegiatanList', filters],
    queryFn: ({ signal }) => getAllKegiatanFn(filters, signal),
  });
};