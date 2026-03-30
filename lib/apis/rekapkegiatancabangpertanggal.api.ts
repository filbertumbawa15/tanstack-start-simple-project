
import { api2 } from '@/lib/utils/AxiosInstance';
import { buildQueryParams } from '../utils';
import { KegiatanInput } from '../validations/kegiatan.validation';
import { IAllRekapKegiatanCabangPerTanggal } from '../types/rekapkegiatancabangpertanggal.type';

interface validationFields {
  aksi: string;
  value: number | string;
}

export const getAllRekapKegiatanCabangFn = async (filters: any = {}): Promise<IAllRekapKegiatanCabangPerTanggal> => {
  try {
    const queryParams = buildQueryParams(filters);

    const response = await api2.get('/rekapkegiatancabangpertanggal', {
      params: queryParams,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching kegiatan data:', error);
    throw new Error('Failed to fetch kegiatan data');
  }
};

export const exportAllRekapKegiatanCabangPerTanggalFn = async (filters: any) => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/rekapkegiatancabangpertanggal/export', {
      params: queryParams,
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};

export const reportAllRekapKegiatanFn = async (filters: any) => {
  const queryParams = buildQueryParams(filters);
  const response = await api2.get<KegiatanInput[]>('/rekapkegiatanpertanggal/report', {
    params: filters,
  });
  return response.data;
};
