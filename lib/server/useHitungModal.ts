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
import { createHitungmodalExportFn, createHitungmodalFn, createHitungmodalImportFn, deleteHitungmodalExportFn, deleteHitungmodalFn, deleteHitungmodalImportFn, getAllHitungmodalExportFn, getAllHitungmodalFn, getAllHitungModalHeaderByUserIdAndTanggal, getAllHitungmodalImportFn, updateHitungmodalExportFn, updateHitungmodalFn, updateHitungmodalImportFn } from '../apis/hitungmodal.api';
import { HitungmodalInput } from '../validations/hitungmodal.validation';
import { useDispatch } from 'react-redux';
import { setProcessed, setProcessing } from '../store/loadingSlice/loadingSlice';
import { HitungmodalImportInput } from '../validations/hitungmodalimport.validation';
import { useFormError } from '../hooks/formErrorContext';
import { HitungmodalExportInput } from '../validations/hitungmodalexport.validation';
import { useAlert } from '../store/client/useAlert';


export const useGetAllHitungModal = (
  filters: any,
  mode?: any,
  signal?: AbortSignal,
) => {
  let data: any;

  return useQuery(
    ['hitungmodal', filters],
    async () => {
      if (mode == "import") {
        data = await getAllHitungmodalImportFn(filters, signal), {
          enabled: !signal?.aborted
        };
      } else if (mode == "export") {
        data = await getAllHitungmodalExportFn(filters, signal), {
          enabled: !signal?.aborted
        };
      } else {
        data = await getAllHitungmodalFn(filters, signal), {
          enabled: !signal?.aborted
        };
      }
      return data;
    },
  );
};
export const useCreateHitungmodal = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  return useMutation(
    (newHitungmodal: HitungmodalInput) => createHitungmodalFn(newHitungmodal),
    {
      onSuccess: () => {
        void queryClient.invalidateQueries('hitungmodal');
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;
        console.log('errorResponse', errorResponse);
        if (errorResponse !== undefined) {
          // Menangani error berdasarkan path

          const errorFields = errorResponse.message || [];
          if (errorResponse.statusCode === 400) {
            // Iterasi error message dan set error di form
            if (Array.isArray(errorFields)) {
              errorFields.forEach((err: { path: string[]; message: string }) => {
                const path = err.path[0]; // Ambil path error pertama (misalnya 'nama', 'akuntansi_id')
                console.log('path', path);
                setError(path, err.message); // Update error di context
              });
            }
          }
        }
      }
    }
  );
};



export const useUpdateHitungModal = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (updateHitungmodal: { id: number; fields: HitungmodalInput }) =>
      updateHitungmodalFn(updateHitungmodal),
    {
      onSuccess: () => {

        queryClient.invalidateQueries('hitungmodal');
        toast({
          title: 'Proses Berhasil',
          description: 'Data hitung modal Berhasil Diperbarui'
        });
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;
        console.log('errorResponse', errorResponse);
        if (errorResponse !== undefined) {
          // Menangani error berdasarkan path

          const errorFields = errorResponse.message || [];
          if (errorResponse.statusCode === 400) {
            // Iterasi error message dan set error di form
            if (Array.isArray(errorFields)) {
              errorFields.forEach((err: { path: string[]; message: string }) => {
                const path = err.path[0]; // Ambil path error pertama (misalnya 'nama', 'akuntansi_id')
                console.log('path', path);
                setError(path, err.message); // Update error di context
              });
            }
          }
        }
      }
    }
  );
};

