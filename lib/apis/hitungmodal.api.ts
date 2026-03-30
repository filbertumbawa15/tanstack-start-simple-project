
import { api, api2 } from '@/lib/utils/AxiosInstance';
import { GetParams } from '../types/all.type';
import { buildQueryParams } from '../utils';
import { IAllHitungModal } from '../types/hitungmodal.type';
import { HitungmodalInput } from '../validations/hitungmodal.validation';
import { IAllHitungModalImport } from '../types/hitungmodalimport.type';
import { HitungmodalImportInput } from '../validations/hitungmodalimport.validation';
import { HitungmodalExportInput } from '../validations/hitungmodalexport.validation';
import { IAllHitungModalExport } from '../types/hitungmodalexport.type';
import { IAllHitungModalHeader } from '../types/hitungmodalheader.type';

interface validationFields {
  aksi: string;
  tipeOrderan: string;
  value: number | string;
}

export const getAllHitungmodalFn = async (
  filters: any = {},
  signal?: AbortSignal,
): Promise<IAllHitungModal> => {
  try {
    const queryParams = buildQueryParams(filters);

    const response = await api2.get('/hitungmodal', {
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

export const getAllHitungmodalImportFn = async (
  filters: any = {},
  signal?: AbortSignal,
): Promise<IAllHitungModalImport> => {
  try {
    const queryParams = buildQueryParams(filters);

    const response = await api2.get('/hitungmodal', {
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

export const getAllHitungmodalExportFn = async (
  filters: any = {},
  signal?: AbortSignal,
): Promise<IAllHitungModalExport> => {
  try {
    const queryParams = buildQueryParams(filters);

    const response = await api2.get('/hitungmodal', {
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

export const createHitungmodalFn = async (data: HitungmodalInput) => {

  const response = await api2.post('/hitungmodal', data);
  return response.data;
};

export const updateHitungmodalFn = async ({ id, fields }: { id: number; fields: HitungmodalInput }) => {

  const response = await api2.put(`/hitungmodal/${id}`, fields);
  return response.data;
};

export const deleteHitungmodalFn = async (id: number) => {

  const response = await api2.delete(`/hitungmodal/${id}`);
  return response.data;
};

export const exportAllHitungmodalFn = async (filters: any) => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/hitungmodal/export', {
      params: queryParams,
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};


export const exportHitungmodalBySelectFn = async (ids: { id: number }[]) => {

  const response = await api2.post('/hitungmodal/export-selected', { ids });
  console.log(response.data);
  throw Error("asdfssss");
  // {
  //   responseType: 'blob',
  // }
  return response.data;
};

export const reportAllHitungmodalFn = async (filters: any) => {

  const response = await api2.get<HitungmodalInput[]>('/hitungmodal/report', {
    params: filters,
  });
  return response.data;
};

export const reportHitungmodalBySelectFn = async (ids: { id: number }[]) => {

  const response = await api2.post<HitungmodalInput[]>('/hitungmodal/report-selected', { ids });
  return response.data;
};

export const getOngkosHargaFn = async (params: {
  asalmuat_id: string;
  tujuanmuat_id: string;
  container_id: string;
}): Promise<any> => {
  const response = await api2.get('/hitungmodal/ongkosharga', {
    params,
  });
  return response.data;
}

export const checkValidationHitungmodalFn = async (fields: validationFields) => {
  const response = await api2.post(
    `/hitungmodal/check-validation`,
    fields
  );
  return response.data;
};


export const createHitungmodalImportFn = async (data: HitungmodalImportInput) => {
  const response = await api2.post('/hitungmodal', data);
  return response.data;
};

export const updateHitungmodalImportFn = async ({ id, fields }: { id: number; fields: HitungmodalImportInput }) => {

  const response = await api2.put(`/hitungmodal/${id}`, fields);
  return response.data;
};

export const deleteHitungmodalImportFn = async (id: number) => {

  const response = await api2.delete(`/hitungmodal/${id}`);
  return response.data;
};



export const createHitungmodalExportFn = async (data: HitungmodalExportInput) => {
  const response = await api2.post('/hitungmodal', data);
  return response.data;
};

export const updateHitungmodalExportFn = async ({ id, fields }: { id: number; fields: HitungmodalExportInput }) => {

  const response = await api2.put(`/hitungmodal/${id}`, fields);
  return response.data;
};

export const deleteHitungmodalExportFn = async (id: number) => {

  const response = await api2.delete(`/hitungmodal/${id}`);
  return response.data;
};


export const getAllHitungModalHeaderByUserIdAndTanggal = async (
  filters: any = {},
  id?: number,
  tgl?: string
): Promise<IAllHitungModalHeader> => {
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

    const response = await api2.get('/hitungmodal/findbyuserid', {
      params: queryParams,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching inisial data:', error);
    throw new Error('Failed to fetch inisial data');
  }
};