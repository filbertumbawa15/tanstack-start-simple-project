
import { api, api2 } from '@/lib/utils/AxiosInstance';
import { GetParams } from '../types/all.type';
import { buildQueryParams } from '../utils';
import { IAllHitungModal } from '../types/hitungmodal.type';
import { HitungmodalInput } from '../validations/hitungmodal.validation';
import { IAllHitungModalImport } from '../types/hitungmodalimport.type';
import { HitungmodalImportInput } from '../validations/hitungmodalimport.validation';
import { IAllPenawaranharga } from '../types/penawaranharga.type';
import { PenawaranhargaInput } from '../validations/penawaranharga.validation';

interface validationFields {
  aksi: string;
  value: number | string;
}

type Option = { value: string; label: string };

export const getAllPenawaranhargaFn = async (
  filters: any = {},
  id?: number,
  signal?: AbortSignal
): Promise<IAllPenawaranharga> => {
  try {
    let queryParams: any;
    if (id) {
      queryParams = {
        tgldari: filters.tgldari,
        tglsampai: filters.tglsampai,
        kodemarketing: id,
      }
    } else {
      queryParams = buildQueryParams(filters);
    }

    const response = await api2.get('/penawaranharga', {
      params: queryParams,
      signal,
    });
    return response.data;
  } catch (error) {
    if (signal?.aborted) {
      throw new Error('Request was cancelled');
    }
    console.error('Error fetching inisial data:', error);
    throw new Error('Failed to fetch inisial data');
  }
};

export const createPenawaranhargaFn = async (data: PenawaranhargaInput) => {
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
  //   console.log(`${key}: ${typeof value}`);
  // });
  // throw Error("kono");
  const response = await api2.post('/penawaranharga', formData);
  return response.data;
};

export const updatePenawaranhargaFn = async ({ id, fields }: { id: number; fields: PenawaranhargaInput }) => {
  const formData = new FormData();
  Object.entries(fields).forEach(([key, value]) => {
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
  const response = await api2.put(`/penawaranharga/${id}`, formData);
  return response.data;
};

export const deletePenawaranhargaFn = async (id: number) => {

  const response = await api2.delete(`/penawaranharga/${id}`);
  return response.data;
};

export const exportAllPenawaranhargaFn = async (filters: any) => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/penawaranharga/export', {
      params: queryParams,
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};

export const exportPenawaranhargaBySelectFn = async (ids: { id: number }[]) => {

  const response = await api2.post('/penawaranharga/export-selected', { ids }, {
    responseType: 'blob',
  });
  return response.data;
};

export const reportAllPenawaranhargaFn = async (filters: any) => {

  const response = await api2.get<PenawaranhargaInput[]>('/penawaranharga/report-pdf/ids', {
    params: filters,
  });
  return response.data;
};

export const reportPenawaranhargaBySelectFn = async (ids: { id: number }[]) => {

  const response = await api2.post<PenawaranhargaInput[]>('/penawaranharga/report-selected', { ids });
  return response.data;
};

export const reportPenawaranhargaPdf = async (id: number) => {

  const response = await api2.post('/penawaranharga/report-pdf', { id: id });
  return response.data;
};

export const checkValidationPenawaranhargaFn = async (fields: validationFields) => {
  const response = await api2.post(
    `/penawaranharga/check-validation`,
    fields
  );
  return response.data;
};

export const getBiayaPenawaranFn = async (
  filters: GetParams = {}
): Promise<Option[]> => {
  const queryParams = buildQueryParams(filters);
  const response = await api2.get('/biayapenawaran', { params: queryParams });

  return (response.data?.data ?? []).map((data: any) => ({
    value: String(data.id),
    label: data.namabiaya,
  }));
}

export const approvalFn = async (fields: any) => {
  const response = await api2.post('/penawaranharga/approval', fields);
  return response.data;
};

export const approvalBukaCetakFn = async (fields: any) => {
  const response = await api2.post('/penawaranharga/approvalbukacetak', fields);
  return response.data;
};

export const updateStatusCetakFn = async (fields: any) => {
  const response = await api2.post('/penawaranharga/updatestatuscetak', { id: fields });
  return response.data;
};

export const getPenawaranHargaDetailFn = async (id: number): Promise<any> => {
  const response = await api2.get(`/penawaranharga/detail/${id}`);
  return response.data;
};


export const getAllPenawaranByUserIdAndTanggal = async (
  filters: any = {},
  id?: number,
  tgl?: string
): Promise<IAllPenawaranharga> => {
  try {
    let queryParams: any;
    if (id) {
      queryParams = {
        tgldari: filters.tgldari,
        tglsampai: filters.tglsampai,
        kodemarketing: id,
      }
    } else {
      queryParams = buildQueryParams(filters);
    }

    queryParams.user_id = id;
    queryParams.tgldari = tgl;
    queryParams.tglsampai = tgl;

    const response = await api2.get('/penawaranharga/penawaranhargadetailbyid', {
      params: queryParams,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching inisial data:', error);
    throw new Error('Failed to fetch inisial data');
  }
};