// lib/server/useTahapan.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import {
  getAllTahapanFn,
  createTahapanFn,
  updateTahapanFn,
  deleteTahapanFn,
  getTahapanDetailFn,
} from '../apis/tahapan.api';
import { TahapanInput } from '../validations/tahapan.validation';
import { TahapanDetailInput } from '../validations/tahapandetail.validation';

export const useCreateTahapan = () => {
  const queryClient = useQueryClient();
  return useMutation(
    (newTahapan: TahapanInput) => createTahapanFn(newTahapan),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('tahapan');
      },
    }
  );
};

export const useUpdateTahapan = () => {
  const queryClient = useQueryClient();
  return useMutation(
    (updatedTahapan: { id: number; fields: TahapanInput }) =>
      updateTahapanFn(updatedTahapan),
    {
      onSuccess: () => {
        queryClient.invalidateQueries('tahapan');
      },
    }
  );
};

export const useDeleteTahapan = () => {
  const queryClient = useQueryClient();
  return useMutation((id: number) => deleteTahapanFn(id), {
    onSuccess: () => {
      queryClient.invalidateQueries('tahapan');
    },
  });
};