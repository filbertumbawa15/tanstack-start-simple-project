// lib/apis/tahapan.api.ts
import { api, api2 } from '@/lib/utils/AxiosInstance';
import { TahapanInput } from '../validations/tahapan.validation';
import { GetParams } from '../types/all.type';
import {
  IAllShipperNoOrderDetail,
  IAllShipperNoOrder,
  IShipperNoOrderDetail
} from '../types/shippernoorder.type';
import { buildQueryParams } from '../utils';

export const getAllShipperNoOrderFn = async (
  filters: GetParams = {}
): Promise<IAllShipperNoOrder> => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/shippernoorder', {
      params: queryParams
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching shippernoorder data:', error);
    throw new Error('Failed to fetch shippernoorder data');
  }
};

export const exportShipperNoOrderFn = async (id: number) => {
  const response = await api2.get(`/shippernoorder/${id}/export`, {
    responseType: 'blob'
  });
  return response.data;
};

export const reportShipperNoOrderFn = async (id: number) => {
  const response = await api2.get(`/shippernoorder/${id}/report`);
  return response.data;
};

export const getShipperNoOrderDetailFn = async (
  id: number,
  data: any
): Promise<IAllShipperNoOrderDetail> => {
  const response = await api2.get(`/shippernoorder/${id}/getdetail`, {
    params: data
  });
  return response.data;
};
