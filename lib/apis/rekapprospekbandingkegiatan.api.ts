
import { api, api2 } from '@/lib/utils/AxiosInstance';
import { GetParams } from '../types/all.type';
import { buildQueryParams } from '../utils';
import { IAllKegiatan, IKegiatan } from '../types/kegiatan.type';
import { KegiatanInput } from '../validations/kegiatan.validation';
import { IAllRekapProspekBandingKegiatan } from '../types/rekapprospekbandingkegiatan.type';

interface validationFields {
  aksi: string;
  value: number | string;
}

export const getAllRekapProspekBandingKegiatanFn = async (
  filters: any = {},
  signal?: AbortSignal
): Promise<IAllRekapProspekBandingKegiatan> => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/rekapprospekbandingkegiatan', {
      params: queryParams,
      signal,
    });
    return response.data;
  } catch (error) {
    if (signal?.aborted) {
      throw new Error('Request was cancelled');
    }
    console.error('Error fetching kegiatan data:', error);
    throw new Error('Failed to fetch kegiatan data');
  }
};

export const exportAllRekapProspekBandingKegiatanFn = async (filters: any) => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/rekapprospekbandingkegiatan/export', {
      params: queryParams,
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};

export const reportAllRekapProspekBandingKegiatanFn = async (filters: any) => {
  const queryParams = buildQueryParams(filters);
  const response = await api2.get<KegiatanInput[]>('/rekapprospekbandingkegiatan/report', {
    params: filters,
  });
  return response.data;
};
