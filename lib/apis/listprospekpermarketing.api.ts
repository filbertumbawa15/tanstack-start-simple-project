
import { api, api2 } from '@/lib/utils/AxiosInstance';
import { GetParams } from '../types/all.type';
import { buildQueryParams } from '../utils';
import { IAllKegiatan, IKegiatan } from '../types/kegiatan.type';
import { KegiatanInput } from '../validations/kegiatan.validation';
import { IAllRekapKegiatanPerTanggal } from '../types/rekapkegiatanpertanggal.type';
import { IAllListProspekPerMarketing } from '../types/listprospekpermarketing.type';
import { ProspekPerMarketingInput } from '../validations/prospekpermarketing.validation';

interface validationFields {
  aksi: string;
  value: number | string;
}

export const getAllListProspekPerMarketingFn = async (filters: any = {}): Promise<IAllListProspekPerMarketing> => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/listprospekpermarketing', {
      params: queryParams,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching kegiatan data:', error);
    throw new Error('Failed to fetch kegiatan data');
  }
};

export const getAllRekapKegiatanDetailByCabangFn = async (filters: any = {}, id?: number, tgl?: string): Promise<IAllRekapKegiatanPerTanggal> => {
  try {
    const queryTambahan = {
      tgldari: filters.tgldari,
      tglsampai: filters.tglsampai,
      idcabangnya: id,
      tglcabangnya: tgl,
    }
    const response = await api2.get('/rekapkegiatanpertanggal', {
      params: queryTambahan,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching kegiatan data:', error);
    throw new Error('Failed to fetch kegiatan data');
  }
};

export const exportAllRekapKegiatanKegiatanFn = async (filters: any) => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/rekapkegiatanpertanggal/export', {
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

export const updateProspekPerMarketingFn = async (fields: ProspekPerMarketingInput) => {
  // Send the POST request to the API endpoint
  const response = await api2.put(`/listprospekpermarketing/${fields.kodemarketing}`, fields);

  return response.data;
};
