
import { api, api2 } from '@/lib/utils/AxiosInstance';
import { GetParams } from '../types/all.type';
import { buildQueryParams } from '../utils';
import { IAllKegiatan, IAllKegiatanGroupByShipper, IKegiatan } from '../types/kegiatan.type';
import { KegiatanInput } from '../validations/kegiatan.validation';

interface validationFields {
  aksi: string;
  value: number | string;
}

export const getAllKegiatanFn = async (
  filters: any = {},
  signal?: AbortSignal,
  id?: number,
  prospek_id?: number,
): Promise<IAllKegiatan> => {
  try {
    console.log("Signal nya", signal);
    let queryParams: any;
    queryParams = buildQueryParams(filters);
    const response = await api2.get('/kegiatan', {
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

export const createKegiatanFn = async (data: KegiatanInput) => {
  const formData = new FormData();
  Object.entries(data).forEach(([key, value]) => {
    if (value === undefined || value === null) return;

    if (Array.isArray(value) && value.every((item) => item instanceof File)) {
      value.forEach((file) => {
        formData.append(key, file);
      });
    } else if (value instanceof File) {
      formData.append(key, value);
    } else if (typeof value === 'object') {
      if (Array.isArray(value)) {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, JSON.stringify(value));
      }
    } else {
      formData.append(key, String(value)); // Untuk tipe lainnya, cukup konversi ke string
    }
  });
  // formData.forEach((value, key) => {
  //   console.log(`${key}: ${value}`);
  // });
  // throw Error("kono");
  const response = await api2.post('/kegiatan', formData);
  return response.data;
};

export const updateKegiatanFn = async ({ id, fields }: { id: number; fields: KegiatanInput }) => {

  const response = await api2.put(`/kegiatan/${id}`, fields);
  return response.data;
};

export const deleteKegiatanFn = async (id: number) => {

  const response = await api2.delete(`/kegiatan/${id}`);
  return response.data;
};

export const exportAllKegiatanFn = async (filters: any) => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/kegiatan/export', {
      params: queryParams,
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};

export const exportKegiatanBySelectFn = async (ids: { id: number }[]) => {

  const response = await api2.post('/kegiatan/export-selected', { ids }, {
    responseType: 'blob',
  });
  return response.data;
};

export const reportAllKegiatanFn = async (filters: any) => {

  const response = await api2.get<KegiatanInput[]>('/kegiatan/report', {
    params: filters,
  });
  return response.data;
};

export const reportKegiatanBySelectFn = async (ids: { id: number }[]) => {

  const response = await api2.post<KegiatanInput[]>('/kegiatan/report-selected', { ids });
  return response.data;
};

export const checkValidationKegiatanFn = async (fields: validationFields) => {
  const response = await api2.post(
    `/kegiatan/check-validation`,
    fields
  );
  return response.data;
};

export const approvalFn = async (fields: any) => {
  const response = await api2.post('/kegiatan/approval', fields);
  return response.data;
};

export const getAllKegiatanGroupByIdFn = async (
  filters: any = {},
  signal?: AbortSignal,
  id?: number
): Promise<IAllKegiatanGroupByShipper> => {
  try {
    let queryParams: any;
    queryParams = buildQueryParams(filters);
    //add key value in queryParams tgldari and tglsampai from filters
    queryParams.tgldari = filters.tgldari;
    queryParams.tglsampai = filters.tglsampai;
    const response = await api2.get(`/kegiatan/kegiatangroupby/${id}`, {
      params: queryParams,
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


export const getAllKegiatanGroupByRincianIdFn = async (
  filters: any = {},
  signal?: AbortSignal,
  id?: number
): Promise<IAllKegiatanGroupByShipper> => {
  try {
    let queryParams: any;
    queryParams = buildQueryParams(filters);
    //add key value in queryParams tgldari and tglsampai from filters
    queryParams.tgldari = filters.tgldari;
    queryParams.tglsampai = filters.tglsampai;
    const response = await api2.get(`/kegiatan/kegiatandatagroupbyshipperid/${id}`, {
      params: queryParams,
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


export const getAllKegiatanByUserIdAndTanggal = async (
  filters: any = {},
  signal?: AbortSignal,
  id?: number,
  tgl?: string,
): Promise<IAllKegiatanGroupByShipper> => {
  try {
    let queryParams: any;
    queryParams = buildQueryParams(filters);
    //add key value in queryParams tgldari and tglsampai from filters
    queryParams.user_id = id;
    queryParams.tgldari = tgl;
    queryParams.tglsampai = tgl;
    console.log("Query Params nya", queryParams);
    const response = await api2.get(`/kegiatan/kegiatandatagroupbyshipperid/${id}`, {
      params: queryParams,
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