export const useDeleteHitungmodal = () => {
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation((id: number) => deleteHitungmodalFn(id), {
    onSuccess: () => {

      queryClient.invalidateQueries('hitungmodal');
      toast({
        title: 'Proses Berhasil',
        description: 'Data Hitungmodal Berhasil Dihapus'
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


//Import Case
export const useCreateHitungmodalImport = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (newHitungModalImport: HitungmodalImportInput) => createHitungmodalImportFn(newHitungModalImport),
    {
      onSuccess: () => {

        void queryClient.invalidateQueries('hitungmodal');
        toast({
          title: 'Proses Berhasil',
          description: 'Data Hitungmodal Import Berhasil Ditambahkan'
        });
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;
        console.log('errorResponse', errorResponse);
        if (errorResponse !== undefined) {
          // Menangani error berdasarkan path

          const errorFields = errorResponse.message || [];
          if (errorResponse.statusCode === 400) {
            // Iterasi error message dan set error di form
            if (Array.isArray(errorFields)) {
              errorFields.forEach((err: { path: string[]; message: string }) => {
                const path = err.path[0]; // Ambil path error pertama (misalnya 'nama', 'akuntansi_id')
                console.log('path', path);
                setError(path, err.message); // Update error di context
              });
            }
          }
        }
      }
    }
  );
};

export const useUpdateHitungModalImport = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (updateHitungmodal: { id: number; fields: HitungmodalImportInput }) =>
      updateHitungmodalImportFn(updateHitungmodal),
    {
      onSuccess: () => {

        queryClient.invalidateQueries('hitungmodal');
        toast({
          title: 'Proses Berhasil',
          description: 'Data hitung modal Import Berhasil Diperbarui'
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

export const useDeleteHitungmodalImport = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation((id: number) => deleteHitungmodalImportFn(id), {
    onSuccess: () => {

      queryClient.invalidateQueries('hitungmodal');
      toast({
        title: 'Proses Berhasil',
        description: 'Data Hitungmodal Import Berhasil Dihapus'
      });
    },
    onError: (error: AxiosError) => {
      const errorResponse = error.response?.data as IErrorResponse;
      console.log('errorResponse', errorResponse);
      if (errorResponse !== undefined) {
        // Menangani error berdasarkan path

        const errorFields = errorResponse.message || [];
        if (errorResponse.statusCode === 400) {
          // Iterasi error message dan set error di form
          if (Array.isArray(errorFields)) {
            errorFields.forEach((err: { path: string[]; message: string }) => {
              const path = err.path[0]; // Ambil path error pertama (misalnya 'nama', 'akuntansi_id')
              console.log('path', path);
              setError(path, err.message); // Update error di context
            });
          }
        }
      }
    }
  });
};




//Export Case
export const useCreateHitungmodalExport = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (newHitungModalExport: HitungmodalExportInput) => createHitungmodalExportFn(newHitungModalExport),
    {
      onSuccess: () => {

        void queryClient.invalidateQueries('hitungmodal');
        toast({
          title: 'Proses Berhasil',
          description: 'Data Hitungmodal export Berhasil Ditambahkan'
        });
      },
      onError: (error: AxiosError) => {
        const errorResponse = error.response?.data as IErrorResponse;
        console.log('errorResponse', errorResponse);
        if (errorResponse !== undefined) {
          // Menangani error berdasarkan path

          const errorFields = errorResponse.message || [];
          if (errorResponse.statusCode === 400) {
            // Iterasi error message dan set error di form
            if (Array.isArray(errorFields)) {
              errorFields.forEach((err: { path: string[]; message: string }) => {
                const path = err.path[0]; // Ambil path error pertama (misalnya 'nama', 'akuntansi_id')
                console.log('path', path);
                setError(path, err.message); // Update error di context
              });
            }
          }
        }
      }
    }
  );
};

export const useUpdateHitungModalExport = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation(
    (updateHitungmodalExport: { id: number; fields: HitungmodalExportInput }) =>
      updateHitungmodalExportFn(updateHitungmodalExport),
    {
      onSuccess: () => {

        queryClient.invalidateQueries('hitungmodal');
        toast({
          title: 'Proses Berhasil',
          description: 'Data hitung modal export Berhasil Diperbarui'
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

export const useDeleteHitungmodalExport = () => {
  const { setError } = useFormError();
  const queryClient = useQueryClient();
  const { toast } = useToast();
  return useMutation((id: number) => deleteHitungmodalExportFn(id), {
    onSuccess: () => {

      queryClient.invalidateQueries('hitungmodal');
      toast({
        title: 'Proses Berhasil',
        description: 'Data Hitungmodal Import Berhasil Dihapus'
      });
    },
    onError: (error: AxiosError) => {
      const errorResponse = error.response?.data as IErrorResponse;
      console.log('errorResponse', errorResponse);
      if (errorResponse !== undefined) {
        // Menangani error berdasarkan path

        const errorFields = errorResponse.message || [];
        if (errorResponse.statusCode === 400) {
          // Iterasi error message dan set error di form
          if (Array.isArray(errorFields)) {
            errorFields.forEach((err: { path: string[]; message: string }) => {
              const path = err.path[0]; // Ambil path error pertama (misalnya 'nama', 'akuntansi_id')
              console.log('path', path);
              setError(path, err.message); // Update error di context
            });
          }
        }
      }
    }
  });
};


export const useGetAllHitungModalHeaderByUserIdAndTanggal = (
  filters?: any,
  id?: number,
  tgl?: string
) => {
  return useQuery(['hitungmodalheaders', id], () => getAllHitungModalHeaderByUserIdAndTanggal(filters, id, tgl), {
    enabled: !!id
  });
}