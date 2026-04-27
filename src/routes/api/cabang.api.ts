import { api } from 'lib/utils/AxiosInstance';
import { Cabang } from '../cabang/types/cabang.types';

interface CabangInput {
  kodecabang?: string
  namacabang?: string
  keterangan?: string
  statusaktif?: number
}

interface UpdateCabangParams {
  id: number;
  fields: CabangInput;
}


export const createCabangFn = async (data: CabangInput) => {
  const res = await api.post('/cabang', data);
  
  return res.data;
};

export const updateCabangFn = async ({
  id,
  fields
}: UpdateCabangParams) => {
  const response = await api.put(`/cabang/${id}`, fields);

  return response.data;
};

export const deleteCabangFn = async (id: number) => {
  try {
    const response = await api.delete(`cabang/${id}`);

    return response;
  } catch (error) {
    console.error('Error deleting order:', error);
    throw error;
  }
};