// lib/server/useInisial.ts
import { useQuery, useMutation, useQueryClient } from 'react-query';
import {
  getAllInisialFn, 
  createInisialFn,  
  updateInisialFn,  
  deleteInisialFn,  
} from '../apis/inisial.api'; 
import { InisialInput } from '../validations/inisial.validation';
import { useToast } from '@/hooks/use-toast';
import { AxiosError } from 'axios';
import { IErrorResponse } from '../types/user.type'; 

export const useGetAllInisial = (filters: any) =>
  useQuery(['inisial', filters], () => getAllInisialFn(filters), { 
    keepPreviousData: true, 
  });

export const useCreateInisial = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (newInisial: InisialInput) => createInisialFn(newInisial), 
    {
      onSuccess: () => {
        
        void queryClient.invalidateQueries('inisial'); 
        toast({
          title: 'Proses Berhasil',
          description: 'Data Inisial Berhasil Ditambahkan' 
        });
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;

        if (errorResponse !== undefined) {
          toast({
            variant: 'destructive',
            title: errorResponse.message ?? 'Gagal',
            description: 'Terjadi masalah dengan permintaan Anda.'
          });
        }
      }
    }
  );
};

export const useUpdateInisial = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (updatedInisial: { id: number; fields: InisialInput }) => 
      updateInisialFn(updatedInisial), 
    {
      onSuccess: () => {
        
        queryClient.invalidateQueries('inisial'); 
        toast({
          title: 'Proses Berhasil',
          description: 'Data Inisial Berhasil Diperbarui' 
        });
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;

        if (errorResponse !== undefined) {
          toast({
            variant: 'destructive',
            title: errorResponse.message ?? 'Gagal',
            description: 'Terjadi masalah dengan permintaan Anda.'
          });
        }
      }
    }
  );
};

export const useDeleteInisial = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast(); 
  return useMutation((id: number) => deleteInisialFn(id), { 
    onSuccess: () => {
      
      queryClient.invalidateQueries('inisial'); 
      toast({ 
        title: 'Proses Berhasil',
        description: 'Data Inisial Berhasil Dihapus' 
      });
    },
    onError: (error: AxiosError) => { 
      const errorResponse = error.response?.data as IErrorResponse;

      if (errorResponse !== undefined) {
        toast({
          variant: 'destructive',
          title: errorResponse.message ?? 'Gagal',
          description: 'Terjadi masalah dengan permintaan Anda.'
        });
      }
    }
  });
};
