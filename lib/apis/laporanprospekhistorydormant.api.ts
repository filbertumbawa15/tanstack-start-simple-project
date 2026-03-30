import { api2 } from '@/lib/utils/AxiosInstance';
import { buildQueryParams } from '../utils';
import { KegiatanInput } from '../validations/kegiatan.validation';
import { IAllLaporanRekapMarketing } from '../types/laporanrekapmarketing.type';
import { IAllLaporanProspekHistoryDormant } from '../types/laporanprospekhistorydormant.type';

export const getAllLaporanProspekHistoryDormantFn = async (
  filters: any = {},
  signal?: AbortSignal,
): Promise<IAllLaporanProspekHistoryDormant> => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/laporanprospekhistorydormant', {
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

export const exportLaporanProsesClosingAllFn = async (
  filters: any,
  kodemarketing: any,
  cabang_id: any
) => {
  try {
    console.log(filters);
    const queryParams = {
      status: '',
      tgldari: filters.filters.tgldari,
      tglsampai: filters.filters.tglsampai
    };
    const response = await api2.get(
      `/laporanrekapmarketing/${cabang_id}/exportlaporanrekapmarketingprosesclosingall`,
      {
        params: queryParams,
        responseType: 'blob'
      }
    );
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};

export const exportLaporanSudahClosingAllFn = async (
  filters: any,
  kodemarketing: any,
  cabang_id: any
) => {
  try {
    console.log(filters);
    const queryParams = {
      status: 'SUDAHCLOSINGALL',
      tgldari: filters.filters.tgldari,
      tglsampai: filters.filters.tglsampai
    };
    const response = await api2.get(
      `/laporanrekapmarketing/${cabang_id}/exportlaporanrekapmarketingprosesclosingall`,
      {
        params: queryParams,
        responseType: 'blob'
      }
    );
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};

export const exportLaporanProsesClosingMktFn = async (
  filters: any,
  kodemarketing: any,
  cabang_id: any
) => {
  try {
    console.log(filters);
    const queryParams = {
      marketing_id: kodemarketing,
      status: 'PROSESCLOSINGMKT',
      tgldari: filters.filters.tgldari,
      tglsampai: filters.filters.tglsampai
    };
    const response = await api2.get(
      `/laporanrekapmarketing/${cabang_id}/exportlaporanrekapmarketingprosesclosingall`,
      {
        params: queryParams,
        responseType: 'blob'
      }
    );
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};

export const exportLaporanSudahClosingMktFn = async (
  filters: any,
  kodemarketing: any,
  cabang_id: any
) => {
  try {
    console.log(filters);
    const queryParams = {
      marketing_id: kodemarketing,
      status: 'SUDAHCLOSINGMKT',
      tgldari: filters.filters.tgldari,
      tglsampai: filters.filters.tglsampai
    };
    const response = await api2.get(
      `/laporanrekapmarketing/${cabang_id}/exportlaporanrekapmarketingprosesclosingall`,
      {
        params: queryParams,
        responseType: 'blob'
      }
    );
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};

export const exportLaporanRepeatOrderMktFn = async (
  filters: any,
  kodemarketing: any,
  cabang_id: any
) => {
  try {
    console.log(filters);
    const queryParams = {
      marketing_id: kodemarketing
    };
    const response = await api2.get(
      `/laporanrekapmarketing/${cabang_id}/exportclosingrepeatorder`,
      {
        params: queryParams,
        responseType: 'blob'
      }
    );
    return response.data;
  } catch (error) {
    throw error;
  }
};

export const exportAllLaporanRekapMarketingFn = async (filters: any) => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/laporanrekapmarketing/export', {
      params: queryParams,
      responseType: 'blob'
    });
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};

export const exportAllLaporanRekapMarketingTotalKegiatanFn = async (filters: any, cabang_id: any) => {
  try {
    const queryParams = buildQueryParams(filters);
    const queryParamsDua = {
      ...queryParams,
      cabang_id: cabang_id
    };
    const response = await api2.get('/laporanrekapmarketing/exportrekapankegiatan', {
      params: queryParamsDua,
      responseType: 'blob'
    });
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};


export const exportAllLaporanHistoryDormantFn = async (filters: any, cabang_id: any) => {
  try {
    const queryParams = buildQueryParams(filters);
    const queryParamsDua = {
      ...queryParams,
      cabang_id: cabang_id
    };
    const response = await api2.get('/laporanrekapmarketing/exportlaporanhistorydormant', {
      params: queryParamsDua,
      responseType: 'blob'
    });
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};

export const reportAllRekapKegiatanFn = async (filters: any) => {
  const queryParams = buildQueryParams(filters);
  const response = await api2.get<KegiatanInput[]>(
    '/rekapkegiatanpertanggal/report',
    {
      params: filters
    }
  );
  return response.data;
};
