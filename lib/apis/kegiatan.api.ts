// src/lib/apis/kegiatan.api.ts
import { api } from 'lib/utils/AxiosInstance';
import { buildQueryParams } from 'lib/utils';
import { IAllKegiatan, IKegiatan } from 'lib/types/kegiatan.type';

export const getAllKegiatanFn = async (filters: any, signal?: AbortSignal): Promise<IAllKegiatan> => {
  let queryParams = buildQueryParams(filters);

  const response = await api.get('/kegiatan', {
    params: queryParams,
    signal: signal
  });

  return response.data;
};