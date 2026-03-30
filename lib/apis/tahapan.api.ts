// lib/apis/tahapan.api.ts
import { api, api2 } from '@/lib/utils/AxiosInstance';
import { TahapanInput } from '../validations/tahapan.validation';
import { GetParams } from '../types/all.type';
import { IAllTahapanDetail, IAllTahapanHeader, ITahapanDetail } from '../types/tahapan.type';
import { buildQueryParams } from '../utils';

export const getAllTahapanFn = async (filters: GetParams = {}): Promise<IAllTahapanHeader> => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/tahapan', {
      params: queryParams,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching tahapan data:', error);
    throw new Error('Failed to fetch tahapan data');
  }
};

export const createTahapanFn = async (data: TahapanInput) => {
  // console.log("Data", data);
  // throw Error("asdf");
  const response = await api2.post('/tahapan', data);
  return response.data;
};

export const updateTahapanFn = async ({ id, fields }: { id: number; fields: TahapanInput }) => {
  const response = await api2.put(`/tahapan/${id}`, fields);
  return response.data;
};

export const deleteTahapanFn = async (id: number) => {
  const response = await api2.delete(`/tahapan/${id}`);
  return response.data;
};

export const exportAllTahapanFn = async (filters: any) => {
  const response = await api2.get('/tahapan/export', {
    params: filters,
    responseType: 'blob',
  });
  return response.data;
};

export const exportTahapanBySelectFn = async (ids: { id: number }[]) => {
  const response = await api2.post('/tahapan/export-selected', { ids }, {
    responseType: 'blob',
  });
  return response.data;
};

export const reportAllTahapanFn = async (filters: any) => {
  const response = await api2.get('/tahapan/report', {
    params: filters,
  });
  return response.data;
};

export const reportTahapanBySelectFn = async (ids: { id: number }[]) => {
  const response = await api2.post('/tahapan/report-selected', { ids });
  return response.data;
};


export const getTahapanDetailFn = async (id: number): Promise<IAllTahapanDetail> => {
  const response = await api2.get(`/tahapandetail/${id}`);
  return response.data;
};