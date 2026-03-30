import { api, api2 } from '../utils/AxiosInstance';

export const getCloudLearning = async () => {
  const response = await api2.get(`/cloudlearning`);
  return response;
};
