// lib/apis/inisial.api.ts
import { api, api2 } from '@/lib/utils/AxiosInstance'; // Your Axios instance
import { GetParams } from '../types/all.type'; // Asumsi path ini benar
import { IAllInisial, IInisial } from '../types/inisial.type';
import { buildQueryParams } from '../utils'; // Asumsi path ini benar
import { InisialInput } from '../validations/inisial.validation'; // Mengimpor InisialInput

// Definisi struktur respons API untuk daftar data
interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    limit: number;
  };
}

interface validationFields {
  aksi: string;
  value: number | string;
}


export const getAllInisialFn = async (filters: GetParams = {}): Promise<IAllInisial> => {
  try {
    const queryParams = buildQueryParams(filters);
    // Mengubah endpoint menjadi '/inisial'
    const response = await api2.get('/inisial', {
      params: queryParams,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching inisial data:', error);
    throw new Error('Failed to fetch inisial data');
  }
};

export const createInisialFn = async (data: InisialInput) => {
  // Mengubah endpoint menjadi '/inisial'
  const response = await api2.post('/inisial', data);
  return response.data;
};

export const updateInisialFn = async ({ id, fields }: { id: number; fields: InisialInput }) => {
  // Mengubah endpoint menjadi '/inisial/:id'
  const response = await api2.put(`/inisial/${id}`, fields);
  return response.data;
};

export const deleteInisialFn = async (id: number) => {
  // Mengubah endpoint menjadi '/inisial/:id'
  const response = await api2.delete(`/inisial/${id}`);
  return response.data;
};

export const exportAllInisialFn = async (filters: any) => {
  // Mengubah endpoint menjadi '/inisial/export'
  const response = await api2.get('/inisial/export', {
    params: filters,
    responseType: 'blob', // Penting untuk unduhan file
  });
  return response.data;
};

export const exportInisialBySelectFn = async (ids: { id: number }[]) => {
  // Mengubah endpoint menjadi '/inisial/export-selected'
  const response = await api2.post('/inisial/export-selected', { ids }, {
    responseType: 'blob',
  });
  return response.data;
};

export const reportAllInisialFn = async (filters: any) => {
  // Mengubah endpoint menjadi '/inisial/report'
  const response = await api2.get<InisialInput[]>('/inisial/report', { // Menggunakan InisialInput
    params: filters,
  });
  return response.data;
};

export const reportInisialBySelectFn = async (ids: { id: number }[]) => {
  // Mengubah endpoint menjadi '/inisial/report-selected'
  const response = await api2.post<InisialInput[]>('/inisial/report-selected', { ids }); // Menggunakan InisialInput
  return response.data;
};

export const checkValidationInisialFn = async (fields: validationFields) => {
  const response = await api2.post(
    `/inisial/check-validation`,
    fields
  );
  return response.data;
};