// lib/server/useTahapan.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import {
  getAllShipperNoOrderFn,
  getShipperNoOrderDetailFn,
} from '../apis/shippernoorder.api';
import { useDispatch } from 'react-redux';
import { useToast } from '@/hooks/use-toast';
import { setProcessed, setProcessing } from '../store/loadingSlice/loadingSlice';

export const useGetAllShipperNoOrder = (filters: any, mode?: any
) => {
  const dispatch = useDispatch();
  const { toast } = useToast();
  const queryClient = useQueryClient();
  let data: any;

  return useQuery(
    ['shippernoorder', filters],
    async () => {
      // Only trigger processing if the page is 1
      if (filters.page === 1) {
        dispatch(setProcessing());
      }

      try {
        data = await getAllShipperNoOrderFn(filters);

        return data;
      } catch (error) {
        // Show error toast and dispatch processed
        dispatch(setProcessed());
        toast({
          variant: 'destructive',
          title: 'Gagal',
          description: 'Terjadi masalah dengan permintaan Anda.'
        });
        throw error;
      } finally {
        // Regardless of success or failure, we dispatch setProcessed after the query finishes
        dispatch(setProcessed());
      }
    },
    {
      // Optionally, you can use the `onSettled` callback if you want to reset the processing state after query success or failure
      onSettled: () => {
        if (filters.page === 1) {
          dispatch(setProcessed());
        }
      }
    }
  );
};

export const useGetShipperNoOrderDetail = (id?: number) => {
  const queryParams = {
    id: id,
    form: "",
    shipper_id: "",
    kodemarketing: "",
    forReport: false,
  }
  return useQuery(['shippernoorderdetail', id], () => getShipperNoOrderDetailFn(id!, queryParams), {
    enabled: !!id
  });
}