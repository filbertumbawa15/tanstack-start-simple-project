// lib/apis/asalProspek.api.ts
import { api, api2 } from '@/lib/utils/AxiosInstance'; // Your Axios instance
import { GetParams } from '../types/all.type';
import { IAllAsalProspek } from '../types/asalprospek.type';
import { buildQueryParams } from '../utils';
import { AsalProspekInput } from '../validations/asalProspek.validation';

// Define API response structure for list
interface PaginatedResponse<T> {
  data: T[];
  pagination: {
    currentPage: number;
    totalPages: number;
    totalItems: number;
    limit: number;
  };
}

// Function to get all Asal Prospek
export const getAllAsalProspekFn = async (filters: GetParams = {}): Promise<IAllAsalProspek> => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/asal-prospek', {
      params: queryParams,
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching asal prospek data:', error);
    throw new Error('Failed to fetch asal prospek data');
  }
};

// Function to create Asal Prospek
export const createAsalProspekFn = async (data: AsalProspekInput) => {
  const response = await api2.post('/asal-prospek', data);
  return response.data;
};

// Function to update Asal Prospek
export const updateAsalProspekFn = async ({ id, fields }: { id: number; fields: AsalProspekInput }) => {
  const response = await api2.put(`/asal-prospek/${id}`, fields);
  return response.data;
};

// Function to delete Asal Prospek
export const deleteAsalProspekFn = async (id: number) => {
  const response = await api2.delete(`/asal-prospek/${id}`);
  return response.data;
};

// Function to export all Asal Prospek (assuming Blob response for Excel)
export const exportAllAsalProspekFn = async (filters: any) => {
  const response = await api2.get('/asal-prospek/export', {
    params: filters,
    responseType: 'blob', // Important for file downloads
  });
  return response.data;
};

// Function to export selected Asal Prospek
export const exportAsalProspekBySelectFn = async (ids: { id: number }[]) => {
  const response = await api2.post('/asal-prospek/export-selected', { ids }, {
    responseType: 'blob',
  });
  return response.data;
};

// Function to report all Asal Prospek (if distinct from export)
export const reportAllAsalProspekFn = async (filters: any) => {
  const response = await api2.get<AsalProspekInput[]>('/asal-prospek/report', {
    params: filters,
  });
  return response.data;
};

// Function to report selected Asal Prospek
export const reportAsalProspekBySelectFn = async (ids: { id: number }[]) => {
  const response = await api2.post<AsalProspekInput[]>('/asal-prospek/report-selected', { ids });
  return response.data;
};