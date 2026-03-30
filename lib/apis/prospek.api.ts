import { GetParams } from '../types/all.type';
import { IAllHistoryProspek, IAllProspek } from '../types/prospek.type';
import { buildQueryParams } from '../utils';
import { api2 } from '../utils/AxiosInstance';
import { ProspekInput } from '../validations/prospek.validation';

interface validationFields {
  aksi: string;
  value: number | string;
}

export const getAllProspekFn = async (
  filters: any = {},
  signal?: AbortSignal,
  id?: number
): Promise<IAllProspek> => {
  try {
    console.log("Signal nya", signal);
    let queryParams: any;
    if (id) {
      queryParams = {
        tgldari: filters.tgldari,
        tglsampai: filters.tglsampai,
        kodemarketing: id,
        kasus: "PROSPEKPERMARKETING",
      }
    } else {
      queryParams = buildQueryParams(filters);
    }
    const response = await api2.get('/prospek', {
      params: queryParams,
      signal,
    });
    return response.data;
  } catch (error) {
    if (signal?.aborted) {
      throw new Error('Request was cancelled');
    }
    console.error('Error fetching prospek data:', error);
    throw new Error('Failed to fetch prospek data');
  }
};


export const createProspekFn = async (data: ProspekInput) => {
  const response = await api2.post('/prospek', data);
  return response.data;
};

export const updateProspekFn = async ({ id, fields }: { id: number; fields: ProspekInput }) => {
  const response = await api2.post(`/prospek/pindah-marketing`, fields);
  return response.data;
};

export const deleteProspekFn = async (id: number) => {
  const response = await api2.delete(`/prospek/${id}`);
  return response.data;
};

export const exportAllProspekFn = async (filters: any) => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/prospek/export', {
      params: queryParams,
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};

export const exportProspekBySelectFn = async (ids: { id: number }[]) => {

  const response = await api2.post('/prospek/export-selected', { ids }, {
    responseType: 'blob',
  });
  return response.data;
};

export const reportAllProspekFn = async (filters: any) => {

  const response = await api2.get<ProspekInput[]>('/prospek/report', {
    params: filters,
  });
  return response.data;
};

export const reportProspekBySelectFn = async (ids: { id: number }[]) => {

  const response = await api2.post<ProspekInput[]>('/prospek/report-selected', { ids });
  return response.data;
};

export const checkValidationProspekFn = async (fields: validationFields) => {
  const response = await api2.post(
    `/prospek/check-validation`,
    fields
  );
  return response.data;
};

export const getDataProspekAndKegiatanFn = async (id: string) => {
  const response = await api2.get(`/prospek/getdatamarketing/${id}`);

  return response.data;
};

export const approvalFn = async (fields: any) => {
  const response = await api2.post('/prospek/approval', fields);
  return response.data;
};

export const getAllHistoryProspekFn = async (
  filters: any = {},
  signal?: AbortSignal,
  id?: number
): Promise<IAllHistoryProspek> => {
  try {
    let queryParams: any;
    queryParams = buildQueryParams(filters);
    console.log("Query Params", queryParams);
    const response = await api2.get(`/prospek/historyprospek/${id}`, {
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


export const getChartData = async (fields: any) => {
  const response = await api2.get('/prospek/getchart', fields);
  return response.data;
};