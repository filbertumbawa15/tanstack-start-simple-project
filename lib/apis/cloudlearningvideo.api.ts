import { BulkSyncSoalPayload, IAllCloudLearning } from '../types/cloudlearningvideo.type';
import { buildQueryParams } from '../utils';
import { api2 } from '../utils/AxiosInstance';
import { CloudLearningSoalInput } from '../validations/cloudlearningsoal.validation';
import { CloudLearningInput } from '../validations/cloudlearningvideo.validation';

// =========================================================================
// 1. GET ALL DATA (GRID)
// =========================================================================
export const getAllCloudLearningFn = async (
  filters: any = {},
  signal?: AbortSignal
): Promise<IAllCloudLearning> => {
  try {
    // Membangun query params dari filter grid (pagination, search, sorting)
    const queryParams = buildQueryParams(filters);

    const response = await api2.get('/cloudlearningvideo', {
      params: queryParams,
      signal,
    });

    return response.data;
  } catch (error) {
    if (signal?.aborted) {
      throw new Error('Request was cancelled');
    }
    console.error('Error fetching cloud learning data:', error);
    throw new Error('Failed to fetch cloud learning data');
  }
};

// =========================================================================
// 2. CREATE DATA
// =========================================================================
export const createCloudLearningFn = async (data: CloudLearningInput) => {
  const response = await api2.post('/cloudlearningvideo', data);
  return response.data;
};

// =========================================================================
// 3. UPDATE DATA
// =========================================================================
export const updateCloudLearningFn = async ({
  id,
  fields
}: {
  id: number;
  fields: CloudLearningInput
}) => {
  const response = await api2.patch(`/cloudlearning/${id}`, fields);
  return response.data;
};

// =========================================================================
// 4. DELETE DATA
// =========================================================================
export const deleteCloudLearningFn = async (id: number) => {
  const response = await api2.delete(`/cloudlearning/${id}`);
  return response.data;
};

// =========================================================================
// 5. CHECK VALIDATION (Untuk pencegahan aksi jika ada dependensi)
// =========================================================================
export const checkValidationCloudLearningFn = async (fields: { aksi: string; value: number | string }) => {
  const response = await api2.post(
    `/cloudlearning/check-validation`,
    fields
  );
  return response.data;
};

// =========================================================================
// 6. EXPORT & REPORT (Jika dibutuhkan di kemudian hari)
// =========================================================================
export const exportCloudLearningFn = async (filters: any) => {
  try {
    const queryParams = buildQueryParams(filters);
    const response = await api2.get('/cloudlearningvideo/export', {
      params: queryParams,
      responseType: 'blob',
    });
    return response.data;
  } catch (error) {
    throw Error(String(error));
  }
};


export const getAllCloudLearningSoalFn = async (id?: number) => {
  const response = await api2.get('/cloudlearningvideo/cloudlearningsoal', {
    params: {
      cloudlearning_id: id,
    },
  });
  return response.data;
};

// Menghapus data soal berdasarkan ID
export const createCloudLearningSoalFn = async (data: CloudLearningSoalInput) => {
  const response = await api2.post('/cloudlearningvideo/cloudlearningsoal', data);
  return response.data;
};

export const updateCloudLearningSoalFn = async (data: BulkSyncSoalPayload) => {
  const { cloudlearning_id, soalList } = data;

  // Endpoint ini akan kita buat di NestJS nanti
  const response = await api2.post(`/cloudlearningvideo/cloudlearningsoal/bulk-sync/${cloudlearning_id}`, {
    soalList,
  });

  return response.data;
};

export const deleteCloudLearningSoalFn = async (id: number) => {
  const response = await api2.delete(`/cloudlearningvideo/cloudlearningsoal/${id}`);
  return response.data;
};

export const getAllCloudLearningPartisipanFn = async (id?: number) => {
  const response = await api2.get('/cloudlearningvideo/cloudlearningpartisipan', {
    params: {
      cloudlearning_id: id,
    },
  });
  return response.data;
};